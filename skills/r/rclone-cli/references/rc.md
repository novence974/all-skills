---
title: "Remote Control / API"
description: "Remote controlling rclone with its API"
versionIntroduced: "v1.40"
---

> **Official documentation:** [https://rclone.org/rc/](https://rclone.org/rc/)

# Remote controlling rclone with its API

Running rclone with `--rc` starts an HTTP server that remote-controls rclone through its API. Access it with the `rclone rc` command or HTTP directly. For a dedicated remote-control process, see the `rcd` command (`references/commands/rclone_rcd.md`). Per-command parameters, returns and examples are in the detail files listed at the end.

## Deployment boundary

Keep RC on loopback or a protected Unix socket. Remote exposure requires authenticated access, TLS and network controls; do not set `--rc-no-auth` on a remotely reachable service. This API can read secrets, delete files and start listeners. Web-GUI downloads/plugins execute or serve third-party content and require a separate reviewed, pinned deployment. CORS is not authentication, and debug/profile output can disclose paths or process data. Do not put passwords or config dumps in URLs/logs. Historical API examples may omit auth and contain schematic output; check `rc/list` and installed-version help before use.

## Supported parameters

Defaults are as documented here; `flags-rc-metrics-debugging.md` (see Detail Files) carries the flag-help snapshot, including `--rc-salt` and `--rc-user-from-header`, which this document does not describe — check `rclone help flags` on the installed version.

| Parameter | Meaning |
|---|---|
| `--rc` | Start the HTTP server listening for remote requests. |
| `--rc-addr=IP` | `IPaddress:Port` or `:Port` to bind (default `localhost:5572`). |
| `--rc-cert=KEY` | SSL PEM key (concatenation of certificate and CA certificate). |
| `--rc-client-ca=PATH` | Client certificate authority to verify clients with. |
| `--rc-htpasswd=PATH` | htpasswd file for authentication. Authentication may alternatively be configured with `--rc-user`/`--rc-pass`; absence of this file does not describe the entire authentication policy. |
| `--rc-key=PATH` | TLS PEM private key file. |
| `--rc-max-header-bytes=VALUE` | Maximum request header size (default 4096). |
| `--rc-min-tls-version=VALUE` | Minimum acceptable TLS version: `tls1.0`, `tls1.1`, `tls1.2` or `tls1.3` (default `tls1.0`). |
| `--rc-user=VALUE` / `--rc-pass=VALUE` | User name / password for authentication. |
| `--rc-realm=VALUE` | Realm for authentication (default `rclone`). |
| `--rc-server-read-timeout=DURATION` / `--rc-server-write-timeout=DURATION` | Server read / write timeout (default `1h0m0s` each). |
| `--rc-serve` | Serve remote objects via HTTP (default off): browse `http://127.0.0.1:5572/` or `http://127.0.0.1:5572/*` for a remote listing; request objects as `http://127.0.0.1:5572/[remote:path]/path/to/object`. |
| `--rc-serve-no-modtime` | Skip reading modification time when serving; can speed things up (default off). |
| `--rc-files /path/to/directory` | Serve local files in that directory on the HTTP server and open the root in the web browser if specified; for browser-based GUIs. If `--rc-user` or `--rc-pass` is set, the opened URL embeds authorization as `http://user:pass@localhost/` (unset by default). |
| `--rc-enable-metrics` | OpenMetrics/Prometheus endpoint at `/metrics` (default off). For a different port or auth, enable it with the `--metrics-*` flags instead. |
| `--rc-web-gui` | Serve the default web GUI on the same port (default off). |
| `--rc-allow-origin` | Allowed `Access-Control-Allow-Origin` for RC requests; usable with `--rc-web-gui` when rclone runs on a different IP than the GUI. Default is the IP RC runs on. |
| `--rc-web-fetch-url` | URL to fetch rclone-web-gui files from (default `repos/rclone/rclone-webui-react/releases/latest`). |
| `--rc-web-gui-update` / `--rc-web-gui-force-update` | Check and update / force-update rclone-webui-react from `--rc-web-fetch-url` (default off). |
| `--rc-web-gui-no-open-browser` | Do not open the browser automatically with the web GUI (default off). |
| `--rc-job-expire-duration=DURATION` | Expire finished async jobs older than this (default 60s). |
| `--rc-job-expire-interval=DURATION` | Interval to check for expired async jobs (default 10s). |
| `--rc-no-auth` | No authorisation required (default off). By default, methods that access remotes (e.g. `operations/list`, `sync/copy`) are denied unless authorisation is set up; the alternative is `--rc-user`/`--rc-pass` credentials in the request. |
| `--rc-baseurl` | Prefix for URLs (default root). |
| `--rc-template` | User-specified template. |

## Accessing RC via the `rclone rc` command

```console
$ rclone rc rc/noop param1=one param2=two
{
    "param1": "one",
    "param2": "two"
}
```

If the server is not at the default `http://localhost:5572/`, use `--url` (`rclone rc --url http://some.remote:1234/ rc/noop`), or `--unix-socket` for a Unix socket (`rclone rc --unix-socket /tmp/rclone.sock rc/noop`). Running `rclone rc` with no command shows help for the installed remote-control commands; this also needs to connect to the server. `--loopback` connects to the rclone instance running `rclone rc` itself, not via HTTP.

### JSON input

`--json` sends complicated parameters: `rclone rc --json '{ "p1": [1,"2",null,4], "p2": { "a":1, "b":2 } }' rc/noop` echoes them back as JSON. An object parameter can instead be passed as a JSON string, which simplifies the command line: `rclone rc operations/list fs=/tmp remote=test opt='{"showHash": true}'` rather than `rclone rc operations/list --json '{"fs": "/tmp", "remote": "test", "opt": {"showHash": true}}'`.

## Special parameters

These apply to **all** commands and start with `_`.

### `_async = true` — asynchronous jobs

Each RC call is a job with its own id, executed synchronously by default. With `_async` true, the call returns immediately with `jobid` and `executeId` and runs in the background; query it with `job/status`, for up to 1 minute after it finishes by default (see `--rc-job-expire-duration`). Run potentially long jobs (`sync/sync`, `sync/copy`, `sync/move`, `operations/purge`) with `_async` to avoid HTTP timeouts. `jobid` is unique within the instance; `executeId` identifies the process instance and changes after restart; the pair (`executeId`, `jobid`) uniquely identifies a job across restarts. `job/list` shows running and recently completed jobs (`executeId`, `jobids`, `runningIds`, `finishedIds` in the command reference; examples also show `running_ids`/`finished_ids` — check the installed version). `job/status` returns `finished`, `duration`, `startTime`, `endTime`, `error`, `id`, `executeId`, `success`, `output` (as if called synchronously) and `progress`.

### `_config` — per-call config flags

Sets config (the global flags) for one call only, in the format of the `main` key from `options/get`; inspect with `rclone rc --loopback options/get blocks=main` and `rclone rc --loopback options/info blocks=main`. Example: `{"_config":{"CheckSum": true}}`, or on the command line `rclone rc sync/sync ... _config='{"CheckSum": true}'`. Unset parameters inherit global defaults from command-line flags or environment variables. Some values accept strings or integers (see Data types): `{"_config":{"BufferSize": "42M"}}` and `{"_config":{"BufferSize": 44040192}}` are equivalent; use one representation at a time. Verify with `options/local`.

### `_filter` — per-call filter flags

Sets filters for one call only, in the format of the `filter` key from `options/get`; inspect with `rclone rc --loopback options/get blocks=filter` and `options/info blocks=filter`. Flags `--max-size 1M --max-age 42s --include "a" --include "b"` become `{"_filter":{"MaxSize":"1M", "IncludeRule":["a","b"], "MaxAge":"42s"}}`, or `rclone rc ... _filter='{"MaxSize":"1M", "IncludeRule":["a","b"], "MaxAge":"42s"}'`. Unset parameters inherit global defaults; string/integer equivalents apply as for `_config` (e.g. `MinSize` `"42M"` or `44040192`). Verify with `options/local`.

### `_group = value` — stats groups

Each call has its own stats group, by default `job/<id>`. Setting `_group` groups that request's stats under the given value; read a group with `rclone rc --json '{ "group": "job/1" }' core/stats`.

## Data types

Returned types are mostly integer, string or boolean. Exceptions occur in `options/get`/`options/set`, `vfsOpt`, `mountOpt` and `_config`:

- `Duration` — returned as integer nanoseconds; set as integer or time string, e.g. `"5s"`.
- `Size` — returned as integer bytes; set as integer or size-suffix string, e.g. `"10M"`.
- Enumerated types (`CutoffMode`, `DumpFlags`, `LogLevel`, `VfsCacheMode`) — returned as integer; set as integer or string, e.g. `"HARD"`, `"DEBUG"`.
- `BandwidthSpec` — set and returned as a string, e.g. `"1M"`.

### Option blocks

`options/info` (main config) and `config/providers` (backend config) return arrays of `Option` blocks, one per option, for building UIs that display and set any rclone option. Fields: `Name` (snake_case; the flag is `Name` with `_` replaced by `-`), `FieldName` (RC field name, may contain `.` for nesting; blank means use `Name`), `Help` (first line is a short sentence, as shown by `rclone help flags`; may be multi-line), `Groups`, `Provider`, `Default`, `Value`, `Examples`, `ShortOpt`, `Hide`, `Required`, `IsPassword`, `NoPrefix`, `Advanced`, `Exclusive`, `Sensitive`. Full field table and a `log_level` example: `rc-option-blocks-detail.md`.

## Specifying remotes

Remotes are given as `fs=`, `srcFs=` or `dstFs=` depending on the command, either as a string (`s3:bucket/path`, `:sftp:/my/dir`) or as a JSON object mapping strings to strings that configure the remote. Special JSON keys: `type` (remote called `:type:`), `_name` (remote called `name:`) and `_root` (root of the remote, may be empty; defaults to the remote root). Normally set one of `_name` or `type`; use `type: "local"` for the local backend. Equivalences: `{"_name": "remote", "_root": "/tmp"}` = `remote:/tmp`; `{"type": "sftp", "host": "example.com", "_root": "/tmp"}` = `:sftp,host='example.com':/tmp`; `{"type": "local", "_root": "/tmp/dir"}` = `/tmp/dir`.

## Supported commands

Parameters, returns, examples and auth markers in full are in the detail files. `*` marks commands whose reference entry says authentication is required. No `*` is not a safety claim: the deployment boundary above still governs, and several unmarked commands (`core/quit`, `options/set`, `vfs/*`, `debug/*`) change or disclose process state.

- **backend/cache** (`rc-commands-backend-config-core-detail.md`): `backend/command`* run a backend command; `cache/expire` purge a remote/path from cache; `cache/fetch` fetch file chunks; `cache/stats` cache statistics.
- **config** (same file): `config/create`*, `config/delete`*, `config/dump`*, `config/get`*, `config/listremotes`*, `config/password`*, `config/paths`*, `config/providers`*, `config/setpath`*, `config/unlock`*, `config/update`* — create/delete/dump/get/list/password/paths/providers/set-path/unlock/update remote config. `config/dump` and `config/get` return config values: treat output as secret-bearing.
- **core** (same file): `core/bwlimit` get/set bandwidth limit; `core/command`* run a terminal command over RC; `core/du` disk usage; `core/gc` garbage collection; `core/group-list` stats groups; `core/memstats` Go memory statistics; `core/obscure` obscure a string; `core/pid`; `core/quit` terminate (optional `exitCode`); `core/stats`, `core/stats-delete`, `core/stats-reset`, `core/transferred` (last 100 completed); `core/version` rclone/Go/OS versions.
- **debug/fscache** (same file): `debug/set-block-profile-rate`, `debug/set-gc-percent`, `debug/set-mutex-profile-fraction`, `debug/set-soft-memory-limit`; `fscache/clear`*, `fscache/entries`*.
- **job/mount** (`rc-commands-job-mount-operations-detail.md`): `job/batch`* run commands concurrently (`inputs` with `_path`; may use `_async`/`_group`/`_config`/`_filter`); `job/list`, `job/status`, `job/stop`, `job/stopgroup`; `mount/listmounts`*, `mount/mount`* (`fs`, `mountPoint`, optional `mountType`/`mountOpt`/`vfsOpt`), `mount/types`*, `mount/unmount`*, `mount/unmountall`*.
- **operations** (same file): `operations/about`*, `operations/check`*, `operations/cleanup`*, `operations/copyfile`*, `operations/copyurl`*, `operations/delete`*, `operations/deletefile`*, `operations/fsinfo` (example uses `--loopback`), `operations/hashsum`*, `operations/hashsumfile`*, `operations/list`*, `operations/mkdir`*, `operations/movefile`*, `operations/publiclink`*, `operations/purge`*, `operations/rmdir`*, `operations/rmdirs`*, `operations/settier`*, `operations/settierfile`*, `operations/size`*, `operations/stat`*, `operations/uploadfile`* (multipart/form-data). For destructive ones (`delete`, `deletefile`, `purge`, `rmdir`, `rmdirs`, `cleanup`), confirm the exact `fs`/`remote` first.
- **options/pluginsctl/rc** (`rc-commands-options-serve-sync-vfs-detail.md`): `options/blocks`, `options/get` (global, unaffected by `_config`/`_filter`), `options/info`, `options/local` (this call's config/filter), `options/set` (unknown options silently ignored; not all take effect); `pluginsctl/addPlugin`*, `pluginsctl/getPluginsForType`*, `pluginsctl/listPlugins`*, `pluginsctl/listTestPlugins`*, `pluginsctl/removePlugin`*, `pluginsctl/removeTestPlugin`*; `rc/error`, `rc/fatal`, `rc/panic` (error-handling tests), `rc/list` (all registered commands), `rc/noop`, `rc/noopauth`*.
- **serve/sync/vfs** (same file): `serve/list`*, `serve/start`* (`type`, `fs`, `addr`; other options translate `--vfs-cache-mode` to `vfs_cache_mode`; globals via `_config`/`_filter`), `serve/stop`*, `serve/stopall`*, `serve/types`*; `sync/bisync`* (`path1`, `path2`, plus bisync options incl. `dryRun`/`resync`/`maxDelete`/`force`), `sync/copy`*, `sync/move`*, `sync/sync`* (`srcFs`, `dstFs`, `createEmptySrcDirs`; move also `deleteEmptySrcDirs`); `vfs/forget`, `vfs/list`, `vfs/poll-interval`, `vfs/queue`, `vfs/queue-set-expiry`, `vfs/refresh`, `vfs/stats` (each takes optional `fs`; required when more than one VFS is in use).

## Accessing RC via HTTP

All calls are POST; each endpoint takes a JSON object (a map of string names to values) and returns a JSON object or an error. Input may come from URL parameters, POST form parameters, or a JSON body with `Content-Type: application/json`; POST parameters take precedence over URL parameters, and a JSON blob takes precedence over URL parameters. On error there is an HTTP error status (e.g. 500) and a JSON body with `error`, `input`, `status` and `path`. Note `curl` does not fail on HTTP errors without `-f`. The server implements basic CORS allowing all origins, with preflight `OPTIONS` echoing `Access-Control-Request-Headers` back; `--rc-allow-origin` controls the allowed origin. Worked `curl` examples for URL, form and JSON input, including error responses: `rc-http-pprof-detail.md`.

## Debugging with pprof

`--rc` also enables Go profiling on the same port (install Go first). Index at `http://localhost:5572/debug/pprof/`. Memory: `go tool pprof http://localhost:5572/debug/pprof/heap` (`-web`/`-text` variants). Goroutines: `curl 'http://localhost:5572/debug/pprof/goroutine?debug=1'`. 30-second CPU profile: `go tool pprof http://localhost:5572/debug/pprof/profile`. 5-second trace: `wget 'http://localhost:5572/debug/pprof/trace?seconds=5'`. Blocking profile: enable with `rclone rc debug/set-block-profile-rate rate=1`, then `go tool pprof http://localhost:5572/debug/pprof/block`. Mutex profile: enable with `rclone rc debug/set-mutex-profile-fraction rate=1`, then `go tool pprof http://localhost:5572/debug/pprof/mutex`. Full walkthrough and sample output: `rc-http-pprof-detail.md`.

## Detail Files

Open these with `muse.read` when the index above is not enough. Paths are under `~/workspace/custom-skills/rclone-cli/`.

- `rc-commands-backend-config-core-detail.md` — full reference for `backend/command`, `cache/*`, `config/*`, `core/*`, `debug/*` and `fscache/*`: parameters, returns, examples, auth markers. Open before calling any of those, especially config dump/get, `core/command` and `core/quit`.
- `rc-commands-job-mount-operations-detail.md` — full reference for `job/*`, `mount/*` and `operations/*`, including `operations/check` report options, `operations/fsinfo` output shape, `operations/list` options and hashsum examples. Open before async/batch work, mounting, or any destructive operation.
- `rc-commands-options-serve-sync-vfs-detail.md` — full reference for `options/*`, `pluginsctl/*`, `rc/*`, `serve/*`, `sync/*` (including all `sync/bisync` parameters) and `vfs/*`. Open before changing options, starting servers, syncing/bisyncing, or touching VFS cache/queue/polling.
- `rc-http-pprof-detail.md` — HTTP protocol in full (URL/form/JSON `curl` examples, precedence, error bodies, CORS) and the pprof walkthrough with sample heap output. Open when implementing an HTTP client or profiling a running rclone.
- `rc-option-blocks-detail.md` — option-block field table (type, optionality, meaning) and the `log_level` example block. Open when building a UI or interpreting `options/info` / `config/providers` output.
- `flags-rc-metrics-debugging.md` — flag-help snapshot for `--rc-*`, `--metrics-*` and debugging flags, including `--rc-salt` and `--rc-user-from-header`. Open to check exact flag spellings/defaults against the installed version.
