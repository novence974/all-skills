---
name: "patching-bugs"
description: "Reproduce, patch and validate one known bug with reviewable proof."
---

# Patching Bugs End-to-End

## Purpose
Reproduce, patch and validate one known bug with reviewable proof.

## Method
1. Reproduce and characterize the bug with a failing test or script.
2. Implement the scoped fix and re-run the reproduction.
3. Check neighboring code for the same pattern (variants).
4. Produce a short report: cause, fix, proof, remaining risk.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
