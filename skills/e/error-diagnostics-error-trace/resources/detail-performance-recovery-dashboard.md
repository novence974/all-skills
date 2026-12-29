# Detail: Performance, Recovery, and Dashboard Sketches

Code-level detail for sections 6–8 of `implementation-playbook.md`. Partial sketches: collector and component helpers are omitted in the originals and named as omitted here.

## Performance monitor sketch

- Metric record: `timestamp`, `responseTime`, `errorRate`, `throughput`, `apdex`, `resourceUsage: { cpu, memory, disk }`.
- Collection: `startMonitoring(service, interval = 60000)` sets a per-service interval timer (stored in a map, but no stop/cleanup method exists); each tick collects metrics, appends to an in-memory per-service array, drops points older than 24 hours, and runs anomaly detection on a history that already includes the current point, so the baseline partly contains the value being judged. The collectors (`getResponseTime`, `getErrorRate`, `getThroughput`, `getResourceUsage`, `countRequests`, `getTotalRequests`) are omitted — the sketch defines the shape and the maths, not a metrics source. An in-memory array is not a metrics store: it dies with the process and cannot be queried across instances.
- Anomaly detection: requires at least 10 history points; baseline is the mean of the last 60 points (the last hour at a 60-second interval) for response time, error rate, throughput, and apdex. Flags `response_time_spike` (warning) when current response time exceeds 2× baseline, and `error_rate_increase` (critical) when current error rate exceeds baseline + 0.05. Anomalies go to an omitted `reportAnomalies`.
- Apdex: threshold `T` defaults to 500 ms; satisfied = requests in `[0, T]`, tolerating = requests in `[T, 4T]`, score = `(satisfied + tolerating / 2) / total`, returning 1 when total is 0. Note the boundary request at exactly `T` is counted in both bands by the sketch's ranges; use half-open bands in real code.

## Recovery manager sketch (partial)

Custom strategies can be registered per error type with `registerStrategy(errorType, strategy)`, overriding the defaults; retry policies come from `config.retryPolicies` when supplied. Omitted in the sketch: `tryReadReplica(context)`, `delay(ms)`, and `logRecovery(...)`.

Classification: `ECONNREFUSED` / `ETIMEDOUT` → `NetworkError`; `ER_LOCK_DEADLOCK` / `SQLITE_BUSY` → `DatabaseError`; `status === 429` → `RateLimitError`; `isExternalService` → `ExternalServiceError`; anything else → `UnknownError`, which rethrows the original error. Recovery success and failure are logged; on recovery failure the original error is thrown, not the recovery error.

Default strategies:

- Network: retry with backoff, policy `{ maxRetries: 3, baseDelay: 1000, maxDelay: 10000 }`.
- Database: if the operation is a read and read replicas are available, try a replica; otherwise retry `{ maxRetries: 2, baseDelay: 500, maxDelay: 5000 }`.
- Rate limit: wait `error.retryAfter` seconds (default 60), then run the operation once.
- External service: run through a per-service circuit breaker; on failure return `context.fallback()` if provided, else rethrow.

Retry sketch: up to `maxRetries` total attempts; delay starts at `baseDelay`, doubles after each failure, capped at `maxDelay`; the last error is thrown when attempts run out. There is no jitter and no overall deadline in the sketch.

Circuit breaker sketch: constructed with `{ timeout: 3000, errorThresholdPercentage: 50, resetTimeout: 30000, rollingCountTimeout: 10000, rollingCountBuckets: 10, volumeThreshold: 10 }`. States `CLOSED` / `OPEN` / `HALF_OPEN`. In `OPEN`, calls reject with `Circuit breaker is OPEN` until `nextAttempt`, then the next call moves it to `HALF_OPEN`. Any success resets the failure count to zero, so in `CLOSED` it takes `volumeThreshold` failures without an intervening success to open. In `HALF_OPEN`, `volumeThreshold` successes close it (the success count is not reset when a half-open failure reopens it, so successes accumulate across probes). Failure in `HALF_OPEN` reopens it for `resetTimeout`. The `timeout()` helper is omitted.

Limits that must be addressed before production use:

- Retry only idempotent or deduplicated operations, under a total deadline and bounded attempts, with a validated `Retry-After` (an unvalidated server value can park a worker for hours). A timeout does not prove the original write failed; retrying a non-idempotent write after a timeout can duplicate it.
- Replica and cache fallbacks must preserve tenant scope, authorization, and freshness requirements; a fallback that serves another tenant's or stale-but-authoritative data is worse than an error.
- The breaker lacks rolling-percentage calculation, atomic half-open admission, and actual operation cancellation; the supplied percentage/window options (`errorThresholdPercentage`, `rollingCountTimeout`, `rollingCountBuckets`) are not implemented — it trips on a raw failure count. `Promise.race` alone leaves the losing operation running after the timeout wins.
- Test retry/fallback paths in a controlled environment before activating them in production.

## Dashboard sketch

- Time-range selector: `1h`, `6h`, `24h`, `7d`, `30d`; metrics refetch on range change and every 30 seconds on an interval, cleared on unmount, with no fetch error handling or overlap guard. A loading state shows until first data arrives. `getErrorMetrics`, `formatDuration`, `handleErrorClick`, and the presentational components are omitted; the data shapes below are implied by usage.
- Metric cards: Error Rate as a percentage with trend, status `critical` when above 0.05 else `ok`; Total Errors and Affected Users locale-formatted with trends; MTTR duration-formatted with trend.
- Charts: error trend line chart with `errors` and `warnings` series; error distribution pie (`count` by `type`); top errors bar chart (`count`); error heatmap component.
- Lists: recent errors table with an `onErrorClick` handler; active alerts list.
- Live stream component: `EventSource('/api/errors/stream')`, each message parsed and prepended, list capped at the latest 100, items keyed by `error.id` (a field the tracker's `ErrorEvent` shape does not define); the source is closed on unmount. The sketch has no reconnection, authentication, or malformed-message handling — a real stream endpoint needs all three, and error payloads must already be redacted before they reach a browser.
