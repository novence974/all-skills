# Definitionofdone

Bundled reference for the **plan-session** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Agree on a product backlog, a Definition of Done and a sequence of testable increments with the project owner.

## Where this file is used

- - `docs/DefinitionOfDone.md` (DoD): done criteria. **Every item must be checkable by a command or test** (exit code 0 = pass). Anything that can't be checked mechanically stays out.

## Guidance

Apply the plan-session workflow from `SKILL.md` to the **definitionofdone** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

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
