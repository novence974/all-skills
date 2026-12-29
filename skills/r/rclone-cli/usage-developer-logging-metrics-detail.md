# Developer options, filtering/RC pointers, logging and metrics — detail

Detail split from `references/usage.md` (official docs: https://rclone.org/docs/). Open for profiling/--dump, log levels/destinations, or Prometheus/OpenMetrics setup. This is a documentation snapshot; confirm flags/defaults against the installed binary (`rclone help flags`) before relying on them. Never put real credentials in commands, logs or files.

## Developer options

These options are useful when developing or debugging rclone.  There
are also some more remote specific options which aren't documented
here which are used for testing.  These start with remote name e.g.
`--drive-test-option` - see the docs for the remote in question.

### --cpuprofile string

Write CPU profile to a file. This can be analysed with `go tool pprof`.

### --memprofile string

Write memory profile to a file. This can be analysed with `go tool pprof`.

### --dump DumpFlags

The `--dump` flag takes a comma separated list of flags to dump info
about.

Note that some headers, such as `Accept-Encoding`, may not be correct
as shown in the request, and the response may not show `Content-Encoding`
if the go standard libraries auto gzip encoding was in effect. In this case
the body of the request will be gunzipped before showing it.

The available flags are:

- `headers` dumps HTTP headers. Any `Authorization:` headers will be excluded,
  but output may still contain sensitive information.  Can be very verbose.
  Useful for debugging only. Use `auth` if you do want the `Authorization:` headers.
- `auth` dumps HTTP headers like `headers`, but also includes any `Authorization:`
  headers. This means the output will probably contain sensitive information.
  Use `headers` to dump without `Authorization:` headers. Can be very verbose.
  Useful for debugging only.
- `bodies` dumps HTTP headers and bodies. May contain sensitive info.
  Can be very verbose.  Useful for debugging only. Note that the bodies
  are buffered in memory so don't use this for enormous files.
- `requests` is similar to `bodies`, but dumps the request bodies and the
  response headers.  Useful for debugging download problems.
- `responses` is similar to `bodies`, but dumps the response bodies and the
  request headers. Useful for debugging upload problems.
- `filters` dumps the filters.  Useful to see exactly what include
  and exclude options are filtering on.
- `goroutines` dumps a list of the running go-routines at the end of
  the command.
- `openfiles` dumps a list of the open files at the end of the command.
  It uses the `lsof` Unix command to do that, so you'll need that installed
  to use it.
- `mapper` dumps the JSON blobs being sent to the program supplied with
  `--metadata-mapper` and received from it. It can be useful for debugging
  the metadata mapper interface.

## Filtering

For the filtering options

- `--delete-excluded`
- `--filter`
- `--filter-from`
- `--exclude`
- `--exclude-from`
- `--exclude-if-present`
- `--include`
- `--include-from`
- `--files-from`
- `--files-from-raw`
- `--min-size`
- `--max-size`
- `--min-age`
- `--max-age`
- `--hash-filter`
- `--dump filters`
- `--metadata-include`
- `--metadata-include-from`
- `--metadata-exclude`
- `--metadata-exclude-from`
- `--metadata-filter`
- `--metadata-filter-from`

See the [filtering section](https://rclone.org/filtering/).

## Remote control

For the remote control options and for instructions on how to remote control rclone:

- `--rc`
- Anything starting with `--rc-`

See [the remote control section](https://rclone.org/rc/).

## Logging

rclone has 4 levels of logging, `ERROR`, `NOTICE`, `INFO` and `DEBUG`.

By default, rclone logs to standard error.  This means you can redirect
standard error and still see the normal output of rclone commands (e.g.
`rclone ls`).

By default, rclone will produce `Error` and `Notice` level messages.

If you use the `-q` flag, rclone will only produce `Error` messages.

If you use the `-v` flag, rclone will produce `Error`, `Notice` and
`Info` messages.

If you use the `-vv` flag, rclone will produce `Error`, `Notice`,
`Info` and `Debug` messages.

You can also control the log levels with the `--log-level` flag.

If you use the `--log-file` option, rclone will redirect `Error`,
`Info` and `Debug` messages along with standard error to a file.

If you use the `--syslog` flag then rclone will log to syslog and the
`--syslog-facility` controls which facility it uses.

Rclone prefixes all log messages with their level in capitals, e.g. INFO
which makes it easy to grep the log file for different kinds of
information.

## Metrics

Rclone can publish metrics in the OpenMetrics/Prometheus format.

To enable the metrics endpoint, use the `--metrics-addr` flag. Metrics can
also be published on the `--rc-addr` port if the `--rc` flag and
`--rc-enable-metrics` flags are supplied or if using rclone rcd
`--rc-enable-metrics`

Rclone provides extensive configuration options for the metrics HTTP endpoint.
These settings are grouped under the Metrics section and have a prefix
`--metrics-*`.

When metrics are enabled with `--rc-enable-metrics`, they will be published on
the same port as the rc API. In this case, the `--metrics-*` flags will be
ignored, and the HTTP endpoint configuration will be managed by the `--rc-*`
parameters.
