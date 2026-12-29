---
name: xdg-dbus-activation-identity-audit
description: "Compare a captured D-Bus activatable desktop application's expected bus name, object path and interface."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-12-05"
author: Koushik-Katkam
tags: [desktop, validation, offline]
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/ba1f53c01b92748068f2e2a2d2fd2efaef817392/LICENSE-CONTENT"
license_attribution: "Original AAS prose contributed in PR #2972. Code and third-party material have separate terms."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# XDG D-Bus Activation Identity Audit

## Overview

Compare a captured D-Bus activatable desktop application's expected bus name, object path and interface. Interpret findings within the stated evidence profile.

## When to Use

- Use when a desktop release displays a launcher but its D-Bus activation routes to the wrong object.
- Choose `xdg-desktop-entry-exec-contract-audit` if the fallback command mishandles a file or URL argument.

## Prerequisites

Use Python 3.12 and the standard library with a small authorized local capture. Prepare [the verification block](references/verification.md) and inspect the supported inputs before execution.

## How It Works

### 1. Collect the evidence

Supply desktop_id, boolean activatable and observed as bus, path and interface or null. Use a reverse-DNS application ID and authorized saved evidence.

### 2. Evaluate the records

Derive the well-known name from the desktop ID and the application object path from its components. Compare names and interface separately.

### 3. Verify the result

Report the first relevant finding codes and locations. Preserve uncertainty from any missing observation. Retain the fixture input and expected output so the result can be independently replayed.

## Examples

> Check this release artifact because a desktop release displays a launcher but its D-Bus activation routes to the wrong object.

A dash in the application name uses an underscore in the expected object path. This is an illustrative result. Run `python -I verify.py --self-test` and compare the structured output.

## Limitations

- Does not connect to D-Bus, call Activate or verify service registration and startup ordering.
- A clean result applies to the supplied capture and selected profile.

## Safety and side effects

Read one explicitly selected, stable local evidence file. Use a reviewed capture with private paths and identifiers redacted as appropriate. The code makes no network requests and performs no writes or subprocess execution.

## Sources and related skills

- [Desktop Entry Specification 1.5 D-Bus Activation](https://specifications.freedesktop.org/desktop-entry/1.5/dbus.html)
- electron-development
- fedora-hyprland-installer
