# Profiling, Configuration, Production Debugging, Dashboard

Detail for `resources/implementation-playbook.md` §§6–9.

## Performance profiler (`performance-profiler.js`, `v8-profiler-next`)

- Output directory option, default `./profiles`, created recursively if missing; active profiles tracked in a `Map`.
- `startCPUProfile(id, {title})`: title defaults to `cpu-profile-<id>`; `v8Profiler.startProfiling(title, true)`; record type/title/start time.
- `stopCPUProfile(id)`: throws if the ID is unknown or not CPU; `stopProfiling(title)`, export to `<title>-<timestamp>.cpuprofile`, `profile.delete()` after export; return `{id, duration, filePath}`.
- `takeHeapSnapshot(tag)`: export snapshot to `heap-<tag>-<timestamp>.heapsnapshot`, delete after export, return the path.
- `measureFunction(fn, name)`: Proxy wrapper recording executions, total/min/max/avg time (ms via `process.hrtime.bigint()`), and last execution; warns when a call exceeds 100ms; handles Promise results via `finally`; measurements readable as `.measurements`. The recorder must be a closure, not `this.recordExecution` inside the Proxy `apply` trap (wrong `this`).

Memory leak detector: check every 60s by default (`process.memoryUsage()` → `heapUsed`, `external`, `rss` with timestamp), keep the last 10 snapshots; with at least 5, if the last 5 strictly increase and the delta exceeds 50MB, log "Potential memory leak detected!" with trend + current snapshot and take a `leak-detection` heap snapshot. Trend rate is MiB per minute.

## Central debug configuration (`debug-config.js`)

- Levels: `error` 0, `warn` 1, `info` 2, `debug` 3, `trace` 4. `getLevel()` reads `DEBUG_LEVEL` (default `info`) and uses `?? 2` so error level 0 is preserved.
- Feature flags, each true only when the env var is exactly `'true'`: `ENABLE_REMOTE_DEBUG`, `ENABLE_TRACING`, `ENABLE_PROFILING`, `ENABLE_MEMORY_MONITORING`.
- Endpoints: `JAEGER_ENDPOINT` (default `http://localhost:14268`), `ELASTICSEARCH_URL` (default `http://localhost:9200`), `SENTRY_DSN`.
- Sampling rates with env overrides: traces `TRACE_SAMPLING_RATE` default 0.1, profiles `PROFILE_SAMPLING_RATE` default 0.01, logs `LOG_SAMPLING_RATE` default 1.0. `shouldSample(type)` uses `?? 1.0` so an explicit zero rate is preserved, then `Math.random() < rate`.

Middleware factory `create(app, config)`: adds tracing middleware if enabled, profiling middleware if enabled, starts the memory leak detector if enabled. Development-only routes: `GET /debug/heap` (manual heap snapshot, returns path), `GET /debug/profile` (10-second CPU profile, returns result), `GET /debug/metrics` (`memory`, `cpu`, `uptime`). Profiling middleware samples 1% of requests, starting a CPU profile named `request-<timestamp>` and stopping it on response `finish`.

## Production debugging (`production-debug.js`)

Gate: enabled only when `PRODUCTION_DEBUG === 'true'`, `DEBUG_AUTH_TOKEN` is set to a non-empty value and the `x-debug-token` header equals it, **and** the client IP is in a non-empty `DEBUG_ALLOWED_IPS` list (comma-separated); otherwise `next()` with no debug behaviour. (Guard the empty cases explicitly: an unset token must never match a missing header.) When active: set `X-Debug-Enabled: true`, `req.debugMode = true`, and a per-request debug context. Use a request-scoped redacting logger / AsyncLocalStorage — never replace the process-global `console` (races concurrent requests) — and export approved diagnostics to a private bounded sink, never in response headers (the boolean `X-Debug-Enabled` flag excepted).

Conditional breakpoints: class holding `condition`, `callback`, `hits`; `check(context)` increments hits, logs condition/hits/context, runs the callback; in production it takes a heap snapshot instead of breaking, in development it executes `debugger;`. Example: a `high-memory` breakpoint when `context.memoryUsage > 500 * 1024 * 1024` (500MB) that logs and sends a `high-memory` alert; a registry `Map` plus `checkBreakpoints(context)` runs all checks.

## Debug dashboard (`debug-dashboard.html`)

Dark monospace page (background `#1e1e1e`, text `#d4d4d4`, panels `#252526`, headings `#569cd6`; level colours error `#f44747`, warn `#ff9800`, info `#4fc3f7`, debug `#4caf50`) with sections: System Metrics, Memory Usage (canvas chart), Request Traces, Debug Logs. A WebSocket to `ws://localhost:9231/debug` pushes `{type, payload}` messages of type `metrics` (cpu percent, memory used/total MB, uptime, active requests), `trace` (timestamp, method, path, duration ms, status), and `log` (timestamp, level, message). Traces/logs are prepended; keep only the last 100 log entries and last 50 memory points.

Build DOM nodes and set text per field instead (which also keeps log content from injecting markup). Chart drawing is not included — implement it or use a charting library, and wire memory updates into it. Keep the dashboard and its WebSocket on loopback / behind the same auth as production debugging; it exposes logs and traces.

## Reference

- `~/workspace/custom-skills/distributed-debugging-debug-trace/resources/implementation-playbook.md` — the playbook this file details; open it first for the safety rules and section summaries, and for the other detail files.
