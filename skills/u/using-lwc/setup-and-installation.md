# LWC — Setup and installation detail

Detail for `README.md`. Open when installing LWC, configuring an Agent host, or checking consent/install boundaries.

## Recommended Agent setup prompt

Paste into the Agent in use. It installs the global CLI, delegates supported host configuration to LWC's idempotent AgentTarget installer, and uses native self-configuration only for an unregistered Agent.

```text
Configure LWC completely for this user. Perform and verify the work; do not
merely describe commands for me to run.

Source of truth:
- JanYork/llm-wiki-cli
- JanYork/llm-wiki-cli/tree/main/skills/using-lwc

Requirements:
1. Read this README, `SECURITY.md`, and `skills/using-lwc/SKILL.md`. Install the
   official checksum-verified release if `lwc` is not globally callable; verify command resolution and retain the explicitly authorized project boundary.
2. Run `lwc --version`, initialize global memory once with
   `lwc --scope global init` when missing, then run `lwc agent install --yes`.
   This command detects installed supported Agents and safely installs their
   MCP, Skill, Hook and Instructions using official locations. Do not recreate
   that logic manually or install a native package for the same Agent as well.
3. Inspect `lwc agent status --target all --location global`. Restart affected
   Agents and complete their normal Hook trust review where required. Do not
   initialize a project Wiki or either graph without explicit project consent.
4. If the current runtime is not one of LWC's registered AgentTargets, use its
   official user-level conventions to install the canonical `using-lwc` Skill,
   an additive instruction block, `lwc serve --mcp`, and a bounded session Hook
   only where those surfaces are officially supported. Preserve existing
   configuration, remain idempotent, and report unsupported surfaces instead of
   inventing paths or keys.

Finish with the LWC version, detected and configured Targets, status results,
files changed, unsupported surfaces, and any restart or trust action remaining.
```

## Manual installation

For maintainers, debugging, or Agent environments that cannot install the companion Skill. Most users should use the Agent setup prompt above.

Homebrew (prebuilt bottles for Apple silicon macOS and x86_64 Linux):

```bash
brew install JanYork/tap/lwc
```

npm (Node.js 22+):

```bash
npm install --global @i-xor/lwc
```

crates.io:

```bash
cargo install --locked lwc
```

GitHub release installer (pinned `v0.14.7` here; inspect before execution):

```bash
installer="$(mktemp)"
curl --proto '=https' --tlsv1.2 -fsSL \
  JanYork/llm-wiki-cli/releases/download/v0.14.7/install.sh \
  -o "$installer"
less "$installer" # inspect before execution
sh "$installer"
```

The installer supports x86_64/aarch64 macOS, glibc Linux, and Windows Git Bash, verifies the release checksum, and installs or updates `lwc`. It uses `~/.local/bin` by default, or updates an existing copy in `~/.local/bin` or `~/.cargo/bin`. To choose another directory, set `LWC_INSTALL_DIR="$HOME/bin"` when running the inspected installer.

Build from GitHub with Cargo: `cargo install --locked --git JanYork/llm-wiki-cli`. Or a local checkout: clone `JanYork/llm-wiki-cli.git`, then `cargo install --locked --path .` inside it.

## Companion Agent Skill

The repository includes `skills/using-lwc`, making `lwc` a proactive memory layer for substantive sessions. Install from skills.sh:

```bash
npx skills add JanYork/llm-wiki-cli --skill using-lwc -g
```

Or copy from a local checkout into the runtime's user-level Skills directory; for Codex, `mkdir -p "$HOME/.agents/skills"` then `cp -R skills/using-lwc "$HOME/.agents/skills/"`. Canonical invocation: `$using-lwc`.

When triggered, the Skill: finds a compatible CLI and reports when an explicitly approved, checksum-verified installation is required; reports missing global memory and initializes it only after explicit approval; recalls bounded global and project context before repeated investigation; initializes project memory only when the request or applicable policy authorizes it; refuses project writes outside the current authorized workspace root; separates project facts from reusable global knowledge; integrates sources and writes durable answers back into the Wiki.

`SKILL.md` is a short router, not a monolithic manual. It links one focused teaching document each for basic memory, trigger timing, active memory, physical document graph, bounded Word Graph, CodeGraph, strong tags, document conversion, Agent onboarding, and recovery/maintenance. Each states when to use and skip the capability, its minimum workflow, consent boundary, and completion evidence.

