---
name: "vercel_cli_with_tokens"
description: "vercel cli with tokens"
---

# Vercel CLI & CI/CD Automation

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for automate build, deployment, domain linking, and environment variable synchronization via vercel cli.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Deploys directly from GitHub Actions and automated terminal workflows.

- Aim for this outcome. Manages production secrets and environment variables securely in CI.

- Use this approach when the task involves the following. Automating continuous deployment pipelines and headless deployments.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Use only credentials already stored through an approved secure connection. Never ask the user to paste a token in chat, print it, commit it, or place it in a command argument. Prefer scoped and short lived access, verify the target project before deployment, and stop for approval before production changes.

## Example requests

- Configure Vercel CLI with an automation token to deploy builds and attach custom domains via CI/CD.

## Source and attribution

- Adapted for Muse from the catalog entry for `vercel-cli-with-tokens` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: vercel-labs/agent-skills/tree/main/skills/vercel-cli-with-tokens . Upstream license noted by the catalog: MIT (reported in README). This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
