---
name: "vector-forge"
description: "Forge test vectors for parsers/protocols to probe edge cases defensively."
---

# Vector Forge

## Purpose
Forge test vectors for parsers/protocols to probe edge cases defensively.

## Method
1. Derive vectors from the spec: boundary lengths, encodings, optional fields.
2. Mutate valid vectors one field at a time to isolate parser behavior.
3. Run vectors in a sandbox; classify crashes/hangs/rejections.
4. Keep the vector set as a regression corpus.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
