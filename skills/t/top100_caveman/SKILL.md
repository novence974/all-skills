---
name: "top100_caveman"
description: "Start from the user goal and the current state of the work. Apply this method for cuts coding agent output tokens by up to 65% by removing conversational fluff while keeping every technical fact, command, and diff intact."
---

# Token-Saving Terse Coding Mode (Caveman)

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for cuts coding-agent output tokens by up to 65% by removing conversational fluff while keeping every technical fact, command, and diff intact.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Significantly lowers API token spend during long Claude Code or Cursor sessions.

- Aim for this outcome. Delivers answer-first technical precision tailored for fast terminal reading.

- Use this approach when the task involves the following. Long debugging or refactoring sessions where token efficiency and fast scanning matter.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Be terse without dropping warnings, numbers, uncertainty or approval needs. Restore full clarity whenever brevity could cause a wrong or unsafe action.

## Example requests

- Activate caveman mode for this session and inspect why our build pipeline is slowing down.

## Source and attribution

- Adapted for Muse from the catalog entry for `caveman` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: JuliusBrussee/caveman/tree/main/plugins/caveman/skills/caveman . Upstream license noted by the catalog: Apache-2.0. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
