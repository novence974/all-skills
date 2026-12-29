# Decision Frameworks — Energy Procurement

Decision trees, evaluation rules, and financial frameworks for electricity
and gas procurement, tariff optimization, demand charges, PPAs, hedging,
and multi-facility portfolios. Loaded on demand for nuanced decisions.
Thresholds and prices reflect US commercial/industrial markets as
illustrations — adjust for region, current forward curves, and the
facility's tariff. Worked examples and large tables live in the detail
files listed at the end; open them when the numbers matter.

Standing qualifications: choose scoring weights totalling 100% and cap
each subscore at 100, with safety, eligibility, credit authority, and
compliance as gates. A forward-curve percentile does not establish a price
outcome or lowest expected cost. Discount cash flows consistently; IRR may
be undefined or multiple. 
## 1. Procurement strategy

Before any renewal, new facility, or mid-term restructuring, assemble:
36 months of 15-minute interval data, current tariff and riders, contract
expiry/auto-renewal terms, 12/24/36-month forward curves, capacity auction
results, PLC/ICAP tag, HDD/CDD weather, pending rate cases, sustainability
targets, and demand-side capital budget (sources in detail file 1 below).
Choose strategy per facility or segment — one strategy does not fit all.

**Fixed vs index vs block-and-index, by variance tolerance:**

- Variance >10% triggers escalation: tenor ≤24 months → fixed-price full
  requirements for covered components; accept the 5–12% risk premium over
  the forward curve, negotiate ±10–15% volume tolerance and change-of-use
  provisions. Tenor >24 months → fix year 1, years 2–3 at forward + adder,
  limiting the supplier's long-term premium. Annual repricing is not
  multiyear budget certainty.
- Variance 5–10% manageable: load factor >0.70 → block-and-index, fixed
  blocks covering 70–80% of baseload shaped ATC or on-peak, 20–30% floating
  day-ahead/real-time index. Load factor <0.70 → shaped on-peak blocks
  matching production, float off-peak/shoulder, add TOU-indexed off-peak.
  Block cash flow = block MWh × block price + (load MWh − block MWh) ×
  contracted imbalance price, including negative residuals; count each
  price/adder component once.
- Variance >15% tolerable (energy <5% of COGS): if the organization can
  monitor wholesale markets, index (DA/RT + adder) plus financial hedges —
  call options capping peak months. If not, index with a contractual cap;
  cap premium is typically $3–7/MWh above the forward curve.

**Layered procurement** distributes execution-date exposure; it does not
eliminate timing risk. Layer 18–36 months ahead of delivery (January 2028
start: begin July 2026) in 4 quarterly tranches of 25% by default, up to
12 monthly tranches for very large portfolios (detail file 1 below). Execute on
schedule without timing the window, except: forward curve in the bottom
20th percentile of its 5-year range → accelerate two tranches; top 20th
percentile → defer 30 days; never defer more than two consecutive
tranches. Log tranche date, volume, price, forward at execution, cumulative
weighted-average price, and open position; report to finance quarterly.

**RFP (deregulated):** 9–14 weeks end to end — pre-analysis, design,
distribution to 5–8 qualified REPs, bid window, evaluation, negotiation
with 2–3 finalists, award (utility switch may need 30–60 days). Score on
total cost (35–45%), credit (15–20%), flexibility (10–15%), sustainability
(10–15%), advisory (5–10%), operations (5–10%); scoring guides in detail file 1 below. Compare bids as annual cost = Σ(hourly volume × hourly price) +
fixed charges + REC costs + adders, modeled at base forward, −20%, and
+30% — an index product cheapest at base may be dearest in the high case.

## 2. PPA evaluation

**Physical PPA** fits load in the same ISO as the project, bundled energy
plus RECs from a named facility, and a buyer able to schedule and balance.
Baseline: forward curves years 1–5, 2–3%/yr escalation years 6+. Model
actual interval cash flows with generation-weighted prices:

```
Year N net value = (hub market price − strike) × expected generation
  − basis (hub to load zone) − curtailment cost − balancing cost
  + REC value if RECs would otherwise be bought separately
```

Curtailment/deemed-energy terms and attributes follow the contract; a
curtailment penalty is not automatically curtailed MWh × strike. Run base,
bull, bear, and stress sensitivities (detail file 1 below) and calculate
NPV, IRR, and levelized cost of energy (LCOE) under each. Economically
justified when NPV is positive in base and bull cases and the bear-case
loss is tolerable (typically <$2M cumulative for a mid-size C&I buyer).

