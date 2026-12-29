# Reward Functions

Bundled reference for the **grpo-rlvr-training** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Train reasoning and verifiable-task behavior with GRPO and reinforcement learning from verifiable rewards (RLVR). Use when task success is algorithmically checkable (math, code, tool calls, structured output), when designing GRPO reward functions, or when a GRPO run diverges or reward-hacks.

## Where this file is used

- `references/reward-functions.md`, not free-form
- reward_funcs=[format_reward, correctness_reward], # references/reward-functions.md
- `references/reward-functions.md`.

## Guidance

Apply the grpo-rlvr-training workflow from `SKILL.md` to the **reward functions** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- When RL Applies
- The Recipe
- The Inspection Rule
- Variant Selection
- VLM RL Is Reference-Only
- References

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
