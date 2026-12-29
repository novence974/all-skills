---
name: "ossfuzz"
description: "Integrate a project with OSS-Fuzz for continuous fuzzing."
---

# OSS-Fuzz Integration

## Purpose
Integrate a project with OSS-Fuzz for continuous fuzzing.

## Method
1. Provide build script and harnesses that compile in the OSS-Fuzz environment.
2. Ensure harnesses are deterministic and fast; add seed corpora.
3. Route crash reports to maintainers with reproduction inputs.
4. Fix findings promptly; stale OSS-Fuzz issues become public.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
