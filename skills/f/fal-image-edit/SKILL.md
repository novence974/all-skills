---
name: fal-image-edit
description: "AI-powered image editing with style transfer and object removal"
risk: critical
source: "fal-ai-community/skills/blob/main/skills/claude.ai/fal-image-edit/SKILL.md"
date_added: "2026-02-27"
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/e0bcf882d89316b924ed2416dd42eb4b1099ea53/LICENSE-CONTENT"
license_attribution: "Original AAS prose in the revised guide, PR #1926. The original directory entry pointed to fal-ai-community/skills. Earlier material, software and supporting files are outside this declaration."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Fal Image Edit

## Overview

AI-powered image editing with style transfer and object removal

## When to Use

Edit a supplied image through an available fal.ai integration when the user requests that media operation.

## Procedure and Inputs

Resolve actual source image, requested edits, preservation constraints, output format and budget. This AAS entrypoint does not bundle a fal client, model catalog,
credentials or executable examples. The historical upstream file is currently
unavailable; preserve its attribution and do not invent an endpoint or model ID.
Use only an already configured integration with a verified current schema, or
report execution unavailable and return the requested job specification.

Inspect the actual image first, bind it to the edit request, and choose an available model that supports the requested operation. Review the returned image against preservation constraints and keep the original unchanged.

Confirm upload/privacy and paid-call scope before submitting. Use bounded status
polling appropriate to the actual tool; do not retry an ambiguous submission until
its job identity/account state is reconciled. Deliver the actual returned artifact
and state which requested properties were checked; a draft or queued job is not a
finished output.

## Example

**User request:**

> Use @fal-image-edit for this task: AI-powered image editing with style transfer and object removal.

## Limitations
- Use this skill only when the task clearly matches the scope described above.
- Do not treat the output as a substitute for environment-specific validation, testing, or expert review.
- Stop and ask for clarification if required inputs, permissions, safety boundaries, or success criteria are missing.
