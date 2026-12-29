---
name: "ponytail_audit"
description: "Start from the user goal and the current state of the work. Apply this method for senior engineer repository audit ranking correctness, security vulnerabilities, real load bottlenecks, missing tests, and dead code to delete."
---

# Full-Repo Engineering & Security Audit

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for senior-engineer repository audit ranking correctness, security vulnerabilities, real load bottlenecks, missing tests, and dead code to delete.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Traces end-to-end user input, auth, payments, and shared state before production incidents hit.

- Aim for this outcome. Identifies redundant abstraction and dead code to keep the codebase lean and testable.

- Use this approach when the task involves the following. Pre-launch codebase auditing or onboarding onto an inherited repository.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Audit read only first and separate confirmed findings from suspicions. Do not print secret values, exploit findings, or delete code without approval.

## Example requests

- Run a full ponytail-audit on our backend API routes and rank critical security and load issues first.

## Source and attribution

- Adapted for Muse from the catalog entry for `ponytail-audit` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: DietrichGebert/ponytail/tree/main/.openclaw/skills/ponytail-audit . Upstream license noted by the catalog: MIT. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
