---
name: "slicing-code-context"
description: "Slice minimal relevant code context for reviewing a function or finding."
---

# Slicing Code Context

## Purpose
Slice minimal relevant code context for reviewing a function or finding.

## Method
1. Start from the function/finding and pull callers, callees and types it touches.
2. Stop at trust boundaries and library calls; summarize those instead.
3. Keep the slice small enough to reason about completely.
4. Note what was excluded so reviewers know the limits.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
