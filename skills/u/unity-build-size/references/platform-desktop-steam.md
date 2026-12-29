# Platform Desktop Steam

Bundled reference for the **unity-build-size** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Finds and shrinks what makes a Unity 6.3 LTS build too big: Build Report reading, uncompressed textures, glTFast models, PCM audio and per-platform levers.

## Where this file is used

- Windows, macOS, Linux (zip, jam, Steam) | the archive, the installed folder, or Steam patch size | references/platform-desktop-steam.md

## Guidance

Apply the unity-build-size workflow from `SKILL.md` to the **platform desktop steam** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Limitations
- 1. Pin what is limited
- Continue the workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
