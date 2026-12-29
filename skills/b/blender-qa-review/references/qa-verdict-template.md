# Qa Verdict Template

Bundled template for the **blender-qa-review** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Production QA gate for Blender assets using viewport screenshots, validation checklists, naming audits, and ship/no-ship verdicts via MCP.

## Where this file is used

- Qa Verdict Template | `references/qa-verdict-template.md` | When needed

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