**Virtual PPA** is financial only; basis risk — generator node vs load-zone
price — is the primary risk. Quantify from 3–5 years of hourly LMPs:
hourly basis (load zone − node), filtered to generating hours,
generation-weighted; annual basis cost = Σ(hourly basis × hourly
generation). Red flags: generation-weighted basis >$8/MWh, basis standard
deviation >$15/MWh, a widening trend, or a generator behind a known
transmission constraint — negotiate a basis hedge or reject. FTRs settle day-ahead congestion for a specified
MW/path/time and can incur charges; they do not hedge all LMP basis, loss,
or real-time volume risk, and participation, fees, collateral, and revenue
adequacy matter.

Curtailment — ISO-ordered output reduction for transmission constraints
or oversupply — varies by ISO/technology (ERCOT West Texas wind 3–8%, CAISO
solar 5–12% in spring, PJM <1%; full table in detail file 1 below). Negotiate a
threshold (e.g. first 5% is developer risk) and excess compensation
(replacement RECs or price adjustment); never accept buyer-bears-all
curtailment on a VPPA. Credit/accounting: ISDA is a possible framework,
not universally required; investment-grade buyers typically post no
collateral on the first $5–10M notional, sub-investment-grade may need a
letter of credit or guarantee for 2–3 years of negative settlement; hedge
accounting (ASC 815) requires effectiveness testing, otherwise
mark-to-market hits P&L — involve treasury/accounting early. Board
approval is commonly required above $10M notional or 10 years. Physical vs
virtual choice turns on load location, need for physical energy, bundled
vs REC-only goals, operations staff, derivative treatment, credit, and
regulated vs deregulated market (matrix in detail file 1 below).

## 3. Demand charge optimization

Download ≥12 months of 15-minute kW data, sub-metered by system (HVAC,
production, compressed air) where available. Sort intervals descending;
the top 50 (0.15% of the year) drive demand charges. Characterize each by
date/time, weekday, outdoor temperature, production schedule, and anomalies
(morning ramp-up and hot afternoons dominate in manufacturing; detail file 2 below). Monthly demand charge = peak kW × $/kW; billing demand may be
max(actual peak, ratchet floor, contract minimum) under tariff-specific TOU
rules, so shifting load outside energy-peak hours may leave noncoincident
demand unchanged. Short motor inrush is not a 15-minute average spike of
the same size.

**Battery (BESS) peak shaving:** size kW to the target reduction and kWh
to target × peak duration (1–2 hours usually suffices), accounting
separately for discharge efficiency, usable depth of discharge, reserve,
degradation, temperature, inverter power, and charging opportunity —
round-trip efficiency alone does not set installed capacity. Value demand
savings, capacity-tag reduction, TOU arbitrage, and demand-response
revenue by joint dispatch optimization respecting program exclusivity,
state of charge, reserve, degradation, and rebound peaks; do not stack full
standalone values. Payback <5 years (stacked value + incentives) is strong,
5–7 viable with sustainability goals or rising demand charges, 7–10
marginal, >10 unsupported without a mandate. Any tax credit's rate, basis,
timing, and eligibility need current qualified review — 30% is not
automatic (worked example in detail file 2 below).

**Demand response:** evaluate revenue certainty (capacity vs per-event),
dispatch frequency/duration, baseline methodology (a poor baseline
understates curtailment), non-performance penalties (sometimes 2–3× the
capacity payment), interaction with capacity tags and behind-the-meter
generation, and real operational impact. **Staggered startup** is the
lowest-cost lever: sequence lighting, HVAC, compressed air, and production
lines over 60–90 minutes under building-automation interlocks instead of
energizing everything at once (example saving $108,000/yr in detail file 2 below).

## 4. Market analysis

Regulated markets: demand management, on-site generation, tariff selection,
green tariffs/community solar. Deregulated single site: competitive RFP
plus layering. Multi-site same ISO: aggregate; multi-ISO: procure
separately per ISO while leveraging total volume; mixed portfolios combine
both (map in detail file 2 below).

Forward curves show market consensus plus risk premium, seasonal spreads,
and year-over-year trajectory — not future spot prices, short-term spikes,
or unpriced regulatory/retirement/transmission changes. Act by 5-year
percentile: bottom 20% accelerate buying; 20th–60th follow the layering
schedule; 60th–80th slow non-critical tranches 30 days; top 20% defer,
raise index exposure, prefer financial hedges to physical locks.

