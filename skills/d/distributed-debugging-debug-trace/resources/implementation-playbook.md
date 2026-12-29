# Debug and Trace Configuration Implementation Playbook

Patterns, defaults, and safety rules for debugging and tracing setup. Full code samples live in the detail files listed at the end; open the relevant one before copying code. Some patterns rely on helpers you must implement or on legacy APIs — the detail files flag each spot, so adapt and test rather than pasting blindly.

## Safety rules first

- **Remote debugging is loopback-only.** Bind the Node inspector and any debug WebSocket to `127.0.0.1` (default ports 9229/9230); remote access needs an explicitly approved tunnel. Remote expression evaluation stays disabled — use an approved inspector session. Publishing a Docker port does not make this safe.
- **Production debugging is opt-in and gated.** It activates only with `PRODUCTION_DEBUG=true`, a matching `x-debug-token` header (`DEBUG_AUTH_TOKEN`), and a client IP in `DEBUG_ALLOWED_IPS`; otherwise requests pass through untouched. Use a request-scoped redacting logger (AsyncLocalStorage), never replace the process-global `console`, and send diagnostics to a private bounded sink, never in response headers (a boolean debug flag header is the only exception).
- **Traces and logs carry metadata, not payloads.** Never capture request bodies or session identifiers in spans; `user.id` is the most identity a span should hold. Production source maps are `hidden-source-map`, uploaded to the error tracker and deleted after compile — never served publicly.
- **Debug surfaces are development-only by default:** `/debug/*` routes, the dashboard and its WebSocket, browser `window.DEBUG` helpers, and styled console output.

## 1. Development environment

VS Code `launch.json` configurations: Node app (`--inspect-brk --enable-source-maps`, `NODE_ENV=development`, `DEBUG=*`, `--max-old-space-size=4096`, skip `<node_internals>` and `node_modules`, integrated terminal); TypeScript (pre-launch `tsc` build task, `outFiles` under `dist/`, `smartStep`); Jest (`--runInBand --no-cache --watchAll=false --detectOpenHandles`, `NODE_ENV=test`); attach-by-process-picker (inspector protocol, restart, source maps); and a compound "Full Stack Debug" with `stopAll` — define the backend/frontend configurations it names.

In the browser (development only), expose `window.DEBUG` with store/router accessors, a components `Map`, render timing via `performance.mark`/`measure`, and heap measurement via `performance.measureUserAgentSpecificMemory()` when available. Colour-coded, timestamped console wrappers and a React DevTools `onCommitFiberRoot` hook are optional extras; gate them on the bundler's development flag.

## 2. Remote debugging

A small server opens the inspector on loopback, tracks WebSocket sessions in a `Map`, and dispatches `setBreakpoint` / `heapSnapshot` / `profile` commands (implement these; they were stubs). On connect it sends the session ID and a `chrome-devtools://` URL. Docker variant: Node base image at the project's current LTS, debugging tools (`chromium`, `gdb`, `strace`, `tcpdump`, `vim`), inspector bound to `127.0.0.1:9229` via `NODE_OPTIONS` and `--inspect-brk`.

## 3. Distributed tracing

OpenTelemetry `NodeSDK` with auto-instrumentations and a `BatchSpanProcessor`; exporter endpoint from `JAEGER_ENDPOINT` (default `http://localhost:14268/api/traces` — verify current exporter/API names; Jaeger exporter and `SemanticResourceAttributes` are legacy). Resource carries service name, `SERVICE_VERSION` (default `1.0.0`), and environment. Disable fs instrumentation (too noisy). Shut the SDK down on `SIGTERM` before exiting.

Custom spans: set attributes, mark OK on success, `recordException` + ERROR status + rethrow on failure, always end the span. A manual Express middleware (SERVER span named `<METHOD> <path>`, standard `http.*` attributes, `req.span`/`req.traceId`, `X-Trace-Id` response header, status captured by wrapping `res.end`, ERROR at ≥400) is an alternative to auto-instrumentation — running both double-spans every request.

## 4. Debug logging

Winston with timestamp, error-stack, splat, and JSON formats; colourised printf format in development. Console transport handles exceptions and rejections; level from `LOG_LEVEL` (default `debug`). Optional transports: file when `DEBUG_LOG_FILE` is set (debug level, 10MB × 5 files), Elasticsearch when `ELASTICSEARCH_URL` is set (info level, index `logs-<service>`). Default metadata: service, environment, hostname, pid. Helpers: `trace()` (stack + timestamp), `timing()` (hrtime, ms), `memory()` (rss/heap/external in MB), and a debug-context manager keyed by ID holding logs and spans, exportable with duration and log count.

