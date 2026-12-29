---
name: "graph-evolution"
description: "Track how a codebase's structure/graph changes across versions."
---

# Code Graph Evolution

## Purpose
Track how a codebase's structure/graph changes across versions.

## Method
1. Snapshot the code graph at release points.
2. Diff graphs to find new entry points, sinks or trust-boundary crossings.
3. Focus review on newly reachable sensitive code.
4. Report structural changes alongside line diffs.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
