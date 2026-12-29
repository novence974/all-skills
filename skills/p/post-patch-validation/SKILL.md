---
name: "post-patch-validation"
description: "After a patch, hunt missed variants and regressions with reproducible evidence."
---

# Post-Patch Validation

## Purpose
After a patch, hunt missed variants and regressions with reproducible evidence.

## Method
1. Search the codebase for the same pattern the patch fixed elsewhere.
2. Re-run reproduction plus adjacent test areas; compare before/after.
3. Probe edge cases around the fix boundary (empty, max, concurrent).
4. Report validation gaps explicitly instead of implying full coverage.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
