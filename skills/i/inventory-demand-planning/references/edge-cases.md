# Inventory Demand Planning — Edge Cases Reference

> Tier 3 reference. Load on demand when a demand-planning situation does not resolve through standard forecasting and replenishment: conflicting signals, silent model failure, or financial exposure that justifies deeper analysis.

These are synthetic planning scenarios, not observed company outcomes. Find the case that most closely matches, follow its approach, and document every assumption and override so the decision can be audited at post-mortem. Full worked scenarios — situation, indicators, documentation lists, timelines, and financial workings — are in the detail files at the end; this document carries the decision, the numbers that must not be got wrong, and the traps.

## Safeguards that apply to every case

- Decay curves, competitor recovery, model adaptation times, service levels, and savings below are hypotheses to test against live data, not guarantees. No stockout probability follows from one mean/standard deviation or tracking-signal threshold.
- Count physical usable stock before purchasing. A phantom count difference is not automatically an order quantity.
- Time-phase inventory and firm receipts against forecast demand and usable shelf life; size any expedite at its actual arrival date.
- Keep units consistent: per store vs per chain, day vs week, units vs cases, cost vs revenue. Recompute every downstream cost after changing an input.
- Use calibrated scenario distributions and a cost/quantile policy, not a mean-only purchase-order rule. Forecast bands need calibrated coverage; WAPE/WMAPE is not a confidence interval.
- No purchase order, cancellation, allocation rule, price change, or destruction is executed without the responsible owner's approval. Preserve source data and event flags so contaminated history can be excluded from later training.

## 1. New product launch, zero history, no close analog

Example: private-label mango-turmeric protein bar, 120 Southeast stores, $3.49 retail, $1.85 cost, case of 12, vendor MOQ 10,008 units, 6-week reorder lead time, 9-month shelf life, merchandising citing 22% YoY category growth with no quantitative forecast.

- Do not accept gut feel as the forecast, and do not launch so lean that week-2 stockout kills a working product.
- Score 3–5 imperfect analogs on category, price point ($3–$4), brand tier, format, and target demographic; take median launch velocity (weeks 1–13), weighted by similarity. Typical private-label snack-bar launch velocity after the trial bump: 2–4 units/store/week.
- Build scenarios — conservative 2, base 3.5, optimistic 6 units/store/week (240 / 420 / 720 per week chain-wide). Base initial buy: 8 weeks at base (3,360) + safety stock at the conservative rate over lead time (240 × 6 × 1.3 = 1,872) ≈ 5,232 units, below MOQ.
- Negotiate: accept the MOQ (~23.8 weeks at base rate, tolerable at 9-month shelf life) or ~5,000 units with a committed week-4 reorder on early sell-through.
- Triggers: week-1 velocity >5/store/week → optimistic scenario, reorder now; week-2 <1.5 → underperformance review; week-3 checkpoint: sell-through <40% of base → discuss promotion, >150% → confirm reorder is en route.

## 2. Viral spike — 10× demand, no warning

Example: $8.99 garlic peeler, normally 15 units/week across 80 stores, jumps to 180/day after an 8M-view video; DC holds 2,400 units (~13 days); vendor lead time 8 weeks from Shenzhen.

- Do not chase peak demand with a large order: viral demand decays (hypothesis: peak days 1–5, −50% by day 10, −80% by day 21, new baseline by day 30–45 at 1.5–3× pre-viral). A 10,000-unit order arriving in 8 weeks to 20–30/week demand is 300+ weeks of supply.
- Allocate explicitly: store allocations must total no more than available supply. A cap alone does not extend total days of supply unless aggregate fulfillment actually falls or it stops one high-traffic store claiming everything.
- Ask the vendor about finished goods, air-freight partials, and minimums — but check landed cost: $5 freight + $4.50 cost = $9.50 against $8.99 retail, so reject air freight unless a separately approved, quantified strategic benefit covers the loss.
- Reorder modestly (2,000–3,000 units) for the post-spike baseline, not the peak. Monitor engagement decay, daily POS, competitor price/availability, and geographic concentration; reassess the baseline at day 30 and 60 and do not permanently inflate the forecast for a one-time event.
- Scale check: revenue jumps from ~$135/week to ~$11,328/week; the 2,400 units capture ~$21,576 before stockout.

## 3. Supplier lead time doubles — single-source critical item

Example: organic olive oil, A-item, $12.99, 800/week across 150 stores; lead time 14 → 28 days; DC 2,800 units; a 2,400-unit PO due in 10 days slips to 24 days.

