# Implementation Trace

Bundled reference for the **unslop-file** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Humanize natural-language memory files (CLAUDE.md, todos, preferences, docs) by removing AI-isms and adding burstiness while preserving every code block, URL, path, command, and heading exactly.

## Where this file is used

- - Full comparison + gap analysis: `docs/research/IMPLEMENTATION_TRACE.md`.

## Guidance

Apply the unslop-file workflow from `SKILL.md` to the **implementation trace** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Purpose
- Trigger
- Process
- Humanization Rules
- Pattern (before → after)
- Boundaries
- Limitations

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
