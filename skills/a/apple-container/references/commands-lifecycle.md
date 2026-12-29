# `container` — Container lifecycle — full flag tables

Detail file for `commands.md`: Shared Process/Resource/Management/Registry/Progress/Image-fetch groups and run/create/exec/start/stop/kill/delete/list/logs/inspect/stats/cp/export/prune. The scope/version warning in `commands.md` applies here — match flags and defaults to the installed `container --version` and `--help` at the same upstream release tag; `1.0.0+` annotations are not verified introduction versions.

## Container lifecycle

The following flag groups are shared (composed via `@OptionGroup`) across `run`, `create`,
and — for the process subset — `exec`. They are defined once here and referenced by name.

**Process options** (`run`, `create`, `exec`):

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-e, --env` | `<key=value>` | — | Set env var. `key=value`, or bare `key` to inherit from host. Repeatable. |
| `--env-file` | `<path>` | — | Read env vars from a file (`key=value`; ignores `#` comments and blank lines). Repeatable. |
| `--gid` | `<gid>` | — | Group ID for the process. |
| `-i, --interactive` | flag | `false` | Keep stdin open even if not attached. |
| `-t, --tty` | flag | `false` | Open a TTY for the process. |
| `-u, --user` | `<user>` | — | User for the process (format `name` \| `uid[:gid]`). |
| `--uid` | `<uid>` | — | User ID for the process. |
| `-w, --workdir, --cwd` | `<dir>` | — | Initial working directory inside the container. (`-w`, `--workdir`, and `--cwd` are all accepted.) |
| `--ulimit` | `<type>=<soft>[:<hard>]` | — | Resource limit (`RLIMIT_*`, e.g. `nofile=1024:2048`). Repeatable. Part of the shared Process group, so it also parses on `exec`. |

**Resource options** (`run`, `create`):

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-c, --cpus` | `<n>` | — | Number of CPUs to allocate. |
| `-m, --memory` | `<size>` | — | Memory (1 MiB granularity); optional `K`/`M`/`G`/`T`/`P` suffix. |

**Management options** (`run`, `create`):

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --arch` | `<arch>` | host arch (e.g. `arm64`) | Arch to use if the image is multi-arch. |
| `--cap-add` | `<cap>` | — | Add a Linux capability (`CAP_NET_RAW`, `NET_RAW`, or `ALL`). Repeatable. |
| `--cap-drop` | `<cap>` | — | Drop a Linux capability. Repeatable. |
| `--cidfile` | `<path>` | `""` | Write the container ID to this path. |
| `-d, --detach` | flag | `false` | Run detached from the process. |
| `--dns` | `<ip>` | — | DNS nameserver IP. Repeatable. |
| `--dns-domain` | `<domain>` | — | Default DNS domain. |
| `--dns-option` | `<option>` | — | DNS option. Repeatable. |
| `--dns-search` | `<domain>` | — | DNS search domain. Repeatable. |
| `--entrypoint` | `<cmd>` | — | Override the image entrypoint. |
| `--init` | flag | `false` | Run an init process that forwards signals and reaps zombies. |
| `--init-image` | `<image>` | — | Custom init image (customize boot-time behavior: VM daemons, eBPF filters, debugging init). |
| `-k, --kernel` | `<path>` | — | Custom kernel path (resolved to an absolute path). |
| `-l, --label` | `<key=value>` | — | Add a label. Repeatable. |
| `--mount` | `<spec>` | — | Add a mount (`type=<>,source=<>,target=<>,readonly`). Repeatable. |
| `--name` | `<name>` | — | Use this name as the container ID (auto-generated otherwise). |
| `--network` | `<spec>` | — | Attach to a network (`<name>[,mac=XX:XX:XX:XX:XX:XX][,mtu=VALUE]`). Repeatable. |
| `--no-dns` | flag | `false` | Do not configure DNS. Conflicts with any `--dns*` flag (validation error). |
| `--os` | `<os>` | `linux` | OS to use if the image is multi-OS. |
| `-p, --publish` | `<spec>` | — | Publish a port (`[host-ip:]host-port:container-port[/protocol]`). Repeatable. |
| `--platform` | `<platform>` | — | Platform for multi-platform images (`os/arch[/variant]`). Takes precedence over `--os`/`--arch`. `[env: CONTAINER_DEFAULT_PLATFORM]` |
| `--publish-socket` | `<spec>` | — | Publish a socket (`host_path:container_path`). Repeatable. |
| `--read-only` | flag | `false` | Mount the root filesystem read-only. |
| `--rm, --remove` | flag | `false` | Remove the container after it stops. |
| `--rosetta` | flag | `false` | Enable Rosetta in the container. |
| `--runtime` | `<handler>` | — | Runtime handler (default: `container-runtime-linux`). |
| `--ssh` | flag | `false` | Forward the SSH agent socket into the container. |
| `--shm-size` | `<size>` | — | Size of `/dev/shm` (e.g. `64M`, `1G`). |
| `--tmpfs` | `<path>` | — | Add a tmpfs mount at the given path. Repeatable. |
| `-v, --volume` | `<spec>` | — | Bind-mount a volume. Repeatable. |
| `--virtualization` | flag | `false` | Expose virtualization capabilities (requires host and guest support). |

