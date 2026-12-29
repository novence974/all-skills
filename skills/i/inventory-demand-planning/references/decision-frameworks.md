# Decision Frameworks — Inventory Demand Planning

Decision logic, optimization models, method selection, and segmentation for inventory
demand planning at US multi-location retailers managing hundreds of SKUs across grocery,
general merchandise, seasonal, and promotional categories. Loaded on demand for nuanced
planning decisions. All thresholds, formulas, and cost assumptions are local planning
examples, not universal constants — calibrate to the operation before acting on them.

**Qualifications that govern every section:** Archetypes overlap, so define an explicit
precedence/tie-break rule and handle zero-mean/all-zero history before CV/ADI. A 52-point
series cannot estimate lag-52 autocorrelation; acquire enough cycles or mark seasonal
strength unestimated. Fit seasonal decomposition inside training folds and recombine
(trend + seasonal + remainder), never forecast residuals alone. Multiplicative models
need appropriate positive data; X-13 requires a supported periodicity, not arbitrary
weekly input. No minimum SKU count guarantees ML superiority or a retraining cadence.
Bootstrap independent periods only if stationarity/independence is defensible; otherwise
use block/residual/conditional simulation preserving dependence, events, and lead-time
interactions. Safety stock as quantile minus expected protection demand is a chosen
model buffer, not a certified fill rate; clamp negative buffers only as explicit policy,
and respect quantile uncertainty with sparse samples. Do not reserve a reorder budget
unless replenishment can arrive before demand ends. Case packs, cost/budget, capacity,
expiry, and contractual obligations constrain all decisions. Allocation quantities must
sum to available supply and respect per-store needs/caps; if minimum displays cannot
fit, expose infeasibility instead of promising every store its minimum. Unknown/zero
forecast WOS is undefined or policy-specific, not a healthy ratio.

## 1. Forecast Method Selection

Goal: match each SKU to the method minimizing WMAPE on out-of-time holdout. Per-SKU
optimization across hundreds of items is usually unaffordable, so classify items into
demand archetypes and assign methods by archetype.

**Step 1 — Classify.** On sufficient recent de-promoted history (more than one annual
cycle when testing lag-52 seasonality; remove promotional lift first) compute:
CV = σ_demand/μ_demand; ADI = total periods / non-zero-demand periods;
trend strength = R² of linear regression on 26-week trailing demand;
seasonal strength = autocorrelation at lag 52 (weekly) or 12 (monthly);
zero-demand ratio = zero periods / total periods.

**Step 2 — Archetype, Step 3 — Method:**

| Archetype | CV | ADI | Trend R² | Seasonal AC | Zero % | Example | Primary method (params) | Fallback |
|---|---|---|---|---|---|---|---|---|
| Smooth | <0.5 | 1.0–1.1 | <0.3 | <0.3 | <5 | Milk, bread, paper towels | Weighted moving avg, 4–8 wk recent-weighted (4-wk weights 0.4/0.3/0.2/0.1) | SES α=0.15–0.25 |
| Trending | <0.7 | 1.0–1.2 | ≥0.3 | <0.3 | <10 | Growing brand, declining legacy | Holt double ES α=0.2–0.4, β=0.05–0.15 | Linear regression, trailing 26 wk |
| Seasonal | 0.3–1.0 | 1.0–1.3 | any | ≥0.3 | <15 | Sunscreen, holiday decor, grills | Holt-Winters, additive if stable amplitude, multiplicative if growing; α=0.1–0.3, β=0.01–0.05, γ=0.1–0.3, period 52 wk | STL + SES on residual (recombined) |
| Trending-Seasonal | 0.4–1.2 | 1.0–1.3 | ≥0.3 | ≥0.3 | <15 | Growing seasonal category | Holt-Winters multiplicative α=0.2–0.4, β=0.05–0.15, γ=0.15–0.3 | X-13ARIMA-SEATS |
| Erratic | ≥0.7 | 1.0–1.5 | <0.3 | <0.3 | <30 | Fashion accessories, novelty | Damped trend ES α=0.2–0.4, β=0.05, φ=0.8–0.95 | Ensemble of 3, median |
| Intermittent | any | ≥1.5 | any | any | ≥30 | Spare parts, specialty ingredients | Croston or SBA, α_demand=α_interval=0.1–0.2 | Bootstrap simulation, 1,000 draws |
| Lumpy | ≥1.0 | ≥1.5 | any | any | ≥30 | Bulk wholesale, sporadic orders | SBA (Croston + bias correction) | Aggregate to monthly, disaggregate |

