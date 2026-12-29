# Grader Templates

Bundled template for the **eval-harness-first** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Build the evaluation harness that gates every fine-tuning run — golden sets, per-failure-mode graders, judge calibration, and base-model baselines. Use when starting a fine-tuning effort, when converting traces into an eval set, or when calibrating a judge against human labels.

## Where this file is used

- `references/grader-templates.md`.
- - `references/grader-templates.md` — runnable grader

## Template

Replace every `{{placeholder}}` with the project's real values before use. Delete sections that do not apply instead of leaving them empty.

```text
Title: {{title}}
Owner: {{owner}}
Goal: {{goal}}
Inputs: {{inputs}}
Steps: {{steps}}
Output: {{output}}
Verification: {{how the result is checked}}
```

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
