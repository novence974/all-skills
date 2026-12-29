# Energy Procurement Edge Cases — Basis, Congestion and Curtailment

Detail for Cases 2, 8 and 10 in [edge-cases.md](edge-cases.md). All companies, tariffs, prices and outcomes are synthetic scenarios unless verified against an exact current record. Keep physical PPA, VPPA, retail supply and REC cash flows separate, and never count basis twice.

## Case 2: Virtual PPA basis risk in a congested zone

**Situation.** A Northern Virginia (PJM Dominion zone) technology company signed a 15-year VPPA with a 100 MW wind farm in western PJM (AEP zone). Strike $32/MWh, signed when the PJM Western Hub forward curve was $44/MWh, with 350,000 MWh and RECs expected annually for RE100. After 18 months the wind farm's generation-weighted node price averages $28/MWh (overnight/shoulder generation), generation-weighted basis (load-zone minus node) is $14/MWh — so the implied load-zone price is $42/MWh — widened from the $6/MWh three-year historical average used in the original projection, because of new AEP-zone generation behind a persistent Dominion transmission constraint. Settlement is $28 − $32 = −$4/MWh, so the company **pays $1.4M/year** (350,000 × $4). Had settlement been at the $44 hub, it would have received $4.2M/year before shape/basis changes. The $14 basis describes load-minus-node; it must not be added again as a separate VPPA payment. RECs at a scenario $5/REC are worth $1.75M/year, separately. Exit cost is the contracted closeout/mark-to-market valuation, not an annual-cost-times-years estimate.

**Trap.** The contract performs as written — settlement is at the generator node, not the load zone, and basis risk was disclosed. Terminating immediately crystallises the loss; ignoring it and hoping structural congestion self-corrects is equally wrong.

**Expert approach.**

1. **Quantify basis.** Get hourly settlement data; calculate generation-weighted basis by month; establish whether it is seasonal (summer AC-driven Dominion congestion) or year-round.
2. **Model forward basis** with a consultant or supplier analytics: PJM RTEP upgrades relieving the constraint, new AEP generation (more wind/solar behind the constraint worsens basis), Dominion load growth.
3. **Hedge with FTRs.** Buy Financial Transmission Rights from AEP to Dominion in the PJM auction. An FTR paying $10/MWh on 350,000 MWh is $3.5M/year **gross**, before auction cost (scenario budget $5–8/MWh on popular paths). FTRs are neither free income nor full basis insurance.
4. **Renegotiate the settlement point** to Western Hub or a liquid hub nearer load. The developer may accept if hub and node prices are close; this reduces, not eliminates, basis risk.
5. **Restructure:** buy down volume (100 → 60 MW) keeping some RECs; add basis sharing (developer absorbs basis beyond $8/MWh); or convert to a fixed-price REC purchase with no energy settlement.
6. **Portfolio offset.** Loads in the AEP zone benefit from low node prices; check whether current or planned AEP facilities can use the VPPA economics.

**Indicators.** Basis beyond 150% of historical average for 2+ consecutive quarters signals structural change; RTEP relief typically takes 5–7 years; an interconnection queue >3 GW in the generator's zone is bearish for basis; rising FTR clearing prices on the path confirm market recognition.

**Document.** Monthly settlements; hourly generation-weighted basis; FTR auction results/costs; developer restructuring correspondence; board exposure report; forward PPA valuation under multiple basis scenarios.

## Case 8: Renewable curtailment exceeding developer projections

**Situation.** A manufacturer signed a 15-year physical PPA with a 75 MW West Texas (ERCOT) wind farm at $22/MWh, projected 270,000 MWh/year (41% capacity factor); its RE100 target needs at least 250,000 bundled RECs/year from the project. Year 1 delivered 235,000 MWh, 13% below P50, mainly curtailment: 680 hours (7.8% of the year) versus 250 hours (2.9%) projected, because CREZ lines from West Texas to Houston/Dallas are now at capacity. The developer used 2020–2022 data; since then a scenario 8 GW of wind/solar interconnected in the constrained region, with 15 GW more queued. The company is 15,000 RECs short and earns the market-minus-strike spread on fewer MWh. In this contract the offtaker bears curtailment risk — pays only for delivered energy, no compensation for curtailed energy — which is a contract term to check, not a universal rule. **Curtailment hours are not curtailed MWh**: use actual available output and the contract's deemed-energy rules.

**Trap.** Assuming the developer can fix a grid-level transmission constraint, or re-projecting from the original P50 without actual curtailment experience.

