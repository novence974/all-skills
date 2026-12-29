# `container` — Images, registry, and builder — full flag tables

Detail file for `commands.md`: build, image pull/push/tag/save/load/inspect/list/delete/prune, registry login/logout/list, and builder start/status/stop/delete. The scope/version warning in `commands.md` applies here — match flags and defaults to the installed `container --version` and `--help` at the same upstream release tag; `1.0.0+` annotations are not verified introduction versions.

## Images

### `container build`

Build an OCI image from a local context using BuildKit (in an isolated builder container).
When `-f` is not given, looks for `Dockerfile`, then falls back to `Containerfile`.

```bash
container build [<options>] [<context-dir>]
```

**Arguments:** `<context-dir>` (default `.`).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --arch` | `<value>` | host arch (e.g. `arm64`) | Add an architecture to the build (comma-separated and/or repeatable). |
| `--build-arg` | `<key=val>` | — | Build-time variable. Repeatable. |
| `--cache-in` | `<value>` | — | (Hidden/advanced) BuildKit cache import. Repeatable. |
| `--cache-out` | `<value>` | — | (Hidden/advanced) BuildKit cache export. Repeatable. |
| `-c, --cpus` | `<n>` | `2` | CPUs for the builder container. |
| `--dns` | `<ip>` | — | DNS nameserver IP for the build. Repeatable. |
| `--dns-domain` | `<domain>` | — | Default DNS domain. |
| `--dns-option` | `<option>` | — | DNS option. Repeatable. |
| `--dns-search` | `<domain>` | — | DNS search domain. Repeatable. |
| `-f, --file` | `<path>` | `Dockerfile`→`Containerfile` | Path to the Dockerfile/Containerfile. |
| `-l, --label` | `<key=val>` | — | Set a label. Repeatable. |
| `-m, --memory` | `<size>` | `2048MB` | Builder container memory; optional `K`/`M`/`G`/`T`/`P` suffix. |
| `--no-cache` | flag | `false` | Do not use the build cache. |
| `-o, --output` | `<value>` | `type=oci` | Output config (`type=<oci\|tar\|local>[,dest=]`). |
| `--os` | `<value>` | `linux` | Add an OS to the build (comma-separated and/or repeatable). |
| `--platform` | `<platform>` | — | Add a platform (`os/arch[/variant]`); precedence over `--os`/`--arch`. `[env: CONTAINER_DEFAULT_PLATFORM]` |
| `--progress` | `auto\|plain\|tty` | `auto` | Build progress type. (Note the values differ from the pull/push progress set.) |
| `--pull` | flag | `false` | Pull the latest base image. |
| `-q, --quiet` | flag | `false` | Suppress build output. |
| `--secret` | `id=<key>,...` | — | Build secret (`id=<key>[,env=<ENV_VAR>\|,src=<local/path>]`). Repeatable. |
| `-t, --tag` | `<name>` | — | Name/tag for the built image. Repeatable. |
| `--target` | `<stage>` | `""` | Target build stage. |
| `--vsock-port` | `<port>` | `8088` | Builder shim vsock port. |

```bash
container build -t my-app:latest .
container build -f docker/Dockerfile.prod -t my-app:prod .
container build --build-arg NODE_VERSION=18 -t my-app .
container build --target production --no-cache -t my-app:prod .
container build -t my-app:latest -t my-app:v1.0.0 .
```

---

### `container image` group

Manage images. **Alias:** `i`. (The plural `images` is only the help section header, not a
command — `container images` errors with "plugin not found".)

```bash
container image <subcommand>
container i     <subcommand>
```

Subcommands: `pull`, `push`, `tag`, `save`, `load`, `inspect`, `list`/`ls`, `delete`/`rm`, `prune`.

---

### `container image pull`

Pull an image from a registry.

```bash
container image pull [--scheme <scheme>] [--progress <type>] [--max-concurrent-downloads <n>] [-a <arch>] [--os <os>] [--platform <platform>] <reference>
```

**Arguments:** `<reference>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --arch` | `<arch>` | — | Limit to the specified architecture. |
| `--os` | `<os>` | — | Limit to the specified OS. |
| `--platform` | `<platform>` | — | Limit to platform (`os/arch[/variant]`); precedence over `--os`/`--arch`. `[env: CONTAINER_DEFAULT_PLATFORM]` |
| `--scheme` | `http\|https\|auto` | `auto` | Registry connection scheme. |
| `--progress` | `auto\|none\|ansi\|plain\|color` | `auto` | Progress type. |
| `--max-concurrent-downloads` | `<n>` | `3` | Max concurrent blob downloads. |

```bash
container image pull docker.io/library/alpine:latest
container image pull --platform linux/arm64 ubuntu:24.04
container image pull --scheme http --max-concurrent-downloads 6 registry.local:5000/myapp:dev
```

---

### `container image push`

Push an image to a registry. Same as `pull` **minus** `--max-concurrent-downloads`.

```bash
container image push [--scheme <scheme>] [--progress <type>] [-a <arch>] [--os <os>] [--platform <platform>] <reference>
```

**Arguments:** `<reference>` (required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --arch` | `<arch>` | — | Limit to architecture. |
| `--os` | `<os>` | — | Limit to OS. |
| `--platform` | `<platform>` | — | Limit to platform; precedence over `--os`/`--arch`. `[env: CONTAINER_DEFAULT_PLATFORM]` |
| `--scheme` | `http\|https\|auto` | `auto` | Registry connection scheme. |
| `--progress` | `auto\|none\|ansi\|plain\|color` | `auto` | Progress type. |

