# Inventory Demand Planning — Edge Cases 5–8 (worked detail)

> Synthetic worked scenarios, not observed company outcomes. Read the summary and safeguards in [edge-cases.md](edge-cases.md) first; figures here are hypotheses to recompute with live data, units, receipts, shelf life, and owner approval.

## Edge Case 5: Demand Pattern Regime Change — Model Fails Silently

**Situation:**
A popular breakfast cereal (Cheerios 18 oz, B-item, $4.29, ~400 units/week across 100 stores) has been forecasted with Holt-Winters for 3 years with stable seasonal patterns and WMAPE of 18%. Over the past 6 weeks, the model's tracking signal has crept from +1.5 to +4.8, indicating systematic positive bias (forecast > actuals). Actual sales have declined from 400 units/week to 310 units/week with no promotional activity, no competitive change, and no price change. A deeper look reveals that a competitor launched a new high-protein cereal at the same price point 8 weeks ago, and your chain's health-conscious customer segment is shifting to it.

**Why It's Tricky:**
This is a permanent demand level shift, not a temporary dip. The Holt-Winters model's seasonal component will eventually adapt, but the level component (alpha) adapts slowly — especially if alpha is set low (e.g., 0.1–0.2) for stability. The model will take 10–15 more weeks to self-correct, during which time it will consistently over-forecast, creating excess inventory.

**Common Mistake:**
Waiting for the model to self-correct. Or, conversely, panicking and switching the model entirely when a simple level adjustment would suffice.

**Expert Approach:**
1. Confirm the regime change: the tracking signal at +4.8 for 2+ periods is a clear indicator. Verify by computing the new mean demand (310 units/week) and comparing to the model's level component.
2. Do NOT switch the forecast model yet. The seasonal pattern may still be valid — the item is still seasonal cereal. What changed is the level (intercept), not the pattern.
3. Apply a one-time level adjustment: reset the Holt-Winters level component to the current 4-week average (310 units/week). Keep the seasonal indices and trend parameters. Re-initialize the model from this new level.
4. Increase alpha temporarily (from 0.15 to 0.25) for the next 8 weeks to allow faster adaptation, then return to the standard alpha.
5. Immediately recalculate safety stock using σ_d from the recent 8 weeks (which reflects the new demand regime), not the trailing 52 weeks.
6. Reduce open POs to match the new run rate. Cancel or defer any POs that would push weeks of supply above 8 at the new demand level.
7. Classify the competitor product as a "regime change event" and add it to the demand planning log. Propose to merchandising that they evaluate their assortment response (match the competitor product, promote Cheerios, or accept the share loss).

**Key Indicators:**
- Tracking signal trend (is it stabilizing at the new level or still diverging?)
- Competitor product's velocity (is it still growing, or has it plateaued?)
- Category total velocity (is the category growing, or is this a zero-sum shift?)
- Customer switching behavior (if loyalty card data is available)

**Documentation Required:**
- Tracking signal history showing the drift from +1.5 to +4.8
- Before/after forecast comparison at the new demand level
- Safety stock recalculation with the new σ_d
- PO adjustment details (quantities deferred or cancelled)
- Root cause classification (competitive entry, consumer preference shift, etc.)
- Merchandising communication and their response

**Resolution Timeline:**
- Day 0: Tracking signal triggers model review
- Day 1–3: Confirm regime change vs. temporary dip; analyze root cause
- Day 3–5: Apply level adjustment; recalculate safety stock; adjust POs
- Weeks 2–8: Monitor with elevated alpha; confirm model is tracking the new level
- Week 8: Return alpha to standard; close the event
- Week 12: Retrospective — was the level shift permanent or did it partially reverse?

**Frequency of Occurrence:**
Regime changes affect 5–10% of SKUs annually. The most common causes are competitive
entry/exit (40%), reformulation or packaging changes (25%), price repositioning (20%),
and distribution changes (15%). The key is detecting them quickly — every week of delay
in responding to a downward regime change adds ~1 week of excess inventory.

---

