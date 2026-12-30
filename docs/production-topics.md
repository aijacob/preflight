# Production topics

The 111 things a vibe-coded app is rarely told about, and what preflight does about each. `preflight production` shows them for your project. Generated from `lib/topics.mjs`; do not edit by hand.

Rules look for a problem. "Looks for it" means preflight also searches the code and settings for a sign that it is there. What no scanner can see is a question for you. A topic that your project does not need is marked "Not needed now", with the reason.

## Traffic

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 1 | Rate limiting | 8: `ai/no-rate-limit`, `auth/no-rate-limit-auth`, `auth/no-login-lockout`, `production/limiter-in-memory`, `production/sms-no-rate-limit`, `production/proxy-trusted-blindly`, `auth/client-ip-first-forwarded`, `auth/public-form-no-bot-check` | Yes | No limit was found in the code. Does your host or CDN limit logins, sign-ups, mails and AI calls per visitor? | No server code here. |
| 2 | Caching | 3: `production/private-page-cached`, `infra/nginx-caches-private-pages`, `production/memory-grows` | Yes |  | Nothing is cached, which is fine until a page is slow. |
| 3 | Load balancing | 2: `infra/tf-weak-tls`, `production/session-in-memory` | Yes | If you run more than one copy of the app: does something in front spread the traffic and skip a broken copy? | Your host spreads the traffic for you. |
| 4 | Reverse proxies | 4: `infra/nginx-alias-traversal`, `infra/nginx-header-injection`, `infra/nginx-autoindex`, `production/proxy-trusted-blindly` | Yes | Is there a proxy (Caddy, nginx, Cloudflare) in front of the app, or can its own port be reached from the internet? | Your host runs the proxy. |
| 5 | API gateways | 1: `infra/tf-public-function` | Yes |  | Useful when several services share one address. One app does not need it. |
| 9 | Service discovery |  | Yes | Do services find each other by name, with no fixed IP addresses in the code? | Only for many services that have to find each other. |

## Release

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 6 | CI/CD | 26: `ci/*` | Yes | Does something run your tests before new code goes online? |  |
| 7 | Docker | 10: `infra/docker*`, `infra/compose-*` | Yes |  | No containers in this project. |
| 8 | Kubernetes | 15: `infra/k8s-*` | Yes |  | Not used, and rarely worth it before you have a team to run it. |
| 51 | Feature flags | 1: `production/auth-bypass-switch` | Yes | Can you switch a new feature off without a new deploy? Every flag must also be checked on the server. |  |
| 52 | Blue-green deployment | 1: `database/migration-breaks-running-app` | Yes | Is the new version running and healthy before the old one is stopped? | Your host starts the new version first and then switches. |
| 53 | Canary releases |  | Yes |  | Worth it once a bad release costs real money. Preview deployments do most of it before. |
| 54 | Rolling deployments | 5: `infra/k8s-no-readiness-probe`, `infra/k8s-blocks-maintenance`, `production/no-graceful-shutdown`, `infra/dockerfile-npm-start`, `database/migration-breaks-running-app` | Yes |  | Your host does it. |
| 55 | Rollbacks | 5: `infra/k8s-floating-image`, `infra/dockerfile-floating-base`, `production/schema-push-on-deploy`, `database/migration-loses-data`, `database/migration-breaks-running-app` | Yes | Have you gone back to the previous version once, on purpose? And does the previous version still work with the new database schema? |  |
| 56 | Health checks | 3: `production/no-health-endpoint`, `production/async-route-crash`, `production/crash-ignored` | Yes | Does something outside your host open the site every minute and tell you when it fails? | No server code here. |
| 57 | Liveness & readiness probes | 2: `infra/k8s-no-readiness-probe`, `infra/k8s-same-probes` | Yes | Does each service have a `healthcheck`, so the others wait until it is ready? | For Kubernetes and Compose. A health check is the same idea. |

