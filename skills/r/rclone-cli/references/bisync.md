---
title: "Bisync"
description: "Bidirectional cloud sync solution in rclone"
versionIntroduced: "v1.58"
---

# Bisync

Official documentation: https://rclone.org/bisync/ — introduced in v1.58,
out of beta in v1.71. Questions: https://forum.rclone.org/

`rclone bisync Path1 Path2` keeps two trees in two-way sync. It is an
**advanced command**: understand the limitations below before using it, or
data loss can result. Neither path has priority (except during `--resync`),
and which side is a remote does not affect efficiency.

How it works: bisync keeps prior listings of both sides in its working
directory (default `~/.cache/rclone/bisync` on Linux,
`/Users/<user>/Library/Caches/rclone/bisync` on macOS,
`C:\Users\<user>\AppData\Local\rclone\bisync` on Windows; must be writable,
override with `--workdir`). Each run lists both sides, diffs each against
its prior listing (new, newer, older, deleted), and propagates Path1
changes to Path2 and vice versa. Listing/lock files are named from the two
path arguments, so separate syncs of subdirectories can coexist.

Paths may be any mix of local paths (absolute/relative), UNC paths
(`//server/share/path`), Windows drive paths, and configured remotes
(`remote:path`); a `:` marks a cloud reference (Windows drive letters are a
single character, so remote names must be longer; mapped network drives
work, e.g. `rclone bisync J:\localsync GDrive:`, and an omitted drive
letter means the shell's current drive). Arbitrary rclone flags
may be added (e.g. `--drive-skip-gdocs -v -v --timeout 10s`), but their
interactions with bisync are not fully tested.

## Getting started

1. Install rclone, configure remotes, and create both base directories
   (bisync fails if either is missing — a safety check).
2. Consider a `--filters-file` to exclude unneeded trees, and
   `--check-access` for safety (below).
3. First run **with `--resync`**, ideally `--dry-run` first and review:

   ```console
   rclone bisync remote1:path1 remote2:path2 --create-empty-src-dirs --compare size,modtime,checksum --slow-hash-sync-only --resilient -MvP --drive-skip-gdocs --fix-case --resync --dry-run
   ```

4. Re-run without `--dry-run`, then for every successive run **omit
   `--resync`**. Schedule with cron/Task Scheduler if wanted (rclone does
   not monitor the filesystem); redirect output to a log file.

Lock files prevent identical-pair overlap only when runs share the same
workdir/lock namespace. Do not run overlapping sync trees, and do not rely
on host-local locks across machines.

## Flags

Bisync-specific flags (defaults shown); `rclone bisync --help` is canonical.

| Flag | Meaning |
|---|---|
| `-1, --resync` | Resync run; equivalent to `--resync-mode path1` |
| `--resync-mode` | Resync winner: `path1` (default when resyncing), `path2`, `newer`, `older`, `larger`, `smaller` |
| `--check-access` | Abort unless matching `RCLONE_TEST` files exist on both sides |
| `--check-filename` | Name for `--check-access` files (default `RCLONE_TEST`) |
| `--check-sync` | Compare final listings: `true` (default), `false`, `only` |
| `--compare` | Compare by comma list of `size,modtime,checksum` (default `size,modtime`) |
| `--conflict-resolve` | Conflict winner: `none` (default), `path1`, `path2`, `newer`, `older`, `larger`, `smaller` |
| `--conflict-loser` | Loser action: `num` (default), `pathname`, `delete` |
| `--conflict-suffix` | Rename suffix, one or two comma-separated (default `conflict`) |
| `--create-empty-src-dirs` | Sync creation/deletion of empty directories |
| `--remove-empty-dirs` | Purge ALL empty directories at final cleanup |
| `--backup-dir1` / `--backup-dir2` | Backup dir for Path1/Path2, non-overlapping, same remote as that path |
| `--filters-file` | Read filtering patterns from a file (one only) |
| `--max-delete` | Abort if over this percent deleted on either side (default `50%`) |
| `--force` | Bypass `--max-delete` (and all-files-changed) safety check |
| `--download-hash` | Hash by downloading when unavailable (slow, data-heavy) |
| `--ignore-listing-checksum` | Skip checksums in listings/deltas |
| `--no-slow-hash` | Skip listing checksums only where slow |
| `--slow-hash-sync-only` | Slow hashes only during sync calls, not deltas/listings |
| `--resilient` | Let future runs retry after less-serious errors |
| `--recover` | Auto-recover from interruptions without `--resync` |
| `--retries` / `--retries-sleep` | Retry count (default 3, needs `--resilient`) and interval (default `0` = off) |
| `--max-lock` | Expire lock files older than this (default `0` = never; minimum `2m`) |
| `--no-cleanup` | Retain working files (troubleshooting/testing) |
| `--workdir` | Custom working directory |
| `-n, --dry-run` / `-v, --verbose` | No copies/deletes / more logging (repeatable) |

## --resync: first run and recovery only

`--resync` makes both sides hold a matching superset of all files, roughly
`rclone copy Path2 Path1 --ignore-existing` then `rclone copy Path1 Path2`
(each with `--create-empty-src-dirs` if set). Files on only one side are
always copied across; for files differing on both sides the
`--resync-mode` winner overwrites the loser (default: Path1 wins, even over
a newer Path2 file — review with `--dry-run --verbose` first). Conflict
flags do not apply and nothing is renamed; use `--backup-dir1/2` to keep
losers. Mode mechanics and fallbacks: `bisync-flags-detail.md`.

Use `--resync` only when: (1) it is the first run for these two paths,
(2) bisync settings changed (e.g. filters file edited), or (3) a prior
error requires it to recover. Otherwise omit it: resync only copies, so
using it every run makes deletions reappear and renames duplicate forever.

One side may be empty on a resync (the result must then have files on both
sides). On a normal run an empty side fails with `Empty current PathN
listing. Cannot sync to an empty directory` — a guard against an
unexpected empty path deleting everything on the other side.

## Safety checks

- **--check-access**: matching `RCLONE_TEST` files (name via
  `--check-filename`) must exist in the same places on both sides, else
  abort. They are not created automatically: place them manually, e.g.
  `rclone touch Path1/RCLONE_TEST` then
  `rclone copyto Path1/RCLONE_TEST Path2/RCLONE_TEST`, copy matching files
  recursively with `rclone copy Path1 Path2 --include "RCLONE_TEST"`, or set
  `--check-filename` to a filename already present in various places in the
  synced fileset. Enforced even during `--resync`, so it
  cannot bootstrap itself. Only names/locations matter, not content or
  timestamps. Put test files inside symlinked trees and inside
  filter-included trees — filtered-out test files are invisible to the
  check. Running once without `--check-access` to seed them works but is
  not preferred (safety temporarily off).
- **--max-delete** (default 50%): if more than that percent of files were
  deleted on either side, abort with no changes. Renaming a directory
  holding over half your files triggers it (seen as deletes + new files).
  Raise it (`--max-delete 75`) or `--force` only when the deletes are real.
- **All files changed**: if every prior file on a side changed (e.g.
  timezone shift changed timestamps), abort unchanged. `--force` syncs
  (changed side wins) or `--resync` pushes Path1; `--dry-run` first.
- **Filters change**: bisync stores an MD5 of the filters file in a `.md5`
  sidecar; a mismatch aborts and forces `--resync`, so newly excluded files
  are not mistaken for deletions and deleted for real.
- **--check-sync** (default on): final listings must match each other.
  It compares listing snapshots, not the remotes; changes during/after a
  run legitimately make listings differ from the remotes until the next
  run. `--check-sync=false` speeds very large syncs; `=only` runs just the
  check. For real remote state use `rclone check`/`cryptcheck`.

## Conflicts

A conflict is a file new or changed on **both** sides since the prior run
and not currently identical on both sides. Identical content is never a
conflict, even if changed on both sides. Default (`--conflict-resolve
none`): both versions are kept and renamed, e.g. `file.txt.conflict1` and
`file.txt.conflict2`, and copied across so both sides hold both.
`--conflict-resolve newer|older|larger|smaller|path1|path2` picks a winner
(copied unrenamed); `--conflict-loser num|pathname|delete` decides the
loser's fate, and `--conflict-suffix` its name. If the method is unsupported
or the attribute missing/equal, resolution falls back to `none`, and
`delete` is then ignored so nothing is lost. Full mechanics, suffix date
variables, and pre-v1.66 naming: `bisync-flags-detail.md`.

Normal propagation rules: new/newer/older on one side with the other
unchanged copies across (an older-only change still propagates that side);
deleted on one side, unchanged on the other, deletes on the other; changed
on one side and deleted on the other keeps the changed version.

## Comparing files and checksums

Default comparison is size + modtime (inherited from `sync`, adjustable via
`--checksum`, `--size-only`, …). A content change preserving both size and
modtime is therefore missed. `--compare` (since v1.66, lifting the old
modtime-support requirement) takes any combination of `size`, `modtime`,
`checksum` and overrides conflicting sync flags — use one system, not both.
Without a common hash type, checksums count only within each side; without
modtime, bisync can tell changed/unchanged but not newer/older. `--resync`
after changing `--compare`, as old listings may lack the attributes.

Checksum speed: `--ignore-listing-checksum` skips hashes in listings/deltas
(distinct from `--ignore-checksum`, which governs the copy operations;
automatic since v1.66 when checksum comparison is off). `--no-slow-hash`
skips only slow backends (e.g. `local`, where hashes are computed live;
`drive` hashes are nearly free). `--slow-hash-sync-only` still checks slow
hashes during sync calls — faster for large trees with few changes, but a
change with unchanged size+modtime goes undetected. `--download-hash`
hashes by downloading when no checksum exists: accurate for small important
files (including between two `crypt` remotes), impractical at scale.
Detail: `bisync-flags-detail.md`.

## Errors, recovery, and locks

Critical errors (e.g. a copy/delete failing) lock out later runs: listings
are renamed `.lst` → `.lst-err` in the workdir, and recovery is a reviewed
`--resync --dry-run --verbose`, then `--resync`. Temporary errors do not
block a rerun. Exit codes: `0` success, `1` non-critical failure (rerun may
succeed), `2` syntax/usage error, `7` critical abort (needs `--resync`).

For unattended/cron use, combine:

```text
--resilient --recover --max-lock 2m --conflict-resolve newer
```

- `--resilient` (*retrying*): less-serious aborts (access-test failure,
  missing listings, filter change) still stop the current run but do not
  lock out the next one; serious errors still require `--resync`. Also
  enables `--retries`/`--retries-sleep`.
- `--recover` (*recovering*): after an ungraceful interruption, recover
  from the backup listing of the last successful sync instead of requiring
  `--resync`. Slightly raises conflict odds if a file synced during the
  aborted run changes again before the next run. Most users want both.
- `--max-lock` (≥ `2m`, or `0` = never expire): lock files older than this
  are disregarded. It must be set by the process that left the lock; that
  process renews the lock every `--max-lock` minus one minute, so an expired
  lock means an interrupted run, not a slow one. Unreadable lock files count
  as expired only when `--max-lock` > 0.

A lock file (`PATH1..PATH2.lck`, containing the PID) exists while bisync
runs and blocks other runs for the same paths; a crash leaves it behind.
Remove a lock file only after verifying its owner process is no longer
running and no other host/run is modifying either tree; preserve
listings/logs while diagnosing. Concurrent runs are allowed only with no
overlap between the trees being synced.

**Graceful Shutdown**: `SIGINT`/`Ctrl+C` finishes queued transfers (30s),
then cancels and wraps up saving state (60s); `-vP` shows progress. A second
`SIGINT` exits immediately and messily (recovery then usually needs
`--recover`, else `--resync`). Use with `--resilient --recover`,
and never with `--inplace` (partial files may be mistaken for real ones).

## Limitations and gotchas

- **Backends**: most are fully supported. Snapshot of 2026-01-30 had
  Dropbox normalization and Seafile volatile tests failing, and a list of
  untested/unfixable backends — verify current status upstream before
  relying on it. Full list: `bisync-testing-benchmarks.md`.
- **Concurrent modifications**: omit `--inplace` on local/FTP/SFTP — a lost
  connection can leave a corrupt file that propagates back as data loss.
  Since v1.66 a snapshot model means mid-run changes are mostly picked up
  next run instead of causing critical errors, but a file changing at the
  exact moment it is read/written can still error (as in `sync`); see
  `--ignore-checksum` and `--local-no-check-updated`.
- **Empty directories** are not propagated by default (bisync works on
  files). `--create-empty-src-dirs` syncs their creation/deletion;
  `--remove-empty-dirs` purges all of them at the end. They are
  incompatible; do not toggle `--create-empty-src-dirs` without a
  `--resync`.
- **Renamed directories** look like delete-all + copy-all. Use
  `--track-renames` (v1.66+, not during `--resync`), or rename identically
  on both sides (no `--resync` needed since v1.64).
- **--fast-list** is on by default, unlike most rclone commands. Add
  `--disable ListR` to avoid it (e.g. Drive with many empty directories).
- **Case/unicode**: since v1.66 differences no longer cause critical
  errors, and normalization follows the same flags/defaults as `sync`;
  control with `--fix-case`, `--ignore-case-sync`,
  `--no-unicode-normalization` (local `--local-unicode-normalization` /
  `--local-case-sensitive` are usually not what you want). With
  `--fix-case`, a both-changed file with matching checksums but differing
  name case takes the Path1 name. Mind case-insensitive Windows vs
  case-sensitive Linux; Windows output may mix `/` and `\`.
- **Google Docs** (v1.66+): exported/imported per `--drive-export-formats`
  (default `docx,xlsx,pptx,svg`) / `--drive-import-formats` (default none);
  size `-1`, no checksum, so `--checksum`/`--size-only` cannot sync them —
  use modtime+size or `--drive-skip-gdocs`. Rename/move only on the Drive
  side. Detail: `bisync-troubleshooting-examples.md`.
- **Filtering**: one `--filters-file` per run; `--include*`/`--exclude*`/
  `--filter` also work. Choose include-style (select trees, end `- **`) or
  exclude-style (exclude trees, no `- **`). Examples and syntax rules:
  `bisync-filtering-examples.md`. `--links` translates symlinks without
  following them; `--copy-links` follows them and can pull in data outside
  the intended tree — review scope and junction support first.

## Troubleshooting in brief

- `--dry-run` may threaten deletes of files that would really have been
  copied across first; disregard those. Scrutinise the rest.
- Mid-run `ERROR`/retry warnings are normal if the run ends
  `Bisync successful`; `Bisync aborted. Must run --resync to recover.` is
  the critical ending.
- Drive refusing downloads as malware/spam: identify files with
  `--verbose`, consider `--drive-acknowledge-abuse`.
- Example logs, cron entries, and an encrypted-folder sharing setup:
  `bisync-troubleshooting-examples.md`.

## Detail Files

- `~/workspace/custom-skills/rclone-cli/references/bisync-flags-detail.md` — `--resync-mode` and conflict
  mechanics/fallbacks, conflict suffix date variables, checksum flag
  detail, `--check-sync` example sequence, `--backup-dir1/2` example.
  Open when tuning resync/conflict/checksum behaviour.
- `~/workspace/custom-skills/rclone-cli/references/bisync-filtering-examples.md` — filters-file writing
  guidelines and syntax, Windows include-style and Dropbox exclude-style
  example files, symlink/link-flag notes. Open when writing filters.
- `~/workspace/custom-skills/rclone-cli/references/bisync-troubleshooting-examples.md` — example run logs,
  dry-run/retry interpretation, Google Docs behaviour, cron examples,
  encrypted-folder sharing between hosts. Open when diagnosing logs or
  setting up scheduled/encrypted sync.
- `~/workspace/custom-skills/rclone-cli/references/bisync-testing-benchmarks.md` — backend support snapshot
  (2026-01-30), developer test framework and golden workflow, benchmarks,
  references, changelog v1.64–v1.74. Open for backend status, bisync
  development, or version history.
