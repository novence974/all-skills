---
name: "libfuzzer"
description: "Use libFuzzer for in-process coverage-guided fuzzing of C/C++ targets."
---

# libFuzzer

## Purpose
Use libFuzzer for in-process coverage-guided fuzzing of C/C++ targets.

## Method
1. Implement LLVMFuzzerTestOneInput calling the target parser deterministically.
2. Build with sanitizers and coverage instrumentation.
3. Seed corpus and dictionary from the format; run long enough for coverage to plateau.
4. Minimize and regression-test crashes.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
