# Bisync filtering examples

Detail for `bisync.md`. Filter syntax itself is in `filtering.md` /
https://rclone.org/filtering/. Bisync takes only one `--filters-file` per
run (an extension of `--filter-from`); `--include*`, `--exclude*`, and
`--filter` are also supported. Changing the filters file forces a
`--resync` (MD5 sidecar check) — see `bisync.md`.

## Writing a filters file

Exclude directory trees that are unneeded, huge, thrashed by running
processes, or permission-restricted: build intermediates, app temp/data
(e.g. Windows `AppData`), large low-value trees. Excluding them first also
makes runs much faster. Then choose one style:

**Include-style** — sync only selected trees, exclude everything else:

1. Exclude big/unneeded trees first, e.g. `- /AppData/` (`**` unnecessary;
   excluding a directory excludes everything beneath it).
2. Include trees with `+ /Documents/PersonalFiles/**` (`**` = full depth).
   Root files are not included unless you add `+ /*`.
3. Put `RCLONE_TEST` files inside included trees; `--check-access` only
   looks there (test files hidden by filters are not in the listings and
   are not checked).
4. End with `- **` to exclude everything not explicitly included.

**Exclude-style** — sync everything except selected trees/files:

1. Add exclusions like `- /Desktop/tempfiles/`, `- /testdir/`, or specific
   filenames (Dropbox example below).
2. Do **not** add `- **`; without it, everything not excluded is included.
3. `RCLONE_TEST` files may sit anywhere, including the root.

Syntax rules beyond the general filtering docs:

- Leading spaces/tabs are stripped; `#` as first non-whitespace = comment;
  blank lines ignored.
- First non-whitespace character must be `+` or `-`, with exactly one space
  before the path term.
- Only forward slashes in path terms, even on Windows.
- Trailing whitespace is literal and probably an error.

## Example: include-style for a Windows user directory

Sync root `C:\Users\MyLogin` to a network drive. `AppData` (>11 GB, partly
inaccessible, causing critical aborts) and dynamic locked `NTUSER*` files
are excluded; only chosen trees plus root files sync.

```text
- /AppData/
- NTUSER*
- ntuser*
+ /Documents/Family/**
+ /Documents/Sketchup/**
+ /Documents/Microcapture_Photo/**
+ /Documents/Microcapture_Video/**
+ /Desktop/**
+ /Pictures/**
+ /*
- **
```

Windows "library" links (e.g. `My Documents\My Music` → `Music`) cause
permission errors if followed. `--links` translates symlinks to/from
`.rclonelink` objects and does not follow targets; `--copy-links` follows
supported symlinks and can pull in data outside the intended tree, so review
scope and junction support before using it. Without either flag, expect
`Can't follow symlink…` noise, quashable with `--quiet`.

## Example: exclude-style for Dropbox

Dropbox refuses some temporary/config files; exclude them wherever they
occur, and add similar exclusions for core dumps, build files, etc. The
`- /testdir/` line blocks bisync's own test tree (which can unbalance
`RCLONE_TEST` and fail `--check-access`); only needed for bisync
development testing.

```text
# Filter file for use with bisync
# See https://rclone.org/filtering/ for filtering rules
# NOTICE: If you make changes to this file you MUST do a --resync run.
#         Run with --dry-run to see what changes will be made.

# Dropbox won't sync some files so filter them away here.
# See https://help.dropbox.com/installs-integrations/sync-uploads/files-not-syncing
- .dropbox.attr
- ~*.tmp
- ~$*
- .~*
- desktop.ini
- .dropbox

# Used for bisync testing, so excluded from normal runs
- /testdir/

# Other example filters
#- /TiBU/
#- /Photos/
```