Capacity charges in PJM/ISO-NE/NYISO run roughly $30–$120/kW-yr by zone and
auction. PJM's RPM Base Residual Auction runs 3 years ahead, with incremental
auctions adjusting quantities closer to delivery; your PLC is
set by metered load during the prior delivery year's 5 coincident-peak
hours. Manage exposure by curtailing on PJM hot-weather/emergency alerts
(controls able to drop 10–20% within 30 minutes), running permitted,
emissions-compliant behind-the-meter generation in peak hours, and capacity
tag management/trading where available.

## 5. Hedging

Instruments, by complexity: fixed-price contract and blocks through a REP
(no upfront capital); financial swap (ISDA, possible margin); purchased
call (premium, ceiling at strike + premium, downside retained); heat-rate
call for gas-to-power spikes; collar (ceiling and floor, reduced premium).
Hedge ratios: conservative 80–95%, moderate 60–80%, aggressive 30–60%
with calls for tail risk; <30% unprotected index is speculative and never
recommended for C&I (monitoring cadence in detail file 2 below).

An illustrative matched cash-settled call pays max(0, settlement index −
strike) × covered MWh; specify per-interval vs averaged index, exercise/
settlement rules, and volume — it is not a universal option value. Example:
50,000 MWh, $50/MWh strike, $3/MWh premium ($150,000/yr; $50 caps typically
cost $2–5/MWh). Spot averaging $42 → $45/MWh all-in; $65 → $53; a $200
spike → $53 for the covered component, given perfectly matched quantity,
index, and interval and a performing counterparty. Uncovered volume, fees,
basis, and credit risk remain. Prefer options to keep downside participation;
prefer fixed when high volatility makes option premium exceed the cost of
locking.

## 6. Sustainability alignment

RE% = renewable MWh / total consumption MWh × 100. Sources in additionality
order: on-site generation, physical PPA with a new project, VPPA with RECs
from a new project, utility green tariff (design-dependent), unbundled RECs
(weakest; RE100 requirements tightening). REC/SBTi/RE100 eligibility,
retirement, and deadlines are framework- and version-specific — no
universal delivery window or annual trajectory (such as 4.2%/yr) follows
from this guide. Qualify Scope 2 instruments under the applicable quality
criteria, avoid double claims, and distinguish attributes, physical supply,
and causal additionality. Favour long-term PPAs that cut Scope 2 year over
year; avoid long fixed contracts with a fossil-heavy mix and no REC
component. Least-cost path by target band is in detail file 2 below; the last
10% to 100% is the most expensive per MWh.

## 7. Multi-facility portfolio

Aggregate when 3+ sites share an ISO/utility territory, total volume
exceeds ~20 GWh/yr, or load profiles complement each other: expect 5–15%
lower supply pricing, a higher combined load factor (lower supplier risk
premium), and one contract/invoice. Do not aggregate across ISOs (e.g. PJM and ERCOT separately), when one
site's unique requirements (e.g. real-time pricing for demand response)
would constrain all, or when expirations cluster
— stagger them. Track portfolio hedge ratio (target 60–80%), weighted
average price (within 5% of benchmark), supplier concentration (<50%),
expiration clustering (<40% in any 12 months), renewable coverage, and
coincident load factor (formulas in detail file 2 below). Prioritize demand-side
capital by demand charges as % of bill (30%), peak-to-average ratio (25%),
available reduction kW (20%), demand rate (15%), and capacity exposure
(10%): composite >80 is a strong battery/DR candidate, <40 means focus on
supply procurement.

## 8. Natural gas

For boilers, CHP, process heat, and backup generation, structures mirror
electricity: firm fixed $/therm or $/MMBtu, first-of-month
index (Henry Hub + basis + adder), daily index, baseload block + index, and
swing contracts (50–130% of nomination) for variable loads. Delivered cost
turns on basis to Henry Hub (Louisiana), the benchmark, at the local city
gate or utility delivery point: near zero in Texas/Chicago, +$0.50–$3.00 into
New York, +$1–$8 (winter) into New England, negative in Appalachia (table
in detail file 3 below). New England basis can exceed $15/MMBtu in a cold snap,
tripling delivered cost — hedge winter with firm pipeline capacity or LNG
backup; unprotected index there is reckless.

Gas is the marginal fuel in most ISOs: a $2/MMBtu rise at a 7–8 MMBtu/MWh
marginal heat rate implies $14–$16/MWh of fuel-cost change before basis and
market effects — it does not mechanically set the wholesale price change.
CHP at 6,500 BTU/kWh burns $6.50 × gas price per MWh ($19.50 at $3/MMBtu,
$52 at $8): run it when grid cost exceeds CHP cost, consider shutdown in
mild shoulder months when it does not. Fixing gas while floating
electricity (or vice versa) creates cross-commodity basis risk; hedge both
on a correlated basis, e.g. combined supplier portfolio management.

