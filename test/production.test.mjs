// Production readiness: deployment files, code under load, and the 111 topics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { project, scan, ids, byRule, cli, cleanup } from './helpers.mjs';
import { TOPICS, buildTopics } from '../skills/preflight/scripts/lib/topics.mjs';
import { RULES } from '../skills/preflight/scripts/lib/rules/registry.mjs';

const pkg = (deps, more = {}) => JSON.stringify({ name: 'shop', private: true, dependencies: deps, ...more });
const run = async (files, opts) => {
  const dir = project(files);
  const r = await scan(dir, opts);
  cleanup(dir);
  return r;
};
const has = async (id, bad, good) => {
  assert.ok(ids(await run(bad, { minSeverity: 'info' })).has(id), `${id} not found`);
  assert.ok(!ids(await run(good, { minSeverity: 'info' })).has(id), `${id} still found after the fix`);
};

test('deployment files and code under load are read by the shared audits', async () => {
  const r = await run({
    'infra/main.tf': 'resource "aws_security_group" "a" {\n  ingress {\n    from_port = 22\n    to_port = 22\n    protocol = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n}\n',
    'k8s/a.yaml': 'apiVersion: v1\nkind: Pod\nmetadata:\n  name: a\nspec:\n  hostPID: true\n  containers:\n    - name: a\n      image: a/b:1\n',
    'app/api/spend/route.ts': "export async function POST(req) {\n  const user = await prisma.user.findUnique({ where: { id } });\n  await prisma.user.update({ where: { id }, data: { credits: user.credits - 5 } });\n  return Response.json({});\n}\n",
  });
  for (const id of ['infra/tf-open-port', 'infra/k8s-privileged', 'production/lost-update']) assert.ok(ids(r).has(id), id);
  assert.equal(byRule(r, 'production/lost-update')[0].severity, 'high');
  assert.equal(byRule(r, 'infra/tf-open-port')[0].line, 2);
});

test('a server component is not browser code, and tests are left alone', async () => {
  const src = "const r = await fetch('https://geo.test/a');\n";
  const r = await run({ 'package.json': pkg({ next: '15.5.9' }), 'app/page.tsx': `export default async function P() {\n  ${src}}\n`, 'src/a.test.ts': src, 'scripts/b.ts': src });
  assert.deepEqual(byRule(r, 'production/call-no-timeout').map((f) => f.file), ['app/page.tsx']);
});

test('rate limit in memory: a problem on serverless, fine on one server', async () => {
  const code = "import rateLimit from 'express-rate-limit';\nimport express from 'express';\nconst app = express();\napp.use(rateLimit({ windowMs: 60000, limit: 20 }));\n";
  const p = pkg({ express: '5.1.0', 'express-rate-limit': '8.0.0' });
  await has('production/limiter-in-memory', { 'package.json': p, 'vercel.json': '{}', 'api/index.js': code }, { 'package.json': p, 'Dockerfile': 'FROM node:22\nUSER node\nCMD ["node", "server.js"]\n', 'server.js': code });
  await has('production/limiter-in-memory', { 'package.json': p, 'vercel.json': '{}', 'api/index.js': code }, { 'package.json': p, 'vercel.json': '{}', 'api/index.js': code.replace('limit: 20', 'limit: 20, store: new RedisStore({ sendCommand })') });
});

test('timers and lost work on serverless', async () => {
  const cron = "import cron from 'node-cron';\ncron.schedule('0 * * * *', run);\n";
  await has('production/needs-a-running-server', { 'package.json': pkg({ 'node-cron': '4' }), 'vercel.json': '{}', 'src/server/jobs.ts': cron }, { 'package.json': pkg({ 'node-cron': '4' }), Procfile: 'web: node server.js\n', 'src/server/jobs.ts': cron });
  const route = (x) => `export async function POST() {\n  ${x}\n  return Response.json({});\n}\n`;
  await has('production/work-after-response', { 'package.json': pkg({ next: '15.5.9' }), 'app/api/a/route.ts': route('sendEmail(user).catch(console.error);') }, { 'package.json': pkg({ next: '15.5.9' }), 'app/api/a/route.ts': route('after(() => sendEmail(user));') });
});

