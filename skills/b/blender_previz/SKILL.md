---
name: "blender_previz"
description: "Turn a topic into a rough 3D block-out whose frames lock composition and camera moves before any AI video is generated."
---

# Blender Previz to AI Video

## Purpose

Turn a topic into a rough 3D block-out whose frames lock composition and camera moves before any AI video is generated.

## Method

1. Write the shot list first: subject, camera angle, movement, duration per shot.
2. Build only block-out geometry (primitives, simple materials) matching the shot list; no detail work.
3. Render stills per shot and check composition, eyelines and screen direction.
4. Export reference frames plus a written prompt per shot describing what the previz cannot show (light, texture, mood).
5. Generate video shot by shot against the references; compare and redo only failed shots.

## Safety adaptation

- Do not run third-party Blender scripts unreviewed; keep project files in the workspace and confirm before overwriting renders.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/blender-previz (no root licence found; original adapted wording). No code from the source
repository was run or copied.
