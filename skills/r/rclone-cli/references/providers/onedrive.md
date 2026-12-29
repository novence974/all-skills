---
title: "Microsoft OneDrive"
description: "Rclone docs for Microsoft OneDrive"
versionIntroduced: "v1.24"
---

> **Official documentation:** [https://rclone.org/onedrive/](https://rclone.org/onedrive/)
# Microsoft OneDrive

Paths are specified as `remote:path`, as deep as required, e.g. `remote:directory/subdirectory`.

## Configuration

Setup gets a token from Microsoft in your browser; `rclone config` walks you through it: new remote, storage `onedrive`, leave `client_id`/`client_secret` blank normally, then choose browser authentication (Y if this machine has a browser, N for a headless/remote machine — see the [remote setup docs](/remote_setup/)). After authorising, pick the drive kind — `1` OneDrive Personal or Business, `2` SharePoint site, `3` type in driveID, `4` type in SiteID, `5` search a SharePoint site — then select from the drives found and confirm. The saved config holds `type: onedrive`, the OAuth `token` JSON, `drive_id` and `drive_type` (e.g. `business`). Full interactive transcript: `onedrive-setup-detail.md`.

rclone runs a webserver on `http://127.0.0.1:53682/` only from opening your browser until the verification code returns, to collect the token. You may need to allow that loopback callback temporarily in your host firewall; do not expose the callback listener to other machines.

```console
rclone lsd remote:                  # directories in top level
rclone ls remote:                   # all files
rclone copy /home/source remote:backup
```

If rclone is unused for 90 days the refresh token expires; fix authorisation failures with `rclone config reconnect remote:`.

### Getting your own Client ID and Key

The default Client ID/Key are shared by all rclone users; create your own if it works badly, e.g. throttling. Full Azure steps (Personal and Business) are in `onedrive-setup-detail.md`. In brief for Personal: Azure portal → App registrations → Add; account type "Accounts in any organizational directory (multitenant) and personal Microsoft accounts"; `Web` redirect URI `http://localhost:53682/` (type it, don't paste); note the Application (client) ID; Certificates & secrets → new secret, 24 months, copy the *Value* (unrecoverable later); API permissions → Microsoft Graph → delegated: `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read`, `Sites.Read.All` (match custom `access_scopes` if set). Creating an Azure account is free but needs phone, address and a credit card for identity verification. Then supply ID/secret in `rclone config`.

`Sites.Read.All` is required to search SharePoint sites during config; without it, exclude it from `access_scopes` or set `disable_site_permission = true`.

For Business the Personal steps may fail on organisation security (commonly "publisher not verified"): verify the publisher, or create the app with your business account as single-tenant ("Accounts in this organizational directory only"), find the tenant ID, and set `auth_url`/`token_url` to `https://login.microsoftonline.com/YOUR_TENANT_ID/oauth2/v2.0/authorize` and `.../token` (special regions may need a different host; hints linked in the detail file).

### OAuth Client Credential flow (app-only)

Uses permissions of the Azure AD Enterprise application itself, not a user account. Create the app registration and Client ID/Secret as above, grant the necessary *Application* permissions with administrator consent (prefer least privilege), enter ID/secret, and in Advanced Config set `client_credentials = true` and `tenant` to the tenant ID. The "onedrive" drive choice does not work with this flow — use "sharepoint", or "driveid" with the drive ID typed in. To back up a user's data grant Graph application permissions such as `Files.Read.All`, `Sites.Read.All` and/or `Sites.Selected`; broad `.All` can reach across the tenant, while `Sites.Selected` also needs an explicit grant on each intended site (consent alone grants no site access). Supply the specific `drive_id` (e.g. via Graph `/users/{userUPN}/drive`) or SharePoint site ID; rclone then works with the app-only token, no user credentials needed. **Anyone with the Client ID and Secret can access the files — safeguard them.**

### Impersonate other users as Admin (delegated)

Authenticate as the authorised admin and configure one remote per target drive; not needed for the app-only flow above. In Microsoft 365 Admin Center, open each user → OneDrive → "Get access to files" (creates `https://{tenant}-my.sharepoint.com/personal/{user_name_domain_tld}/` and grants your admin access). Then in PowerShell (`Install-Module Microsoft.Graph`, `Connect-MgGraph -Scopes "Files.ReadWrite.All"`) run `Get-MgUserDefaultDrive -UserId '{emailaddress}'` per user for the Drive ID, and add an onedrive remote using "Type in driveID". Exact commands: `onedrive-setup-detail.md`.

## Modification times, hashes, listing

Modification times are settable to 1-second accuracy and drive sync detection. All OneDrive types (Personal, Business, SharePoint) support [QuickXorHash](https://docs.microsoft.com/en-us/onedrive/developer/code-snippets/quickxorhash) and `--checksum`. Before rclone 1.62 Personal defaulted to `SHA1`; from 1.62 the default everywhere is QuickXorHash, and from July 2023 SHA1 is phased out on Personal — `--onedrive-hash-type`/`hash_type` can still select `sha1` during transition (also `auto` default, `quickxor`, `sha256`, `crc32`, `none`; a hash missing on the object reads as empty/missing).

`--fast-list` is supported but must be enabled with `--onedrive-delta` (or `delta = true`), as it can degrade performance: delta listing returns all files in the drive very efficiently (Microsoft's recommended full read; great for `rclone mount` + `rc vfs/refresh recursive=true`, `lsf -R`, `size`), but the recursive `ListR` API only lists from the drive root, discarding everything outside your directory — increasingly wasteful further from root. Rule of thumb: win if nearly all data is under the remote root, loss if mostly not; hence not default. Some commands (e.g. `rclone lsf -R`) use `ListR` by default once enabled; turn off with `--disable ListR`.

## Naming and restricted characters

OneDrive is case-insensitive: `Hello.doc` and `hello.doc` cannot coexist. Beyond the [default restricted set](/overview/#restricted-characters), these are replaced by fullwidth equivalents: `"`→＂, `*`→＊, `:`→：, `<`→＜, `>`→＞, `?`→？, `\`→＼, `|`→｜. Only as last character: space→␠, `.`→．. Only as first: space→␠, `~`→～. Invalid UTF-8 bytes are also replaced (unusable in JSON). Default `--onedrive-encoding`: `Slash,LtGt,DoubleQuote,Colon,Question,Asterisk,Pipe,BackSlash,Del,Ctl,LeftSpace,LeftTilde,RightSpace,RightPeriod,InvalidUtf8,Dot`.

## Deleting, versions, cleanup

Deleted files go to the recycle bin by default. `--onedrive-hard-delete` permanently deletes on OneDrive for Business/SharePoint only (not supported on Personal); manage the recycle bin through Microsoft's tools.

Every change creates a new version counting against quota — including rclone setting mtime after a copy, so a copied file can use twice the space. `rclone cleanup remote:path` deletes all but the current version under a path (traverses everything, queries each file's versions, parallel `--checkers`, supports `--interactive`/`--dry-run`; can be slow). Or set `no_versions = true` to strip versions after version-creating operations (extra transactions, enable only if needed). **Personal** creates versions (not for mtime) but its remove-versions API returns "API not found" — do not use `cleanup`/`no_versions` there. Version history is recovery copies and may be under organisation retention: do not disable tenant-wide version requirements as a routine workaround; ask the SharePoint admin to review library limits/retention, and assess the loss before `no_versions`/`cleanup`.

## Options

Exact config keys, env vars (`RCLONE_ONEDRIVE_*`), types and defaults for every option: `onedrive-options-detail.md`.

Standard: `--onedrive-client-id` / `--onedrive-client-secret` (blank normally; own ID above), `--onedrive-region` (default `global`; `us` US Government, `de` Germany deprecated — try global first, `cn` Azure/Office 365 via Vnet in China), `--onedrive-tenant` (directory ID; set for client-credential flow).

Advanced, grouped:

- Auth: `--onedrive-token` (OAuth JSON blob), `--onedrive-auth-url`, `--onedrive-token-url` (blank = provider defaults), `--onedrive-client-credentials` (RFC 6749 flow, not all backends), `--onedrive-access-scopes` (space-separated; default `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`; read-only and no-SharePoint-browsing variants in detail file), `--onedrive-disable-site-permission` (default false; true stops requesting `Sites.Read.All`, losing SharePoint site search in config — for orgs that didn't assign it and block user consent), `--onedrive-description`.
- Drive selection: `--onedrive-drive-id`, `--onedrive-drive-type` (`personal`|`business`|`documentLibrary`), `--onedrive-root-folder-id` (only when you know a folder ID unreachable by path traversal).
- Transfers: `--onedrive-upload-cutoff` (default off; larger files chunk by `chunk_size` — off because single-part upload + mtime set doubles Business storage via versions, rclone#1716), `--onedrive-chunk-size` (default `10Mi`; multiple of 320k/327,680 bytes, max 250M/262,144,000 else "request message is too big"; chunks buffered in memory), `--onedrive-list-chunk` (default 1000), `--onedrive-delta` (above), `--onedrive-no-versions`, `--onedrive-hard-delete` (both above), `--onedrive-expose-onenote-files` (default false; OneNote files hidden because Open/Update fail on them — expose to list/delete them), `--onedrive-av-override` (download files the server flags as virus-infected, only if 100% sure), `--onedrive-server-side-across-configs` (deprecated, use `--server-side-across-configs`; works Personal↔Personal if files already shared, and Business↔SharePoint / SharePoint↔SharePoint within one tenant; otherwise falls back to normal copy), `--onedrive-encoding` (above), `--onedrive-hash-type` (above).
- Links (`rclone link`): `--onedrive-link-scope` (default `anonymous` — anyone with link, possibly outside org, admin may disable; `organization` — signed-in tenant only, Business/SharePoint), `--onedrive-link-type` (default `view`; `edit`, `embed`), `--onedrive-link-password` (at time of writing, Personal paid accounts only).
- Metadata: `--onedrive-metadata-permissions` (default `off`; `read`, `write`, `read,write`, `failok` — see below).

## Metadata

System Metadata only (no User Metadata as of writing), on files and directories; much is read-only, Personal/Business differ. Only writeable system properties are written; read-only/unrecognised keys are ignored. Fields: `btime`, `mtime` (S accuracy, mS on Personal; writeable), `content-type`, `created-by-display-name`, `created-by-id`, `description` (max 1024 chars, no longer supported by Microsoft; writeable), `id`, `last-modified-by-display-name`, `last-modified-by-id`, `malware-detected`, `package-type` (e.g. `oneNote`), `permissions`, `shared-by-id`, `shared-owner-id`, `shared-scope` (`anonymous`/`organization`/`users`), `shared-time`, `utime` — all read-only except `btime`, `mtime`, `description`, `permissions`. Setting folder `mtime`/`btime` costs one extra API call on Business only. Inspect with `rclone lsjson remote:path --stat -M --onedrive-metadata-permissions read`. Full table with types/examples: `onedrive-metadata-detail.md`.

Permissions need `--onedrive-metadata-permissions`: `read`/`write`/`read,write`/`off` (default), plus `failok` to log write failures instead of failing the transfer. `write` adds, updates role, and removes, but update/remove need the Permission ID, so prefer `read,write`. Format is JSON in the [OneDrive API permission schema](https://learn.microsoft.com/en-us/onedrive/developer/rest-api/resources/permission?view=odsp-graph-online) (differs slightly Personal vs Business; examples in detail file), passed as the `permissions` metadata key — [`--metadata-mapper`](https://rclone.org/docs/#metadata-mapper) helps. Adding: email in `User.ID`/`DisplayName` of `grantedTo`/`grantedToIdentities`, or ObjectID in `User.ID`; at least one valid recipient required; public link via `Link.Scope = "anonymous"`; fails if a conflicting permission exists. Updating: Permission ID + new `roles` (only changeable property). Removing: send only permissions to keep (empty removes all; `owner` role ignored, cannot be removed). Reading/writing permissions costs extra API calls — omit the flag if unused.

## Limitations

- **File size:** max 250 GiB, Personal and Business ([updated 13 Jan 2021](https://support.microsoft.com/en-us/office/invalid-file-names-and-file-types-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa?ui=en-us&rs=en-us&ad=us#individualfilesize)).
- **Path length:** whole path including filename under 400 characters (OneDrive, Business, SharePoint Online) — watch encrypted names, typically longer.
- **Files per folder:** OK at 50,000; at 100,000 listing errors like `couldn't list files: UnknownError:` (rclone#2707).
- Official limits: [invalid file names and types in OneDrive/SharePoint](https://support.office.com/en-us/article/invalid-file-names-and-file-types-in-onedrive-onedrive-for-business-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa).

## Troubleshooting

Full entries with exact error text: `onedrive-troubleshooting-detail.md`.

- **SharePoint throttling/blocked:** set `--user-agent "ISV|rclone.org|rclone/v1.55.1"` (Microsoft throttling-avoidance doc linked in detail file).
- **SharePoint size/hash mismatch:** SharePoint (not OneDrive/Business) silently modifies uploaded files, mainly Office docs, failing size/hash checks. For confirmed affected files only, `--ignore-checksum --ignore-size` (reduces integrity verification — preserve originals, check results independently); or open each file in the OneDrive web UI to convert it in place so the discrepancy stops.
- **SharePoint replace/delete "item not found":** known issue, mainly Office/web files; workaround `--backup-dir mysharepoint:rclone-backup-dir` so replaced/deleted files move there instead.
- **`access_denied` AADSTS65005:** org in unmanaged state, admin must claim ownership by DNS validation; little to do but email admins — or use the [WebDAV backend for SharePoint](https://rclone.org/webdav/#sharepoint).
- **`invalid_grant` AADSTS50076:** after enabling MFA, refresh the token: `rclone config` → edit remote → answer `y` to `Already have a token - refresh?`.
- **`rclone link` "Invalid request" (SharePoint/Business):** admin may not allow public links; admin sharing settings docs in detail file.
- **"Shared with me" inaccessible:** unsupported (rclone#4062); workaround — on onedrive.live.com, right-click the Shared item → `Add shortcut to My files`; the shortcut then behaves like a normal folder/file in rclone.
- **iOS Live Photos (.heic):** stored size includes the movie clip, downloads are still-only and smaller, causing repeated recopies, `check` size errors and `mount` EOF/range errors. `--ignore-size` works around recopy/check but syncs only the still and relies on mtimes being correct everywhere.

## Detail Files

- `~/workspace/custom-skills/rclone-cli/onedrive-setup-detail.md` — full interactive `rclone config` transcript, complete own-client-ID steps for Personal and Business, client-credentials flow, and delegated admin impersonation commands. Open when setting up a remote or Azure app.
- `~/workspace/custom-skills/rclone-cli/onedrive-options-detail.md` — every standard/advanced `--onedrive-*` option with config key, env var, type, default and caveats. Open for exact option properties.
- `~/workspace/custom-skills/rclone-cli/onedrive-metadata-detail.md` — full system-metadata table and permissions reference with Personal and Business JSON examples. Open for metadata or permissions work.
- `~/workspace/custom-skills/rclone-cli/onedrive-troubleshooting-detail.md` — full troubleshooting entries with exact error text, screenshot links and workarounds. Open when hitting a listed error.
