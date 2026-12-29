# Inventory Demand Planning — Edge Cases 1–4 (worked detail)

> Synthetic worked scenarios, not observed company outcomes. Read the summary and safeguards in [edge-cases.md](edge-cases.md) first; figures here are hypotheses to recompute with live data, units, receipts, shelf life, and owner approval.

## Edge Case 1: New Product Launch with Zero History and No Close Analog

**Situation:**
A retailer's private-label team is launching a plant-based protein bar in a new flavor profile (mango turmeric) that has no direct precedent in their assortment or their competitors'. The product will launch in 120 stores across the Southeast region. Retail price is $3.49 per bar, case pack of 12, with a vendor cost of $1.85. The vendor requires a minimum initial order of 10,008 units (834 cases of 12; a 10,000-unit minimum rounds up) with a 6-week lead time for reorder. The merchandising team is projecting "strong performance" based on consumer trend data showing plant-based snacking growing 22% YoY, but has no quantitative forecast. The product has a 9-month shelf life.

**Why It's Tricky:**
There is no demand history for this exact item, and the nearest analogs (existing protein bars, existing plant-based snacks) are imperfect matches. The mango turmeric flavor is novel — it could be a breakout trend or a niche product. The 6-week reorder lead time means you cannot react quickly if the product takes off, but the 9-month shelf life means overstock is not immediately catastrophic. The merchandising team's qualitative confidence is not a substitute for a quantitative forecast.

**Common Mistake:**
Accepting the merchandising team's optimistic "gut feel" as the forecast and ordering aggressively. Or, conversely, ordering so conservatively that the product launches out-of-stock in week 2, killing momentum and making the launch look like a failure when it was actually a supply failure.

**Expert Approach:**
1. Build a structured analog set. Score candidates on category (snack bars), price point ($3–$4), brand tier (private label), format (single serve), and target demo (health-conscious). Select the top 3–5 analogs even if they're imperfect.
2. Compute the median weekly velocity of the analogs at the same lifecycle stage (launch weeks 1–13). Weight by analog similarity score. Typical private-label snack bar launch velocity is 2–4 units/store/week after the trial bump.
3. Build three scenarios: conservative (2 units/store/week), base (3.5 units/store/week), optimistic (6 units/store/week). For 120 stores, this yields weekly demand of 240, 420, or 720 units.
4. Initial buy: commit to the base scenario for weeks 1–8 (420 × 8 = 3,360 units), plus safety stock at the conservative rate for the 6-week reorder lead time (240 × 6 × 1.3 buffer = 1,872 units). Total initial order: ~5,232 units. This is below the vendor's 10,008-unit MOQ.
5. Negotiate with the vendor: either accept the 10,008-unit MOQ (accepting ~23.8 weeks of stock at 420 units/week, which is fine given 9-month shelf life), or negotiate a 5,000-unit initial order with a committed reorder at week 4 based on early sell-through.
6. Set weekly POS monitoring triggers: if week-1 velocity > 5 units/store/week, escalate to the optimistic scenario and place reorder immediately. If week-2 velocity < 1.5 units/store, flag for review — the product may be underperforming.
7. Plan a week-3 evaluation checkpoint with merchandising. If sell-through is < 40% of base scenario, begin discussing promotional support. If > 150%, ensure reorder is en route.

**Documentation Required:**
- Analog selection with scoring rationale
- Three-scenario forecast with assumptions
- Initial buy calculation with safety stock methodology
- Vendor MOQ negotiation outcome
- Monitoring triggers and escalation plan
- Week-3 checkpoint agenda

**Resolution Timeline:**
- Weeks -8 to -6: Analog selection, scenario modeling, initial buy decision
- Weeks -6 to -4: PO placement, promotional material preparation
- Week 0: Launch
- Weeks 1–3: Daily POS monitoring against scenarios
- Week 3: First checkpoint with merchandising
- Week 4: Reorder decision based on actual sell-through

---

## Edge Case 2: Viral Social Media Spike — 10× Demand with No Warning

