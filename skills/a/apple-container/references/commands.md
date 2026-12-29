# `container` — CLI Command Reference

> Reference scope: this imported guide mixes release-era and later branch documentation; its `1.0.0+` annotations are not verified introduction versions. Match the installed `container --version` and subcommand `--help` to the same upstream release tag before using flags or defaults. Current branch documentation can describe unreleased behavior. No container runtime was executed for this static review.

Apple's `container` CLI (repo `apple/container`), invoked as `container ...` on Apple-silicon
macOS. Flags, defaults, aliases, and behavior come from the swift-argument-parser declarations
in `Sources/ContainerCommands/` (source of truth) and `docs/command-reference.md`. On conflicts,
compare the installed help and source at its exact release tag; do not substitute main-branch
syntax for an installed release.

Not Docker. The CLI is deliberately Docker-like, but flags, defaults, and daemon model differ —
do not assume Docker behavior carries over. Every container runs in its own lightweight VM;
a shared per-user API server and helpers run under `launchd`, with a runtime helper per
container. Registry is the top-level `container registry` group; help headings are not command
namespaces.

**Conventions:** `—` in a Default column means no default (unset/optional); "flag" in a Value
column means a boolean switch; `[env: NAME]` marks an environment-variable fallback.
Availability varies by macOS version, called out inline in the detail files.

**Version:** this reference tracks the **1.0.0** release. Items marked *(1.0.0+)* were added
after 0.7.1 — `container cp`, `container export`, `container prune`, `container image prune`,
`container registry list`, `container system version`, and the whole `container machine` group
(on 0.7.1 the `registry` group had only `login`/`logout`). Run `container <group> --help` to
confirm what your installed build supports.

This file is the index and the rules that apply everywhere. Exhaustive per-command flag tables
and examples live in the detail files listed at the end — open the matching one before running
an unfamiliar command.

## Global

Root command: `container` — "A container platform for macOS".

```bash
container [--debug] [--version] [-h|--help] <command> [<args> ...]
```

- `--debug` (flag, default `false`): debug output on essentially every subcommand (composed via
  `Flags.Logging`), so detail tables omit it. `[env: CONTAINER_DEBUG]` — setting the env var to
  any value also enables it. **There is no global `-d`**; `--debug` is long-only and `-d` is
  `--detach` on `run`/`create`/`exec`/`machine run`.
- `--version`: print CLI version (`container CLI version …`) and exit. `-h, --help`: help; on the bare root it is augmented
  with a `PLUGINS:` section.
- The CLI refuses to run under Rosetta translation (exits telling you to disable Rosetta in your
  terminal). Apple silicon only.
- Most commands talk to the background API server. If it is not running you get an "XPC
  connection error" hint: *"Ensure container system service has been started with
  `container system start`."* Run `container system start` first.

### Command groups and aliases

Top-level help groups subcommands as **Container** (lifecycle), **Image** (`build`, `image`,
`registry`), **Machine**, **Volume**, and **Other** (`builder`, `network`, `system`).

| Group | Alias | Note |
|-------|-------|------|
| `container image` | `i` | Plural `images` is only the help header, not a command (`container images` errors "plugin not found"). |
| `container registry` | `r` | Nested under the Image help group, invoked top-level. |
| `container machine` | `m` | 1.0.0+ group. |
| `container volume` | `v` | |
| `container network` | `n` | **macOS 26+ only** (absent on macOS 15). |
| `container system` | `s` | |
| `container builder` | (none) | |

### Plugin passthrough

An unrecognized first argument not starting with `-` is a **plugin invocation**: the CLI looks
for an executable named `container-<arg>` and `execvp`s into it with all remaining arguments
(e.g. `container myplugin --flag arg` execs `container-myplugin --flag arg`).

- Search order: user plugins dir under the install root, the app bundle's `plugins/`, then
  `<install-root>/libexec/container/plugins/`. Only plugins whose config declares `isCLI` are
  eligible.
- Requires system services running (the loader queries the API server); otherwise *"Plugins are
  unavailable. Start the container system services and retry: `container system start`."*
- No match: *"Plugin 'container-<arg>' not found."* with searched paths. An unknown token
  starting with `-` yields *"unknown option '…'"*; an empty token *"unknown argument '…'"*.
