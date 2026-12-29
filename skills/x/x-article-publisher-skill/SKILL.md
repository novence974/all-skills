---
name: x-article-publisher-skill
description: "Publish articles to X/Twitter"
risk: critical
source: "wshuyi/x-article-publisher-skill"
date_added: "2026-02-27"
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/dee7acce0658c35cb276154892700811affcfdb2/LICENSE-CONTENT"
license_attribution: "Original AAS prose in the revised guide, PR #2069. The original directory entry pointed to wshuyi/x-article-publisher-skill. Earlier material, software and supporting files are outside this declaration."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# X Article Publisher Skill

## Overview

Publish articles to X/Twitter

## When to Use This Skill

Use to prepare an article for X. Confirm the destination account and final content before publishing.

## Procedure

This entrypoint does not bundle an X publishing client. Resolve the target account, article text, media rights, visibility and timing. Prepare a draft and inspect it before publication. Use only a configured integration whose current schema supports articles; do not substitute a post or invent an endpoint. Publish only the exact content and destination authorized by the user. Record the returned article identity and verify its state before reporting success; reconcile an ambiguous timeout before retrying. Keep credentials out of text and logs.

The source repository is an external prerequisite; inspect its complete content and license before installation.

## Example

**User request:**

> Publish articles to X/Twitter.

## Limitations
- Use this skill only when the task clearly matches the scope described above.
- Do not treat the output as a substitute for environment-specific validation, testing, or expert review.
- Stop and ask for clarification if required inputs, permissions, safety boundaries, or success criteria are missing.
