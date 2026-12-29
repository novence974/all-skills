# Energy Procurement Edge Cases — Price Emergencies

Detail for Cases 1, 5 and 13 in [edge-cases.md](edge-cases.md). All companies, tariffs, prices and outcomes are synthetic scenarios unless verified against an exact current record. Recompute every total from actual interval load, contract and tariff terms before acting.

## Case 1: ERCOT price spike during extreme winter weather (Uri-type)

**Situation.** A food manufacturer has a 6 MW Houston plant and 3 MW Dallas distribution center, both on ERCOT real-time node index + $0.004/kWh supplier adder. A February polar vortex drops Houston to 5°F (normal low 42°F); ERCOT declares EEA3 and rolling blackouts, and real-time prices reach the scenario system-wide offer cap of $5,000/MWh (the cap was $9,000/MWh during Uri in 2021). The event lasts 5 days. Houston's backup gas generators cannot run because wellhead freeze-offs curtail gas; Dallas has no backup. Normal cost is $85,000/week — about $4.4M/year at that rate, against annual energy spend of roughly $5M. Sustaining a full 9 MW for 120 hours at $5,000/MWh would cost 9 × 120 × $5,000 = **$5.4M**, but peaks alone do not establish sustained load or the settled bill — use interval data. Shutdown risks $3–5M of spoilage and $8M of cold-chain inventory.

**Trap.** The index contract is working as designed: no breach, no force-majeure claim against a supplier delivering at index, and no price cap unless negotiated. Keeping full load and accepting a modelled bill without verifying interval settlement, then disputing the contract afterwards, are the common mistakes; index pricing in spikes is generally enforced as written.

**Expert approach.**

1. **Hours 0–4, curtail safely.** Cut discretionary load 30–40% without stopping production lines, using only engineering-approved HVAC/lighting reductions. Preserve freeze protection, ventilation, occupied-workplace lighting and product/worker safety; shut non-essential compressed air (keep production-critical compressors) and electric water heaters. A 35% cut saves $1.89M only under the same constant-9 MW, $5,000/MWh hypothetical.
2. **Hours 4–12, reschedule only on evidence.** Shift production to 10 PM–6 AM only if actual/forecast interval prices and safe production constraints support it; emergency night prices can also be high. Run Houston at minimum daytime load — keep product in process alive, start no new batches.
3. **Hour 0, demand response.** Curtail under any eligible contracted DR program. Note 4CP is a coincident-peak transmission allocation method, not automatically an event-payment program. A 1 MW ERS enrollment paying $2,000–5,000 per event hour is a scenario estimate; verify program terms.
4. **Hours 2–6, generation.** Ask the gas supplier and pipeline operator about availability. If pipeline gas is curtailed, price diesel rentals immediately — scenario rental $50–100/kW/day, and even $150/kW/day is far below $5,000/MWh grid power; rental firms are overwhelmed within 24 hours. Any generator use needs safe connection, permits and authorized operation.
5. **Hour 0, supplier.** Ask the retail provider (REP) about exposure and settlement timing; some offer post-event payment plans. If the REP fails — several did after Uri — the account reverts to Provider of Last Resort (POLR) rates, which in an emergency may be higher. Prepare that contingency.
6. **Week 2+, restructure.** Never enter ERCOT winter fully unhedged: add an index price cap ($100–200/MWh ceiling, scenario premium $2–5/MWh), switch to block-and-index with blocks covering 80% of winter load, buy OTC calls above a strike, and/or hold a cash reserve of two weeks' energy cost at $500/MWh.

**Indicators.** Forecasts >20°F below seasonal norms for >3 days warrant pre-event hedging; Houston Ship Channel gas above $10/MMBtu signals generator-fuel risk; Conservation Voltage Reduction or EEA1 are early warnings — act before EEA3; forced outages above 20 GW make prices above $1,000/MWh likely (scenario heuristic).

**Document.** ISO real-time price records; interval load showing curtailment; generator rental/fuel invoices; REP/utility communication log; total exposure for executives/board; restructuring analysis.

**Timeline.** Hours 0–6 curtail; 6–24 shift production and secure generation; days 2–5 hold curtailed operations; week 2 preliminary settlement; weeks 3–4 restructuring talks; months 2–3 new winter-protected structure.

## Case 5: Negative LMP pricing in a solar PPA

**Situation.** A consumer-products company holds a 20-year physical PPA with a 50 MW Central California (CAISO) solar farm at $28/MWh, buying all output. In spring (March–May), midday oversupply drives day-ahead node LMPs negative, averaging −$8/MWh from 10 AM–2 PM on April weekdays. The premium over market is $28 − (−$8) = $36/MWh; April alone, 120 hours × 35 MW average output × $36 = **$151,200** above market, and $400,000–600,000/year in the scenario. The original model assumed always-positive LMPs. At signing, negative pricing occurred <50 hours/year; the scenario now has 500–800 hours/year and worsening with solar buildout. The developer keeps generating while PPA revenue (plus any production tax credit it is actually eligible for — a $0.026/kWh PTC is not automatic) exceeds its near-zero marginal cost, and has no duty to curtail unless the contract says so.

**Trap.** Demanding curtailment the contract does not require, or modelling negative pricing as reverting to historical norms when the structural drivers are strengthening.

**Expert approach.**

