# Test Coverage

Bundled reference for the **shipping-artifacts** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'Documenting an AI-built app for handoff, review or audit: the docs that make it reviewable (architecture, flows, permissions, variables, coverage).'

## Where this file is used

- 4. An existing test-coverage map — a file mapping behaviour to its tests, such as `docs/test-coverage.md`. Match on coverage: a `TESTS.md` or `testing.md` describing how the repo tests is the testing method, not the coverage map.

## Guidance

Apply the shipping-artifacts workflow from `SKILL.md` to the **test coverage** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- Purpose
- Locations and names: the repo's setup wins
- How the set is organized
- Core documents
- Conditional documents (include only when the capability exists)
- How you can tell it worked

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
