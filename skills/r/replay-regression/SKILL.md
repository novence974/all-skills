---
name: "replay-regression"
description: "Replay a recorded failing scenario against other revisions to confirm scope."
---

# Replay a Regression

## Purpose
Replay a recorded failing scenario against other revisions to confirm scope.

## Method
1. Replay identical inputs at good, bad and fixed revisions.
2. Keep environment and data identical across replays.
3. Record outputs verbatim for comparison.
4. Confirm the fix revision passes the same replay.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