- Recalculate immediately, do not keep ordering to the old parameters. Safety stock (σ_d = 120/week): 1.65 × 120 × √2 = 280 → 1.65 × 120 × √4 = 396. Reorder point: 800 × 4 + 396 = 3,596. Inventory position 5,200 looks fine but hides the timing gap.
- Time-phase it: 24 days at 800/week consumes ≈2,743 units, leaving ≈57 when the delayed PO arrives. Size any expedite from the position at its actual arrival date (demand to then, usable stock, firm receipts, target safety stock, case pack) — not new safety stock minus projected stock plus an arbitrary buffer.
- Ask the vendor to split/expedite the delayed PO; start qualifying a secondary supplier now; consider fewer facings or a substitute size to spread demand; warn merchandising that service level will dip temporarily (the 97% → ~92% figure is an estimate to validate).
- After the crisis, dual-source by tier: A (>$500K/year purchases) 70/30 split; B ($100K–$500K) qualify a backup, order single-source until triggered; C (<$100K) accept single-source and carry extra safety stock.

## 4. Competitor promotion causes an unplanned demand drop

Example: Tide Ultra, $13.99, 600 → 390 units/week (−35%) across 120 stores because rivals run BOGO and 40%-off promotions absent from your calendar.

- Confirm the cause (field reports, competitive intelligence, syndicated data) before overriding; do not assume.
- The trap is letting the model learn the dip as a new baseline, then under-forecasting the recovery. Apply a manual override at the depressed level for the promotion's known duration (typically 2–4 weeks), and a forward recovery override of +10–20% above baseline (660–720/week) for 1–2 weeks after it ends — a hypothesis to check against actuals.
- Trim incoming POs by the dip (210/week here) but never so far that recovery supply is short.
- Hold price rather than react promotionally: lost margin here is (600 − 390) × ~$4 × 3 weeks ≈ $2,520, versus $3,000–$5,000 margin erosion for a reactive promotion that mostly cannot recover stockpiled volume.
- Tag the weeks "competitive interference" (reason code `competitive_promo_external`) so baseline training excludes them. Watch for competitor cascades and whether this is a one-off or a strategic price repositioning.

## 5. Regime change — the model fails silently

Example: Cheerios 18 oz, $4.29, 400 → 310 units/week across 100 stores over 6 weeks; Holt-Winters tracking signal drifts +1.5 → +4.8; a rival high-protein cereal launched 8 weeks ago.

- Distinguish a permanent level shift from a temporary dip. With low alpha (0.1–0.2) the model takes 10–15 more weeks to self-correct, over-forecasting throughout; waiting is the mistake, but so is replacing the model when only the level changed.
- Keep the model and its seasonal indices; reset the level component to the current 4-week average (310/week), raise alpha temporarily (0.15 → 0.25 for 8 weeks, then restore), and recalculate safety stock from the recent 8 weeks' σ_d, not the trailing 52.
- Cut or defer open POs that would push weeks of supply above 8 at the new rate. Log the competitor entry as a regime-change event and put the assortment response (match, promote, accept share loss) to merchandising.
- Regime changes hit 5–10% of SKUs a year (competitive entry/exit ~40%, reformulation/packaging ~25%, price repositioning ~20%, distribution ~15%); each week of delay on a downward shift adds roughly a week of excess inventory.

## 6. Phantom inventory — system shows stock, shelves are empty

Example: 24-pack water, 1,200/week across 80 stores; system in-stock >95% yet complaints triple; WMS shows 3,400 at DC, physical count 2,100 — 1,300 units (38%) phantom.

- Do not just correct the record and move on; that fixes the symptom. DC cover is 3,400/1,200 = 2.83 weeks on paper but 2,100/1,200 = 1.75 weeks physically — do not mix store and DC levels or units.
- Full physical count at the DC and the 10 highest-volume stores; adjust records; recalculate position and order from corrected usable stock, firm receipts, demand to arrival, and safety stock. The 1,300-unit difference is not itself the order quantity.
- Find the cause: receiving scanned but not present, shrinkage, system timing (cross-dock received then shipped without a ship transaction), or returns re-entered without verification. Screen all A-items for >95% system in-stock alongside complaints or lost-sales proxies (search-to-purchase ratio, substitute rate).
- Institute cycle counts: high-velocity items quarterly, any item with >10% system-vs-physical discrepancy. Raise category safety stock 10–15% until the cause is fixed and verified.
- A count discrepancy alone does not prove lost sales; quantify unmet demand separately before claiming a revenue figure.

