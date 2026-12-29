---
name: "firebase-apk-scanner"
description: "Scan Android APKs you own for exposed Firebase endpoints and permissive database rules."
---

# Firebase APK Misconfiguration Scan

## Purpose
Scan Android APKs you own for exposed Firebase endpoints and permissive database rules.

## Method
1. Extract Firebase URLs/keys from the APK of an app you own or may test.
2. Check whether database rules allow unauthenticated read/write using safe, minimal probes.
3. Distinguish public-by-design config from genuinely exposed data.
4. Report exposure scope and the rule change that closes it; never bulk-download user data.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
