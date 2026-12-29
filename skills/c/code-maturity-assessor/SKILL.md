---
name: "code-maturity-assessor"
description: "Score a codebase's security maturity across testing, documentation, access control and operational readiness."
---

# Code Maturity Assessment

## Purpose
Score a codebase's security maturity across testing, documentation, access control and operational readiness.

## Method
1. Rate each dimension with evidence from the repo, not impressions.
2. Separate missing controls from controls that exist but are unenforced.
3. Prioritize gaps by exploitability and remediation cost.
4. Produce a short roadmap ordered by risk reduction per effort.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
