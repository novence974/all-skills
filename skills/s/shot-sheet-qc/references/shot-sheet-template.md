# Shot Sheet Template

Bundled template for the **shot-sheet-qc** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use when producing a rendered video that has to match a plan — a narrated documentary, explainer, or demo built in Remotion or any MP4 pipeline. Lock the ingredients, write a timed shot sheet, then verify the finished render against the sheet with a contact-sheet check before delivery.

## Where this file is used

- The blank template is in `references/shot-sheet-template.md`; a filled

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
