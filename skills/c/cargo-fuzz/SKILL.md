---
name: "cargo-fuzz"
description: "Fuzz Rust targets with cargo-fuzz/libFuzzer."
---

# cargo-fuzz

## Purpose
Fuzz Rust targets with cargo-fuzz/libFuzzer.

## Method
1. Create a fuzz target per untrusted-input entry point; keep targets deterministic.
2. Seed corpus with valid samples; run with sanitizers enabled.
3. Minimize crashes and convert them into unit tests.
4. Track coverage so new code paths get fuzzed, not just old ones.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
