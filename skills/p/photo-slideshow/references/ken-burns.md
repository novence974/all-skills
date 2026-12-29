# Ken Burns

Bundled reference for the **photo-slideshow** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use for photo slideshow requests such as “make a photo slideshow”, “turn photos into a video”.

## Where this file is used

- Always start scale ≥ `1.05` so a pan never exposes an empty edge. See `references/ken-burns.md` for the full seeded `<KenBurnsImage>` component with subject-aware anchoring.

## Guidance

Apply the photo-slideshow workflow from `SKILL.md` to the **ken burns** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to use
- The one rule that makes a slideshow look professional
- Per-photo Ken Burns
- Continue the workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