**Registry options** (`run`, `create`):

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--scheme` | `http\|https\|auto` | `auto` | Scheme for registry connections. `auto` picks `http` for loopback / RFC-1918 / internal-DNS-domain hosts, else `https`. |

**Progress options** (`run`, `create`): `--progress <auto\|none\|ansi\|plain\|color>` (default `auto`).

**Image-fetch options** (`run`, `create`): `--max-concurrent-downloads <n>` (default `3`).

---

### `container run`

Run a container from an image. If a command is given, it runs inside the container; otherwise
the image's default command runs. Foreground by default; stdin stays closed unless `-i`.

```bash
container run [<options>] <image> [<arguments> ...]
```

**Arguments:** `<image>` (image name, required) · `<arguments>` (init-process args, captured for passthrough — everything after the image is forwarded verbatim).

**Options:** all Process + Resource + Management + Registry + Progress + Image-fetch groups above.

```bash
# interactive shell
container run -it ubuntu:latest /bin/bash
# detached web server with a name and a published port
container run -d --name web -p 127.0.0.1:8080:80 nginx:latest
# env + resource limits
container run -e NODE_ENV=production --cpus 2 --memory 1G node:18
# fixed MAC on the default network
container run --network default,mac=02:42:ac:11:00:02 ubuntu:latest
# reap zombies / forward signals
container run --init ubuntu:latest my-app
```

Notes: on non-detached, non-TTY runs, pressing Ctrl-C 3× force-exits. `--rm` removes the
container after it exits. On error the partially-created container is deleted.

---

### `container create`

Create a container from an image **without starting it**. Same Process/Resource/Management/
Registry/Progress/Image-fetch flags as `run`; the container is left stopped.

```bash
container create [<options>] <image> [<arguments> ...]
```

**Arguments:** `<image>` (required) · `<arguments>` (init-process args, passthrough).

**Options:** identical to [`container run`](#container-run).

```bash
container create --name web -p 127.0.0.1:8080:80 nginx:latest
container start web
```

---

### `container exec`

Run a command inside a **running** container. Uses the Process options group.

```bash
container exec [-d] [<process options>] <container-id> <arguments> ...
```

**Arguments:** `<container-id>` (required) · `<arguments>` (new process args, passthrough — first arg is the executable).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-d, --detach` | flag | `false` | Run the process and detach from it. |

Plus the **full** Process options group (`-e/--env`, `--env-file`, `--gid`, `-i/--interactive`,
`-t/--tty`, `-u/--user`, `--uid`, `-w/--workdir/--cwd`, `--ulimit`) — `exec` composes the same
`Flags.Process` group as `run`/`create`, so all of these are accepted on `exec` too.

```bash
container exec -it web /bin/sh
container exec -e DEBUG=1 -u root web env
```

---

### `container start`

Start a stopped container. Optionally attach to its output and keep stdin open.

```bash
container start [-a] [-i] <container-id>
```

**Arguments:** `<container-id>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --attach` | flag | `false` | Attach stdout/stderr. |
| `-i, --interactive` | flag | `false` | Attach stdin. |

If neither `-a` nor `-i` is given, the container runs detached.

```bash
container start web
container start -ai mybox
```

---

### `container stop`

Gracefully stop running containers by sending a signal, then `SIGKILL` after a timeout.

```bash
container stop [-a] [-s <signal>] [-t <time>] [<container-ids> ...]
```

