# Inventory Demand Planning — Edge Cases 9–12 (worked detail)

> Synthetic worked scenarios, not observed company outcomes. Read the summary and safeguards in [edge-cases.md](edge-cases.md) first; figures here are hypotheses to recompute with live data, units, receipts, shelf life, and owner approval.

## Edge Case 9: Weather-Sensitive Demand Miscalculation — Heat Wave in March

**Situation:**
An unexpected early heat wave hits the Southeast (temperatures 15–20°F above normal for 10 days in mid-March). Your forecast models are projecting normal March demand for summer-seasonal categories: bottled water, sunscreen, ice cream, fans, and outdoor furniture. POS data on day 2 of the heat wave shows bottled water up 280%, sunscreen up 420%, and ice cream up 190%. Your DC has standard March inventory levels for these categories — roughly 3–4 weeks of supply at normal March rates, which translates to 8–12 days at the spiked demand.

**Why It's Tricky:**
Weather-driven demand spikes are temporary but intense. The heat wave will end in 10 days, but you'll have stockouts within 5–7 days on the fastest-moving items. Unlike seasonal ramp-up (which is gradual), this is a step-change. Your vendors are also not expecting March orders at summer volumes. And if you over-react and place summer-sized orders, you'll have excess when temperatures normalize, especially for sunscreen (which most customers won't need again until actual summer).

**Common Mistake:**
Treating the heat wave as the start of summer. Placing orders sized for sustained summer demand when this is a 10-day weather event. Or, alternatively, doing nothing because "March orders are already placed" and letting stores run out.

**Expert Approach:**
1. Separate items into "weather-temporary" and "weather-pull-forward" categories:
   - **Weather-temporary:** Items consumed during the heat wave that won't reduce summer demand (e.g., ice cream eaten today doesn't reduce ice cream eaten in July). These need incremental inventory for the event only.
   - **Weather-pull-forward:** Items purchased now that would have been purchased later (e.g., sunscreen, fans). These pull demand from the summer season — over-ordering now creates a surplus later.
2. For weather-temporary items (water, ice cream): place an emergency order sized for 10 days of elevated demand minus current inventory. Use regional distributors or DSD (direct-store-delivery) vendors who can respond in 24–48 hours.
3. For weather-pull-forward items (sunscreen, fans, outdoor furniture): order conservatively. These customers are buying their summer supply early. Order enough to cover the current spike (5–7 days of additional supply) but reduce your planned April/May orders by the same amount.
4. Communicate to stores: allocate weather-sensitive items based on geographic proximity to the heat wave. Stores in the affected region get priority; stores in unaffected northern markets maintain normal allocations.
5. After the heat wave: analyze the demand transfer. For pull-forward categories, compute how much April/May demand was pulled into March and adjust the summer season forecast downward accordingly.
6. Do NOT let the heat wave contaminate the seasonal baseline model. Tag these 10 days as "weather event" in the demand history so the model ignores them when computing seasonal indices for next year.

**Documentation Required:**
- Weather forecast data (NWS source) and affected geographic regions
- Category classification: weather-temporary vs. weather-pull-forward
- Emergency order details by category
- Store allocation rules during the event
- Post-event demand transfer analysis
- Demand history tagging for model hygiene

**Resolution Timeline:**
- Day 0–1: Weather alert triggers category review; classify temporary vs. pull-forward
- Day 1–2: Place emergency orders for weather-temporary items via DSD and regional distributors
- Day 2–3: Adjust allocations to stores in the affected region; reduce allocations to unaffected regions
- Day 5–7: Monitor if the heat wave is extending beyond 10 days; adjust orders if so
- Post-event (day 12–15): Analyze demand transfer for pull-forward categories
- Post-event (day 20–30): Adjust forward forecasts for summer categories downward by the pull-forward amount
- Post-event: Tag affected days in demand history; run model hygiene cleanup

**Common Weather Events and Their Demand Impact:**

| Weather Event | Key Categories Affected | Typical Demand Change | Duration |
|---|---|---|---|
| Heat wave (10+ days above normal) | Water, ice cream, fans, sunscreen, outdoor | +100–400% | 7–14 days |
| Cold snap (10+ days below normal) | Soup, hot chocolate, space heaters, rock salt | +80–250% | 5–10 days |
| Hurricane / major storm (pre-landfall) | Water, batteries, flashlights, canned food, generators | +500–1000% | 2–4 days pre-event |
| Blizzard / ice storm | Bread, milk, eggs ("French toast index"), shovels | +200–500% | 1–3 days pre-event |
| Extended rain | Umbrellas, rain gear, indoor entertainment | +50–150% | Duration of event |

