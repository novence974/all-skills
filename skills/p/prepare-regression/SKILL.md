---
name: "prepare-regression"
description: "Set up evidence and test harness before hunting a regression."
---

# Prepare Regression Hunt

## Purpose
Set up evidence and test harness before hunting a regression.

## Method
1. Capture the failing scenario as a repeatable script/test.
2. Identify the last known-good version and the search window.
3. Ensure builds at old revisions are reproducible in the sandbox.
4. Define the good/bad oracle before bisecting.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
