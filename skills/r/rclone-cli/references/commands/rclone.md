---
title: "rclone"
description: "Show help for rclone commands, flags and backends."
---

> **Official documentation:** [https://rclone.org/commands/rclone/](https://rclone.org/commands/rclone/)

# rclone

Rclone syncs files to and from cloud storage providers, and can mount and
list them in many ways. See https://rclone.org/ for installation, usage,
documentation, changelog and configuration walkthroughs.

```
rclone [flags]
rclone <subcommand> [options] source:path dest:path
```

This page summarises a bundled upstream help snapshot of v1.73.0, not an
inventory of every installed build. Confirm flags and defaults with `rclone help`,
`rclone help flags` and the relevant backend help before use.

Password/key/token flags below and in the detail files describe supported
inputs only; prefer interactive configuration (`rclone config`) or a
protected secret source over real secrets in shell history or process
arguments. Obscuring (`rclone obscure`, values marked "(obscured)") is
reversible, not encryption.

## How the flags are organised

The full snapshot lists 1,080 flags. Most are backend options exposed as
global flags named `--<backend>-<option>` — e.g. `--s3-region`,
`--drive-root-folder-id`, `--sftp-host`, `--azureblob-account`,
`--onedrive-drive-id`, `--crypt-remote`, `--cache-remote`,
`--union-upstreams`. The same option can normally be set in the remote's
config section instead of on the command line. Largest families: `s3` (66),
`drive` (51), `sftp` (45), `azureblob` (39), `rc` (29), `azurefiles` (28),
`onedrive` (28), `swift` (27), `ftp`/`oos` (25 each), `gcs` (23),
`cache` (22), `b2` (21), `dropbox` (20), `box` (17), `metrics` (17),
`gphotos`/`hidrive` (16 each), `local`/`mailru`/`webdav` (15 each),
`crypt`/`jottacloud`/`smb` (13 each). All of these flags except
`--help`/`--version`, with type and snapshot default, are in
`references/flags.md` (see Detail Files);
per-backend meaning and setup are in `references/providers/`.

Deprecated in the snapshot: `--azureblob-upload-cutoff`,
`--crypt-server-side-across-configs`, `--drive-server-side-across-configs`
and `--onedrive-server-side-across-configs` (use
`--server-side-across-configs`), `--drive-formats` (use
`--drive-export-formats`), `--local-zero-size-links`.

## Core global flags

Defaults are the snapshot's; verify against the installed build.

Safety and comparison:

- `-n, --dry-run` trial run, no permanent changes; `-i, --interactive`
  confirm each operation; `--auto-confirm` never ask on the console.
- `-c, --checksum` compare size and checksum (fallback size only);
  `--size-only` size only; `--ignore-size` modtime or checksum;
  `--modify-window` max time difference counted as the same (default `1ns`).
- `--ignore-existing` skip files already on destination;
  `-I, --ignore-times` transfer unconditionally;
  `-u, --update` skip files newer on destination;
  `--immutable` fail if an existing file would be modified;
  `--ignore-checksum` skip post-copy checksum check;
  `--no-check-dest` copy without checking destination;
  `--error-on-no-transfer` exit code 9 if nothing transferred.

Sync deletion behaviour:

- `--delete-after` (default), `--delete-before`, `--delete-during`;
  `--delete-excluded` also delete excluded destination files;
  `--ignore-errors` delete even after I/O errors.
- `--max-delete` / `--max-delete-size` cap deletes (defaults `-1`/off);
  `--backup-dir DIR` move replaced/deleted files into a hierarchy under DIR;
  `--suffix` adds a suffix to changed files (`--suffix-keep-extension`
  preserves the extension).
- `--track-renames` (strategy `hash` default, or `modtime`/`leaf`) do a
  server-side move for renamed files; `--server-side-across-configs` allow
  server-side operations across different configs.

Filtering (do not mix `--include`/`--exclude` with `--filter`):

- `--include`, `--exclude`, `-f, --filter`, each with a `-from` file variant
  (`-` reads stdin); `--exclude-if-present FILE` skip directories containing
  FILE; `--files-from` / `--files-from-raw` take the source list from a file.
- `--min-size` / `--max-size`, `--min-age` / `--max-age` (suffixes
  `ms|s|m|h|d|w|M|y`), `--max-depth` (default `-1`), `--ignore-case`,
  `--ignore-case-sync`, `--hash-filter` partition by hash `k/n` or `@/n`.

Links and metadata:

- `-L, --copy-links` follow symlinks; `-l, --links` translate symlinks
  to/from `.rclonelink` files; `--skip-links`, `--skip-specials` silence
  warnings; `-x, --one-file-system` do not cross filesystem boundaries.
- `-M, --metadata` preserve metadata; `--metadata-set key=value`,
  `--metadata-include`/`-exclude`/`-filter` (each with `-from`),
  `--metadata-mapper` program to transform metadata before upload.

Transfer control and performance:

- `--transfers` parallel file transfers (default 4), `--checkers` parallel
  checks (default 8), `--buffer-size` per transfer (default `16Mi`),
  `--max-buffer-memory`, `--multi-thread-streams` (default 4) with
  `--multi-thread-cutoff` (default `256Mi`) and `--multi-thread-chunk-size`
  (default `64Mi`), `--fast-list` recursive listing (more memory, fewer
  transactions), `--no-traverse` do not traverse destination on copy,
  `--check-first` finish checks before transfers, `--order-by` e.g.
  `'size,descending'`.
- `--bwlimit` / `--bwlimit-file` bandwidth cap or timetable,
  `--tpslimit` / `--tpslimit-burst` (default 1), `--max-transfer`,
  `--max-duration`, `--cutoff-mode HARD|SOFT|CAUTIOUS` (default `HARD`),
  `--max-connections` (0 = unlimited), `--max-backlog` (default 10000).
- `--retries` (default 3), `--retries-sleep`, `--low-level-retries`
  (default 10), `--contimeout` (default `1m0s`), `--timeout` I/O idle
  (default `5m0s`), `--inplace` write directly instead of temp file +
  rename (temp files otherwise get `--partial-suffix`, default `.partial`).

Config, logging and output:

- `--config` config file (default `$HOME/.config/rclone/rclone.conf`);
  `--ask-password` prompt for encrypted-config password (default true);
  `--password-command` command supplying that password;
  `--cache-dir` (default `$HOME/.cache/rclone`), `--temp-dir`
  (default `/tmp`), `--fs-cache-expire-duration` (default `5m0s`).
- `-v, --verbose` repeat for more; `-q, --quiet`; `-P, --progress`;
  `--log-level DEBUG|INFO|NOTICE|ERROR` (default `NOTICE`), `--log-file`
  with rotation (`--log-file-max-size`/`-max-age`/`-max-backups`/`-compress`),
  `--use-json-log`, `--syslog`, `--stats` interval (default `1m0s`),
  `--stats-one-line`, `--human-readable`, `--color AUTO|NEVER|ALWAYS`
  (default `AUTO`). `--dump`/`--dump-headers`/`--dump-bodies` may contain
  sensitive info.
- `-h, --help` help for rclone; `-V, --version` print version number.

Network and remote control:

- `--bind`, `--header`/`--header-download`/`--header-upload`,
  `--user-agent` (snapshot default `rclone/v1.73.0`), `--ca-cert`,
  `--client-cert`/`--client-key`/`--client-pass` for mutual TLS,
  `--no-check-certificate` skip server certificate verification (insecure),
  `--disable-http2`, `--disable-http-keep-alives`.
- `--rc` enable the remote-control server (`--rc-addr` default
  `localhost:5572`, `--rc-user`/`--rc-pass`/`--rc-htpasswd`, `--rc-cert`/
  `--rc-key` for TLS, `--rc-serve`, `--rc-web-gui`); `--metrics-addr` and
  friends expose Prometheus metrics. Keep both on loopback unless
  authentication, TLS and network restrictions are deliberate.

## Subcommands

Each has its own page, `references/commands/rclone_<name>.md` (nested ones
such as `config create` and `serve http` have their own files too).

- Transfer: `copy`, `copyto` (copy skipping identical files), `copyurl`
  (URL contents to dest), `sync` (make dest identical, modifying dest only —
  deletes extras), `move`, `moveto`, `bisync` (bidirectional sync),
  `rcat` (stdin to remote file), `cat` (files to stdout).
- List and inspect: `ls`, `lsl` (with modtime), `lsf` (parseable format),
  `lsjson`, `lsd` (directories/containers/buckets), `tree`, `size`,
  `ncdu` (text UI), `about` (quota), `listremotes`, `link` (public link).
- Check and hash: `check` (source vs dest), `checksum` (dest vs SUM file),
  `cryptcheck`, `cryptdecode` (unencrypted names), `hashsum`, `md5sum`,
  `sha1sum`, `dedupe` (interactively delete/rename duplicates).
- Delete and directories: `delete` (contents of path), `deletefile`,
  `purge` (path and all contents, ignores filters), `mkdir`, `rmdir`,
  `rmdirs` (empty directories recursively), `cleanup`, `touch`, `convmv`
  (rename in place), `settier` (storage class/tier).
- Config and auth: `config` (interactive session), `authorize` (remote
  authorization), `backend` (backend-specific command), `obscure`
  (obscure a password for the config file).
- Serve and mount: `mount`, `nfsmount`, `serve` (over a protocol),
  `rc` (command against a running rclone), `rcd` (remote-control only).
- Archives and misc: `archive` (act on an archive), `completion` (shell
  completion script), `gendocs`, `gitannex`, `selfupdate`, `test`,
  `version`.

## Detail Files

- `~/workspace/custom-skills/rclone-cli/references/flags.md` — the complete
  grouped flag dump (1,078 of the 1,080 snapshot flags — all but
  `--help`/`--version` — with types and defaults). Open with `muse.read`
  when you need an exact flag name, type or default, especially a
  `--<backend>-*`, `--rc-*` or `--metrics-*` option.
- `~/workspace/custom-skills/rclone-cli/references/providers/` — one page
  per backend (`s3.md`, `drive.md`, `sftp.md`, `azureblob.md`, …) with
  setup and what each backend option means. Open the provider's file with
  `muse.read` before configuring or troubleshooting that remote.
- `~/workspace/custom-skills/rclone-cli/references/commands/rclone_<name>.md`
  — per-subcommand synopsis, options and examples. Open with `muse.read`
  before running a subcommand whose exact arguments or destructive
  behaviour matter.
- `~/workspace/custom-skills/rclone-cli/references/filtering.md` — filter
  pattern syntax and include/exclude rules in depth. Open with `muse.read`
  when building anything beyond a single `--include`/`--exclude`.
- `~/workspace/custom-skills/rclone-cli/references/rc.md` — remote-control
  HTTP API. Open with `muse.read` before enabling `--rc` or calling it.
