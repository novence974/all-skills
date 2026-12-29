# Formats And Templates

Bundled template for the **dataset-curation** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Prepare, format, and validate datasets for supervised fine-tuning and preference training. Use when converting raw data into training format, applying chat templates, configuring sequence packing, generating synthetic training data, or writing a dataset card before a run.

## Where this file is used

- `references/formats-and-templates.md`:
- `references/formats-and-templates.md`. Sanity-check
- - `references/formats-and-templates.md` — JSONL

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
