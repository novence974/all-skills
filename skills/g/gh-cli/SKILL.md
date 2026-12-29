---
name: "gh-cli"
description: "Use the authenticated gh CLI instead of raw web fetches for GitHub data."
---

# Prefer gh CLI for GitHub

## Purpose
Use the authenticated gh CLI instead of raw web fetches for GitHub data.

## Method
1. For repo, issue, PR and release data, call gh with explicit --repo and --json fields.
2. Never print or log tokens; rely on gh's stored auth.
3. Fall back to public web fetch only when gh is unavailable or unauthenticated.
4. Quote identifiers exactly from gh output in reports.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
