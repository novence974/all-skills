# Acceptance Criteria

Bundled reference for the **m365-agents-ts** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Microsoft 365 Agents SDK for TypeScript/Node.js.

## Where this file is used

- - `<support-root>/references/acceptance-criteria.md`
- references/acceptance-criteria.md | Import paths, hosting pipeline, streaming, and Copilot Studio patterns

## Guidance

Apply the m365-agents-ts workflow from `SKILL.md` to the **acceptance criteria** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- Before implementation
- Installation
- Environment Variables
- Core Workflow: Express-hosted AgentApplication
- Streaming responses with Azure OpenAI
- Invoke activity handling
- Copilot Studio client (Direct to Engine)

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
