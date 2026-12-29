---
name: "effect-smol-effect-development"
description: "Implement or review Effect integrations using targeted repository API guidance and version-matched runtime or type checks."
category: "development"
risk: "critical"
source: "sybil-solutions/local-studio/tree/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/.agents/skills/effect-development"
source_repo: "sybil-solutions/local-studio"
source_type: "community"
license: "MIT"
license_source: "sybil-solutions/local-studio/blob/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/LICENSE"
author: "Effectful Technologies Inc"
date_added: "2026-11-19"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Develop with Effect APIs

## When to Use

Implement or review Effect integrations using targeted repository API guidance and version-matched runtime or type checks.

## Workflow

Identify the Effect modules, required services and patterns involved. Search the installed version's LLMS.md and source docs for only those concepts. Trace nearby code and tests to validate local conventions. Apply the existing composition style and verify behavior including typed failures, interruption and resource cleanup where relevant. If an API or version is absent, record the gap and use existing local contracts as the evidence for any fallback.

## Example

Add a dependency to an Effect service and test acquisition, typed failure and release against the workspace version.

## Limitations

Requires the relevant Effect workspace and its versioned tools. Use local project policy and authorized fixtures. Results cover only the checked packages and environments.

## Source

Adapted from the pinned skill tree. See the [MIT license](LICENSE).

This snapshot of Effect v4 is vendored by Local Studio.
