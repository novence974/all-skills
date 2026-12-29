# Decision Frameworks Detail — Gas, Tariffs, Emergencies, Calendar

Tables and worked examples for
`~/workspace/custom-skills/energy-procurement/references/decision-frameworks.md`. Basis, prices, and
dates are illustrations, not current market data or deadlines.

## Natural gas structures

| Structure | Description | Best for |
|---|---|---|
| Firm fixed-price | Locked $/therm or $/MMBtu | Budget certainty, large heating loads |
| Index, first-of-month | NYMEX Henry Hub settlement + basis + adder | Cost optimization, risk-tolerant |
| Index, daily | Daily Gas Daily midpoint + basis + adder | Flexible / interruptible loads |
| Baseload block + index | Fixed base, index variable | Base process heat + weather-variable HVAC |
| Swing | 50–130% of nominated quantity | Highly variable consumption |

## Gas basis to Henry Hub (approximate)

| Delivery point | Typical basis | Driver |
|---|---|---|
| Chicago (NGPL Midcontinent) | −$0.10 to +$0.15/MMBtu | Gulf-to-Midwest pipeline capacity |
| New York (Transco Zone 6 NY) | +$0.50 to +$3.00 | Winter pipeline constraint into NYC |
| New England (Algonquin) | +$1.00 to +$8.00 (winter) | Severe constraints, LNG competition |
| California (SoCal Border) | −$0.50 to +$1.50 | West Coast supply/demand |
| Appalachia (Dominion South) | −$1.50 to −$0.30 | Marcellus oversupply |
| Texas (HSC) | −$0.05 to +$0.20 | Near production |

## Regulated tariff comparison example

Model 12 months of interval data under each schedule before comparing.

| Schedule | Energy | Demand | Fixed | Total | vs current |
|---|---|---|---|---|---|
| Current GS-3 | $580,000 | $312,000 | $24,000 | $916,000 | baseline |
| TOU GS-3-TOU | $545,000 | $298,000 | $24,000 | $867,000 | −$49,000 (−5.3%) |
| RTP pilot | $510,000 | $312,000 | $36,000 | $858,000 | −$58,000 (−6.3%) |
| Interruptible | $565,000 | $250,000 | $24,000 | $839,000 | −$77,000 (−8.4%) |

## Rate-case intervention thresholds

| Annual cost increase | Action |
|---|---|
| <$50K | Monitor through settlement |
| $50K–$200K | Join existing intervenor group |
| $200K–$500K | Individual intervention, regulatory counsel |
| >$500K | Full intervention, expert witnesses, rate-design testimony |

Typical timeline: month 0 utility files; 1–2 intervenors join; 3–4
discovery; 5–7 intervenor testimony; 8–9 hearings; 10–12 PUC order;
13–15 new rates take effect, possibly retroactive to filing.

## Force majeure assessment

| Event | Energy impact | Response |
|---|---|---|
| Hurricane / severe weather | Generation and T&D damage, price spikes | Backup generation, curtail non-essential load, document for insurance |
| Grid emergency (EEA3) | Rolling blackouts, extreme prices | Maximum curtailment, DR, generators |
| Supplier force-majeure claim | Supplier seeks to suspend | Read clause narrowly: market price increase is not force majeure; physical inability to deliver may be |
| Pandemic / shutdown | Consumption collapses | Volume tolerance, negotiated suspension, early-termination evaluation |

## Early-termination example

Contract $0.062/kWh, 18 months and 50 GWh remaining; market $0.055/kWh.
Illustrative termination amount: 50,000 MWh × ($62 − $55) = $350,000.
Alternative at $0.054/kWh saves 50,000 × ($62 − $54) = $400,000; net
$50,000. Marginal: weigh renegotiation risk (can $0.054 be locked before
the market moves?), switching administration, and relationship cost. Net
benefit under $100K is generally not worth the disruption. 
## Seasonal procurement calendar (planning example only)

| Month | Activity | Illustrative deadline |
|---|---|---|
| January | Annual budget review; lock gas hedges for next winter | Jan 31, winter gas |
| February | Q1 forward-curve review; PPA pipeline | — |
| March | Start RFP preparation for Q4/Q1 expiries | — |
| April | Issue RFPs for fall starts; summer DR enrollment | Apr 15, PJM DR |
| May | Evaluate bids; summer peak preparation (generators, BAS) | May 31, summer rate elections |
| June | Summer demand management; monitor PJM 5 CP forecasts | — |
| July | Peak monitoring; Q3 tranches | Jul 15, ERCOT 4 CP |
| August | Peak monitoring; finalize fall awards | Aug 31, ISO-NE FCA |
| September | Post-summer review; capacity tags; RE100 check | Sep 30, Q4 procurement |
| October | Winter gas hedging; heating forecasts | Oct 31, winter gas locks |
| November | Next-year energy cost forecast | Nov 15, budget submission |
| December | RE100 reconciliation; REC inventory; renewals | Dec 31, REC vintage retirement |
