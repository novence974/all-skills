---
name: "reproduce-bug"
description: "Build a minimal, deterministic reproduction for a reported bug."
---

# Reproduce a Bug

## Purpose
Build a minimal, deterministic reproduction for a reported bug.

## Method
1. Reduce the report to the smallest input/state that triggers it.
2. Pin versions and environment so others can reproduce identically.
3. Distinguish the bug from setup errors by testing a known-good baseline.
4. Hand over a single command or script that demonstrates it.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
