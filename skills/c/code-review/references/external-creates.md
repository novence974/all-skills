# External Creates

Companion reference for the `code-review` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

'''Review this'', ''find bugs'', ''is this fix safe'': review code for defects that matter, correctness first, each finding refuted before it''s reported.'

## What the skill says about this file

- For a non-idempotent external create, check each write's durable state before and after, and probe a rerun at each crash point. Apply the `test-harness` skill's `references/external-creates.md`.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
