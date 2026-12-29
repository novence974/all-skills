# Error Tracking and Monitoring Implementation Playbook

Patterns and checklists for implementing or improving error tracking: real-time detection, meaningful alerts, error grouping, structured logging, performance monitoring, and recovery — so production issues are found and resolved quickly. The code sketches behind this playbook are partial (omitted methods, one legacy API surface) and live in the detail files at the end; this document carries the decisions, defaults, and limits that apply every time.

## Ground rules

- Determine installed SDK/framework versions first, define a redacted event schema and an approved destination, then validate the exact integration. Keep credentials and user data out of messages, stacks, query strings, and breadcrumbs.
- Prefer an explicit allowlisted event schema over key-name redaction. A sanitizer that redacts keys containing `password`, `token`, `secret`, or `api_key` misses secrets embedded in messages, stacks, and values.
- Never embed a service API key in browser code; webhook URLs and ingest keys are credentials and belong in secret storage.
- Test alerts and production retry/fallback activation need authorization for that channel or action.
- A regex count is not coverage, a missing metric is not health, and a safe-looking response is not proof of recovery. Name what is unproven.

## 1. Error tracking analysis

Assess current handling before adding tooling: where errors are caught, swallowed, or reported; what logging exists; whether any monitoring is already wired.

The analyzer sketch is a partial heuristic. It scans `.js`/`.ts`/`.py`/`.java`/`.go` files but only has patterns for JS/TS (regex counts of `try` blocks, empty catches, `.then` without `.catch`) and Python (AST `Try` nodes, bare `except:` handlers), and it detects logging frameworks by substring search of `package.json`, `requirements.txt`, `go.mod`, and `pom.xml` (winston/bunyan, pino, Python logging, logrus/zap). Counts from regex/AST snippets are not proof of handled failures, several result fields are declared but never populated, and the sketch references omitted methods (`_check_monitoring_setup`, `_identify_error_patterns`, `_generate_recommendations`) — complete them or report that component unavailable rather than claiming a full-codebase assessment. Restrict traversal to approved source files and exclude vendored, generated, and secrets paths.

## 2. Error tracking service integration

