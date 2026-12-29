---
name: "trailmark-summary"
description: "Summarize a codebase from its code graph for onboarding/audit scoping."
---

# Trailmark Summary

## Purpose
Summarize a codebase from its code graph for onboarding/audit scoping.

## Method
1. Summarize components, entry points and external interfaces from the graph.
2. Highlight the largest and most-coupled modules.
3. List sensitive sinks and who can reach them.
4. Keep summary factual and regenerable, not marketing prose.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
