# Failure Patterns

Bundled reference for the **debug-buttercup** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

All pods run in namespace crs. Use when pods in the crs namespace are in CrashLoopBackOff, OOMKilled, or restarting, multiple services restart simultaneously (cascade failure), or redis is unresponsive or showing AOF warnings.

## Where this file is used

- - `<support-root>/references/failure-patterns.md`
- For detailed per-service symptoms, root causes, and fixes, see references/failure-patterns.md.

## Guidance

Apply the debug-buttercup workflow from `SKILL.md` to the **failure patterns** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- When to Use
- When NOT to Use
- Namespace and Services
- Triage Workflow
- Log Analysis
- Resource Pressure
- Redis Debugging

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
