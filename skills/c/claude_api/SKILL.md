---
name: "claude_api"
description: "Start from the user goal and the current state of the work. Apply this method for best practices for anthropic claude api: prompt caching, streaming responses, tool calling, and token budgeting."
---

# Claude API Integration Patterns

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for best practices for anthropic claude api: prompt caching, streaming responses, tool calling, and token budgeting.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Reduces API latency and costs by up to 90% via prompt caching.

- Aim for this outcome. Implements robust structured JSON outputs and multi-turn tool calling.

- Use this approach when the task involves the following. Building production LLM features and enterprise chatbots with Claude.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Use only an approved connected account or secure credential flow. Never request or expose an API key in chat, logs, code or generated files. Respect provider limits and verify model behavior with a small real request before relying on it.

## Example requests

- Write Python code integrating the Claude Messages API with streaming responses and structured outputs.

## Source and attribution

- Adapted for Muse from the catalog entry for `claude-api` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: anthropics/skills/tree/main/skills/claude-api . Upstream license noted by the catalog: Check LICENSE in the skill folder (most example skills are reported as Apache-2.0). This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
