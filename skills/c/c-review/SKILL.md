---
name: "c-review"
description: "Comprehensive C/C++ security review with coverage checked against a parse of the source."
---

# C/C++ Security Code Review

## Purpose
Comprehensive C/C++ security review with coverage checked against a parse of the source.

## Method
1. Inventory translation units and confirm every file was actually reviewed, not sampled silently.
2. Hunt memory errors: bounds, lifetime, double-free, uninitialized reads, integer overflow into allocation sizes.
3. Trace untrusted input to sinks (copy, format, exec, path) across function boundaries.
4. Verify fixes compile with sanitizers and add a regression test per finding.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
