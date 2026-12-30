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

test('uploads on a disk that is wiped', async () => {
  const p = pkg({ express: '5.1.0', multer: '2.0.0' });
  const code = "import multer from 'multer';\nconst up = multer({ dest: 'uploads/' });\n";
  const docker = 'FROM node:22-slim\nUSER node\nCMD ["node", "server.js"]\n';
  await has('production/files-on-local-disk', { 'package.json': p, Dockerfile: docker, 'server.js': code }, { 'package.json': p, Dockerfile: docker, 'server.js': code, 'compose.yaml': 'services:\n  app:\n    build: .\n    volumes:\n      - uploads:/app/uploads\n' });
  await has('production/files-on-local-disk', { 'package.json': p, 'vercel.json': '{}', 'api/up.js': code }, { 'package.json': p, 'vercel.json': '{}', 'api/up.js': code.replace('uploads/', '/tmp/up') });
});

test('Express 4: an async handler that fails takes the server down', async () => {
  const app = "import express from 'express';\nconst app = express();\napp.get('/a', auth, async (req, res) => {\n  res.json(await load(req.query.id));\n});\n";
  await has('production/async-route-crash', { 'package.json': pkg({ express: '^4.21.0' }), 'server.js': app }, { 'package.json': pkg({ express: '^5.1.0' }), 'server.js': app });
  await has('production/async-route-crash', { 'package.json': pkg({ express: '4.21.0' }), 'server.js': app }, { 'package.json': pkg({ express: '4.21.0' }), 'server.js': app.replace('res.json(await load(req.query.id));', 'try { res.json(await load(1)); } catch (e) { next(e); }') });
  await has('production/async-route-crash', { 'package.json': pkg({ express: '4.21.0' }), 'server.js': app }, { 'package.json': pkg({ express: '4.21.0', 'express-async-errors': '3.1.1' }), 'server.js': app });
});

test('a server page that fetches its own API', async () => {
  const page = (x) => `export default async function P() {\n  const r = await fetch(${x}, { signal: AbortSignal.timeout(5000) });\n}\n`;
  await has('production/server-calls-itself', { 'package.json': pkg({ next: '15.5.9' }), 'app/page.tsx': page('`${process.env.NEXT_PUBLIC_APP_URL}/api/posts`') }, { 'package.json': pkg({ next: '15.5.9' }), 'app/page.tsx': page('`${process.env.CMS_URL}/api/posts`') });
});

test('Supabase: functions that run any SQL, views on the login table, slow policies', async () => {
  const sb = (sql) => ({ 'package.json': pkg({ '@supabase/supabase-js': '2.50.0' }), 'supabase/migrations/1.sql': sql });
  const fn = (body, more = '') => `create or replace function public.exec_sql(query text) returns void language plpgsql ${more} as $$ begin ${body} end $$;\n`;
  await has('database/function-runs-any-sql', sb(fn('execute query;', 'security definer')), sb(fn('insert into logs (q) values (query);', 'security definer')));
  await has('database/function-runs-any-sql', sb(fn('execute query;', 'security definer')), sb(`${fn('execute query;', 'security definer')}revoke execute on function public.exec_sql(text) from public, anon, authenticated;\n`));
  assert.equal(byRule(await run(sb(fn('execute query;', 'security definer'))), 'database/function-runs-any-sql')[0].severity, 'critical');
  assert.equal(byRule(await run(sb(fn('execute query;'))), 'database/function-runs-any-sql')[0].severity, 'medium');
  await has('database/auth-users-exposed', sb('create view public.people as select id, email from auth.users;'), sb('create view public.people with (security_invoker = on) as select id, email from auth.users;'));
  const table = 'create table public.notes (id bigint primary key, user_id uuid);\nalter table public.notes enable row level security;\ncreate index n on public.notes (user_id);\n';
  await has('database/policy-slow-per-row', sb(`${table}create policy "own" on public.notes for select using (auth.uid() = user_id);`), sb(`${table}create policy "own" on public.notes for select using ((select auth.uid()) = user_id);`));
});

test('a policy that a later migration dropped is no longer reported', async () => {
  const p = pkg({ '@supabase/supabase-js': '2.50.0' });
  const open = 'create table public.orders (id bigint primary key);\nalter table public.orders enable row level security;\ncreate policy "all" on public.orders for all using (true);\n';
  await has('database/policy-allows-anyone', { 'package.json': p, 'supabase/migrations/1.sql': open }, { 'package.json': p, 'supabase/migrations/1.sql': open, 'supabase/migrations/2.sql': 'drop policy if exists "all" on public.orders;\n' });
});

test('migrations: only what is about to run', async () => {
  const one = { 'db/migrations/1.sql': 'create table a (id int);' };
  await has('database/migration-loses-data', { ...one, 'db/migrations/2.sql': 'alter table a drop column b;' }, { ...one, 'db/migrations/2.sql': 'alter table a add column b int;' });
});

test('writes nobody checks, in pages as well as on the server', async () => {
  const p = pkg({ vite: '7', '@supabase/supabase-js': '2.50.0' });
  const r = await run({ 'package.json': p, 'src/pages/Shop.tsx': "const buy = async () => {\n  await supabase.from('orders').insert({ id });\n  const { error } = await supabase.from('profiles').update({ credits: 99 }).eq('id', id);\n};\n" });
  assert.equal(byRule(r, 'production/write-error-ignored')[0].line, 2);
  assert.equal(byRule(r, 'production/browser-sets-balance')[0].line, 3);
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

test('answers can be saved from the command line, and the questions that matter come first', () => {
  const dir = project({ 'package.json': pkg({ express: '5.1.0', pg: '8.0.0' }), 'server.js': "import express from 'express';\nimport pg from 'pg';\nconst app = express();\napp.post('/a', (q, r) => pool.query('select 1'));\n", '.preflightrc.json': '{ "failOn": "medium", "answers": { "110": "Sam" } }' });
  const before = cli(['production', dir]).stdout;
  assert.ok(before.indexOf('Backups') < before.indexOf('and later:'), 'backups come first');
  assert.match(before, /and later:[^]*SLOs/);
  assert.match(cli(['production', dir, '--all']).stdout, /How much may the site be down/);
  assert.equal(cli(['production', dir, '--answer', '84=Nightly = yes', '--answer', '88="50 dollars"']).status, 0);
  assert.deepEqual(JSON.parse(readFileSync(join(dir, '.preflightrc.json'), 'utf8')), { failOn: 'medium', answers: { 84: 'Nightly = yes', 88: '"50 dollars"', 110: 'Sam' } });
  assert.match(cli(['production', dir]).stdout, /Answered by you[^]*Backups +Nightly = yes/);
  for (const bad of ['Backups=yes', '112=x', '84=']) assert.equal(cli(['production', dir, '--answer', bad]).status, 2, bad);
  cleanup(dir);
});

test('topics are built from the scan that ran', async () => {
  const dir = project({ 'a.js': 'x\n' });
  const r = await scan(dir);
  assert.equal(r.topics, null);
  assert.equal(buildTopics(r._ctx, r.findings).length, 111);
  cleanup(dir);
});
