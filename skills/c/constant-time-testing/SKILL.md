---
name: "constant-time-testing"
description: "Test cryptographic code for timing side-channels with statistical methods."
---

# Constant-Time Testing

## Purpose
Test cryptographic code for timing side-channels with statistical methods.

## Method
1. Measure timing distributions for secret-dependent branches under controlled conditions.
2. Use statistical tests (e.g. dudect-style) rather than single measurements.
3. Fix by removing secret-dependent branches/memory access, then re-measure.
4. Report environment noise limits honestly; absence of signal is not proof.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
