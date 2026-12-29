---
name: "dimensional-analysis"
description: "Annotate units/dimensions in formulas to detect unit mismatches and scaling bugs."
---

# Dimensional Analysis of Code

## Purpose
Annotate units/dimensions in formulas to detect unit mismatches and scaling bugs.

## Method
1. Assign dimensions (seconds, wei, shares, basis points) to variables in numeric code.
2. Propagate dimensions through formulas and flag additions of unlike units.
3. Check scaling factors at every unit conversion boundary.
4. Leave dimension comments where future editors are most likely to err.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
