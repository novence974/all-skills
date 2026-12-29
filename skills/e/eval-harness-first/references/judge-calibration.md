# Judge Calibration

Bundled reference for the **eval-harness-first** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Build the evaluation harness that gates every fine-tuning run — golden sets, per-failure-mode graders, judge calibration, and base-model baselines. Use when starting a fine-tuning effort, when converting traces into an eval set, or when calibrating a judge against human labels.

## Where this file is used

- `references/judge-calibration.md`.
- - `references/judge-calibration.md` — the

## Guidance

Apply the eval-harness-first workflow from `SKILL.md` to the **judge calibration** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- The Gate
- Building Goldens
- Graders
- Judge Calibration Is a Prerequisite
- The Baseline
- Directory Contract

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
