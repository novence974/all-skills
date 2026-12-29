---
name: "blender-anime-style"
description: "Anime and cel-shaded art direction for Blender with hard color breaks, toon shaders, clean silhouettes, and anime proportion language."
risk: "safe"
source: "arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/anime-style/SKILL.md"
source_repo: "arjun988/blender-skills"
source_type: "community"
date_added: "2026-12-13"
license: "MIT"
license_source: "arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Anime Style

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Work on a copy of the scene. Check the Blender version and available MCP operations before making edits.

Hard color breaks. Clean silhouettes. Cel shading. Anime proportion language.

## When to Use

- Anime / cel-shaded characters and props
- Toon shader lookdev
- Hard shadow graphic looks (not soft PBR)

## Core Tenets

1. **Flat tonal regions** — 2–4 value steps max per material
2. **Hard shadow terminators** — Specular as graphic shapes
3. **Line / silhouette clarity** — Optional freestyle or inverted hull
4. **Proportion language** — Eyes, hair masses, simplified anatomy
5. **Palette discipline** — Limited hues; accent sparingly

## Shading Approach

| Method | Use |
|--------|-----|
| Shader Toon / ColorRamp on diffuse | Fast Eevee/Cycles toon |
| Emission + ramp | Graphic unlit regions |
| Freestyle / grease pencil lines | Contours |
| Solidify inverted hull | Thick outlines |

## Modeling Notes

- Simplify secondary forms; hair as masses
- Creases where color breaks need support
- Avoid noisy micro detail fighting flat shading

## Lighting

- Single clear key for graphic shadows
- Rim optional for separation
- Avoid heavy soft GI wash unless intentional

## Vs stylized-style

- `stylized-style` = broad NPR / hand-painted
- `anime-style` = cel breaks, anime proportions, toon stack

## Constraints

### MUST DO
- Limit value steps
- Keep silhouette iconic
- Test with toon lighting early

### MUST NOT DO
- Full PBR roughness noise as primary look
- Over-subsurface that melts cel breaks

## Reference Guide

| Topic | Reference | Load When |
|-------|-----------|----------|
| Cel Shader Setup | `references/cel-shader-setup.md` | When needed |
| Anime Proportion | `references/anime-proportion.md` | When needed |

## Examples

Light a face from the side with a two-band ramp. Turn the head thirty degrees and check that the cheek shadow moves without speckling.
