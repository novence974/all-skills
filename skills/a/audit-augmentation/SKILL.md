---
name: "audit-augmentation"
description: "Augment a manual audit with code-graph queries to find missed paths."
---

# Audit Augmentation

## Purpose
Augment a manual audit with code-graph queries to find missed paths.

## Method
1. Build a code graph of the target and query callers/callees of sensitive sinks.
2. List paths from entry points to sinks that manual review did not cover.
3. Review each uncovered path or document why it is safe.
4. Record graph queries used so the audit is reproducible.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
