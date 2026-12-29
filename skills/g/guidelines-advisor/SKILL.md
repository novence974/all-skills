---
name: "guidelines-advisor"
description: "Apply chain-specific secure-development guidelines while writing or reviewing smart contracts."
---

# Secure Contract Guidelines Advisor

## Purpose
Apply chain-specific secure-development guidelines while writing or reviewing smart contracts.

## Method
1. Identify the chain/framework first; guidelines differ per platform.
2. Check the design against access-control, upgradeability and external-call guidelines before coding.
3. Flag guideline deviations explicitly with the risk they introduce.
4. Prefer platform idioms (checks-effects-interactions, pull payments) over ad-hoc patterns.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