## 5. Source maps

Webpack production build: `hidden-source-map`, content-hashed filenames, maps under `sourcemaps/`; Sentry plugin uploads maps (`SENTRY_AUTH_TOKEN`, org, project, `include: './dist'`, ignore `node_modules`, `urlPrefix: '~/'`, release from `RELEASE_VERSION`) and deletes them after compile. At runtime, `source-map-support` with a custom production retrieval from your private map store. If you override `Error.prepareStackTrace`, return a formatted string — returning an object breaks `error.stack`.

## 6. Performance profiling

`v8-profiler-next` wrapper writing to `./profiles`: CPU profiles exported as `.cpuprofile`, heap snapshots as `.heapsnapshot`, each deleted from memory after export. A Proxy-based function timer records count/total/min/max/avg and warns past 100ms (use a closure for the recorder; `this` inside the `apply` trap is wrong). Memory leak detector: sample every 60s, keep 10 snapshots, and when the last 5 strictly increase by more than 50MB total, log the trend (MiB/min) and take a heap snapshot.

## 7. Configuration management

Central config object: levels `error` 0 … `trace` 4 (`DEBUG_LEVEL`, default `info`; use `??` so level 0 survives); feature flags true only when `ENABLE_REMOTE_DEBUG` / `ENABLE_TRACING` / `ENABLE_PROFILING` / `ENABLE_MEMORY_MONITORING` equal `'true'`; endpoints for Jaeger (`http://localhost:14268`), Elasticsearch (`http://localhost:9200`), and Sentry from env; sampling rates traces 0.1, profiles 0.01, logs 1.0 with env overrides (`??` again, so an explicit 0 rate is honoured).

Middleware factory wires tracing, 1%-sampled per-request profiling (stop on response `finish`), and memory monitoring per the flags, plus development-only routes: `GET /debug/heap`, `GET /debug/profile` (10-second CPU profile), `GET /debug/metrics` (memory, CPU, uptime).

## 8. Production debugging

Beyond the gate above: when active, set `X-Debug-Enabled: true`, `req.debugMode`, and a per-request debug context. Conditional breakpoints log hits and run a callback; in production they take a heap snapshot instead of breaking (development uses `debugger;`). Example trigger: memory usage over 500MB raises a `high-memory` alert.

## 9. Debug dashboard

Dark monospace page with system metrics, a memory chart, request traces, and debug logs, fed by a WebSocket at `ws://localhost:9231/debug` pushing `metrics` / `trace` / `log` messages; prepend entries, keep the last 100 logs and 50 memory points. Build DOM nodes and set text per field — assigning markup to `textContent` shows literal tags, and `innerHTML` would let log content inject markup. Keep it loopback/auth-gated like every other debug surface.

## 10. IDE integration

Recommended extensions: JS debugger, ESLint, Docker, REST Client, GitLens, Error Lens, Todo Highlight, Code Runner (Chrome-debugger and TSLint extensions are deprecated — do not add them). Tasks: start the debug server via npm, profile with `node --inspect-brk --cpu-prof --cpu-prof-dir=./profiles`, and take a heap snapshot with `node --inspect --expose-gc`.

## Output format

Deliver, as the task requires: (1) debug configuration for all tools, (2) step-by-step integration guide, (3) troubleshooting playbook for common scenarios, (4) performance baselines, (5) automated debug scripts, (6) real-time dashboard setup, (7) team debugging guidelines, (8) production emergency procedures. The aim is a debugging environment that speeds up issue resolution in every environment without weakening production safety.

## Detail Files

- `~/workspace/custom-skills/distributed-debugging-debug-trace/local-remote-debugging.md` — full `launch.json`, Chrome/React DevTools helpers, remote debug server and Docker setup, IDE extensions/tasks. Open when setting up local or remote debugging.
- `~/workspace/custom-skills/distributed-debugging-debug-trace/tracing-logging-sourcemaps.md` — OpenTelemetry setup and span/middleware patterns, Winston logger and debug contexts, webpack/Sentry source-map configuration. Open when implementing tracing, logging, or source maps.
- `~/workspace/custom-skills/distributed-debugging-debug-trace/profiling-config-production.md` — profiler and leak detector, central config and middleware factory, production-debug gate and conditional breakpoints, dashboard. Open when implementing profiling, configuration, production debugging, or the dashboard.
