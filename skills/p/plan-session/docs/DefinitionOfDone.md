# Definitionofdone

Companion reference for the `plan-session` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Agree on a product backlog, a Definition of Done and a sequence of testable increments with the project owner.

## What the skill says about this file

- - `docs/DefinitionOfDone.md` (DoD): done criteria. **Every item must be checkable by a command or test** (exit code 0 = pass). Anything that can't be checked mechanically stays out.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
