# Socket Api

Bundled reference for the **cmux** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Control cmux workspaces, panes, surfaces, and agent sessions safely from macOS terminal workflows.

## Where this file is used

- - `<support-root>/references/socket-api.md`
- Method prefixes: `system.*`, `window.*`, `workspace.*`, `pane.*`, `surface.*`, `notification.*`, `browser.*`. Full list and Python client example in `references/socket-api.md`.

## Guidance

Apply the cmux workflow from `SKILL.md` to the **socket api** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- When to Use
- Core Concepts
- Detect cmux in a Shell
- Fast Start — Topology
- Polling Pi Agents in Panes — Keep Sleeps Short
- Send Input
- Notifications & Sidebar Metadata

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
