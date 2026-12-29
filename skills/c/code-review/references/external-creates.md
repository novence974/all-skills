# External Creates

Bundled reference for the **code-review** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'''Review this'', ''find bugs'', ''is this fix safe'': review code for defects that matter, correctness first, each finding refuted before it''s reported.'

## Where this file is used

- For a non-idempotent external create, check each write's durable state before and after, and probe a rerun at each crash point. Apply the `test-harness` skill's `references/external-creates.md`.

## Guidance

Apply the code-review workflow from `SKILL.md` to the **external creates** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- Purpose
- Structure: one engine, three anchors
- Invocation
- Shared engine
- Correctness: the agreement engine
- Refutation: the discipline that makes this worth running

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
