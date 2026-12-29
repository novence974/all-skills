# Bisync backend status, testing, benchmarks, changelog

Detail for `bisync.md`. Official docs: https://rclone.org/bisync/

## Supported backends (snapshot, verify before relying)

Most backends are deemed fully supported. The lists below are an upstream
integration-test snapshot updated 2026-01-30; they were not re-run locally.
Consult current upstream results for your version and provider:
https://pub.rclone.org/integration-tests/current/ (nightly beta) and
rclone/rclone/blob/master/fstest/test_all/config.yaml

Known issues needing investigation at snapshot time:

- `dropbox` — `TestBisyncRemoteRemote/normalization` failing.
- `seafile` (incl. V6) — `TestBisyncLocalRemote/volatile` failing.

Not tested recently, or known issues deemed unfixable for now: `archive`,
`cache`, `drime`, `filelu`, `filescom`, `imagekit`, `jottacloud`, `linkbox`,
`mailru`, `mega`, `opendrive`, `oracleobjectstorage`, `pikpak`, `pixeldrain`,
`protondrive`, `putio`, `quatrix`, `s3` (S3GCS extended_filenames, S3Rclone),
`sftp` (SFTPRsyncNet), `storj`, `webdav` (InfiniteScale, Nextcloud,
Owncloud), `netstorage`.

## Testing (rclone developers)

Needs rclone source locally. Framework in `cmd/bisync/bisync_test.go`, cases
in `cmd/bisync/testdata/test_*` subdirectories, run with `go test`:

```console
go test ./cmd/bisync -case basic -remote local -remote2 gdrive: -v
go test ./cmd/bisync -remote local -remote2 local -case all
```

Options: `-case NAME` (comma-separated; `test_` prefix optional, `_`→`-`
allowed; default `all`), `-remote`/`-remote2` (`local` or `remote:`,
default `local`), `-no-compare`, `-no-cleanup`, `-golden`, `-debug`,
`-stop-at NUM` (implies `-no-compare -no-cleanup`), `-refresh-times`
(Dropbox modtimes), `-verbose`. Single or double dash both work, unlike
rclone flags. First `go test` argument is the bisync source dir (`.` from
inside it).

Flow per case: `initial/` is copied to Path1 and synced to Path2;
`scenario.txt` commands run with output to `.../workdir/test.log` (first
command is typically `--resync`, establishing `.path1.lst`/`.path2.lst`);
the workdir is compared with `golden/`. Test trees are temporary
(`bisync.XXX` locally under `/tmp`, `<remote:>/bisync.XXX/` remotely, with
`path1`/`path2` subdirs) and purged afterwards unless `-no-cleanup`; they
are flushed before the next case regardless. Output is mangled to generic
paths for comparability. Redirect stdout/stderr to a file if wanted.

Notes:

- Add `- /testdir/` to your normal `--filters-file` so real syncs skip test
  trees (unbalanced `RCLONE_TEST` can trip `--check-access`); check-access
  itself ignores `RCLONE_TEST` under `bisync/testdata`.
- Intermittent errors/retries are captured as invalid MISCOMPAREs and a
  rerun may pass, but preserve the original failure and investigate whether
  it reflects a real race or provider error; do not relabel unexplained
  failures as noise.
- Dropbox: `src and dst identical but can't set mod time without deleting
  and re-uploading` is expected; use `-refresh-times`.
  `too_many_requests/...` means get your own Dropbox App ID.

### Updating golden results

1. Clone rclone, modify bisync, confirm it builds.
2. Run all: `go test ./cmd/bisync -remote local`; recheck failures
   individually, e.g. `-case basic`.
3. If convinced the diffs are correct, goldenize:
   `go test ./cmd/bisync -remote local -golden` (stores `test.log` and
   `*.lst` per case, with generic paths).
4. Review with `git diff --word-diff ./cmd/bisync/testdata/` (line diff is
   near-useless here) and check carefully before committing. If unsure,
   save your changes, then restore only the explicitly reviewed
   golden-result paths; do not use a repository-wide hard reset.

### Scenario structure and commands

Each case: `initial/` (starting tree for both sides), `modfiles/` (files
used to modify sides), `golden/` (expected workdir), `scenario.txt`.

