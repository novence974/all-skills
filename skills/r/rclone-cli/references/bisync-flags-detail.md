# Bisync flag detail

Detail for `bisync.md`: resync-mode and conflict mechanics, checksum flags,
check-sync, and backup dirs. Official docs: https://rclone.org/bisync/

## --resync-mode

Controls which version overwrites the other when a file differs on both sides
during `--resync`. The kept version is the "winner", the overwritten one the
"loser"; options are named after the winner:

- `path1` (default with `--resync`) / `path2` — that side wins unconditionally,
  regardless of modtime/size. Useful when one side is more trusted/current.
- `newer` / `older` — winner by modtime, either side; can mix winners from
  both sides. Analogous to `rclone copy --update` in both directions.
- `larger` / `smaller` — winner by size regardless of modtime. Useful without
  modtime support, or for files that grow but rarely shrink (logs).

Rules for all modes:

- If a remote lacks support for the chosen attribute (e.g. no modtime for
  `newer`), it is ignored and falls back to `path1`.
- If the attribute is missing or equal, bisync falls back to the other
  `--compare` methods in effect (e.g. equal modtimes, compare sizes). If the
  files then differ, preference goes to the current "source", which in
  practice slightly favours Path2 (the 2→1 copy runs before 1→2). If they do
  not differ, nothing is copied.
- Applies only to files existing on both sides with the same relative path.
  Files on only one side are always copied to the other during `--resync` —
  a main difference from normal runs.
- `--conflict-resolve`, `--conflict-loser`, and `--conflict-suffix` do not
  apply during `--resync`; nothing is renamed, one version overwrites the
  other as in `rclone copy`. Use `--backup-dir1`/`--backup-dir2` to keep the
  loser.
- `--resync-mode none` is not a resync mode: it means "no resync", and is
  ignored if `--resync` is also given.
- Winners are per file, not per directory (though `path1`/`path2` usually
  look similar).
- `--resync` implies `--resync-mode path1` unless another mode is explicit;
  any mode except `none` implies `--resync`. Giving both is unnecessary.

## Conflicts: resolve, loser, suffix

A conflict is a file new or changed on both sides since the prior run and not
currently identical on both sides. Identical content is never a conflict,
even if changed on both sides (e.g. synced by other means); since v1.64
bisync equality-checks before renaming, which also means renaming a directory
the same way on both sides needs no `--resync`.

### --conflict-resolve (default `none`)

- `none` — pick no winner; keep and rename both per `--conflict-loser` /
  `--conflict-suffix`. Defaults rename `file.txt` to `file.txt.conflict1`
  (Path1) and `file.txt.conflict2` (Path2), copy both to the opposite side,
  so both sides end with both versions.
- `newer` / `older` — winner by modtime, copied without renaming; the loser
  is renamed or deleted per `--conflict-loser`. E.g. Path1 newer gives both
  sides `file.txt` (Path1 winner) and `file.txt.conflict1` (Path2 loser).
- `larger` / `smaller` — winner by size regardless of modtime.
- `path1` / `path2` — that side wins unconditionally.

Fallbacks: if a remote lacks support for the method, or the attribute is
missing/equal (e.g. identical modtimes under `newer`, even if sizes differ),
resolution falls back to `none`. Conflict flags do not apply during
`--resync` (see `--resync-mode`).

### --conflict-loser (default `num`)

What happens to the loser, or to both files when there is no winner:

- `num` — append the next free number to the suffix, chronologically:
  `file.txt.conflict1`, then `conflict2`, etc.
- `pathname` — rename by origin side (the pre-v1.66 default). With
  `--conflict-suffix path`: `file.txt.path1` and `file.txt.path2`. Two
  distinct suffixes (`--conflict-suffix cloud,local`) omit the trailing
  digit. No auto-numbering beyond that, so an existing `file.txt.path2` is
  overwritten; a dynamic date in the suffix avoids this. Unresolved
  conflicts can conflict again (`file.txt.path1.path1`, etc.).
- `delete` — keep only the winner. If no winner can be determined, `delete`
  is ignored and `num` is used so neither version is lost. Most destructive
  option; use with care.

### --conflict-suffix (default `conflict`)

One string, or two comma-separated strings for Path1/Path2
(`--conflict-suffix dropboxconflict,laptopconflict`) to identify the source.
With `num` a number is always appended; with `pathname` only when one suffix
(or two identical suffixes) is given — `path`, `path,path`, and `path1,path2`
all produce the same result. Suffixes may be 1 character. Appended after
other extensions (`file.jpg.conflict1`) unless `--suffix-keep-extension`
(`file.conflict1.jpg`).

Dynamic date variables in curly braces use Go `time` layout constants:
`--conflict-suffix {DateOnly}-conflict` → `myfile.txt.2006-01-02-conflict1`.
Avoid characters illegal on the remote (colons on macOS, slashes anywhere);
`{MacFriendlyTime}` (or `{mac}`) gives `2006-01-02 0304PM`.

Separate from rclone's main `--suffix`, so both can be used together with
`--backup-dir`. Pre-v1.66 default was `..path1`/`..path2`; reproduce it with
`--conflict-loser pathname --conflict-suffix .path`.

## Checksum comparison flags

