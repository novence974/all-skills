---
name: geopackage-extension-registration-audit
description: "Compare selected expected extension registrations with the staged GeoPackage catalogue and detect ambiguous scopes."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-12-05"
author: Koushik-Katkam
tags: [geopackage, validation, offline]
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/ba1f53c01b92748068f2e2a2d2fd2efaef817392/LICENSE-CONTENT"
license_attribution: "Original AAS prose contributed in PR #2972. Code and third-party material have separate terms."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# GeoPackage Extension Registration Audit

## Overview

Compare selected expected extension registrations with the staged GeoPackage catalogue and detect ambiguous scopes. Interpret findings within the stated evidence profile.

## When to Use

- Use when an exporter creates extension tables or columns but does not publish their expected registrations.
- Choose `geopackage-related-tables-mapping-audit` if registration is present but a relationship points to a missing ID.

## Prerequisites

Use Python 3.12 and the standard library with a small authorized local capture. Prepare [the verification block](references/verification.md) and inspect the supported inputs before execution.

## How It Works

### 1. Collect the evidence

Supply required and declared arrays of extension, table, column and scope. Use null for package-level or table-level targets as applicable.

### 2. Evaluate the records

Check scope and attachment shape. Match each project-required registration to its chosen scope and describe duplicate declarations.

### 3. Verify the result

Report the first relevant finding codes and locations. Preserve uncertainty from any missing observation. Retain the fixture input and expected output so the result can be independently replayed.

## Examples

> Check this release artifact because an exporter creates extension tables or columns but does not publish their expected registrations.

An expected write-only RTree registration captured as read-write yields selected_extension_registration_disagrees. This is an illustrative result. Run `python -I verify.py --self-test` and compare the structured output.

## Limitations

- Only the supplied expected registrations and selected structural rules are audited. No extension is executed or fetched.
- A clean result applies to the supplied capture and selected profile.

## Safety and side effects

Read one explicitly selected, stable local evidence file. Use a reviewed capture with private paths and identifiers redacted as appropriate. The code makes no network requests and performs no writes or subprocess execution.

## Sources and related skills

- [OGC GeoPackage 1.4.0 extension mechanism](https://www.geopackage.org/spec140/)
- geospatial-python
- geoparquet-metadata-validation
- sqlite-development
