---
name: geopackage-geometry-envelope-audit
description: "Check the bounded GeoPackageBinary standard geometry header, SRS and envelope bounds from captured bytes."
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


# GeoPackage Geometry Envelope Audit

## Overview

Check the bounded GeoPackageBinary standard geometry header, SRS and envelope bounds from captured bytes. Interpret findings within the stated evidence profile.

## When to Use

- Use when a feature's extent or header fails to match its declared SRS after export.
- Choose `geopackage-rtree-id-envelope-audit` if the stored geometry looks correct but an index lookup misses the feature.

## Prerequisites

Use Python 3.12 and the standard library with a small authorized local capture. Prepare [the verification block](references/verification.md) and inspect the supported inputs before execution.

## How It Works

### 1. Collect the evidence

Supply blob_hex for one complete small geometry and expected_srs from its captured geometry column. The standard binary header determines byte order and envelope shape.

### 2. Evaluate the records

Read the flag bits before unpacking. Check header SRS, envelope pair order and empty-state restrictions. Confirm the supported WKB prefix is present.

### 3. Verify the result

Report the first relevant finding codes and locations. Preserve uncertainty from any missing observation. Retain the fixture input and expected output so the result can be independently replayed.

## Examples

> Check this release artifact because a feature's extent or header fails to match its declared SRS after export.

A geometry marked empty while retaining an XY envelope yields empty_geometry_has_envelope. This is an illustrative result. Run `python -I verify.py --self-test` and compare the structured output.

## Limitations

- Does not parse arbitrary Well-Known Binary geometry or compare its computed spatial extent. Extended binary is outside this profile.
- A clean result applies to the supplied capture and selected profile.

## Safety and side effects

Read one explicitly selected, stable local evidence file. Use a reviewed capture with private paths and identifiers redacted as appropriate. The code makes no network requests and performs no writes or subprocess execution.

## Sources and related skills

- [OGC GeoPackage 1.4.0 standard binary geometry](https://www.geopackage.org/spec140/)
- geospatial-python
- geoparquet-metadata-validation
- sqlite-development
