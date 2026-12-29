---
name: "ldraw-nova"
description: "Build and visually check a brick model from a brief with LDraw Nova, including a parts list, assembly checks and the final MPD."
risk: "critical"
source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/.agents/skills/ldraw-nova/SKILL.md"
source_repo: "anteloc/ldraw-nova"
source_type: "community"
date_added: "2026-12-13"
license: "AGPL-3.0"
license_source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# ldraw-nova

## When to Use

Builds LEGO models as LDraw MPD files with the ldraw-nova toolkit (./ldraw-agent): write a JSON plan of named placements, build and check it, review the renders, then finalize and deliver ai-NAME.mpd (named after the model, e.g. ai-ford-mustang.mpd) with timing metrics in seconds and hh:mm:ss and visual evidence. Covers the end-to-end workflow, setup (./ldraw-agent doctor, ./setup.sh), LDraw basics (-Y up, 20 LDU stud, 24 LDU brick, 8 LDU plate, colour 16/24), the mandatory silhouette pass that rounds blocky vehicles with SNOT curves, and the mandatory deliverables (metrics.md, xray mosaics, [AI-GENERATED] title, CC-BY-NC licence, AI keywords). Use when asked to design, build, generate or revise a LEGO or LDraw model in this repository, or before running any ./ldraw-agent command (build, review, knowledge, part, search parts, colours, finalize).

## Routing in AAS

Subskills use the `ldraw-` prefix. For example, resolve `design-models` as `ldraw-design-models` and `write-plans` as `ldraw-write-plans`. The upstream paths below follow the original nested layout.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. The CLI and parts library are separate. Check model and part licenses before distribution.

Build LEGO models as LDraw MPD files from JSON plans with `./ldraw-agent`. You choose the subject, the parts and what connects to what; the tool computes positions from the parts' real studs and sockets, checks what you built and renders it. Run every command from the repository root.

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

The workflow · A complete small example · Iterate with scoped evidence
