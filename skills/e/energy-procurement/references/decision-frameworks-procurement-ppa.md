# Decision Frameworks Detail — Procurement and PPAs

Worked examples, checklists, and scoring tables for
`~/workspace/custom-skills/energy-procurement/references/decision-frameworks.md`. Prices and thresholds are US C&I illustrations;
adjust for region, forward curve, and tariff.

## Pre-procurement data checklist

| Data | Source | Purpose |
|---|---|---|
| 36 months of 15-minute interval kWh and kW | Utility meter / MDM | Load shape, peaks |
| Current tariff schedule and all riders | Utility tariff book / state PUC | Baseline cost |
| Supply contract terms, expiration, auto-renewal | Contract file | Timeline, constraints |
| Forward curves, 12/24/36 months, relevant hub | ICE, CME, broker quotes | Pricing benchmark |
| Capacity auction results (PJM RPM, ISO-NE FCA) | ISO publications | Future capacity charges |
| Peak load contribution (PLC) / installed capacity (ICAP) tag | Utility / ISO settlement | Capacity exposure |
| Historical HDD/CDD weather | NOAA / weather service | Weather-normalize consumption |
| Pending utility rate cases | State PUC docket | Regulatory risk |
| Corporate sustainability targets and timeline | Sustainability team | Renewable requirements |
| Capital budget for demand-side investment | Finance | Investment constraint |

## Layered procurement tranches

| Tranches | Frequency | Volume each | Best for |
|---|---|---|---|
| 4 | Quarterly | 25% | Default, good balance |
| 6 | Bimonthly | ~17% | Large portfolios |
| 8 | Monthly, final 8 months | 12.5% | Aggressive dollar-cost averaging |
| 12 | Monthly | ~8% | Very large portfolios, dedicated staff |

Example — 10 MW peak, 60 GWh/year, delivery 2028, hedging from July 2026,
6 tranches of 10 GWh: Jul 2026 $44.50/MWh (forward $45.20); Sep $42.80
($43.10); Nov $46.30 ($46.30); Jan 2027 $41.20 ($41.50, buy-the-dip, so
tranche 5 also executed early at $41.40 instead of March); May $43.80
($44.00). Weighted average $43.33/MWh; execution range $41.20–$46.30.
Versus locking all at $44.50 in July 2026, the exact difference is
$1.16667 × 60,000 MWh = $70,000 hypothetical saving before fees — not
guaranteed.

## RFP timeline (deregulated markets)

| Phase | Duration | Key activities |
|---|---|---|
| Pre-RFP analysis | 2–3 weeks | Load data, tariff analysis, benchmarking, sustainability requirements |
| RFP design | 1–2 weeks | Template, supplier longlist, evaluation weights |
| Distribution | 1 week | Issue to 5–8 qualified REPs, clarifications |
| Bid window | 2–3 weeks | Suppliers price from interval data |
| Bid evaluation | 1–2 weeks | Total-cost modeling, credit, contract review |
| Negotiation | 1–2 weeks | Shortlist 2–3, terms and pricing |
| Award and execution | 1 week | Sign; utility supplier switch may need 30–60 days' lead |
| **Total** | **9–14 weeks** | |

## Supplier scoring matrix

| Criterion | Weight | Scoring guide |
|---|---|---|
| Total cost (energy + adder + shaped premium) | 35–45% | Lowest = 100; score = max(0, 100 − 5 × percentage premium); model 3 price scenarios |
| Credit quality | 15–20% | Investment grade (S&P BBB- or above) = 100; sub-investment grade = 50; unrated/private = 70 with parent guarantee, 30 without |
| Contract flexibility | 10–15% | Volume tolerance ±15% = 100, ±5% = 50, none = 0; early termination +20, change-of-use +15 (within the 100 cap) |
| Sustainability services | 10–15% | Bundled RECs from named projects = 100; unbundled available = 60; none = 0; carbon reporting +20 (capped) |
| Market intelligence / advisory | 5–10% | Dedicated manager + regular updates = 100; manager only = 50; call center = 0 |
| Operational capability | 5–10% | EDI/API billing = 100; electronic invoicing = 60; paper = 0; multi-site consolidated billing +20 (capped) |

## PPA sensitivity scenarios

| Scenario | Market price | Generation | Basis |
|---|---|---|---|
| Base | Forward curve + 2.5%/yr escalation | Developer P50 | 5-year historical average |
| Bull | Forward + 4%/yr | P50 | Narrows 20% |
| Bear | Forward + 1%/yr | P75 (lower) | Widens 30% |
| Stress | Flat 5 years, then 2%/yr | P90 (much lower) | Widens 50% |

Basis example: generation-weighted basis $5/MWh × 200,000 MWh/year =
$1,000,000/year, $15M over 15 years undiscounted.

## Curtailment by ISO and technology (typical)

| ISO | Technology | Curtailment | Trend |
|---|---|---|---|
| ERCOT | Wind (West Texas) | 3–8% | Increasing with more wind |
| ERCOT | Solar | 1–3% | Low, increasing |
| CAISO | Solar | 5–12% (spring) | Increasing, duck curve |
| CAISO | Wind | 1–3% | Stable |
| PJM | Wind | <1% | Minimal |
| PJM | Solar | <1% | Minimal |
| MISO | Wind | 2–5% | Moderate, zone-dependent |
| SPP | Wind | 3–7% | Increasing in western zones |

## VPPA credit and accounting

- ISDA Master Agreement is a possible framework, not universally required;
  negotiate credit thresholds, margin calls, termination values.
- Credit support: investment grade typically no collateral for the first
  $5–10M notional; sub-investment grade, letter of credit or parent
  guarantee for 2–3 years of potential negative settlement.
- Hedge accounting (ASC 815) only if effectiveness testing is met;
  otherwise mark-to-market gains/losses flow through P&L. Consult treasury
  and accounting early.
- Most organizations require board approval above $10M notional or 10
  years; present as energy cost management, not speculation.

## Physical vs virtual PPA

| Factor | Favors physical | Favors virtual |
|---|---|---|
| Load location | Same ISO as projects | Regulated market / no nearby projects |
| Energy supply | Need physical energy | Already have retail supply |
| Sustainability goal | Bundled energy + RECs, named facility | RECs only for Scope 2 |
| Operations | Have scheduling/balancing resources | No trading/scheduling staff |
| Balance sheet | Avoid derivative classification | Comfortable with ISDA / mark-to-market |
| Credit | Sub-investment grade (may need less support) | Investment grade (posts collateral efficiently) |
| Regulation | Deregulated, retail choice | Regulated (VPPA may be only additionality route) |
