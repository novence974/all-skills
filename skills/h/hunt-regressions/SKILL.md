---
name: "hunt-regressions"
description: "Find regressions across PRs/commits using discovery, reproduction and replay."
---

# Hunt Regressions

## Purpose
Find regressions across PRs/commits using discovery, reproduction and replay.

## Method
1. Bisect with an automated good/bad test rather than eyeballing.
2. Replay the failing scenario at candidate commits to confirm.
3. Check merged PRs in the window for changes touching the failing path.
4. Report the introducing commit and a minimal reproduction.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
