---
name: "secure-workflow-guide"
description: "Run a secure development workflow for contracts: threat model, tests, static analysis, audit, deployment checks."
---

# Secure Contract Workflow

## Purpose
Run a secure development workflow for contracts: threat model, tests, static analysis, audit, deployment checks.

## Method
1. Threat-model actors, assets and privileged operations before implementation.
2. Gate merges on unit/invariant tests and static analysis with no new high findings.
3. Rehearse deployment and upgrade on a fork/testnet with the exact scripts used in production.
4. Record verification of deployed bytecode against the audited source.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
