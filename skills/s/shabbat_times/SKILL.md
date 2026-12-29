---
name: "shabbat_times"
description: "Answer Hebrew-calendar questions and power calendar features with Hebcal data, correctly localised."
---

# Shabbat and Hebrew Calendar Times

## Purpose

Answer Hebrew-calendar questions and power calendar features with Hebcal data, correctly localised.

## Method

1. Resolve location (city/coordinates and timezone) before querying; times are location-specific.
2. Query Hebcal for candle-lighting, havdalah, holidays or Zmanim as asked; cache by date+location.
3. Present times in the user's timezone with the Hebrew date alongside.
4. Note custom differences (e.g. havdalah minutes) when they affect the answer.

## Safety adaptation

- Read-only public API use within its terms; no personal location data sent beyond the query the user asked for.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/shabbat-times (no root licence found; original adapted wording). No code from the source
repository was run or copied.
