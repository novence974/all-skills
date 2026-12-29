# Synthetic Data

Bundled reference for the **dataset-curation** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Prepare, format, and validate datasets for supervised fine-tuning and preference training. Use when converting raw data into training format, applying chat templates, configuring sequence packing, generating synthetic training data, or writing a dataset card before a run.

## Where this file is used

- `references/synthetic-data.md`'s
- `references/synthetic-data.md`.
- funnel in `references/synthetic-data.md`.

## Guidance

Apply the dataset-curation workflow from `SKILL.md` to the **synthetic data** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- Format Selection
- Chat Templates and Loss Masking
- Packing
- Synthetic Data Rules
- The Dataset Card
- References

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
