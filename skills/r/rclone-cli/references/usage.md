---
title: "Documentation"
description: "Rclone Usage"
---

> **Official documentation:** [https://rclone.org/docs/](https://rclone.org/docs/)

# Usage

Rclone manages cloud-storage files: configure remotes, then run a subcommand (`copy`, `sync`, `ls`, …) with options and paths. Core syntax/safety/semantics here; full prose in the detail files at the end, flag defaults in `references/flags.md`, per-command/provider pages in `references/commands/` and `references/providers/`.

This is a documentation snapshot (the flags snapshot identifies v1.73.0), not a guarantee for the installed binary. Confirm flags and defaults with `rclone help flags` / `rclone help <command>` before relying on them — e.g. `--stats-file-name-length` is 40 in the detail prose and 45 in `flags.md`. Never put real credentials, tokens or private keys in commands, logs or files; use `rclone config`, protected config storage, or workload identity.

## Configure

Authentication lives in a config file. Easiest setup:

```console
rclone config
rclone listremotes
rclone lsd remote:
```

Per-backend setup: `references/providers/<backend>.md`; wrappers: `references/crypt.md`, `chunker.md`, `combine.md`, `union.md`, `hasher.md`, `cache.md`. The config holds login information — restrict permissions (rclone tries to), keep token configs writable for refresh, consider encryption (below). Passwords in it are only *obscured*, not securely encrypted.

## Basic syntax

```console
rclone subcommand [options] <parameters> <parameters...>
rclone ls remote:path
rclone copy /local/path remote:path
rclone sync --interactive /local/path remote:path
```

- Subcommand required; options single-letter (`-v`), grouped (`-Pv`) or long (`--progress`), none required. Options may follow the subcommand, sit between parameters, or end the line; only global options may precede it.
- Anything after `--` is not an option: `rclone lsf -- -directory-starting-with-dash`.
- A parameter is usually a local path or `remote:path` (the name given in the config plus a sub-path, e.g. `drive:myfolder`).
- **Safety:** `sync` deletes extra dest files; `move` deletes source after copying; `delete` empties a path; `purge` removes path + contents. Preview `--dry-run`/`-n`; use `--interactive`/`-i` while learning (prompts `y`/`n`/`s` skip-all-of-type/`!` do-all-of-type/`q`, per type until exit).

Main subcommands: `config`, `copy` (skip already-copied), `sync` (dest identical, dest only), `bisync` (`references/bisync.md`), `move`, `delete`, `purge`, `mkdir`, `rmdir`, `rmdirs`, `check`, `ls`/`lsd`/`lsl`, `md5sum`/`sha1sum`, `size`, `version`, `cleanup`, `dedupe`, `authorize`, `cat`, `copyto`/`moveto`, `completion`, `gendocs`, `listremotes`, `mount`, `obscure`, `cryptcheck`, `about` (quota). Full list: `references/commands/`.

### Copying single files

If the source is a file, only it is copied; dest must be a directory or rclone errors `is a file not a directory`. `rclone copy remote:test.jpg /tmp/download` lands inside `/tmp/download` (= `--files-from` listing it). Prefer `copy` over `sync` for single files: same effect, less memory.

## Remote paths

- `/path/to/dir` — local filesystem; relative paths are allowed. On Windows `\` works in local paths only; non-local paths must use `/`.
- `remote:path/to/dir` — that directory on the configured `remote:`.
- `remote:/path/to/dir` — usually the same, and `remote:path` is preferred; on FTP, SFTP and Dropbox for business, no leading `/` means the home directory and a leading `/` means root.
- `:backend:path` — on-the-fly remote; `backend` is the config `type`, configured by flags/env, e.g. `rclone lsd --http-url https://pub.rclone.org :http:`.
- **Connection strings** put parameters in the remote: `remote,parameter=value:path` or `:backend,parameter=value:path`. They apply only to that remote, unlike a flag applying to every remote of that type — `rclone copy "gdrive,shared_with_me:shared-file.txt" gdrive:` works where `--drive-shared-with-me` on both sides does not. Only the immediate backend sees them (on a crypt remote wrapping Drive, `shared_with_me` is ignored). Values with `:` or `,` must be quoted; a quote inside is doubled; omitting `=value` means `=true` (`:s3,env_auth:`). Quote the whole string for the shell. `rclone config string` converts a remote to one. Extra config by flag/env/connection string adds a hash suffix to the remote name in debug logs (cache distinction).
- **Valid remote names** are case-sensitive; letters (Unicode from v1.61), numbers, `_`, `-`, `.`, `+`, `@` and space are allowed; they may not start with `-` or space, nor end with space. Avoid single-character names on Windows — `C:` is read as the drive.

### Per-remote global configuration

In a config section or connection string, `override.var = value` overrides a global flag (no `--`, `-`→`_`) only while that remote is created — e.g. `override.no_check_certificate = true` on one test remote. `global.var = value` sets it process-wide (e.g. `global.checksum = true`), for sync parameters that cannot be overrides; second remote setting the same global wins. Both beat other config methods; RC-created remotes have extra restrictions.

### Quoting, and `:` in local names

Quote spaces/metacharacters (`* ? $ ' "`): single quotes on Linux/macOS (`'Important files?'`), double quotes if the name contains `'` or on Windows — except a lone root (`rclone copy E:\ remote:backup`). `:` marks a remote only up to the first `/`, so sync local `sync:me` as `./sync:me` or by full path.

### Server-side copy

Most remotes copy in place on the server instead of download + re-upload (support: `references/overview.md`). Used by `sync`/`copy`, and by `move` as copy-then-delete without server-side move; unsupported remotes download and re-upload. Attempted only when both remote names match, unless `--server-side-across-configs` (opt-in; rclone cannot tell if it will work). `-v` logs identify them. Enables aged backups: sync `remote:current` to `remote:previous`, then local to `remote:current`.

## Metadata

Normally only modtime and content (MIME) type are preserved. `-M`/`--metadata` preserves all backend-supported metadata (files, sometimes directories; locally mode/owner/xattrs except Windows), but one-time only: it syncs when the object is re-uploaded, so a metadata-only source change is not propagated. `--metadata-set key=value` (repeatable) adds metadata at first upload; `--metadata-mapper <program>` transforms it via JSON stdin/stdout, per file/dir, possibly concurrently. Both work with server-side `Move`/`Copy`, not `DirMove` (`--disable DirMove` falls back per-object).

Metadata is a string→string dictionary: system keys are backend-defined (`mode uid gid rdev atime mtime btime utime cache-control content-*`), the rest is user metadata. Keys are lowercase `a-z0-9` plus `.` `-` `_`; backends may error past size limits. Rclone tries to preserve/interpret across backends (S3 `content-type` is real on Azure Blob, user metadata locally, correct again back on S3); metadata `mtime`/`content-type` win over the object's own; hashes are not metadata. Lossless round trips are a goal, not a guarantee — verify on a test subset before migrating.

## Options: value syntax

- `--option=value` or `--option value`. Booleans are `--flag`, `--flag=true` or `--flag=false`; `--flag false` parses `false` as a separate argument. Special identifiers (e.g. log levels) are case-insensitive.
- `stringArray` options repeat (`--include a --include b`). `CommaSepList`/`SpaceSepList` options take separated lists in one value.
- Floats always use `.` as the decimal separator, regardless of locale; Go hexadecimal float literals are accepted.
- **Time/duration:** RFC3339, ISO local date-time (T or space) or date; or relative signed `ms s m h d w M y` sequences (`-1.5h`, `2h45m`), bare number = seconds. Relative `Time` = offset from now.
- **Sizes:** a bare integer is KiB; suffixes `B K M G T P` are binary units (byte, KiB, MiB, GiB, TiB, PiB).

### Option semantics that change outcomes

Defaults/one-liners: `references/flags.md`. Behaviours behind them (full prose in detail files):

- **Comparison:** default size + modtime. `-c`/`--checksum`: hash + size (fast between remotes sharing a hash; does not fix mtimes). `--size-only`; `--ignore-size` (modtime/checksum only, skips post-transfer size verify); `--ignore-times`/`-I` (transfer all); `--ignore-existing` (skip anything present, even partial; `move` leaves skipped sources); `--ignore-checksum` (skip "corrupted on transfer" check — only if sure); `--ignore-case-sync`; `--update`/`-u` (skip newer dest; older/equal depends on size/checksum); `--modify-window` (default `1ns`, backend-raised e.g. macOS `1s`); `--refresh-times` (fix mtimes without re-upload; no-hash backends like crypt, modtime sync only); `--no-update-modtime`/`--no-update-dir-modtime`; `--use-server-modtime` (azureblob/oracle/s3/swift only, ignored elsewhere; pair with `--update` or all re-uploads).
- **Deletion/backup:** `--delete-after` (default, safest: after successful transfers; IO errors stop deletion), `--delete-during` (fastest, least memory), `--delete-before` (two passes). `--max-delete`/`--max-delete-size` abort fatally past the limit. `--backup-dir` moves overwritten/deleted files, hierarchy intact, on the same remote (needs server-side move/copy; must not overlap dest unless filtered out); `--suffix` renames in place or in backup dir (same-path backups overwritten; with `sync` and no backup dir, exclude the suffix or sync deletes backups); `--suffix-keep-extension`. `--compare-dest` skips files identical in another same-remote path; `--copy-dest` also server-side copies them in (incremental backup). `--immutable` forbids modifying existing files (create/delete allowed; `copy --immutable` also avoids deletion). `--fix-case` renames case-mismatched dest (ignored under `--immutable`; may re-download without server-side move; never substitute `--local-case-sensitive`, which deletes).
- **Transfers:** `--transfers` (4), `--checkers` (8; lower for slow/crashing backends), `--check-first` (checks before transfers; perfect `--order-by`, unbounded backlog/memory), `--max-backlog`, `--order-by size|name|modtime[,asc|desc|mixed[,pct]]` (best-effort unless `--check-first`), `--buffer-size` per transfer/mount fd (`0` = minimum memory), `--max-buffer-memory`, `--use-mmap`, multi-thread above `--multi-thread-cutoff` (256Mi, capable dest only; `--multi-thread-streams` 4, `0` off; local→local off unless streams explicit; Windows local sparse unless `--local-no-sparse`), `--no-traverse` (copy/move only; few files into huge dest), `--no-check-dest` (always transfer, may duplicate on Drive; `--retries 1`), `--fast-list` (`ListR`: fewer transactions, more memory, identical results; `--disable ListR` forces opposite), `--list-cutoff` (1,000,000 entries ≈1GB, then disk sort), `--track-renames` (strategy `hash` default/`modtime`/`leaf`, size always; needs server-side copy/move; hash unsupported on encrypted dest; incompatible `--no-traverse`/`--delete-before`), `--name-transform` (see `convmv`), `-l`/`--links` (symlinks as `.rclonelink`; otherwise ignored), `--no-unicode-normalization`, `--inplace` (direct final-name upload on local/ftp/sftp/pcloud instead of `.partial` temp + rename; incomplete visible, failure can destroy old file; pre-v1.63 always so), `--partial-suffix` (`.partial`, ≤16 chars).
- **Limits/retries:** `--bwlimit` is **bytes**/s (`10M`=10 MiB/s; `UP:DOWN`, `off`, or timetable `WEEKDAY-HH:MM,RATE …` space/semicolon separated; listing counts except ftp/sftp/storj; toggle via SIGUSR2 or `rclone rc core/bwlimit`); `--bwlimit-file` per-file. `--tpslimit`/`--tpslimit-burst` cap API transactions (HTTP/FTP/SFTP, not local/Storj). `--max-transfer` (exit 8)/`--max-duration` (exit 10), `--cutoff-mode HARD|SOFT|CAUTIOUS` (cautious: transfer only). `--retries` (3; `1` off) whole operation, `--low-level-retries` single requests (`1` off), `--contimeout` `1m`, `--timeout` IO idle `5m` (`0` off), `--expect-continue-timeout` `1s`, `--max-connections` (API calls, not bulk downloads; deadlock risk — keep above transfers+checkers, or their max with `--check-first`), `--disable-http2`, `--no-gzip-encoding`, `--bind` (`0.0.0.0` IPv4, `::0` IPv6), `--dscp` (QoS; no Windows effect), `--header`/`--header-upload`/`--header-download` (repeatable), `--http-proxy` (or proxy env).
- **Config/paths:** `--config` overrides location. Existing files searched: `rclone.conf` beside executable (portable), `%APPDATA%/rclone/rclone.conf` (Windows), `$XDG_CONFIG_HOME/rclone/rclone.conf`, `~/.config/rclone/rclone.conf`, `~/.rclone.conf`; new files go to the platform default. `rclone config file` shows it, `config touch` creates empty, `config paths` shows cache/temp. `--config=""`, `notfound`, or null device (`NUL`/`/dev/null`) = memory-only, silencing "not found" (on-the-fly remotes). Format is INI: `[section]` per remote, `key=value` backend options (flag minus `--backend-`, `_` for `-`), required `type`, `;`/`#` comments. Writes are atomic (temp + backup rename, permissions mirrored, symlinked path followed). `--cache-dir` OS defaults in `usage-options-backup-config-detail.md`; backs VFS/serve/GUI. `--temp-dir` defaults to OS temp, exported as `TMPDIR`/`TMP`/`TEMP`. `--disable feature,…` (`--disable help`; `rclone backend features remote:`; `!Feature` forces on — shell-escape `!`). `--fs-cache-expire-duration` (5m) caches built remotes. `--default-time` (`2000-01-01 UTC`) for unreadable modtimes. `--color`, `--human-readable` (binary sizes/decimal counts; `about` human by default, lists raw), `--max-depth` (except `purge`; `lsd` defaults 1; `sync --delete-excluded` deletes unrecursed dest files — dry-run), `--leave-root`, `--dedupe-mode`, `--error-on-no-transfer` (exit 9).
- **Logging/stats:** `ERROR` < `NOTICE` (default) < `INFO` (`-v`) < `DEBUG` (`-vv`, bug reports); `-q` errors only; `--log-level` direct. Stderr by default, level-prefixed. `--log-file` appends (logrotate `copytruncate`, or built-in rotation via `--log-file-max-size` + `--log-file-max-age`/`-max-backups`/`-compress`); `--log-format` (default `date,time`), `--use-json-log` (NDJSON `level/msg/source/time` + `size/object/stats`), `--syslog`/`--syslog-facility` (not Windows/Plan9), `--windows-event-log` (Windows, ≥ `--log-level`). `-P`/`--progress` live block (500ms; `--stats` overrides; `--stats-one-line`, `--stats-unit bits|bytes` binary). `--stats` default `1m` at INFO (use `--stats-log-level NOTICE`/`-v` to see; setting it enables stats on any command). `--cpuprofile`/`--memprofile`; `--dump headers|auth|bodies|requests|responses|filters|goroutines|openfiles|mapper` — `auth`/`bodies` can contain credentials/content.
- **TLS:** `--ca-cert` (repeatable PEM), `--client-cert` + `--client-key` for mutual TLS (key types in `usage-options-delete-tls-detail.md`), `--client-pass` (obscured). `--no-check-certificate` accepts any certificate and is open to man-in-the-middle attacks: testing only. Rclone's own HTTP servers have separate TLS options.
- **Filtering/RC/metrics:** filter flags in `references/filtering.md` (`--dump filters` shows matches); `--rc*` in `references/rc.md`; Prometheus/OpenMetrics via `--metrics-addr`, or `--rc-enable-metrics` on the RC port (then `--metrics-*` ignored).

## Configuration encryption

`rclone config` → `s) Set configuration password` → `a) Add Password` (same menu changes/removes; also `rclone config encryption set|remove|check`). Every run then needs the password; **no recovery if lost**. NaCl secretbox (XSalsa20+Poly1305), keyed by SHA-256 of the password (not stored); do not publish an encrypted config with sensitive data unless the password is very strong. Supply via `RCLONE_CONFIG_PASS` or preferably `--password-command`/`RCLONE_PASSWORD_COMMAND` helper (e.g. password manager) so it stays out of scripts/logs; `--ask-password=false` fails scripts instead of prompting. Recipes: `usage-config-encryption-detail.md`. Avoid decrypting an unneeded config (local listing, connection strings, `completion`) with a memory-only `--config`.

## Exit codes

Non-zero = failure (scripts). Startup config errors exit immediately; transfer errors accumulate across retries, each with a high-priority message.

- `0` success · `1` uncategorised error · `2` syntax/usage · `3` directory not found · `4` file not found · `5` temporary (more retries might fix) · `6` less serious (no-retry) · `7` fatal (more retries won't fix) · `8` `--max-transfer` reached · `9` success but nothing transferred (needs `--error-on-no-transfer`) · `10` `--max-duration` reached.

## Environment variables

Every option can default from env: strip `--`, `-`→`_`, uppercase, prepend `RCLONE_` (`RCLONE_STATS=5s`; flags win). `RCLONE_VERBOSE=1`/`2`. `stringArray` values are CSV; env + flag values combine. Remotes can be defined as `RCLONE_CONFIG_<REMOTE>_<OPTION>` (env-safe name; `..._TYPE` required; env remote names case-insensitive). Only the immediate backend is set that way — for crypt wrapping S3, `RCLONE_S3_ACCESS_KEY_ID` reaches inner S3, `RCLONE_CONFIG_<CRYPT>_ACCESS_KEY_ID` does not. Prefer configured remotes/workload identity over secrets in connection strings/env (leak via argv/history/logs).

Precedence for backend config, first value wins: connection-string parameters > command-line flags > remote-specific env (`RCLONE_CONFIG_MYREMOTE_SKIP_LINKS`) > backend-specific env (`RCLONE_LOCAL_SKIP_LINKS`) > generic env (`RCLONE_SKIP_LINKS`) > config file > default. For other options: flags > env > default. `-vv` shows what env vars set. Others: `RCLONE_CONFIG_PASS`; `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` (HTTPS wins for https; bare `host[:port]` assumes http); `USER`/`LOGNAME` as username fallbacks; `RCLONE_CONFIG_DIR` is set by rclone for config files and subprocesses.

## Detail Files

Open with `muse.read` when the summary is not enough.

- `~/workspace/custom-skills/rclone-cli/usage-paths-connection-detail.md` — paths, connection-string quoting/log suffixes, remote names.
- `~/workspace/custom-skills/rclone-cli/usage-global-quoting-servercopy-detail.md` — `override.var`/`global.var`, quoting, colon names, server-side copy.
- `~/workspace/custom-skills/rclone-cli/usage-metadata-option-types-detail.md` — metadata types/framework/standard keys, time/duration and size syntax.
- `~/workspace/custom-skills/rclone-cli/usage-options-backup-config-detail.md` — `--backup-dir` to `--config` (bandwidth, cache, checkers, config search/format/write).
- `~/workspace/custom-skills/rclone-cli/usage-options-contimeout-inplace-detail.md` — `--contimeout` to `--inplace` (disable, headers, ignore-*, immutable).
- `~/workspace/custom-skills/rclone-cli/usage-options-interactive-max-detail.md` — `--interactive` to `--cutoff-mode` (links, log rotation/JSON, max-*).
- `~/workspace/custom-skills/rclone-cli/usage-options-metadata-refresh-detail.md` — `--metadata` to `--refresh-times` (mapper protocol, multi-thread, order-by, progress).
- `~/workspace/custom-skills/rclone-cli/usage-options-retries-track-detail.md` — `--retries` to `--track-renames-strategy` (stats, suffix, tpslimit).
- `~/workspace/custom-skills/rclone-cli/usage-options-delete-tls-detail.md` — `--delete-*` to TLS: fast-list, timeout/transfers/update, use-server-modtime, CA/client certs.
- `~/workspace/custom-skills/rclone-cli/usage-config-encryption-detail.md` — config encryption menus, password supply, macOS/Linux/Windows cheatsheet.
- `~/workspace/custom-skills/rclone-cli/usage-developer-logging-metrics-detail.md` — profiling, `--dump` flags, filtering/RC pointers, logging, metrics.
- `~/workspace/custom-skills/rclone-cli/usage-exit-env-detail.md` — exit codes and environment-variable configuration, CSV stringArrays, precedence.

Related: `references/flags.md`, `filtering.md`, `rc.md`, `bisync.md`, `overview.md`, `commands/`, `providers/`.
