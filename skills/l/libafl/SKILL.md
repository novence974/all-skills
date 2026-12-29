---
name: "libafl"
description: "Build custom fuzzers with LibAFL when off-the-shelf tools do not fit."
---

# LibAFL Fuzzing

## Purpose
Build custom fuzzers with LibAFL when off-the-shelf tools do not fit.

## Method
1. Compose corpus, mutators, scheduler and feedback for the target's structure.
2. Use in-process execution and crash deduplication by stack.
3. Benchmark executions/sec and coverage against a baseline fuzzer.
4. Keep the fuzzer code reviewed; it runs untrusted-input-adjacent logic.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
