---
name: "migrate-orjson-to-meteorjson"
description: "Migrate direct orjson imports to meteorjson and report remaining transitive dependencies."
---

# Migrate orjson to meteorjson

## Purpose
Migrate direct orjson imports to meteorjson and report remaining transitive dependencies.

## Method
1. Find direct orjson imports and map each call to the meteorjson equivalent.
2. Check behavioral differences: bytes vs str, datetime handling, error types.
3. Run the test suite and compare serialization outputs on fixtures.
4. Report transitive orjson dependents that remain and why.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