**Switching rules** — never on one bad week: switch if candidate WMAPE improves >10% on
holdout (8-week parallel test); tracking signal beyond ±4 for 2 consecutive periods
triggers review, re-estimating parameters first; beyond ±6 for 1 period, immediate
review (likely archetype change); archetype change re-runs selection from Step 1
(reassess quarterly); new product moves analog→own-history at 12+ weeks when own-data
WMAPE beats analog; detected post-promotion baseline contamination refits baseline
excluding promo periods immediately.

**Parameter optimization:** grid search on rolling-origin time-series CV at the actual
protection/replenishment horizons, with sufficient origins. α 0.05–0.50 step 0.05;
β 0.01–0.20 step 0.01, β≤α; γ 0.05–0.40 step 0.05; φ 0.80–0.98 step 0.02 (damped only).
Minimize holdout WMAPE; within 1 point, prefer lower α for stability. Repeated tuning
turns a holdout into validation data, not an untouched test: compare against
seasonal-naive/simple baselines and evaluate the selected process once on a separate
final period. An easier holdout alone does not prove overfitting — investigate leakage,
regime/difficulty differences, and selection bias.

## 2. Safety Stock

- Normal demand, fixed lead time: `SS = Z × σ_d × √(LT)` (σ_d and LT in same period).
- Lead-time variability (LT CV >0.15): `SS = Z × √(LT_avg×σ_d² + d_avg²×σ_LT²)`.
  Measure lead time PO release → available to sell, including receiving delays, quality
  holds, weekend/holiday dead time — not vendor ship → DC receipt.
- Periodic review every R periods: `SS = Z × σ_d × √(LT+R)`. Weekly review on 2-week LT
  needs √3 weeks; monthly review √6 — 41% more.

Z by service level: 85%→1.04 (CZ, minimal), 90%→1.28 (C, non-critical B), 92%→1.41
(mid-range), 95%→1.65 (standard A/B), 97.5%→1.96 (AX), 99%→2.33 (critical),
99.5%→2.58 (life-safety/contractual), 99.9%→3.09 (rarely justified).

**Intermittent demand:** normal formulas fail with many zero periods. Bootstrap: take
last 52 periods including zeros, draw 10,000 samples of length LT+R with replacement,
sum each; SS = service-level percentile of totals − mean total (e.g. P95 − mean at 95%).

**New products (<8 weeks own history):** 3–5 analogs matching category, price ±20%,
brand tier, pack size, demographic; average their σ_d/CV; apply 1.25× uncertainty
premium: `SS = Z × 1.25σ_d_analog × √(LT+R)`; blend own σ_d every 2 weeks, 70% own /
30% analog by week 8, 100% own by week 12. (§7 gives the phased premium table; the two
schedules differ — pick one schedule and apply it consistently; do not stack or
average the premiums.)

**Cost-optimization:** select service policy from a documented cost/service model, not an
unvalidated "optimal SL" equation. Only for a single-period newsvendor is the demand
quantile Cu/(Cu+Co), with comparable marginal underage/overage costs. Multi-period
replenishment, stockout penalties, lost sales/backorders, lead time, and order quantity
need their own cost model/simulation; do not transfer the fractile to cycle service or
fill rate.

## 3. Promotional Planning

Lift is always relative to the clean baseline forecast; contaminating the baseline with
promotional history is the #1 source of systematic forecast error. Flag promo weeks
(TPR >5% off, circular/digital feature or endcap, BOGO/multi-buy, cross-promotion),
strip them before fitting baseline, interpolate gaps with the non-promo model — the
"what would have sold at regular price" baseline. Then per historical event
`Lift Ratio = Actual Promo Sales / Baseline Forecast` (2.5 = 150% incremental), grouped
by mechanism. Typical ranges: TPR 5–15% off 1.15–1.40; TPR 15–30% 1.40–2.00;
TPR+display 1.80–2.50 (endcap > wing > inline); TPR+circular 2.00–3.00 (front page >
interior); TPR+display+circular 2.50–4.00 ("A-level"); BOGO 2.50–5.00 (heavy
forward-buy); doorbuster/loss leader 3.00–6.00+.

`Promo Forecast = Baseline × Lift Ratio`. Never multiply combined mechanisms' individual
lifts — use combined-mechanism history; interactions are sub-additive (display 1.5× and
circular 1.8× together give ~2.0–2.5×, not 2.7×). Post-promo dip, cannibalization,
forward-buy/pantry loading, and calendar rules: see Detail Files.

## 4. ABC/XYZ Segmentation

**ABC (value)** drives forecasting effort, safety stock, review frequency, attention.
Metric in preference order: gross margin contribution, revenue, unit volume (warehouse
space only). Trailing 52-week value, sort descending, cumulative % of total:
A = 0–80% of value (~10–20% of SKUs), B = 80–95% (~20–30%), C = 95–100% (~50–70%).
Overrides: new items (<13 weeks) one tier higher than data suggests; contractual
obligations (planogram/vendor) minimum B; merchandising-flagged strategic items
(traffic drivers, price-match) minimum A. Reclassify quarterly; mid-quarter only if a
threshold is crossed by >50% (e.g. >120% of the A/B boundary to move B→A), preventing
boundary oscillation.