test('a container needs a health check, a clean stop and a fixed image', async () => {
  const app = (x = '') => `import express from 'express';\nconst app = express();\n${x}const server = app.listen(3000);\n`;
  const base = { 'package.json': pkg({ express: '5.1.0' }) };
  const bad = { ...base, Dockerfile: 'FROM node\nCOPY . .\nRUN npm ci\nUSER node\nCMD ["npm", "start"]\n', 'server.js': app() };
  const good = { ...base, Dockerfile: 'FROM node:22-alpine\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nUSER node\nCMD ["node", "server.js"]\n', 'server.js': `${app("app.get('/health', (q, r) => r.sendStatus(200));\n")}process.on('SIGTERM', () => server.close());\n` };
  for (const id of ['production/no-health-endpoint', 'production/no-graceful-shutdown', 'infra/dockerfile-npm-start', 'infra/dockerfile-floating-base', 'infra/dockerfile-slow-builds']) await has(id, bad, good);
});

test('one database client per project', async () => {
  const c = 'export const prisma = new PrismaClient();\n';
  await has('production/many-database-clients', { 'src/server/a.ts': c, 'src/server/b.ts': c }, { 'src/server/a.ts': c, 'src/server/read-replica.ts': c });
});

test('foreign keys without an index: Prisma and SQL migrations', async () => {
  const schema = (x, provider = 'postgresql') => `datasource db {\n  provider = "${provider}"\n}\nmodel Post {\n  id     String @id\n  userId String\n  user   User @relation(fields: [userId], references: [id])\n${x}}\n`;
  await has('database/foreign-key-no-index', { 'prisma/schema.prisma': schema('') }, { 'prisma/schema.prisma': schema('  @@index([userId, id])\n') });
  await has('database/foreign-key-no-index', { 'prisma/schema.prisma': schema('') }, { 'prisma/schema.prisma': schema('', 'mysql') });
  const sql = 'create table public.posts (\n  id uuid primary key,\n  user_id uuid not null references auth.users(id)\n);\n';
  await has('database/foreign-key-no-index', { 'supabase/migrations/1_init.sql': sql }, { 'supabase/migrations/1_init.sql': sql, 'supabase/migrations/2_index.sql': 'create index posts_user on public.posts (user_id);\n' });
  const own = 'create table profiles (\n  id uuid primary key references auth.users(id)\n);\n';
  assert.ok(!ids(await run({ 'supabase/migrations/1.sql': own })).has('database/foreign-key-no-index'), 'a primary key is an index');
});

test('Terraform state and deploys without tests', async () => {
  const tf = 'provider "aws" {\n  region = "me-central-1"\n}\nresource "aws_s3_bucket" "a" {\n  bucket = "a"\n}\n';
  await has('infra/tf-local-state', { 'infra/main.tf': tf }, { 'infra/main.tf': tf, 'infra/backend.tf': 'terraform {\n  backend "s3" {\n    use_lockfile = true\n  }\n}\n' });
  const flow = (x) => `on: push\npermissions: { contents: read }\njobs:\n  a:\n    runs-on: ubuntu-latest\n    steps:\n${x}      - run: flyctl deploy\n`;
  const p = pkg({}, { scripts: { test: 'vitest' } });
  await has('ci/deploy-without-tests', { 'package.json': p, '.github/workflows/d.yml': flow('') }, { 'package.json': p, '.github/workflows/d.yml': flow('      - run: npm test\n') });
});

// ---------- the topics ----------
test('there are 111 topics, numbered in order, and each can be answered', () => {
  assert.deepEqual(TOPICS.map((t) => t.n), Array.from({ length: 111 }, (_, i) => i + 1));
  assert.equal(new Set(TOPICS.map((t) => t.title)).size, 111);
  const known = [...RULES.keys()];
  for (const t of TOPICS) {
    assert.ok(t.rules || t.seen || t.dep || t.file || t.ask, `${t.title} says nothing`);
    assert.ok(!t.when || t.later, `${t.title} can be skipped without a reason`);
    for (const p of t.rules || []) if (!p.startsWith('live/')) assert.ok(known.some((id) => new RegExp(`^${p.replace(/\*/g, '.*')}$`).test(id)), `${t.title}: no rule ${p}`);
  }
});

