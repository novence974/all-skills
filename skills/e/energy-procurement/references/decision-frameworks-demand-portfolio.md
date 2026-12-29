# Decision Frameworks Detail — Demand, Market, Hedging, Portfolio

Worked examples and scoring tables for
`~/workspace/custom-skills/energy-procurement/references/decision-frameworks.md`. Values are
illustrations, not current prices or program terms.

## Peak drivers, manufacturing (share of top 50 intervals)

| Driver | Frequency | Root cause |
|---|---|---|
| Morning ramp-up, 6–9 AM | 30–50% | Simultaneous HVAC, compressors, production |
| Hot afternoon, 2–5 PM | 20–35% | HVAC maximum coinciding with production |
| Startup after maintenance | 10–20% | Large motors starting together (note: short inrush is not a 15-minute average demand spike of the same size) |
| Testing / commissioning | 5–10% | New equipment tested in peak periods |

Demand/ratchet example: normal peak 4,000 kW, actual 4,800 kW, rate
$15/kW. Excess = 800 × $15 = $12,000/month. An 80% ratchet sets minimum
billing demand at 3,840 kW for 11 months; if normal peak then falls to
3,500 kW, ratchet cost = (3,840 − 3,500) × $15 × 11 = $56,100. Actual
billing demand may be max(actual peak, ratchet floor, contract minimum),
with tariff-specific TOU rules.

## Battery peak-shaving example

500 kW shave, 2-hour peaks: 500 kW / 1,000 kWh, or 1,100 kWh with a 10%
buffer. Illustrative 2025 installed cost $800–$1,200/kWh gives
$880,000–$1,320,000; midpoint $1,100,000.

Illustrative gross annual value, before costs and program conflicts —
do not stack full standalone values without joint dispatch optimization:

- Demand savings: 500 kW × $15/kW × 12 = $90,000
- Capacity tag: 500 kW × $60/kW-yr (PJM example) = $30,000
- TOU arbitrage: 1,000 kWh delivered/day, charge $0.04, discharge $0.08,
  90% round-trip efficiency: net/day = 1,000×$0.08 − (1,000/0.90)×$0.04 =
  $35.56; 250 days ≈ $8,889 before degradation, O&M, and charging-demand
  effects
- Demand response: 500 kW × $40/kW-yr (PJM Economic DR example) = $20,000
- Total ≈ $148,889; gross simple payback $1,100,000 / $148,889 ≈ 7.39
  years. A net-cost model is required.
- If an illustrative 30% credit applied to the full eligible basis:
  $770,000 / $148,889 ≈ 5.17 years before timing, financing, and O&M.
  Credit rate, basis, timing, and eligibility require current qualified
  tax review; 30% is not automatic.

## Demand response evaluation dimensions

- Revenue certainty: capacity-based ($/kW-yr) vs performance-based (per event).
- Dispatch frequency and maximum duration; can the facility sustain it?
- Baseline methodology (e.g. Customer Baseline Load, 10-of-10 or adjusted);
  a poor baseline understates curtailment and payments.
- Non-performance penalty — some programs charge 2–3× the capacity payment.
- Interaction with capacity-tag calculation and behind-the-meter generation.
- Operational impact on production quality, safety, customer commitments.

## Staggered startup example

5:00 lighting (50–100 kW); 5:15 HVAC pre-cooling/heating (500–800 kW,
ramps 30 min); 5:45 compressed air (200–400 kW, staged); 6:00 production
line 1 (300–500 kW); 6:15 line 2 (300–500 kW); 6:30 auxiliaries, chargers,
water heating. Startup peak falls 2,200 → 1,600 kW; saving 600 kW ×
$15/kW × 12 = $108,000/year at zero capital. Enforce with building
automation interlocks: next system starts only after the prior reaches
steady state.

## Regulated vs deregulated strategy map

