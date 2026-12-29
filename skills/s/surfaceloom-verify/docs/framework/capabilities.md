# Capabilities

Bundled reference for the **surfaceloom-verify** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Run registered SurfaceLoom MCP verification Cases and triage failure-first ai-review.md reports while keeping untrusted evidence isolated.

## Where this file is used

- Adapted from the canonical upstream `surfaceloom-verify` skill at commit `dc9536f07921796c1ad2d8e5f5eb500b49c55a39` in LeonEvo1103/surfaceloom, MIT license; the upstream MIT `LICENSE` is retained alongside this file. Local adaptation aligns headings with the Agentic Awesome Skills template, adds exp

## Guidance

Apply the surfaceloom-verify workflow from `SKILL.md` to the **capabilities** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use
- Prerequisites
- How It Works
- Examples
- Limitations
- Safety and side effects
- Sources and related skills

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
