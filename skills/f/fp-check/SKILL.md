---
name: "fp-check"
description: "Systematically verify whether a reported security bug is real before acting on it."
---

# False-Positive Verification

## Purpose
Systematically verify whether a reported security bug is real before acting on it.

## Method
1. Restate the claim as a concrete precondition, trigger and impact.
2. Try to refute it: find the guard, invariant or unreachable path that blocks it.
3. If it survives refutation, build the smallest reproduction in an authorized environment.
4. Record verdict (confirmed/refuted/uncertain) with the decisive evidence.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
