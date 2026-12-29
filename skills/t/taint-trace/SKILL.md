---
name: "taint-trace"
description: "Trace untrusted data from sources to sensitive sinks."
---

# Taint Tracing

## Purpose
Trace untrusted data from sources to sensitive sinks.

## Method
1. Enumerate sources (network, file, IPC, user input) and sinks (exec, query, path, deserialization).
2. Follow data flow through transformations; check each sanitizer actually neutralizes for that sink.
3. Flag flows where validation happens on a copy but the original is used.
4. Report each taint path with the missing/weak sanitization point.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
