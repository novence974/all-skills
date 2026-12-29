# Engine Import

Bundled reference for the **blender-export-pipeline** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Production export from Blender to FBX, GLTF, OBJ, USD, and Alembic with scale, pivot, rotation, normals, materials, animation, and collision verification via MCP.

## Where this file is used

- Engine import | `references/engine-import.md` | First import test

## Guidance

Apply the blender-export-pipeline workflow from `SKILL.md` to the **engine import** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to Use
- Pre-Export Gate
- Workflow
- Format Selection
- FBX Settings (Game Default)
- GLTF Settings
- Export Verification Matrix

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
