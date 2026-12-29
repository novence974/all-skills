# Remote paths and connection strings — detail

Detail split from `references/usage.md` (official docs: https://rclone.org/docs/). Open when constructing remote/on-the-fly/connection-string paths, quoting them, or checking valid remote names. This is a documentation snapshot; confirm flags/defaults against the installed binary (`rclone help flags`) before relying on them. Never put real credentials in commands, logs or files.

## Syntax of remote paths

The syntax of the paths passed to the rclone command are as follows.

### /path/to/dir

This refers to the local file system.

On Windows `\` may be used instead of `/` in local paths **only**,
non local paths must use `/`. See [local filesystem](https://rclone.org/local/#paths-on-windows)
documentation for more about Windows-specific paths.

These paths needn't start with a leading `/` - if they don't then they
will be relative to the current directory.

### remote:path/to/dir

This refers to a directory `path/to/dir` on `remote:` as defined in
the config file (configured with `rclone config`).

### remote:/path/to/dir

On most backends this refers to the same directory as
`remote:path/to/dir` and that format should be preferred.  On a very
small number of remotes (FTP, SFTP, Dropbox for business) this will
refer to a different directory.  On these, paths without a leading `/`
will refer to your "home" directory and paths with a leading `/` will
refer to the root.

### :backend:path/to/dir

This is an advanced form for creating remotes on the fly.  `backend`
should be the name or prefix of a backend (the `type` in the config
file) and all the configuration for the backend should be provided on
the command line (or in environment variables).

Here are some examples:

```console
rclone lsd --http-url https://pub.rclone.org :http:
```

To list all the directories in the root of `https://pub.rclone.org/`.

```console
rclone lsf --http-url https://example.com :http:path/to/dir
```

To list files and directories in `https://example.com/path/to/dir/`

```console
rclone copy --http-url https://example.com :http:path/to/dir /tmp/dir
```

To copy files and directories in `https://example.com/path/to/dir` to `/tmp/dir`.

```console
rclone copy --sftp-host example.com :sftp:path/to/dir /tmp/dir
```

To copy files and directories from `example.com` in the relative
directory `path/to/dir` to `/tmp/dir` using sftp.

### Connection strings

The above examples can also be written using a connection string
syntax, so instead of providing the arguments as command line
parameters `--http-url https://pub.rclone.org` they are provided as
part of the remote specification as a kind of connection string.

```console
rclone lsd ":http,url='https://pub.rclone.org':"
rclone lsf ":http,url='https://example.com':path/to/dir"
rclone copy ":http,url='https://example.com':path/to/dir" /tmp/dir
rclone copy :sftp,host=example.com:path/to/dir /tmp/dir
```

These can apply to modify existing remotes as well as create new
remotes with the on the fly syntax. This example is equivalent to
adding the `--drive-shared-with-me` parameter to the remote `gdrive:`.

```console
rclone lsf "gdrive,shared_with_me:path/to/dir"
```

The major advantage to using the connection string style syntax is
that it only applies to the remote, not to all the remotes of that
type of the command line. A common confusion is this attempt to copy a
file shared on google drive to the normal drive which **does not
work** because the `--drive-shared-with-me` flag applies to both the
source and the destination.

```console
rclone copy --drive-shared-with-me gdrive:shared-file.txt gdrive:
```

However using the connection string syntax, this does work.

```console
rclone copy "gdrive,shared_with_me:shared-file.txt" gdrive:
```

Note that the connection string only affects the options of the immediate
backend. If for example gdriveCrypt is a crypt based on gdrive, then the
following command **will not work** as intended, because
`shared_with_me` is ignored by the crypt backend:

```console
rclone copy "gdriveCrypt,shared_with_me:shared-file.txt" gdriveCrypt:
```

The connection strings have the following syntax

```text
remote,parameter=value,parameter2=value2:path/to/dir
:backend,parameter=value,parameter2=value2:path/to/dir
```

If the parameter value has a `:` or `,` then it must be placed in quotes `"` or
`'`, so

```text
remote,parameter="colon:value",parameter2="comma,value":path/to/dir
:backend,parameter='colon:value',parameter2='comma,value':path/to/dir
```

If a quoted value needs to include that quote, then it should be
doubled, so

```text
remote,parameter="with""quote",parameter2='with''quote':path/to/dir
```

This will make `parameter` be `with"quote` and `parameter2` be
`with'quote`.

If you leave off the `=parameter` then rclone will substitute `=true`
which works very well with flags. For example, to use s3 configured in
the environment you could use:

```console
rclone lsd :s3,env_auth:
```

Which is equivalent to

```console
rclone lsd :s3,env_auth=true:
```

Note that on the command line you might need to surround these
connection strings with `"` or `'` to stop the shell interpreting any
special characters within them.

If you are a shell master then you'll know which strings are OK and
which aren't, but if you aren't sure then enclose them in `"` and use
`'` as the inside quote. Check the actual shell: cmd.exe, PowerShell and POSIX shells have different quoting rules.

```console
rclone copy ":http,url='https://example.com':path/to/dir" /tmp/dir
```

On Linux/macOS some characters are still interpreted inside `"`
strings in the shell (notably `\` and `$` and `"`) so if your strings
contain those you can swap the roles of `"` and `'` thus. (This syntax
does not work on Windows.)

```console
rclone copy ':http,url="https://example.com":path/to/dir' /tmp/dir
```

You can use [rclone config string](https://rclone.org/commands/rclone_config_string/) to
convert a remote into a connection string.

#### Connection strings, config and logging

If you supply extra configuration to a backend by command line flag,
environment variable or connection string then rclone will add a
suffix based on the hash of the config to the name of the remote, eg

```console
rclone -vv lsf --s3-chunk-size 20M s3:
```

Has the log message

```text
DEBUG : s3: detected overridden config - adding "{Srj1p}" suffix to name
```

This is so rclone can tell the modified remote apart from the
unmodified remote when caching the backends.

This should only be noticeable in the logs.

This means that on the fly backends such as

```console
rclone -vv lsf :s3,env_auth:
```

Will get their own names

```text
DEBUG : :s3: detected overridden config - adding "{YTu53}" suffix to name
```

### Valid remote names

Remote names are case sensitive, and must adhere to the following rules:

- May contain number, letter, `_`, `-`, `.`, `+`, `@` and space.
- May not start with `-` or space.
- May not end with space.

Starting with rclone version 1.61, any Unicode numbers and letters are allowed,
while in older versions it was limited to plain ASCII (0-9, A-Z, a-z). If you use
the same rclone configuration from different shells, which may be configured with
different character encoding, you must be cautious to use characters that are
possible to write in all of them. This is mostly a problem on Windows, where
the console traditionally uses a non-Unicode character set - defined
by the so-called "code page".

Do not use single character names on Windows as it creates ambiguity with Windows
drives' names, e.g.: remote called `C` is indistinguishable from `C` drive. Rclone
will always assume that single letter name refers to a drive.
