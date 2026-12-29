# Uma Accounting

Bundled reference for the **spark-memory-thermal-ops** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Manage unified memory and thermals during long-running ML jobs on NVIDIA DGX Spark. Use when planning memory headroom for a training run on GB10, when a job OOMs on unified memory, or when monitoring temperature and power during multi-hour training.

## Where this file is used

- The worksheet in `references/uma-accounting.md`
- activations from `references/uma-accounting.md`.
- `references/uma-accounting.md`.

## Guidance

Apply the spark-memory-thermal-ops workflow from `SKILL.md` to the **uma accounting** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- Common Issues Quick Reference
- When to Use This Skill
- UMA Memory Model
- The OOM Ladder
- Thermal Monitoring
- Concurrent Workloads

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
