---
name: "entry-point-analyzer"
description: "Identify state-changing entry points in smart contracts to scope a security audit."
---

# Contract Entry-Point Analysis

## Purpose
Identify state-changing entry points in smart contracts to scope a security audit.

## Method
1. List all externally reachable functions and classify read-only vs state-changing.
2. For each state-changing entry point, record caller restrictions and assets moved.
3. Draw the entry-point-to-state graph to find unguarded paths to critical state.
4. Use the map to order audit effort by reachable impact.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
