# Rubrics

Bundled reference for the **evaluation-methodology** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

PluginEval quality methodology, covering dimensions, rubrics, and scoring formulas. Use this skill when understanding how plugin quality is measured, when interpreting a low score on a specific dimension, when deciding how to improve a skill's triggering accuracy or orchestration fitness, when setti

## Where this file is used

- The judge rubric anchors are in [references/rubrics.md](references/rubrics.md). Fixes for each

## Guidance

Apply the evaluation-methodology workflow from `SKILL.md` to the **rubrics** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- Evaluation depths
- Static layer (lint)
- LLM judge layer (experimental)
- Monte Carlo layer (experimental)
- Composite score
- Badges and grades

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
