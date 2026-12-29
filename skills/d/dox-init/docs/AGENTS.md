# Agents

Bundled reference for the **dox-init** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Initialize a DOX AGENTS.md tree in a project: fetch the DOX contract, scan the real structure, then write nested AGENTS.md files with purpose, ownership and child indexes.

## Where this file is used

- Created src/AGENTS.md, tests/AGENTS.md, docs/AGENTS.md

## Guidance

Apply the dox-init workflow from `SKILL.md` to the **agents** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use
- Prerequisites
- How It Works
- Purpose
- Ownership
- Local Contracts
- Work Guidance

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
