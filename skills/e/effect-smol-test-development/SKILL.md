---
name: "effect-smol-test-development"
description: "Add focused Vitest and Tstyche coverage for Effect runtime behavior and public type inference."
category: "development"
risk: "critical"
source: "sybil-solutions/local-studio/tree/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/.agents/skills/test-development"
source_repo: "sybil-solutions/local-studio"
source_type: "community"
license: "MIT"
license_source: "sybil-solutions/local-studio/blob/f65c8af78582f741b62546c93d7c66439f0cd5b1/.repos/effect-smol/LICENSE"
author: "Effectful Technologies Inc"
date_added: "2026-11-19"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Test Effect Behavior and Type Contracts

## When to Use

Add focused Vitest and Tstyche coverage for Effect runtime behavior and public type inference.

## Workflow

Identify whether the bug or change affects runtime behavior, public types or both. Use local Vitest conventions for effects and resource cleanup. Use Tstyche to exercise assignability, inferred errors, environment requirements and displayed types. Confirm a regression test fails for the intended reason before accepting its fix. Run focused tests and applicable root checks. Report which branches ran and any platform limitation.

## Example

Test an overload with a runtime result check and explicit type expectations for accepted and rejected call shapes.

## Limitations

Requires the relevant Effect workspace and its versioned tools. Use local project policy and authorized fixtures. Results cover only the checked packages and environments.

## Bundled resources

Use the bundled local references for the applicable branch of the workflow: [displayed types](displayed-types.md), [runtime](runtime.md), [types](types.md). Run commands against the target Effect workspace.

## Source

Adapted from the pinned skill tree. See the [MIT license](LICENSE).

This snapshot of Effect v4 is vendored by Local Studio.
