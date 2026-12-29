---
name: "diagramming-code"
description: "Generate accurate architecture/call diagrams from code structure."
---

# Diagramming Code

## Purpose
Generate accurate architecture/call diagrams from code structure.

## Method
1. Derive diagrams from parsed code, not hand-drawn guesses.
2. Choose one view per diagram (calls, data flow, components) to stay readable.
3. Label trust boundaries and external inputs.
4. Regenerate after major refactors; stale diagrams mislead audits.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
