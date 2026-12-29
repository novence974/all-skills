# Authentication

Bundled reference for the **context-fundamentals** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Context is the complete state available to a language model at inference time. It includes everything the model can attend to when generating responses: system instructions, tool definitions, retrieved documents, message history, and tool outputs.

## Where this file is used

- docs/api/authentication.md # Only when auth context needed

## Guidance

Apply the context-fundamentals workflow from `SKILL.md` to the **authentication** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Core Concepts
- Detailed Topics
- Practical Guidance
- Examples
- Guidelines
- Integration
- References

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
