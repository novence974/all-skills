# Energy Procurement Edge Cases — Tariffs, Capacity and Demand Response

Detail for Cases 3, 6 and 7 in [edge-cases.md](edge-cases.md). All companies, tariffs, prices and outcomes are synthetic scenarios unless verified against an exact current record. Verify current tariff exceptions, program rules, tags, loss/scaling factors and service rules before acting.

## Case 3: Demand-charge ratchet trap after equipment installation

**Situation.** A Georgia plastics manufacturer installs a 1,200 kW production line. During commissioning, the contractor tests all equipment simultaneously at full load on an August Wednesday afternoon, coinciding with the summer HVAC peak: a 15-minute peak of 5,800 kW against a normal summer peak of 4,200 kW. The scenario PLM-4 tariff has an 80% demand ratchet — billing demand for 11 months cannot fall below 80% of the maximum demand in the prior 11 months — so the floor becomes 5,800 × 0.80 = **4,640 kW**. In winter, normal demand is 3,200 kW but billing is 4,640 kW: excess (4,640 − 3,200) × $12.50/kW × 7 months = **$126,000**. The new line's normal demand is 900 kW, so the future summer peak is about 5,100 kW, above the floor; under the stated rule each month bills max(actual peak, 4,640), not 5,800 forever.

**Trap.** The peak is genuine and the ratchet is a commission-approved tariff provision, not a negotiable term — asking the utility to waive it fails, and the meter reading cannot be disputed. The opposite mistake is absorbing the cost without checking the options below. Never set a higher peak to "reset" the ratchet; that only raises costs.

**Expert approach.**

1. **Day 1, investigate.** Pull commissioning-week interval data; find the exact interval(s) that set the peak; establish whether it was legitimate full-load testing or avoidable (HVAC at maximum during full test load).
2. **Read the tariff line by line** for temporary-service or construction-power provisions. If commissioning should have been on temporary service, the peak may not count against the permanent meter — rare, but worth checking, along with any current exceptions or appeals.
3. **Enroll in demand response.** If the plant can curtail 800–1,000 kW in summer peak events, DR credits may offset much of the ratchet cost. Enroll immediately; programs have seasonal windows.
4. **Cap future peaks.** Never exceed 5,800 kW again. Fit a demand controller on the main meter that sheds non-critical loads (compressed air, water heating, battery chargers) as demand approaches 5,500 kW.
5. **Prevent recurrence.** Policy: commissioning loads >200 kW run off-peak (overnight/weekends) with HVAC in setback and non-essential production off; the commissioning electrician coordinates with the energy manager, not only maintenance. Write this into capital-project specifications.
6. **Check cost recovery.** If the contractor ignored a commissioning plan specifying load management, assess whether the $126,000 excess is recoverable as consequential damages under the construction contract's commissioning and liability clauses.

**Indicators.** Any planned installation >200 kW triggers a commissioning demand plan; request interval data within 48 hours of commissioning, before the billing cycle closes; with a ratchet tariff, the energy manager belongs in every capital commissioning plan.

## Case 6: Behind-the-meter solar cannibalizing demand-response value

**Situation.** A New Jersey (PSE&G, PJM) cold-storage operator installs a 1.5 MW rooftop array under a 25-year on-site solar PPA at $0.065/kWh, and is enrolled in PJM Economic Demand Response committing 800 kW. The Customer Baseline Load (CBL) is the average of the highest 4 of the prior 5 business days' consumption in event hours. Sunny afternoons now cut grid consumption by about 1,100 kW, lowering the CBL by the same amount. On a cloudy event day (solar 200 kW instead of 1,100 kW), actual load is near pre-solar levels while the CBL reflects sunny days, so measured curtailment (CBL minus metered load) is zero or negative despite genuine curtailment. The facility fails performance testing, loses the 800 kW capacity credit (800 × $60/kW-year = **$48,000/year**) and faces a scenario $25,000 non-performance penalty.

**Trap.** Solar and DR each made sense alone; the CBL method assumes predictable, weather-independent load and does not account for variable behind-the-meter generation. Cutting the DR commitment to the new lower CBL sacrifices capacity revenue that better metering or methodology could preserve.

