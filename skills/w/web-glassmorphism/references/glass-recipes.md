# Glass Recipes

Bundled reference for the **web-glassmorphism** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Use for glassmorphism requests such as “add a glassmorphism effect”, “frosted glass UI”.

## Where this file is used

- A flat border is dead. Draw a masked 1px ring with a lit corner via `::before`, and dither away gradient **banding** (stepped contour lines under heavy blur) with a faint `feTurbulence` noise overlay via `::after` at `opacity ≤ 0.06`. Full masked-border and inline-noise recipes are in `references/gl

## Guidance

Apply the web-glassmorphism workflow from `SKILL.md` to the **glass recipes** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to use
- The four ingredients of believable glass
- Specular edge highlight and anti-banding grain
- Continue the workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
