# Gotcha Checks

Bundled reference for the **spark-training-gotchas** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Preflight and diagnose the ten known failure modes for ML training on NVIDIA DGX Spark. Use when a training run on DGX Spark fails to start, OOMs below the 128GB limit, slows down mid-run, or before any multi-hour training job on GB10.

## Where this file is used

- - **CHECK:** `references/gotcha-checks.md` G1 — the wheel's
- - **CHECK:** `references/gotcha-checks.md` G2 — is flash-attn
- `references/gotcha-checks.md` G2.

## Guidance

Apply the spark-training-gotchas workflow from `SKILL.md` to the **gotcha checks** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- When to Use This Skill
- Common Issues Quick Reference
- The Ten Gotchas
- Fast Triage
- Safety adaptation
- Source and attribution

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
