---
name: "let-fate-decide"
description: "Use cryptographic randomness (tarot-style draw) to break ties in vague planning."
---

# Let Fate Decide

## Purpose
Use cryptographic randomness (tarot-style draw) to break ties in vague planning.

## Method
1. Use only for low-stakes, reversible choices where options are genuinely comparable.
2. Draw with a CSPRNG and record the seed/result so the choice is auditable.
3. Treat the draw as a prompt for discussion, not a decision-maker for consequential matters.
4. If the result feels wrong, that reaction itself is useful preference data.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