### --compare

Since v1.66 any combination of `size`, `modtime`, `checksum`
(`--compare size,checksum`, `--compare size,modtime,checksum`). Without it,
bisync inherits `sync` comparison (size+modtime by default, changed by
`--checksum`, `--size-only`, etc.). `--compare` overrides conflicting flags
(`--compare checksum --size-only` compares checksum only) — use one system
or the other, not both.

- No common hash type between remotes: checksums count only within each side
  (change since prior sync), not across. One side without checksums: counted
  only on the side that has them.
- Checksum/size without modtime cannot tell newer from older, only changed
  vs unchanged; both-sides-changed still gets the equality check before a
  conflict is declared.
- `--resync` when changing `--compare`: prior listings may lack the new
  attributes (e.g. no stored checksums).

### --ignore-listing-checksum

With `--checksum`/`--compare checksum`, bisync retrieves or computes
checksums for the listings and stores them; this flag disables that, which
can speed up backends where hashes are computed on the fly (e.g. `local`).
Since v1.66 it is automatic when checksum comparison is off. Distinct from
`--ignore-checksum`: listing-checksum controls diff scanning,
`--ignore-checksum` controls the copy/sync operations after diffs are found;
either or both may be wanted. Without the flag, hashes are computed for one
path even with no common hash on the other (e.g. `crypt`), still useful for
same-side change detection. For slow remotes only, prefer `--no-slow-hash`
or `--slow-hash-sync-only`. Combined with `--compare checksum`, checksums
are ignored for deltas but still used in the following sync operations.

### --no-slow-hash and --slow-hash-sync-only

On `local`, checksums are computed in real time and can slow a run greatly;
on `drive` they are nearly free. `--no-slow-hash` skips checksums where slow,
keeps them elsewhere (needs `--compare checksum`/`--checksum`).
`--slow-hash-sync-only` additionally considers slow hashes during sync calls
(but not for deltas, listings, or `--resync`) — good when few of many files
change per run. Trade-off: a content change with unchanged modtime and size
goes undetected. Only useful with a common hash type; otherwise it falls
back to `--no-slow-hash`. Both are inert without checksum comparison.

### --download-hash

Best-effort MD5 by downloading and hashing when no checksum is available.
Slow and data-heavy; impractical for large trees, good for small important
files (e.g. a source repo on `crypt`). Unlike `cryptcheck`, no original is
needed, so two crypt remotes with different passwords can be bisynced.
Efficient checksums are tried first; takes priority over `--no-slow-hash`.
Skipped automatically for files of size < 0 (Google Docs etc.), whose export
bytes vary run to run. See also the `hasher` backend, `cryptcheck`,
`rclone check --download`, `md5sum`.

## --check-sync

Default `true`: at the end of a run, verify both final listings hold the same
files. Catches untrapped copy/delete failures; a `--resync` corrects them.
Loading both listings adds run time; `--check-sync=false` can significantly
speed very large syncs. `--check-sync=only` runs just the check, no syncing.

It compares listing snapshots, not the actual remotes, and snapshots know
nothing of changes during/after the run — listings matching each other but
not the remotes after such changes is normal; the next run syncs the
difference. For the real current state use `rclone check` (or `cryptcheck`
if a path is `crypt`), expecting diffs from post-run changes; note `check`
ignores empty directories (use `rclone sync --dry-run` to probe those).

Example pattern — scheduled bisync, periodic independent check, then fix by
`rclone sync` from the trusted side or `--resync` if neither side is current
(deleted files may reappear):

```console
rclone bisync Path1 Path2 -MPc --check-access --max-delete 10 --filters-file /path/to/filters.txt -v --no-cleanup --ignore-listing-checksum --disable ListR --checkers=16 --drive-pacer-min-sleep=10ms --create-empty-src-dirs --resilient
rclone check -MvPc Path1 Path2 --filter-from /path/to/filters.txt
rclone sync Path1 Path2 --filter-from /path/to/filters.txt --create-empty-src-dirs -MPc -v
```

## --backup-dir1 and --backup-dir2

Since v1.66. `--backup-dir` must be a non-overlapping path on the same
remote, so bisync adds per-side flags: `--backup-dir1` on Path1's remote,
`--backup-dir2` on Path2's (they may differ from each other). Each must not
overlap its bisync path unless excluded by a filter. Plain `--backup-dir`
works when both paths share a remote (deletes from both sides mix in one
dir); either per-side flag overrides it.

```console
rclone bisync /Users/someuser/some/local/path/Bisync gdrive:Bisync --backup-dir1 /Users/someuser/some/local/path/BackupDir --backup-dir2 gdrive:BackupDir --suffix -2023-08-26 --suffix-keep-extension --check-access --max-delete 10 --filters-file /Users/someuser/some/local/path/bisync_filters.txt --no-cleanup --ignore-listing-checksum --checkers=16 --drive-pacer-min-sleep=10ms --create-empty-src-dirs --resilient -MvP --drive-skip-gdocs --fix-case
```

Deleting a file locally moves the Drive copy to `gdrive:BackupDir`, and vice
versa. A conflict rename is not a delete unless it would overwrite an
earlier conflict of the same name. See `--suffix`, `--suffix-keep-extension`.