**Expert approach.**

1. **Get the exact CBL methodology** from PJM or the curtailment service provider (CSP). Check whether current rules allow a gross-load CBL (metered load + estimated solar generation) instead of net load; if so, apply for the adjustment.
2. **Meter the solar separately** with a revenue-grade meter ($2,000–5,000 installed) so generation data can support a CBL adjustment — trivial against lost DR revenue.
3. **Restructure with the CSP:** firm service level (FSL) baseline (maximum load minus a pre-agreed service level) instead of rolling CBL; enroll solar-plus-storage dispatch as a separate DR resource rather than netting it against load; or, interim, reduce commitment to a cloudy-day-achievable level (e.g. 400 kW).
4. **Add a battery** (200 kW / 400 kWh minimum) charging from solar and discharging in DR events, demonstrating real reduction on cloudy days; it may also earn PJM frequency-regulation revenue outside events, subject to current rules.
5. **Re-evaluate the value stack with interactions** — solar savings, DR revenue, capacity-tag reduction, time-of-use arbitrage — and size the DR commitment to what is achievable regardless of solar output, not the individual maximum.

**Indicators.** Before installing behind-the-meter generation at a DR-enrolled site, model CBL impact across weather scenarios; CBL-10 methods (average of 10 prior similar days) are more vulnerable than metered-generation adjustment; PJM DR rules change annually — check behind-the-meter provisions each year.

## Case 7: Capacity-market obligation surprise from coincident peak

**Situation.** A PJM ComEd-zone data-center operator runs three facilities, 30 MW combined peak, and had managed prior-year Peak Load Contribution (PLC) tags down to 24 MW by reducing load in the 5 coincident peak (5CP) hours. In a heat wave, backup diesels are offline for maintenance on the two hottest days, facilities run at full grid load through 3 of the 5CP hours, and an emergency colocation request adds 2 MW of temporary load. New PLC: 31 MW. At a $98/MW-day Base Residual Auction price, annual capacity cost rises from 24 × $98 × 365 = **$858,480** to 31 × $98 × 365 = **$1,108,870** — **+$250,390** for the whole delivery year. Each sustained 1 kW reduction in the derived PLC saves $98 × 365 ÷ 1,000 = **$35.77/kW-year** ($35,770/MW-year) before adjustments, loss/scaling factors and service rules; the 2 MW temporary load alone represents about $71,540/year. PLC is set by metered data in the 5CP hours, with no adjustment for maintenance or temporary load in this scenario — verify current service rules.

**Trap.** Treating PLC management as optional, and scheduling generator maintenance in June–September. The converse also matters: required safety maintenance must not be cancelled solely to chase peak alerts — validate emissions/non-emergency permits and essential-load obligations, and remember forecast alerts do not guarantee which hours become the peaks.

**Expert approach.**

1. **Maintenance discipline.** Avoid backup-generator maintenance June–September where safely possible; if unavoidable, one unit at a time on days forecast below the 5CP trigger zone (scenario: <90°F for ComEd), keeping at least 80% of generator capacity available on summer weekday afternoons.
2. **Temporary-load policy.** No temporary/emergency load additions June–September without energy-procurement approval, unless priced for capacity pass-through — $71,540/year for 2 MW dwarfs most colocation revenue.
3. **Peak prediction.** Subscribe to a 5CP prediction service (retail providers/consultants; scenario 80–90% accuracy 24–48 hours ahead). On a predicted hour, run available generators, curtail discretionary load, and treat it as a "gold hour".
4. **Recover next year** (this year's PLC is set): firm June 1–September 30 maintenance blackout subject to safety, automated controls shedding 3–5 MW within 15 minutes of a 5CP alert, and load-shedding clauses in all new colocation agreements.
5. **Recover the cost.** Check whether the temporary client's contract covers the capacity increase; if not, renegotiate to include pass-through, and quote the capacity impact explicitly on future summer requests.

**Indicators.** Forecasts >92°F for ComEd on 3+ consecutive weekdays signal likely 5CP hours; PJM hot-weather alerts or emergency procedures are near-certain indicators; generator availability below 80% in June–September is a capacity-management risk.
