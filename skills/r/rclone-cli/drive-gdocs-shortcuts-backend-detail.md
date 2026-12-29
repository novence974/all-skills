# Google Drive — shortcuts, Google Docs formats and backend commands detail

Detail for `references/providers/drive.md`. Open for the full shortcut file/folder behaviour table, Google Docs import/export conversion and MIME/link-format tables, or full `rclone backend` command syntax and examples for Drive.

## Shortcuts

Google introduced [drive shortcuts](https://support.google.com/drive/answer/9700156)
([API](https://developers.google.com/drive/api/v3/shortcuts)) in March 2020,
[replacing the ability for files or folders to be in multiple folders at once](https://cloud.google.com/blog/products/g-suite/simplifying-google-drives-folder-structure-and-sharing-models).

Shortcuts are files that link to other files on Google Drive somewhat
like a symlink in unix, except they point to the underlying file data
(e.g. the inode in unix terms) so they don't break if the source is
renamed or moved about.

By default rclone treats these as follows.

For shortcuts pointing to files:

- When listing a file shortcut appears as the destination file.
- When downloading the contents of the destination file is downloaded.
- When updating shortcut file with a non shortcut file, the shortcut is removed
  then a new file is uploaded in place of the shortcut.
- When server-side moving (renaming) the shortcut is renamed, not the destination
  file.
- When server-side copying the shortcut is copied, not the contents of the shortcut.
  (unless `--drive-copy-shortcut-content` is in use in which case the contents of
  the shortcut gets copied).
- When deleting the shortcut is deleted not the linked file.
- When setting the modification time, the modification time of the linked file
  will be set.

For shortcuts pointing to folders:

- When listing the shortcut appears as a folder and that folder will contain the
  contents of the linked folder appear (including any sub folders)
- When downloading the contents of the linked folder and sub contents are downloaded
- When uploading to a shortcut folder the file will be placed in the linked folder
- When server-side moving (renaming) the shortcut is renamed, not the destination
  folder
- When server-side copying the contents of the linked folder is copied, not the shortcut.
- When deleting with `rclone rmdir` or `rclone purge` the shortcut is deleted not
  the linked folder.
- **NB** When deleting with `rclone delete` or `rclone mount` the contents of the
  linked folder will be deleted.

The [rclone backend](https://rclone.org/commands/rclone_backend/) command can be
used to create shortcuts.

Shortcuts can be completely ignored with the `--drive-skip-shortcuts` flag
or the corresponding `skip_shortcuts` configuration setting.

If you have shortcuts that lead to an infinite recursion in your drive (e.g. a
shortcut pointing to a parent folder), `skip_shortcuts` might be mandatory to
be able to copy the drive.

## Import/Export of Google documents

Google documents can be exported from and uploaded to Google Drive.

When rclone downloads a Google doc it chooses a format to download
depending upon the `--drive-export-formats` setting.
By default the export formats are `docx,xlsx,pptx,svg` which are a
sensible default for an editable document.

When choosing a format, rclone runs down the list provided in order
and chooses the first file format the doc can be exported as from the
list. If the file can't be exported to a format on the formats list,
then rclone will choose a format from the default list.

If you prefer an archive copy then you might use `--drive-export-formats
pdf`, or if you prefer openoffice/libreoffice formats you might use
`--drive-export-formats ods,odt,odp`.

Note that rclone adds the extension to the google doc, so if it is
called `My Spreadsheet` on google docs, it will be exported as `My
Spreadsheet.xlsx` or `My Spreadsheet.pdf` etc.

When importing files into Google Drive, rclone will convert all
files with an extension in `--drive-import-formats` to their
associated document type.
rclone will not convert any files by default, since the conversion
is lossy process.

The conversion must result in a file with the same extension when
the `--drive-export-formats` rules are applied to the uploaded document.

Here are some examples for allowed and prohibited conversions.

| export-formats | import-formats | Upload Ext | Document Ext | Allowed |
| -------------- | -------------- | ---------- | ------------ | ------- |
| odt | odt | odt | odt | Yes |
| odt | docx,odt | odt | odt | Yes |
|  | docx | docx | docx | Yes |
|  | odt | odt | docx | No |
| odt,docx | docx,odt | docx | odt | No |
| docx,odt | docx,odt | docx | docx | Yes |
| docx,odt | docx,odt | odt | docx | No |

This limitation can be disabled by specifying `--drive-allow-import-name-change`.
When using this flag, rclone can convert multiple files types resulting
in the same document type at once, e.g. with `--drive-import-formats docx,odt,txt`,
all files having these extension would result in a document represented as a
docx file.
This brings the additional risk of overwriting a document, if multiple files
have the same stem. Many rclone operations will not handle this name change
in any way. They assume an equal name when copying files and might copy the
file again or delete them when the name changes.

Here are the possible export extensions with their corresponding mime types.
Most of these can also be used for importing, but there are more that are not
listed here. Some of these additional ones might only be available when
the operating system provides the correct MIME type entries.

This list can be changed by Google Drive at any time and might not
represent the currently available conversions.

| Extension | Mime Type | Description |
| --------- |-----------| ------------|
| bmp  | image/bmp | Windows Bitmap format |
| csv  | text/csv | Standard CSV format for Spreadsheets |
| doc  | application/msword | Classic Word file |
| docx | application/vnd.openxmlformats-officedocument.wordprocessingml.document | Microsoft Office Document |
| epub | application/epub+zip | E-book format |
| html | text/html | An HTML Document |
| jpg  | image/jpeg | A JPEG Image File |
| json | application/vnd.google-apps.script+json | JSON Text Format for Google Apps scripts |
| md   | text/markdown | Markdown Text Format |
| odp  | application/vnd.oasis.opendocument.presentation | Openoffice Presentation |
| ods  | application/vnd.oasis.opendocument.spreadsheet | Openoffice Spreadsheet |
| ods  | application/x-vnd.oasis.opendocument.spreadsheet | Openoffice Spreadsheet |
| odt  | application/vnd.oasis.opendocument.text | Openoffice Document |
| pdf  | application/pdf | Adobe PDF Format |
| pjpeg | image/pjpeg | Progressive JPEG Image |
| png  | image/png | PNG Image Format|
| pptx | application/vnd.openxmlformats-officedocument.presentationml.presentation | Microsoft Office Powerpoint |
| rtf  | application/rtf | Rich Text Format |
| svg  | image/svg+xml | Scalable Vector Graphics Format |
| tsv  | text/tab-separated-values | Standard TSV format for spreadsheets |
| txt  | text/plain | Plain Text |
| wmf  | application/x-msmetafile | Windows Meta File |
| xls  | application/vnd.ms-excel | Classic Excel file |
| xlsx | application/vnd.openxmlformats-officedocument.spreadsheetml.sheet | Microsoft Office Spreadsheet |
| zip  | application/zip | A ZIP file of HTML, Images CSS |

Google documents can also be exported as link files. These files will
open a browser window for the Google Docs website of that document
when opened. The link file extension has to be specified as a
`--drive-export-formats` parameter. They will match all available
Google Documents.

| Extension | Description | OS Support |
| --------- | ----------- | ---------- |
| desktop | freedesktop.org specified desktop entry | Linux |
| link.html | An HTML Document with a redirect | All |
| url | INI style link file | macOS, Windows |
| webloc | macOS specific XML format | macOS |

## Backend commands

Here are the commands specific to the drive backend.

Run them with:

```console
rclone backend COMMAND remote:
```

The help below will explain what arguments each command takes.

See the [backend](/commands/rclone_backend/) command for more
info on how to pass options and arguments.

These can be run on a running backend using the rc command
[backend/command](/rc/#backend-command).

### get

Get command for fetching the drive config parameters.

```console
rclone backend get remote: [options] [<arguments>+]
```

This is a get command which will be used to fetch the various drive config
parameters.

Usage examples:

```console
rclone backend get drive: [-o service_account_file] [-o chunk_size]
rclone rc backend/command command=get fs=drive: [-o service_account_file] [-o chunk_size]
```

Options:

- "chunk_size": Show the current upload chunk size.
- "service_account_file": Show the current service account file.

### set

Set command for updating the drive config parameters.

```console
rclone backend set remote: [options] [<arguments>+]
```

This is a set command which will be used to update the various drive config
parameters.

Usage examples:

```console
rclone backend set drive: [-o service_account_file=sa.json] [-o chunk_size=67108864]
rclone rc backend/command command=set fs=drive: [-o service_account_file=sa.json] [-o chunk_size=67108864]
```

Options:

- "chunk_size": Update the current upload chunk size.
- "service_account_file": Update the current service account file.

### shortcut

Create shortcuts from files or directories.

```console
rclone backend shortcut remote: [options] [<arguments>+]
```

This command creates shortcuts from files or directories.

Usage examples:

```console
rclone backend shortcut drive: source_item destination_shortcut
rclone backend shortcut drive: source_item -o target=drive2: destination_shortcut
```

In the first example this creates a shortcut from the "source_item"
which can be a file or a directory to the "destination_shortcut". The
"source_item" and the "destination_shortcut" should be relative paths
from "drive:"

In the second example this creates a shortcut from the "source_item"
relative to "drive:" to the "destination_shortcut" relative to
"drive2:". This may fail with a permission error if the user
authenticated with "drive2:" can't read files from "drive:".

Options:

- "target": Optional target remote for the shortcut destination.

### drives

List the Shared Drives available to this account.

```console
rclone backend drives remote: [options] [<arguments>+]
```

This command lists the Shared Drives (Team Drives) available to this
account.

Usage example:

```console
rclone backend [-o config] drives drive:
```

This will return a JSON list of objects like this:

```json
[
    {
        "id": "0ABCDEF-01234567890",
        "kind": "drive#teamDrive",
        "name": "My Drive"
    },
    {
        "id": "0ABCDEFabcdefghijkl",
        "kind": "drive#teamDrive",
        "name": "Test Drive"
    }
]
```

With the -o config parameter it will output the list in a format
suitable for adding to a config file to make aliases for all the
drives found and a combined drive.

```ini
[My Drive]
type = alias
remote = drive,team_drive=0ABCDEF-01234567890,root_folder_id=:

[Test Drive]
type = alias
remote = drive,team_drive=0ABCDEFabcdefghijkl,root_folder_id=:

[AllDrives]
type = combine
upstreams = "My Drive=My Drive:" "Test Drive=Test Drive:"
```

Adding this to the rclone config file will cause those team drives to
be accessible with the aliases shown. Any illegal characters will be
substituted with "_" and duplicate names will have numbers suffixed.
It will also add a remote called AllDrives which shows all the shared
drives combined into one directory tree.

### untrash

Untrash files and directories.

```console
rclone backend untrash remote: [options] [<arguments>+]
```

This command untrashes all the files and directories in the directory
passed in recursively.

Usage example:

```console
rclone backend untrash drive:directory
rclone backend --interactive untrash drive:directory subdir
```

This takes an optional directory to untrash, which makes it easier to
use via the API.

Use the --interactive/-i or --dry-run flag to see what would be restored before
restoring it.

Result:

```json
{
    "Untrashed": 17,
    "Errors": 0
}
```

### copyid

Copy files by ID.

```console
rclone backend copyid remote: [options] [<arguments>+]
```

This command copies files by ID.

Usage examples:

```console
rclone backend copyid drive: ID path
rclone backend copyid drive: ID1 path1 ID2 path2
```

It copies the drive file with ID given to the path (an rclone path which
will be passed internally to rclone copyto). The ID and path pairs can be
repeated.

The path should end with a / to indicate copy the file as named to
this directory. If it doesn't end with a / then the last path
component will be used as the file name.

If the destination is a drive backend then server-side copying will be
attempted if possible.

Use the --interactive/-i or --dry-run flag to see what would be copied before
copying.

### moveid

Move files by ID.

```console
rclone backend moveid remote: [options] [<arguments>+]
```

This command moves files by ID.

Usage examples:

```console
rclone backend moveid drive: ID path
rclone backend moveid drive: ID1 path1 ID2 path2
```

It moves the drive file with ID given to the path (an rclone path which
will be passed internally to rclone moveto).

The path should end with a / to indicate move the file as named to
this directory. If it doesn't end with a / then the last path
component will be used as the file name.

If the destination is a drive backend then server-side moving will be
attempted if possible.

Use the --interactive/-i or --dry-run flag to see what would be moved beforehand.

### exportformats

Dump the export formats for debug purposes.

```console
rclone backend exportformats remote: [options] [<arguments>+]
```

### importformats

Dump the import formats for debug purposes.

```console
rclone backend importformats remote: [options] [<arguments>+]
```

### query

List files using Google Drive query language.

```console
rclone backend query remote: [options] [<arguments>+]
```

This command lists files based on a query.

Usage example:

```console
rclone backend query drive: query
```

The query syntax is documented at [Google Drive Search query terms and
operators](https://developers.google.com/drive/api/guides/ref-search-terms).

For example:

```console
rclone backend query drive: "'0ABc9DEFGHIJKLMNop0QRatUVW3X' in parents and name contains 'foo'"
```

If the query contains literal ' or \ characters, these need to be escaped with
\ characters. "'" becomes "\'" and "\" becomes "\\\", for example to match a
file named "foo ' \.txt":

```console
rclone backend query drive: "name = 'foo \' \\\.txt'"
```

The result is a JSON array of matches, for example:

```json
[
    {
        "createdTime": "2017-06-29T19:58:28.537Z",
        "id": "0AxBe_CDEF4zkGHI4d0FjYko2QkD",
        "md5Checksum": "68518d16be0c6fbfab918be61d658032",
        "mimeType": "text/plain",
        "modifiedTime": "2024-02-02T10:40:02.874Z",
        "name": "foo ' \\.txt",
        "parents": [
            "0BxAe_BCDE4zkFGZpcWJGek0xbzC"
        ],
        "resourceKey": "0-ABCDEFGHIXJQpIGqBJq3MC",
        "sha1Checksum": "8f284fa768bfb4e45d076a579ab3905ab6bfa893",
        "size": "311",
        "webViewLink": "https://drive.google.com/file/d/0AxBe_CDEF4zkGHI4d0FjYko2QkD/view?usp=drivesdk\u0026resourcekey=0-ABCDEFGHIXJQpIGqBJq3MC"
    }
]
```

### rescue

Rescue or delete any orphaned files.

```console
rclone backend rescue remote: [options] [<arguments>+]
```

This command rescues or deletes any orphaned files or directories.

Sometimes files can get orphaned in Google Drive. This means that they
are no longer in any folder in Google Drive.

This command finds those files and either rescues them to a directory
you specify or deletes them.

This can be used in 3 ways.

First, list all orphaned files:

```console
rclone backend rescue drive:
```

Second rescue all orphaned files to the directory indicated:

```console
rclone backend rescue drive: "relative/path/to/rescue/directory"
```

E.g. to rescue all orphans to a directory called "Orphans" in the top level:

```console
rclone backend rescue drive: Orphans
```

Third delete all orphaned files to the trash:

```console
rclone backend rescue drive: -o delete
```

