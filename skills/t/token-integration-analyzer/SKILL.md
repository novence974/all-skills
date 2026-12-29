---
name: "token-integration-analyzer"
description: "Analyze ERC-20/asset integrations for fee-on-transfer, rebasing, callback and decimal pitfalls."
---

# Token Integration Analysis

## Purpose
Analyze ERC-20/asset integrations for fee-on-transfer, rebasing, callback and decimal pitfalls.

## Method
1. Classify each integrated token: standard, fee-on-transfer, rebasing, pausable, callback (ERC-777).
2. Verify balance-delta accounting instead of trusting transfer amounts.
3. Check decimal assumptions and approval race handling.
4. Test integration against a mock of each non-standard behavior.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
