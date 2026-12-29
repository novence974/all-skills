# Provider Config

Companion reference for the `trtc-voice-ai-starter` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Use when the user has a conversational AI / voice agent integration intent but has not named a specific scenario.

## What the skill says about this file

- 3 | LLM | The AI "brain" — understands what the user says and generates replies. Any OpenAI-compatible provider works; use the one you already have. | That provider's console. URL / model examples are in the comments of `.env` and in `references/provider-config.md` | `LLM_API_KEY` · `LLM_API_URL` · 
- options from `references/provider-config.md` without recommending a default.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
