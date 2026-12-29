# Memory Math

Bundled reference for the **finetuning-method-selection** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Decide whether to fine-tune at all, and route to the right method (SFT, DPO/ORPO/KTO, GRPO/RLVR, continued pretraining) and base model. Use when starting any fine-tuning effort, when unsure whether RAG or prompting would suffice, or when choosing between preference-optimization and reinforcement met

## Where this file is used

- `references/memory-math.md` names one; both
- `references/memory-math.md`.

## Guidance

Apply the finetuning-method-selection workflow from `SKILL.md` to the **memory math** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- When to Use This Skill
- Quick Reference
- Off-Ramps First
- Method Router
- Key Routing Facts
- Model Selection

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
