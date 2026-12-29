# Error Tracking and Monitoring Implementation Playbook

Patterns and checklists for error tracking, structured logging, alerting,
grouping, recovery, and dashboards. The code in the detail files is partial
sketches with undefined application methods and, for Sentry, legacy SDK APIs —
not a deployable monitoring system. Inspect installed SDK versions and adapt
to the target codebase; validate with real test errors before relying on it.

Before enabling collection, define a redacted, allowlisted event schema and an
approved destination. User identity, query strings, exception text, breadcrumbs,
and arbitrary context can all contain secrets. Sending test alerts or enabling
production recovery needs the corresponding authorization.

## 1. Analyse current error handling

- Treat regex/AST counts (try/catch blocks, empty catches, `.then` without
  `.catch`, Python bare `except`) as heuristics, not proof of handled failures.
- Restrict traversal to approved source files; exclude vendored, generated,
  and secrets paths.
- If analyzer methods are omitted or a language is unimplemented (the sketch
  scans `.java`/`.go` but only implements JS/TS/Python, and declares logging
  fields it never populates), complete them or report that component
  unavailable rather than claiming a full-codebase assessment.
- Inventory logging from package files (winston/bunyan, pino, Python `logging`,
  logrus/zap) and check whether logs are structured and levelled in practice,
  not just installed.

Sketch: `code-analysis-and-grouping.md`.

## 2. Integrate an error tracking service

**Sentry:** the bundled class-based integrations and `Sentry.Handlers` are
legacy APIs, not current setup code. Use the
[official v7-to-v8 migration guide](https://docs.sentry.io/platforms/javascript/guides/node/migration/v7-to-v8/)
and the installed SDK's framework setup instead of mixing versions. Do not add
duplicate process handlers over SDK-managed handlers. Ideas worth carrying over
from the legacy sketch: DSN/environment/release, explicit trace/profile sample
rates (sketch: 0.1 each), `beforeSend` filtering and enrichment, dropping debug
console breadcrumbs, tags for component/version, and capturing HTTP 4xx/5xx —
decide each deliberately rather than copying defaults.

**Custom tracker:** before use, bound queued events by count and bytes,
serialize flushes, cap retry attempts with backoff, implement request
cancellation/timeouts, and provide a shutdown flush. The sketch's key-name
sanitizer (`password`, `token`, `secret`, `api_key`) does not cover secrets
embedded in messages, stacks, or values and needs cycle/depth protection;
prefer an explicit allowlisted event schema. Never embed a service API key in
browser code. Note the sketch requeues failed batches unboundedly and its
interval processor is undefined — both must be fixed, not copied.

Sketches: `code-integrations-and-logging.md`.

## 3. Structured logging

- Emit JSON with timestamp, error stack, and default metadata
  (service, environment, version) on every record.
- Transports in the sketch: colourised console in development; rotating files
  (error and combined, 5 MB × 5); optional Elasticsearch
  (`logs-<service>` index, `@timestamp`/`severity`/`fields`). Match transport
  choice to where logs are actually collected and retained.
- Provide levelled methods (`error` with the `Error` object, `warn`, `info`,
  `debug`), a duration timer, and an audit event type.
- Request middleware: log method and route template (`req.route?.path`, or
  `[unmatched]`), then status, duration, and content length on finish. Omit
  raw query strings, addresses, and user agents.

Sketch: `code-integrations-and-logging.md`.

## 4. Alerting

Example starting rules (tune to the service; 15-minute cooldown in the sketch):

- Error rate above 5% over 5 min — critical, Slack + PagerDuty.
- Response time p95 above 1000 ms over 10 min — warning, Slack.
- Memory use above 90% over 5 min — critical, Slack + PagerDuty.
- Disk free below 10% over 15 min — warning, Slack + email.

Correctness requirements the sketch does not meet:

- A `window` field alone does not aggregate a time window; implement a real
  rolling metric query and validate finite values and units.
- Missing data is unknown, not healthy — the sketch silently skips missing
  metrics; alert or report the gap instead.
- Disk-free thresholds use the opposite comparison from memory use.
- Only dispatch to approved channels; partial delivery needs per-channel
  idempotency/cooldown state to prevent duplicates (the sketch records one
  cooldown after all channels, so a partial failure can re-send).

Sketch: `code-alerting-performance-recovery-dashboard.md`.

## 5. Error grouping and deduplication

- Fingerprint from error type + normalized message + error location
  (sketch: first 16 hex chars of SHA-256).
- Normalize structured values such as UUIDs and timestamps before generic
  numbers, then URLs, file paths, and memory addresses. (The sketch's pattern
  order gets this wrong.)
- Bound retained groups and instances; unbounded in-memory grouping grows
  indefinitely.
- Fuzzy matching (sketch: `SequenceMatcher` ratio above 0.85) can merge
  unrelated causes and should be reviewed; when an error matches an existing
  group, return that group's identity, not the new candidate fingerprint.
- Track count, first seen, and last seen per group for triage.

Sketch: `code-analysis-and-grouping.md`.

## 6. Performance impact tracking

Track response time, error rate, throughput, Apdex, and CPU/memory/disk per
service. The sketch collects every 60 s, keeps 24 h in memory, and flags
anomalies against the last hour's baseline (response time above 2× baseline;
error rate above baseline + 0.05) once at least 10 samples exist. Apdex is
(satisfied + tolerating/2) / total with a 500 ms threshold and tolerating up
to 4× that. Means hide tail latency — prefer percentiles for real alerting,
and persist metrics in the monitoring system rather than process memory.

