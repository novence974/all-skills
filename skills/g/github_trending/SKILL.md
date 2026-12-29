---
name: "github_trending"
description: "Report what is trending on GitHub for a language/period and why it matters, without hype."
---

# GitHub Trending Discovery

## Purpose

Report what is trending on GitHub for a language/period and why it matters, without hype.

## Method

1. Fetch the trending list for the requested language and period from GitHub's public trending page.
2. For each repo: name, stars gained, one-line purpose, licence, last activity; flag archived or licence-less repos.
3. Dedupe against projects the owner already tracks or installed; mark genuinely new ones.
4. Summarise patterns (what categories are rising) separately from the raw list.

## Safety adaptation

- Read-only discovery; installing or running any trending repo's code needs separate review and approval. Respect rate limits.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/github-trending (no root licence found; original adapted wording). No code from the source
repository was run or copied.
