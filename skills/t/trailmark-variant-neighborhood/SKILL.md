---
name: "trailmark-variant-neighborhood"
description: "Explore code neighborhoods around a known bug to find variants."
---

# Variant Neighborhood Analysis

## Purpose
Explore code neighborhoods around a known bug to find variants.

## Method
1. Take the buggy function and examine graph neighbors (callers, callees, siblings).
2. Look for the same pattern with weaker guards nearby.
3. Check copy-pasted variants across modules.
4. Report variants with the same evidence standard as the original.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