Sketch: `code-alerting-performance-recovery-dashboard.md`.

## 7. Error recovery

- Retry only idempotent or deduplicated operations, under a total deadline
  with bounded attempts and a validated `Retry-After`; a timeout does not
  prove the original write failed. Add jitter — the sketch's plain doubling
  backoff synchronizes retries.
- Replica/cache fallbacks must preserve tenant scope, authorization, and
  freshness requirements.
- Sketch strategies: network errors retry 3× (1 s–10 s backoff); database
  reads try a replica, otherwise retry 2× (0.5 s–5 s); rate limits wait
  `retryAfter` (default 60 s) and try once; external services go through a
  circuit breaker with an optional fallback. Classification by code
  (`ECONNREFUSED`/`ETIMEDOUT`, deadlock/`SQLITE_BUSY`, HTTP 429, external flag).
- The sketch circuit breaker lacks rolling percentage calculation, atomic
  half-open admission, and actual operation cancellation; its
  percentage/window options are not implemented, and `Promise.race` alone
  leaves the losing operation running. Use a maintained breaker or implement
  those pieces; do not copy it as-is.
- On recovery failure, log it and rethrow the original error.

Sketch: `code-alerting-performance-recovery-dashboard.md`.

## 8. Error dashboard

Show, for a selectable range (sketch: 1 h / 6 h / 24 h / 7 d / 30 d, refreshed
every 30 s): error rate (flag above 5%), total errors, affected users, MTTR;
error/warning trend, error distribution, top errors, and a heatmap; recent
errors with drill-down; and active alerts. A live stream (sketch:
`EventSource` on `/api/errors/stream`, capped at 100 items) suits triage.
The card, chart, and table components and the data helpers the sketch calls
are undefined — it is a layout reference, not working code.

Sketch: `code-alerting-performance-recovery-dashboard.md`.

## Output format

1. **Error Tracking Analysis** — current error handling assessment, with what
   could not be verified stated plainly.
2. **Integration Configuration** — setup for the chosen tracking service.
3. **Logging Implementation** — structured logging setup.
4. **Alert Rules** — thresholds, windows, channels, cooldowns.
5. **Error Grouping** — fingerprinting and deduplication logic.
6. **Recovery Strategies** — retries, fallbacks, circuit breaking.
7. **Dashboard Setup** — error monitoring views and live stream.
8. **Documentation** — implementation and troubleshooting guide.

Aim for comprehensive error visibility, intelligent alerting, and quick error
resolution — with signal quality validated by test errors, not assumed.

## Detail Files

All in this `resources/` directory; open with `muse.read` when adapting code.

- `code-analysis-and-grouping.md` — heuristic codebase analyzer and error
  grouping/fingerprinting sketches (§1, §5).
- `code-integrations-and-logging.md` — legacy Sentry integration, custom
  error tracker, and Winston structured-logger sketches (§2, §3).
- `code-alerting-performance-recovery-dashboard.md` — alert manager and Slack
  channel, performance monitor, recovery manager with circuit breaker, and
  React dashboard/live-stream sketches (§4, §6–§8).