## 7. Vendor MOQ conflicts with demand reality

Example: imported pasta, 5 SKUs at 30–50/week across 60 stores; MOQ 500/SKU, monthly orders, 3-week delivery. At 40/week the MOQ is 12.5 weeks of supply against a ~360-unit order-up-to level for the 7-week cycle.

- Cost the constraint on time-weighted average inventory, not annual excess units × an annual rate. Cycle stock ≈ Q/2, so Q = 500 vs 280 is 110 extra average units; at $3.50 cost and 25% holding, ≈$96.25/year/SKU ($481.25 for five) before expiry, variability, review timing, safety stock, and ordering costs — simulate those before negotiating.
- You need not order every month: at ~160 units/month demand, skip order opportunities based on inventory position.
- Options in order: dollar minimum across SKUs instead of per-SKU units (combined order ≈$8,750; propose ~$6,000 flexible, or a $5,000 6-month trial); extend the review period to 6 weeks; lower MOQ on the slowest SKUs while accepting it on the top 2–3; consolidate via a buying group/co-op; or accept the overage if shelf life is 18+ months.
- Know the BATNA (alternative brands, switching/delisting cost, loyal-customer loss) before negotiating.

## 8. Holiday calendar shift breaks the seasonal forecast

Example: Easter moves March 31 → April 20 (+3 weeks); Holt-Winters 52-week indices peak in weeks 10–13 instead of the correct 13–16 for Easter candy.

- Compute ΔW = this year's holiday week − last year's, 12–16 weeks ahead, and shift everything by ΔW, not just the indices: seasonal index array, 6-week selling window (weeks 8–13 → 11–16), vendor order deadlines, markdown/clearance timing (week 14 → 17), display sets and endcap resets.
- Validate against at least 3 prior years with similar dates (2019, April 21, is the closest comparator here). Model the gap weeks as a blend: below last year's Easter weeks, above a non-Easter baseline. Check interactions, e.g. spring-break overlap changing travel demand.
- Exposure: a $200K–$400K category with near-zero post-Easter clearance value; 25–35% mistimed inventory can erode $30K–$60K of margin (hypothesis, recompute per category).
- Also monitor: Thanksgiving–Christmas gap (22–29 days) driving build timing; Ramadan shifting ~11 days earlier yearly; Chinese New Year (Jan 21–Feb 20) closing factories and stretching import lead times 2–3 weeks; back-to-school starting early August in the South vs late August in the North.

## 9. Weather-sensitive demand — heat wave in March

Example: Southeast 15–20°F above normal for 10 days; day-2 POS: water +280%, sunscreen +420%, ice cream +190%; March inventory (3–4 weeks normal) is 8–12 days at spiked rates, fastest items out in 5–7 days.

- Do not treat it as the start of summer, and do not do nothing. Split categories first:
  - **Weather-temporary** (water, ice cream): consumed during the event, does not reduce summer demand. Order incrementally for the event via regional distributors or DSD vendors who respond in 24–48 hours.
  - **Weather-pull-forward** (sunscreen, fans, outdoor furniture): bought now instead of later. Cover 5–7 days of spike, then reduce planned April/May orders by the same amount.
- Allocate by geography: affected-region stores first, unaffected markets stay normal.
- Afterward, measure demand transfer in pull-forward categories and cut the summer forecast accordingly. Tag the days "weather event" so they do not contaminate seasonal indices.
- Reference ranges (typical, validate locally): heat wave +100–400% for 7–14 days; cold snap +80–250%, 5–10 days; hurricane pre-landfall +500–1,000%, 2–4 days; blizzard/ice +200–500%, 1–3 days; extended rain +50–150% for its duration.

## 10. End-of-life transition — old and new SKU cannibalize each other

Example: cleaner V1 (250/week, B-item, 3,200 units = 12.8 weeks) replaced by V2 launching in 4 weeks at the same price with a 15% introductory discount; no V1 buyback; 6–10 weeks coexisting.