- `SIGINT`/`SIGTERM` handlers are reset to default before exec so the plugin manages its signals.

## Patterns repeated across commands

Detail tables give each command's exact set; these defaults recur and their exceptions matter:

- **List format:** `--format json|table|yaml|toml`, default `table`, often with `-q/--quiet`
  for IDs/names only. Exceptions: `system property list` is `json|toml` default `toml`;
  `machine list` is `json|table` only.
- **Registry scheme:** `--scheme http|https|auto`, default `auto` on run/create, image
  pull/push, registry login, and machine create; for run/create, `auto` is documented as
  `http` for loopback / RFC-1918 / internal-DNS hosts, else `https`.
- **Platform selection:** `--platform os/arch[/variant]` takes precedence over `--os`/`--arch`.
  `[env: CONTAINER_DEFAULT_PLATFORM]` is documented for run/create, build, and image
  pull/push/save; check the detail table for other commands.
- **Progress:** `--progress auto|none|ansi|plain|color`, default `auto` — except `build`, whose
  values are `auto|plain|tty`.
- **Downloads:** `--max-concurrent-downloads`, default `3` (run/create, image pull, machine
  create; not image push).
- **DNS flags** (`--dns`, `--dns-domain`, `--dns-option`, `--dns-search`, repeatable where noted)
  recur on run/create, build, and builder start. On run/create, `--no-dns` conflicts with any
  `--dns*` flag.
- **Delete/list guards:** several `delete`/`stop`/`kill` commands take zero or more IDs and do
  nothing without IDs unless `-a/--all`; `image delete` instead requires exactly one of explicit
  images or `--all`.

## Container lifecycle

Shared flag groups (full tables in `references/commands-lifecycle.md`): **Process** (`run`/`create`/`exec`:
`-e/--env`, `--env-file`, `--gid`, `-i`, `-t`, `-u/--user`, `--uid`, `-w/--workdir/--cwd`,
`--ulimit`), **Resource** (`-c/--cpus`, `-m/--memory`), **Management** (`run`/`create`: arch,
capabilities, detach, DNS, entrypoint, init, kernel, labels, mounts, name, network, ports,
platform, read-only, `--rm`, Rosetta, runtime, SSH forwarding, shm, tmpfs, volumes,
virtualization), plus Registry/Progress/Image-fetch above.

| Command | Shape | Key facts |
|---|---|---|
| `run` | `container run [<options>] <image> [<args> ...]` | Foreground; stdin closed unless `-i`; args after image forwarded verbatim; Ctrl-C 3× force-exits non-detached non-TTY; error deletes the partial container. |
| `create` | `container create [<options>] <image> [<args> ...]` | Same flags as `run`, left stopped; then `container start <id>`. |
| `exec` | `container exec [-d] [<process options>] <id> <args> ...` | Running container; full Process group including `--ulimit`. |
| `start` | `container start [-a] [-i] <id>` | `-a` attach stdout/stderr, `-i` stdin; neither = detached. |
| `stop` | `container stop [-a] [-s <signal>] [-t <seconds>] [<ids> ...]` | Graceful signal (server default `SIGTERM`), `SIGKILL` after `-t` (default 5). |
| `kill` | `container kill [-a] [-s <signal>] [<ids> ...]` | Immediate signal, default `KILL`; no graceful shutdown. |
| `delete`/`rm` | `container delete [-a] [-f] [<ids> ...]` | Running containers need `-f/--force`. |
| `list`/`ls` | `container list [-a] [--format <f>] [-q]` | Running only unless `-a`. |
| `logs` | `container logs [--boot] [-f] [-n <n>] <id>` | `-n` is short-only (no `--lines`); omit for all. |
| `inspect` | `container inspect <ids> ...` | Pretty JSON; duplicates de-duplicated; missing ID errors. |
| `stats` | `container stats [--format <f>] [--no-stream] [<ids> ...]` | Streaming like `top`; non-`table` format implies one snapshot; all running if no IDs. |
| `copy`/`cp` *(1.0.0+)* | `container cp <source> <destination>` | Running container; exactly one side is `container_id:path`. |
| `export` *(1.0.0+)* | `container export [-o <output>] <id>` | Container **must be stopped** (`invalidState` otherwise); tar to stdout if no `-o`. |
| `prune` *(1.0.0+)* | `container prune` | Removes **stopped** containers, prints space freed; distinct from image/volume prune. |

