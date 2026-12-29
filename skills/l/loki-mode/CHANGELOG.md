# Changelog

> Review note: Historical upstream release notes. Dates, performance figures
> and product claims below are retained as provenance, not independently
> reproduced validation of this catalog copy.

Loki Mode is a multi-agent workflow skill: give it a PRD and it coordinates
specialized agents through planning, implementation, testing, and review.
This file is the condensed record of how the bundled version got here. The
format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). The bundled
version is **2.35.1 (2026-01-11)**, matching the `VERSION` file; the local
`SKILL.md` is a safety-adapted copy of that historical bundle, so upstream
automation and permission claims below do not override it.

## Upstream design at 2.35.1

What upstream documented at that version; the local safety-adapted
`SKILL.md` governs what actually runs here.

- **37 agent types, dynamically spawned** — not 37 fixed agents (corrected
  2026-01-04). Types span engineering, operations, business, data, product,
  growth, and review swarms; a simple project uses a few agents, a complex
  one many instances. Each agent has one clear goal and narrow scope.
- **RARV cycle** — Reason → Act → Reflect → Verify on every iteration:
  read `.loki/CONTINUITY.md` (working memory, including "Mistakes &
  Learnings"), act with a git checkpoint, update continuity, then run
  tests and retry or roll back to the last good checkpoint on failure.
  One feature at a time (Rule #7): complete, commit, and verify before
  moving on. Never edit `autonomy/run.sh` while it is running (Rule #6).
- **Memory in layers** — CONTINUITY.md every turn; per-agent ledgers,
  handoffs, and learnings under `.loki/memory/`; episodic, semantic, and
  procedural memory with episodic-to-semantic consolidation; permanent
  rules in `.loki/rules/`; cross-project learnings in `~/.loki/learnings/`;
  agent lineage in `.agent/sub-agents/` and `.agent/lineage.json`;
  `autonomy/CONSTITUTION.md` as the behavioural contract.
- **Task queue and recovery** — file-based queue in `.loki/queue/*.json`
  (not TodoWrite) with priorities, retry backoff, dead-letter queue, and
  idempotency keys; per-agent-type circuit breakers; checkpoint recovery
  after rate limits or interruption. The runner is `autonomy/run.sh`
  (`scripts/loki-wrapper.sh` is deprecated); it streams output, serves a
  dashboard at `http://127.0.0.1:57374`, monitors CPU/memory every 5
  minutes and throttles agents over 80%, and waits out rate limits until
  their reset time. With no PRD it auto-detects one or analyzes the
  codebase and generates `.loki/generated-prd.md`. Perpetual mode keeps
  improving until a max-iteration limit, an exact completion-promise text,
  or a user interrupt — it does not stop because the agent says "done".
- **Quality gates** — static analysis before AI review; structured
  subagent dispatch (GOAL / CONSTRAINTS / CONTEXT / OUTPUT FORMAT);
  decision documentation per task; input and output guardrails with
  tripwires that halt execution; blind review plus a devil's-advocate
  reviewer on unanimous approval; debate verification and constitutional
  self-critique for architecture and security changes; spec-first
  development (OpenAPI before code, contract tests); pre/post-tool-use
  hooks; Playwright E2E verification before a UI feature counts as done
  (it cannot detect browser-native alert modals). Gate counts differ
  across releases (14, then 5 categories, then 7), so no single count is
  authoritative. Eleven SDLC testing phases run by default and can each
  be skipped.
- **Orchestration** — direct routing to a specialist for simple tasks,
  supervisor mode for complex ones (10 parallel agents max); narrow scope
  (3–5 steps before human review); confidence-based escalation (retry
  count over 3, payments/auth/PII domains, confidence under 0.6, wall
  time over 3x expected, tokens over 80% of budget); deterministic
  rule-based validation rather than LLM judging; curated context per
  task; fallbacks from stronger to cheaper models; efficiency metrics
  and outcome/efficiency/preference reward signals; agent count scaled
  by task complexity.
- **Model roles** — Opus for planning, architecture, and security only;
  Sonnet is the default for development and functional testing; Haiku
  for unit tests, monitoring, and simple tasks. Extended thinking for
  complex debugging and design.
- **Enterprise features are opt-in and off by default** (since 2.19.1):
  staged autonomy (plan approval before execution), JSONL audit logging,
  blocked commands, parallel-agent limit, and path restrictions.

## Benchmark claims (upstream, January 2026)

Reported by upstream on Claude Opus 4.5; not reproduced here. Generating a
patch is not resolving an issue, and a retried pass is not pass@1.

- HumanEval: 98.17% (161/164) direct; 98.78% (162/164) multi-agent with
  RARV retries (average 1.04 attempts).
- SWE-bench Lite **patch generation only**: 299/300 (99.67%), both direct
  and multi-agent. No resolution rate was reported.
- Tooling for trajectory logging and official-submission preparation was
  added in 2.26.0; the local `SKILL.md` notes the bundled runner is now a
  historical reporting helper.

## How it got here

- **1.0.0–2.0.3 (2025-12-27)** — initial release: agent types, task queue,
  circuit breakers, execution phases, parallel review, deployment guides;
  example PRDs, a 53-test suite, timeout/stuck-agent handling, macOS
  fixes, and split release artifacts for Claude.ai and Claude Code (the
  API-console artifact followed in 2.10.1, 2026-01-01).
- **2.1.0–2.8.1 (2025-12-27 to 2025-12-29)** — autonomous runner with
  auto-resume (`autonomy/run.sh`), streaming output, web dashboard,
  11 SDLC phases, no-PRD codebase analysis, rate-limit waiting, and the
  queue-JSON dashboard fix.
- **2.9.0–2.18.5 (2025-12-31 to 2026-01-04)** — perpetual mode, layered
  memory and CONTINUITY.md, quality control and spec-driven development,
  MCP integration, hooks and Plan Mode, model selection, git checkpoints,
  agent lineage and constitution, the RARV verify step, agent-monitoring
  dashboard, the 37-types correction, and resource monitoring.
- **2.19.0–2.26.0 (2026-01-04 to 2026-01-05)** — benchmark runner and the
  HumanEval/SWE-bench results above, enterprise features (then made
  opt-in), cross-project learnings, competitive analysis, and SWE-bench
  submission support.
- **2.27.0–2.33.0 (2026-01-06 to 2026-01-08)** — research-pattern
  releases: episodic/semantic/procedural memory and anti-sycophancy
  review, ToolOrchestra-style efficiency/rewards, guardrails and
  tripwires, Explore–Plan–Code and debate verification, production
  patterns (human-in-the-loop, narrow scope, deterministic validation),
  five `run.sh` bug fixes, and direct-vs-supervisor routing. Sources are
  cited in `ACKNOWLEDGEMENTS.md` (50+); patterns live in `references/`
  (`advanced-patterns.md`, `memory-system.md`, `tool-orchestration.md`,
  `openai-patterns.md`, `lab-research-patterns.md`,
  `production-patterns.md`).
- **2.35.0 (2026-01-08)** — one feature at a time, Playwright E2E
  verification, background/resumable Task tool use. (No 2.34.x exists in
  the record.)
- **2.35.1 (2026-01-11)** — audit of 11 external agent projects; upstream
  concluded no critical features were missing and rejected LSP/AST
  integration, a knowledge graph, and WAL-based storage as complexity
  without core value. Bootstrap and task-queue tests passed 8/8 each at
  the time.

## Detail Files

- `changelog-history.md` — the full version-by-version record (1.0.0 to
  2.35.1 with dates), benchmark figures and commands, every environment
  variable named in the record, the 2.32.1 `run.sh` bug fixes, and the
  research sources behind each release. Open it with `muse.read` when a
  specific version, figure, variable, or source matters.