**Expert approach.**

1. **Rebase projections** on 12 months of actuals: real wind resource, real curtailment rate, trend-adjusted for the ERCOT queue. Scenario forward range 225,000–240,000 MWh/year, curtailment worsening 1–2%/year until new transmission arrives.
2. **Renegotiate curtailment allocation** as shared risk, e.g. developer bears the first 4%, offtaker the next 2%, developer above 6% — define the percentage base (energy, hours or deemed energy) explicitly. Preserving the offtake relationship may motivate the developer.
3. **Budget replacement RECs.** ERCOT wind RECs at a scenario $2–4/MWh make a 15,000-REC shortfall $30,000–60,000/year, growing with curtailment; consider a multi-year purchase to lock pricing. Replacement RECs require actual eligible generation.
4. **Monitor transmission.** Track ERCOT's Long-Term System Assessment and regional plans; new 345 kV West-to-North-Central Texas lines typically take 5–7 years from approval to energization. Model both the published timeline and a 2–3 year delay.
5. **Diversify the next procurement** away from West Texas — Texas Gulf Coast solar (lower curtailment) or outside ERCOT (PJM, minimal curtailment). Two to three projects across regions cut concentration risk.

**Indicators.** Curtailment orders >5% of annual hours in a generator region signal structural congestion; a queue exceeding 2× existing generation in a constrained zone is bearish; year-1 curtailment above P90 means projections used outdated grid conditions.

## Case 10: Transmission congestion invalidating a hub-based strategy

**Situation.** A 15 MW chemical plant in southern New Jersey (JCPL zone, PJM) buys at Western Hub + $0.003/kWh through a retail provider. Hub price $38/MWh was a fair proxy when JCPL basis was $2–4/MWh, and the budget assumes $41/MWh all-in. An 80 MW data-center campus interconnects 8 miles away while a 500 MW gas plant in the zone retires; JCPL peak day-ahead LMP jumps $40 → $58/MWh while the hub stays $38, and load-weighted basis widens $3 → $18/MWh. The contract settles at hub + $3/MWh adder, but congestion passes through the utility bill at the $18/MWh basis, so effective cost is $59/MWh — $18 over budget. On 131 GWh that is **$2.36M/year**; note 131 GWh ≈ 15 MW × 8,760 hours, so verify actual load-weighted volume before using the total.

**Trap.** The supplier is performing; congestion is a separate charge. Structural congestion from load growth plus retirements persists until the grid is reconfigured (3–7 years). Assuming reversion to historical basis, or trying to renegotiate the supplier for a cost it does not control, wastes the response window.

**Expert approach.**

1. **Move the settlement point** from Western Hub to the JCPL load zone. The supplier quotes higher, reflecting the zone premium, but the price is known and locked instead of a low hub price plus unpredictable pass-through.
2. **Buy FTRs** Western Hub → JCPL in PJM's monthly/annual auction; the FTR pays the congestion component, offsetting the utility congestion charge on the hedged volume — gross of auction cost, not free or complete insurance.
3. **Evaluate on-site generation.** A 5 MW gas CHP generating at $40/MWh (fuel + O&M) saves $18/MWh only in hours when the zonal price it displaces is $58/MWh; a peak price alone does not establish that spread over 8,000 hours. If an $18/MWh spread did hold for 8,000 hours/year, savings would be $720,000/year against $7–10M capital — roughly **9.7–13.9 years gross simple payback** before other costs and benefits, so not automatically strong. Model the hourly spread first.
4. **Monitor RTEP** for JCPL-constraint projects; relief in 4–7 years would erode a congestion-justified CHP case, so factor the timeline into long-lived investments.
5. **Reforecast the budget now** at $55–60/MWh delivered until restructured, and explain the structural change and remediation timeline to finance.

**Indicators.** Zonal basis >$10/MWh for >30% of peak hours indicates structural congestion; in-zone retirements without replacement worsen it; large load interconnection applications raise future risk; RTEP approvals give a relief timeline, typically 4–7 years out.

**Document.** 12+ months hourly hub and zone LMPs; basis workbook (load-weighted for supply, generation-weighted for a PPA); FTR bid strategy/results; CHP feasibility; budget reforecast with basis scenarios; supplier correspondence on settlement point.

**Timeline.** Week 1 quantify and reforecast; weeks 2–3 FTR evaluation and supplier talks; month 2 execute restructuring; months 3–6 monitor persistence and evaluate CHP; months 6–12 reassess portfolio strategy for congested-zone facilities.