**Hosted service (Sentry sketch, legacy APIs).** The class-based `Sentry.Integrations.*` and `Sentry.Handlers` in the original sketch are legacy; use the [official migration guide](https://docs.sentry.io/platforms/javascript/guides/node/migration/v7-to-v8/) and the installed SDK's framework setup instead of mixing versions, and do not add duplicate process handlers over SDK-managed handlers. Configuration intent worth carrying over: `dsn`, `environment`, `release`; trace/profile sample rates (0.1 in the sketch — tune to volume and cost); HTTP, Express, Postgres, MySQL, Mongo, and profiling integrations; `beforeSend` deleting request cookies, dropping filtered errors, and enhancing context (memory, uptime, Node version, approved user context, custom fingerprint of error name + first stack function + `error.code` when present); `beforeBreadcrumb` dropping console-debug breadcrumbs; `attachStacktrace`, a 5-second shutdown timeout, 100 max breadcrumbs; initial tags for component and version. Capturing every status ≥ 400, as the sketch's Express error handler does, is a choice to validate against 4xx noise and quota, not a default.

**Custom tracker (partial sketch).** Event shape: timestamp, level (`debug`/`info`/`warning`/`error`/`fatal`), message, stack, context (user, request, environment, release, tags, extra), fingerprint. The sketch samples, sanitizes, queues in memory, and POSTs batches of 10 as JSON with a Bearer key, re-queuing failed batches. Before real use: bound the queue by count and bytes (the sketch's queue and re-queue loop grow without limit), serialize flushes, cap retries with backoff, add request cancellation/timeouts, flush on shutdown, and give the sanitizer cycle/depth protection — or replace it with the allowlisted schema above.

## 3. Structured logging

Log JSON with timestamp, error stack, and metadata; carry `service`, `environment`, and `version` as default fields on every line. The Winston sketch uses a colourised simple console format in development, rotating files `logs/error.log` and `logs/combined.log` (5 MB, 5 files each), and an optional Elasticsearch transport indexing `logs-<service>` with `@timestamp`, `severity`, `message`, and merged fields. Provide `error` (embedding error message/stack/name plus context), `warn`, `info`, and `debug` methods, a timer helper that logs duration, and an audit helper (`type: audit`, action, userId, timestamp, details). Request logging records method and matched route path (or `[unmatched]`) only — omit raw queries, addresses, and user agent — and on completion adds status, duration, and content length. The sketch does not redact context values, so apply the same allowlist discipline to anything callers pass in.

## 4. Error alerting

A rule is: name, metric condition, threshold, aggregation window, severity, channels, and a cooldown (15 minutes in the sketch). Example starting rules, to tune rather than adopt: error rate above 5% over 5 minutes (critical, Slack + PagerDuty); p95 response time above 1000 ms over 10 minutes (warning, Slack); memory above 90% over 5 minutes (critical, Slack + PagerDuty); disk free below 10% over 15 minutes (warning, Slack + email).

The sketch's limits are the real guidance. The `window` field alone does not aggregate anything — implement a real rolling metric query. Validate that metric values are finite and in the units the threshold assumes. Missing data is unknown, not healthy: alert on absent metrics separately instead of silently skipping the rule. Disk-free uses the opposite comparison from memory use. Dispatch only to approved channels, with per-channel idempotency/cooldown state so partial delivery does not re-send to channels that already received the alert. Alert payloads carry rule, severity, current value, threshold, timestamp, environment, and service.

## 5. Error grouping and deduplication

Group by a fingerprint of error type, normalized message, and location: normalize dynamic values (UUIDs, timestamps, URLs, file paths, memory addresses, numbers) to placeholders, take the location from the first matching stack line, trimmed to `src/`/`lib/`/`app/`, and hash `type | normalized message | location` (SHA-256, 16 hex chars in the sketch). Normalize structured values such as UUIDs and timestamps before generic numbers, or the number pattern mangles them first. Track first/last seen and count per group. Fuzzy matching (message similarity above 0.85 in the sketch) can merge unrelated causes that share a message shape — review merges, return the existing group's identity on a match, and bound retained groups and stored instances so grouping cannot grow without limit.

## 6. Performance impact tracking

Track response time, error rate, throughput, Apdex, and CPU/memory/disk per service. The sketch collects every 60 seconds, retains 24 hours in memory, and flags anomalies against the mean of the last 60 points (the last hour at that interval) once at least 10 points exist: response time above 2× baseline is a warning spike; error rate above baseline + 0.05 is critical. Apdex uses a 500 ms threshold by default — satisfied within T, tolerating within 4T, score `(satisfied + tolerating/2) / total`, defined as 1 when there are no requests. The sketch's collectors are omitted and its in-memory store dies with the process; in production these metrics belong in a real metrics system, with error rate and latency alerted from section 4's rules.

## 7. Error recovery strategies

Classify first, then apply a bounded strategy: network errors (`ECONNREFUSED`, `ETIMEDOUT`) retry with exponential backoff (sketch defaults 3 attempts, 1 s base, 10 s cap); database errors (`ER_LOCK_DEADLOCK`, `SQLITE_BUSY`) read from a replica when the operation is a read, else retry (2 attempts, 500 ms base, 5 s cap); rate limits (429) wait a validated `Retry-After` (60 s default in the sketch) and run once; external-service failures go through a per-service circuit breaker with a cache/default fallback when one is provided; unknown errors rethrow. Log recovery success and failure, and throw the original error when recovery fails.

Non-negotiable limits: retry only idempotent or deduplicated operations, under a total deadline with bounded attempts — a timeout does not prove the original write failed, so retrying a non-idempotent write can duplicate it. Replica and cache fallbacks must preserve tenant scope, authorization, and freshness. The sketch's circuit breaker (3 s timeout, 30 s reset, opens after 10 failures without an intervening success, half-open probing) does not implement its own percentage/window options, lacks atomic half-open admission and actual operation cancellation, and `Promise.race` alone leaves the losing operation running — use a maintained breaker or implement those pieces before relying on it.

## 8. Error dashboard

Show, over selectable ranges (1h/6h/24h/7d/30d, refreshed every 30 seconds in the sketch): error rate (critical above 5%), total errors, affected users, and MTTR, each with trend; error/warning trend, distribution by type, top errors, and a heatmap; a recent-errors list with a click handler; and active alerts. A live stream (`EventSource` on `/api/errors/stream`, latest 100 kept) needs reconnection, authentication, and malformed-message handling the sketch omits, and payloads must be redacted before they reach a browser. The sketch's data-fetching and presentational components are omitted — treat it as a layout and data-shape reference, not a component to copy.

## Output format

1. **Error tracking analysis** — current error handling assessment, with heuristic limits stated.
2. **Integration configuration** — setup for the chosen error tracking service at its installed version.
3. **Logging implementation** — structured logging setup with redaction discipline.
4. **Alert rules** — thresholds, windows, channels, cooldowns, and missing-data behaviour.
5. **Error grouping** — fingerprinting and deduplication logic with retention bounds.
6. **Recovery strategies** — retry, fallback, and circuit-breaker implementation with idempotency limits.
7. **Dashboard setup** — real-time error monitoring views and stream handling.
8. **Documentation** — implementation and troubleshooting guide, naming anything untested.

## Detail Files

- `~/workspace/custom-skills/error-diagnostics-error-trace/resources/detail-analysis-and-integration.md` — analyzer pattern list and unpopulated fields, legacy Sentry configuration intent, and the custom tracker event shape and queue/sanitizer gaps. Open with `muse.read` when implementing or reviewing sections 1–2.
- `~/workspace/custom-skills/error-diagnostics-error-trace/resources/detail-logging-alerting-grouping.md` — Winston transport/method specifics, the example alert-rule table and Slack payload, and grouping normalization patterns and fingerprint construction. Open with `muse.read` when implementing or reviewing sections 3–5.
- `~/workspace/custom-skills/error-diagnostics-error-trace/resources/detail-performance-recovery-dashboard.md` — performance metric shape, anomaly and Apdex maths, recovery classification/defaults and circuit-breaker state machine, and dashboard data shapes. Open with `muse.read` when implementing or reviewing sections 6–8.