1. **Review the contract** for economic-curtailment, negative-pricing or price-floor clauses. Modern (post-2020) PPAs often curtail the developer when prices are negative for >2 consecutive hours, with no purchase obligation for curtailed hours; older PPAs may lack this.
2. **Negotiate negative-price curtailment**, e.g. when the 15-minute LMP is negative, under a separately priced economic agreement. The developer loses PPA revenue and possibly credit value, but avoids generating into a negative market; CAISO can mandate reliability curtailment anyway. No REC exists for energy not generated; replacement attributes require actual eligible generation elsewhere.
3. **Price the REC shortfall.** If RE100 needs 175,000 RECs/year and curtailment leaves 160,000, buying 15,000 replacement RECs at $8–15/MWh costs $120,000–225,000 — compare with $400,000–600,000 negative-price exposure. The math likely favors curtailment.
4. **Pair storage.** A 10 MW / 40 MWh battery at the farm or a nearby facility can shift 4 hours of midday output to the evening peak, capturing a scenario $50–80/MWh spread and turning exposure into time-of-use arbitrage.
5. **Revise settlement carefully.** A $0/MWh market-price floor works differently by structure: in a VPPA a floored reference price can limit cash settlement by agreement; in a physical PPA paying $28 against a −$8 market, the $36/MWh opportunity cost remains unless the physical cash flows themselves change. Separate physical PPA, VPPA, retail supply and REC cash flows before agreeing.

**Indicators.** CAISO negative pricing >300 hours/year and rising year-on-year signals structural oversupply; a solar interconnection queue >5 GW in the zone means it worsens; extended day-ahead market / WEIM expansion may partly mitigate; battery additions may reduce frequency by 2027–2030 (forecast — verify).

## Case 13: Natural gas disruption in winter heating season

**Situation.** A New Jersey pharmaceutical plant (150,000 sq ft) uses 6,000 MMBtu/month of winter gas for process heat and heating, on firm LDC transportation at $8.50/MMBtu delivered. In a 15-day cold snap below 15°F, the LDC issues an Operational Flow Order (OFO) restricting deliveries to critical-use customers; the plant is not classified critical (hospitals and residential heating take priority), so its allocation falls to 60%. The 2,400 MMBtu/month shortfall must be sourced elsewhere or operations curtailed. Transco Zone 6 spot gas is $28/MMBtu; switching process heat to electric resistance adds 1.8 MW when electricity is $180/MWh. Product in process must be temperature-controlled within 72 hours or destroyed — $4.2M of active ingredient at risk. That value is **not** automatically a linear $58,333/hour loss rate; use the actual damage model.

**Trap.** Assuming "firm" means guaranteed delivery. Firm transportation is firm relative to interruptible service, but an OFO can curtail even firm customers under the tariff (verify the actual tariff). Relying on gas with no dual-fuel backup for critical process heat is the second mistake. Critically, **buying commodity from another marketer does not necessarily create permitted delivery capacity** — an OFO may limit nominations, transport or delivery, so confirm LDC permission/capacity before treating spot gas as a rescue.

**Expert approach.**

1. **Hours 0–2, triage on equivalent cost.** Spot gas $28/MMBtu if delivery is permitted. Electric resistance: $180/MWh ÷ 3.412 MMBtu/MWh = **$52.75/MMBtu** at 100% resistance efficiency, plus demand-charge spikes. Protect process heat first; use electric heat only for space heating, which can take a temperature setback.
2. **Hours 0–4, procure permitted supply.** Through the gas marketer/broker, secure a 15-day deal covering the cold snap, fixed daily quantity with a price cap rather than floating daily pricing — spot prices can swing $10–15/MMBtu within a day in extreme events.
3. **Hour 0, demand protection.** If any load switches to electric heat, fit temporary demand-limiting controls: 1.8 MW at $15/kW is $27,000/month plus possible ratchet impact. Offset with curtailed lighting/non-essential compressed air.
4. **Week 2+, dual fuel.** Evaluate dual-fuel burners (gas / #2 oil) for critical process heat: scenario $150,000–300,000 for a 6,000 MMBtu/month system, $25,000–40,000/year carrying cost (tank, fuel turnover). Requires engineered capacity, permits, safe connections and product validation.
5. **Months 2–3, critical-use status.** Petition the LDC to reclassify the plant as critical use — product-destruction risk, FDA compliance and public-health importance are the arguments. This needs a tariff filing with the state commission; engage regulatory counsel.
6. **Next renewal, stronger transport.** Negotiate "firm-firm" or no-notice transportation (scenario +10–20% cost) for the highest curtailment priority — it does **not** guarantee delivery or eliminate OFO/physical/emergency exposure — or a supplemental-supply agreement with a marketer that activates automatically on an OFO at a pre-negotiated spread.

**Indicators.** >10 consecutive days below 20°F in the Northeast signals OFO risk; act on LDC system alerts/constraint days, don't wait for the OFO; Henry Hub above $5/MMBtu in winter signals tight national supply and harder regional spikes; gas and electricity spot prices rise together, so electric heating is not a cheap alternative in a gas emergency.

**Document.** OFO notice and curtailment percentage; spot confirmations/pricing and delivery permission; product-at-risk decision record; electric load/demand analysis; dual-fuel feasibility; reclassification petition; renewal strategy.

**Timeline.** Hours 0–4 triage, permitted supply, demand limits; days 1–15 manage blended supply; week 3 post-event financials; months 2–3 dual-fuel study and petition; months 4–6 install if approved and negotiate enhanced contract; next renewal execute stronger transport.
