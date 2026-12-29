# Stages 0–3 — detail

Extended guidance for brief, screen options, design, and screens on sample data. The stage contracts are in `stages.md`; open this when running one of these stages.

## 0 — Brief

- Ask what you need first; then write, stop, and list the open entries. The owner's idea is a few sentences: who it is for, what they do with it, what they get. When the owner has already accepted a proposal and said go on every suggestion, write instead, and list what you decided as provisional entries for one read (`decisions.md`). (`2026-10-30`, an evals product.)
- The `product` pack's skills (`market-segments`, `beachhead-segment`, `value-curve`, `value-proposition`) can sharpen a draft; what they produce is a draft the owner confirms, not a decision.

## 1 — Screen options

- Keep the options panel in the artifact: every open decision a screen can show, plus other choices found while drawing it. With the `product` pack, `propose` § 7 says how picks come back. Without it, the person picks on the page where the host saves picks, or answers in the chat, and each pick goes into the page's file and the decision log in the same turn.

## 2 — Design

- Why skipping design needs the owner (`2026-11-03`, an evals product: design was skipped by a recorded decision, "setup before design and screens", and nothing brought it back: no artboards, and its builder, Codex with no pack installed, never read the method, and the owner's click-through found five layout bugs.)
- Design the first two screens with their empty states: the member's main screen (desktop) and the public's, if the product has one (phone). For a live Q&A product those were the host's list of rooms and a participant's room page.
- Two genuinely different directions, shown as specimens on one page (the proposal's artifact when there is one), each with what it optimizes for and the trade-off. Stop; the owner picks — a single letter is enough. A direction the artifact already settled stands.
- Decide theming with the direction: one palette or two token sets. Either way the browser harness pins one colour scheme, and contrast floors are tested for every set that exists.
- After the pick: build the kit, rebuild the two screens from it, keep the artboards, commit, and stop again.
- Layout, copy, type, colour and what the kit contains are the agent's to propose. Real copy, an icon set, phone-first. The artifact's picks bind both directions.
- Adopt an existing design when the product must match something that already exists (another site, a sibling product). There are no directions to invent: extract its colours, type, spacing, radii and motion as tokens, its layout and components as primitives, and say in the kit's README what came from where. Keeping brand colours still runs the kit stage and completes the method's kit floor before screens. Where the source breaks a rule of the design method — a contrast floor, a raw value outside the tokens — keep the rule and say what you changed.

## 3 — Screens on sample data

- Add the kit tests the design method asks for: always contrast floors parsed from the tokens for every set, and no colour literal in the kit's stylesheet; then the pins for whatever the kit contains (the dialog's declarations, the button variants, complete wrapping). Pin the browser harness's colour scheme, with a comment saying why.
- Scaffold the app with Cache Components off. `create-next-app` 16.4.3 turns `cacheComponents` and `partialPrefetching` on by default (read `2026-11-02` in the package), and the rules on this stack assume both off: the nonce CSP, `force-dynamic` on every live read, the server-read theme. Pass `--no-cache-components`, check that `next.config` has neither line, and pin it with a source guard (`test-harness`) until those rules have a Cache Components version. (`2026-10-31`, an evals product's fresh app had both on.)
- A phone is a phone-sized viewport, not a resized window — the `test-harness` skill says why.
- Complete phase checks before previewing the first screens to the owner. Plan briefly, build, commit and run it. Follow the plan's phase boundary, here by default. Apply `release-gate` § Stage and phase close for the full checks, including the `ui-design` walkthrough, rendered pass, critique and audit for the new journeys. Send the URL and actions for the look review and record the pending preview. The next phase can start as `SKILL.md` § Find the stage you are in says.
- Invite owner adjustments while sample screens are cheapest to change. Use a flat list of what should happen. Keep the preview open if the owner is away; feedback becomes stages of the phase in flight.
- Done-when details: screenshot critique at 1440/768/390, three rounds at most; scored Impeccable-style audit (`ui-design`'s local checklists work without the collections); what the owner asked for in the click-through is in.
