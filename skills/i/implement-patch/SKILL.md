---
name: "implement-patch"
description: "Implement a minimal, scoped fix for one known bug."
---

# Implement a Scoped Patch

## Purpose
Implement a minimal, scoped fix for one known bug.

## Method
1. Reproduce the bug first; no reproduction, no patch.
2. Change the smallest surface that removes the root cause, not the symptom.
3. Avoid drive-by refactors in the same change.
4. Add a regression test that fails before and passes after.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
