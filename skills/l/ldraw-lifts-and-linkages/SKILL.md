---
name: "ldraw-lifts-and-linkages"
description: "Technic lifts, links and indexed controls: orientation-preserving (parallelogram) lifts, paddles, pawls and indexing, and the surroundings a mechanism needs. Use when building a lifting arm, linkage, lever, ratchet or indexed control."
risk: "critical"
source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/.agents/skills/ldraw-nova/technic/lifts-and-linkages/SKILL.md"
source_repo: "anteloc/ldraw-nova"
source_type: "community"
date_added: "2026-12-13"
license: "AGPL-3.0"
license_source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Technic lifts and linkages

## When to Use

Technic lifts, links and indexed controls: orientation-preserving (parallelogram) lifts, paddles, pawls and indexing, and the surroundings a mechanism needs. Use when building a lifting arm, linkage, lever, ratchet or indexed control.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. The CLI and parts library are separate. Check model and part licenses before distribution.

Build orientation-preserving lifts, linkages, levers and indexed controls (paddles, pawls, ratchets) for platforms, loaders, service hatches and control details. Port placement and checks are in the parent technic skill. The source case is the Chiron lift and selector studies in `examples/technic-studies/README.md`.

A checked starting plan: `technic-cylinder-lever` in `examples/recipes/` (a pneumatic cylinder raising a lever on a frictionless pin; write-plans).

## Orientation-preserving lift (four-bar)

The Chiron wing study is a parallelogram: two fixed pivot axes, equal cranks, and a strut carrying the wing between the crank pins. The four sides are nominally **40 LDU in the linkage's YZ plane**, with revolute axes along X. The payload keeps its orientation as the arms rotate.

- **Measure in the motion plane.** One source check reports 72.111 LDU between two points that are also 60 LDU apart along X: that is not the crank radius. Measure from the axis in the motion plane before choosing beam lengths or moving a pivot.
- **The platform follows a shallow arc**, not a straight line: at the 0.4 rad endpoint it moves about (0,-15.863,+0.984) LDU. Design clearance for rise *and* sideways drift.
- Two rear rods of about 120 LDU close onto short links of about 40 LDU. Keep those endpoint relationships and the assembly branch when changing a pose. Never stretch rods or flip the linkage across a toggle to fit a picture.
- The **upper pivot is assumed fixed** in the studied rig; the complete key-driven wing-tilt mechanism is not established. The clearance study (no crossings through 0.40 rad, crossings at 0.45) is source-specific, not a guaranteed range.

For a cargo platform: keep the linkage core, add a real frame that fixes both pivots, lateral support for the wider deck and an accessible actuation interface. This is an adaptation idea that needs its own build and review, not an exported working recipe.

Declare the intended movement with a `mechanism` contract (`pivots`, `dof`) so `build` checks it in the built pose (technic).

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

Paddles, pawls and indexing · The surroundings are part of the construction · Source docs

## Bundled-files note (catalog completeness)

The following paths are mentioned above but are **not included** in this catalog entry. Do not claim they were run or read from this folder; obtain them from the skill's upstream source with the user's approval, create them during the work where they are runtime/user-project paths, or implement the step inline following `SKILL.md`.

- `examples/recipes` — runtime or user-project path, created during use.
