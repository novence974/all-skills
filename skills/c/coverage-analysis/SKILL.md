---
name: "coverage-analysis"
description: "Analyze code coverage from fuzzing/tests to find unreached, risky code."
---

# Fuzzing Coverage Analysis

## Purpose
Analyze code coverage from fuzzing/tests to find unreached, risky code.

## Method
1. Collect coverage from the fuzz corpus and test suite together.
2. List uncovered functions handling untrusted input first.
3. Improve seeds/harness to reach uncovered branches instead of only running longer.
4. Track coverage trend per release to catch regressions.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
