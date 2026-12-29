---
name: "cvss-scoring"
description: "Produce CVSS v4.0 vectors with per-metric justification."
---

# CVSS v4.0 Scoring

## Purpose
Produce CVSS v4.0 vectors with per-metric justification.

## Method
1. Score base metrics from the vulnerability's actual preconditions, not worst-case fantasy.
2. Justify each metric in one line tied to evidence.
3. Provide the vector string and calculator link.
4. Note environmental factors that would raise or lower real-world severity.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
