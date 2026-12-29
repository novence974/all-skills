---
name: "aws_strands_agents"
description: "Design agent logic with Strands: one agent, its tools, and only as much multi-agent structure as the task earns."
---

# AWS Strands Agents SDK

## Purpose

Design agent logic with Strands: one agent, its tools, and only as much multi-agent structure as the task earns.

## Method

1. Define the agent's job, model provider and tool list before writing code; each tool gets a narrow typed interface.
2. Add hooks for logging, approval gates on destructive tools, and retry limits.
3. Use multi-agent patterns (agents-as-tools, swarm, graph) only when a single agent demonstrably fails.
4. Test tools in isolation with fixtures, then the agent loop with a fake model, then live.

## Safety adaptation

- Tools that send, delete, pay or publish require explicit owner approval at runtime; no secrets in code or chat.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/aws-strands (no root licence found; original adapted wording). No code from the source
repository was run or copied.
