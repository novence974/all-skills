---
name: "local_llm_router"
description: "Decide which local model answers which query when no cloud model is available, and pack context to fit small windows."
---

# Local LLM Router (Offline/Air-Gapped)

## Purpose

Decide which local model answers which query when no cloud model is available, and pack context to fit small windows.

## Method

1. Inventory local models with real sizes and RAM fit for the device before routing anything.
2. Route by task: small/fast model for classification and boilerplate, larger coder model for implementation, none for tasks beyond local ability — say so.
3. Pack context deliberately: relevant files only, summarised history, explicit output format.
4. Log routing decisions and failures so the table improves from evidence.

## Safety adaptation

- Local means local: no silent fallback to cloud APIs; no sending private code to external services. Respect device RAM limits.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/local-llm-router (no root licence found; original adapted wording). No code from the source
repository was run or copied.
