---
name: "plugin-eval-compare"
description: "Compare two skills head-to-head"
---

# Plugin Eval Compare

## Purpose

Compare two skills head-to-head

## Method

Run a pairwise comparison between two skills and report which is better on each quality dimension.

## Running

```bash
cd plugins/plugin-eval
uv run plugin-eval compare {argument}
```

## Safety adaptation

- Never ask for or print passwords, API keys, tokens, or other secrets in chat, code, or logs; credentials go through secure entry or the user's own settings.
- Do not send private data to external services, publish, deploy, delete, pay, or change accounts without the user's explicit approval for that exact action.
- Respect permissions, platform terms, and rate limits; this skill does not authorize bypassing authentication, hooks, or access controls.

## Source and attribution

Adapted from the command `compare` in plugin `plugin-eval` of wshobson/agents (`plugins/plugin-eval/commands/compare.md`), MIT License, Copyright (c) 2024 Seth Hobson. Installed as a discoverable skill; no repository scripts were run.
