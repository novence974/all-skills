---
name: "ldraw-reference"
description: "Reference for the ldraw-nova command line and file formats: every ./ldraw-agent command and option, CLI output and artifact contracts, LDraw line records, transforms, colours and MPD structure, and connector evidence and snapping."
risk: "critical"
source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/.agents/skills/ldraw-nova/reference/SKILL.md"
source_repo: "anteloc/ldraw-nova"
source_type: "community"
date_added: "2026-12-13"
license: "AGPL-3.0"
license_source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Reference

## When to Use

Reference for the ldraw-nova command line and file formats: every ./ldraw-agent command and option, CLI output and artifact contracts, LDraw line records, transforms, colours and MPD structure, and connector evidence and snapping. Use when looking up an exact command, flag, exit code, output file or LDraw format detail.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. The CLI and parts library are separate. Check model and part licenses before distribution.

Look up exact details of the ldraw-nova command line and the LDraw format. Task skills tell you what to do; these pages tell you the precise flag, artifact, exit code or format rule when you need it.

| Need | Subskill |
|---|---|
| A command's flags, defaults and global options (`--library`, `--shadow`) | commands |
| What `build`/`review` write, exit codes, scripting, manuals, discovery and the Jev availability check | cli-contracts |
| Line types, matrices, colours 16/24, MPD blocks, BFC, headers, spec page numbers | ldraw-format |
| Connector IDs, `connectors` and `snap`, collision result meanings, wheel packs | connectors-and-snapping |

Exit codes everywhere: **0** selected checks passed, **1** a check failed, **2** input/dependency/execution failure. Read `diagnostics`, `coverage` and `physical_validity` (always `not_proven`), not only the exit code.

Other references live with their tasks: plan fields in write-plans, SNOT stud tables in snot-construction, Technic ports and contracts in ports-and-contracts, flex fields in flexible-parts, diagnostic codes in fix-build-errors.

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

Subskills · Examples
