# Tracing, Logging, and Source Maps — Code Samples

Detail for `resources/implementation-playbook.md` §§3–5. Verify current OpenTelemetry package names/APIs before copying: `SemanticResourceAttributes` and the Jaeger exporter are legacy; current setups generally use OTLP exporters and `resourceFromAttributes`-style resource construction.

## OpenTelemetry setup (`tracing.js`)

- `NodeSDK` from `@opentelemetry/sdk-node`, `getNodeAutoInstrumentations()` from `@opentelemetry/auto-instrumentations-node`, `BatchSpanProcessor` from `@opentelemetry/sdk-trace-base`.
- Exporter endpoint from `JAEGER_ENDPOINT`, default `http://localhost:14268/api/traces` (legacy Jaeger exporter).
- Resource attributes: service name (constructor argument), service version (`SERVICE_VERSION`, default `1.0.0`), deployment environment (`NODE_ENV`, default `development`).
- Disable `@opentelemetry/instrumentation-fs` (too noisy).
- HTTP instrumentation hooks: request hook captures **no request bodies** — only approved non-sensitive metadata; response hook sets `http.response.size`.
- Express hook sets `user.id` from `req.user?.id`; never record session identifiers.
- On `SIGTERM`: `sdk.shutdown()`, log success/failure, then `process.exit(0)`.

Custom span helper `createSpan(name, fn, attributes)`: `tracer.startActiveSpan`, set each attribute, run `fn(span)`, set status OK on success; on error `span.recordException(error)`, status ERROR with `error.message`, rethrow; always `span.end()` in `finally`. (Import `trace`, `SpanStatusCode`, and `SpanKind` for the middleware below.)

Manual Express tracing middleware (use **instead of**, not on top of, equivalent auto-instrumentation, or requests get double spans): start a SERVER span named `<METHOD> <path>` with attributes `http.method`, `http.url`, `http.target`, `http.host`, `http.scheme`, `http.user_agent`, `http.request_content_length`; set `req.span` and `req.traceId`; send `X-Trace-Id` response header; wrap `res.end` to set `http.status_code` and `http.response_content_length`, mark ERROR for status ≥ 400, end the span, then call the original `res.end`.

## Winston debug logger (`debug-logger.js`)

- Level from `LOG_LEVEL`, default `debug`; service name option default `app`.
- Formats: `timestamp()`, `errors({stack:true})`, `splat()`, `json()`; in development also `colorize()` and a printf format `<timestamp> [<level>]: <message>` plus pretty-printed meta JSON when present.
- Console transport at the configured level with `handleExceptions` and `handleRejections`.
- File transport only when `DEBUG_LOG_FILE` is set: level `debug`, `maxsize` 10485760 (10MB), `maxFiles` 5.
- Elasticsearch transport (`winston-elasticsearch`) only when `ELASTICSEARCH_URL` is set: level `info`, index `logs-<service>`.
- `defaultMeta`: `service`, `environment` (`NODE_ENV`), `hostname`, `pid`.
- Helpers: `trace(message, meta)` logs at debug with a captured stack and `Date.now()`; `timing(label, fn)` measures with `process.hrtime.bigint()`, logs duration in ms, returns the result; `memory()` logs `rss`, `heapTotal`, `heapUsed`, `external` in rounded MB.

Debug context manager: a `Map` of contexts `{id, startTime, metadata, logs:[], spans:[]}`; `create(id, metadata)`, `log(contextId, level, message, data)` appends `{timestamp, level, message, data}`, `export(contextId)` returns the context plus `duration` and `logCount` (or `null` if unknown).

## Source maps

Webpack production: `devtool: 'hidden-source-map'` (generate maps, don't reference them publicly), output `[name].[contenthash].js`, `sourceMapFilename: 'sourcemaps/[name].[contenthash].js.map'`. Sentry plugin (import it; replace the `org`/`project` placeholders) uploads maps then deletes them: `authToken` from `SENTRY_AUTH_TOKEN`, `include: './dist'`, `ignore: ['node_modules']`, `urlPrefix: '~/'`, `release` from `RELEASE_VERSION`, `deleteAfterCompile: true`.

Runtime: `source-map-support` installed with `environment: 'node'`, `handleUncaughtExceptions: false`, and a custom `retrieveSourceMap(source)` that in production resolves a map URL and fetches it (implement both helpers against your private map store; never serve production maps publicly).

Stack enhancement: overriding `Error.prepareStackTrace` to map each frame to `{function, file, line, column, native, async}` using original positions. Caution: `prepareStackTrace` is expected to return a string; returning an object breaks normal `error.stack` formatting — format a string, or keep structured frames in a separate helper. Implement `getOriginalPosition` against your map store.

## Reference

- `~/workspace/custom-skills/distributed-debugging-debug-trace/resources/implementation-playbook.md` — the playbook this file details; open it first for the safety rules and section summaries, and for the other detail files.
