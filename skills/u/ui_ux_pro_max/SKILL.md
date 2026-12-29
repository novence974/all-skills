---
name: "ui_ux_pro_max"
description: "Choose and justify a UI/UX direction from the product type, audience, platform,"
---

# UI/UX Pro Max — Product-Fit Design Intelligence

## Purpose

Choose and justify a UI/UX direction from the product type, audience, platform,
and constraints before styling anything. Use for new pages, redesigns, design
systems, interface reviews, RTL/Arabic interfaces, and cases where a design
looks like a generic AI template. This complements `taste_skill` (art
direction) and `interface_refinement` (fixing an existing page): this skill
decides *which* pattern, style family, palette mood, typography mood, and
anti-patterns fit the product, and records the decision so later pages stay
consistent without becoming identical.

## Method

1. **Classify before decorating.** Name the product type (game, dashboard,
   commerce, editorial, tool, community…), the audience and context of use,
   the platform and stack already in the project, and the one job each screen
   must do. Never assume a stack or a style family; detect or ask.
2. **Reason from product to pattern.** For the product type, state the
   recommended layout pattern, the style families that fit, the colour and
   typography *mood* (not just hex values), and — explicitly — the
   anti-patterns for this product: what would make it look wrong, generic, or
   untrustworthy to its audience. A direction without a named anti-pattern
   list is unfinished.
3. **Apply checks in priority order.** Accessibility first (contrast ≥ 4.5:1
   for body text, visible focus, keyboard path, labelled icon buttons), then
   touch/interaction (≥ 44×44px targets, spacing, loading feedback), then
   performance (reserved space, no layout shift), style consistency, layout
   and responsive behaviour (no horizontal scroll, zoom allowed), typography
   and colour tokens, motion that conveys meaning with reduced-motion
   respected, forms with visible labels and errors beside the field,
   predictable navigation, and finally charts that never rely on colour alone.
4. **One dominant intent per decision.** When researching or comparing
   options, frame each question around a single concern plus one constraint
   (product, platform, or interaction). Verify that a reference actually
   matches the product and platform before applying it; if nothing verified
   fits, say so and label general guidance as a fallback instead of dressing
   it up as a match.
5. **RTL is a design input, not a flip at the end.** For Arabic/Hebrew/
   Persian/Urdu interfaces, classify each chosen pattern as fully mirrorable,
   mirrorable with per-component checks (icons, carousels, motion paths,
   charts, board coordinates), or direction-encoding. Prefer fully mirrorable
   patterns; flag caveats before recommending a direction-encoding style.
6. **Persist the system, allow page overrides.** Record one master design
   decision (pattern, style, palette, typography, effects, anti-patterns,
   checklist) and let individual pages override only what their job requires,
   with the reason written down. Read the existing master before regenerating
   it; never silently discard prior decisions.
7. **Pre-delivery checklist.** No emoji as icons (use SVG), clickable
   elements look clickable, interaction timing fits platform and user
   preference, contrast and focus verified, reduced-motion respected, text
   and badges reflow without clipping, and layout checked at phone, tablet,
   laptop, and wide widths.

## Anti-template discipline

- Derive the visual language from the product's own world (its objects,
  rituals, vocabulary, history) before reaching for a style catalogue. For
  «شطرنج العرب» that means board coordinates, notation, club/editorial
  typography, and the site's existing colours — not a borrowed SaaS look.
- Treat catalogue styles (glassmorphism, bento, aurora, clay…) as candidates
  to argue for, never defaults. Reject purple/pink AI gradients, uniform
  rounded cards, repeated soft shadows, and symmetric feature grids unless
  the product genuinely calls for them.
- Vary composition by screen job: a login form, an admin ledger, and a live
  bot console should not share one card layout. Consistency lives in tokens
  and type, not in identical boxes.
- Show the user the design for review before building when they ask to see
  and edit it first; their verdict on look and feel beats any catalogue.

## Safety adaptation

- Do not run the upstream repository's CLI, search scripts, or package
  installers, and do not copy its data files into a project. Apply the
  reasoning method with Muse's own tools and the project's existing stack.
- Recommendations never override the user's instructions, brand rules, or
  repository conventions. Do not put private project data into external
  searches or persisted design files.
- Do not install packages, fonts, or icon sets, or change a project's stack,
  without the user's approval; prefer assets already in the project.

## Source and attribution

Adapted in original wording from the method described by
nextlevelbuilder/ui-ux-pro-max-skill
(MIT License, © 2024 Next Level Builder). No upstream code, scripts, or data
files are included; the upstream catalogue sizes and reasoning approach are
summarised as method only.