| Situation | Primary | Secondary |
|---|---|---|
| Regulated, single schedule | Demand management, on-site generation, tariff optimization | Utility green tariff, community solar |
| Regulated, multiple options | Select optimal schedule (TOU vs flat vs demand-based) | Load shifting on TOU differentials |
| Deregulated, single site | RFP to 5–8 REPs | Layered procurement |
| Deregulated, multi-site, same ISO | Aggregate for volume leverage | Portfolio product, single supplier, blended rate |
| Deregulated, multi-ISO | Procure separately by ISO | Leverage total volume in negotiation |
| Mixed portfolio | Competitive procurement (deregulated) + demand management (regulated) | Regulatory pilots in regulated territories |

## Capacity example (PJM)

Facility peak 5,000 kW; PLC 4,200 kW, Base Residual Auction price $85/MW-day: annual charge =
4,200 × $85 × 365 / 1,000 = $130,305. Curtailing 500 kW during the 5
coincident-peak hours cuts PLC to 3,700 kW and the charge to $114,793 —
$15,512/year saved from 5 hours of curtailment.

## Hedging instruments

| Instrument | Complexity | Capital | Protection |
|---|---|---|---|
| Fixed-price contract (REP) | Low | None (in price) | Full certainty, contracted volume |
| Block purchases (REP) | Low–medium | None | Certainty on base load; variable exposed |
| Financial swap (broker/bank) | Medium | ISDA, possible margin | Floating → fixed, specified volume |
| Purchased matched call (contract-dependent) | Medium–high | Premium $/MWh upfront | Ceiling at strike + premium; downside retained |
| Heat-rate call | High | Premium | Gas-to-power spike protection |
| Collar (sell put, buy call) | Medium–high | Reduced premium | Ceiling and floor |

## Hedging by risk profile

| Profile | Hedge ratio | Instruments | Monitoring |
|---|---|---|---|
| Conservative | 80–95% | Fixed contracts, swaps | Monthly mark-to-market |
| Moderate | 60–80% | Block-and-index, layering | Monthly forward review, quarterly adjustment |
| Aggressive | 30–60% | Index + calls for tail risk | Weekly; daily in volatility |
| Speculative (never for C&I) | <30% | Index, no protection | Real-time — impractical for most C&I |

## Portfolio risk metrics

| Metric | Formula | Target |
|---|---|---|
| Hedge ratio | Hedged MWh / expected MWh × 100 | 60–80% |
| Weighted average price | Σ(site MWh × $/MWh) / total MWh | Within 5% of benchmark |
| Supplier concentration | Largest supplier MWh / total MWh | <50% |
| Expiration clustering | % of MWh expiring in any 12 months | <40% |
| Renewable coverage | Renewable MWh / total MWh | On track to target |
| Coincident load factor | Total kWh / (max interval sum of concurrent site kW × hours) | Track trend; higher is better |

## Site prioritization for demand-side capital

| Factor | Weight | Scoring |
|---|---|---|
| Demand charges, % of bill | 30% | >35% = 100; 25–35% = 70; 15–25% = 40; <15% = 10 |
| Peak-to-average ratio | 25% | >2.5 = 100; 2.0–2.5 = 70; 1.5–2.0 = 40; <1.5 = 10 |
| Available reduction | 20% | >1,000 kW = 100; 500–1,000 = 70; 200–500 = 40; <200 = 10 |
| Demand rate | 15% | >$20/kW = 100; $15–20 = 70; $10–15 = 40; <$10 = 10 |
| Capacity exposure | 10% | PJM/ISO-NE = 100; NYISO = 70; MISO = 40; none = 0 |

Composite >80: strong battery/DR candidate. <40: limited demand potential;
focus on supply procurement.

## Sustainability least-cost path (illustrative prices)

| Target renewable % | Strategy |
|---|---|
| 0–25% | Unbundled national wind RECs, $1–3/MWh |
| 25–50% | Utility green tariff + unbundled RECs; green tariff premium often $0.005–$0.015/kWh |
| 50–75% | VPPA with new wind/solar |
| 75–90% | Physical PPA or additional VPPA; on-site solar where feasible |
| 90–100% | Project-specific RECs or small on-site for the remainder; last 10% is dearest per MWh |
