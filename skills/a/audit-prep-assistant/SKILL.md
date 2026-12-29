---
name: "audit-prep-assistant"
description: "Prepare a codebase for a security audit: scope, documentation, tests and known-issue list."
---

# Smart Contract Audit Preparation

## Purpose
Prepare a codebase for a security audit: scope, documentation, tests and known-issue list.

## Method
1. Freeze the commit under review and list in-scope contracts and dependencies.
2. Assemble architecture notes, trust assumptions, privileged roles and upgrade paths.
3. Confirm build/test commands run cleanly and coverage gaps are documented.
4. Write a known-issues and accepted-risks list so auditors do not re-report them.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
