# Path

Bundled reference for the **docs-guard** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Review generated or changed documentation before it ships, including READMEs, API references, docstrings, changelogs, tutorials, and documentation sites.

## Where this file is used

- **Rule N violation** in `docs/path.md:<line or section>`

## Guidance

Apply the docs-guard workflow from `SKILL.md` to the **path** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- How to use this skill
- Adapt to the project first
- The Rules
- Execution boundary
- Self-check before delivery
- Reporting format (review mode)
- Severity guide

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
