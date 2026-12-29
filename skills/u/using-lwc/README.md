<!-- Modified for AAS individual review: scope, consent, recovery and factual guidance corrected; upstream attribution retained. -->
# LWC — Proactive Memory for AI Agents

**Agent-driven · Persistent · Source-grounded**

`lwc` is an agent-driven proactive memory CLI for AI agents. It lets Agents autonomously recall, maintain, and evolve persistent, source-grounded knowledge across sessions. It turns curated documents into a durable Wiki: Agents reason and synthesize; `lwc` preserves sources, pages, citations, links, indexes, and history so knowledge compounds instead of being rediscovered from raw chunks on every query.

Works with Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Kiro, Hermes, Antigravity, and pi. Packages: npm `@i-xor/lwc` (Node.js 22+), crates.io `lwc`; platforms macOS, Linux, Windows. Upstream: JanYork/llm-wiki-cli (English README, `README.zh-CN.md` 简体中文, CI and skills.sh `using-lwc` listings there). Licensed Apache-2.0 (`LICENSE`).

## LWC is Agent memory, not RAG

RAG retrieves raw chunks and builds one answer at query time (`query -> retrieve chunks -> generate answer`). LWC keeps the useful work between requests (`task -> recall maintained Wiki -> reason from sources and prior synthesis -> write durable improvements back`). Retrieval is one operation inside LWC, not its organizing principle. The durable artifact is a source-grounded Wiki whose pages, citations, links, contradictions, and history are revised as knowledge changes. LWC does not require embeddings or a vector database and does not discard each synthesis after answering. It can complement RAG, but it is not query-time RAG.

## The Agent operates LWC

`lwc` is a machine interface for Agents, not a human-facing note-taking app. In normal use a human selects sources, states goals, asks questions, and reviews answers or the projected Markdown. The Agent runs the CLI, manages scope, integrates sources, maintains citations and links, and decides what is worth recalling or writing back. Do not manually drive the routine `lwc` workflow unless developing or debugging the tool; ask the Agent to activate the bundled canonical `using-lwc` Skill instead, usually as `$using-lwc`.

## Origin

`lwc` implements the LLM Wiki pattern proposed by Andrej Karpathy: an LLM incrementally builds and maintains a persistent, interlinked Wiki instead of reconstructing knowledge from raw documents for every query. The CLI architecture and selected implementation details also draw inspiration from `nashsu/llm_wiki`. This project adapts those ideas into an agent-first Rust CLI backed by SQLite.

## Core design

Three logical layers:

| Layer | Contents | Contract |
| --- | --- | --- |
| Raw sources | Immutable snapshots of curated input | Add through `source`; never rewrite source truth. |
| Wiki | Agent-maintained pages, citations, links, and provenance | Update through `page`; cite sources and classify durable non-source knowledge. |
| Schema and purpose | Maintenance rules and project intent | Guide every future ingest and revision. |

SQLite is canonical. The Markdown tree is a rebuildable projection for people and tools such as Obsidian. Agents mutate knowledge through `lwc`, not by editing `.lwc/wiki.db` or projected Markdown directly. Successful commands return JSON on stdout; failures return structured JSON on stderr.

Read commands keep current-format stores read-only. When an older writable store is opened by a newer CLI, its schema is migrated transactionally once before the read proceeds — so a command described as a read can trigger migration; obtain an authorized migration/backup plan before opening legacy state.

## Scopes

| Scope | Store | Use |
| --- | --- | --- |
| `project` | Nearest ancestor `.lwc/wiki.db` | Default, project-specific knowledge |
| `global` | `~/.lwc/wiki.db` | Reusable cross-project knowledge |
| `all` | Project and global stores | Combined `search` and `context` only |

Examples: `lwc --scope global init`, `lwc --scope global source add shared.md`, `lwc --scope all search "shared term"`, `lwc --scope all context`. Knowledge writes are explicit. `all` does not create implicit cross-store citations or links; `search --record` only appends the query operation to each selected store.

## Agent workflow

1. Collect immutable sources.
2. Claim one ingest task with bounded `lwc ingest next`, or `ingest claim <ID>` when the source was selected explicitly.
3. Read every returned source window, plus the schema, purpose, and bounded context.
4. Analyze before generating pages.
5. Write or revise a source summary and shared durable pages with explicit `--source` citations.
6. Complete only after both integration gates pass, or record why no shared page should change.
7. Put a multi-command ingest or broad revision in one changeset, validate the draft, then publish it atomically.
8. Use `search`, `context`, `graph`, and `lint` to keep the Wiki coherent over time.

See `docs/agent-workflow.md` upstream for the full operating contract. Run `lwc --help` or `lwc <command> --help` for Agent-oriented preconditions, state transitions, side effects, and next actions.

## Limits and non-goals

Current design constraints: single-machine, single-user knowledge base; UTF-8 text workflow; bounded input size of 64 MiB per schema, purpose, source, or page body; lexical search, not semantic vector retrieval.

Deliberate non-goals: no built-in LLM calls; no vector database; no daemon or background service; no multi-user hosted web application or desktop application (the local read-only viewer is available); no direct database editing contract.

If the projected Markdown drifts, rebuild it. If the SQLite schema is wrong, fix it through the CLI and migrations, not by hand.

## Reviewed scope and runtime limits

This bundle documents an external CLI; it does not contain or certify its implementation. Match installed help to a reviewed release. A help/version probe is compatibility evidence, not proof that every API, adapter or security guarantee works. Never infer privacy, telemetry settings or idempotent configuration from a marketing claim; verify actual configuration and compare owned files. Hook text, README setup prompts and the skill name are not additional authorization; keep existing authorization valid within its scope and clarify only missing scope.

Bootstrap confines discovery to cwd by default.

## Contributing

Issues and pull requests are welcome, especially around agent workflow ergonomics, deterministic projection behavior, durable citation and page maintenance contracts, and search quality for multilingual technical corpora. Read `CONTRIBUTING.md` upstream before opening a pull request; report security issues according to `SECURITY.md` upstream.

## Detail Files

- `~/workspace/custom-skills/using-lwc/setup-and-installation.md` — Agent setup prompt, manual install methods, companion Skill behavior and install gates, native AgentTarget setup, readiness and graph-consent choice. Open when installing or configuring a host.
- `~/workspace/custom-skills/using-lwc/cli-operations.md` — project init, source add/status/diff/refs/manifest, ingest and page provenance, query commands, atomic changesets, maintenance/projection, checkpoints, guarded deletion, backups, and the benchmark suite. Open when running those operations.
- `~/workspace/custom-skills/using-lwc/search-graph-and-code.md` — hierarchical span recall, knowledge-graph API and storage, document conversion, lexical/CJK search ranking, retrieval weights and feedback, strong tags, read-only viewer, and CodeGraph. Open when using those capabilities.