## Edge Case 6: Phantom Inventory — System Shows Stock, Shelves Are Empty

**Situation:**
Your highest-velocity SKU in the beverage category (a 24-pack water case, A-item, ~1,200 units/week across 80 stores) has been showing 95%+ in-stock rate in the system, but customer complaints about out-of-stocks have tripled in the past month. The WMS shows 3,400 units at the DC and the stores collectively show 2,100 units on hand. However, three separate stores have reported that they can't find the product despite the system showing 50–80 units each. A partial cycle count at the DC reveals an actual count of 2,100 units — the WMS is overstating by 1,300 units (38% phantom inventory).

**Why It's Tricky:**
Every replenishment decision for the past several weeks has been based on a position that was 1,300 units higher than reality. The DC record implies 3,400/1,200 = 2.83 weeks; physical DC stock implies 2,100/1,200 = 1.75 weeks. Do not mix store and DC levels or units. Stores are running out because store-level inventory is also likely overstated (if receiving errors or shrinkage are the cause). The problem is almost certainly not limited to this one SKU — whatever process caused the phantom inventory (receiving errors, system timing, shrinkage) is likely affecting other items.

**Common Mistake:**
Correcting the inventory in the WMS and moving on. The correction fixes the symptom but not the cause. Next month, phantom inventory will reappear.

**Expert Approach:**
1. Immediately conduct a full physical count on this SKU at the DC and at the 10 highest-volume stores. Adjust WMS/POS inventory records to match physical counts.
2. Recalculate the inventory position with corrected numbers and compare it with the reorder point by date; order only the shortfall the corrected, time-phased position shows.
3. Order from the corrected, time-phased position — usable physical stock, firm receipts, forecast demand to arrival, safety stock, and case pack. The 1,300-unit DC count difference is evidence of error, not automatically the order quantity; add store-level corrections only after counting them.
4. Investigate the root cause of the phantom inventory:
   - **Receiving error:** Were units scanned into the WMS but physically not there? Check receiving logs against PO quantities for the past 60 days.
   - **Shrinkage:** Is this a high-theft item? Water cases are not typically theft targets, so this is less likely.
   - **System timing:** Is there a lag between physical movement and WMS update (e.g., cross-dock items that are "received" but immediately shipped to stores without a separate ship transaction)?
   - **Return processing:** Were damaged/returned units re-entered into available inventory without physical verification?
5. Expand the investigation. Run a phantom inventory screening across all A-items: pull any SKU where the system in-stock rate is > 95% but customer complaints or lost sales proxy metrics (search-to-purchase ratio, substitute purchase rate) indicate stockouts. These are your phantom inventory suspects.
6. Implement a cycle count program targeting high-velocity items quarterly and any item with a discrepancy > 10% between system and physical counts.
7. Adjust safety stock upward by 10–15% for the category until the root cause is resolved and verified, to buffer against ongoing phantom inventory risk.

**Documentation Required:**
- Physical count vs. system count by location
- Root cause investigation findings
- Emergency order details
- Expanded screening results for other SKUs
- Cycle count program specification
- Safety stock adjustment and rationale

**Resolution Timeline:**
- Day 0: Customer complaints or lost-sales signals trigger investigation
- Day 0–1: Physical count at DC; confirm phantom inventory exists
- Day 1–2: Adjust WMS records; order any shortfall the corrected position shows, with owner approval; expand screening to all A-items
- Days 3–7: Physical counts at top 20 stores on the affected SKU
- Weeks 1–2: Root cause investigation across receiving, shrinkage, and system processes
- Week 3: Implement corrective action (process change, cycle count program)
- Month 2–3: Monitor for recurrence; verify corrective action effectiveness

**Financial Impact:**
Phantom inventory has a dual cost: (1) lost sales from stockouts the system did not predict,
and (2) replenishment that never triggered, creating a cascading supply gap. A count
discrepancy alone does not establish unmet demand. Only if, say, 240 units/week of unmet
demand is demonstrated does it imply 240 lost sales — at $5 retail, $1,200/week.

---

