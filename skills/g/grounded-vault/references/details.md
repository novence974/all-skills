# Details

Bundled reference for the **grounded-vault** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use when maintaining a durable Markdown knowledge store that agents compile from sources, when every number or quote in a wiki page must trace back to an immutable source, or when compiled pages need cheap drift detection against the code they describe. Teaches the raw/wiki/archive layout, per-claim

## Where this file is used

- `references/details.md` does this for a whole vault.
- `references/details.md` covers: the vault check script, batching the drift check across pages,

## Guidance

Apply the grounded-vault workflow from `SKILL.md` to the **details** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- When to Use
- The three layers
- Page header contract
- Grounding rule
- Drift detection
- Workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