## Images, registry, builder

| Command | Shape | Key facts |
|---|---|---|
| `build` | `container build [<options>] [<context-dir>]` | BuildKit in an isolated builder container; context default `.`; `Dockerfile` then `Containerfile` fallback; builder defaults 2 CPUs / `2048MB`; `--secret`, `--target`, hidden `--cache-in/out`, `--vsock-port 8088`. |
| `image pull` | `container image pull [options] <reference>` | Arch/os/platform, scheme, progress, max-downloads. |
| `image push` | `container image push [options] <reference>` | Like pull minus max-downloads; prints final reference. |
| `image tag` | `container image tag <source> <target>` | Original unchanged; prints normalized target. |
| `image save` | `container image save [options] <references> ...` | OCI tar; stdout if no `-o` (reference list then goes to stderr); every reference/platform must resolve. |
| `image load` | `container image load [-i <input>] [-f]` | Stdin if no `-i`; `-f` loads despite invalid members — inspect provenance/integrity first, do not bypass validation casually; missing input file exits 1. |
| `image inspect` | `container image inspect <images> ...` | Pretty JSON; infra images (builder/vminit) filtered out. |
| `image list`/`ls` | `container image list [--format <f>] [-q] [-v]` | `-q`/`-v` mutually exclusive; infra hidden; sorted by reference; verbose = one row per platform variant. |
| `image delete`/`rm` | `container image delete [-a] [-f] [<images> ...]` | Exactly one of images or `--all`; `-f` ignores not-found; infra skipped; orphaned blobs GC'd. |
| `image prune` *(1.0.0+)* | `container image prune [-a]` | Default dangling (untagged) only; `-a` every image not referenced by a container. |
| `registry login` | `container registry login [--scheme <s>] [--password-stdin] [-u <user>] <server>` | Credentials in macOS keychain; `--password-stdin` requires `--username`; otherwise prompts; pings registry (retrying 5xx), logs *"Login succeeded"*. |
| `registry logout` | `container registry logout <registry>` | Removes stored credentials. |
| `registry list`/`ls` *(1.0.0+)* | `container registry list [--format <f>] [-q]` | Columns `HOSTNAME`, `USERNAME`, `MODIFIED`, `CREATED` (ISO-8601). No `registry default` command exists. |
| `builder start` | `container builder start [-c <cpus>] [-m <memory>] [dns flags]` | Defaults 2 CPUs / `2048MB`. |
| `builder status` | `container builder status [--format <f>] [-q]` | Prints `builder is not running` (empty with `-q`) when stopped. |
| `builder stop` | `container builder stop` | No options beyond global. |
| `builder delete`/`rm` | `container builder delete [-f]` | Running builder needs `-f`. |

## System, network, volume

A deeper guide to the `config.toml`/property schema, DNS, default-kernel selection, and data
locations lives in `references/configuration.md`; `references/commands-system.md` documents the CLI surface.

| Command | Shape | Key facts |
|---|---|---|
| `system start` | `container system start [-a <app-root>] [--install-root <p>] [--log-root <p>] [--enable-kernel-install \| --disable-kernel-install] [--timeout <s>]` | Starts apiserver + services; kernel-install omitted = prompt; `--log-root` = file-only logs (then `system logs` shows nothing), no aggregation/rotation, diagnostics only. |
| `system stop` | `container system stop [-p <prefix>]` | Deregisters from launchd; prefix default `com.apple.container.`. |
| `system status` | `container system status [-p <prefix>] [--format <f>]` | Health check to API server. |
| `system version` *(1.0.0+)* | `container system version [--format <f>]` | Columns `COMPONENT`/`VERSION`/`BUILD`/`COMMIT`; apiserver row when reachable. Top-level `--version` exists in all versions. |
| `system logs` | `container system logs [-f] [--last <period>]` | `--last` default `5m`, format `<number>[m\|h\|d]`, bare number = seconds. |
| `system df` | `container system df [--format <f>]` | Images/containers/volumes: total, active, size, reclaimable. |
| `system dns create/delete/list` | `sudo container system dns create [--localhost <ip>] <domain>` | Create/delete need administrator privileges; delete alias `rm`, list alias `ls` with `--format`/`-q`. |
| `system kernel set` | `container system kernel set [--arch amd64\|arm64] [--binary <p>] [--force] [--recommended] [--tar <tar>]` | `--recommended` downloads the default kernel and takes precedence over all other flags; `--tar` is a path or remote URL. |
| `system property list`/`ls` | `container system property list [--format json\|toml]` | Default `toml`. |
| `network …` (macOS 26+) | `create/delete/list/inspect/prune` | On macOS 15 the group is absent, single default subnet only. Create: `--internal`, `--label`, `--option`, `--plugin` (default `container-network-vmnet`), `--subnet`, `--subnet-v6`. Prune preserves default/system networks. |
| `volume create` | `container volume create [--label …] [--opt …] [-s <size>] <name>` | `-s` beats `--opt size=` (min 1 MiB); `--opt journal=ordered\|writeback\|journal[:<size>]` ext4 modes. |
| `volume delete`/`list`/`inspect`/`prune` | `container volume delete [-a] [<names> ...]` etc. | In-use volumes (running or stopped containers) cannot be deleted; prune removes unreferenced, reports reclaimed. |
| Anonymous volumes | `container run -v /data …` | Auto-created (`anon-…` UUID); unlike Docker they do **not** auto-clean with `--rm` — inspect, back up, delete manually by exact name. |

