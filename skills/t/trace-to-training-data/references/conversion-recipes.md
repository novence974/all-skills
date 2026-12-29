# Conversion Recipes

Bundled reference for the **trace-to-training-data** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Convert evaluation traces and production logs into SFT examples and preference pairs. Use when graded traces or failure examples exist and need to become training data, when applying rejection sampling to model outputs, or when building DPO pairs from passing and failing runs.

## Where this file is used

- `references/conversion-recipes.md`.

## Guidance

Apply the trace-to-training-data workflow from `SKILL.md` to the **conversion recipes** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- The Principle
- SFT From Traces
- Preference Pairs From Traces
- Hygiene
- Related Skills
- Safety adaptation

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
