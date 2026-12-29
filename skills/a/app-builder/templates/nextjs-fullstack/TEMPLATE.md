# Template

Bundled template for the **app-builder** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Main application building orchestrator. Creates full-stack applications from natural language requests. Determines project type, selects tech stack, coordinates agents.

## Where this file is used

- [nextjs-fullstack](templates/nextjs-fullstack/TEMPLATE.md) | Next.js + Prisma | Full-stack web app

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
