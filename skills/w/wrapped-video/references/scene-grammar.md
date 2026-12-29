# Scene Grammar

Bundled reference for the **wrapped-video** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use for wrapped video requests such as “make a Spotify Wrapped style video”, “build a year in review / year-in-review video”.

## Where this file is used

- Order as a crescendo: small context first, biggest/most personal stat as the climax, then the still share card. See `references/scene-grammar.md` for a full 7-scene storyboard with timings.

## Guidance

Apply the wrapped-video workflow from `SKILL.md` to the **scene grammar** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to use
- The two non-negotiables
- The Wrapped scene grammar
- Continue the workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
