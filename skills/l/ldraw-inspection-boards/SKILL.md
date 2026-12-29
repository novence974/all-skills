---
name: "ldraw-inspection-boards"
description: "Lay out multiple LDraw inspection views on a consistent board to compare pivots, colors and assemblies."
risk: "critical"
source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/.agents/skills/ldraw-xray/inspection-boards/SKILL.md"
source_repo: "anteloc/ldraw-nova"
source_type: "community"
date_added: "2026-12-13"
license: "AGPL-3.0"
license_source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Inspection boards

## When to Use

Builds ready-made inspection boards with ldraw-xray board: overview (section in its parent and alone, optional --steps), stud-map, xray (as built vs x-rayed from three sides, --select, --colour Xray_Glass), pivot (axis marker and poses with one fixed camera) and cutaway (--view, --depths), plus mosaic.png layout, --no-mosaic, the 2-12 image limit and ldraw-xray mosaic. Use when you want several labelled views of a section on one image, a first orientation board, or a board to hand over as visual evidence.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. The CLI and parts library are separate. Check model and part licenses before distribution.

A board is a ready-made set of views on one labelled `mosaic.png`. `ldraw-xray board TASK` builds one for a common question; each task has its own options (`ldraw-xray board TASK --help`). Single renders are in render-views; the contract and selectors in the root ldraw-xray skill.

## Tasks

```sh
# where it sits, what it looks like; --steps adds build steps
ldraw-xray board overview 8071.mpd --section '8071 - crane.ldr' --output out/overview/

# stud directions, plus the section in its parent
ldraw-xray board stud-map 8071.mpd --section '8071 - cabin.ldr' --output out/studs/

# as built vs. x-rayed from three sides
ldraw-xray board xray 8071.mpd --select 'ref:8071 - cabin.ldr' --output out/xray/

# the crane slewing on its turntable: axis marker, then poses with one fixed camera
ldraw-xray board pivot 8071.mpd --section '8071 - crane.ldr' --point 0 -100 30 --direction 0 1 0 \
  --moving '!ref:craneBase.ldr' --angles 0 45 90 --output out/pivot/

# slices through the cabin at 35%, 50% and 65% depth, seen from the front
ldraw-xray board cutaway 8071.mpd --section '8071 - cabin.ldr' --view front --depths 0.35 0.5 0.65 --output out/cuts/
```

| Task | Shows | Key options |
|---|---|---|
| `overview` | the section in its parent, then on its own from two sides | `--section`, `--parent NAME`, `--steps` |
| `stud-map` | parts coloured by stud direction, plus the section in its parent | `--section`, `--parent NAME`, `--steps` |
| `xray` | the model as built, then x-rayed from three sides | `--select SEL`, `--colour` (`47` Trans-Clear by default, any LDraw code, or `Xray_Glass`, a tinted glass that stands out more), `--highlight SEL`, `--section` |
| `pivot` | the axis marker, then the moving parts posed at each angle with one shared camera | `--point X Y Z`, `--direction X Y Z`, `--moving SEL`, `--hardware SEL`, `--angles ...` |
| `cutaway` | the section uncut, then sliced at each depth | `--view` (axis-aligned), `--depths` between 0 (nearest face) and 1 (farthest) |

- `overview`, `stud-map` and `pivot` add the parent automatically when it is unique; pass `--parent NAME` when there are several.
- Start an inspection with `overview`: it orients you before you ask a narrower question.
- Pivot details (finding the axis with `axes`, choosing angles): pivots-and-connections.
- Cut surfaces are not capped.

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

Mosaic rules · Results · Source docs
