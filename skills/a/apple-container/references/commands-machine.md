# `container` — Machine — full flag tables

Detail file for `commands.md`: machine create/run/set/set-default/list/inspect/logs/stop/delete. The scope/version warning in `commands.md` applies here — match flags and defaults to the installed `container --version` and `--help` at the same upstream release tag; `1.0.0+` annotations are not verified introduction versions.

## Machine

> **⚠️ Requires 1.0.0+** — the entire `container machine` group was added after 0.7.1. Verify with
> `container machine --help` on your install.

Manage container machines (persistent Linux environments, distinct from ordinary per-container VMs). **Group alias:** `m`.
Commands that take an optional machine ID use the **default** machine when omitted. Changes to
a running machine's config take effect after stop + restart.

```bash
container machine <subcommand>
container m        <subcommand>
```

Subcommands: `create`, `run`, `set`, `set-default`, `list`/`ls`, `inspect`, `logs`, `stop`, `delete`/`rm`.

---

### `container machine create`

Create a container machine from an image and boot it (unless `--no-boot`).

```bash
container machine create [<options>] <image>
```

**Arguments:** `<image>` (e.g. `alpine:3.22`, required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-n, --name` | `<name>` | — | Name for the machine. |
| `--set-default` | flag | `false` | Set this machine as the default. |
| `--no-boot` | flag | `false` | Create without booting. |
| `--cpus` | `<n>` | — | Number of virtual CPUs. |
| `--memory` | `<size>` | half of system memory | Memory allocation (e.g. `2G`, `8G`). |
| `--home-mount` | `ro\|rw\|none` | `rw` | How to mount the user's home directory. |
| `--virtualization` | flag | `false` | Enable nested virtualization. Requires Apple silicon M3+, macOS 15+, and a kernel with `CONFIG_KVM=y`. |
| `--kernel` | `<path>` | — | Path to a custom kernel binary (e.g. `vmlinux`). |
| `-a, --arch` | `<arch>` | host arch | Arch for a multi-arch image. |
| `--os` | `<os>` | `linux` | OS for a multi-OS image. |
| `--platform` | `<platform>` | — | Platform for a multi-platform image; precedence over `--os`/`--arch`. |
| `--scheme` | `http\|https\|auto` | `auto` | Registry connection scheme. |
| `--progress` | `auto\|none\|ansi\|plain\|color` | `auto` | Progress type. |
| `--max-concurrent-downloads` | `<n>` | `3` | Max concurrent blob downloads. |

```bash
container machine create docker.io/library/alpine:3.22 --home-mount none --name my-machine
container machine create --home-mount none --cpus 4 --memory 8G --set-default alpine:3.22
container machine create --home-mount none --no-boot alpine:3.22
container machine create --home-mount none --virtualization --kernel ./vmlinux-kvm alpine:3.22
```

---

### `container machine run`

Run a command in a machine (booting it first if needed). With no command, opens an interactive
login shell. Runs as a user matching the host user unless `--root`.

```bash
container machine run [<options>] [<executable>] [<arguments> ...]
```

**Arguments:** `<executable>` (default: login shell) · `<arguments>` (passthrough).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-n, --name` | `<name>` | default machine | Machine ID. |
| `-d, --detach` | flag | `false` | Run detached. |
| `--root` | flag | `false` | Run as root instead of matching the host user. |

Plus the Process options group (`-e/--env`, `--env-file`, `--gid`, `-i/--interactive`,
`-t/--tty`, `-u/--user`, `--uid`, `-w/--workdir/--cwd`).

```bash
container machine run
container machine run -n my-machine uname -a
container machine run -n my-machine -- cat /proc/cpuinfo
```

---

### `container machine set`

Set config values on a machine (applied after stop + restart).

```bash
container machine set [-n <name>] <setting> ...
```

**Arguments:** `<setting>` (one or more `key=value`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-n, --name` | `<name>` | default machine | Machine ID. |

**Settings:** `cpus=<n>` · `memory=<size>` (e.g. `2G`; default half of system memory) ·
`home-mount=<ro\|rw\|none>` (default `rw`) · `virtualization=<true\|false>` (M3+, macOS 15+,
`CONFIG_KVM=y`) · `kernel=<path>` (empty `kernel=` clears the override → system default).

```bash
container machine set cpus=4 memory=8G
container machine set -n my-machine home-mount=ro
container machine set virtualization=true kernel=/opt/kernels/vmlinux-kvm
container machine set kernel=          # clear custom kernel
```

---

### `container machine set-default`

Set the default machine.

```bash
container machine set-default <id>
```

**Arguments:** `<id>` (required). No options beyond global.

---

### `container machine list (ls)`

List machines; the default is marked in the `DEFAULT` column. **Alias:** `ls`.

```bash
container machine list [--format <format>] [-q]
container machine ls   [--format <format>] [-q]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table` | `table` | Output format. Note: machines support only `json`/`table` (not `yaml`/`toml`). |
| `-q, --quiet` | flag | `false` | Only output the machine ID. |

---

### `container machine inspect`

Print detailed machine info as JSON. Uses the default machine if no ID given.

```bash
container machine inspect [<id>]
```

**Arguments:** `<id>` (optional; default machine if omitted). No options beyond global.

---

### `container machine logs`

Fetch a machine's logs. Follow, tail, or view the boot log. Default machine if no ID given.

```bash
container machine logs [--boot] [-f] [-n <n>] [<id>]
```

**Arguments:** `<id>` (optional; default machine if omitted).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--boot` | flag | `false` | Show the boot log instead of stdio. |
| `-f, --follow` | flag | `false` | Follow log output. |
| `-n` | `<n>` | — (all) | Show the last `n` lines. `-n` is short-only. |

---

### `container machine stop`

Stop a running machine. Default machine if no ID given.

```bash
container machine stop [<id>]
```

**Arguments:** `<id>` (optional; default machine if omitted). No options beyond global.

---

### `container machine delete (rm)`

Delete a machine, stopping it first if running. If it was the default, set a new one with
`container machine set-default`. **Alias:** `rm`.

```bash
container machine delete <id>
container machine rm     <id>
```

**Arguments:** `<id>` (required). No options beyond global.
