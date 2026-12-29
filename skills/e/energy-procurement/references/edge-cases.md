# Energy Procurement — Edge Cases Reference

> Tier 3 reference. Load on demand when a situation does not resolve through standard decision frameworks: conflicting market incentives, counterintuitive tariffs, or a PPA that turns problematic after signing. Find the closest case below, then open its detail file for the full scenario, steps, indicators and documentation.

All companies, tariffs, legislative proposals, program values and outcomes are synthetic scenarios unless independently sourced to an exact current record. Treat every number as an input to recompute, not a fact to quote.

## Safeguards that apply to every case

- Recompute every downstream total after changing any input. Check kW/MW conversions, actual delivery-year tags, loss/scaling factors and service rules. Peaks alone do not establish sustained load or a settled bill; curtailment hours are not curtailed MWh — use interval load, actual available output and deemed-energy rules.
- Separate physical PPA, VPPA, retail supply and REC cash flows. Never count basis twice. FTR credits are gross of auction cost, not free income or full basis insurance. No REC can be issued for energy not generated; replacement attributes require actual eligible generation.
- Negative-price, tax-credit and incentive claims need project- and taxpayer-specific eligibility, not fixed values or assumed curtailment duties.
- A contract performing as written is the recurring trap: index pricing in a spike, node settlement in a VPPA, hub settlement plus congestion pass-through, fixed energy with pass-through delivery. Check what the contract actually fixes before disputing or renegotiating.
- Safety and physical limits outrank savings. Do not cancel required generator safety maintenance solely to chase peak alerts; validate emissions/non-emergency permits and essential-load obligations. Forecast peak alerts do not guarantee peak identity. Generators, dual-fuel, electric conversion and process changes need engineered capacity, permits, safe connections, product validation and authorized operations.
- Firm gas transport is not an absolute delivery guarantee, and buying spot commodity does not create permitted delivery capacity under an Operational Flow Order — confirm LDC permission first. Product-at-risk value is not a linear per-hour loss unless the damage model says so.
- Proposed legislation is not enacted law. Verify current law, tariff exceptions/appeals, tax credits and program rules; historical precedents and settlement/percentage heuristics must be sourced before use. These scenarios execute no filing, trade, default notice, enrollment, equipment change or supplier contact.

## The cases

### 1. ERCOT price spike in extreme winter weather
Index-priced Texas food plants (6 MW + 3 MW) face a 5-day EEA3 event at a scenario $5,000/MWh cap; sustaining 9 MW for 120 hours would cost $5.4M against $85,000 normal weekly cost, while shutdown risks $3–5M spoilage. Curtail discretionary load safely in hours 0–4, reschedule only on interval-price evidence, use contracted DR, secure generation early, plan for REP failure/POLR, then restructure so winter is never fully unhedged (cap, block-and-index, calls, reserve).

### 2. Virtual PPA basis risk in a congested zone
A Dominion-zone buyer settles a 100 MW AEP wind VPPA at the generator node: node $28/MWh vs $32 strike means paying $1.4M/year on 350,000 MWh, with basis widened to $14/MWh (implied load price $42) for structural reasons. Quantify generation-weighted basis, model it forward, hedge with FTRs (gross of cost), renegotiate the settlement hub, restructure volume/basis-sharing, or offset with load in the generator's zone. Exit cost follows the contracted closeout valuation.

### 3. Demand-charge ratchet trap after commissioning
Simultaneous full-load commissioning sets a 5,800 kW peak; an 80% ratchet floors billing at 4,640 kW for 11 months, costing $126,000 of winter excess demand charges in the scenario. Check temporary-service provisions, enroll in DR, cap peaks with a demand controller, assess contractor liability, and require off-peak, energy-manager-coordinated commissioning for loads over 200 kW thereafter. Never set a higher peak to reset a ratchet.

### 4. Utility rate case filed mid-contract
A fixed $0.052/kWh energy contract does not fix delivery: a proposed distribution increase of $0.014/kWh on 180 GWh is $2.52M/year pass-through. Analyse the docket and rate-class cost of service, evaluate intervention or an industrial coalition, advocate cost-causation rate design, budget explicit scenarios for the CFO, and re-run demand-side project economics at the proposed rates.

### 5. Negative LMP pricing in a solar PPA
A buy-all $28/MWh CAISO solar PPA pays a $36/MWh premium when midday LMPs average −$8/MWh — $151,200 in the scenario April, $400,000–600,000/year. Check for negative-price curtailment clauses, negotiate curtailment with separately priced economics (no RECs for ungenerated energy), price replacement RECs against the exposure, pair storage, and distinguish a VPPA price floor from physical-PPA opportunity cost.