Commands: `test <msg>`, `copy-listings <prefix>`, `move-listings <prefix>`,
`purge-children <dir>` (keeps parent — matters for Drive IDs),
`delete-file <file>`, `delete-glob <dir> <pattern>`,
`touch-glob YYYY-MM-DD <dir> <pattern>`,
`touch-copy YYYY-MM-DD <src> <dest-dir>`, `copy-file <src> <dest-dir>`,
`copy-as <src> <dest-file>`, `copy-dir`/`sync-dir <src> <dst>`,
`list-dirs <dir>`, `bisync [options]`.

Substitutions: `{testdir/}`, `{datadir/}` (modfiles), `{workdir/}`,
`{path1/}`, `{path2/}`, `{session}` (listings base name), `{/}` (OS
separator), `{spc}`, `{tab}`, `{eol}`, `{chr:HH}` (raw hex byte). Terms
ending in `/}` already end with a separator: `delete-file {path1/}file1.txt`.

## Benchmarks (undated upstream figures, work in progress)

Local disk to Dropbox (~170 Mbps down, ~10 Mbps up), 500 files ~9.5 MB
already synced:

| Change | Overall run time |
|---|---|
| 500 synced, nothing to move (± `--check-access`) | 1.5 sec |
| 50 new files on remote (~475 MB) | 29 sec (27 sec copies) |
| Moved local dir | 421 sec (410 sec copies up, 9 sec deletes) |
| Moved remote dir | 33 sec (31 sec copies down) |
| Delete local dir | 13 sec (9 sec deletes up) |

Large tree: ~400 GB, 1.96M files, average path 35 chars, Windows local to
cloud. Loading a prior listing (140 MB file) took ~30 sec and ~1 GB RAM;
fresh-listing and bandwidth figures were never recorded. Delta
determination was a few seconds once listings loaded; transfers were
bandwidth-dominated.

## References

Derived from rclonesync-V2 (cjnaz/rclonesync-V2) with its
author's support, including docs and test mechanisms. Similar projects:
unison, syncthing, cjnaz/rclonesync, ConorWilliams/rsinc,
Jwink3101/syncrclone, DavideRossi/upback. Differential synchronization via
history on both sides — see the Dual Shadow Method in
https://neil.fraser.name/writing/sync/ and Benjamin Pierce's Unison papers.

## Changelog

- **v1.74** — added missing `rc` parameters; optional `rc` parameters truly
  optional; more structured `rc` output.
- **v1.71** — officially out of beta. Fixed hash type with slow-hash Path2
  under `--no-slow-hash`/`--slow-hash-sync-only`; fixed concurrent bisync
  runs through `rc`.
- **v1.69.1** — listings not capturing concurrent modifications in some
  conditions.
- **v1.68** — backends rounding modtimes to lower precision.
- **v1.67** — integration tests against all backends.
- **v1.66** — copies+deletes in one operation; `--track-renames` and
  `--backup-dir` supported; partial-upload issue on local/ftp/sftp resolved
  (unless `--inplace`); final listings from sync results, no re-list;
  snapshot model, far more resilient to mid-run changes, listing rollback
  for recheck; terminal colours via `--color`; concurrent initial listings
  via march infrastructure; unicode/case handling with `--fix-case`,
  `--ignore-case-sync`, `--no-unicode-normalization`; faster `--resync`;
  Google Docs supported; conflict equality checks fall back to `cryptcheck`
  or `--download`; listing lookup fixed under backend-flag overrides; full
  size/modtime/checksum compare combinations; Graceful Shutdown; `--recover`;
  `--max-lock` renew/expire; `--conflict-resolve`/`-loser`/`-suffix`;
  `--resync-mode`; `--retries`/`--retries-sleep` with `--resilient`.
- **v1.64** — dry runs no longer commit filter changes; `--resync` no longer
  deletes empty folders/Path2-unique duplicates; `--check-access` enforced
  during `--resync`; delete operations respect filters; false-positive
  conflicts avoided (identical files left alone); `--create-empty-src-dirs`;
  experimental `--resilient`; `--ignore-listing-checksum` split from
  `--ignore-checksum`; large-remote delete performance.
