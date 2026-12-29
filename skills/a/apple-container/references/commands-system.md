# `container` — System, network, and volume — full flag tables

Detail file for `commands.md`: system start/stop/status/version/logs/df/dns/kernel/property, network (macOS 26+), and volume commands. The scope/version warning in `commands.md` applies here — match flags and defaults to the installed `container --version` and `--help` at the same upstream release tag; `1.0.0+` annotations are not verified introduction versions.

## System

Manage the `container` background services (apiserver + helpers), logs, disk usage, DNS
domains, the default kernel, and system properties. **Group alias:** `s`. macOS hosts only.

```bash
container system <subcommand>
container s       <subcommand>
```

Subcommands: `start`, `stop`, `status`, `version`, `logs`, `df`, `dns` (group), `kernel`
(group), `property` (group).

> A deeper guide to the `config.toml`/property schema, DNS, default-kernel selection, and data
> locations lives in `references/configuration.md`. This section documents the CLI surface.

---

### `container system start`

Start the container services (and optionally install a default kernel). Starts
`container-apiserver` and background services.

```bash
container system start [-a <app-root>] [--install-root <path>] [--log-root <path>] [--enable-kernel-install | --disable-kernel-install] [--timeout <seconds>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --app-root` | `<path>` | app-data default | Root directory for application data. |
| `--install-root` | `<path>` | install default | Root directory for executables and plugins. |
| `--log-root` | `<path>` | (macOS log facility) | Root directory for log data. When set, services write only to files here (and `container system logs` shows nothing). Intended for short-term diagnostics: no aggregation, no rotation. |
| `--enable-kernel-install` / `--disable-kernel-install` | flag pair | prompt user | Whether to install the default kernel. Omit to be prompted interactively. |
| `--timeout` | `<seconds>` | system default | Seconds to wait for the API service to become responsive. |

```bash
container system start
container system start --enable-kernel-install
```

---

### `container system stop`

Stop the services and deregister them from launchd.

```bash
container system stop [-p <prefix>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-p, --prefix` | `<prefix>` | `com.apple.container.` | Launchd prefix for the services to stop. |

---

### `container system status`

Check whether the services are running (sends a health check to the API server).

```bash
container system status [-p <prefix>] [--format <format>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-p, --prefix` | `<prefix>` | `com.apple.container.` | Launchd prefix for the services. |
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |

---

### `container system version`

> **⚠️ Requires 1.0.0+** (added after 0.7.1). The top-level `container --version` flag exists in
> all versions; only the `system version` subcommand is newer.

Show CLI and (if reachable) API-server version info.

