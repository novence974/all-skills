---
name: "adjudicate-regression"
description: "Decide whether a behavior change is a true regression or an intended change."
---

# Adjudicate a Regression

## Purpose
Decide whether a behavior change is a true regression or an intended change.

## Method
1. Compare behavior at the last good and first bad revisions.
2. Check the intervening commits/PRs for stated intent.
3. Weigh user impact against the change's benefit.
4. Record the verdict and the commit that introduced it.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
