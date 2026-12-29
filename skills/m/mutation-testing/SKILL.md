---
name: "mutation-testing"
description: "Configure mutation testing, analyze surviving mutants and strengthen weak tests."
---

# Mutation Testing

## Purpose
Configure mutation testing, analyze surviving mutants and strengthen weak tests.

## Method
1. Pick mutation operators matching the language and risk areas first.
2. Run mutants on the most critical modules; record kill rate per module.
3. For each surviving mutant, decide: missing test, equivalent mutant, or dead code.
4. Add targeted tests that kill survivors without bloating the suite.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
