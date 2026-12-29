# Per-remote global config, shell quoting and server-side copy — detail

Detail split from `references/usage.md` (official docs: https://rclone.org/docs/). Open for override.var/global.var, shell quoting edge cases, colon filenames, or server-side copy behaviour. This is a documentation snapshot; confirm flags/defaults against the installed binary (`rclone help flags`) before relying on them. Never put real credentials in commands, logs or files.

## Adding global configuration to a remote

It is possible to add global configuration to the remote configuration which
will be applied just before the remote is created.

This can be done in two ways. The first is to use `override.var = value` in the
config file or the connection string for a temporary change, and the second is
to use `global.var = value` in the config file or connection string for a
permanent change.

This is explained fully below.

### override.var

This is used to override a global variable **just** for the duration of the
remote creation. It won't affect other remotes even if they are created at the
same time.

This is very useful for overriding networking config needed for just for that
remote. For example, say you have a remote which needs `--no-check-certificate`
as it is running on test infrastructure without a proper certificate. You could
supply the `--no-check-certificate` flag to rclone, but this will affect **all**
the remotes. To make it just affect this remote you use an override. You could
put this in the config file:

```ini
[remote]
type = XXX
...
override.no_check_certificate = true
```

or use it in the connection string `remote,override.no_check_certificate=true:`
(or just `remote,override.no_check_certificate:`).

Note how the global flag name loses its initial `--` and gets `-` replaced with
`_` and gets an `override.` prefix.

Not all global variables make sense to be overridden like this as the config is
only applied during the remote creation. Here is a non exhaustive list of ones
which might be useful:

- `bind_addr`
- `ca_cert`
- `client_cert`
- `client_key`
- `connect_timeout`
- `disable_http2`
- `disable_http_keep_alives`
- `dump`
- `expect_continue_timeout`
- `headers`
- `http_proxy`
- `low_level_retries`
- `max_connections`
- `no_check_certificate`
- `no_gzip`
- `timeout`
- `traffic_class`
- `use_cookies`
- `use_server_modtime`
- `user_agent`

An `override.var` will override all other config methods, but **just** for the
duration of the creation of the remote.

### global.var

This is used to set a global variable **for everything**. The global variable is
set just before the remote is created.

This is useful for parameters (eg sync parameters) which can't be set as an
`override`. For example, say you have a remote where you would always like to
use the `--checksum` flag. You could supply the `--checksum` flag to rclone on
every command line, but instead you could put this in the config file:

```ini
[remote]
type = XXX
...
global.checksum = true
```

or use it in the connection string `remote,global.checksum=true:` (or just
`remote,global.checksum:`). This is equivalent to using the `--checksum` flag.

Note how the global flag name loses its initial `--` and gets `-` replaced with
`_` and gets a `global.` prefix.

Any global variable can be set like this and it is exactly equivalent to using
the equivalent flag on the command line. This affects other operations in the same rclone process, not every future rclone invocation. RC-created remotes have additional restrictions; consult the current RC security documentation.

If two remotes set the same global variable then the first one instantiated will
be overridden by the second one. A `global.var` will override all other config
methods when the remote is created.

## Quoting and the shell

When you are typing commands to your computer you are using something
called the command line shell.  This interprets various characters in
an OS specific way.

Here are some gotchas which may help users unfamiliar with the shell rules

### Linux / macOS

If your names have spaces or shell metacharacters (e.g. `*`, `?`, `$`,
`'`, `"`, etc.) then you must quote them.  Use single quotes `'` by default.

```console
rclone copy 'Important files?' remote:backup
```

If you want to send a `'` you will need to use `"`, e.g.

```console
rclone copy "O'Reilly Reviews" remote:backup
```

The rules for quoting metacharacters are complicated and if you want
the full details you'll have to consult the manual page for your
shell.

### Windows

If your names have spaces in, you need to put them in `"`, e.g.

```bat
rclone copy "E:\folder name\folder name\folder name" remote:backup
```

If you are using the root directory on its own then don't quote it
(see #464 for why), e.g.

```bat
rclone copy E:\ remote:backup
```

## Copying files or directories with `:` in the names

rclone uses `:` to mark a remote name.  This is, however, a valid
filename component in non-Windows OSes.  The remote name parser will
only search for a `:` up to the first `/` so if you need to act on a
file or directory like this then use the full path starting with a
`/`, or use `./` as a current directory prefix.

So to sync a directory called `sync:me` to a remote called `remote:` use

```console
rclone sync --interactive ./sync:me remote:path
```

or

```console
rclone sync --interactive /full/path/to/sync:me remote:path
```

## Server-side copy

Most remotes (but not all - see [the
overview](https://rclone.org/overview/#optional-features)) support server-side copy.

This means if you want to copy one folder to another then rclone won't
download all the files and re-upload them; it will instruct the server
to copy them in place.

Eg

```console
rclone copy s3:oldbucket s3:newbucket
```

Will copy the contents of `oldbucket` to `newbucket` without
downloading and re-uploading.

Remotes which don't support server-side copy **will** download and
re-upload in this case.

Server-side copies are used with `sync` and `copy` and will be
identified in the log when using the `-v` flag.  The `move` command
may also use them if remote doesn't support server-side move directly.
This is done by issuing a server-side copy then a delete which is much
quicker than a download and re-upload.

Server-side copies will only be attempted if the remote names are the
same.

This can be used when scripting to make aged backups efficiently, e.g.

```console
rclone sync --interactive remote:current-backup remote:previous-backup
rclone sync --interactive /path/to/files remote:current-backup
```