**Arguments:** `<container-ids>` (zero or more; nothing is stopped without IDs unless `-a`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Stop all running containers. |
| `-s, --signal` | `<signal>` | `SIGTERM` (effective) | Signal to send. The CLI flag itself has no hard default — when omitted the server applies the graceful default (`SIGTERM`). |
| `-t, --time` | `<seconds>` | `5` | Seconds to wait before `SIGKILL`. |

Aliases: none.

```bash
container stop web
container stop -a
container stop -s SIGINT -t 10 web db
```

---

### `container kill`

Immediately signal (default `KILL`) running containers. No graceful shutdown — use with care.

```bash
container kill [-a] [-s <signal>] [<container-ids> ...]
```

**Arguments:** `<container-ids>` (zero or more; nothing killed without IDs unless `-a`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Kill/signal all running containers. |
| `-s, --signal` | `<signal>` | `KILL` | Signal to send. |

```bash
container kill web
container kill -s HUP -a
```

---

### `container delete (rm)`

Delete one or more containers. Running containers require `--force`.

```bash
container delete [-a] [-f] [<container-ids> ...]
container rm     [-a] [-f] [<container-ids> ...]
```

**Aliases:** `rm`. **Arguments:** `<container-ids>` (zero or more; nothing deleted without IDs unless `-a`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Delete all containers. |
| `-f, --force` | flag | `false` | Delete even if running. |

```bash
container delete web
container rm -f web
container rm --all
```

---

### `container list (ls)`

List containers. By default only running ones are shown.

```bash
container list [-a] [--format <format>] [-q]
container ls   [-a] [--format <format>] [-q]
```

**Aliases:** `ls`.

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Include non-running containers. |
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the container ID. |

```bash
container ls
container ls -a --format json
container ls -q
```

---

### `container logs`

Fetch a container's logs. Follow, tail, or view the boot log.

```bash
container logs [--boot] [-f] [-n <n>] <container-id>
```

**Arguments:** `<container-id>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--boot` | flag | `false` | Show the boot log instead of stdio. |
| `-f, --follow` | flag | `false` | Follow log output. |
| `-n` | `<n>` | — (all) | Show the last `n` lines. `-n` is short-only (no `--lines`). Omit to print everything. |

```bash
container logs -f web
container logs -n 100 web
container logs --boot web
```

---

### `container inspect`

Print detailed container info as pretty JSON.

```bash
container inspect <container-ids> ...
```

**Arguments:** `<container-ids>` (one or more, required). Duplicates de-duplicated; a missing ID errors.

No options beyond global.

```bash
container inspect web
container inspect web db
```

---

### `container stats`

Real-time resource usage (CPU %, memory, net I/O, block I/O, PIDs). Interactive by default
(like `top`); `--no-stream` gives one snapshot.

```bash
container stats [--format <format>] [--no-stream] [<container-ids> ...]
```

**Arguments:** `<container-ids>` (optional; all running containers if omitted).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. Any non-`table` format implies a single snapshot. |
| `--no-stream` | flag | `false` | Single snapshot instead of streaming. |

```bash
container stats
container stats web db cache
container stats --no-stream web
container stats --format json --no-stream web
```

---

### `container copy (cp)`

> **⚠️ Requires 1.0.0+** (added after 0.7.1).

Copy files between a **running** container and the host. Exactly one side must be a container
reference `container_id:path`.

```bash
container copy <source> <destination>
container cp   <source> <destination>
```

**Aliases:** `cp`. **Arguments:** `<source>`, `<destination>` (each a local path or `container_id:path`).

No options beyond global.

```bash
container cp ./config.json web:/etc/app/
container cp web:/var/log/app.log ./logs/
```

---

### `container export`

> **⚠️ Requires 1.0.0+** (added after 0.7.1). The container **must be stopped** first, or it errors
> `invalidState: "container is not stopped"`.

Export a **stopped** container's filesystem as a tar archive. Streams to stdout if `-o` omitted.

```bash
container export [-o <output>] <container-id>
```

**Arguments:** `<container-id>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-o, --output` | `<path>` | stdout | Pathname for the saved filesystem tar. |

```bash
container stop mybox
container export -o mybox.tar mybox
container export mybox > mybox.tar
```

---

### `container prune`

> **⚠️ Requires 1.0.0+** (added after 0.7.1). Removes all *stopped* containers — distinct from
> `container image prune` / `container volume prune`.

Remove **stopped** containers to reclaim disk space; prints the space freed.

```bash
container prune
```

No arguments, no options beyond global.
