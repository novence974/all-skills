---
name: "crypto-protocol-diagram"
description: "Diagram cryptographic protocols: parties, messages, keys and trust assumptions."
---

# Crypto Protocol Diagram

## Purpose
Diagram cryptographic protocols: parties, messages, keys and trust assumptions.

## Method
1. Draw each party, message and key with who knows what at each step.
2. Mark authentication and confidentiality guarantees per message.
3. Flag missing binding (identity, session, transcript) in signed/encrypted payloads.
4. Use the diagram to drive verification or review questions.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
