---
name: "wycheproof"
description: "Test cryptographic implementations against Wycheproof vectors."
---

# Wycheproof Crypto Tests

## Purpose
Test cryptographic implementations against Wycheproof vectors.

## Method
1. Run the vector sets matching each algorithm/mode you implement.
2. Treat any accepted invalid vector as a security finding.
3. Check edge cases: invalid curves, malleable signatures, weak parameters.
4. Re-run vectors after any crypto dependency upgrade.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