On success the final image reference is printed to stdout.

```bash
container image push registry.local:5000/myapp:1.0.0
container image push --platform linux/amd64 docker.io/me/tool:latest
```

---

### `container image tag`

Add a new reference to an existing image. Original reference is unchanged.

```bash
container image tag <source> <target>
```

**Arguments:** `<source>` (`image-name[:tag]`), `<target>` (new reference). No options beyond global. On success the normalized target is printed.

```bash
container image tag alpine:latest myregistry.local/alpine:pinned
container image tag ubuntu:24.04 ubuntu:lts
```

---

### `container image save`

Save one or more images as an OCI-compatible tar archive. Streams to **stdout** if `-o` omitted.

```bash
container image save [-a <arch>] [--os <os>] [-o <output>] [--platform <platform>] <references> ...
```

**Arguments:** `<references>` (one or more, required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --arch` | `<arch>` | — | Architecture for the saved image. |
| `--os` | `<os>` | — | OS for the saved image. |
| `-o, --output` | `<path>` | stdout | Pathname for the saved tar (resolved to absolute). |
| `--platform` | `<platform>` | — | Platform (`os/arch[/variant]`); precedence over `--os`/`--arch`. `[env: CONTAINER_DEFAULT_PLATFORM]` |

Every reference must resolve; if a platform is resolved, each image must contain content for it
(else it errors listing available platforms). Without `-o`, the tar goes to stdout and the saved
reference list is written to stderr (so it doesn't corrupt the stream).

```bash
container image save -o images.tar alpine:latest ubuntu:24.04
container image save --platform linux/arm64 -o app-arm64.tar myapp:1.0
container image save alpine:latest > alpine.tar
```

---

### `container image load`

Load images from an OCI tar archive. Reads **stdin** if `-i` omitted.

```bash
container image load [-i <input>] [-f]
```

No positional arguments.

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-i, --input` | `<path>` | stdin | Path to the tar archive (resolved to absolute). |
| `-f, --force` | flag | `false` | Load even if the archive contains invalid member files. |

If `--input` names a missing file, the command logs an error and exits `1`. Loaded references
are printed to stdout; rejected members are warned.

```bash
container image load -i images.tar
container image load --input trusted-archive.tar
# Inspect provenance and integrity first; do not bypass validation with --force.
cat alpine.tar | container image load
```

---

### `container image inspect`

Print detailed image info as pretty JSON.

```bash
container image inspect <images> ...
```

**Arguments:** `<images>` (one or more, required). Duplicates de-duplicated; a missing image
errors. Infra images (builder / vminit) are filtered out. No options beyond global.

```bash
container image inspect alpine:latest
container image inspect alpine:latest ubuntu:24.04
```

---

### `container image list (ls)`

List local images. **Alias:** `ls`.

```bash
container image list [--format <format>] [-q] [-v]
container image ls   [--format <format>] [-q] [-v]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the image name. |
| `-v, --verbose` | flag | `false` | Verbose (one row per platform variant). |

`-q` and `-v` are mutually exclusive (error if both). Infra images are always hidden; results
sorted by reference. Verbose columns: `NAME`, `TAG`, `INDEX DIGEST`, `OS`, `ARCH`, `VARIANT`,
`FULL SIZE`, `CREATED`, `MANIFEST DIGEST`.

```bash
container image list
container image ls --format json
container image ls -q
container image list --verbose
```

---

### `container image delete (rm)`

Delete one or more images. **Alias:** `rm`.

```bash
container image delete [-a] [-f] [<images> ...]
container image rm     [-a] [-f] [<images> ...]
```

**Arguments:** `<images>` (zero or more).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Delete all images. |
| `-f, --force` | flag | `false` | Ignore "not found" errors. |

Exactly one of explicit images **or** `--all` must be supplied (supplying both, or neither,
errors). Infra images skipped; orphaned blobs are GC'd afterward and reclaimed space is logged.

```bash
container image delete alpine:latest
container image rm --all
container image delete --force ghost:missing alpine:latest
```

---

### `container image prune`

> **⚠️ Requires 1.0.0+** (added after 0.7.1).

Remove unused images to reclaim space. Default removes only **dangling** (untagged) images;
`-a` removes every image not referenced by any container.

```bash
container image prune [-a]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-a, --all` | flag | `false` | Remove all unused images, not just dangling ones. |

```bash
container image prune
container image prune --all
```

---

## Registry

Manage registry logins. **Group alias:** `r`. Invoked as the top-level `container registry` group. Credentials are
stored in the macOS keychain.

> Note: source declares only `login`, `logout`, and `list`. There is **no** `registry default`
> get/set command in the current source (despite occasional mentions of "default registry"
> elsewhere — that concept lives in system configuration, not this group).

```bash
container registry <subcommand>
container r         <subcommand>
```

---

### `container registry login`

Authenticate with a registry; credentials are saved to the keychain for reuse.

```bash
container registry login [--scheme <scheme>] [--password-stdin] [-u <username>] <server>
```

**Arguments:** `<server>` (registry server name, required).

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--scheme` | `http\|https\|auto` | `auto` | Registry connection scheme. |
| `--password-stdin` | flag | `false` | Read the password from stdin. **Requires `--username`.** |
| `-u, --username` | `<username>` | `""` | Registry username. |

Behavior: `--password-stdin` without `--username` errors (*"must provide --username with
--password-stdin"*). With no username supplied, prompts interactively for username; with no
password, prompts interactively. On success it pings the registry (retrying on 5xx) and stores
the credentials, logging *"Login succeeded"*.

```bash
container registry login registry.example.com                 # prompts for user + password
container registry login -u alice ghcr.io                      # prompts for password only
printf '%s\n' "$TOKEN" | container registry login --scheme https -u alice --password-stdin ghcr.io
container registry login --scheme http localhost:5000
```

---

### `container registry logout`

Log out, removing stored credentials for the registry.

```bash
container registry logout <registry>
```

**Arguments:** `<registry>` (required). No options beyond global.

```bash
container registry logout ghcr.io
container r logout registry.example.com
```

---

### `container registry list (ls)`

> **⚠️ Requires 1.0.0+** (added after 0.7.1). On 0.7.1 the `registry` group had only
> `login`/`logout`.

List saved registry logins. **Alias:** `ls`.

```bash
container registry list [--format <format>] [-q]
container r ls          [--format <format>] [-q]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the registry hostname. |

Table columns: `HOSTNAME`, `USERNAME`, `MODIFIED`, `CREATED` (ISO-8601 dates).

```bash
container registry list
container registry list --format json
container registry ls -q
```

---

## Builder

Manage the BuildKit-based builder container used by `container build`. **No group alias.**

```bash
container builder <subcommand>
```

Subcommands: `start`, `status`, `stop`, `delete`/`rm`.

---

### `container builder start`

Start the BuildKit builder container.

```bash
container builder start [-c <cpus>] [-m <memory>] [--dns <ip> ...] [--dns-domain <domain>] [--dns-option <option> ...] [--dns-search <domain> ...]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-c, --cpus` | `<n>` | `2` | CPUs for the builder container. |
| `-m, --memory` | `<size>` | `2048MB` | Builder memory; optional `K`/`M`/`G`/`T`/`P` suffix. |
| `--dns` | `<ip>` | — | DNS nameserver IP. Repeatable. |
| `--dns-domain` | `<domain>` | — | Default DNS domain. |
| `--dns-option` | `<option>` | — | DNS option. Repeatable. |
| `--dns-search` | `<domain>` | — | DNS search domain. Repeatable. |

```bash
container builder start
container builder start -c 4 -m 4G
```

---

### `container builder status`

Show the builder's status.

```bash
container builder status [--format <format>] [-q]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `--format` | `json\|table\|yaml\|toml` | `table` | Output format. |
| `-q, --quiet` | flag | `false` | Only output the container ID. |

When the builder is not running, table output prints `builder is not running` (or empty with `-q`).

---

### `container builder stop`

Stop the builder container.

```bash
container builder stop
```

No arguments, no options beyond global.

---

### `container builder delete (rm)`

Delete the builder container. **Alias:** `rm`.

```bash
container builder delete [-f]
container builder rm     [-f]
```

| Flag | Value | Default | Description |
|------|-------|---------|-------------|
| `-f, --force` | flag | `false` | Delete even if the builder is running (else it errors: *"BuildKit container is not stopped, use --force to override"*). |
