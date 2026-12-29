# Skill Template

Bundled template for the **skill-seekers** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Convert approved documentation, repositories, or PDFs into an agent skill using the Skill Seekers workflow, then review the generated content.

## Where this file is used

- 6. Validate against the target agent's skill format. For AAS contributions, also follow docs/contributors/skill-template.md and repository validation.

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
