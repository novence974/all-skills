# Bisync troubleshooting, logs, and usage examples

Detail for `bisync.md`: example logs, Google Docs behaviour, cron, and the
encrypted-folder-sharing setup. Official docs: https://rclone.org/bisync/

## Reading logs

Excerpt of a typical run (timestamps and some lines removed, so change
counts exceed the lines shown): each side is diffed against its prior
listing, changes are queued, both-changed `file5.txt` conflicts and is
renamed on both sides (pre-v1.66 `..path1`/`..path2` naming shown), copies
and deletes run, listings update and validate.

```console
rclone bisync /testdir/path1/ /testdir/path2/ --verbose
INFO  : Synching Path1 "/testdir/path1/" with Path2 "/testdir/path2/"
INFO  : Path1 checking for diffs
INFO  : - Path1    File is new                         - file11.txt
INFO  : - Path1    File is newer                       - file2.txt
INFO  : - Path1    File was deleted                    - file4.txt
INFO  : Path1:    7 changes:    1 new,    3 newer,    0 older,    3 deleted
INFO  : Path2 checking for diffs
INFO  : - Path2    File is new                         - file10.txt
INFO  : - Path2    File is newer                       - file1.txt
INFO  : - Path2    File was deleted                    - file3.txt
INFO  : Path2:    7 changes:    1 new,    3 newer,    0 older,    3 deleted
INFO  : Applying changes
INFO  : - Path1    Queue copy to Path2                 - /testdir/path2/file11.txt
INFO  : - Path2    Queue delete                        - /testdir/path2/file4.txt
NOTICE: - WARNING  New or changed in both paths        - file5.txt
NOTICE: - Path1    Renaming Path1 copy                 - /testdir/path1/file5.txt..path1
INFO  : - Path2    Do queued copies to                 - Path1
INFO  : - Path1    Do queued copies to                 - Path2
INFO  : -          Do queued deletes on                - Path1
INFO  : -          Do queued deletes on                - Path2
INFO  : Updating listings
INFO  : Validating listings for Path1 "/testdir/path1/" vs Path2 "/testdir/path2/"
INFO  : Bisync successful
```

Normal runs end `Bisync successful`, including a no-delta run
(`No changes found` between the diff checks and `Updating listings`).

### Dry-run oddity

`--dry-run` may threaten deletes that would not really happen: a file new on
Path2 would normally copy to Path1, but dry-run skips the copy, so it then
appears deletable on Path2 (`... Not deleting as --dry-run`). Scrutinise
proposed deletes; disregard those for files that would have been copied.

### Retries vs critical failure

Rclone retries internally; with `--verbose` you may see `ERROR`/`WARNING
listing try 1 failed` lines mid-run. If the run ends `Bisync successful`
(not `Bisync critical error`/`Bisync aborted`), it recovered — ignore them.

A critical failure ends like this and requires `--resync` to recover:

```text
ERROR : Attempt 3/3 failed with 3 errors and: not deleting files as there were IO errors
ERROR : Failed to sync: not deleting files as there were IO errors
NOTICE: WARNING  rclone sync try 3 failed.           - /path/to/local/tree/
ERROR : Bisync aborted. Must run --resync to recover.
```

### Google Drive "infected/abusive" downloads

Drive blocks downloading some types (`.exe`, `.apk`, …) by default. Run
`--verbose` to see which files complain; for `This file has been identified
as malware or spam and cannot be downloaded`, consider
`--drive-acknowledge-abuse`.

## Google Docs and unknown-size files

Since v1.66, Google Docs/Sheets/Slides sync with the same options and limits
as `rclone sync`. Drive→non-drive uses `--drive-export-formats` (default
`docx,xlsx,pptx,svg`); non-drive→drive uses `--drive-import-formats`
(default none). So a Sheet syncs out as `.xlsx`; an `.xlsx` matching an
existing Sheet syncs back into it, a non-matching one copies as a plain
`.xlsx`. Setting `--drive-import-formats` converts matching formats to
Google Docs when none exists — lossy, usually unwanted.

`--drive-export-formats url` syncs Docs as URL shortcut placeholders
("Drive for Desktop" style): read-only on the non-drive side (editing one
errors on sync back), deletable (deletes the Doc), and a new non-matching
`.url` file just copies literally. Make changes on the Drive side. Likewise
move/rename Docs only on the Drive side; elsewhere bisync sees delete+create
and deletes the Doc, creating a new file (a Doc only if import formats say
so).

Docs have size `-1` and no checksum, so `--checksum`/`--size-only` cannot
sync them reliably (deltas queue them, the sync layer then skips them as
identical). Use default modtime+size, or `--drive-skip-gdocs` to ignore
them entirely.

## Cron

Rclone does not monitor the filesystem; run bisync periodically (Task
Scheduler on Windows, cron on Linux) and redirect output to a log file.

Every 5 minutes, local to OwnCloud:

```text
*/5  *    *    *    *   /path/to/rclone bisync /local/files MyCloud: --check-access --filters-file /path/to/bysync-filters.txt --log-file /path/to//bisync.log
```

Hourly to Dropbox, appending stdout and stderr:

```text
0 * * * * /path/to/rclone bisync /path/to/local/dropbox Dropbox: --check-access --filters-file /home/user/filters.txt >> /path/to/logs/dropbox-run.log 2>&1
```

Crontab field order: minute, hour, day of month, month, day of week,
command. See https://www.man7.org/linux/man-pages/man1/crontab.1p.html

## Sharing an encrypted folder tree between hosts

Sync routine files with a cloud service, and sensitive files through a
`crypt` remote pointing at a subdirectory of the synced tree, so only
ciphertext reaches the cloud. Linux server shape:

- `/path/to/DBoxroot` — local sync tree root, bisynced to `Dropbox:` by cron.
- `/path/to/DBoxroot/crypt` — encrypted subdirectory, exposed as crypt
  remote `Dropcrypt:`.
- `/path/to/my/unencrypted/files` — plaintext, outside the Dropbox tree.
- Manually (or scripted before/after the Dropbox sync):
  `rclone bisync /path/to/my/unencrypted/files Dropcrypt:`.

Windows notebook shape: the Dropbox client keeps `C:\Users\MyLogin\Dropbox`
synced (bisync could do this instead); plaintext lives in
`C:\Users\MyLogin\Documents\DropLocal`; run
`rclone bisync C:\Users\MyLogin\Documents\DropLocal Dropcrypt:` manually.

```ini
[Dropbox]
type = dropbox
...

[Dropcrypt]
type = crypt
# Linux example. On Windows use the Windows path instead, not a second remote key.
remote = /path/to/DBoxroot/crypt
# Windows alternative: C:\Users\MyLogin\Dropbox\crypt
filename_encryption = standard
directory_name_encryption = true
password = ...
...
```
