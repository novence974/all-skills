---
name: "git_guardrails_claude_code"
description: "git guardrails claude code"
---

# Git Guardrails for Claude Code

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for safety rules and branch protections to prevent autonomous ai agents from making destructive commits.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Protects main branches from accidental force-pushes or unchecked changes.

- Aim for this outcome. Requires explicit user confirmation before committing sensitive configuration files.

- Use this approach when the task involves the following. Configuring safe autonomous agent coding sessions in local terminals.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Guardrails must never weaken repository protection or bypass required approvals. Block destructive Git actions by default, verify branch and remote before writing, and preserve user work.

## Example requests

- Install Git guardrails in our environment to block destructive commands like reset --hard and force push.

## Source and attribution

- Adapted for Muse from the catalog entry for `git-guardrails-claude-code` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: mattpocock/skills/tree/main/skills/misc/git-guardrails-claude-code . Upstream license noted by the catalog: MIT. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