**Situation:**
A mid-tier kitchen gadget (a silicone garlic peeler, retail $8.99, category C-item averaging 15 units/week across 80 stores) suddenly goes viral on TikTok. A cooking influencer with 4.2M followers posted a 45-second video using the product, and it accumulated 8M views in 48 hours. Store-level POS data shows demand jumped to 180 units/day across the chain (vs. the normal ~2 units/day) starting Tuesday morning. Your DC has 2,400 units in stock. The vendor is a small importer based in Portland with 8-week lead time from their factory in Shenzhen. Your last PO for this item was 3 months ago for 1,200 units.

**Why It's Tricky:**
The instinct is to chase the demand — place a massive order and ride the wave. But viral demand follows a power-law decay curve, not a sustained step change. By the time a 8-week-lead-time order arrives, the spike is almost certainly over. Meanwhile, your DC inventory will be exhausted in 13 days at current run rate, and you'll be out of stock for 6+ weeks. Customers who can't find it will buy from Amazon.

**Common Mistake:**
Ordering 10,000+ units from the vendor based on the spike's peak demand. When the order arrives 8 weeks later, demand has returned to 20–30 units/week (slightly elevated baseline), and you're sitting on 10,000 units — 300+ weeks of supply.

**Expert Approach:**
1. Do NOT place a large emergency order based on peak demand. Viral spikes typically follow this decay pattern: peak in days 1–5, 50% decay by day 10, 80% decay by day 21, new baseline establishes by day 30–45 (usually 1.5–3× the pre-viral level).
2. With 2,400 units in DC and ~180 units/day demand, you have ~13 days of supply. Implement allocation rules immediately: choose explicit store allocations totaling no more than available supply. A cap alone does not extend total days of supply unless actual aggregate demand/fulfillment declines and prevents a single high-traffic store from claiming all the inventory.
3. Contact the vendor. Determine: (a) do they have any finished goods inventory in Portland? (b) can they expedite a partial shipment by air from Shenzhen? (c) what is the minimum order for an air shipment? Air freight of $5 plus $4.50 product cost totals $9.50, above $8.99 retail before other costs; reject unless a separately approved quantified strategic benefit justifies the loss.
4. Place a modest reorder: 2,000–3,000 units (not 10,000), sized to the expected post-spike baseline and arrival date. Air-ship a small quantity only if its landed cost leaves acceptable margin (at $5 freight + $4.50 cost it does not, against $8.99 retail) or a separately approved, quantified strategic benefit covers the loss. Ocean units arriving in 8 weeks serve the new baseline, not the peak.
5. Monitor the TikTok video and social conversation daily. Track engagement rate decay. When the video drops off the "For You" page algorithm (typically day 7–14), demand will fall sharply.
6. After the spike subsides (day 30+), assess the new baseline. If it's 2–3× the pre-viral level, adjust the forecast model upward. If it's back to pre-viral levels, return to the standard model. Do not permanently inflate the forecast based on a one-time event.