- Forecast the brand combined, with a shifting split (V1 share by 2-week phase: 70% → 50% → 30% → 10%). Count both weeks of each phase and the pre-launch run-down: V1 sells ~1,000 units in the 4 weeks before launch (2,200 left at launch) and 250 × (0.7+0.7+0.5+0.5+0.3+0.3+0.1+0.1) = 800 in the 8 weeks after, leaving ~1,400 before markdown effects, receipts, and returns.
- Stop V1 reorders now. Markdown early: 20% off at V2 launch week 1, 40% at week 4, liquidate or donate the remainder at week 6. Ask the manufacturer for return credit or a markdown fund (25–50% of markdown cost is a realistic ask; they want V1 off shelf).
- Size the V2 introductory buy to the split, not the brand rate: first-4-week V2 shares 0.3, 0.3, 0.5, 0.5 give 250 × 1.6 = 400 units before safety stock and firm receipts. Take the discount only on the justified quantity, not the 2,000+ suggested.
- Track the actual split weekly: V2 faster than modelled → accelerate V1 markdowns; V2 slow → hold V1 price, defer V2 reorder. Recompute transition cost from actual unit cost and recovery by markdown tier; do not carry a generic net figure.

## 11. Allocation during supply constraint — not enough for everyone

Example: protein powder, $34.99, 900/week across 120 stores; supply cut 60% for 6 weeks to ~360/week, no alternative source. Top 20 stores sell 40% of volume, middle 40 sell 35%, bottom 60 sell 25%.

- Pure pro-rata (40% everywhere) stocks every store out in ~4 days; fully stocking the top tier may breach franchise/contract obligations. Tier the allocation, but make it sum to supply: e.g. top 20 at 70% of normal (252), middle 40 at 35% (110.25), bottom 60 at 15% (33.75) totals 396 — over the 360 available. Scale by 360/396 and reconcile integers: 229 + 100 + 31 = 360. This is a proposed policy, not proof of optimality; validate against sell-through and obligations.
- Add a per-customer purchase limit (2 units), tell store managers their allocation and the expected end date, and prepare substitution signage.
- Adjust weekly from sell-through by tier: top tier selling out in 3 days is under-allocated; bottom tier carrying stock over is over-allocated. Track lost sales via complementary-item sales (protein bars, shakers) as a proxy.
- Lost revenue at face value: (900 − 360) × $34.99 × 6 ≈ $113,367. With fixed supply and all allocated units sold, allocation alone creates no extra unit sales — any recovery claim needs evidence of avoided waste, idle inventory, substitution, or retention.

## 12. S&OP override — sales team inflates the forecast

Example: premium pet food, 15 SKUs, ~$1.2M/year; statistical forecast flat at ~$100K/month; sales wants +$30K/month for an unsigned distribution deal with no confirmed shelf dates, and historically overestimates new-account volume by 40–60%.

- Neither accept at face value nor reject outright: probability-weight it, keeping close probability, conditional start date, and conditional volume separate. Here: stated 70% close discounted to 50% on calibration, start 4 weeks stretched to 8, ramp 50% / 75% / 100%. Expected override $7.5K, then $11.25K, then $15K per month — dated from the realistic start, so months 1–2 stay at $100K and the first post-start month is $107.5K. Do not shift the ramp into months before the deal begins.
- Concentrate the override on the 5–8 SKUs the account will actually stock, not proportionally across all 15.
- Set a kill trigger: unsigned at week 4 → halve the override; unsigned at week 8 → remove it entirely. Never carry speculative overrides indefinitely.
- Track outcome vs override and maintain a calibration table by source (example realization rates: sales new accounts 48%, sales existing-account growth 60%, marketing promotional lift 80%, category-management trend calls 40%). A realization ratio is evidence for discounting, not itself a close probability.

## Detail Files

- `~/workspace/custom-skills/inventory-demand-planning/references/edge-cases-1-4.md` — full worked scenarios for cases 1–4 (new product, viral spike, lead-time doubling, competitor promotion): situations, common mistakes, step-by-step approaches, indicators, documentation lists, timelines, financial workings. Open with `muse.read` when handling one of those four situations.
- `~/workspace/custom-skills/inventory-demand-planning/references/edge-cases-5-8.md` — full worked scenarios for cases 5–8 (regime change, phantom inventory, MOQ conflict, holiday shift), including other holiday shifts to monitor and the MOQ economics. Open with `muse.read` when handling one of those four situations.
- `~/workspace/custom-skills/inventory-demand-planning/references/edge-cases-9-12.md` — full worked scenarios for cases 9–12 (weather demand with the event-impact table, end-of-life transition, constrained allocation, S&OP override with calibration table). Open with `muse.read` when handling one of those four situations.