## Failure

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 10 | Circuit breakers |  | Yes | When a service you depend on is down for an hour, does your app keep working without it? | No calls to other services found. |
| 11 | Timeouts | 2: `production/call-no-timeout`, `production/server-no-timeout` | Yes |  | No calls to other services found. |
| 12 | Retries | 4: `production/retry-*`, `production/queue-poison-loop` | Yes | No retries were found. When a call to another service fails once, does the visitor get an error? | No calls to other services found. |
| 13 | Exponential backoff | 2: `production/retry-no-backoff`, `production/retry-forever` | Yes | Do your retries wait longer after each try, with a maximum? | Goes with retries, and there are none here. |
| 14 | Idempotency | 5: `production/webhook-replay`, `production/get-changes-data`, `production/payment-no-idempotency-key`, `production/retry-charges-twice`, `auth/token-redeemed-two-steps` | Yes | When someone taps Pay or Submit twice, do you get one order or two? | Nothing here writes data. |

## Background work

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 15 | Message queues | 6: `production/queue-*`, `production/task-may-vanish`, `production/needs-a-running-server`, `production/work-after-response`, `infra/tf-queue-no-dead-letter` | Yes | Which slow work (mails, reports, AI calls) runs while a visitor waits? That is what a queue is for. | No server code here. |
| 16 | Pub/Sub |  | Yes | If you use Redis pub/sub: is it fine that messages are lost while nobody listens? | Only when several parts must hear the same event. |
| 17 | Event-driven architecture |  | Yes | Is an event saved in the same transaction as the change it reports, so neither gets lost? | A bigger design. One app with one database does not need it. |
| 18 | Distributed transactions | 4: `production/call-in-transaction`, `production/writes-not-atomic`, `production/write-error-ignored`, `production/write-never-runs` | Yes |  | Nothing here writes to a database. |
| 19 | Saga pattern |  | Yes | When step 3 of an order fails, what undoes steps 1 and 2 (refund, stock back)? | Only for orders that span several services. |
| 20 | Dead letter queues | 3: `production/queue-poison-loop`, `production/queue-failures-unseen`, `infra/tf-queue-no-dead-letter` | Yes |  | No queue in this project. |
| 21 | Cron jobs | 3: `production/cron-endpoint-open`, `production/needs-a-running-server`, `infra/k8s-cronjob-overlap` | Yes | Would you notice if a scheduled job stopped running? A check-in service such as Healthchecks.io tells you. | No scheduled jobs found. |

## Live updates

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 22 | WebSockets | 4: `production/websocket-*`, `production/needs-a-running-server` | Yes |  | Not used. |
| 23 | Long polling | 1: `production/fast-polling` | Yes |  | No pages here. |
| 24 | Server-Sent Events | 1: `production/stream-no-cleanup` | Yes |  | Not used. |

## Database

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 25 | Database indexing | 1: `database/foreign-key-no-index` | Yes | Have you looked at the slowest queries in your database dashboard? | No database here. |
| 26 | Query optimization | 3: `database/policy-slow-per-row`, `production/unbounded-query`, `web/unbounded-page-size` | Yes |  | No database here. |
| 27 | N+1 queries | 1: `production/query-in-loop` | Yes |  | No database here. |
| 28 | Connection pooling | 2: `production/client-per-request`, `production/many-database-clients` | Yes | On serverless: does DATABASE_URL point to the pooler of your database? | No database here. |
| 29 | Read replicas |  | Yes |  | Not needed until one server or one database is no longer enough. |
| 30 | Sharding |  | Yes |  | Not needed below hundreds of gigabytes. An index and a bigger server come first. |
| 31 | Partitioning |  | Yes |  | Only for tables with tens of millions of rows, such as logs. |
| 32 | Replication | 1: `infra/tf-public-database` | Yes | Does your database plan keep a second copy ready, or is the site down while one machine is replaced? | No database here. |
| 33 | Leader election |  | Yes | With several copies running, what makes sure a scheduled job runs only once? | Only when several copies of the app must agree on which one does a job. |
| 34 | CAP theorem |  |  | When the copies of your data cannot reach each other: refuse to write, or accept and repair later? Money should refuse. | With one database there is nothing to choose. |
| 35 | Eventual consistency |  |  | After saving, does the user see their own change at once, also when the page reads from a copy or a cache? | With one database everyone sees the same data. |

