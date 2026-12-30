// What happens after launch: many users at once, retries, restarts, a dead service, a bad deploy. The single-file
// checks are read in ../audit/. The ones here need the whole project: how it is hosted, what is missing everywhere.
import { posix } from 'node:path';
import { defineRules, finding, matches } from './registry.mjs';
import { view } from '../context.mjs';
import { DEPLOY_CHECKS, auditDeploy, hclBlocks } from '../audit/deploy.mjs';
import { RUNTIME_CHECKS, auditRuntime } from '../audit/runtime.mjs';
import { MIGRATION_CHECKS, auditMigrations, isMigration } from '../audit/migrations.mjs';

const GUESS = new Set(['lost-update', 'writes-not-atomic', 'webhook-replay', 'memory-grows', 'websocket-no-auth', 'queue-failures-unseen', 'unbounded-query', 'query-in-loop', 'unbounded-fan-out', 'call-no-timeout', 'private-page-cached', 'k8s-runs-as-root', 'compose-database-no-volume', 'grpc-no-tls', 'proxy-trusted-blindly', 'payment-no-idempotency-key', 'jwt-algorithm-not-pinned', 'browser-sets-balance', 'write-error-ignored', 'message-from-anywhere', 'get-changes-data', 'cache-never-expires', 'error-swallowed', 'migration-breaks-running-app']);
const define = (checks, category) => defineRules(Object.entries(checks).map(([name, c]) => ({ id: `${category}/${name}`, category, severity: c.severity, confidence: GUESS.has(name) ? 'medium' : 'high', title: c.title, why: c.why, fix: c.fix, cwe: c.cwe })));
define(DEPLOY_CHECKS, 'infra');
define(RUNTIME_CHECKS, 'production');
define(MIGRATION_CHECKS, 'database');