**Key Indicators:**
- Social media engagement half-life (how quickly the video's daily views are declining)
- Store-level POS day-over-day trend (is demand decelerating?)
- Amazon price and availability for the same or similar product (competitor action)
- Geographic concentration of demand (if concentrated in a few markets, the spike is more narrow)

**Documentation Required:**
- Social media monitoring data (daily view counts, engagement)
- Daily POS data at store level during the spike
- Allocation rules implemented and their rationale
- Vendor communication log and order decisions
- Post-spike baseline reassessment (at day 30 and day 60)

**Resolution Timeline:**
- Hours 0–4: Detect the spike via POS anomaly alerts; identify the social media source
- Hours 4–12: Implement store-level allocation caps; contact vendor for emergency supply
- Day 1–3: Monitor daily POS; track social media engagement decay
- Day 3–7: If spike sustaining, place modest reorder sized to the post-spike baseline (air freight only if landed cost leaves acceptable margin)
- Day 7–14: Social media engagement typically decays below threshold; spike decelerating
- Day 21–30: Demand settling to new baseline; assess whether permanent elevation occurred
- Day 30–45: Final baseline recalibration; close event; update model if sustained lift > 50%

**Financial Impact:**
A C-item at $8.99 retail and 15 units/week going to 180 units/day represents a revenue jump
from ~$135/week to ~$11,328/week — an 84× increase. With 2,400 units in DC, the captured
revenue is ~$21,576 before stockout. Chasing with a 10,000-unit ocean order ($45,000 at cost)
that arrives to 25 units/week demand creates $39,375 in excess inventory at cost under those
assumptions. A modest ocean order limits overage; do not credit an air shipment with extra
revenue without subtracting its landed cost and proving the units sell before demand decays.

---

## Edge Case 3: Supplier Lead Time Doubles Overnight — Single-Source Critical Item

**Situation:**
Your primary vendor for organic olive oil (an A-item, $12.99 retail, ~800 units/week across 150 stores) notifies you that their lead time is increasing from 14 days to 28 days effective immediately. The cause: their Mediterranean source experienced a poor harvest season, and the vendor is now sourcing from a secondary supplier in South America, which adds transit and quality testing time. You currently have 2,800 units in DC (3.5 weeks of supply at current demand) and a PO for 2,400 units that was due in 10 days but is now due in 24 days. Your safety stock calculation was based on the old 14-day lead time.

**Why It's Tricky:**
Your safety stock was calibrated for 14-day lead time. At the old lead time, your safety stock formula was: SS = 1.65 × 120 × √2 = 280 units (where σ_d = 120 units/week, LT = 2 weeks). Now LT = 4 weeks, so SS should be: 1.65 × 120 × √4 = 396 units. But you also need to recalculate the reorder point: ROP = d_avg × LT + SS = 800 × 4 + 396 = 3,596 units. You currently have IP = 2,800 + 2,400 = 5,200 units. That seems sufficient, but the in-transit PO is delayed by 14 days, meaning your effective on-hand for the next 24 days is only 2,800 units, which covers 3.5 weeks — less than the new 4-week lead time.

**Common Mistake:**
Accepting the vendor's new lead time without recalculating safety stock and reorder points. The planner orders the same quantities at the same frequency and discovers a stockout 3 weeks later when the gap becomes visible.

**Expert Approach:**
1. Immediately recalculate safety stock and reorder points using the new 28-day lead time. Document the before/after impact.
2. Assess the inventory gap by date: 24 days at 800/week consumes 800 × 24/7 ≈ 2,743 units, leaving ≈57 units when the delayed 2,400-unit PO arrives — essentially zero safety stock, before demand variability.
3. Size any expedite from the time-phased position at its actual arrival date: forecast demand until then, usable on-hand, firm receipts, target safety stock (396), case pack, and shelf life. Do not use new SS − projected stock plus an arbitrary buffer; an expedite arriving after the delayed PO solves a different gap than one arriving before it. Get owner approval before ordering.
4. Contact the vendor: can they expedite any portion of the delayed PO? Even splitting it — 1,200 units at the original 14-day lead time and 1,200 at 28 days — would dramatically improve the position.
5. Qualify a secondary supplier. Even if the secondary vendor has a higher cost or lower quality tier, having a backup prevents single-source dependency. Begin the qualification process immediately — don't wait for the crisis to deepen.
6. Consider temporary demand-side measures: can you reduce facings (from 3 facings to 2) to slow sell-through without creating a visible out-of-stock? Can you substitute a different size (e.g., 25 oz instead of 16 oz) to spread demand across SKUs?
7. Communicate to merchandising: service level on this item will temporarily drop (estimate 97% to ~92%, to validate against actual demand variability) for the next 4–6 weeks. If this is unacceptable, discuss promotional alternatives or substitution strategies.

**Documentation Required:**
- Before/after safety stock and ROP calculations
- Inventory position timeline projection (weekly, for the next 8 weeks)
- Emergency order details and vendor response
- Secondary supplier qualification plan with timeline
- Communication to merchandising and category management

**Resolution Timeline:**
- Hour 0: Vendor notification received
- Hours 0–4: Recalculate safety stock, ROP, and inventory position with new lead time
- Hours 4–8: Size any expedite from the time-phased position at its arrival date; place it only with owner approval
- Day 1–2: Contact vendor to negotiate partial early shipment of delayed PO
- Week 1: Begin secondary supplier qualification process
- Week 1–2: Communicate revised service level expectations to merchandising
- Weeks 2–6: Monitor inventory position weekly against projections
- Weeks 6–8: Assess whether lead time has stabilized; update parameters permanently if so
- Week 12: Review secondary supplier qualification status; decide whether to dual-source

**Dual-Source Strategy Post-Crisis:**
After any single-source lead time shock, evaluate dual-sourcing economics:
- If the category is A-tier (>$500K annual purchases), dual-source at 70/30 split.
  The 30% secondary supplier provides insurance and keeps the primary vendor competitive.
- If B-tier ($100K–$500K), qualify a backup but keep orders single-source until triggered.
- If C-tier (<$100K), the qualification cost may exceed the risk. Accept single-source
  and carry additional safety stock instead.

---

## Edge Case 4: Unplanned Competitor Promotion Causes Demand Drop — Cannibalization You Didn't Plan

**Situation:**
Your chain's premium laundry detergent (Tide Ultra, A-item, $13.99, ~600 units/week across 120 stores) shows a sudden 35% velocity decline starting this week. POS data confirms it — down to ~390 units/week. There is no quality issue, no out-of-stock, and no change in shelf placement. A field report from a regional manager reveals that a competing national chain launched an aggressive BOGO promotion on their comparable Persil product, and a mass-market competitor is running a 40% off promotion on their private-label equivalent. Neither of these competitive actions was in your promotional calendar or forecasting inputs.

**Why It's Tricky:**
Your forecast model doesn't incorporate competitive promotional activity (most don't). The model will treat this as an unexplained demand drop and slowly adjust the baseline downward — which is wrong, because the competitive promotions will end in 2–3 weeks and your demand will recover. If you let the model self-correct, it will under-forecast the recovery period, leading to a stockout when competitive promotions end and demand snaps back.

