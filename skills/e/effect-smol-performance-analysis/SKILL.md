---
name: "effect-smol-performance-analysis"
description: "Compare Effect runtime performance or TypeScript checker cost with matched fixtures and repeatable measurements."
category: "development"
risk: "safe"
source: "sybil-solutions/local-studio/tree/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/.agents/skills/performance-analysis"
source_repo: "sybil-solutions/local-studio"
source_type: "community"
license: "MIT"
license_source: "sybil-solutions/local-studio/blob/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/LICENSE"
author: "Effectful Technologies Inc"
date_added: "2026-11-19"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Measure Effect Runtime and Type Performance

## When to Use

Compare Effect runtime performance or TypeScript checker cost with matched fixtures and repeatable measurements.

## Workflow

Run correctness checks before profiling. Select the runtime or type branch based on the regression. Compare the same target operation and inputs on base and head with fixed runtime or compiler flags and versions. Separate warm-up and steady-state runtime samples. For type cost compare the same inclusion graph and record diagnostic counters with wall time. Repeat unexplained results and disclose environmental noise, selected threshold and any unmeasured checks.

## Example

Compare check time and type instantiations for one overload fixture across two commits with the same TypeScript version.

## Limitations

Requires the relevant Effect workspace and its versioned tools. Use local project policy and authorized fixtures. Results cover only the checked packages and environments.

## Bundled resources

Use the bundled local references for the applicable branch of the workflow: [runtime](runtime.md), [types](types.md). Run commands against the target Effect workspace.

## Source

Adapted from the pinned skill tree. See the [MIT license](LICENSE).

This snapshot of Effect v4 is vendored by Local Studio.
