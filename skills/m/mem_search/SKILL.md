---
name: "mem_search"
description: "Start from the user goal and the current state of the work. Apply this method for layered workflow for querying past agent sessions filtering observation ids and timelines before retrieving raw tool payloads to save context tokens."
---

# Persistent Cross-Session Agent Memory Search

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for layered workflow for querying past agent sessions-filtering observation ids and timelines before retrieving raw tool payloads to save context tokens.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Preserves institutional memory of past fixes and architecture choices across IDE sessions.

- Aim for this outcome. Avoids dumping huge raw transcripts by progressively narrowing search to timeline anchors.

- Use this approach when the task involves the following. Answering "how did we solve this bug last week?" across Cursor or Claude Code sessions.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Search only memory the user has authorized Muse to use. Return the minimum relevant context, distinguish recorded facts from inference, and never expose private memory to another person or service.

## Example requests

- Search persistent session memory with mem-search to recall how we fixed the deployment pipeline error.

## Source and attribution

- Adapted for Muse from the catalog entry for `mem-search` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: thedotmack/claude-mem/tree/main/claude-mem-cursor/skills/mem-search . Upstream license noted by the catalog: Apache-2.0. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