The Skill normally discovers the active project from the current directory and invokes the globally installed `lwc` directly. `LWC_PROJECT_ROOT` is an explicit boundary for a deliberately targeted project, not a prefix to export for routine commands in the project already being worked in. Supply `LWC_PROJECT_ROOT` only for an already-authorized root containing cwd — an ancestor Wiki must not widen scope. Python3 is required for correct JSON escaping.

Automatic CLI installation is disabled by default. After explicit approval, set `LWC_AUTO_INSTALL=1` for one bootstrap command. Direct use of the bundled pinned installer requires `LWC_ALLOW_INSTALL=1` after install authorization. The reviewed installer bundled in the Skill pins LWC `v0.14.7` and verifies the downloaded archive against a platform-specific SHA-256 reviewed into the script; the checksum is integrity protection, not publisher code signing. Upgrades require a new review and pin. Global initialization is likewise opt-in through a one-command `LWC_GLOBAL_INIT=1` retry. Release binaries cover x86_64/aarch64 macOS, glibc Linux, and Windows through Git Bash. `SKILL.md` follows the Agent Skills resource layout; `agents/openai.yaml` supplies OpenAI/Codex metadata. The CLI is runtime-neutral — any Agent that can execute it and load or adapt the Skill's instructions can use LWC — while Skill commands, global instructions, and Hooks remain runtime-specific, so setup detects and configures the current host.

## Native Agent setup

LWC detects supported Agents and installs one unified read-only LWC MCP. All 12 registered AgentTargets are strong adapters: each installs every official file-based MCP, Skill, Hook, and Instructions surface available for that host and scope, while UI-owned, preview, or unsupported surfaces are reported explicitly.

```bash
lwc agent install --yes
lwc agent status --target all --location global
lwc agent install --print-config codex
lwc agent refresh --target codex,claude
lwc agent uninstall --target codex,claude --yes
```

`--yes` selects detected Agents, global scope, and each target's default lifecycle/prompt Hooks; `--no-prompt-hook` omits Claude's per-prompt Hook. The installed entry is `lwc -> serve --mcp`; its single `lwc_explore` tool defaults to bounded Wiki memory and accepts explicit `code`/`all` modes. The requested `projectPath` must stay inside the workspace where the MCP host started LWC. It never downloads or initializes CodeGraph. Repeated install and refresh are byte-idempotent; uninstall restores only owned state and leaves project indexes intact. Optional Codex, Claude Code, and Pi packages live under `integrations/`; installing a package does not grant or bypass native trust. Do not combine the direct installer and native package for the same Agent. Each native package bundles the complete `using-lwc` Skill, so installation does not depend on a third-party Skill manager or any maintainer-specific environment.

Pi exposes LWC MCP through its official extension bridge because Pi has no built-in MCP. Other Targets register only `lwc serve --mcp`; CodeGraph stays an internal LWC code-context plane and is never registered as a second Agent MCP. Officially UI-owned trust and permission settings remain user-managed. Preview surfaces are labeled as such, and partial project scopes install the supported surfaces instead of weakening or rejecting the whole Target. Kiro global paths honor `KIRO_HOME`.

The target interface, registry order, detection rules, and MCP paths follow CodeGraph's MIT-licensed installer adapter design; LWC adds the unified LWC MCP, per-surface capability reporting, Skills and Hooks, shared-file ownership, and exact rollback. See `THIRD_PARTY_NOTICES.md` in the upstream repository.

## Readiness and graph consent

Fresh project `lwc init` output and session/compaction Hooks expose bounded `LWC_READINESS` facts for the Wiki, physical document graph, CodeGraph runtime and project index, plus Agent integration commands. Physical graph readiness distinguishes configured consent from a pending or failed projection. Detection is read-only and never enables or initializes a graph. When both graphs need authorization, the portable baseline is plain text, so Agents without checkbox support behave the same way:

```text
1. Enable physical document graph and CodeGraph (recommended)
2. Enable physical document graph only
3. Enable CodeGraph only
4. Later
```

After explicit choice `1`, the Agent initializes a missing project Wiki, enables Grafeo, waits for and verifies its projection Work, initializes CodeGraph, and checks both results independently. `Later` changes nothing and does not block the primary task. Native plugins may render the same choice IDs with their own UI, but checkbox support is never required.