## At the same time

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 36 | Optimistic locking | 1: `production/lost-update` | Yes | When two people edit the same record, does the second save silently erase the first? | Nothing here writes to a database. |
| 37 | Pessimistic locking | 1: `production/lost-update` | Yes |  | Nothing here writes to a database. |
| 38 | Distributed locks | 2: `production/lock-*` | Yes |  | One copy of the app does not need them. |
| 39 | Race conditions | 5: `production/lost-update`, `production/browser-sets-balance`, `production/shared-request-state`, `auth/token-redeemed-two-steps`, `ready/max-plus-one-number` |  |  | No server code here. |
| 40 | Deadlocks | 3: `production/call-in-transaction`, `production/lock-no-expiry`, `database/migration-locks-table` | Yes |  | No database here. |
| 41 | Memory leaks | 4: `production/memory-grows`, `production/stream-no-cleanup`, `production/effect-no-cleanup`, `production/session-in-memory` |  |  |  |
| 42 | Garbage collection | 2: `production/memory-grows`, `production/body-no-limit` | Yes |  | Your host handles it. |
| 43 | Thread safety | 1: `production/shared-request-state` | Yes |  | No server code here. |
| 44 | Backpressure | 3: `production/unbounded-fan-out`, `production/body-no-limit`, `web/upload-without-limits` | Yes |  | No server code here. |

## Growing

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 45 | Autoscaling | 1: `infra/k8s-no-memory-limit` | Yes | Is there a maximum number of instances, so an attack does not become a bill? | Your host does it. |
| 46 | Horizontal scaling | 3: `production/session-in-memory`, `production/limiter-in-memory`, `production/files-on-local-disk` | Yes | Would a second copy of the app work today? Uploads on the local disk and sessions in memory would break. | Your host starts more copies by itself. |
| 47 | Vertical scaling |  |  | Do you know how to give the server or database more memory, and how long it is down for that? It is the first thing to do when it gets slow. | Your host does it. |
| 48 | CDN |  | Yes | Are images, scripts and styles served by a CDN? (`crowsnest scan` shows whether one answers for your domain.) | No pages here. |
| 49 | Edge caching | 1: `production/private-page-cached` | Yes |  | No pages here. |
| 50 | Cache invalidation | 1: `production/cache-never-expires` | Yes | After you change a price or delete a post, how long can visitors still see the old one? | Nothing is cached. |

## Watching

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 58 | Monitoring | 2: `ready/no-security-logging`, `production/error-swallowed` | Yes | Who gets a message, and how, when the site goes down at night? |  |
| 59 | Logging | 4: `ready/no-security-logging`, `ready/auth-failures-not-logged`, `ready/admin-actions-not-logged`, `ready/secrets-in-logs` | Yes |  | No server code here. |
| 60 | Distributed tracing |  | Yes | When one page is slow, can you see which call made it slow? Sentry tracing or OpenTelemetry shows it. | No server code here. |
| 61 | Metrics | 2: `production/internals-exposed`, `infra/nginx-status-public` | Yes | Can you say right now how many requests failed in the last hour? | No server code here. |
| 62 | Alerts |  | Yes | Which three things wake you up? Suggested: site down, payments failing, error rate above 2 percent. |  |
| 63 | SLOs |  | Yes | How much may the site be down or slow in a month? 99.9 percent is 43 minutes. Write one number down. |  |
| 64 | SLIs |  |  | What do you measure to know that number? Usually: the share of requests answered without an error in under one second. |  |
| 65 | Error budgets |  |  | When this month's minutes are used up, do you stop new features and fix what is unstable first? |  |
| 66 | Observability | 1: `ready/no-security-logging` | Yes | When a customer reports an error, can you find their exact request in the logs? | No server code here. |

