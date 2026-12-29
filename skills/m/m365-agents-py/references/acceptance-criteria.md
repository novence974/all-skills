# Acceptance Criteria

Bundled reference for the **m365-agents-py** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Microsoft 365 Agents SDK for Python. Build multichannel agents for Teams/M365/Copilot Studio with aiohttp hosting, AgentApplication routing, streaming responses, and MSAL-based auth.

## Where this file is used

- - `<support-root>/references/acceptance-criteria.md`
- references/acceptance-criteria.md | Import paths, hosting pipeline, streaming, OAuth, and Copilot Studio patterns

## Guidance

Apply the m365-agents-py workflow from `SKILL.md` to the **acceptance criteria** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- Before implementation
- Important Notice - Import Changes
- Installation
- Environment Variables (.env)
- Core Workflow: aiohttp-hosted AgentApplication
- AgentApplication Routing
- Streaming Responses with Azure OpenAI

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