---

## Edge Case 10: End-of-Life Transition — Old and New SKU Cannibalize Each Other

**Situation:**
A major brand is transitioning from V1 to V2 of a popular household cleaner (improved formula, new packaging, same price point). V1 is a B-item averaging 250 units/week. V2 will launch in 4 weeks with planned distribution to all 100 stores. The manufacturer is offering a one-time V2 introductory buy at a 15% discount. The complication: V1 and V2 will coexist on shelf for 6–10 weeks during the transition. The brand is not offering to buy back unsold V1 inventory. You currently have 3,200 units of V1 in the system (DC + stores = ~12.8 weeks of supply at the current rate).

**Why It's Tricky:**
During the transition, V1 and V2 will cannibalize each other. Total brand demand will likely remain flat or grow slightly (V2 launch may attract trial), but the split between V1 and V2 is uncertain. If V2 takes off quickly, V1 demand collapses and you're stuck with excess. If V2 launches slowly (customer resistance to change), V1 holds demand longer. The manufacturer's introductory discount pressures you to buy heavily on V2, but that bet compounds the V1 excess risk.

**Common Mistake:**
Buying V2 aggressively to capture the introductory discount while ignoring the V1 run-down plan. Six weeks later, V1 is occupying shelf space, DC slots, and working capital while V2 is the seller.

**Expert Approach:**
1. Model the transition as a combined brand forecast with a split ratio that shifts over time:
   - Weeks 1–2 (post-V2 launch): V1 retains 70% of brand volume, V2 captures 30% (trial phase)
   - Weeks 3–4: V1 at 50%, V2 at 50%
   - Weeks 5–6: V1 at 30%, V2 at 70%
   - Weeks 7+: V1 at 10%, V2 at 90%
   These ratios are estimates — adjust based on brand's historical transition data and customer research.
2. Run down V1 inventory intentionally. Stop reordering V1 immediately — you have 12.8 weeks at current rate, but demand will decline per the split model. Compute V1 sales under the declining split: 250 × (0.7 + 0.7 + 0.5 + 0.5 + 0.3 + 0.3 + 0.1 + 0.1) = 800 units over 8 weeks. First subtract forecast sales during the 4 weeks before launch (1,000 at 250/week) and account for all firm receipts/returns: 2,200 at launch minus 800 after launch leaves 1,400, before markdown/substitution effects.
3. Initiate V1 markdowns early — don't wait for the product to become unsellable. Week 1 post-V2 launch: take 20% off V1 to accelerate sell-through. Week 4: 40% off. Week 6: liquidate or donate any remainder.
4. Size the V2 introductory buy conservatively: 4 weeks of supply at the V2 split rate, not at the full brand rate. The first 4 weekly V2 shares are 0.3, 0.3, 0.5, 0.5, giving 250 × 1.6 = 400 units before safety stock and firm receipts. Take the introductory discount only on the justified quantity (≈400 units plus any separately justified safety stock, less firm receipts), not the 2,000+ the manufacturer will suggest.
5. Negotiate with the manufacturer: request unsold V1 return credit or a markdown fund contribution. Most CPG brands transitioning formulas will contribute 25–50% of the V1 markdown cost if asked, because they want V1 off shelf to drive V2 trial.
6. Track the actual V1/V2 split weekly and adjust. If V2 takes off faster than modeled, accelerate V1 markdowns. If V2 is slow, hold V1 price and defer V2 reorder.

**Documentation Required:**
- Combined brand forecast with V1/V2 split ratios
- V1 run-down plan with markdown schedule
- V2 introductory buy calculation
- Manufacturer negotiation on return credit / markdown fund
- Weekly V1/V2 split tracking vs. plan

**Resolution Timeline:**
- Weeks -6 to -4 (ideal; compress if, as here, launch is already 4 weeks out): Build V1/V2 combined forecast; compute V1 run-down plan
- Week -4 (now): Stop V1 reorders; negotiate manufacturer markdown support
- Week -2: Set V1 markdown schedule; finalize V2 introductory buy
- Week 0: V2 launches; V1 takes first markdown (20% off)
- Week 4: V1 takes second markdown (40% off) if excess remains
- Week 6: Liquidate any remaining V1 inventory
- Week 8: Transition complete; V2 on standard replenishment

