---
name: "rust-review"
description: "Comprehensive Rust security review: unsafe boundary, memory safety, concurrency, panic-DoS, FFI, async."
---

# Rust Security Review

## Purpose
Comprehensive Rust security review: unsafe boundary, memory safety, concurrency, panic-DoS, FFI, async.

## Method
1. Audit every unsafe block: invariants documented, minimized, and encapsulated behind safe APIs.
2. Check panic paths reachable from untrusted input (unwrap/expect/indexing) for DoS.
3. Review FFI boundaries for ownership, null and lifetime errors.
4. Check async cancellation safety and lock ordering; emit findings in SARIF when tooling supports it.

## Safety adaptation
Defensive, authorized use only: apply to code, contracts, apps and systems you own or have explicit written permission to test. Never use this to exploit third-party systems, extract other people's data, or bypass access controls. Never ask for or print secrets, private keys or tokens in chat; use secure entry or the owner's own settings. Get explicit approval before destructive, external or production-affecting actions, and report findings to the owner through responsible channels.

## Source and attribution
Adapted in original wording from the Trail of Bits skills marketplace (trailofbits/skills), licensed CC-BY-SA-4.0 by Trail of Bits. No repository scripts were run and no files were copied verbatim; method summarized and safety-adapted for Muse.
