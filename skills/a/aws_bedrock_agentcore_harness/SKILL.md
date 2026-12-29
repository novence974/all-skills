---
name: "aws_bedrock_agentcore_harness"
description: "Take an agent idea or an existing agent and fit it to the Bedrock AgentCore runtime contract without rewriting its core logic."
---

# AWS Bedrock AgentCore Harness

## Purpose

Take an agent idea or an existing agent and fit it to the Bedrock AgentCore runtime contract without rewriting its core logic.

## Method

1. Inventory the agent: entry point, tools, state/memory needs, external calls, latency and cost envelope.
2. Map each need to the harness surface (runtime session, tool gateway, memory, identity/IAM role, observability) and note gaps explicitly.
3. Keep credentials in IAM roles and secret stores; the agent code never embeds keys.
4. Test locally with mocked tools first, then a single-session smoke deploy, then staged rollout with rollback.
5. Verify logs/traces show tool calls and failures before calling it deployed.

## Safety adaptation

- Never ask for AWS keys in chat; deployments, IAM changes and spending need the owner's explicit approval. Free/no-card limits stated plainly.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/aws-harness (no root licence found; original adapted wording, attribution retained). No code from the source
repository was run or copied.
