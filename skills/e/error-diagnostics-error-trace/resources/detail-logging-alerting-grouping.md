# Detail: Structured Logging, Alerting, and Grouping Sketches

Code-level detail for sections 3–5 of `implementation-playbook.md`. Partial sketches: omitted methods are named as omitted, and example thresholds are starting points to tune, not recommendations.

## Structured logger sketch (Winston)

- Logger: level from config (default `info`); format combines `timestamp()`, `errors({ stack: true })`, `metadata()`, and `json()`; `defaultMeta` carries `service`, `environment`, `version`.
- Transports: in development, a console transport with `colorize()` + `simple()`; always, file transports `logs/error.log` (level `error`) and `logs/combined.log`, each `maxsize: 5242880` (5 MB) and `maxFiles: 5`; optionally an Elasticsearch transport (level `info`, index `logs-<service>`) whose transformer emits `@timestamp`, `severity`, `message`, and `fields` merging metadata with default meta.
- Methods: `error(message, error?, context?)` embeds `error: { message, stack, name }` alongside context; `warn` / `info` / `debug(message, context?)` pass context through. `startTimer(label)` returns a stop function that logs `Timer <label>` with `duration` and `label`. `audit(action, userId, details)` logs `Audit Event` with `type: 'audit'`, `action`, `userId`, ISO timestamp, and `details`.
- Request middleware: on entry, log `Incoming request` with `method` and `route` (`req.route?.path || '[unmatched]'`) — omit raw queries, addresses, and user agent, which can carry tokens and personal data. On response `finish`, log `Request completed` with `method`, `route`, `status`, `duration`, and `contentLength` from the `content-length` header.
- The sketch has no redaction of context values: whatever callers pass in `context` or `details` is written. Apply the same allowlisted-schema discipline as error events before logging request or user data.

## Alert manager sketch (partial)

Rule shape: `name`, `condition` (metric key), `threshold`, `window`, `severity`, `channels`, `cooldown` (default 15 minutes).

Example rules from the sketch:

| Rule | Condition | Threshold | Window | Severity | Channels |
|---|---|---|---|---|---|
| High Error Rate | `error_rate` | 0.05 (5%) | 5 min | critical | slack, pagerduty |
| Response Time Degradation | `response_time_p95` | 1000 ms | 10 min | warning | slack |
| Memory Usage Critical | `memory_usage_percent` | 90 | 5 min | critical | slack, pagerduty |
| Disk Space Low | `disk_free_percent` | 10 | 15 min | warning | slack, email |

Evaluation sketch: for each rule, alert only if the metric exists, passes an omitted `_check_threshold(value, threshold, condition)`, and the last alert for that rule is older than the cooldown. The alert payload carries `rule`, `severity`, `value`, `threshold`, `timestamp`, `environment`, `service`; channels are dispatched concurrently with `asyncio.gather` and `alert_history[rule]` is stamped only after all of them succeed, so one channel's failure leaves delivered channels eligible for a duplicate on the next evaluation. Channel names missing from the omitted `_setup_channels` result are silently skipped.

What must be fixed or decided before use:

- The `window` field alone does not aggregate a time window; implement a real rolling metric query over that window.
- Validate metric values are finite and in the units the threshold assumes (0.05 vs 5 for a rate is the classic silent failure).
- Missing data is unknown, not healthy: the sketch silently skips a rule whose metric is absent, which reads as "no alert" during exactly the outages that stop metrics. Alert on absent data separately.
- Disk-free thresholds use the opposite comparison from memory use (alert below 10% free, above 90% memory); a single `>` comparison for all rules inverts the disk rule.
- Partial delivery needs per-channel idempotency/cooldown state, for the gather-and-stamp reason above.

Slack channel sketch: attachment colour by severity (`critical` → `danger`, `warning` → `warning`, `info` → `good`, default `danger`), title `🚨 <rule>`, short fields Severity / Environment / Current Value / Threshold, footer = service, `ts` = current epoch seconds; POST to the webhook URL with a 10-second total timeout and `raise_for_status()` (the `aiohttp` import is omitted in the sketch). Webhook URLs are credentials: keep them in secret storage, never in code or logs.

## Error grouping sketch (heuristic)

Normalization replaces dynamic values with `<name>` placeholders using these patterns: numbers `\b\d+\b`, UUIDs (lowercase hex only, so uppercase UUIDs are missed), URLs `https?://[^\s]+`, file paths `(/[^/\s]+)+`, memory addresses `0x[0-9a-fA-F]+`, timestamps `\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}`, then strips surrounding whitespace. Apply structured patterns (UUIDs, timestamps) before generic numbers — the sketch's dictionary order applies numbers first, which mangles UUIDs and timestamps before their patterns can match.

- Fingerprint: `sha256(type | normalized message | location)` truncated to 16 hex chars, type defaulting to `Unknown`.
- Location: first stack line matching `at <fn> (<path>:<line>:<col>)`, path trimmed to start at `src/`, `lib/`, or `app/` when present, rendered `<path>:<line>`; `unknown` when no line matches.
- Group record: `fingerprint`, `first_seen`, `last_seen`, `count`, `instances`, `pattern` (normalized message). An exact fingerprint match increments the group; otherwise fuzzy matching compares the normalized message with each group's pattern via `SequenceMatcher` ratio and joins the first group above 0.85. On a fuzzy match, return the existing group's fingerprint, not the new candidate.
- Bound retained groups and instances; the sketch stores every instance forever and grows indefinitely. Keep counts and a capped sample.
- Fuzzy grouping can merge unrelated causes that share message shape; review merges, and prefer exact fingerprints (type + normalized message + location) as the primary key.
