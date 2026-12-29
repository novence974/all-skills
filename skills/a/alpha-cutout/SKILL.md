---
name: "alpha-cutout"
description: "Turns an AI-generated (or filmed) clip of a character or product into a transparent, web-ready animation by shooting it on a flat chroma plate and keying it with per-frame plate measurement and edge unmixing."
risk: "critical"
source: "Moh4696/open-3d-skills/blob/abb53d2322de84e18c644c4fb43bbddd2cb6ca7e/skills/alpha-cutout/SKILL.md"
source_repo: "Moh4696/open-3d-skills"
source_type: "community"
date_added: "2026-12-13"
license: "MIT"
license_source: "Moh4696/open-3d-skills/blob/abb53d2322de84e18c644c4fb43bbddd2cb6ca7e/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Alpha cutout

## When to Use

Turns an AI-generated (or filmed) clip of a character or product into a transparent, web-ready animation by shooting it on a flat chroma plate and keying it with per-frame plate measurement and edge unmixing. Delivers stacked-alpha MP4 that plays with transparency in every browser including Safari, VP9 alpha WebM, or keyed WebP frame sequences for scroll scrubbing. Use when an animated subject has to sit over page content, between layers of type, or over a 3D scene, when someone asks for "transparent video", "video with alpha", "remove the background from this clip", or when a generated video has a background that should not be there.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals.

Image-to-video models never return alpha. A character that should stand between a giant headline and a sun disc, or a bottle that should float over a page, needs its background removed from every frame, cleanly enough that no fringe shows on any page colour. This skill does it the way a film studio does: shoot the subject on a flat key colour, then pull a matte per frame.

## Tools

| File | What it does |
| --- | --- |
| `scripts/plate.py` | Places a cut-out subject on a key plate with headroom; picks the key colour the subject clashes with least |
| `scripts/key.py` | Keys a clip or still into stacked MP4, VP9 alpha WebM, RGBA WebP frames or PNGs |
| `assets/alpha-video.js` | Plays a stacked-alpha MP4 with transparency on a canvas (WebGL), with `seek()` for scrubbing |

Needs Python 3.9+, `pip install numpy opencv-python-headless pillow`, and ffmpeg on PATH.

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

Pipeline · Fixes · Which output

## Bundled-files note (catalog completeness)

The following paths are mentioned above but are **not included** in this catalog entry. Do not claim they were run or read from this folder; obtain them from the skill's upstream source with the user's approval, create them during the work where they are runtime/user-project paths, or implement the step inline following `SKILL.md`.

- `scripts/key.py` — executable script not bundled in this catalog entry.
- `scripts/plate.py` — executable script not bundled in this catalog entry.