### 6. Behind-the-meter solar cannibalizing demand-response value
Rooftop solar lowers the DR customer baseline on sunny days, so a cloudy-day event shows zero measured curtailment despite real load reduction — losing a $48,000/year capacity credit plus penalty in the scenario. Seek gross-load baseline adjustment, meter solar separately, restructure via firm service level or a separate solar-plus-storage resource, add a battery, and size DR commitments to cloudy-day capability.

### 7. Capacity obligation surprise from coincident peak
Generator maintenance plus 2 MW of temporary load during PJM 5CP hours lifts PLC from 24 MW to 31 MW; at $98/MW-day that is +$250,390 for the delivery year ($35.77 per sustained kW of PLC). Keep summer generator availability high without compromising safety maintenance, gate temporary summer load on capacity pass-through, subscribe to peak prediction, automate shedding, and write load-shedding into colocation contracts.

### 8. Renewable curtailment above developer projections
A West Texas wind PPA delivers 235,000 MWh against 270,000 projected as CREZ congestion curtails 680 hours vs 250 projected, leaving a 15,000-REC shortfall. Rebase projections on actuals and queue data, renegotiate curtailment-risk sharing with a defined percentage base, budget replacement RECs ($30,000–60,000/year in the scenario), track transmission timelines, and diversify future procurement across regions.

### 9. Deregulated-market re-regulation risk
A proposed Ohio bill would void competitive contracts and return 95 GWh/year of retail load to standard service $0.013/kWh higher — about $1.24M/year — but a proposal is not law, and incremental surcharges are the likelier erosion. Assess passage probability from the live docket, advocate through a C&I coalition, review regulatory-change clauses, lock longer tenors in still-competitive states, and budget probability-weighted scenarios.

### 10. Transmission congestion invalidating a hub strategy
New data-center load plus a plant retirement widens JCPL basis from $3 to $18/MWh; hub-priced supply plus congestion pass-through costs $59/MWh against a $41 budget ($2.36M/year on an assumed 131 GWh — verify load-weighted volume). Move settlement to the load zone, buy FTRs, evaluate CHP on the hourly spread, not the peak price (9.7–13.9 years gross simple payback only if an $18/MWh spread held 8,000 hours/year), track RTEP relief, and reforecast the budget immediately.

### 11. Retail provider credit deterioration mid-contract
A below-market $0.058/kWh hospital contract is with a provider downgraded to BB+; failure means default service at $0.071/kWh (+$1.56M/year), but terminating voluntarily surrenders the favorable rate. Monitor credit, demand adequate assurance (a $540,000 letter of credit for six months of below-market value in the scenario), qualify backup suppliers, consider a call-option hedge, and prepare a billing-continuity plan.

### 12. Multi-state portfolio, mixed regulated/deregulated markets
Thirty-five sites, 680 GWh, no central procurement: suboptimal tariffs, default-service sites, no demand management, RE100 at 12%. Sequence it — data/baseline first (months 1–3), quick wins (months 2–6, scenario $2.5–4M/year), strategic portfolio procurement and phased renewables (months 4–12), then optimization — with governance and reporting from day 1. A VPPA can serve a regulated-market buyer financially; it does not physically supply the site.

### 13. Natural gas disruption during winter heating season
An LDC Operational Flow Order cuts a pharmaceutical plant to 60% of normal gas; spot gas is $28/MMBtu if delivery is permitted, electric resistance equates to $52.75/MMBtu, and $4.2M of product is at risk. Confirm delivery capacity before relying on spot purchases, protect process heat, limit electric demand charges, then pursue dual-fuel capability, critical-use reclassification and stronger transport at renewal — none of which guarantees delivery.

## Detail Files

- `~/workspace/custom-skills/energy-procurement/references/edge-cases-price-emergencies.md` — Cases 1, 5, 13 in full: ERCOT winter spike, negative-LMP solar PPA, gas OFO. Open with `muse.read` for extreme-price or supply-emergency situations.
- `~/workspace/custom-skills/energy-procurement/references/edge-cases-basis-ppa.md` — Cases 2, 8, 10 in full: VPPA basis risk, renewable curtailment, hub-vs-zone congestion. Open with `muse.read` when settlement point, basis, FTRs or curtailment drive the economics.
- `~/workspace/custom-skills/energy-procurement/references/edge-cases-tariff-capacity-dr.md` — Cases 3, 6, 7 in full: demand ratchet, solar/DR baseline interaction, coincident-peak capacity tags. Open with `muse.read` for tariff, baseline or PLC problems.
- `~/workspace/custom-skills/energy-procurement/references/edge-cases-regulatory-portfolio.md` — Cases 4, 9, 11, 12 in full: rate cases, re-regulation risk, provider credit deterioration, multi-state portfolio build-out. Open with `muse.read` for regulatory, counterparty or portfolio-strategy work.