## Edge Case 7: Vendor MOQ Conflict — Ordering Constraint vs. Demand Reality

**Situation:**
You carry a specialty imported Italian pasta brand (5 SKUs, each averaging 30–50 units/week across 60 stores). The vendor's minimum order quantity is 500 units per SKU per order, and they only accept orders on a monthly basis (once per month, delivery in 3 weeks). For a SKU averaging 40 units/week, the MOQ of 500 units represents 12.5 weeks of supply. With a 7-week order cycle (4-week review + 3-week lead time), your target order-up-to level should be about 360 units (7 weeks × 40 + safety stock). Per order, the MOQ is 39% above that target — though you can skip order months (see below).

**Why It's Tricky:**
You can't order less than the MOQ in a single order, but you need not order every month: at ~160 units/month demand, skip order opportunities based on inventory position. The real cost is time-weighted average inventory, not the MOQ multiplied by an annual rate — see MOQ economics below (≈$96.25/year/SKU in incremental cycle holding cost under the stated comparison, before expiry, variability, review timing, safety stock, and ordering costs).

**Common Mistake:**
Accepting the MOQ without quantifying the cost. Or, alternatively, fighting the vendor on MOQ without considering the alternatives.

**Expert Approach:**
1. Quantify the total cost of the MOQ constraint from time-weighted average inventory (see MOQ economics below), plus waste/expiry risk and working-capital opportunity cost. Simulate review timing, safety stock, variable demand, and ordering costs before negotiating on a single holding-cost figure.
2. Evaluate options in order:
   a. **Negotiate a dollar minimum instead of unit minimum:** If you order all 5 SKUs together, the combined order is 2,500 units × $3.50 = $8,750 per order. Propose a $6,000 order minimum with flexibility to allocate across SKUs based on need. Many importers prefer this because they still get a meaningful order.
   b. **Extend the review period:** Instead of monthly orders, order every 6 weeks. This increases the target order-up-to level, making the MOQ less excessive. But it also increases safety stock needs.
   c. **Accept the MOQ for top 2–3 SKUs and negotiate lower for the bottom 2:** Concentrate volume on the fast movers and ask for 300-unit MOQ on the slowest.
   d. **Cross-dock or consolidate with other retailers:** If you're part of a buying group or co-op, combine orders with other members to share the MOQ.
   e. **Assess the overage as forward stock:** If the product has 18+ months of shelf life, 12.5 weeks of supply is tolerable. The holding cost may be acceptable relative to the value of carrying the brand.
3. Before negotiating, know your BATNA: are there alternative Italian pasta brands with better terms? What would switching cost (delisting fees, lost loyal customers)?
4. Propose a 6-month trial: "We'd like to test a $5,000 minimum order across the 5 SKUs for Q3 and Q4. If our order frequency and reliability are maintained, we'd like to formalize this for the annual agreement."

**Key Indicators:**
- Shelf life remaining on excess inventory (critical for food products)
- Sell-through rate of excess units before the next order arrives
- Whether the vendor has other regional customers you could consolidate with
- Total vendor spend as leverage for negotiation

**Documentation Required:**
- Time-weighted holding-cost calculation per SKU and total for the vendor, with simulation inputs
- Vendor negotiation correspondence and outcome
- Comparison of options evaluated (lower MOQ vs. dollar minimum vs. accept overage)
- Any agreed trial terms and review dates

**Resolution Timeline:**
- Month 0: Quantify the MOQ cost impact across all SKUs from this vendor
- Month 0–1: Prepare negotiation package; identify BATNA (alternative suppliers)
- Month 1: Present to vendor at the next order cycle or QBR
- Month 2: Implement the agreed terms on a 6-month trial basis
- Month 8: Review trial results; formalize in the annual vendor agreement

**MOQ economics (per SKU):**
For deterministic continuous review with no shortages, cycle stock is approximately Q/2.
Comparing Q=500 with Q=280: (500−280)/2 = 110 extra average units × $3.50 × 25% annual
holding cost = $96.25/year per SKU ($481.25 for 5).

---