## Security

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 67 | Secrets management | 97: `secrets/*`, `exposure/*`, `git/*`, `infra/k8s-plain-secret`, `infra/tf-secret-in-code`, `infra/helm-default-password`, `infra/dockerfile-secret`, `auth/weak-secret-env`, `auth/hardcoded-signing-secret` |  | Can you replace every key within an hour if one leaks? |  |
| 68 | IAM | 24: `infra/tf-iam-wildcard`, `infra/tf-assume-role-anyone`, `infra/k8s-cluster-admin`, `infra/k8s-anonymous-access`, `infra/k8s-risky-rights`, `auth/admin-*`, `auth/route-role-outlier`, `production/browser-sets-balance`, `database/rls-*`, `database/policy-*`, `database/security-*`, `database/definer-*`, `database/firebase-*`, `database/public-bucket`, `database/auth-users-exposed`, `database/function-runs-any-sql` |  |  | No server or cloud files here. |
| 69 | OAuth | 3: `production/oauth-*`, `auth/dangerous-account-linking` | Yes |  | No sign-in here. |
| 70 | JWT rotation | 6: `auth/jwt-*`, `auth/hardcoded-signing-secret`, `production/jwt-algorithm-not-pinned`, `production/clock-tolerance-wide` | Yes | Can you change the signing key without logging everyone out? Accept the old key for a while, and pick by `kid`. | No tokens signed here. Your auth provider rotates its keys. |
| 71 | TLS | 8: `web/https-not-enforced`, `web/insecure-http`, `web/tls-verification-disabled`, `infra/tf-weak-tls`, `infra/nginx-old-tls`, `infra/k8s-ingress-no-tls`, `live/no-https-redirect`, `live/missing-hsts` | Yes |  |  |
| 72 | Encryption at rest | 3: `infra/tf-unencrypted-storage`, `auth/plaintext-password`, `auth/weak-password-hash` | Yes | Managed databases encrypt the disk. Are things like ID numbers and tokens of other services also encrypted in the column? | Nothing is stored here. |
| 73 | Encryption in transit | 5: `web/insecure-http`, `web/tls-verification-disabled`, `web/https-not-enforced`, `production/grpc-no-tls`, `infra/tf-weak-tls` |  |  |  |
| 74 | WAF |  | Yes | Is a firewall for websites switched on at your host or CDN? On Cloudflare and Vercel it is one setting. | Nothing here is reachable from the internet. |
| 75 | DDoS protection | 3: `production/server-no-timeout`, `production/body-no-limit`, `injection/regex-dos` | Yes | Is the real address of your server hidden behind the CDN, and is there a spending limit? | Nothing here is reachable from the internet. |
| 76 | CORS | 5: `web/cors-*`, `infra/nginx-cors-any`, `live/cors-reflects-origin`, `web/server-actions-any-origin` |  |  | No server code here. |
| 77 | CSRF | 5: `auth/csrf-*`, `production/get-changes-data`, `web/server-actions-any-origin`, `production/websocket-no-origin-check` |  |  | No cookie sign-in here. |
| 78 | SQL injection | 4: `injection/sql`, `injection/nosql`, `injection/like-wildcards`, `database/function-runs-any-sql` |  |  | No database here. |
| 79 | XSS | 9: `injection/xss`, `injection/regex-html-sanitizer`, `web/svg-*`, `live/missing-csp`, `live/weak-csp`, `ai/llm-output-to-sink`, `production/message-from-anywhere`, `infra/nginx-headers-lost` |  |  | No pages here. |
| 80 | SSRF | 4: `injection/ssrf`, `infra/nginx-open-proxy`, `infra/tf-metadata-v1`, `web/image-proxy-wildcard` |  |  | No server code here. |

## Recovery

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 81 | Database migrations | 7: `database/migration-*`, `production/schema-push-on-deploy`, `production/schema-auto-sync` | Yes | Are schema changes saved as files, or typed into a dashboard? | No database here. |
| 82 | Schema versioning | 2: `production/schema-auto-sync`, `production/schema-push-on-deploy` | Yes | Can you rebuild the same empty database from the files in this project? | No database here. |
| 83 | Disaster recovery | 2: `infra/tf-local-state`, `infra/tf-easy-to-delete` |  | If your hosting account were gone tomorrow, how long until you are back, and how much data is lost? | Nothing is stored here. The code in git is enough. |
| 84 | Backups | 4: `infra/tf-no-backups`, `infra/compose-database-no-volume`, `database/migration-loses-data`, `production/files-on-local-disk` | Yes | When did you last restore a backup and look whether the data was there? Is one copy outside your hosting account? | Nothing is stored here. |
| 85 | Failover |  | Yes | When the database machine dies, does another take over by itself, or do you? | Your host replaces a broken machine. |
| 86 | Multi-region deployment |  | Yes |  | Not needed for most apps. It doubles the cost and brings the hard data problems with it. Put the app in the region where your users and your database are. |
| 87 | Chaos engineering |  | Yes |  | For big teams. The small version: switch your payment or AI service off on a test copy and look what the visitor sees. |

