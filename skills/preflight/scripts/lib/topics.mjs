// The 111 production topics: what a vibe-coded app is rarely told about. For each one this says what the code shows,
// and is honest about the rest: some things are settled in a dashboard, some only the owner knows, and many are not
// needed until an app is far bigger. A small app is not worse for having no shards.
import { view } from './context.mjs';
import { projectFacts } from './checklist.mjs';
import { hosting } from './rules/production.mjs';
import { RULES } from './rules/registry.mjs';
import { SEVERITY_RANK } from './util.mjs';

/**
 * n, title, area, and:
 *   rules  rule ids (or `area/*`) that look for a problem with it
 *   seen   text in code or settings that shows it is there; `dep` a package, `file` a path
 *   when   (facts) => is it relevant at all?   later  why not, when it is not
 *   ask    what only the owner can answer
 */
const T = (n, title, area, o = {}) => ({ n, title, area, ...o });
const SMALL = 'Not needed until one server or one database is no longer enough.';

// Ask these first: a wrong answer costs data, money or a night's sleep. In this order.
export const FIRST = [84, 55, 88, 58, 1, 14, 83, 6, 74, 36, 110, 109];

export const TOPICS = [
  // ---------- traffic ----------
  T(1, 'Rate limiting', 'Traffic', { rules: ['ai/no-rate-limit', 'auth/no-rate-limit-auth', 'auth/no-login-lockout', 'production/limiter-in-memory', 'production/sms-no-rate-limit', 'production/proxy-trusted-blindly', 'auth/client-ip-first-forwarded', 'auth/public-form-no-bot-check'], seen: /rate-?limit|throttle_classes|ThrottlerModule|slowapi|limit_req/i, dep: /rate-?limit|throttl|slowapi|flask-limiter|arcjet/i, when: (x) => x.server, later: 'No server code here.', ask: 'No limit was found in the code. Does your host or CDN limit logins, sign-ups, mails and AI calls per visitor?' }),
  T(2, 'Caching', 'Traffic', { rules: ['production/private-page-cached', 'infra/nginx-caches-private-pages', 'production/memory-grows'], seen: /unstable_cache|\brevalidate\b|cache-control|cacheLife|\buse cache\b|cache_page|\bsetex\b/i, dep: /redis|lru-cache|memcached|keyv|cachetools/i, when: (x) => x.cache, later: 'Nothing is cached, which is fine until a page is slow.' }),
  T(3, 'Load balancing', 'Traffic', { rules: ['infra/tf-weak-tls', 'production/session-in-memory'], seen: /aws_lb\b|upstream\s+\w+\s*\{|kind:\s*Ingress|type:\s*LoadBalancer/, when: (x) => x.box || x.k8s || x.tf, later: 'Your host spreads the traffic for you.', ask: 'If you run more than one copy of the app: does something in front spread the traffic and skip a broken copy?' }),
  T(4, 'Reverse proxies', 'Traffic', { rules: ['infra/nginx-alias-traversal', 'infra/nginx-header-injection', 'infra/nginx-autoindex', 'production/proxy-trusted-blindly'], seen: /proxy_pass|reverse_proxy|traefik\./, file: /(?:^|\/)(?:Caddyfile|nginx[\w.-]*\.conf)$/, when: (x) => x.box || x.k8s, later: 'Your host runs the proxy.', ask: 'Is there a proxy (Caddy, nginx, Cloudflare) in front of the app, or can its own port be reached from the internet?' }),
  T(5, 'API gateways', 'Traffic', { rules: ['infra/tf-public-function'], seen: /aws_api_gateway|aws_apigatewayv2|kong|krakend|google_api_gateway/i, when: (x) => x.gateway, later: 'Useful when several services share one address. One app does not need it.' }),
  T(6, 'CI/CD', 'Release', { rules: ['ci/*'], file: /(?:^|\/)(?:\.github\/workflows\/|\.gitlab-ci\.yml|\.circleci\/|bitbucket-pipelines|azure-pipelines|Jenkinsfile)/, ask: 'Does something run your tests before new code goes online?' }),
  T(7, 'Docker', 'Release', { rules: ['infra/docker*', 'infra/compose-*'], file: /(?:^|\/)(?:Dockerfile|Containerfile|compose[\w.-]*\.ya?ml|docker-compose)/i, when: (x) => x.container, later: 'No containers in this project.' }),
  T(8, 'Kubernetes', 'Release', { rules: ['infra/k8s-*'], seen: /kind:\s*(?:Deployment|StatefulSet)/, when: (x) => x.k8s, later: 'Not used, and rarely worth it before you have a team to run it.' }),
  T(9, 'Service discovery', 'Traffic', { seen: /\.svc\.cluster\.local|consul|eureka|aws_service_discovery/i, when: (x) => x.k8s || x.services > 2, later: 'Only for many services that have to find each other.', ask: 'Do services find each other by name, with no fixed IP addresses in the code?' }),
  // ---------- when something else breaks ----------
  T(10, 'Circuit breakers', 'Failure', { seen: /circuit.?breaker|CircuitBreaker/i, dep: /opossum|cockatiel|pybreaker|resilience4j|gobreaker/i, when: (x) => x.calls, later: 'No calls to other services found.', ask: 'When a service you depend on is down for an hour, does your app keep working without it?' }),
  T(11, 'Timeouts', 'Failure', { rules: ['production/call-no-timeout', 'production/server-no-timeout'], seen: /AbortSignal\.timeout|\btimeout\s*[:=]\s*\d|ReadHeaderTimeout|maxDuration/, when: (x) => x.calls, later: 'No calls to other services found.' }),
  T(12, 'Retries', 'Failure', { rules: ['production/retry-*', 'production/queue-poison-loop'], seen: /\bretries\b|maxRetries|max_retries|\bretry\s*\(/, dep: /p-retry|async-retry|tenacity|axios-retry/, when: (x) => x.calls, later: 'No calls to other services found.', ask: 'No retries were found. When a call to another service fails once, does the visitor get an error?' }),
  T(13, 'Exponential backoff', 'Failure', { rules: ['production/retry-no-backoff', 'production/retry-forever'], seen: /backoff|2\s*\*\*\s*\w*(?:attempt|retry|tries|\bi\b)|wait_exponential|Math\.pow\(\s*2/i, dep: /p-retry|async-retry|tenacity|exponential-backoff/, when: (x) => x.retries, later: 'Goes with retries, and there are none here.', ask: 'Do your retries wait longer after each try, with a maximum?' }),
  T(14, 'Idempotency', 'Failure', { rules: ['production/webhook-replay', 'production/get-changes-data', 'production/payment-no-idempotency-key', 'production/retry-charges-twice', 'auth/token-redeemed-two-steps'], seen: /idempot|onConflict|ON\s+CONFLICT|get_or_create|\.upsert\s*\(/i, when: (x) => x.server && (x.db || x.payments), later: 'Nothing here writes data.', ask: 'When someone taps Pay or Submit twice, do you get one order or two?' }),
  // ---------- background work ----------
  T(15, 'Message queues', 'Background work', { rules: ['production/queue-*', 'production/task-may-vanish', 'production/needs-a-running-server', 'production/work-after-response', 'infra/tf-queue-no-dead-letter'], seen: /new\s+Queue\s*\(|sqs|amqp|inngest|trigger\.dev|qstash|pgmq/i, dep: /bullmq|^bull$|amqplib|celery|kafkajs|inngest|@trigger\.dev|@upstash\/qstash|pg-boss|graphile-worker|\brq$/, when: (x) => x.server, later: 'No server code here.', ask: 'Which slow work (mails, reports, AI calls) runs while a visitor waits? That is what a queue is for.' }),
  T(16, 'Pub/Sub', 'Background work', { seen: /\b(?:redis|pub|publisher|pubsub|client|nats|mqtt)\w*\.publish\s*\(|aws_sns_topic|google_pubsub/i, when: (x) => x.queue || x.ws, later: 'Only when several parts must hear the same event.', ask: 'If you use Redis pub/sub: is it fine that messages are lost while nobody listens?' }),
  T(17, 'Event-driven architecture', 'Background work', { seen: /outbox|eventBus|EventEmitter2|aws_cloudwatch_event|EventBridge/i, when: (x) => x.queue, later: 'A bigger design. One app with one database does not need it.', ask: 'Is an event saved in the same transaction as the change it reports, so neither gets lost?' }),
  T(18, 'Distributed transactions', 'Background work', { rules: ['production/call-in-transaction', 'production/writes-not-atomic', 'production/write-error-ignored', 'production/write-never-runs'], seen: /\$transaction|\.transaction\s*\(|transaction\.atomic|\bBEGIN\b/, when: (x) => x.server && x.db, later: 'Nothing here writes to a database.' }),
  T(19, 'Saga pattern', 'Background work', { seen: /\b[sS]aga(?:s|Step|Pattern|Builder)\b|compensate\w*\s*\(|temporalio|step\.run\s*\(/, when: (x) => x.payments && x.queue, later: 'Only for orders that span several services.', ask: 'When step 3 of an order fails, what undoes steps 1 and 2 (refund, stock back)?' }),
  T(20, 'Dead letter queues', 'Background work', { rules: ['production/queue-poison-loop', 'production/queue-failures-unseen', 'infra/tf-queue-no-dead-letter'], seen: /dead.?letter|redrive_policy|removeOnFail|\.on\(\s*['"]failed['"]/i, when: (x) => x.queue, later: 'No queue in this project.' }),
  T(21, 'Cron jobs', 'Background work', { rules: ['production/cron-endpoint-open', 'production/needs-a-running-server', 'infra/k8s-cronjob-overlap'], seen: /"crons"\s*:|cron\.schedule|pg_cron|kind:\s*CronJob|crontab|CRON_SECRET/, dep: /node-cron|^cron$|node-schedule|celery|apscheduler/, when: (x) => x.cron, later: 'No scheduled jobs found.', ask: 'Would you notice if a scheduled job stopped running? A check-in service such as Healthchecks.io tells you.' }),
  // ---------- live updates ----------
  T(22, 'WebSockets', 'Live updates', { rules: ['production/websocket-*', 'production/needs-a-running-server'], seen: /WebSocketServer|socket\.io|\.websocket\(/, when: (x) => x.ws, later: 'Not used.' }),
  T(23, 'Long polling', 'Live updates', { rules: ['production/fast-polling'], seen: /refetchInterval|refreshInterval/, when: (x) => x.web, later: 'No pages here.' }),
  T(24, 'Server-Sent Events', 'Live updates', { rules: ['production/stream-no-cleanup'], seen: /text\/event-stream|EventSource/, when: (x) => x.sse, later: 'Not used.' }),
  // ---------- database ----------
  T(25, 'Database indexing', 'Database', { rules: ['database/foreign-key-no-index'], seen: /@@index|CREATE\s+(?:UNIQUE\s+)?INDEX|db_index\s*=\s*True|\bindex\(\s*['"]|\.index\(\s*\{/i, when: (x) => x.db, later: 'No database here.', ask: 'Have you looked at the slowest queries in your database dashboard?' }),
  T(26, 'Query optimization', 'Database', { rules: ['database/policy-slow-per-row', 'production/unbounded-query', 'web/unbounded-page-size'], seen: /EXPLAIN\s+ANALYZE|\btake\s*:|\bLIMIT\s+[\d$?]|\.limit\(|paginate/i, when: (x) => x.db, later: 'No database here.' }),
  T(27, 'N+1 queries', 'Database', { rules: ['production/query-in-loop'], seen: /select_related|prefetch_related|DataLoader|\binclude\s*:\s*\{|joinedload|selectinload/, when: (x) => x.db, later: 'No database here.' }),
  T(28, 'Connection pooling', 'Database', { rules: ['production/client-per-request', 'production/many-database-clients'], seen: /pgbouncer|pooler\.supabase|connection_limit|new\s+Pool\s*\(|\bpool_size\b|CONN_MAX_AGE|-pooler\.|\bdirectUrl\s*=/, when: (x) => x.db, later: 'No database here.', ask: 'On serverless: does DATABASE_URL point to the pooler of your database?' }),
  T(29, 'Read replicas', 'Database', { seen: /readReplicas|read_replica|replicate_source_db|READ_ONLY_URL|DATABASE_ROUTERS/i, when: (x) => x.replica, later: SMALL }),
  T(30, 'Sharding', 'Database', { seen: /\bshard(?:ing|_key|Key)\b/i, when: (x) => x.shard, later: 'Not needed below hundreds of gigabytes. An index and a bigger server come first.' }),
  T(31, 'Partitioning', 'Database', { seen: /PARTITION\s+BY/i, when: (x) => x.partition, later: 'Only for tables with tens of millions of rows, such as logs.' }),
  T(32, 'Replication', 'Database', { rules: ['infra/tf-public-database'], seen: /multi_az\s*=\s*true|availability_type\s*=\s*"REGIONAL"|streaming_replication/i, when: (x) => x.db, later: 'No database here.', ask: 'Does your database plan keep a second copy ready, or is the site down while one machine is replaced?' }),
  T(33, 'Leader election', 'Database', { seen: /leader.?election|pg_try_advisory_lock|coordination\.k8s\.io/i, when: (x) => x.many && x.cron, later: 'Only when several copies of the app must agree on which one does a job.', ask: 'With several copies running, what makes sure a scheduled job runs only once?' }),
  T(34, 'CAP theorem', 'Database', { when: (x) => x.replica || x.many && x.redis, later: 'With one database there is nothing to choose.', ask: 'When the copies of your data cannot reach each other: refuse to write, or accept and repair later? Money should refuse.' }),
  T(35, 'Eventual consistency', 'Database', { when: (x) => x.replica || x.queue, later: 'With one database everyone sees the same data.', ask: 'After saving, does the user see their own change at once, also when the page reads from a copy or a cache?' }),
  // ---------- at the same time ----------
  T(36, 'Optimistic locking', 'At the same time', { rules: ['production/lost-update'], seen: /\bversion\s*:\s*\{\s*increment|@Version\b|optimisticLock|\block_version\b|If-Match/i, when: (x) => x.server && x.db, later: 'Nothing here writes to a database.', ask: 'When two people edit the same record, does the second save silently erase the first?' }),
  T(37, 'Pessimistic locking', 'At the same time', { rules: ['production/lost-update'], seen: /FOR\s+UPDATE\b(?!\s+(?:USING|TO|WITH))|select_for_update|with_for_update|\.forUpdate\(/, when: (x) => x.server && x.db, later: 'Nothing here writes to a database.' }),
  T(38, 'Distributed locks', 'At the same time', { rules: ['production/lock-*'], seen: /redlock|advisory_x?act?_?lock|pg_advisory|['"]NX['"]|\bnx\s*[:=]\s*true/i, when: (x) => x.many || x.cron || x.redis, later: 'One copy of the app does not need them.' }),
  T(39, 'Race conditions', 'At the same time', { rules: ['production/lost-update', 'production/browser-sets-balance', 'production/shared-request-state', 'auth/token-redeemed-two-steps', 'ready/max-plus-one-number'], when: (x) => x.server, later: 'No server code here.' }),
  T(40, 'Deadlocks', 'At the same time', { rules: ['production/call-in-transaction', 'production/lock-no-expiry', 'database/migration-locks-table'], seen: /40P01|deadlock/i, when: (x) => x.server && x.db, later: 'No database here.' }),
  T(41, 'Memory leaks', 'At the same time', { rules: ['production/memory-grows', 'production/stream-no-cleanup', 'production/effect-no-cleanup', 'production/session-in-memory'] }),
  T(42, 'Garbage collection', 'At the same time', { rules: ['production/memory-grows', 'production/body-no-limit'], seen: /max-old-space-size|MaxRAMPercentage|GOMEMLIMIT/, when: (x) => x.box, later: 'Your host handles it.' }),
  T(43, 'Thread safety', 'At the same time', { rules: ['production/shared-request-state'], seen: /AsyncLocalStorage|contextvars|threading\.Lock|sync\.Mutex/, when: (x) => x.server, later: 'No server code here.' }),
  T(44, 'Backpressure', 'At the same time', { rules: ['production/unbounded-fan-out', 'production/body-no-limit', 'web/upload-without-limits'], seen: /p-limit|pLimit|concurrency\s*:|prefetch\(|Semaphore|pipeline\s*\(/, when: (x) => x.server, later: 'No server code here.' }),
  // ---------- growing ----------
  T(45, 'Autoscaling', 'Growing', { rules: ['infra/k8s-no-memory-limit'], seen: /HorizontalPodAutoscaler|aws_appautoscaling|minScale|maxScale|max-instances|min_machines_running/, when: (x) => x.box, later: 'Your host does it.', ask: 'Is there a maximum number of instances, so an attack does not become a bill?' }),
  T(46, 'Horizontal scaling', 'Growing', { rules: ['production/session-in-memory', 'production/limiter-in-memory', 'production/files-on-local-disk'], seen: /replicas:\s*(?:[2-9]|\d{2,})/, when: (x) => x.box, later: 'Your host starts more copies by itself.', ask: 'Would a second copy of the app work today? Uploads on the local disk and sessions in memory would break.' }),
  T(47, 'Vertical scaling', 'Growing', { when: (x) => x.box, later: 'Your host does it.', ask: 'Do you know how to give the server or database more memory, and how long it is down for that? It is the first thing to do when it gets slow.' }),
  T(48, 'CDN', 'Growing', { seen: /aws_cloudfront_distribution|cloudflare_(?:zone|record)|assetPrefix|\.b-cdn\.net|cf-connecting-ip/i, file: /(?:^|\/)(?:vercel\.json|netlify\.toml|wrangler\.(?:toml|jsonc?))$/, when: (x) => x.web, later: 'No pages here.', ask: 'Are images, scripts and styles served by a CDN? (`crowsnest scan` shows whether one answers for your domain.)' }),
  T(49, 'Edge caching', 'Growing', { rules: ['production/private-page-cached'], seen: /s-maxage|stale-while-revalidate|CDN-Cache-Control|\brevalidate\b/i, when: (x) => x.web, later: 'No pages here.' }),
  T(50, 'Cache invalidation', 'Growing', { rules: ['production/cache-never-expires'], seen: /revalidatePath|revalidateTag|updateTag|invalidateQueries|purge_?cache|cache\.delete/i, when: (x) => x.web || x.redis, later: 'Nothing is cached.', ask: 'After you change a price or delete a post, how long can visitors still see the old one?' }),
  // ---------- release ----------
  T(51, 'Feature flags', 'Release', { rules: ['production/auth-bypass-switch'], seen: /isFeatureEnabled|useFeatureFlag|getFeatureFlag|feature_?flags?/i, dep: /launchdarkly|posthog|unleash|flagsmith|growthbook|statsig|^flags$|openfeature/i, ask: 'Can you switch a new feature off without a new deploy? Every flag must also be checked on the server.' }),
  T(52, 'Blue-green deployment', 'Release', { rules: ['database/migration-breaks-running-app'], seen: /blue.?green/i, when: (x) => x.box, later: 'Your host starts the new version first and then switches.', ask: 'Is the new version running and healthy before the old one is stopped?' }),
  T(53, 'Canary releases', 'Release', { seen: /canary-weight|kind:\s*Rollout|traffic_?split/i, when: (x) => x.k8s, later: 'Worth it once a bad release costs real money. Preview deployments do most of it before.' }),
  T(54, 'Rolling deployments', 'Release', { rules: ['infra/k8s-no-readiness-probe', 'infra/k8s-blocks-maintenance', 'production/no-graceful-shutdown', 'infra/dockerfile-npm-start', 'database/migration-breaks-running-app'], seen: /rollingUpdate|maxUnavailable|min_healthy_percent/, when: (x) => x.box, later: 'Your host does it.' }),
  T(55, 'Rollbacks', 'Release', { rules: ['infra/k8s-floating-image', 'infra/dockerfile-floating-base', 'production/schema-push-on-deploy', 'database/migration-loses-data', 'database/migration-breaks-running-app'], seen: /rollout\s+undo|helm\s+rollback|revisionHistoryLimit/, ask: 'Have you gone back to the previous version once, on purpose? And does the previous version still work with the new database schema?' }),
  T(56, 'Health checks', 'Release', { rules: ['production/no-health-endpoint', 'production/async-route-crash', 'production/crash-ignored'], seen: /['"/](?:health|healthz|livez|readyz)\b|HEALTHCHECK/, when: (x) => x.server, later: 'No server code here.', ask: 'Does something outside your host open the site every minute and tell you when it fails?' }),
  T(57, 'Liveness & readiness probes', 'Release', { rules: ['infra/k8s-no-readiness-probe', 'infra/k8s-same-probes'], seen: /readinessProbe|livenessProbe|healthcheck:/, when: (x) => x.k8s || x.compose, later: 'For Kubernetes and Compose. A health check is the same idea.', ask: 'Does each service have a `healthcheck`, so the others wait until it is ready?' }),
  // ---------- watching ----------
  T(58, 'Monitoring', 'Watching', { rules: ['ready/no-security-logging', 'production/error-swallowed'], seen: /Sentry\.init|sentry_sdk\.init|datadog|newrelic|Bugsnag|Rollbar|appsignal/i, dep: /@sentry|sentry-sdk|dd-trace|newrelic|bugsnag|rollbar|highlight|axiom|betterstack/i, ask: 'Who gets a message, and how, when the site goes down at night?' }),
  T(59, 'Logging', 'Watching', { rules: ['ready/no-security-logging', 'ready/auth-failures-not-logged', 'ready/admin-actions-not-logged', 'ready/secrets-in-logs'], seen: /\bpino\b|winston|structlog|loguru|logging\.getLogger|slog\./, dep: /^pino|winston|structlog|loguru|@axiomhq|next-axiom/, when: (x) => x.server, later: 'No server code here.' }),
  T(60, 'Distributed tracing', 'Watching', { seen: /opentelemetry|tracesSampleRate|traces_sample_rate|traceparent/i, dep: /opentelemetry|@vercel\/otel|dd-trace/, when: (x) => x.server, later: 'No server code here.', ask: 'When one page is slow, can you see which call made it slow? Sentry tracing or OpenTelemetry shows it.' }),
  T(61, 'Metrics', 'Watching', { rules: ['production/internals-exposed', 'infra/nginx-status-public'], seen: /prom-client|prometheus|\.histogram\(|createHistogram|statsd/i, dep: /prom-client|prometheus|statsd|@vercel\/(?:analytics|speed-insights)|posthog/, when: (x) => x.server, later: 'No server code here.', ask: 'Can you say right now how many requests failed in the last hour?' }),
  T(62, 'Alerts', 'Watching', { seen: /aws_cloudwatch_metric_alarm|alertmanager|kind:\s*PrometheusRule|pagerduty|opsgenie/i, ask: 'Which three things wake you up? Suggested: site down, payments failing, error rate above 2 percent.' }),
  T(63, 'SLOs', 'Watching', { seen: /\bslos?\b.{0,40}(?:objective|target)/i, ask: 'How much may the site be down or slow in a month? 99.9 percent is 43 minutes. Write one number down.' }),
  T(64, 'SLIs', 'Watching', { ask: 'What do you measure to know that number? Usually: the share of requests answered without an error in under one second.' }),
  T(65, 'Error budgets', 'Watching', { ask: 'When this month\'s minutes are used up, do you stop new features and fix what is unstable first?' }),
  T(66, 'Observability', 'Watching', { rules: ['ready/no-security-logging'], seen: /opentelemetry|Sentry\.init|requestId|request_id|correlation.?id/i, dep: /@sentry|opentelemetry|sentry-sdk/, when: (x) => x.server, later: 'No server code here.', ask: 'When a customer reports an error, can you find their exact request in the logs?' }),
  // ---------- security ----------
  T(67, 'Secrets management', 'Security', { rules: ['secrets/*', 'exposure/*', 'git/*', 'infra/k8s-plain-secret', 'infra/tf-secret-in-code', 'infra/helm-default-password', 'infra/dockerfile-secret', 'auth/weak-secret-env', 'auth/hardcoded-signing-secret'], proves: true, ask: 'Can you replace every key within an hour if one leaks?' }),
  T(68, 'IAM', 'Security', { rules: ['infra/tf-iam-wildcard', 'infra/tf-assume-role-anyone', 'infra/k8s-cluster-admin', 'infra/k8s-anonymous-access', 'infra/k8s-risky-rights', 'auth/admin-*', 'auth/route-role-outlier', 'production/browser-sets-balance', 'database/rls-*', 'database/policy-*', 'database/security-*', 'database/definer-*', 'database/firebase-*', 'database/public-bucket', 'database/auth-users-exposed', 'database/function-runs-any-sql'], when: (x) => x.server || x.tf || x.k8s, later: 'No server or cloud files here.' }),
  T(69, 'OAuth', 'Security', { rules: ['production/oauth-*', 'auth/dangerous-account-linking'], seen: /response_type|OAuthProvider|signInWithOAuth|GoogleProvider|providers\s*:\s*\[/, dep: /next-auth|@auth\/|passport|arctic|openid-client|authlib|allauth|better-auth|@clerk/, when: (x) => x.auth, later: 'No sign-in here.' }),
  T(70, 'JWT rotation', 'Security', { rules: ['auth/jwt-*', 'auth/hardcoded-signing-secret', 'production/jwt-algorithm-not-pinned', 'production/clock-tolerance-wide'], seen: /createRemoteJWKSet|jwks|\bkid\b|refresh_?token/i, when: (x) => x.jwt, later: 'No tokens signed here. Your auth provider rotates its keys.', ask: 'Can you change the signing key without logging everyone out? Accept the old key for a while, and pick by `kid`.' }),
  T(71, 'TLS', 'Security', { rules: ['web/https-not-enforced', 'web/insecure-http', 'web/tls-verification-disabled', 'infra/tf-weak-tls', 'infra/nginx-old-tls', 'infra/k8s-ingress-no-tls', 'live/no-https-redirect', 'live/missing-hsts'], seen: /Strict-Transport-Security|SECURE_HSTS_SECONDS|sslmode=(?:require|verify)/i }),
  T(72, 'Encryption at rest', 'Security', { rules: ['infra/tf-unencrypted-storage', 'auth/plaintext-password', 'auth/weak-password-hash'], seen: /storage_encrypted\s*=\s*true|aes-256-gcm|pgsodium|supabase_vault|Fernet\(/i, when: (x) => x.db, later: 'Nothing is stored here.', ask: 'Managed databases encrypt the disk. Are things like ID numbers and tokens of other services also encrypted in the column?' }),
  T(73, 'Encryption in transit', 'Security', { rules: ['web/insecure-http', 'web/tls-verification-disabled', 'web/https-not-enforced', 'production/grpc-no-tls', 'infra/tf-weak-tls'] }),
  T(74, 'WAF', 'Security', { seen: /aws_wafv2|cloudflare_ruleset|modsecurity|azurerm_web_application_firewall/i, when: (x) => x.web || x.server, later: 'Nothing here is reachable from the internet.', ask: 'Is a firewall for websites switched on at your host or CDN? On Cloudflare and Vercel it is one setting.' }),
  T(75, 'DDoS protection', 'Security', { rules: ['production/server-no-timeout', 'production/body-no-limit', 'injection/regex-dos'], seen: /aws_shield|cloudflare_(?:zone|record)|cf-connecting-ip|cf-ray/i, when: (x) => x.web || x.server, later: 'Nothing here is reachable from the internet.', ask: 'Is the real address of your server hidden behind the CDN, and is there a spending limit?' }),
  T(76, 'CORS', 'Security', { rules: ['web/cors-*', 'infra/nginx-cors-any', 'live/cors-reflects-origin', 'web/server-actions-any-origin'], when: (x) => x.server, later: 'No server code here.' }),
  T(77, 'CSRF', 'Security', { rules: ['auth/csrf-*', 'production/get-changes-data', 'web/server-actions-any-origin', 'production/websocket-no-origin-check'], when: (x) => x.server && (x.cookies || x.auth), later: 'No cookie sign-in here.' }),
  T(78, 'SQL injection', 'Security', { rules: ['injection/sql', 'injection/nosql', 'injection/like-wildcards', 'database/function-runs-any-sql'], when: (x) => x.db, later: 'No database here.' }),
  T(79, 'XSS', 'Security', { rules: ['injection/xss', 'injection/regex-html-sanitizer', 'web/svg-*', 'live/missing-csp', 'live/weak-csp', 'ai/llm-output-to-sink', 'production/message-from-anywhere', 'infra/nginx-headers-lost'], when: (x) => x.web, later: 'No pages here.' }),
  T(80, 'SSRF', 'Security', { rules: ['injection/ssrf', 'infra/nginx-open-proxy', 'infra/tf-metadata-v1', 'web/image-proxy-wildcard'], when: (x) => x.server, later: 'No server code here.' }),
  // ---------- recovery ----------
  T(81, 'Database migrations', 'Recovery', { rules: ['database/migration-*', 'production/schema-push-on-deploy', 'production/schema-auto-sync'], file: /(?:^|\/)(?:migrations?|alembic|drizzle)\//, when: (x) => x.db, later: 'No database here.', ask: 'Are schema changes saved as files, or typed into a dashboard?' }),
  T(82, 'Schema versioning', 'Recovery', { rules: ['production/schema-auto-sync', 'production/schema-push-on-deploy'], file: /(?:^|\/)(?:migrations?|alembic\/versions|drizzle)\/.*\d/, when: (x) => x.db, later: 'No database here.', ask: 'Can you rebuild the same empty database from the files in this project?' }),
  T(83, 'Disaster recovery', 'Recovery', { rules: ['infra/tf-local-state', 'infra/tf-easy-to-delete'], when: (x) => x.db, later: 'Nothing is stored here. The code in git is enough.', ask: 'If your hosting account were gone tomorrow, how long until you are back, and how much data is lost?' }),
  T(84, 'Backups', 'Recovery', { rules: ['infra/tf-no-backups', 'infra/compose-database-no-volume', 'database/migration-loses-data', 'production/files-on-local-disk'], seen: /pg_dump|backup_retention_period\s*=\s*[1-9]|point_in_time_recovery|restic|wal-g|litestream|pgbackrest/i, when: (x) => x.db, later: 'Nothing is stored here.', ask: 'When did you last restore a backup and look whether the data was there? Is one copy outside your hosting account?' }),
  T(85, 'Failover', 'Recovery', { seen: /multi_az\s*=\s*true|failover_group|\bsentinels\b|automatic_failover_enabled\s*=\s*true/, when: (x) => x.box && x.db, later: 'Your host replaces a broken machine.', ask: 'When the database machine dies, does another take over by itself, or do you?' }),
  T(86, 'Multi-region deployment', 'Recovery', { seen: /primary_region|provider\s*=\s*aws\.(?!default)\w+|"regions"\s*:\s*\[[^\]]*,/, when: (x) => x.regions, later: 'Not needed for most apps. It doubles the cost and brings the hard data problems with it. Put the app in the region where your users and your database are.' }),
  T(87, 'Chaos engineering', 'Recovery', { seen: /chaos-mesh|litmuschaos|toxiproxy|gremlin/i, when: (x) => x.k8s && x.many, later: 'For big teams. The small version: switch your payment or AI service off on a test copy and look what the visitor sees.' }),
  // ---------- cost and speed ----------
  T(88, 'Cost optimization', 'Cost and speed', { rules: ['ai/no-output-cap', 'ai/model-from-client', 'ai/no-rate-limit', 'production/fast-polling', 'production/sms-no-rate-limit'], seen: /aws_budgets_budget|max_tokens|maxOutputTokens|max-instances/, ask: 'Is a monthly spending limit set at your host, your database and your AI provider?' }),
  T(89, 'Cold starts', 'Cost and speed', { rules: ['production/server-calls-itself'], seen: /runtime\s*=\s*['"]edge['"]|provisioned_concurrent|min-instances|minInstances/, when: (x) => x.serverless, later: 'A server that always runs has none.', ask: 'How long does the first request take after an hour of silence?' }),
  T(90, 'Serverless limits', 'Cost and speed', { rules: ['production/needs-a-running-server', 'production/work-after-response', 'production/limiter-in-memory', 'production/files-on-local-disk'], seen: /maxDuration|waitUntil\(/, when: (x) => x.serverless, later: 'Not serverless.', ask: 'What is your longest job, and what is the time limit of your plan?' }),
  T(91, 'Latency', 'Cost and speed', { rules: ['production/query-in-loop', 'production/event-loop-blocked', 'database/policy-slow-per-row', 'production/server-calls-itself'], when: (x) => x.server, later: 'No server code here.', ask: 'Are the app and the database in the same region? Every query pays that distance.' }),
  T(92, 'Throughput', 'Cost and speed', { rules: ['production/dev-server-in-production', 'production/event-loop-blocked', 'production/client-per-request', 'production/unbounded-query'], seen: /k6\/http|artillery|locust|autocannon/i, dep: /^k6$|artillery|locust|autocannon/, when: (x) => x.server, later: 'No server code here.', ask: 'How many visitors at once can it take? Try with k6 on a test copy before a launch does it for you.' }),
  T(93, 'P99 latency', 'Cost and speed', { rules: ['production/call-no-timeout'], seen: /\bp9[59]\b|percentile/i, when: (x) => x.server, later: 'No server code here.', ask: 'How long do the slowest 1 in 100 requests take? The average hides them.' }),
  T(94, 'Tail latency', 'Cost and speed', { rules: ['production/call-no-timeout', 'production/event-loop-blocked', 'production/unbounded-query'], when: (x) => x.server, later: 'No server code here.' }),
  // ---------- network and APIs ----------
  T(95, 'Network partitions', 'Network and APIs', { rules: ['production/call-no-timeout', 'production/lock-released-by-anyone'], when: (x) => x.many || x.queue, later: 'Matters when several servers must agree with each other.', ask: 'When the app reaches Redis but not the database (or the other way round), what does the visitor see?' }),
  T(96, 'Clock skew', 'Network and APIs', { rules: ['production/clock-tolerance-wide', 'production/webhook-no-replay-window'], seen: /clockTolerance|leeway\s*=|allowedClockSkew/i, when: (x) => x.server, later: 'No server code here.' }),
  T(97, 'DNS', 'Network and APIs', { when: (x) => x.web || x.server, later: 'No website here.', ask: 'Is two-step login and domain lock on at your registrar? Who else can change your DNS? (`crowsnest scan` checks the records.)' }),
  T(98, 'TCP vs UDP', 'Network and APIs', { seen: /\bdgram\b|SOCK_DGRAM|net\.ListenUDP/, when: (x) => x.udp, later: 'Web apps use TCP (and QUIC, which brings its own guarantees). Only games, voice and DNS need this choice.' }),
  T(99, 'HTTP/2 & HTTP/3', 'Network and APIs', { seen: /\bhttp2\s+on|listen\s+443[^;]*http2|http2_push|\bh3\b.*quic/i, when: (x) => x.box, later: 'Your host switches them on.', ask: 'Does your proxy speak HTTP/2? (`crowsnest scan` tests your domain.)' }),
  T(100, 'gRPC', 'Network and APIs', { rules: ['production/grpc-no-tls'], seen: /@grpc\/grpc-js|google\.golang\.org\/grpc|import grpc/, when: (x) => x.grpc, later: 'Not used.' }),
  T(101, 'Webhooks', 'Network and APIs', { rules: ['payments/*webhook*', 'production/webhook-*'], seen: /constructEvent|x-hub-signature|svix/i, when: (x) => x.webhook, later: 'No webhooks here.' }),
  T(102, 'API versioning', 'Network and APIs', { seen: /['"`]\/api\/v\d|['"`]\/v\d\/|apiVersion\s*:\s*['"]\d{4}/, when: (x) => x.server, later: 'No server code here.', ask: 'Do others (or your phone app) use your API? Then old versions have to keep working.' }),
  T(103, 'Semantic versioning', 'Network and APIs', { file: /(?:^|\/)(?:CHANGELOG(?:\.md)?$|\.changeset\/config\.json|release-please-config\.json|\.releaserc)/i, when: (x) => x.published, later: 'For packages that others install. An app needs only a way to say which version is live.', ask: 'Does the version number tell people which update can break their code, and does a changelog say how?' }),
  // ---------- infrastructure ----------
  T(104, 'Infrastructure as Code', 'Infrastructure', { rules: ['infra/tf-*'], file: /\.tf$|(?:^|\/)(?:Pulumi\.ya?ml|cdk\.json|sst\.config\.ts|supabase\/config\.toml|render\.ya?ml|fly\.toml|vercel\.json)$/, ask: 'Could someone else set up the same hosting from the files in this project, or only from your memory of the dashboard?' }),
  T(105, 'Terraform', 'Infrastructure', { rules: ['infra/tf-*'], file: /\.tf$/, when: (x) => x.tf, later: 'Not used. The settings of your host are enough for one app.' }),
  T(106, 'Helm charts', 'Infrastructure', { rules: ['infra/helm-*'], file: /(?:^|\/)Chart\.ya?ml$/, when: (x) => x.helm, later: 'Not used.' }),
  T(107, 'Build caching', 'Infrastructure', { rules: ['infra/dockerfile-slow-builds', 'ci/cache-in-release'], seen: /actions\/cache|cache-from|cache:\s*['"]?(?:npm|pnpm|yarn|pip)|--mount=type=cache/, when: (x) => x.container || x.ci, later: 'Your host caches builds.' }),
  T(108, 'Dependency hell', 'Infrastructure', { rules: ['deps/*'], proves: true, file: /(?:^|\/)(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lock|uv\.lock|poetry\.lock|go\.sum|Cargo\.lock|composer\.lock)$/ }),
  // ---------- people ----------
  T(109, 'Production incidents', 'People', { file: /(?:^|\/)(?:runbooks?|incidents?|on-?call)(?:\/|[\w-]*\.md$)/i, ask: 'Is there one page that says what to do when the site is down: who, where to look, how to go back, whom to tell?' }),
  T(110, 'On-call', 'People', { ask: 'Who answers when you are asleep, ill or on a flight, and do they have the logins?' }),
  T(111, 'Postmortems', 'People', { file: /(?:^|\/)(?:post-?mortems?|incidents?)\//i, ask: 'After something breaks, do you write down what happened and the one change that stops it from happening again?' }),
];

export const TOPIC_STATUS = {
  problem: 'To fix', 'in-place': 'In place', clear: 'Checked, no problem found', answered: 'Answered by you', ask: 'Only you know', later: 'Not needed now',
};

const matchesRule = (pattern, id) => (pattern.includes('*') ? new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`).test(id) : pattern === id);

/** Files that say how the app runs: code and settings, no tests, no prose, no lockfiles. */
const readable = (f) => !f.isTest && !f.isBuilt && !f.isDoc && !f.isLockfile && ['js', 'py', 'php', 'sql', 'yaml', 'docker', 'json', 'toml', 'text'].includes(f.lang) && !['.css', '.scss', '.csv', '.svg', '.html', '.log', '.lock'].includes(f.ext) && f.size < 400_000 && !/(?:^|\/)(?:locales?|i18n|messages|translations)\//.test(f.path);

export function topicFacts(ctx) {
  const all = [...ctx.fileMap.values()];
  const full = { ...ctx, files: all, _facts: undefined, _hosting: undefined };
  const base = projectFacts(full);
  const host = hosting(full);
  const names = [...ctx.deps.keys(), ...ctx.python];
  const dep = (re) => names.some((n) => re.test(n));
  const path = (re) => all.some((f) => !f.isTest && re.test(f.path));
  const use = {
    calls: /(?<![\w.])fetch\s*\(|axios|requests\.(?:get|post)|httpx|curl_init|http\.(?:Get|Post)\(|stripe|openai|anthropic/i,
    queue: /new\s+Queue\s*\(|\bsqs\b|amqplib|inngest|qstash|pgmq|celery/i,
    cron: /"crons"\s*:|cron\.schedule|pg_cron|kind:\s*CronJob|\/api\/cron|new\s+CronJob|setInterval\([^)]*\b(?:job|sync|clean)/i,
    ws: /WebSocketServer|['"]socket\.io['"]|\.websocket\s*\(/,
    sse: /text\/event-stream|new\s+EventSource/,
    grpc: /@grpc\/grpc-js|google\.golang\.org\/grpc|^import grpc/m,
    udp: /\bdgram\b|SOCK_DGRAM|net\.ListenUDP/,
    jwt: /jsonwebtoken|SignJWT|jwt\.(?:sign|encode|verify|decode)|jose/,
    webhook: /webhook/i,
    retries: /\bretries\b|maxRetries|max_retries|\bretry\s*\(|attempt\s*(?:<|\+\+)/,
    cache: /unstable_cache|\brevalidate\b|cache-control|cacheLife|cache_page|lru_cache|proxy_cache\s+\w/i,
    replica: /readReplicas|read_replica|replicate_source_db|DATABASE_ROUTERS/i,
    shard: /\bshard(?:_key|Key|ing)\b/,
    partition: /PARTITION\s+BY\s+(?:RANGE|LIST|HASH)/i,
    gateway: /aws_api_gateway|aws_apigatewayv2|krakend|google_api_gateway/i,
    k8s: /^[ \t]*kind:\s*(?:Deployment|StatefulSet|DaemonSet|CronJob|Ingress)\s*$/m,
  };
  const found = {};
  for (const f of all) {
    if (!readable(f) || f.isNonProd && f.lang === 'js') continue;
    const code = view(f)?.code;
    if (!code) continue;
    for (const [k, re] of Object.entries(use)) if (!found[k] && re.test(code)) found[k] = true;
  }
  return {
    ...base,
    ...found,
    queue: found.queue || dep(/bullmq|^bull$|amqplib|celery|kafkajs|pg-boss|graphile-worker|@trigger\.dev/),
    cron: found.cron || dep(/node-cron|^cron$|node-schedule|apscheduler/),
    cache: found.cache || dep(/redis|lru-cache|memcached|keyv|cachetools/),
    redis: dep(/redis/) || path(/redis/i),
    container: host.container.length > 0 || path(/(?:^|\/)(?:docker-)?compose[\w.-]*\.ya?ml$/i),
    compose: path(/(?:^|\/)(?:docker-)?compose[\w.-]*\.ya?ml$/i),
    box: host.box || !!found.k8s,
    serverless: host.serverless || host.next || host.cloud,
    many: host.many,
    helm: path(/(?:^|\/)Chart\.ya?ml$/),
    tf: path(/\.tf$/),
    ci: path(/(?:^|\/)\.github\/workflows\//),
    services: host.container.length,
    regions: all.some((f) => ['vercel.json', 'fly.toml'].includes(f.base) && /"regions"\s*:\s*\[[^\]]*,/.test(view(f)?.raw || '')),
    published: ctx.packages.some((p) => p.json.name && !p.json.private && (p.json.exports || p.json.bin || p.json.files) && p.json.version),
  };
}

/**
 * One row per topic: { n, title, area, status, note, ask, findings, rules }.
 * `answers` comes from the config file: { "84": "Restored on 2 December" }.
 */
export function buildTopics(ctx, findings, answers = {}) {
  const facts = topicFacts(ctx);
  const names = [...ctx.deps.keys(), ...ctx.python];
  const evidence = findEvidence([...ctx.fileMap.values()], names);
  const ids = [...RULES.keys()];
  return TOPICS.map((t) => {
    const mine = (id) => (t.rules || []).some((p) => matchesRule(p, id));
    const hits = findings.filter((f) => mine(f.ruleId) && SEVERITY_RANK[f.severity] > 0);
    const rules = ids.filter(mine).length;
    const row = { n: t.n, title: t.title, area: t.area, ask: null, findings: hits.length, rules: [...new Set(hits.map((f) => f.ruleId))] };
    const answer = answers[t.n] ?? answers[t.title];
    const seen = evidence.get(t.n);
    if (hits.length) {
      const first = hits.reduce((a, f) => (SEVERITY_RANK[f.severity] > SEVERITY_RANK[a.severity] ? f : a));
      return { ...row, status: 'problem', severity: first.severity, note: `${first.title}${first.file && first.file !== '(project)' ? ` (${first.file}${first.line ? `:${first.line}` : ''})` : ''}${hits.length > 1 ? ` and ${hits.length - 1} more` : ''}` };
    }
    if (typeof answer === 'string' && answer.trim()) return { ...row, status: 'answered', note: answer.trim().slice(0, 300) };
    if (t.when && !t.when(facts)) return { ...row, status: 'later', note: t.later };
    if (seen) return { ...row, status: 'in-place', note: `Seen in ${seen}`, ask: t.ask || null };
    // Rules that found nothing are an answer only when there is nothing else to ask.
    if (rules && (t.proves || !t.ask)) return { ...row, status: 'clear', note: `${rules} rule${rules > 1 ? 's' : ''}, nothing found`, ask: t.ask || null };
    return { ...row, status: 'ask', note: t.ask || t.later || '', ask: t.ask || null };
  });
}

function findEvidence(files, names) {
  const out = new Map();
  for (const t of TOPICS) {
    const d = t.dep && names.find((n) => t.dep.test(n));
    if (d) out.set(t.n, `the package \`${d}\``);
    else if (t.file) {
      const f = files.find((x) => !x.isTest && t.file.test(x.path));
      if (f) out.set(t.n, `\`${f.path}\``);
    }
  }
  const open = TOPICS.filter((t) => t.seen && !out.has(t.n));
  for (const f of files) {
    if (!open.length) break;
    if (!readable(f) || f.isNonProd) continue;
    const v = view(f);
    if (!v) continue;
    for (let i = open.length - 1; i >= 0; i--) {
      const m = v.code.match(open[i].seen);
      if (m) { out.set(open[i].n, `\`${f.path}:${v.pos(m.index).line}\``); open.splice(i, 1); }
    }
  }
  return out;
}

export const topicSummary = (rows) => Object.fromEntries(Object.keys(TOPIC_STATUS).map((s) => [s, rows.filter((r) => r.status === s).length]));