**Financial Modeling:**
Compute the total transition cost: V1 markdown cost (units × markdown depth × unit cost) +
V1 liquidation loss + V2 introductory buy discount benefit − manufacturer markdown fund.
For this example, the split model leaves ≈1,400 V1 units after launch before
markdown effects, receipts, and returns. If average markdown recovery were 60% of cost on
all of them, the V1 loss would be 1,400 × unit cost × 0.40; the V2 discount on ≈400 units
saves ≈400 × unit cost × 0.15. Recompute with the actual unit cost, recovery by markdown
tier, and manufacturer contribution — do not carry a generic net-cost figure.

---

## Edge Case 11: Multi-Location Allocation During Supply Constraint — Not Enough for Everyone

**Situation:**
A critical supplier shortage has reduced your supply of a top-selling protein powder (A-item, $34.99, ~900 units/week across 120 stores) by 60% for the next 6 weeks. You'll receive approximately 360 units/week instead of the normal 900. You cannot source from an alternative supplier — this is a branded product with an exclusive distribution agreement. The 120 stores have widely varying velocities: the top 20 stores sell 40% of total volume, the middle 40 sell 35%, and the bottom 60 sell 25%.

**Why It's Tricky:**
You can't serve all stores at their normal levels. Pro-rata allocation (giving each store 40% of their normal replenishment) seems fair but is suboptimal — it guarantees every store runs out rather than keeping some stores in-stock. But fully stocking the top 20 stores and cutting off the bottom 60 creates customer service issues at those locations and potential legal/franchise issues if you have contractual obligations.

**Common Mistake:**
Pro-rata allocation across all stores. Every store gets 40% of normal, every store stocks out in ~4 days, and the customer experience is universally bad rather than selectively managed.

**Expert Approach:**
1. Calculate the allocation by store tier to balance stockout timing and presentation across tiers (with fixed supply, allocation alone does not create extra units sold):
   - Top 20 stores: allocate at 70% of their normal rate (252 units/week). These stores have the highest traffic; even partial stock generates more sales per unit than full stock at a low-traffic store.
   - Middle 40 stores: allocate at 35% of their normal rate (~110 units/week). Enough to maintain some presence.
   - Bottom 60 stores: 15% × 225 = 33.75 units/week. Maintain minimum presentation stock only.
   - Total before scaling: 252 + 110.25 + 33.75 = 396 units/week, which exceeds the 360 available. Scale by 360/396 and reconcile integer allocations: 229 top + 100 middle + 31 bottom = 360. This is a proposed policy, not proof of optimality.
2. Implement a maximum per-customer purchase limit at the store level (2 units per transaction) to prevent stockpiling.
3. Communicate transparently to store managers: "Protein powder is on constrained allocation for the next 6 weeks due to supplier shortage. Your allocation is [X] units/week. We'll resume normal replenishment in [date]."
4. Monitor sell-through rates at each tier. If the top-20 stores are selling out in 3 days, they're effectively under-allocated. If bottom-60 stores are carrying inventory into the next week, they're over-allocated. Adjust weekly.
5. Prepare substitution signage for stores: "Looking for [brand]? Try [alternative] while supplies are limited." Even without a direct substitute supplier, suggesting a different brand/format captures some sales that would otherwise be lost.
6. Track lost sales using a proxy: compare same-store sales of complementary items (protein bars, shakers) — a decline suggests customers are going elsewhere entirely.

**Documentation Required:**
- Allocation model with tier breakdowns
- Weekly allocation vs. sell-through by tier
- Customer purchase limit implementation
- Lost sales estimate methodology and tracking
- Supplier communication and expected resolution timeline

**Resolution Timeline:**
- Day 0: Supplier confirms constraint; demand planner receives allocation
- Day 0–1: Build tiered allocation model; communicate to store operations
- Day 1–2: Implement POS purchase limits; prepare substitution signage
- Weekly for 6 weeks: Adjust allocations based on actual sell-through by tier
- Week 6: Supplier confirms return to normal supply
- Week 7–8: Rebuild safety stock at normal replenishment rates