## Cost and speed

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 88 | Cost optimization | 5: `ai/no-output-cap`, `ai/model-from-client`, `ai/no-rate-limit`, `production/fast-polling`, `production/sms-no-rate-limit` | Yes | Is a monthly spending limit set at your host, your database and your AI provider? |  |
| 89 | Cold starts | 1: `production/server-calls-itself` | Yes | How long does the first request take after an hour of silence? | A server that always runs has none. |
| 90 | Serverless limits | 4: `production/needs-a-running-server`, `production/work-after-response`, `production/limiter-in-memory`, `production/files-on-local-disk` | Yes | What is your longest job, and what is the time limit of your plan? | Not serverless. |
| 91 | Latency | 4: `production/query-in-loop`, `production/event-loop-blocked`, `database/policy-slow-per-row`, `production/server-calls-itself` |  | Are the app and the database in the same region? Every query pays that distance. | No server code here. |
| 92 | Throughput | 4: `production/dev-server-in-production`, `production/event-loop-blocked`, `production/client-per-request`, `production/unbounded-query` | Yes | How many visitors at once can it take? Try with k6 on a test copy before a launch does it for you. | No server code here. |
| 93 | P99 latency | 1: `production/call-no-timeout` | Yes | How long do the slowest 1 in 100 requests take? The average hides them. | No server code here. |
| 94 | Tail latency | 3: `production/call-no-timeout`, `production/event-loop-blocked`, `production/unbounded-query` |  |  | No server code here. |

## Network and APIs

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 95 | Network partitions | 2: `production/call-no-timeout`, `production/lock-released-by-anyone` |  | When the app reaches Redis but not the database (or the other way round), what does the visitor see? | Matters when several servers must agree with each other. |
| 96 | Clock skew | 2: `production/clock-tolerance-wide`, `production/webhook-no-replay-window` | Yes |  | No server code here. |
| 97 | DNS |  |  | Is two-step login and domain lock on at your registrar? Who else can change your DNS? (`crowsnest scan` checks the records.) | No website here. |
| 98 | TCP vs UDP |  | Yes |  | Web apps use TCP (and QUIC, which brings its own guarantees). Only games, voice and DNS need this choice. |
| 99 | HTTP/2 & HTTP/3 |  | Yes | Does your proxy speak HTTP/2? (`crowsnest scan` tests your domain.) | Your host switches them on. |
| 100 | gRPC | 1: `production/grpc-no-tls` | Yes |  | Not used. |
| 101 | Webhooks | 6: `payments/*webhook*`, `production/webhook-*` | Yes |  | No webhooks here. |
| 102 | API versioning |  | Yes | Do others (or your phone app) use your API? Then old versions have to keep working. | No server code here. |
| 103 | Semantic versioning |  | Yes | Does the version number tell people which update can break their code, and does a changelog say how? | For packages that others install. An app needs only a way to say which version is live. |

## Infrastructure

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 104 | Infrastructure as Code | 15: `infra/tf-*` | Yes | Could someone else set up the same hosting from the files in this project, or only from your memory of the dashboard? |  |
| 105 | Terraform | 15: `infra/tf-*` | Yes |  | Not used. The settings of your host are enough for one app. |
| 106 | Helm charts | 2: `infra/helm-*` | Yes |  | Not used. |
| 107 | Build caching | 2: `infra/dockerfile-slow-builds`, `ci/cache-in-release` | Yes |  | Your host caches builds. |
| 108 | Dependency hell | 14: `deps/*` | Yes |  |  |

## People

| # | Topic | Rules | Looks for it | Question for you | When it can wait |
|---|---|---|---|---|---|
| 109 | Production incidents |  | Yes | Is there one page that says what to do when the site is down: who, where to look, how to go back, whom to tell? |  |
| 110 | On-call |  |  | Who answers when you are asleep, ill or on a flight, and do they have the logins? |  |
| 111 | Postmortems |  | Yes | After something breaks, do you write down what happened and the one change that stops it from happening again? |  |
