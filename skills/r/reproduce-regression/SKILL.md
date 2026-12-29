---
name: "reproduce-regression"
description: "Turn a regression report into a deterministic reproduction."
---

# Reproduce a Regression

## Purpose
Turn a regression report into a deterministic reproduction.

## Method
1. Reduce to minimal steps that fail on bad and pass on good revisions.
2. Eliminate flakiness (timing, ordering, network) or document it.
3. Pin data fixtures so the reproduction is stable.
4. Hand over one command that demonstrates good vs bad.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
