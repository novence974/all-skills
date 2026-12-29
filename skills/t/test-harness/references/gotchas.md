# Gotchas

Bundled reference for the **test-harness** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'Writing or running tests, proving a fix, a red or flaky run, a fix that didn''t land, ''is it verified'', ''run the gate'': tests where green means something.'

## Where this file is used

- - **Every new database function runs end to end once**, in the integration suite against the applied schema, with the rows it will meet. A migration applying and a catalog check passing prove nothing about a body plpgsql checks only when run (`supabase-production`, `references/gotchas.md`).

## Guidance

Apply the test-harness workflow from `SKILL.md` to the **gotchas** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- The one question: what does each harness fake?
- The gate
- Tests and docs are part of the change, not a later step
- When a fix doesn't land
- Boundary tests for features that touch data
- Reporting a run

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