**XYZ (predictability):** CV on de-seasonalized, de-promoted trailing-52-week demand, so
variability is genuine uncertainty, not planned variation. X CV<0.5 (simple methods),
Y 0.5–1.0 (good models/monitoring), Z >1.0 (no model highly accurate). ADI >2.0 forces
Z regardless of CV.

| Segment | Forecast | Safety stock | Review | Replenishment / attention |
|---|---|---|---|---|
| AX | ES, automated | Z=1.96 (97.5%) | Weekly | Automated + exception alerts; monthly review |
| AY | Holt-Winters or causal | Z=1.65 (95%) | Weekly | Automated + planner review; bi-weekly |
| AZ | Ensemble or manual override | Z=1.41–1.65 (92–95%) | Weekly | Planner-managed, never fully automated; weekly |
| BX | Moving average, automated | Z=1.65 | Bi-weekly | Automated; monthly |
| BY | ES, automated | Z=1.65 | Bi-weekly | Automated + exceptions; monthly |
| BZ | Croston or damped trend | Z=1.28 (90%) | Bi-weekly | Semi-automated, planner approval; monthly |
| CX | Simple moving average | Z=1.28 | Monthly | Automated; quarterly |
| CY | Simple moving average | Z=1.28 | Monthly | Automated; quarterly |
| CZ | Croston or none | Z=1.04 (85%) | Monthly | Manual or min/max; quarterly, discontinuation candidate |

**Migration (quarterly):** A→B investigate shrinkage/competitive/assortment loss;
B→A upgrade method/review, validate safety stock; X→Y/Z check regime change, review
model, raise safety stock; Z→X/Y simplify model, review safety stock down;
any→CZ strong discontinuation candidate, run slow-mover kill decision.

## 5. Vendor Management

Tiers: **Strategic** top 5 by spend or sole-source for A-items (3–8 vendors; monthly
scorecards, quarterly business reviews); **Preferred** top 20, multiple A/B items
(10–25; quarterly scorecards); **Approved** all remaining active (30–100+; annual);
**Probationary** under corrective action (weekly monitoring, monthly review).

Quarterly scorecard, 0–100: on-time delivery 30% (% POs within ±1 day of window, target
>95%, score = actual/95×100 capped 100); fill rate 25% (units shipped/ordered, >97%,
actual/97×100 cap 100); lead-time consistency 20% (LT CV <0.15,
score = min(100, max(0, 100−(CV−0.15)×500))); quality 15% (units passing QC >99%,
actual/99×100 cap 100); responsiveness 10% (avg hours <24,
score = min(100, max(0, 100−(hours−24)×2))). Composite: 90–100 excellent (consider
volume/preferred terms), 75–89 good, 60–74 needs improvement (corrective action,
90-day plan), <60 unacceptable (escalate, qualify alternatives). Lead-time reduction,
MOQ options, and negotiation structure: see Detail Files.

## 6. Seasonal Buy and Markdown

`Initial Buy = max(0, Season Forecast × Initial Commitment % − usable Carry-Over − firm
eligible receipts)`, rounded/optimized against case packs, MOQ, shelf life, budget.
Commitment: low risk staple/proven 70–80% (20–30% reorder reserve); medium
trend-influenced 55–65% (35–45% reserve); high fashion/new/first-season 40–50%
(50–60% reserve); one-time buy/no reorder
100% with conservative forecast.

Monitor sell-through weekly from week 2: `Units Sold / Units Available` for the defined
cohort/period, reconciling starting inventory + receipts − returns/transfers, excluding
unreceived on-order. Vs plan: weeks 1–2 >120% reorder 50% of reserve immediately,
80–120% hold; weeks 3–4 >110% reorder remaining reserve, 90–110% conservative 25%,
70–89% hold reserve and prepare markdown contingency, <70% cancel open reorders and
start early markdown; weeks 5+ reorders unlikely to arrive — manage with markdowns.
Markdown timing/depth matrix, velocity curve, and liquidation-vs-hold: see Detail Files.

## 7. New Product Introduction

Analog selection criteria, weights, and scoring: see Detail Files. Lifecycle:
introduction weeks 1–4 (trial-driven, analog average ×1.1 trial bump, ±40–50% band);
growth 5–12 (repeat purchases, 40% analog + 60% own trajectory, ±25–35%);
stabilization 13–26 (run rate, 80% own / 20% analog, ±15–25%); maturity 27+
(standard method by demand pattern, standard WMAPE target).

