---
name: "marketing_loops"
description: "Turn a recurring marketing chore into an agent loop with memory, guardrails and a human decision point."
---

# Marketing Loops for Agents

## Purpose

Turn a recurring marketing chore into an agent loop with memory, guardrails and a human decision point.

## Method

1. Define trigger/cadence, inputs, and the single output (report, draft, alert) per run.
2. Give the loop memory: last run's findings and decisions, so it reports deltas not repeats.
3. Set guardrails: read-only by default; drafts not sends; escalate anomalies to a human.
4. Review loop output weekly at first; tighten or retire loops that produce noise.

## Safety adaptation

- Loops never send, publish or spend without approval; respect rate limits and platform terms; personal data minimised.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from coreyhaines31/marketingskills — skills/marketing-loops (MIT; original adapted wording). No code from the source
repository was run or copied.