## 9. Tariff optimization (regulated markets)

Switching rate schedules can save 5–15% with no consumption change.
Utilities typically offer 2–4 schedules for large C&I customers; identify
those available at the facility's demand level and voltage (standard
demand, TOU, real-time pricing pilot, interruptible), then model 12 months
of interval data under each: monthly cost = Σ(interval kWh × applicable
rate) + demand charge (max 15-minute kW × demand rate; TOU may add a
separate on-peak demand charge) + customer charge + riders. Weigh
non-financial factors: TOU needs load shifting or acceptance of on-peak
cost; RTP needs market monitoring and volatility tolerance; interruptible
needs curtailment within typically 30–60 minutes (comparison example in
detail file 3 below).

Rate cases: monitor below $50K/yr impact, join an intervenor group at
$50K–$200K, intervene individually with counsel at $200K–$500K, fully with
expert witnesses above $500K. Challenge requested ROE (utilities ask
10–11%; authorized levels trend 9–10%), imprudent rate-base additions,
cost allocation that makes your class subsidize others beyond cost
causation, and rate design — demand-based design rewards load-factor
management over pure volumetric rates.

## 10. Emergency protocols

**Supplier default/bankruptcy:** within 24–48 hours verify account status
and the actual default-service transfer/continuity procedure with the
utility — supplier failure alone does not guarantee against outage,
disconnection, or enrollment failure; the account normally reverts to
Provider of Last Resort (POLR) or standard offer service. Determine the POLR
rate (often quarterly wholesale + 10–20% premium; may be above or below
your contract). Contact 2–3 alternative suppliers for expedited enrollment
(5–10 business days vs 30–60 normally) and review deposits/prepayments at
risk. Within 2–4 weeks execute a new contract, file a bankruptcy claim for
prepayments/damages, and tighten supplier qualification (minimum rating,
tangible net worth).

**Force majeure:** hurricane/grid emergency (EEA3) → backup generation,
maximum curtailment, DR, insurance documentation. Read a supplier's
force-majeure clause narrowly — a market price increase is not force
majeure; physical inability to deliver may be. Operational shutdown →
volume tolerance, negotiated suspension, termination evaluation.

**Early termination:** illustrative replacement value = Σ(remaining interval
MWh × (contract − replacement price) × discount factor). Actual
termination/closeout sign, fees, rights, and offsets depend on the signed
contract and law — no automatic absolute value, and a favorable
below-market contract does not by itself entitle the buyer to payment —
it is in-the-money, so do not terminate it for price alone.
Terminate only if the termination amount is below alternative-contract
savings plus risk-reduction value; a net benefit under ~$100K is generally
not worth the disruption (example in detail file 3 below).

## 11. Seasonal calendar

Run procurement on a disciplined annual cycle: January budget and winter
gas locks; February forward/PPA review; March–April RFPs for fall starts
and DR enrollment; May bid evaluation and summer peak preparation;
June–August peak and coincident-peak management; September post-summer,
capacity-tag, and RE100 review; October winter gas hedging; November
budget forecast; December RE100/REC reconciliation and renewals. Month-by-
month activities and illustrative dates are in detail file 3 below — verify every
date against current program rules.

## Detail Files

1. `~/workspace/custom-skills/energy-procurement/references/decision-frameworks-procurement-ppa.md` — data checklist,
  tranche table and layering example, RFP timeline, supplier scoring,
  PPA sensitivities, curtailment table, VPPA credit/accounting, physical vs
  virtual matrix. Open for procurement process or PPA numbers.
2. `~/workspace/custom-skills/energy-procurement/references/decision-frameworks-demand-portfolio.md` — peak drivers,
  ratchet and battery worked examples, DR dimensions, staggered startup,
  regulated/deregulated map, capacity example, hedging tables, portfolio
  metrics, site prioritization, sustainability cost path. Open for demand,
  hedging, or portfolio calculations.
3. `~/workspace/custom-skills/energy-procurement/references/decision-frameworks-gas-tariff-emergency.md` — gas structures
  and basis table, tariff comparison example, rate-case thresholds and
  timeline, force-majeure table, termination example, seasonal calendar.
  Open for gas, regulated tariffs, emergencies, or planning dates.
