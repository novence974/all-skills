---
name: "trailmark-review-gate"
description: "Gate merges on code-graph review of new sensitive paths."
---

# Trailmark Review Gate

## Purpose
Gate merges on code-graph review of new sensitive paths.

## Method
1. On each PR, diff the code graph for new entry points/sinks/edges.
2. Require security review when new paths cross trust boundaries.
3. Auto-approve structurally neutral changes to keep the gate credible.
4. Log gate decisions with the graph diff that caused them.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
