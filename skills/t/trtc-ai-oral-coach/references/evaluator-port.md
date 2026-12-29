# Evaluator Port

Bundled reference for the **trtc-ai-oral-coach** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Build an AI English speaking coach powered by Tencent Cloud TRTC Conversational AI (voice-first).

## Where this file is used

- Coach capability "adaptation" = swap evaluator / prompt, **never touch core**: change `LLM_*` / `REPORT_LLM_*` in `.env`, override prompts in each capability's `src/adapters/default.py`, or add `src/adapters/user_custom.py` and set `<XX>_ADAPTER=user_custom`. See `references/evaluator-port.md` for d

## Guidance

Apply the trtc-ai-oral-coach workflow from `SKILL.md` to the **evaluator port** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Catalog scope and safety
- When to Use
- 0. Path Baseline (Read First)
- 1. When to Use
- 2. Interaction Language & Copy Style
- 3. Environment Check (Fully Automatic — No User Action Needed)
- 4. Path Selection
- 5. Three-Keys Configuration (When NO_ENV or Verification Fails)

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
