# Collators And Pitfalls

Bundled reference for the **vision-sft** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Fine-tune vision-language models (VLMs) with supervised learning on image+text data. Use when adapting a VLM to a visual domain or task, configuring frozen-vision-tower LoRA, or debugging a VLM fine-tune that trains without learning.

## Where this file is used

- `references/collators-and-pitfalls.md`.
- `references/collators-and-pitfalls.md`. Don't
- checklist in `references/collators-and-pitfalls.md`

## Guidance

Apply the vision-sft workflow from `SKILL.md` to the **collators and pitfalls** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- Quick Reference
- The Consensus Recipe
- When to Unfreeze
- The Two Silent Killers
- Unsloth Specifics
- Model Choice

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
