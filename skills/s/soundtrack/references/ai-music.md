# Ai Music

Bundled reference for the **soundtrack** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use for soundtrack requests such as “add music to the animation”, “make the music in code”.

## Where this file is used

- - **AI-generated music** (e.g. Lyria via OpenRouter): see `references/ai-music.md`.

## Guidance

Apply the soundtrack workflow from `SKILL.md` to the **ai music** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Limitations
- Write the sound for this film
- How the music follows the picture
- Other sources (only when asked)
- Always: check it
- Limits

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
