---
name: "harness-writing"
description: "Write effective fuzz harnesses: fast, deterministic, in-process, state-reset."
---

# Fuzz Harness Writing

## Purpose
Write effective fuzz harnesses: fast, deterministic, in-process, state-reset.

## Method
1. Call the real parsing entry point; avoid reimplementing logic in the harness.
2. Reset global state between runs; no file/network dependence.
3. Reject oversized inputs early to keep executions fast.
4. Verify the harness finds a deliberately planted bug before long runs.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
