---
name: "yara-rule-authoring"
description: "Author YARA detection rules with linting, atom analysis and best practices for defensive detection."
---

# YARA Rule Authoring

## Purpose
Author YARA detection rules with linting, atom analysis and best practices for defensive detection.

## Method
1. Build rules from stable strings/byte patterns, avoiding overly generic atoms.
2. Lint rules and check atom quality/performance on a sample corpus.
3. Test against known-good files to measure false positives.
4. Document the threat each rule detects and its expected false-positive sources.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
