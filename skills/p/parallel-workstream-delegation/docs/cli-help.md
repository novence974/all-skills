# Cli Help

Bundled reference for the **parallel-workstream-delegation** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Split one goal into dependency-aware workstreams, run independent lines concurrently, verify each claimed artifact, resume interrupted work and merge one evidence-backed report.

## Where this file is used

- 2. CLI help snapshot (owns docs/cli-help.md) — check: regenerated file matches `--help` output.

## Guidance

Apply the parallel-workstream-delegation workflow from `SKILL.md` to the **cli help** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use
- Prerequisites
- How It Works
- Examples
- Limitations
- Safety and side effects
- Sources and related skills

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