defineRules([
  { id: 'production/limiter-in-memory', category: 'production', severity: 'medium', confidence: 'medium', title: 'Rate limit counted in the memory of one server', why: 'This app runs on several short-lived instances. Each has its own counter that starts at zero, so the real limit is many times higher, or there is none.', fix: 'Count in a shared place: Upstash or Redis with `@upstash/ratelimit` or `rate-limit-redis`, a table in your database, or the rate limit of your host or CDN.', cwe: 'CWE-799' },
  { id: 'production/needs-a-running-server', category: 'production', severity: 'medium', confidence: 'medium', title: 'Needs a server that keeps running, but is hosted serverless', why: 'A serverless function is stopped after it answers. Timers, workers and WebSocket servers started inside it stop with it, so the job silently does not run.', fix: 'Use the scheduler of your host (Vercel Cron, Netlify Scheduled Functions, pg_cron), a queue service (Inngest, Trigger.dev, QStash), a realtime service, or host this part on a normal server.', cwe: null },
  { id: 'production/work-after-response', category: 'production', severity: 'low', confidence: 'medium', title: 'Work started but not awaited in a serverless route', why: 'The function may be frozen the moment it answers. The mail, log or update is then sent sometimes, which is harder to notice than never.', fix: 'Await it, or hand it over with `after()` (Next.js), `waitUntil()` (Vercel, Cloudflare) or a queue.', cwe: null },
  { id: 'production/many-database-clients', category: 'production', severity: 'low', confidence: 'medium', title: 'Database client created in several files', why: 'Each one opens its own pool of connections, so the database reaches its limit several times earlier.', fix: 'Create the client in one file and import it everywhere (in Next.js keep it on `globalThis` during development).', cwe: 'CWE-400' },
  { id: 'production/files-on-local-disk', category: 'production', severity: 'medium', confidence: 'medium', title: 'Uploads saved on a disk that is wiped', why: 'Serverless functions and containers start with an empty disk after each deploy or restart, and a second copy of the app does not see the files at all. What people uploaded is gone.', fix: 'Send files to object storage (Supabase Storage, S3, R2, Vercel Blob), or mount a volume on that folder.', cwe: null },
  { id: 'production/async-route-crash', category: 'production', severity: 'medium', confidence: 'medium', title: 'One failing request stops the whole server', why: 'Express 4 does not catch errors in async handlers. When the await fails, Node ends the process, and every visitor is cut off. Whoever finds an input that fails can keep the site down.', fix: 'Upgrade to Express 5, which passes such errors to the error handler, or import `express-async-errors`, or put a try and catch in every async handler.', cwe: 'CWE-248' },
  { id: 'production/server-calls-itself', category: 'production', severity: 'low', confidence: 'medium', title: 'Server fetches its own API over the internet', why: 'Each page then needs two requests, two cold starts and two bills, sends no cookies along, and fails during the build when the site is not up yet.', fix: 'Move the code behind the route into a function and call that from both places.', cwe: null },
  { id: 'production/no-health-endpoint', category: 'production', severity: 'low', confidence: 'medium', title: 'No health check', why: 'The host cannot tell whether the app works, so it keeps sending visitors to a server that is up but broken, and a bad deploy replaces a good one.', fix: 'Add `GET /health` that answers 200 when the app can serve (and says nothing about versions or settings), and enter it at your host or as `HEALTHCHECK`.', cwe: null },
  { id: 'production/no-graceful-shutdown', category: 'production', severity: 'low', confidence: 'medium', title: 'Server stops in the middle of requests', why: 'On each deploy or scale-down the host sends SIGTERM. Nothing listens for it, so open requests, payments and jobs are cut off.', fix: 'On SIGTERM stop taking new requests, finish the open ones, close the database, then exit: `process.on(\'SIGTERM\', () => server.close(...))`.', cwe: null },
  { id: 'infra/dockerfile-npm-start', category: 'infra', severity: 'low', title: 'Container started through npm or a shell', why: 'npm and `sh` do not pass the stop signal on, so the app is killed hard after ten seconds on every deploy.', fix: 'Start the program itself in list form: `CMD ["node", "server.js"]`.', cwe: null },
  { id: 'infra/dockerfile-floating-base', category: 'infra', severity: 'low', title: 'Base image without a fixed version', why: 'The next build can bring a new major version that breaks the app, on a day when you changed nothing.', fix: 'Name the version (`node:22-bookworm-slim`), or better a digest that Dependabot or Renovate updates.', cwe: 'CWE-1104' },
  { id: 'infra/dockerfile-slow-builds', category: 'infra', severity: 'info', title: 'Docker build cannot reuse installed packages', why: 'All files are copied before the packages are installed, so every change to any file installs everything again.', fix: 'Copy the manifest and lockfile first, install, then copy the rest.', cwe: null },
  { id: 'infra/tf-local-state', category: 'infra', severity: 'medium', confidence: 'medium', title: 'Terraform state kept on one computer', why: 'The state holds passwords in plain text and is the only record of what belongs to you. When the file is lost, or two people apply at once, the infrastructure has to be repaired by hand.', fix: 'Add a remote `backend` with encryption and locking (S3 with `use_lockfile = true`, GCS, Azure Storage or HCP Terraform).', cwe: 'CWE-312' },
  { id: 'ci/deploy-without-tests', category: 'ci', severity: 'low', confidence: 'medium', title: 'Deploys without running the tests', why: 'The project has tests, but the workflow puts new code online without running them.', fix: 'Add a test job and let the deploy job wait for it with `needs: test`.', cwe: null },
  { id: 'database/foreign-key-no-index', category: 'database', severity: 'low', confidence: 'medium', title: 'Foreign key without an index', why: 'PostgreSQL does not index these by itself. Every join, every list per owner, every delete of a parent row and every RLS policy on this column reads the whole table.', fix: 'Add an index: `@@index([userId])` in Prisma, `CREATE INDEX CONCURRENTLY ON orders (user_id)` in SQL.', cwe: 'CWE-1067' },
]);

