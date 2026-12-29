# Stack Matrix

Bundled reference for the **spark-environment-setup** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Set up a working ML training/inference environment on NVIDIA DGX Spark (GB10, aarch64, CUDA 13). Use when installing PyTorch/Unsloth/TRL/vLLM on DGX Spark, hitting libcudart or wheel-ABI errors on aarch64, or choosing between NGC containers and bare pip installs.

## Where this file is used

- matrix in `references/stack-matrix.md` (its `Last verified` date
- resources in `references/stack-matrix.md`) before trusting a
- `references/stack-matrix.md`.

## Guidance

Apply the spark-environment-setup workflow from `SKILL.md` to the **stack matrix** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- When to Use This Skill
- Container-First Rule
- The ABI Rule
- Component Quick Table
- Verification Commands
- Next Steps

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
