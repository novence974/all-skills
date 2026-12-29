# Decision Frameworks — Promotional Detail

Detail for [decision-frameworks.md](decision-frameworks.md) §3. Open when modelling post-promotion dip, cannibalization, forward-buy, or the promotional calendar. Lift estimation and clean-baseline rules stay in the main document.

## Post-Promotion Dip

```
Post-Promo Demand_t = max(0, Baseline_t − IncrementalPromoUnits × ForwardBuyFraction × AllocationWeight_t)
# weights across post-promo periods sum to 1; units and time aggregation must match
```

Default dip factors by product type:

| Product Type | Dip Factor (% of incremental lift) | Dip Duration | Decay Pattern |
|---|---|---|---|
| **Shelf-stable pantry** | 40–60% | 2–4 weeks | 60/30/10 (Week 1/2/3) |
| **Perishable / refrigerated** | 10–20% | 0–1 week | Immediate recovery |
| **Household consumables** | 30–50% | 2–3 weeks | 50/35/15 |
| **Personal care** | 25–40% | 2–3 weeks | 50/30/20 |
| **Seasonal** | 15–30% | 1–2 weeks | 70/30 |
| **Discretionary / general merch** | 10–25% | 1–2 weeks | 70/30 |

## Cannibalization Estimation

When SKU A is promoted, substitutable SKU B loses sales. The cannibalization rate is:

```
Cannibalization Rate = ΔB_down / ΔA_up
```

Where ΔA_up is the incremental lift on A and ΔB_down is the volume loss on B during
the same period.

**Default estimates when no cross-elasticity data exists:**

| Substitutability | Cannibalization Rate | Example |
|---|---|---|
| Direct substitute (same brand, different size) | 25–40% | 12-oz promoted, 16-oz loses |
| Close substitute (different brand, same segment) | 15–25% | National brand promoted, private label loses |
| Moderate substitute (same category, different segment) | 5–15% | Premium promoted, value tier affected |
| Weak substitute (adjacent category) | 0–5% | Chips promoted, crackers slightly affected |

**Important:** Cannibalization is bidirectional across the category. When building the
category-level promotional plan, sum the cannibalization effects across all substitutes
to compute the true category-level lift (which may be lower, equal or higher depending on substitution, halo and differing denominators).

## Forward-Buy and Pantry Loading

Deep promotions cause customers to purchase ahead of their consumption schedule.
Forward-buy volume is demand pulled from future periods, not incremental category demand.

**Forward-buy estimation:**

```
Forward-Buy Volume = Incremental Lift × Forward-Buy Factor
```

| Promotional Depth | Product Shelf Life | Forward-Buy Factor |
|---|---|---|
| 10–20% off | < 2 weeks (perishable) | 0.05–0.10 |
| 10–20% off | 2–12 weeks | 0.10–0.20 |
| 10–20% off | > 12 weeks (shelf-stable) | 0.20–0.35 |
| 20–35% off | < 2 weeks | 0.05–0.15 |
| 20–35% off | 2–12 weeks | 0.20–0.35 |
| 20–35% off | > 12 weeks | 0.35–0.50 |
| 35–50% off | < 2 weeks | 0.10–0.20 |
| 35–50% off | 2–12 weeks | 0.30–0.45 |
| 35–50% off | > 12 weeks | 0.50–0.70 |
| BOGO / > 50% | Any | 0.50–0.80 |

The forward-buy factor tells you what fraction of the incremental lift came from
pantry loading rather than true consumption increase. This directly feeds the
post-promo dip calculation — the dip is approximately equal to the forward-buy volume
spread over its consumption period.

## Promotional Calendar Planning

When planning the annual promotional calendar, apply these rules:

1. **Minimum inter-promotion gap:** 4 weeks between promotions on the same SKU. Shorter
   gaps train customers to only buy on deal, eroding brand equity and baseline velocity.
2. **Maximum promotional frequency:** 13 weeks per year (25%) for any single SKU.
   Beyond this, the "promotional price" becomes the reference price in consumers' minds.
3. **Seasonal alignment:** Promote seasonal items during the build phase (first 40% of
   the season), not during peak or decline. Promoting at peak wastes money on demand
   that would have occurred anyway. Promoting during decline is a markdown, not a promotion.
4. **Cross-category coordination:** Avoid promoting close substitutes simultaneously.
   Stagger promotions across substitutes by at least 2 weeks to avoid self-cannibalization.
5. **Vendor funding alignment:** Match promotional timing to vendor trade fund availability.
   Many CPG manufacturers operate on calendar quarters — funds not committed by quarter-end
   expire. Plan key promos in weeks 8–12 of each quarter when vendors are motivated to
   spend remaining funds.
