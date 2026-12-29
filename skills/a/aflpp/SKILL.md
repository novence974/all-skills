---
name: "aflpp"
description: "Set up AFL++ coverage-guided fuzzing for native targets you own."
---

# AFL++ Fuzzing

## Purpose
Set up AFL++ coverage-guided fuzzing for native targets you own.

## Method
1. Build an instrumented harness that feeds input via stdin/file without network or GUI.
2. Seed with valid samples and a dictionary of format keywords.
3. Run parallel instances with different mutators; deduplicate crashes by stack hash.
4. Minimize and regression-test every unique crash.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