## Edge Case 8: Holiday Calendar Shift — Easter Moves 3 Weeks, Forecast Breaks

**Situation:**
Last year Easter fell on March 31. This year it falls on April 20 — a 3-week shift. Your seasonal candy category (Easter chocolate, jelly beans, marshmallow Peeps) typically sees a 6-week selling season centered on Easter week. Your Holt-Winters model uses 52-week seasonal indices. Because Easter shifted, the model is projecting peak demand in the same calendar weeks as last year (weeks 10–13) rather than the correct weeks (weeks 13–16 this year). The seasonal indices are aligning to the wrong calendar weeks.

**Why It's Tricky:**
Holt-Winters seasonal indices are indexed to week numbers, not to event dates. A 3-week shift in Easter means the model peaks 3 weeks too early. If you follow the model, you'll over-order for late March (building inventory for a peak that doesn't come) and under-order for mid-April (missing the actual peak). The financial exposure is significant: Easter candy is a $200K–$400K category with 15–20% margins on regular items and near-zero margin on post-Easter clearance.

**Common Mistake:**
Running the Holt-Winters model without adjusting for the holiday shift. Or manually shifting the seasonal indices but forgetting to shift the promotional calendar, vendor order deadlines, and markdown timing.

**Expert Approach:**
1. Before the forecasting cycle begins (typically 12–16 weeks before Easter), compute the calendar-week shift: ΔW = Easter_this_year_week − Easter_last_year_week. This year, ΔW = +3 weeks.
2. Shift the seasonal indices: for any SKU with Easter-linked seasonality, shift the 52-week seasonal index array by ΔW positions. Index for week 10 last year now applies to week 13 this year.
3. Apply the same shift to the build schedule: the 6-week selling window moves from weeks 8–13 (last year) to weeks 11–16 (this year). Vendor orders that were placed in January for March delivery now need to be placed for April delivery.
4. Shift the markdown timing: post-Easter clearance moves from week 14 (last year) to week 17 (this year). Any markdown price changes scheduled for the old dates must be updated.
5. Coordinate with store operations: Easter display set dates, endcap resets, and seasonal aisle transitions all shift by 3 weeks.
6. Validate with at least 3 prior Easter years that show similar shifts. Look at 2019 (April 21) as the closest date comparator for demand patterns.
7. Watch for interaction effects: if the shifted Easter overlaps with spring break schedules differently than last year, travel-related demand patterns (convenience stores, airports) may not follow the standard shift formula.
8. Model the "gap" period: the 3 weeks between last year's Easter and this year's Easter will have lower demand than last year's model suggests but higher demand than a non-Easter baseline. Use a blended estimate.

**Documentation Required:**
- Holiday shift calculation and affected SKUs
- Shifted seasonal indices (before and after)
- Adjusted vendor order schedule
- Adjusted markdown timing
- Promotional calendar updates
- Historical comparisons to similar-dated Easters

**Financial Impact:**
Easter candy is typically a $200K–$400K category for a mid-size retailer. A 3-week
misalignment in seasonal indices can cause 25–35% of that inventory to be mistimed:
arriving too early (incurring holding cost and space conflict) or peaking when demand
has already shifted. Markdowns on Easter-specific product (chocolate bunnies, egg-shaped
candy) are particularly steep because the product has zero value after Easter weekend.
A mistimed buy can easily cost $30K–$60K in margin erosion on a category this size.

**Other Holiday Shifts to Monitor:**
- **Thanksgiving:** Always the 4th Thursday of November, but the gap between Thanksgiving
  and Christmas (22–29 days) affects holiday season build timing.
- **Ramadan:** Shifts ~11 days earlier each year (lunar calendar). Critical for retailers
  with significant Muslim customer demographics. Specialty food demand shifts.
- **Chinese New Year:** Falls between Jan 21 and Feb 20. Affects import lead times from
  China by 2–3 weeks (factory closures).
- **Back-to-school:** Not a fixed holiday but a regional event. Northern states start
  in late August; Southern states start in early August. A planner managing both regions
  needs different seasonal indices for the same categories.
