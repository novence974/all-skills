# Sred

Bundled reference for the **sred-project-organizer** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Take a list of projects and their related documentation, and organize them into the SRED format for submission.

## Where this file is used

- - `references/SRED.md`
- For each project in the Work Summary, evaluate it against the description of a SRED project in `${CLAUDE_SKILL_ROOT}/references/SRED.md`. That means look at the relevant Notion docs and PRs for the project, and determine if the project work seems like a valid SRED project. Classify from documented t
- Summary of what constitutes a project and how it should be organized: `${CLAUDE_SKILL_ROOT}/references/SRED.md`

## Guidance

Apply the sred-project-organizer workflow from `SKILL.md` to the **sred** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- When to Use
- Step 1
- [Project Name]
- Step 2
- Step 3
- Step 4
- Step 5

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
