---
name: "ldraw-cli-contracts"
description: "CLI and output contracts: setup, review artifacts and failure behaviour, construction manuals (manual prepare/export), reviewed real-set submodels, mechanism studies, discovery and inspection, studying."
risk: "critical"
source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/.agents/skills/ldraw-nova/reference/cli-contracts/SKILL.md"
source_repo: "anteloc/ldraw-nova"
source_type: "community"
date_added: "2026-12-13"
license: "AGPL-3.0"
license_source: "anteloc/ldraw-nova/blob/4070dfeab438a75719a9777b49be52a38c654f2b/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# CLI and output contracts

## When to Use

CLI and output contracts: setup, review artifacts and failure behaviour, construction manuals (manual prepare/export), reviewed real-set submodels, mechanism studies, discovery and inspection, studying and extracting complex references, generating from a plan, individual checks and exports, the automation contract (JSON output, exit codes), knowledge retrieval and registering examples. Use when scripting the toolkit, interpreting a command's output files or exit codes, or using a specialist workflow beyond build and review.

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. The CLI and parts library are separate. Check model and part licenses before distribution.

What each part of the `./ldraw-agent` interface writes, what its exit codes mean, and how to script it: review bundles, build output, individual checks, manuals, discovery, knowledge registration and the Jev availability check. Flags are listed in commands. The normal modelling loop is in the root ldraw-nova skill.

## Automation contract

- Reports are JSON. `--report FILE` writes the complete report in addition to stdout.
- Exit **0**: the selected command/checks completed successfully. **1**: validation or coverage failed (or warnings under `--strict`). **2**: bad input, dependency, I/O, conversion, budget or execution failure.
- Read `diagnostics`, `complete`, truncation flags and `physical_validity`, not just the exit code.
- `study` is informational: read `source_checks_passed`. `extract` can write a failing review artifact with exit 1. Empty search results are a successful empty query.
- **Do not use a shell pipeline that loses the first command's exit status.** Quote paths with spaces.
- Run from the repository root. Global `--library` and `--shadow` go before the command. Reference models and descriptions always come from `data/models-annotated/` and `data/ldraw-info.db`. Normal commands never download libraries or mutate the database; `.cache` can be deleted and rebuilt.

## `build`

```sh
./ldraw-agent build output/my-model.plan.json
./ldraw-agent build output/my-model.plan.json --output output/custom.mpd --report output/my-model.build.json
```

- Without `--output`, `NAME.plan.json` or `NAME.json` builds to `NAME.mpd` beside the plan.
- Serializes with pyldraw3, validates the emitted source and analyzes geometry. Writes atomically **only with no errors**; `--force` permits replacing an existing output after successful checks.
- A failed build preserves the previous MPD and writes `NAME.draft.mpd` when the plan produced a model.
- Stdout is a few-kilobyte summary: `checks_passed`, errors with placement paths (plus `separation`, `gap`, or a schema `pointer` and `example`), warnings grouped by code, geometry counts including appearance checks, and `next`. `--report` adds the per-placement `source_map` and connector `seats`.

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

review · Individual checks and exports · Manuals and real-set studies

## Bundled-files note (catalog completeness)

The following paths are mentioned above but are **not included** in this catalog entry. Do not claim they were run or read from this folder; obtain them from the skill's upstream source with the user's approval, create them during the work where they are runtime/user-project paths, or implement the step inline following `SKILL.md`.

- `data/ldraw-info.db` — binary/example asset not bundled in this catalog entry.
- `data/models-annotated` — runtime or user-project path, created during use.
