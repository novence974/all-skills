# Evidence

Companion reference for the `prepare-regression` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Use when pinning before/after sources and collecting PR or commit context for a regression investigation.

## What the skill says about this file

- Follow [project guidance](../../references/evidence.md#project-guidance) after resolving the target commit.
- [file contract](../../references/evidence.md). Pin the complete change as S0/S1:

## Project Guidance

Work through this part before moving on: state the goal in one line, list the inputs you actually have, note anything missing instead of guessing, and record the decision you made so the next step can build on it.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