**Financial Impact:**
Lost sales during a 60% supply constraint on a 900 units/week A-item at $34.99 retail:
(900 − 360) × $34.99 × 6 weeks = ~$113,367 in lost revenue. With fixed supply and all allocated units sold, changing allocation alone cannot create extra unit sales. Any recovery claim needs evidence of avoided waste, idle inventory, substitution or customer retention; do not assume 15–25% recovery.

---

## Edge Case 12: Demand Forecast Consensus Meeting Override — Sales Team Inflates Forecast

**Situation:**
During the monthly S&OP demand review, the sales team insists on overriding the statistical forecast for a key product line (premium pet food, 15 SKUs, ~$1.2M annual revenue). The statistical forecast projects flat demand at ~$100K/month. The sales team argues that a new distribution agreement with a pet specialty chain will add $30K/month starting next month. They want the forecast increased to $130K/month across all 15 SKUs proportionally. However, the distribution agreement is not yet signed (it's in "final review"), the specialty chain hasn't confirmed shelf dates, and the sales team has a history of overestimating new account volume by 40–60%.

**Why It's Tricky:**
The sales team may be right — the distribution deal is real and the incremental volume is plausible. But "plausible" is not "certain." If you accept the override and the deal delays by 2 months (common), you'll have 2 months of $30K/month in excess inventory ($60K), which for pet food with 12-month shelf life is manageable but ties up working capital. If you reject the override and the deal closes on time, you'll be short $30K/month and unable to serve the new account, potentially killing the deal.

**Common Mistake:**
Either accepting the sales team's number at face value (leading to chronic over-forecasting) or rejecting it entirely (leading to under-investment in growth).

**Expert Approach:**
1. Never accept or reject an override without a probability-weighted approach. Ask the sales team to commit to a probability of close and timing:
   - Probability the deal closes: 70% (sales team's estimate — discount to 50% based on historical calibration)
   - If it closes, when will volume start? 4 weeks (sales team) — add 4 weeks for historical optimism = 8 weeks realistic
   - If it closes, what's the ramp rate? Rarely 100% from day 1. Model 50% in month 1, 75% in month 2, 100% in month 3.
2. Compute the expected-value override by post-start month: $30K × 50% probability × ramp rate = $7.5K in post-start month 1, $11.25K in month 2, $15K in month 3.
3. Apply this as a staged override, not a flat $30K increase. If demand starts only after 8 weeks, months 1–2 remain $100K; the first post-start month is $107.5K under these assumptions. Date each scenario explicitly rather than shifting the ramp into months before the deal begins.
4. Set kill triggers: if the deal is unsigned at week 4, halve the override; if still unsigned at week 8, remove it entirely and return to the statistical forecast. Do not carry speculative overrides indefinitely.
5. Track the outcome: did the deal close? When? At what volume? Use this to calibrate the sales team's future override accuracy and adjust the probability discount accordingly.
6. Distribute the override unevenly across SKUs: the new account likely won't carry all 15 SKUs. Ask the sales team which 5–8 SKUs the new account will stock, and concentrate the override there.

**Documentation Required:**
- S&OP meeting notes with the original override request
- Probability-weighted override calculation
- Staged implementation plan by month and SKU
- Kill trigger date and conditions
- Post-event accuracy tracking

**Resolution Timeline:**
- S&OP meeting: Capture the override request; apply probability weighting
- Day 1–3: Compute the staged override and distribute across relevant SKUs
- Week 1: Adjust POs to reflect the staged override (not the full $30K)
- Week 4 (if deal not signed): Reduce override by 50%
- Week 8 (if deal still not signed): Remove override entirely; return to statistical forecast
- When deal closes: Ramp up based on actual account setup timeline
- Month 3 post-close: Compare actual volume to the staged override; calibrate sales team accuracy

**Historical Calibration:**
Track the accuracy of sales team overrides over time. Maintain a simple table:

| Override Source | Override Count (trailing 12 months) | Avg. Override Amount | Avg. Actual Result | Realization Rate |
|---|---|---|---|---|
| Sales team — new accounts | 8 | +$25K/month | +$12K/month | 48% |
| Sales team — existing account growth | 12 | +$15K/month | +$9K/month | 60% |
| Marketing — promotional lift | 6 | +40% lift | +32% lift | 80% |
| Category management — trend calls | 5 | ±20% | ±8% | 40% |

This calibration table allows you to apply evidence-based probability discounts to future
overrides. A sales team with a 48% realization rate on new account overrides should have
their stated volume multiplied by 0.48, not accepted at face value.
