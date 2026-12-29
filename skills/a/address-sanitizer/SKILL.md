---
name: "address-sanitizer"
description: "Use AddressSanitizer to find memory errors in native code you build."
---

# AddressSanitizer

## Purpose
Use AddressSanitizer to find memory errors in native code you build.

## Method
1. Build with -fsanitize=address and debug symbols; run the test suite and fuzz corpus.
2. Triage reports by first invalid access, not the crash site.
3. Fix root cause and add the triggering input as a regression test.
4. Note ASan's blind spots (uninitialized reads need MSan).

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