const topics = async (files, config) => {
  const r = await run(config ? { ...files, '.preflightrc.json': JSON.stringify(config) } : files, { topics: true });
  return Object.fromEntries(r.topics.map((t) => [t.title, t]));
};

test('a small app is not told to shard its database', async () => {
  const t = await topics({ 'package.json': pkg({ next: '15.5.9', '@supabase/supabase-js': '2.50.0' }), 'app/page.tsx': "'use client';\nexport default () => null;\n" });
  for (const title of ['Sharding', 'Kubernetes', 'Leader election', 'CAP theorem', 'Multi-region deployment', 'gRPC', 'Terraform', 'Helm charts', 'Dead letter queues']) {
    assert.equal(t[title].status, 'later', title);
    assert.ok(t[title].note.length > 5, title);
  }
  for (const title of ['SLOs', 'On-call', 'Postmortems', 'Alerts']) assert.equal(t[title].status, 'ask', title);
});

test('a topic shows its worst problem, where a control was seen, or the owner\'s answer', async () => {
  const files = {
    'package.json': pkg({ express: '5.1.0', bullmq: '5.0.0', '@sentry/node': '9.0.0' }),
    'server.js': "import express from 'express';\nimport { Worker } from 'bullmq';\nconst app = express();\nnew Worker('mail', send);\nconst x = await fetch('https://a.test', { signal: AbortSignal.timeout(5000) });\n",
  };
  const t = await topics(files, { answers: { 110: 'Athul, then Sam', Alerts: 'Site down and payments failing, by phone' } });
  assert.equal(t['Dead letter queues'].status, 'problem');
  assert.match(t['Dead letter queues'].note, /server\.js:4/);
  assert.equal(t.Timeouts.status, 'in-place');
  assert.match(t.Timeouts.note, /server\.js:5/);
  assert.equal(t.Monitoring.status, 'in-place');
  assert.equal(t['On-call'].status, 'answered');
  assert.equal(t['On-call'].note, 'Athul, then Sam');
  assert.equal(t.Alerts.status, 'answered');
});

test('an answer does not hide a problem', async () => {
  const t = await topics({ 'docker-compose.yml': 'services:\n  store:\n    image: postgres:17\n    environment:\n      A: b\n' }, { answers: { Backups: 'Yes, every night' } });
  assert.equal(t.Backups.status, 'problem');
});

test('preflight production: text, JSON, Markdown and exit codes', () => {
  const dir = project({ 'package.json': pkg({ express: '5.1.0' }), 'server.js': "import express from 'express';\nconst app = express();\napp.set('trust proxy', true);\n" });
  const text = cli(['production', dir]);
  assert.equal(text.status, 0, text.stderr);
  assert.ok(!text.stdout.includes('\x1b['), 'no colour codes in a pipe');
  for (const s of ['To fix', 'Only you know', 'Not needed now', 'Rate limiting']) assert.ok(text.stdout.includes(s), s);
  const json = JSON.parse(cli(['production', dir, '--format', 'json']).stdout);
  assert.equal(json.topics.length, 111);
  assert.equal(Object.values(json.summary).reduce((a, b) => a + b, 0), 111);
  assert.equal(cli(['production', dir, '--format', 'md']).stdout.split('\n').filter((l) => /^\| \d+ \|/.test(l)).length, 111);
  assert.equal(cli(['production', dir, '--fail-on', 'medium']).status, 1);
  assert.equal(cli(['production', dir, '--fail-on', 'high']).status, 0);
  assert.equal(cli(['production', dir, '--format', 'sarif']).status, 2);
  const out = join(dir, 'report.html');
  cli([dir, '--quiet', '--html', out, '--fort-knox', '--fail-on', 'none']);
  assert.ok(readFileSync(out, 'utf8').includes('Production topics'));
  cleanup(dir);
});

test('topics are built from the scan that ran', async () => {
  const dir = project({ 'a.js': 'x\n' });
  const r = await scan(dir);
  assert.equal(r.topics, null);
  assert.equal(buildTopics(r._ctx, r.findings).length, 111);
  cleanup(dir);
});