**Common Mistake:**
Letting the automated forecast adjust downward based on the depressed actual sales. The model doesn't know why sales dropped, so it interprets it as a trend change. Two weeks later, when demand recovers, the system doesn't have enough inventory because it ordered based on the depressed forecast.

**Expert Approach:**
1. Confirm the cause: verify the competitive promotion through field observation, competitive intelligence, or syndicated data (Nielsen/IRI). Don't assume — there could be multiple causes.
2. Once confirmed, apply a manual forecast override for the promotional period. Set the forecast to the depressed level (390 units/week) for the known duration of the competitive promotion (typically 2–4 weeks).
3. Critically: also apply a forward override for the recovery period. When the competitive promo ends, expect a 10–20% bounce-back above the pre-event baseline for 1–2 weeks as customers who delayed purchases return. Set the recovery forecast to 660–720 units/week for weeks 1–2 post-competitive-promo.
4. Adjust incoming orders: reduce the next 2 POs by the difference (600 → 390 = 210 units/week reduction). But do NOT cancel or defer orders that would leave you short during the recovery.
5. Brief merchandising: "Tide is down 35% this week due to competitive BOGO on Persil at [competitor]. We project this lasts 2–3 weeks. We do not recommend a reactive promotion — it would erode margin without recovering the lost volume (customers have already stockpiled from the competitor). Recommend holding price and capturing the recovery."
6. After the event, mark these 2–4 weeks as "competitive interference" in the demand history so the baseline model excludes them from future training data.

**Key Indicators:**
- Duration of the competitive promotion (check competitor circulars/websites weekly)
- Whether additional competitors pile on (competitive cascades happen in laundry, soda, and cereal)
- Whether the demand recovery follows the expected bounce-back pattern
- Whether the competitive promotion was a one-time event or signals a strategic price repositioning

**Documentation Required:**
- Competitive intelligence source and verification
- Manual override with reason code "competitive_promo_external"
- Adjusted PO schedule for the event window
- Recovery forecast and rationale
- Post-event analysis comparing actuals to the override forecast

**Resolution Timeline:**
- Day 0–1: Detect the velocity drop; confirm competitive cause via field reports
- Day 1–2: Apply manual forecast override for the dip and the expected recovery
- Day 2–5: Adjust incoming POs downward for the promotional window
- End of competitive promo + 2 weeks: Analyze recovery pattern vs. forecast
- End of competitive promo + 4 weeks: Close out event; tag demand history; update model

**Financial Impact Quantification:**
Compute the lost margin during the event: (normal demand − actual demand) × unit margin × duration.
For this example: (600 − 390) × ~$4.00 margin × 3 weeks = ~$2,520 lost margin from volume loss.
Compare this to the cost of a reactive promotion (which would typically cost $3,000–$5,000 in margin
erosion for a category this size) to justify the "hold price" recommendation.
