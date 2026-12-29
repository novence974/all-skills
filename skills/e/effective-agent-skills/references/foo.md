# Foo

Bundled reference for the **effective-agent-skills** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Author and review high-quality agent skills with triggers, progressive disclosure, and safety notes.

## Where this file is used

- The agent reads referenced files (`references/foo.md`) or runs scripts (`scripts/validate.py`) only as needed. Scripts can execute without their source being loaded into context at all.

## Guidance

Apply the effective-agent-skills workflow from `SKILL.md` to the **foo** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- 1. What agent skills are
- 2. Why this abstraction exists
- 3. How they work — progressive disclosure
- 4. SKILL.md anatomy
- Quick start
- Workflow
- Output format

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
