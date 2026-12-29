---
name: "fuzzing-dictionary"
description: "Build format dictionaries that help fuzzers reach deep parser states."
---

# Fuzzing Dictionaries

## Purpose
Build format dictionaries that help fuzzers reach deep parser states.

## Method
1. Extract keywords, magic bytes and structural tokens from the format spec/samples.
2. Keep dictionaries small and high-signal; prune tokens that never help.
3. Pair dictionary with valid seed corpus for structure-aware mutation.
4. Measure coverage gain with and without the dictionary.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
