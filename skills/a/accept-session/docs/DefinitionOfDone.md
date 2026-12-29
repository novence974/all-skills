# Definitionofdone

Bundled reference for the **accept-session** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Independently verify one increment against its agreed scope and Definition of Done.

## Where this file is used

- 1. Read `AGENTS.md` (or `CLAUDE.md`), `docs/DefinitionOfDone.md`, and this increment's section in `docs/Incrementslist.md`.

## Guidance

Apply the accept-session workflow from `SKILL.md` to the **definitionofdone** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Steps
- Never
- Before you stop
- Examples
- Limitations

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
