---
title: "Google drive"
description: "Rclone docs for Google drive"
versionIntroduced: "v0.91"
---

> **Official documentation:** [https://rclone.org/drive/](https://rclone.org/drive/)

# Google Drive

Paths are `drive:path`, as deep as required, e.g. `drive:directory/subdirectory`.

## Configuration

`rclone config` walks through setup, including getting a token from Google in your browser. Leave `client_id`/`client_secret` blank normally — but see "Making your own client_id" below, which is strongly recommended. Full interactive transcript: detail file `drive-setup-detail.md`.

For browser authentication rclone runs a webserver on `http://127.0.0.1:53682/` only from opening the browser until the verification code returns; a host firewall may need it unblocked temporarily, or use manual mode. See the [remote setup docs](/remote_setup/) for a machine without an internet-connected browser.

```console
rclone lsd remote:          # top-level directories
rclone ls remote:           # all files
rclone copy /home/source remote:backup
```

### Scopes

`--drive-scope` (config `scope`) sets the token scope; a comma-separated list is allowed, e.g. `drive.readonly,drive.file`. Definitions: [Google Drive auth scopes](https://developers.google.com/drive/v3/web/about-auth).

- `drive` (default): full access to all files except the Application Data Folder. Choose only when full read/write is required; use a narrower scope for listing or read-only work.
- `drive.readonly`: read-only metadata and contents; no upload, rename or delete.
- `drive.file`: only files/folders rclone creates — files added via the web interface or elsewhere are invisible. Useful for backups that must not see confidential Drive data. Created files are visible in the web interface; authorization is revoked when the user deauthorizes the app.
- `drive.appfolder`: rclone's own private area; it sees nothing else and its files are invisible in the web interface.
- `drive.metadata.readonly`: file names/metadata only; cannot download, upload, rename or delete.

### Root folder ID

Advanced option `root_folder_id` (`--drive-root-folder-id`); leave blank normally and rclone finds the correct root. It is a client-side starting folder, **not** an authorization boundary — limit permissions through OAuth scopes and sharing. The ID is the last segment of the folder's web URL, e.g. `https://drive.google.com/drive/folders/1Xyf...KHCh` → `1Xyf...KHCh`. It can also reach the web interface's "Computers" tab (Backup and Sync folders), but those seem read-only (Drive returns 500), there is no known API to discover Computers folder IDs, and the "Backups" tab is not accessible at all.

For a link-shared folder `https://drive.google.com/drive/folders/XXX?resourcekey=YYY&usp=sharing`, set `root_folder_id=XXX` and `resource_key=YYY` or you get 404s (only a subset of old files needs this; opening the folder once in the web interface as the authenticated user also removes the need).

### Service accounts

For unattended use not tied to an end user (e.g. build machines), give `service_account_file` (JSON path; leading `~` and env vars like `${RCLONE_CONFIG_DIR}` expand) or `service_account_credentials` (the JSON blob itself, or its env var) instead of the browser OAuth flow. `--drive-env-auth` instead takes IAM credentials from the environment/instance metadata, only when both service-account options are blank.

A Workspace admin can read/write a domain member's Drive with a service account plus domain-wide delegation and `--drive-impersonate foo@example.com`. Full 4-step procedure (create account/key, authorise delegation, configure, verify) is in `drive-setup-detail.md`. If a configured root folder is inaccessible under impersonation, share that folder with the service account's email and drop `--drive-impersonate`.

### Shared drives (team drives)

Answer `y` to `Configure this as a Shared Drive (Team Drive)?` in `rclone config`; rclone fetches the list to pick from, or type a Shared Drive ID (`team_drive`). `rclone backend drives remote:` lists them (see Backend commands).

### `--fast-list`

Supported: fewer transactions for more memory, combining up to 50 `'parent' in parents` filters into one request, with `--checkers` parallel requests; batch requests were up to 20x faster in tests. Measured with `rclone lsjson -vv -R --checkers=6`: 220 dirs/700 files 38s → 10s; 10,600 dirs/39,000 files 22:05 → 58s. Caveat under Limitations (stale listings on team drives).

## File behaviour

- **Times/hashes:** modification times accurate to 1 ms. MD5, SHA1 and SHA256 supported, but a small fraction of uploaded files — especially pre-2018 — lack SHA1/SHA256, and native Google Workspace documents have no MD5. `--drive-skip-checksum-gphotos` blanks checksums for Google Photos/videos in the "photos" space, whose checksums Google sometimes corrupts by modifying media.
- **Filenames:** only invalid UTF-8 bytes are replaced (they cannot go in JSON). Unlike other backends, `/` in names and `.`/`..` as names are valid.
- **Revisions:** uploading a change creates a new revision. Binary revisions not marked "Keep Forever" are purgeable, typically after 30 days or earlier with enough newer revisions; up to 200 kept-forever revisions count toward storage; the head revision is not normally auto-purged. `--drive-keep-revision-forever` keeps each new head forever. Do not treat revision history as an independently verified backup. See the [Drive revision policy](https://developers.google.com/workspace/drive/api/guides/manage-revisions).
- **Deleting:** deletes go to trash by default; `--drive-use-trash=false` deletes permanently. `rclone cleanup remote:` permanently empties the trash (no path arguments; Drive may take minutes to days, with no output even at `-vv`).
- **Quota:** `rclone about remote:` (no path arguments) shows the limit, Drive usage, trash size and other Google services (e.g. Gmail). `--drive-size-as-quota` shows quota usage (current + kept-forever versions) instead of actual size — use as a flag for listing only, not in config or for sync (sync would also need `--ignore-size`).
- **Uploads:** chunked above `--drive-upload-cutoff` (default 8Mi); `--drive-chunk-size` default 8Mi, must be a power of 2 ≥ 256k, buffered in memory per transfer. `--drive-v2-download-min-size` (default off) uses the v2 API to download larger objects. `--drive-acknowledge-abuse` downloads files flagged `cannotDownloadAbusiveFile` (malware/spam) anyway; with a service account it needs Manager, not Content Manager, permission or Google ignores it.
- **Dates:** `--drive-use-created-date` / `--drive-use-shared-date` substitute created/shared date for modified date (created wins if both). Both can cause wholesale re-upload/re-download; pair with `--checksum`. Created-date exists to retain Google Photos capture dates (needs the "Create a Google Photos folder" Drive setting).

### Shortcuts

Drive shortcuts link to the underlying file data, so they survive renames/moves of the target. By default rclone dereferences them; full file/folder behaviour is in `drive-gdocs-shortcuts-backend-detail.md`. The points that bite:

- File shortcut: lists/downloads as the destination; updating it replaces the shortcut with a new file; server-side move renames the shortcut; server-side copy copies the shortcut unless `--drive-copy-shortcut-content`; delete deletes the shortcut; setting mtime sets the target's.
- Folder shortcut: lists/downloads/uploads through to the linked folder; move renames the shortcut; server-side copy copies the linked contents; `rmdir`/`purge` delete only the shortcut, but **`delete` and `mount` delete the linked folder's contents**.
- `--drive-skip-shortcuts` ignores shortcuts entirely (mandatory if a shortcut loops to a parent folder); `--drive-skip-dangling-shortcuts` hides dangling ones. Create shortcuts with `rclone backend shortcut`.

### Google Docs import/export

Downloading a Google Doc exports it in the first `--drive-export-formats` entry it can convert to (default `docx,xlsx,pptx,svg`; if none match, the default list is used), with the extension appended (`My Spreadsheet` → `My Spreadsheet.xlsx`). Use `pdf` for archive copies, `ods,odt,odp` for LibreOffice. Link files (`desktop`, `link.html`, `url`, `webloc`) match all Google Docs and open the web editor. `--drive-skip-gdocs` makes Docs invisible; `--drive-show-all-gdocs` also lists non-exportable ones (e.g. Forms, for server-side copy; no extensions added) — never use it for downloads, which will fail.

Uploading converts nothing by default (conversion is lossy). `--drive-import-formats` converts listed extensions, but only when exporting back would give the same extension; `--drive-allow-import-name-change` lifts that at the risk of same-stem overwrites and sync confusion/re-uploads. Conversion table, export MIME table and link formats: `drive-gdocs-shortcuts-backend-detail.md`.

## Options

Exact config keys, env vars (`RCLONE_DRIVE_*`), types and defaults for every option: `drive-options-detail.md`.

Standard: `--drive-client-id` / `--drive-client-secret` (own ID recommended, below), `--drive-scope`, `--drive-service-account-file`, `--drive-alternate-export` (deprecated, no longer needed).

Advanced, grouped:

- Auth: `--drive-token` (OAuth JSON blob), `--drive-auth-url`, `--drive-token-url` (blank = provider defaults), `--drive-client-credentials` (RFC 6749 flow, not supported by all backends), `--drive-service-account-credentials`, `--drive-env-auth`, `--drive-impersonate`, `--drive-description`.
- Scope of listing: `--drive-root-folder-id`, `--drive-team-drive`, `--drive-resource-key`, `--drive-auth-owner-only`, `--drive-shared-with-me` ("Shared with me" folder, works for list/copy/all commands), `--drive-trashed-only` (original structure), `--drive-starred-only`, `--drive-list-chunk` (100–1000, default 1000, 0 disables).
- Transfers: `--drive-use-trash` (default true), `--drive-copy-shortcut-content`, `--drive-skip-gdocs`, `--drive-show-all-gdocs`, `--drive-skip-checksum-gphotos`, `--drive-export-formats`, `--drive-import-formats`, `--drive-allow-import-name-change`, `--drive-formats` (deprecated, see export formats), `--drive-use-created-date`, `--drive-use-shared-date`, `--drive-upload-cutoff`, `--drive-chunk-size`, `--drive-acknowledge-abuse`, `--drive-keep-revision-forever`, `--drive-size-as-quota`, `--drive-v2-download-min-size`, `--drive-skip-shortcuts`, `--drive-skip-dangling-shortcuts`.
- Pacing/limits: `--drive-pacer-min-sleep` (default 100ms), `--drive-pacer-burst` (default 100), `--drive-disable-http2` (default true; unsolved Drive HTTP/2 issue, rclone#3631), `--drive-stop-on-upload-limit` / `--drive-stop-on-download-limit` make the undocumented daily limits (750 GiB up, 10 TiB down at time of writing, detected from error strings) fatal instead of retrying, `--drive-fast-list-bug-fix` (default true; works around empty `--fast-list` results, rclone#3114/#4289 — disabling only helps with many empty directories), `--drive-server-side-across-configs` (deprecated; use `--server-side-across-configs`).
- Metadata: user metadata lives in the object's properties field, on files and directories. `--drive-metadata-owner` (default `read`; cannot set owner on Shared Drives, setting emails the new owner, no transfer outside the organisation), `--drive-metadata-permissions` (default `off`; inherited Shared Drive and My Drive owner permissions dropped as duplicates), `--drive-metadata-labels` (default `off`; extra API call per listing, labels/fields must pre-exist, rclone will not create them), `--drive-metadata-enforce-expansive-access` (testing flag; default from Feb 2026), `--drive-encoding` (default `InvalidUtf8`). System fields: `btime`, `content-type`, `copy-requires-writer-permission`, `description`, `folder-color-rgb`, `labels`, `mtime`, `owner`, `permissions`, `starred`, `viewed-by-me` (read-only), `writers-can-share` (ignored on Shared Drives). Full table in `drive-options-detail.md`.

## Backend commands

Run as `rclone backend COMMAND remote:` (also via rc `backend/command`). Full syntax/examples: `drive-gdocs-shortcuts-backend-detail.md`.

- `get` / `set`: read/update `chunk_size` and `service_account_file` (`-o key[=value]`).
- `shortcut remote: source destination` (optional `-o target=drive2:`): create a shortcut; paths relative to the remote.
- `drives`: JSON list of Shared Drives; `-o config` emits alias remotes per drive plus a combined `AllDrives` remote (illegal chars → `_`, duplicates suffixed).
- `untrash remote: [dir]`: recursively untrash; `--interactive`/`--dry-run` to preview; returns counts.
- `copyid` / `moveid remote: ID path [ID path...]`: copy/move by file ID; path ending `/` keeps the name, otherwise last component renames; server-side attempted between Drive backends.
- `exportformats` / `importformats`: dump formats for debugging.
- `query remote: "<Drive query>"`: list by [Drive query language](https://developers.google.com/drive/api/guides/ref-search-terms); escape literal `'` and `\` with `\`. Returns a JSON array.
- `rescue remote: [dir | -o delete]`: list orphaned files (in no folder), rescue them into a directory, or trash them.

## Limitations

- **Rate limiting:** about 2 files/second for many small files, though individual files can move at 100s of MiB/s. Server-side copies have a separate limit: on "User rate limit exceeded" wait at least 24 hours, or disable server-side copy (`--disable copy`) to download/re-upload instead.
- **Google Docs sizes:** shown as -1 in `ls`/`ncdu`, 0 via VFS (`mount`, `serve`), counted empty in `size`/`ncdu` totals, because size is unknown without downloading. `sync`/`copy` transfer them correctly. Downloading via `mount` may yield a 0-sized file; retrying may then work, depending on app/OS.
- **Duplicates:** Drive permits duplicate filenames and occasionally duplicates an upload itself. Duplicates break sync assumptions — fix with `rclone dedupe`.
- **Re-copying files it shouldn't:** usually duplicates (check logs, run `dedupe`), or Drive listing delay/caching with team drives + `--fast-list` (recent uploads missing from listings). Waiting ~1 hour and/or dropping `--fast-list` both help.

## Making your own client_id

The default rclone client ID is shared by all rclone users and heavily used (low performance); Google caps queries/second per client ID. Using your own is strongly recommended — one per service if you run several. The default Google quota is 10 transactions/second; staying under it avoids rclone rate-limiting itself slower.

In brief: in the [Google API Console](https://console.developers.google.com/) create/select a project (any Google account), enable the Google Drive API, configure the OAuth consent screen (External, or Internal for Workspace-only), add **only** the Drive scope this workload needs (`.../auth/drive.readonly` for read-only, `.../auth/drive` for full access — extra Docs/metadata scopes are not a prerequisite), add yourself as a test user, create a "Desktop app" OAuth client, publish the app if External, and give rclone the client ID/secret. Full 10 steps and the consent-screen error workaround are in `drive-setup-detail.md`.

Follow Google's current OAuth consent, publishing and verification rules for your audience. Proceed through an unverified-app screen only for a client ID and scopes you control and have checked; never dismiss such warnings for unknown applications. Testing-mode refresh tokens can expire after seven days for these scopes — pick the supported application status for your organisation rather than bypassing policy.

## Detail Files

- `~/workspace/custom-skills/rclone-cli/drive-setup-detail.md` — full interactive `rclone config` and Shared Drive transcripts, the Workspace service-account/domain-wide-delegation procedure, and the complete own-client-ID steps with workaround. Open when setting up a remote, impersonation, or an OAuth client.
- `~/workspace/custom-skills/rclone-cli/drive-options-detail.md` — every standard/advanced `--drive-*` option with config key, env var, type, default and caveats, plus the full system-metadata table. Open for exact option properties.
- `~/workspace/custom-skills/rclone-cli/drive-gdocs-shortcuts-backend-detail.md` — full shortcut file/folder behaviour, Google Docs import/export conversion, MIME and link-format tables, and complete `rclone backend` command reference. Open for those specifics.
