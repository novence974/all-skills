---
name: "plugin-eval-certify"
description: "Full quality certification with badge"
---

# Plugin Eval Certify

## Purpose

Full quality certification with badge

## Method

Run PluginEval at deep depth and assign a quality badge. For a skill directory, deep depth runs the static layer plus the experimental LLM judge and Monte Carlo layers. For a plugin directory, only the static layer runs.

For a skill, this makes 55 model calls through your Max plan. For a plugin directory, it makes none.

## Running

```bash
cd plugins/plugin-eval
uv run plugin-eval certify {argument} --output markdown
```

## Safety adaptation

- Never ask for or print passwords, API keys, tokens, or other secrets in chat, code, or logs; credentials go through secure entry or the user's own settings.
- Do not send private data to external services, publish, deploy, delete, pay, or change accounts without the user's explicit approval for that exact action.
- Respect permissions, platform terms, and rate limits; this skill does not authorize bypassing authentication, hooks, or access controls.

## Source and attribution

Adapted from the command `certify` in plugin `plugin-eval` of wshobson/agents (`plugins/plugin-eval/commands/certify.md`), MIT License, Copyright (c) 2024 Seth Hobson. Installed as a discoverable skill; no repository scripts were run.