const HEALTH = /['"`/](?:api\/)?(?:health|healthz|healthcheck|health-check|livez|readyz|ready|live|ping|up|_health|status)\/?['"`]|HealthController|TerminusModule|django-health-check|actuator\/health/i;

/** How the project is hosted, as far as the files say. */
export function hosting(ctx) {
  if (ctx._hosting) return ctx._hosting;
  const has = (re) => ctx.files.some((f) => !f.isTest && re.test(f.path));
  const container = ctx.files.filter((f) => f.lang === 'docker' && !f.isNonProd && !/devcontainer/i.test(f.path));
  const cloud = has(/(?:^|\/)(?:vercel\.json|netlify\.toml|serverless\.ya?ml|wrangler\.(?:toml|jsonc?)|sst\.config\.ts)$/) || has(/(?:^|\/)(?:netlify\/functions|supabase\/functions)\//);
  const yaml = ctx.files.filter((f) => f.lang === 'yaml' && !f.isTest);
  // A Compose file that only starts a database is for the laptop. One that builds the app is how it is hosted.
  const composed = yaml.some((f) => /(?:^|\/)(?:docker-)?compose[\w.-]*\.ya?ml$/i.test(f.path) && /^[ \t]+build\s*:/m.test(view(f)?.code || ''));
  const box = container.length > 0 || composed || has(/(?:^|\/)(?:Procfile|fly\.toml|render\.ya?ml|railway\.(?:json|toml)|ecosystem\.config\.[cm]?js)$/);
  const many = yaml.some((f) => /^[ \t]*replicas\s*:\s*(?:[2-9]|\d{2,})\b|kind\s*:\s*HorizontalPodAutoscaler|minScale|min_machines_running/m.test(view(f)?.raw || ''));
  return (ctx._hosting = { container, box, cloud, serverless: cloud && !box, next: ctx.has.next && !box, many });
}

const place = (f) => !f.isTest && !f.isNonProd && !f.isBuilt;

export function checkProduction(ctx) {
  const out = [];
  for (const f of ctx.files) {
    if (f.isBuilt || f.isLockfile || f.isDoc) continue;
    if (f.isTest && f.base !== 'package.json') continue;
    if (/\.ya?ml$|\.tf(?:vars)?$|\.conf|nginx|sites-/i.test(f.path)) {
      const v = view(f);
      if (v) for (const r of auditDeploy(f.path, v.raw)) out.push(finding(`infra/${r.check}`, { file: f, line: r.line, severity: r.severity, message: `${r.detail} ${DEPLOY_CHECKS[r.check].why}` }));
    }
    const lang = f.ext === '.go' ? 'go' : f.lang;
    const settings = /^(?:package\.json|Procfile|fly\.toml|render\.ya?ml|vercel\.json|railway\.(?:json|toml)|application[\w-]*\.(?:properties|ya?ml))$|\.sh$/.test(f.base) || lang === 'docker';
    if (!settings && !(place(f) && ['js', 'py', 'go', 'php'].includes(lang))) continue;
    const v = view(f);
    if (!v) continue;
    // Next.js server components are .tsx files that never reach the browser.
    const client = lang === 'js' ? f.isClient || (!f.isServer && !f.isServerComponent && !f.isRoute && /(?:^|\/)(?:hooks|components|composables|stores?)\//.test(f.path)) : undefined;
    for (const r of auditRuntime(f.path, lang, v.raw, { client })) out.push(finding(`production/${r.check}`, { file: f, line: r.line, severity: r.severity, message: `${r.detail} ${RUNTIME_CHECKS[r.check].why}` }));
  }
  const all = [...ctx.fileMap.values()];
  const migrations = all.filter((f) => isMigration(f.path) && !f.isTest);
  const byPath = new Map(migrations.map((f) => [f.path, f]));
  for (const r of auditMigrations(migrations.map((f) => ({ path: f.path, text: view(f)?.raw || '' })))) {
    const f = byPath.get(r.path);
    if (ctx.files.includes(f)) out.push(finding(`database/${r.check}`, { file: f, line: r.line, severity: r.severity, message: `${r.detail} ${MIGRATION_CHECKS[r.check].why}`, matchKey: r.detail }));
  }
  const inScope = new Set(ctx.files);
  const push = (id, opts) => { if (!opts.file || inScope.has(opts.file)) out.push(finding(id, opts)); };
  const server = all.filter((f) => place(f) && !f.isClient && ['js', 'py'].includes(f.lang));
  const host = hosting({ ...ctx, files: all });
  checkHosting(ctx, server, host, all, push);
  checkContainers(host, push);
  checkIndexes(all, push);
  checkTerraformState(all, push);
  checkDeployTests(ctx, all, push);
  return out;
}

function checkHosting(ctx, server, host, all, push) {
  const short = host.serverless || (host.next && !host.box);
  const where = host.cloud ? 'serverless functions' : 'Next.js without a server of its own in the repository';
  const clients = [];
  let listens = null;
  let health = all.some((f) => f.lang === 'docker' && /^[ \t]*HEALTHCHECK\s+(?!NONE)/im.test(view(f)?.code || '')) || all.some((f) => !f.isTest && /(?:^|\/)(?:health|healthz|healthcheck|ping|ready|status)(?:\/route|\/\+server)?\.[cm]?[jt]s$/i.test(f.path));
  let stops = false;
  for (const f of server) {
    const code = view(f)?.structural || view(f)?.code;
    if (!code) continue;
    if (HEALTH.test(code)) health = true;
    if (/SIGTERM|enableShutdownHooks|terminus|close-with-grace|closeWithGrace|http-terminator|fastify-graceful/i.test(code)) stops = true;
    const l = f.lang === 'js' && code.match(/\b(?:app|server|httpServer|fastify)\.listen\s*\(/);
    if (l && !listens) listens = { file: f, index: l.index };
    const c = f.lang === 'js' && code.match(/\bnew\s+PrismaClient\s*\(/);
    // A read replica or an edge build is a second client on purpose.
    if (c && !/edge|read|write|replica/i.test(f.path)) clients.push({ file: f, index: c.index });

    if (short || host.many) {
      const limiter = code.match(/\brateLimit\s*\(\s*\{(?:[^{}]|\{[^{}]*\}){0,1500}\}/);
      if (limiter && /['"]express-rate-limit['"]/.test(code) && !/\bstore\s*:/.test(limiter[0])) push('production/limiter-in-memory', { file: f, index: limiter.index, message: `\`express-rate-limit\` without a \`store\` counts in memory, and this project runs on ${host.many ? 'several instances' : where}.` });
      const m = code.match(/^(?:export\s+)?const\s+(\w*(?:rate|limit|attempts|hits|requests|buckets?|throttle)\w*)\s*(?::[^=\n]{1,120})?=\s*new\s+Map\b/im) || code.match(/new\s+(RateLimiterMemory)\s*\(/);
      if (m && /\bip\b|forwarded|userId|user\.id|identifier|email/i.test(code) && /window|limit|429|too many|count/i.test(code) && !/upstash|redis|\bkv\b/i.test(code)) push('production/limiter-in-memory', { file: f, index: m.index, message: `\`${m[1]}\` counts in memory, and this project runs on ${host.many ? 'several instances' : where}.` });
    }
    if (short && f.lang === 'js') {
      const timer = code.match(/\bcron\.schedule\s*\(|new\s+CronJob\s*\(|schedule\.scheduleJob\s*\(/) || (/['"]bullmq['"]/.test(code) && code.match(/new\s+Worker\s*(?:<[^>(]*>)?\s*\(/)) || code.match(/new\s+(?:WebSocketServer|WebSocket\.Server)\s*\(/) || code.match(/^setInterval\s*\(/m);
      if (timer && host.cloud && !/Durable|wrangler/i.test(code)) push('production/needs-a-running-server', { file: f, index: timer.index, message: `\`${timer[0].replace(/\s*\($/, '')}\` in a project hosted on serverless functions.` });
      if ((f.isRoute || f.isAction) && !/waitUntil|\bafter\s*\(/.test(code)) {
        for (const m of matches(code, /^[ \t]*(?:void\s+)?((?:send\w*|resend\.emails\.send|fetch|notify\w*|track\w*|log(?:Event|Activity|Audit)\w*)\s*\((?:[^()\n]|\((?:[^()\n]|\([^()\n]*\))*\)){0,300}\))\s*\.\s*catch\s*\(/gm)) {
          push('production/work-after-response', { file: f, index: m.index, message: `\`${m[1].split('(')[0]}\` is started and not awaited.` });
          break;
        }
      }
    }
  }
  checkServerCode(ctx, server, host, all, push);
  if (clients.length > 1) push('production/many-database-clients', { file: clients[1].file, index: clients[1].index, message: `\`new PrismaClient()\` in ${clients.length} files: ${clients.slice(0, 4).map((c) => `\`${c.file.path}\``).join(', ')}.`, matchKey: 'many-clients' });
  const py = ctx.python.has('fastapi') || ctx.python.has('flask') || ctx.python.has('django');
  if (host.box && host.container.length && !health && (listens || py)) push('production/no-health-endpoint', { file: listens ? listens.file : host.container[0], line: listens ? undefined : 1, index: listens?.index, matchKey: 'no-health', message: 'The app runs in a container, and there is no route such as `/health` and no `HEALTHCHECK`.' });
  if (host.container.length && listens && !stops) push('production/no-graceful-shutdown', { ...listens, matchKey: 'no-shutdown', message: '`listen()` without anything that handles `SIGTERM`.' });
}

const block = (code, from) => {
  const open = code.indexOf('{', from);
  let depth = 0;
  for (let i = open; i >= 0 && i < code.length && i - open < 20_000; i++) {
    if (code[i] === '{') depth++;
    else if (code[i] === '}' && --depth === 0) return code.slice(open, i);
  }
  return '';
};

function checkServerCode(ctx, server, host, all, push) {
  const express = ctx.deps.get('express');
  const old = express && /^[\^~>=v\s]*[1-4](?:\.|$)/.test(express.range) && !ctx.deps.has('express-async-errors') && !ctx.deps.has('express-async-handler') && !ctx.deps.has('express-promise-router');
  const guarded = old && server.some((f) => /['"]unhandledRejection['"]|asyncHandler|catchAsync|wrapAsync|asyncWrap/.test(view(f)?.code || ''));
  const kept = all.some((f) => (/(?:^|\/)(?:docker-)?compose[\w.-]*\.ya?ml$/i.test(f.path) && /upload|storage|media|public|data/i.test((view(f)?.code || '').match(/volumes:[\s\S]*/)?.[0] || '')) || (f.base === 'fly.toml' && /\[\[?mounts/.test(view(f)?.raw || '')) || (f.base === 'render.yaml' && /\bdisk:/.test(view(f)?.raw || '')) || (f.lang === 'docker' && /^[ \t]*VOLUME\b/im.test(view(f)?.code || '')));
  let crashed = false;
  for (const f of server) {
    const code = view(f)?.structural || view(f)?.code;
    if (!code) continue;
    if (old && !guarded && !crashed && f.lang === 'js') {
      for (const m of matches(code, /\b(?:app|router|\w+Router)\.(?:get|post|put|patch|delete)\s*\(\s*['"`][^'"`\n]{0,200}['"`]\s*,(?:\s*[\w.]+(?:\([^()\n]{0,200}\))?\s*,){0,5}\s*async\b/g)) {
        const body = block(code, m.index + m[0].length);
        if (!/\bawait\b/.test(body) || /\btry\s*\{|\.catch\s*\(/.test(body)) continue;
        push('production/async-route-crash', { file: f, index: m.index, matchKey: 'async-crash', message: `This handler awaits without a try, and the project uses Express ${express.range}.` });
        crashed = true;
        break;
      }
    }
    if ((host.box || host.cloud || host.next) && !kept) {
      const w = code.match(/\bmulter\s*\(\s*\{\s*dest\s*:\s*['"`](?!\/tmp|os\.)[^'"`]*|\bmulter\.diskStorage\s*\(|\b(?:writeFile(?:Sync)?|createWriteStream)\s*\([^;\n]{0,120}?\b(?:uploads?|avatars?|public|media)\b|\.save\s*\(\s*os\.path\.join\s*\([^)\n]{0,80}upload/i);
      if (w && !/tmpdir|\/tmp\b/.test(code.slice(w.index, w.index + 400))) push('production/files-on-local-disk', { file: f, index: w.index, message: `\`${w[0].replace(/\s+/g, ' ').slice(0, 70)}\` writes to the disk of ${host.box ? 'a container or server' : 'a serverless function'}, and no volume was found.` });
    }
    if (ctx.has.next && f.lang === 'js' && (f.isServerComponent || f.isRoute || f.isAction)) {
      const m = code.match(/\bfetch\s*\(\s*(?:`\$\{\s*(?:process\.env\.(?:NEXT_PUBLIC_)?(?:APP|BASE|SITE|HOST|VERCEL|NEXTAUTH|WEB)\w*URL|baseUrl|BASE_URL|siteUrl)\s*\}\/api\/|['"`]https?:\/\/localhost:\d+\/api\/)[^'"`\n]{0,80}/);
      if (m) push('production/server-calls-itself', { file: f, index: m.index, message: `\`${m[0].slice(0, 90)}\`` });
    }
  }
}

function checkContainers(host, push) {
  for (const f of host.container) {
    const code = view(f)?.code;
    if (!code) continue;
    const stages = new Set([...code.matchAll(/^[ \t]*FROM[^\n]*?\bAS[ \t]+(\S+)/gim)].map((m) => m[1].toLowerCase()));
    for (const m of matches(code, /^[ \t]*FROM[ \t]+(?:--\S+[ \t]+)*(\S+)/gim)) {
      const image = m[1];
      if (image === 'scratch' || stages.has(image.toLowerCase()) || image.includes('$') || image.includes('@sha256:')) continue;
      if (!/:(?!latest$)[\w.-]+$/.test(image.split('/').pop())) push('infra/dockerfile-floating-base', { file: f, index: m.index, message: `\`FROM ${image}\` has no version.` });
    }
    const last = [...matches(code, /^[ \t]*(?:CMD|ENTRYPOINT)[ \t]+([^\n]+)/gim)].pop();
    if (last && /^(?:\[\s*"(?:npm|yarn|pnpm)"|(?:npm|yarn|pnpm)\s)/.test(last[1]) && !/tini|dumb-init/.test(code)) push('infra/dockerfile-npm-start', { file: f, index: last.index, message: `\`${last[0].trim().slice(0, 80)}\`` });
    const copy = code.match(/^[ \t]*COPY\s+(?:--\S+\s+)*\.\/?\s+\S+/m);
    const install = code.match(/^[ \t]*RUN\s[^\n]*\b(?:npm\s+(?:ci|i|install)|yarn(?:\s+install)?\b|pnpm\s+(?:i|install)|pip3?\s+install\s+(?:\S+\s+)*-r|poetry\s+install|uv\s+sync|bundle\s+install)\b/m);
    if (copy && install && copy.index < install.index && !/^[ \t]*COPY[^\n]*(?:package[\w*.-]*json|lock|requirements|pyproject|Gemfile)/m.test(code.slice(0, install.index)) && !/turbo\s+prune/.test(code)) push('infra/dockerfile-slow-builds', { file: f, index: copy.index, message: '`COPY .` comes before the packages are installed.' });
  }
}

/** Foreign keys whose column does not lead any index, over the Prisma schema and all SQL migrations together. */
function checkIndexes(all, push) {
  const prisma = all.filter((f) => f.ext === '.prisma' && !f.isTest);
  // A schema can be split over files, with the provider in only one. MySQL indexes foreign keys by itself.
  const indexed = prisma.filter((f) => /provider\s*=\s*"(?:mysql|mongodb)"/.test(view(f)?.raw || '')).map((f) => posix.dirname(f.path));
  for (const f of prisma) {
    const raw = view(f)?.raw;
    if (!raw || indexed.includes(posix.dirname(f.path))) continue;
    const missing = [];
    for (const m of raw.matchAll(/^model\s+(\w+)\s*\{([\s\S]*?)^\}/gm)) {
      const body = m[2].replace(/\/\/[^\n]*/g, (c) => ' '.repeat(c.length));
      const led = new Set([...body.matchAll(/@@(?:index|unique|id)\s*\(\s*(?:fields\s*:\s*)?\[?\s*(\w+)/g)].map((x) => x[1]));
      for (const x of body.matchAll(/^[ \t]*(\w+)\s[^\n]*(?:@id|@unique)\b/gm)) led.add(x[1]);
      for (const r of body.matchAll(/@relation\([^)]*fields\s*:\s*\[\s*(\w+)/g)) if (!led.has(r[1])) missing.push({ name: `${m[1]}.${r[1]}`, index: m.index + m[0].indexOf('{') + 1 + r.index });
    }
    report(f, missing);
  }
  const sql = all.filter((f) => f.lang === 'sql' && !f.isTest && /migrat|schema|supabase/i.test(f.path)).sort((a, b) => a.path.localeCompare(b.path));
  if (!sql.length) return;
  // Prisma projects keep their schema in schema.prisma. The SQL beside it says the same thing.
  if (prisma.length) return;
  const keys = [];
  const led = new Set();
  const gone = new Set();
  const id = (s) => s.replace(/["`\]]|\[/g, '').split('.').pop().toLowerCase();
  for (const f of sql) {
    const code = view(f)?.code;
    if (!code || /ENGINE\s*=\s*InnoDB|AUTO_INCREMENT/i.test(code)) continue;
    for (const m of matches(code, /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([\w".`]+)\s*\(([\s\S]{0,20000}?)\n\s*\)[^\n;]*;/gi)) {
      const table = id(m[1]);
      const at = m.index + m[0].indexOf('(') + 1;
      let o = 0;
      for (const line of m[2].split('\n')) {
        const col = line.match(/^\s*["`]?(\w+)["`]?\s+\w/);
        if (col && /\bREFERENCES\b/i.test(line) && !/^(?:constraint|foreign|primary|unique|check)$/i.test(col[1])) keys.push({ table, col: col[1].toLowerCase(), file: f, index: at + o + line.search(/\S/) });
        if (col && /\b(?:PRIMARY\s+KEY|UNIQUE)\b/i.test(line) && !/^(?:constraint|primary|unique|foreign)$/i.test(col[1])) led.add(`${table}.${col[1].toLowerCase()}`);
        const many = line.match(/(?:PRIMARY\s+KEY|UNIQUE)\s*\(\s*["`]?(\w+)/i);
        if (many) led.add(`${table}.${many[1].toLowerCase()}`);
        const fk = line.match(/FOREIGN\s+KEY\s*\(\s*["`]?(\w+)["`]?\s*\)/i);
        if (fk) keys.push({ table, col: fk[1].toLowerCase(), file: f, index: at + o + fk.index });
        o += line.length + 1;
      }
    }
    for (const m of matches(code, /CREATE\s+(?:UNIQUE\s+)?INDEX\s+(?:CONCURRENTLY\s+)?(?:IF\s+NOT\s+EXISTS\s+)?(?:[\w".]+\s+)?ON\s+(?:ONLY\s+)?([\w".`]+)\s*(?:USING\s+\w+\s*)?\(\s*["`]?(\w+)/gi)) led.add(`${id(m[1])}.${m[2].toLowerCase()}`);
    for (const m of matches(code, /ALTER\s+TABLE\s+(?:ONLY\s+)?(?:IF\s+EXISTS\s+)?([\w".`]+)\s[^;]{0,400}?(?:PRIMARY\s+KEY|UNIQUE)\s*\(\s*["`]?(\w+)/gi)) led.add(`${id(m[1])}.${m[2].toLowerCase()}`);
    for (const m of matches(code, /DROP\s+TABLE\s+(?:IF\s+EXISTS\s+)?([\w".`]+)/gi)) gone.add(id(m[1]));
  }
  const byFile = new Map();
  for (const k of keys) {
    if (led.has(`${k.table}.${k.col}`) || gone.has(k.table)) continue;
    if (!byFile.has(k.file)) byFile.set(k.file, []);
    byFile.get(k.file).push({ name: `${k.table}.${k.col}`, index: k.index });
  }
  for (const [f, list] of byFile) report(f, list);

  function report(f, list) {
    if (!list.length) return;
    const names = [...new Set(list.map((x) => x.name))];
    push('database/foreign-key-no-index', { file: f, index: list[0].index, matchKey: names.join(','), message: `${names.length === 1 ? `\`${names[0]}\` has` : `${names.length} columns have`} no index: ${names.slice(0, 6).map((x) => `\`${x}\``).join(', ')}${names.length > 6 ? ` and ${names.length - 6} more` : ''}.` });
  }
}

function checkTerraformState(all, push) {
  const dirs = new Map();
  for (const f of all) {
    if (f.ext !== '.tf' || f.isTest || /(?:^|\/)(?:modules?|examples?)\//.test(f.path)) continue;
    const dir = posix.dirname(f.path);
    if (!dirs.has(dir)) dirs.set(dir, []);
    dirs.get(dir).push(f);
  }
  for (const files of dirs.values()) {
    const blocks = files.flatMap((f) => hclBlocks(view(f)?.raw || '').map((b) => ({ ...b, file: f })));
    const provider = blocks.find((b) => b.type === 'provider');
    if (!provider || !blocks.some((b) => b.type === 'resource')) continue;
    if (blocks.some((b) => b.type === 'terraform' && /\bbackend\s+"(?!local)|\bcloud\s*\{/.test(b.body))) continue;
    push('infra/tf-local-state', { file: provider.file, line: provider.line, matchKey: posix.dirname(provider.file.path), message: 'This folder creates resources and has no remote `backend`.' });
  }
}

const DEPLOYS = /\b(?:vercel\s+(?:deploy|--prod)|fly(?:ctl)?\s+deploy|kubectl\s+(?:apply|set\s+image|rollout)|helm\s+upgrade|wrangler\s+(?:deploy|publish)|serverless\s+deploy|sls\s+deploy|sst\s+deploy|gcloud\s+run\s+deploy|firebase\s+deploy|netlify\s+deploy|cdk\s+deploy|eb\s+deploy|railway\s+up)\b/;
const TESTS = /\b(?:(?:npm|yarn|pnpm|bun)\s+(?:run\s+)?(?:-\S+\s+)*test|vitest|jest|playwright\s+test|pytest|go\s+test|phpunit|rspec|turbo\s+(?:run\s+)?[\w\s-]*test|manage\.py\s+test|cypress\s+run|make\s+test|node\s+--test)/;

function checkDeployTests(ctx, all, push) {
  const flows = all.filter((f) => /(?:^|\/)\.github\/workflows\/[^/]+\.ya?ml$/.test(f.path));
  const tests = ctx.packages.some((p) => p.json.scripts?.test && !/no test specified/.test(p.json.scripts.test)) || all.some((f) => /(?:^|\/)test_\w+\.py$/.test(f.path));
  if (!tests || flows.some((f) => TESTS.test(view(f)?.code || ''))) return;
  for (const f of flows) {
    const m = (view(f)?.code || '').match(DEPLOYS);
    if (m) { push('ci/deploy-without-tests', { file: f, index: m.index, matchKey: f.path, message: `\`${m[0]}\` runs, and no workflow runs the tests.` }); return; }
  }
}