Safety-stock uncertainty premium by own history: 0–4 wk analog σ_d ×1.30; 5–8 wk
50/50 blend ×1.20; 9–12 wk 75/25 blend ×1.10; 13+ own σ_d ×1.00.

Kill decision (structured, not emotional): sell-through <30% of analog plan after
6 weeks; repeat rate <10% of triallers after 8 weeks; velocity declining 4 consecutive
weeks after introduction (assess after 6); category manager "would not re-buy" after 8.
On kill: cancel open POs, halt planned promos, mark down 30% for 3 weeks then 50% for
2, liquidate remainder after 5 weeks, document post-mortem (analogs, product, pricing,
or competitive context?).

## 8. Demand Sensing and Overrides

Signals between forecast cycles: POS spike >3× trailing 4-week daily average for 2+
days (investigate, override if sustained); POS drop <0.3× for 3+ days (check phantom
inventory, display removal, competitive action); 3+ locations out of stock on one SKU
within 48 hours (emergency DC replenishment, allocate by velocity); NWS severe weather
covering >10% of stores with >5% category-volume impact (adjust weather-sensitive
categories); competitor >15% lower on comparable SKU confirmed at 3+ locations (alert
merchandising, prepare downward revision); social mentions +500% sustained >24 hours
(assess virality, prepare allocation).

Override governance: document every override with reason code and quantitative
justification. Authority: ±10% planner, ±10–25% planning manager, ±25–50% director,
>±50% VP/planning committee. Track override accuracy; planner override WMAPE >40% over
a quarter reviews their authority. Overrides sunset after 4 weeks; persistence needs a
fresh override. No "consensus" overrides matching sales-team wishful thinking — the #1
source of positive bias; meeting overrides must cite a specific verifiable external signal.

## 9. Inventory Health

`WOS = On-Hand Units / Average Weekly Demand`, denominator from forward forecast, not
trailing sales (which understates demand after stockouts). Bands: <2 wk critical low
(expedite, reallocate from low-velocity locations); 2–3 low (verify next PO, emergency
order if none in transit); 4–8 healthy; 9–12 elevated (review forecast, defer/reduce
next PO); 13–26 excess (markdown/promo sell-through); >26 critical excess (slow-mover
kill, markdown or liquidate). Compute per SKU, aggregate to category, review weekly.

`Annual Turns = Annual COGS / Average Inventory at Cost`. Targets: perishable grocery
30–52 (~1×/week), center-store grocery 12–20 (every 2–4 weeks), general merchandise
6–12 (every 4–8 weeks), seasonal in-season 8–15 (sell through in-season), seasonal
annual 2–4 (lower: off-season zero sales). `GMROI = Gross Margin $ / Average Inventory at Cost` over an
explicit period (2.0 = $2 margin per $1 inventory); it excludes operating expenses,
taxes, and other invested capital, and cost-of-capital ÷ margin % does not derive a
valid minimum — finance sets a comparable target from full economics, category, period.

Dead stock: aging (zero sales 8–12 wk; investigate within 1 wk — seasonal? new?
misplaced?), dead (13–26 wk; markdown 40–50% or clearance within 2 wk), obsolete
(>26 wk; liquidate at any positive recovery or donate within 4 wk), write-off
(liquidation/donation uneconomical; destroy within 2 wk, recover space). Quarterly
root-cause breakdown: see Detail Files.

**Allocation when DC stock cannot fill all stores** (priority, not pro-rata):
1) prevent A-item stockout — stores with <3 days' supply first, quantity bridging to next
shipment/allocation cycle; 2) remaining stock proportional to each store's forward
weekly forecast, not historical sales; 3) minimum presentation stock per store (empty
shelf signals discontinued); 4) cap at shelf capacity (backroom excess → shrinkage,
damage, out-of-date). Frequency: A-items every DC shipment (2–5×/week), B 1–2×/week,
C weekly/bi-weekly.

## Detail Files

- `~/workspace/custom-skills/inventory-demand-planning/references/decision-promotions.md` — post-promo dip factors, cannibalization rates,
  forward-buy table, promotional calendar rules; open when modelling promo after-effects
  or planning the annual calendar (§3).
- `~/workspace/custom-skills/inventory-demand-planning/references/decision-vendor-seasonal.md` — lead-time decomposition/reduction, MOQ
  options, vendor negotiation, markdown matrix/velocity, liquidation vs hold; open for
  vendor negotiations or in-season markdown/liquidation decisions (§§5–6).
- `~/workspace/custom-skills/inventory-demand-planning/references/decision-new-product-diagnostics.md` — analog selection criteria/weights/
  scoring and dead-stock root causes; open when choosing new-product analogs or running
  quarterly dead-stock analysis (§§7, 9).
