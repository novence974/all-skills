---
name: "open-sourcing"
description: "Prepare a repository for public release: secrets hygiene, licensing, CI and release automation."
---

# Open-Sourcing a Repository

## Purpose
Prepare a repository for public release: secrets hygiene, licensing, CI and release automation.

## Method
1. Scan full history for secrets and rotate anything ever committed before publishing.
2. Choose and add a license; verify dependency licenses are compatible.
3. Add README, contribution guide, code of conduct and security policy.
4. Confirm CI runs on a clean fork and release artifacts build reproducibly.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