## Machine *(1.0.0+ group)*

Persistent Linux environments, distinct from ordinary per-container VMs. Commands taking an
optional machine ID use the **default** machine when omitted; config changes to a running
machine take effect after stop + restart.

| Command | Shape | Key facts |
|---|---|---|
| `machine create` | `container machine create [<options>] <image>` | Boots unless `--no-boot`; `--name`, `--set-default`, `--cpus`, `--memory` (default half of system memory), `--home-mount ro\|rw\|none` (default `rw`), `--virtualization` (M3+, macOS 15+, kernel `CONFIG_KVM=y`), `--kernel`, arch/os/platform, scheme/progress/downloads. |
| `machine run` | `container machine run [<options>] [<executable>] [<args> ...]` | Boots if needed; no command = interactive login shell; host-matching user unless `--root`; `-n`, `-d`, Process subset (env/env-file/gid/interactive/tty/user/uid/workdir). |
| `machine set` | `container machine set [-n <name>] <setting> ...` | `cpus=`, `memory=`, `home-mount=`, `virtualization=`, `kernel=` (empty clears override); applied after restart. |
| `machine set-default` | `container machine set-default <id>` | |
| `machine list`/`ls` | `container machine list [--format json\|table] [-q]` | Default marked in `DEFAULT` column. |
| `machine inspect` | `container machine inspect [<id>]` | JSON; default machine if omitted. |
| `machine logs` | `container machine logs [--boot] [-f] [-n <n>] [<id>]` | `-n` short-only. |
| `machine stop` | `container machine stop [<id>]` | Default machine if omitted. |
| `machine delete`/`rm` | `container machine delete <id>` | Stops first if running; if it was default, set a new one. |

## Operational boundaries

See the root skill operational boundaries before executing recipes: verify trusted images and
kernels, avoid secret environment output and build args, use HTTPS and explicit loopback
bindings, restrict host mounts and agent forwarding, and inventory exact resources before
cleanup. Machines share substantially more host access than ordinary containers.

## Detail Files

Open with `muse.read` before using a command's full flag set:

- `references/commands-lifecycle.md` — shared Process/Resource/Management/Registry/Progress/
  Image-fetch flag tables and run/create/exec/start/stop/kill/delete/list/logs/inspect/stats/
  cp/export/prune, with examples. Open for any container-lifecycle flag or default.
- `references/commands-images.md` — build, image pull/push/tag/save/load/inspect/list/delete/
  prune, registry login/logout/list, builder start/status/stop/delete, with examples. Open for
  image, registry, or builder flags.
- `references/commands-system.md` — system start/stop/status/version/logs/df/dns/kernel/
  property, network (macOS 26+), and volume commands incl. journal modes and anonymous volumes.
  Open for system, network, or volume flags.
- `references/commands-machine.md` — machine create/run/set/set-default/list/inspect/logs/stop/
  delete. Open for any machine flag, setting, or default.
- `references/configuration.md` — `config.toml`/property schema, DNS, default-kernel selection,
  and data locations behind the `system` commands.
