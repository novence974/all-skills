---
name: codex-review
description: "Review a concrete code change for reproducible defects and prepare an evidence-based changelog entry."
risk: critical
source: community
date_added: "2026-02-27"
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/87b76a6084fa1f194041f2bf931451a248c8a662/LICENSE-CONTENT"
license_attribution: "Original AAS prose in the revised guide, PR #2843. Earlier material, software and supporting files are outside this declaration."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Codex Review

## When to Use

Review a concrete code change for reproducible defects and prepare an evidence-based changelog entry.

## Workflow

1. Record the base and head. Inspect the diff, changed call sites and applicable repository instructions. If an authorized Codex review tool is available, pass it the explicit revision range and request findings with paths, impact and reproduction.
2. Verify each candidate defect against the changed code and a concrete input. Prioritize user-visible regressions and omit style-only findings unless they break a stated rule.
3. Return findings with path and line, trigger, impact and suggested correction. Derive a changelog entry from verified user-visible behavior and mark unrun checks. Keep changelog edits and external posting within the user's authorized scope.

## Example

Review a change that retries requests after timeout. Trace the retry through the write path and report a defect if the same input can create duplicate records.

## Limitations

Provider-specific actions need the corresponding configured tool and authorization. Report any unavailable source or operation.

Upstream project: BenedictKing/codex-review
