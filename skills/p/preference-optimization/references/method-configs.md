# Method Configs

Bundled reference for the **preference-optimization** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Align a fine-tuned model with preference data using DPO, ORPO, KTO, or SimPO. Use when preference pairs or thumbs-up/down feedback exist, when choosing between preference-optimization methods, or when a DPO run needs hyperparameters or debugging.

## Where this file is used

- `references/method-configs.md`, not free-form
- `references/method-configs.md`. Those configs use
- `references/method-configs.md` also carries the

## Guidance

Apply the preference-optimization workflow from `SKILL.md` to the **method configs** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- Method Selection
- The Low-Leverage Truth
- Production Pattern: Iterative On-Policy DPO
- Pair Construction
- References
- Safety adaptation

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
