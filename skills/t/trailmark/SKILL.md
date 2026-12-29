---
name: "trailmark"
description: "Code graph analysis for audits: structure, taint modeling, context slicing, diagrams."
---

# Trailmark Code Graph

## Purpose
Code graph analysis for audits: structure, taint modeling, context slicing, diagrams.

## Method
1. Build the code graph for the target revision.
2. Query entry points, sinks and paths between them to scope review.
3. Slice bounded context per finding for focused analysis.
4. Export diagrams/findings in reviewable form with queries recorded.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
