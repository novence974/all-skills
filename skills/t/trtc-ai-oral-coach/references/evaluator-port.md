# Evaluator Port

Companion reference for the `trtc-ai-oral-coach` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Build an AI English speaking coach powered by Tencent Cloud TRTC Conversational AI (voice-first).

## What the skill says about this file

- Coach capability "adaptation" = swap evaluator / prompt, **never touch core**: change `LLM_*` / `REPORT_LLM_*` in `.env`, override prompts in each capability's `src/adapters/default.py`, or add `src/adapters/user_custom.py` and set `<XX>_ADAPTER=user_custom`. See `references/evaluator-port.md` for d

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
