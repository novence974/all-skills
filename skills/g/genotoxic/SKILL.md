---
name: "genotoxic"
description: "Generate adversarial test inputs targeting specific code paths (defensive testing)."
---

# Genotoxic Test Generation

## Purpose
Generate adversarial test inputs targeting specific code paths (defensive testing).

## Method
1. Pick target branches handling untrusted input.
2. Generate inputs that satisfy path constraints to reach them.
3. Run generated inputs in a sandbox; record crashes/hangs as findings.
4. Convert useful inputs into regression tests.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
