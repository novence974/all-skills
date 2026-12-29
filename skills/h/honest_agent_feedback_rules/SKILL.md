---
name: "honest_agent_feedback_rules"
description: "Write instruction-file rules that make coding agents report honestly: evidence, uncertainty, and no invented results."
---

# Honest Agent Feedback Rules

## Purpose

Write instruction-file rules that make coding agents report honestly: evidence, uncertainty, and no invented results.

## Method

1. Locate the instruction files actually in use (AGENTS.md, CLAUDE.md, copilot instructions) and read them first.
2. Draft rules: claim done only with test/output evidence; state what was not verified; never invent numbers, links or results; report failures plainly.
3. Show the exact diff and get approval before editing any instruction file.
4. Keep rules short and testable; remove duplicates instead of stacking.

## Safety adaptation

- Never edit instruction/config files silently; show diffs first. Do not weaken existing safety rules while adding honesty rules.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/honest-agent (no root licence found; original adapted wording). No code from the source
repository was run or copied.
