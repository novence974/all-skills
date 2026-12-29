---
name: "testing-handbook-generator"
description: "Generate a project testing handbook: fuzzers, static analysis, sanitizers, coverage plan."
---

# Testing Handbook Generator

## Purpose
Generate a project testing handbook: fuzzers, static analysis, sanitizers, coverage plan.

## Method
1. Inventory languages, parsers and untrusted-input surfaces.
2. Recommend concrete tools per surface with setup commands.
3. Define CI gates: which checks block merges vs warn.
4. Include corpus management and crash-triage process.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
