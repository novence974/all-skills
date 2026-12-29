---
name: "mermaid-to-proverif"
description: "Translate protocol diagrams (Mermaid) into ProVerif models for verification."
---

# Mermaid to ProVerif

## Purpose
Translate protocol diagrams (Mermaid) into ProVerif models for verification.

## Method
1. Map parties/messages/keys from the diagram to ProVerif processes and channels.
2. State secrecy/authentication queries explicitly.
3. Model the attacker as Dolev-Yao unless justified otherwise.
4. Interpret counterexamples back onto the diagram for the team.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
