---
name: geopackage-header-conformance-audit
description: "Identify a staged GeoPackage 1.4.0 transfer by the exact SQLite signature and recorded application and user versions."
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


# GeoPackage Header Conformance Audit

## Overview

Identify a staged GeoPackage 1.4.0 transfer by the exact SQLite signature and recorded application and user versions. Interpret findings within the stated evidence profile.

## When to Use

- Use when an exported .gpkg file is identified as a different SQLite application or version.
- Choose `geopackage-contents-table-link-audit` if the file is recognized but a listed table is missing.

## Prerequisites

Use Python 3.12 and the standard library with a small authorized local capture. Prepare [the verification block](references/verification.md) and inspect the supported inputs before execution.

## How It Works

### 1. Collect the evidence

Supply header_hex for the first exactly 100 bytes of the local artifact, captured without opening the SQLite schema.

### 2. Evaluate the records

Check SQLite magic and page size encoding, extract the unsigned big-endian application_id at 68 and user_version at 60 and compare with the selected profile.

### 3. Verify the result

Report the first relevant finding codes and locations. Preserve uncertainty from any missing observation. Retain the fixture input and expected output so the result can be independently replayed.

## Examples

> Check this release artifact because an exported .gpkg file is identified as a different SQLite application or version.

An ordinary SQLite header with application_id zero yields geopackage_application_id. This is an illustrative result. Run `python -I verify.py --self-test` and compare the structured output.

## Limitations

- Header evidence cannot attest database integrity, table presence or compatibility with other GeoPackage versions.
- A clean result applies to the supplied capture and selected profile.

## Safety and side effects

Read one explicitly selected, stable local evidence file. Use a reviewed capture with private paths and identifiers redacted as appropriate. The code makes no network requests and performs no writes or subprocess execution.

## Sources and related skills

- [OGC GeoPackage 1.4.0 container and SQLite file header](https://www.geopackage.org/spec140/)
- geospatial-python
- geoparquet-metadata-validation
- sqlite-development
