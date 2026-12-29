---
name: "cinematic_scrub_landing"
description: "Make a landing page where scrolling drives a hero video frame by frame, with sections that follow the video's narrative arc."
---

# Cinematic Scrub Landing Page

## Purpose

Make a landing page where scrolling drives a hero video frame by frame, with sections that follow the video's narrative arc.

## Method

1. Confirm the source video rights and length; extract frames at a fixed rate sized for the web, not full resolution.
2. Preload frames progressively; draw to canvas on scroll with requestAnimationFrame and a reduced-motion fallback poster.
3. Structure sections as narrative beats (hook, tension, proof, offer) synced to scroll progress ranges.
4. Budget total frame weight, test on a mid phone, and provide a static fallback when data-saver or reduced motion is on.

## Safety adaptation

- Use only video the owner has rights to; no autoplay sound; respect reduced-motion and data-saver preferences.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/cinematic-scrub-landing, parallax-landing-page, video-to-landing-page (merged; original adapted wording). No code from the source
repository was run or copied.
