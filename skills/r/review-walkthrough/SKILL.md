---
name: "review-walkthrough"
description: "Generate an interactive walkthrough of branch changes with ordered diffs and anchored findings."
---

# Review Walkthrough

## Purpose
Generate an interactive walkthrough of branch changes with ordered diffs and anchored findings.

## Method
1. Order diffs by dependency so reviewers build context gradually.
2. Anchor each finding to the exact hunk it concerns.
3. Summarize intent per file before line-level detail.
4. End with open questions and risk areas, not just praise.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