```bash
container system version [--format <format>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |

Table columns: `COMPONENT`, `VERSION`, `BUILD`, `COMMIT`. A second row for
`container-apiserver` appears when the server answers the health check.

---

### `container system logs`

Show logs from the container services.

```bash
container system logs [-f] [--last <period>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-f, --follow` | flag | `false` | Follow log output. |
| `--last` | `<period>` | `5m` | Fetch logs from the given period ago. Format `<number>[m\|h\|d]` (bare number = seconds). |

If services were started with `--log-root`, they log only to files and this command shows nothing.

```bash
container system logs -f
container system logs --last 1h
```

---

### `container system df`

Show disk usage for images, containers, and volumes (total count, active count, size,
reclaimable).

```bash
container system df [--format <format>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |

---

### `container system dns`

Manage local DNS domains for containers. **Requires administrator privileges** (`sudo`) for
`create`/`delete`.

```bash
container system dns <create|delete|list>
```

#### `container system dns create`

```bash
sudo container system dns create [--localhost <ip>] <domain-name>
```

**Arguments:** `<domain-name>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--localhost` | `<ip>` | — | IPv4 address to redirect to localhost. |

#### `container system dns delete (rm)`

```bash
sudo container system dns delete <domain-name>
sudo container system dns rm     <domain-name>
```

**Alias:** `rm`. **Arguments:** `<domain-name>` (required). No options beyond global.

#### `container system dns list (ls)`

```bash
container system dns list [--format <format>] [-q]
container system dns ls   [--format <format>] [-q]
```

**Alias:** `ls`.

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the domain. |

---

### `container system kernel set`

Install or update the Linux kernel used by the container runtime.

```bash
container system kernel set [--arch <arch>] [--binary <path>] [--force] [--recommended] [--tar <tar>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--arch` | `amd64\|arm64` | `arm64` | Architecture of the kernel binary. |
| `--binary` | `<path>` | — | Path to the kernel file (or archive member if used with `--tar`). |
| `--force` | flag | `false` | Overwrite an existing kernel of the same name. |
| `--recommended` | flag | `false` | Download and install the recommended default kernel (takes precedence over all other flags). |
| `--tar` | `<tar>` | — | Filesystem path or remote URL to a tar archive containing a kernel file. |

```bash
container system kernel set --recommended
container system kernel set --binary ./vmlinux --arch arm64 --force
container system kernel set --tar https://example.com/kernel.tar --binary boot/vmlinux
```

---

### `container system property list (ls)`

List system properties with current values. **Alias:** `ls`.

```bash
container system property list [--format <format>]
container system property ls   [--format <format>]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|toml` | `toml` | Output format. Note: only `json`/`toml` here (not the full `ListFormat` set). |

```bash
container system property list
container system property list --format json
```

---

## Network (macOS 26+)

> **Availability:** the entire `container network` group requires **macOS 26 or later**. On
> macOS 15 the command group is absent and only a single default subnet is available.

Manage user-defined container networks. **Group alias:** `n`.

```bash
container network <subcommand>
container n        <subcommand>
```

Subcommands: `create`, `delete`/`rm`, `list`/`ls`, `inspect`, `prune`.

---

### `container network create`

Create a network.

```bash
container network create [--internal] [--label <label> ...] [--option <option> ...] [--plugin <plugin>] [--subnet <subnet>] [--subnet-v6 <subnet-v6>] <name>
```

**Arguments:** `<name>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--internal` | flag | `false` | Restrict to a host-only network (NAT otherwise). |
| `--label` | `<key=value>` | — | Network metadata. Repeatable. |
| `--option` | `<key=value>` | — | Plugin-specific option. Repeatable. |
| `--plugin` | `<plugin>` | `container-network-vmnet` | Network plugin to use. |
| `--subnet` | `<cidr>` | — | IPv4 subnet (e.g. `192.168.100.0/24`). |
| `--subnet-v6` | `<cidr>` | — | IPv6 prefix (e.g. `fd00:1234::/64`). |

```bash
container network create mynet
container network create --subnet 192.168.100.0/24 mynet
container network create --internal isolated
```

---

### `container network delete (rm)`

Delete one or more networks. **Alias:** `rm`.

```bash
container network delete [-a] [<network-names> ...]
container network rm     [-a] [<network-names> ...]
```

**Arguments:** `<network-names>` (zero or more; nothing deleted without names unless `-a`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Delete all networks. |

```bash
container network delete mynet
container network rm net1 net2
container network delete --all
```

---

### `container network list (ls)`

List user-defined networks. **Alias:** `ls`.

```bash
container network list [--format <format>] [-q]
container network ls   [--format <format>] [-q]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the network name. |

---

### `container network inspect`

Print detailed info for one or more networks.

```bash
container network inspect <networks> ...
```

**Arguments:** `<networks>` (one or more, required). No options beyond global.

---

### `container network prune`

Remove networks not connected to any containers. Default and system networks are preserved.

```bash
container network prune
```

No arguments, no options beyond global.

---

## Volume

Manage persistent volumes. **Group alias:** `v`. Volumes may be created explicitly or
implicitly (`-v myvol:/path`, or `-v /path` for an anonymous volume).

```bash
container volume <subcommand>
container v       <subcommand>
```

Subcommands: `create`, `delete`/`rm`, `list`/`ls`, `inspect`, `prune`.

---

### `container volume create`

Create a named volume.

```bash
container volume create [--label <label> ...] [--opt <opt> ...] [-s <size>] <name>
```

**Arguments:** `<name>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--label` | `<key=value>` | — | Volume metadata. Repeatable. |
| `--opt` | `<key=value>` | — | Driver-specific option. Repeatable. |
| `-s` | `<size>` | — | Volume size in bytes; optional `K`/`M`/`G`/`T`/`P` suffix. Takes precedence over `--opt size=`. |

**Driver options** (`--opt key=value`, default `local` driver):

- `size=<value>` — volume size (unit suffixes as above; min 1 MiB). Equivalent to `-s`; `-s` wins if both set.
- `journal=<mode>[:<size>]` — ext4 journaling. `<mode>` ∈ `ordered` (metadata only, data-before-metadata; kernel default), `writeback` (metadata only, no data ordering; fastest, least safe), `journal` (metadata + data; safest). Optional `:<size>` sets the journal size.

```bash
container volume create --opt journal=ordered myvol
container volume create --opt journal=writeback:64m myvol
container volume create --opt journal=journal --opt size=10g myvol
container volume create -s 5G data
```

**Anonymous volumes:** auto-created with `-v /path` or `--mount type=volume,dst=/path` (UUID
name `anon-…`). Unlike Docker, they do **not** auto-clean with `--rm` — delete manually.

```bash
container run -v /data alpine
container volume list
# Inspect the exact volume created for this workload, back up needed data, then:
# container volume rm EXACT_REVIEWED_VOLUME_NAME
```

---

### `container volume delete (rm)`

Delete one or more volumes. Volumes in use (by running or stopped containers) cannot be deleted.
**Alias:** `rm`.

```bash
container volume delete [-a] [<names> ...]
container volume rm     [-a] [<names> ...]
```

**Arguments:** `<names>` (zero or more; nothing deleted without names unless `-a`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Delete all volumes. |

```bash
container volume delete myvol
container volume delete vol1 vol2 vol3
container volume delete --all
```

---

### `container volume list (ls)`

List volumes. **Alias:** `ls`.

```bash
container volume list [--format <format>] [-q]
container volume ls   [--format <format>] [-q]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the volume name. |

---

### `container volume inspect`

Print detailed info for one or more volumes as JSON.

```bash
container volume inspect <names> ...
```

**Arguments:** `<names>` (one or more, required). No options beyond global.

---

### `container volume prune`

Remove all volumes with no container references; reports disk space reclaimed.

```bash
container volume prune
```

No arguments, no options beyond global.
