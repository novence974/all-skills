# Provider Config

Bundled reference for the **trtc-voice-ai-starter** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use when the user has a conversational AI / voice agent integration intent but has not named a specific scenario.

## Where this file is used

- 3 | LLM | The AI "brain" — understands what the user says and generates replies. Any OpenAI-compatible provider works; use the one you already have. | That provider's console. URL / model examples are in the comments of `.env` and in `references/provider-config.md` | `LLM_API_KEY` · `LLM_API_URL` · 
- options from `references/provider-config.md` without recommending a default.

## Guidance

Apply the trtc-voice-ai-starter workflow from `SKILL.md` to the **provider config** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Catalog scope and safety
- When to Use
- §0 AGENTS.md Priority
- §1 Entry Guards
- §2 Interaction Language Detection
- §4 Path Baseline
- §5 Scene Identification and Routing
- §6 Environment Check

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
