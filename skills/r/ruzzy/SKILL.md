---
name: "ruzzy"
description: "Fuzz Ruby code/extensions with Ruzzy."
---

# Ruzzy Ruby Fuzzing

## Purpose
Fuzz Ruby code/extensions with Ruzzy.

## Method
1. Harness the Ruby entry point parsing untrusted input.
2. Seed with valid samples; watch for crashes in native extensions.
3. Minimize reproducers to plain Ruby scripts.
4. Add regression tests for each finding.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
