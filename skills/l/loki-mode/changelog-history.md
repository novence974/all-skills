# Loki Mode — Changelog History (detail)

Detail for `CHANGELOG.md`: the version-by-version record, benchmark figures,
environment variables, and research sources behind the condensed changelog.
All of it is historical upstream provenance (see the review note in
`CHANGELOG.md`), not independently reproduced validation of this catalog copy.
Upstream compare links in the original file only ran to v2.4.0
(`asklokesh/loki-mode`), so they are not reproduced per version.

## Version record

| Version | Date | What it added or changed |
|---|---|---|
| 1.0.0 | 2025-12-27 | Initial release: 37 specialized agents (later corrected to types) across the listed swarms — Engineering 8, Operations 8, Business 8, Data 3, Product 3, Growth 4, Review 3 (the original said 6 swarms but listed 7 groups); distributed task queue (priority, exponential-backoff retries, dead-letter queue, idempotency keys, file locking); per-agent-type circuit breakers with cooldown/half-open; execution phases from Bootstrap to Growth Loop (headed "8" in the original, which then lists 9 steps); parallel 3-reviewer code review; checkpoint state recovery; deployment guides (Vercel/Netlify/Railway/Render, AWS, GCP, Azure, Kubernetes); `references/agents.md`, `deployment.md`, `business-ops.md` |
| 1.0.1 | 2025-12-27 | README formatting |
| 1.1.0 | 2025-12-27 | macOS bootstrap fixes (`uuidgen`, `sed -i ''`); agent-count and username corrections in README |
| 2.0.0 | 2025-12-27 | 4 example PRDs (`examples/simple-todo-app.md`, `api-only.md`, `static-landing-page.md`, `full-stack-demo.md`); 53 tests in 6 files (bootstrap, task-queue, circuit-breaker, agent-timeout, state-recovery, wrapper) plus `tests/run-all-tests.sh`, macOS-compatible; timeout/stuck-agent handling (per-action timeouts, heartbeat detection, watchdog, SIGTERM/SIGKILL) |
| 2.0.1–2.0.3 | 2025-12-27 | Installation docs; release zip contains a `loki-mode/` folder with essential files only; artifact formats split for Claude.ai (SKILL.md at root) vs Claude Code (`loki-mode/` folder) |
| 2.1.0 | 2025-12-27 | `scripts/loki-wrapper.sh`: auto-resume on rate limits/interruption, exponential backoff with jitter, `.loki/wrapper-state.json`, completion via orchestrator state or `.loki/COMPLETED`, SIGINT/SIGTERM traps |
| 2.2.0 | 2025-12-27 | Optional Vibe Kanban integration (`integrations/vibe-kanban.md`, `scripts/export-to-vibe-kanban.sh`) |
| 2.3.0 | 2025-12-27 | Unified `autonomy/run.sh` (prerequisite checks, `.loki/` init, auto-resume, state persistence); wrapper deprecated but still works |
| 2.4.0 | 2025-12-28 | Live output via pseudo-TTY; `.loki/STATUS.txt` monitor updated every 5s; Vibe Kanban auto-launch replaced by status file |
| 2.5.0 | 2025-12-28 | Real-time streaming via `--output-format stream-json`; web dashboard at `http://127.0.0.1:57374` (Kanban columns, 3s refresh); autonomous-without-questions prompt; `.loki/COMPLETED` exit |
| 2.6.0 | 2025-12-28 | 11 SDLC testing phases, all on by default, each skippable: UNIT_TESTS, API_TESTS, E2E_TESTS, SECURITY, INTEGRATION, CODE_REVIEW, WEB_RESEARCH, PERFORMANCE, ACCESSIBILITY, REGRESSION, UAT |
| 2.7.0 | 2025-12-28 | No-PRD mode: auto-detect `PRD.md`/`REQUIREMENTS.md`/`SPEC.md`/`PROJECT.md`, else analyze the codebase and generate `.loki/generated-prd.md`; dashboard 404 fix (serve from `.loki/` root, `/dashboard/index.html`) |
| 2.8.0 | 2025-12-29 | Rate-limit detection: parse reset time, wait until reset + 2 min buffer, human-readable countdown |
| 2.8.1 | 2025-12-29 | Dashboard fix: populate `.loki/queue/*.json`; TodoWrite prohibited in favour of the queue |
| 2.9.0 | 2025-12-31 | "Ralph Wiggum" perpetual mode: Reason–Act–Reflect every iteration, products never "complete", interactive gates stripped, completion only on exact promise text, max-iterations, or interrupt; auto-completion on "finalized" phase removed |
| 2.9.1 | 2025-12-31 | Successful iterations continue immediately; backoff only on errors/rate limits |
| 2.10.0 | 2025-12-31 | Context memory: ledgers, handoffs, learnings, compound rules, context-clear signal; resume injects ledger/handoff context |
| 2.10.1 | 2026-01-01 | Third release artifact `loki-mode-api-X.X.X.zip` (folder wrapper) for the Anthropic API console |
| 2.11.0 | 2026-01-02 | `.loki/CONTINUITY.md` working-memory protocol, read at the start and updated at the end of every cycle; memory hierarchy stated |
| 2.12.0 | 2026-01-02 | Quality control: static analysis before AI review, structured subagent dispatch (GOAL/CONSTRAINTS/CONTEXT/OUTPUT FORMAT), decision documentation (why/what/trade-offs/risks/tests/next), AI-slop prevention, two-stage review, task-schema goal/constraints/context/decisionReport |
| 2.13.0 | 2026-01-02 | Spec-driven development (OpenAPI 3.1 first, `.loki/specs/openapi.yaml`, spec > PRD/code/docs, contract tests, semver/deprecation); MCP integration (swarms as MCP servers, `.loki/mcp/`, external GitHub/Playwright/Notion MCP) |
| 2.14.0 | 2026-01-02 | Claude Code patterns: generated `CLAUDE.md`, three memory levels, Plan Mode, thinking mode, pre/post-tool-use hooks (`.loki/hooks/`), deduplication hook, 3-step and TDD workflows, performance-optimization pattern, `.loki/plans/` |
| 2.15.0 | 2026-01-02 | Quick Reference section; duplicate templates consolidated to single canonical versions |
| 2.16.0 | 2026-01-02 | Model-selection strategy and Haiku parallelization examples; model parameter in dispatch templates |
| 2.17.0 | 2026-01-04 | Git checkpoint protocol (`[Loki]` commits, rollback); agent lineage/context (`.agent/sub-agents/`, `.agent/lineage.json`); `autonomy/CONSTITUTION.md`; Mermaid visual specs (`.loki/specs/diagrams/`, required for complex features); machine-readable `.loki/rules/` |
| 2.18.0 | 2026-01-04 | RARV cycle (adds Verify: run tests, learn from failure, update CONTINUITY.md, retry, rollback to checkpoint); "Mistakes & Learnings" self-updating learning; extended-thinking guidance. Upstream cited Boris Cherny's observed 2–3x quality improvement — a claim, not a local measurement |
| 2.18.1 | 2026-01-04 | Model hierarchy corrected (Sonnet default, Haiku optimization only, Opus complex only); RARV actually implemented in `run.sh` (it had lagged the docs) |
| 2.18.2 | 2026-01-04 | Agent monitoring dashboard (agent cards with model/status/runtime/tasks) and `.loki/state/agents.json` aggregator updated every 5s |
| 2.18.3 | 2026-01-04 | "37 agents" corrected everywhere to 37 agent **types**, dynamically spawned |
| 2.18.4 | 2026-01-04 | README restructured around value proposition; `INSTALLATION.md`; `docs/screenshots/` specs |
| 2.18.5 | 2026-01-04 | Resource monitoring: CPU/memory check every 5 min, warnings over threshold, `.loki/state/resources.json`, RARV throttles agents; macOS/Linux |
| 2.19.0 | 2026-01-04 | Benchmark runner (`benchmarks/run-benchmarks.sh`, HumanEval + SWE-bench Lite); enterprise features (staged autonomy, audit logging, command blocking, parallel-agent limit, path restrictions); cross-project learnings (`~/.loki/learnings/`); `docs/COMPETITIVE-ANALYSIS.md` vs Claude-Flow, MetaGPT, CrewAI, Cursor, Devin (stars/valuations as of Jan 2026) |
| 2.19.1 | 2026-01-05 | Enterprise features OFF by default (`LOKI_AUDIT_LOG` true → false); opt-in only |
| 2.20.0 | 2026-01-05 | Benchmark `--execute` mode with `--limit`, `--model`, `--timeout`, `--parallel` |
| 2.21.0 | 2026-01-05 | HumanEval results published (see Benchmarks); indentation bug fixed (pass rate ~2% → 98.17%) |
| 2.22.0 | 2026-01-05 | SWE-bench Lite first 50: 100% patch generation |
| 2.23.0 | 2026-01-05 | SWE-bench Lite full 300: 99.67% patch generation, direct Claude |
| 2.24.0 | 2026-01-05 | Multi-agent HumanEval 98.78%; `--loki` and `--retries` benchmark flags; Architect/Engineer/QA/Reviewer/Engineer-Fix pipeline |
| 2.25.0 | 2026-01-05 | Multi-agent SWE-bench Lite 99.67% patch generation; Architect timeout 60s → 120s, Reviewer 30s → 60s |
| 2.26.0 | 2026-01-05 | SWE-bench submission support: trajectory logging (`trajs/`), per-problem logs (`logs/` with `patch.diff`, `report.json`, `test_output.txt`), submission template, `./benchmarks/prepare-submission.sh` |
| 2.27.0 | 2026-01-06 | Episodic/semantic/procedural memory with consolidation and Zettelkasten linking; anti-sycophancy (blind review, devil's advocate, heterogeneous reviewers); hierarchical planning; Iter-VF verification; `references/advanced-patterns.md`, `references/memory-system.md` |
| 2.28.0 | 2026-01-06 | Tool-orchestration efficiency metrics and three-reward signals; dynamic agent selection by complexity; `references/tool-orchestration.md`; `.loki/metrics/` |
| 2.29.0 | 2026-01-07 | Metrics `correlation_id`, `tool_reliability_rate`, `recovery_rate`, `goal_adherence`; single-responsibility agents; multi-dimensional evaluation; model roles clarified again |
| 2.30.0 | 2026-01-07 | OpenAI patterns: guardrails/tripwires, handoff callbacks, multi-tiered fallbacks, confidence escalation, AGENTS.md reading, tracing spans; `references/openai-patterns.md` |
| 2.31.0 | 2026-01-07 | DeepMind/Anthropic patterns: Explore–Plan–Code, constitutional self-critique (8 principles), hierarchical reasoning, debate verification; `references/lab-research-patterns.md` |
| 2.32.0 | 2026-01-07 | Hacker News production patterns: human-in-the-loop, narrow scope, confidence routing, deterministic outer loops, context curation, sub-agent isolation, event-driven orchestration, policy-first; `references/production-patterns.md` |
| 2.32.1 | 2026-01-08 | Five `run.sh` bug fixes (below); Protected Files section and Rule #6; `ACKNOWLEDGEMENTS.md` (50+ sources) |
| 2.33.0 | 2026-01-08 | AWS Bedrock routing modes: direct routing for simple tasks, supervisor mode for complex; 10-agent supervisor limit |
| 2.35.0 | 2026-01-08 | One feature at a time (Rule #7); Playwright MCP E2E verification; Task tool `run_in_background` (30K-char truncated output) and `resume`; release workflow via `gh` CLI. (No 2.34.x in the record.) |
| 2.35.1 | 2026-01-11 | External research audit of 11 sources; upstream conclusion: no critical features missing; LSP/AST, knowledge graph, and WAL storage evaluated and rejected; bootstrap and task-queue tests 8/8 each at the time |

## Benchmarks (upstream-reported, January 2026)

Patch generation is not issue resolution, and a retried pass is not pass@1.
Treat every figure as an upstream claim from that month, on Claude Opus 4.5
unless noted.

- **HumanEval, direct Claude:** 98.17% (161/164), 21.1 min. An earlier
  indentation bug (function body returned unindented) had held this near 2%.
- **HumanEval, Loki multi-agent** (Architect → Engineer → QA → Reviewer):
  98.78% (162/164), 45.1 min, average 1.04 attempts; RARV recovered
  HumanEval/38 and /132; /32 and /50 still failed after 3 attempts.
  Upstream compared this with MetaGPT's 85.9–87.7%.
- **SWE-bench Lite, patch generation only:** 50/50 on the first subset
  (56.9 min), then 299/300 (99.67%) direct in 6.17 h and 299/300
  multi-agent in 3.5 h. No resolution rate was reported.
- Tooling: `./benchmarks/run-benchmarks.sh humaneval|swebench --execute`
  with `--limit N`, `--model`, `--timeout`, `--parallel`, `--loki`,
  `--retries N`; `./benchmarks/prepare-submission.sh <results-dir>`
  builds the official-submission format. The local `SKILL.md` notes the
  bundled runner is now a historical reporting helper that refuses legacy
  execution — check it before relying on these commands.

## Environment variables named in the record

- Perpetual mode: `LOKI_COMPLETION_PROMISE` (exact stop text; the agent
  must output `COMPLETION PROMISE FULFILLED: <text>`), `LOKI_MAX_ITERATIONS`
  (default 1000), `LOKI_PERPETUAL_MODE` (default false; ignore all
  completion signals).
- Wrapper: `LOKI_MAX_RETRIES`, `LOKI_BASE_WAIT`, `LOKI_MAX_WAIT`.
- Dashboard: `LOKI_DASHBOARD=false` disables, `LOKI_DASHBOARD_PORT` sets
  the port (default 57374).
- SDLC phases: `LOKI_PHASE_<PHASE>=false` skips a phase.
- Resources: `LOKI_RESOURCE_CHECK_INTERVAL` (default 300s),
  `LOKI_RESOURCE_CPU_THRESHOLD` / `LOKI_RESOURCE_MEM_THRESHOLD`
  (default 80%).
- Enterprise (all opt-in, off by default since 2.19.1):
  `LOKI_STAGED_AUTONOMY` (plan in `.loki/plans/current-plan.md`, waits for
  `.loki/signals/PLAN_APPROVED`), `LOKI_AUDIT_LOG` (JSONL at
  `.loki/logs/audit-YYYYMMDD.jsonl`), `LOKI_BLOCKED_COMMANDS` (defaults
  block `rm -rf /`, `dd if=`, `mkfs`, fork bombs), `LOKI_MAX_PARALLEL_AGENTS`
  (default 10), `LOKI_ALLOWED_PATHS` (empty = all paths).

## `run.sh` bug fixes in 2.32.1 (2026-01-08)

- Dashboard crash when the script was edited mid-session (bash reads
  scripts incrementally) → self-copy to `/tmp/loki-run-PID.sh` before exec.
  Rule #6: never edit `autonomy/run.sh` while it is running.
- PRD quotes breaking Python string literals → context passed via the
  `LOKI_CONTEXT` environment variable.
- Deprecated `datetime.utcnow()` → `datetime.now(timezone.utc)`.
- `log_warning: command not found` → added as an alias of `log_warn`.
- CPU reported as 45226498% → parse idle% from the `top` header instead of
  summing process CPU.

## Research sources by release

Full citations live in `ACKNOWLEDGEMENTS.md` (50+ sources: Anthropic,
Google DeepMind, OpenAI, academic papers, HN discussions, contributors).

- 2.27.0: Awesome Agentic Patterns; Multi-Agent Collaboration Survey
  (arXiv 2501.06322); CONSENSAGENT anti-sycophancy; GoalAct (2504.16563);
  A-Mem/MIRIX memory; Multi-Agent Reflexion (2512.20845); Iter-VF
  (2511.21734). Upstream-cited effects: blind review + devil's advocate
  30% fewer false positives, heterogeneous teams 4–6% accuracy,
  hierarchical planning 12% success — research claims, not local results.
- 2.28.0: NVIDIA ToolOrchestra (GAIA #1, HLE 37.1%, 70% cost reduction
  vs GPT-5 as reported by its authors).
- 2.29.0: Anthropic "Building Effective Agents"; Stanford/Harvard
  demo-to-deployment gap; Maxim AI production multi-agent guide; UiPath
  Agent Builder; arXiv 2512.12791 and 2506.02064.
- 2.30.0: OpenAI Agents SDK, Practical Guide to Building Agents,
  AGENTS.md spec, Deep Research system card, chain-of-thought monitoring,
  Agentic AI Foundation.
- 2.31.0: DeepMind SIMA 2, Gemini Robotics 1.5, Dreamer 4, scalable
  safety via debate, amplified oversight, AGI safety approach; Anthropic
  Constitutional AI, Building Effective Agents, Claude Code best
  practices, sleeper agents, alignment faking.
- 2.32.0: Six Hacker News threads on production agents, coding with LLMs,
  superpowers, Claude Code experience, broken benchmarks, orchestration.
  Practitioner lines adopted: "zero companies without humans in loop",
  "3–5 steps max before review", deterministic validation, "less context
  is more", LLM-as-judge blind spots.
- 2.33.0: AWS multi-agent orchestration guidance (Bedrock).
- 2.35.0: Anthropic "Effective Harnesses for Long-Running Agents";
  Claude Agent SDK overview.
- 2.35.1 audit (11 sources): extremeclarity worldview plugin,
  trails.pieterma.es, oh-my-claude-sisyphus, "The Emperor Has No
  Clothes", sawirstudio/effectphp, camel-ai SETA, rush86999/atom,
  penberg.org disaggregated AgentFS, onmax/npm-agentskills, xrip/tinycode,
  akz4ol/agentlint. Rejected after evaluation: LSP/AST integration
  (complexity without core value), knowledge graph (overkill for a CLI
  skill), WAL-based storage (git checkpoints serve the purpose).
