# Decision Frameworks — Vendor and Seasonal Detail

Detail for [decision-frameworks.md](decision-frameworks.md) §§5–6. Open for lead-time reduction, MOQ negotiation, vendor negotiation, markdown timing/depth, or season-end liquidation. Vendor tiers/scorecard and seasonal buy/reorder triggers stay in the main document.

## Vendor Lead Time Management

Lead time management is the demand planner's most underleveraged tool for reducing
inventory investment. A 1-day reduction in lead time across all vendors can reduce
aggregate safety stock by 5–8%.

**Lead time decomposition:**

| Component | Typical Range | Planner Influence |
|---|---|---|
| Order processing at vendor | 1–3 days | Low — vendor's internal process |
| Production/picking | 2–10 days | Medium — negotiate priority tiers |
| Vendor ship preparation | 1–2 days | Low |
| Transit time | 1–14 days | Medium — carrier selection, mode choice |
| Receiving and put-away | 1–3 days | High — internal process improvement |
| Quality hold (if applicable) | 0–5 days | High — streamline QC process |

**Actions to reduce lead time:**

1. For strategic vendors: negotiate VMI (vendor-managed inventory) where the vendor
   monitors your inventory and ships proactively. Eliminates order processing delay.
2. For all vendors: provide rolling 8-week forecasts to allow pre-positioning. Reduces
   production/picking time on non-stock items.
3. Internally: invest in receiving automation (ASN-enabled receiving, barcode scanning)
   to cut receiving from 2–3 days to same-day.
4. Negotiate consolidated weekly shipments vs. per-PO shipments to reduce transit
   frequency while maintaining fill rate.

## MOQ (Minimum Order Quantity) Negotiation Framework

When a vendor's MOQ creates excess inventory, evaluate these options in order:

| Option | When to Use | Expected Outcome |
|---|---|---|
| **Negotiate lower MOQ** | Annual spend > $50K with this vendor; you have leverage | MOQ reduced 20–40% |
| **Consolidate with other SKUs** | Multiple SKUs from same vendor; dollar minimum instead of unit minimum | Meet dollar MOQ without over-ordering individual SKUs |
| **Accept higher price for lower MOQ** | MOQ overage cost > price premium cost | Pay 3–8% more per unit but order only what you need |
| **Negotiate consignment** | Slow-moving items from strategic vendors | Vendor owns inventory until you sell it |
| **Split orders with another buyer** | Known network of retailers ordering from the same vendor | Share the MOQ and split the shipment |
| **Accept the overage** | Holding cost for the excess is < $500 and item is non-perishable | Order the MOQ and treat the overage as forward inventory |

## Vendor Negotiation for Lead Time Reduction

**Preparation checklist before negotiating:**

1. Document your current order volume and growth trajectory with this vendor.
2. Compute the cost of their current lead time to your business: excess safety stock
   carrying cost + stockout cost from lead time variability.
3. Identify what you can offer in return: longer-term commitments, higher volumes,
   fewer order frequency changes, rolling forecasts.
4. Know your BATNA (best alternative): have a qualified secondary supplier identified.

**Negotiation structure:**

1. Present the data: "Over the past 6 months, your average lead time has been X days
   with a standard deviation of Y. This variability costs us $Z annually in excess
   safety stock."
2. Propose the target: "We're requesting a committed lead time of X−2 days with a
   guarantee of CV < 0.15."
3. Offer the exchange: "In return, we can commit to rolling 8-week forecasts updated
   weekly, and we'll consolidate to 2 orders per week instead of daily."
4. Set the timeline: "Let's implement this for Q2 and review the scorecard at the
   end of Q2 QBR."

## Markdown Timing and Depth Model

The markdown decision balances margin recovery against sell-through velocity. Every
week of delay costs margin because holding costs accrue and the remaining selling
window shrinks.

### Markdown Decision Matrix

| Weeks Remaining in Season | Weeks of Supply at Current Rate | Recommended Action |
|---|---|---|
| > 6 weeks | < 3 | No markdown; possible reorder |
| > 6 weeks | 3–6 | Hold price; monitor weekly |
| > 6 weeks | 7–10 | First markdown: 20–25% off |
| > 6 weeks | > 10 | Aggressive markdown: 30–40% off |
| 4–6 weeks | < 3 | No markdown needed |
| 4–6 weeks | 3–6 | Consider 15–20% markdown |
| 4–6 weeks | 6–10 | Markdown 25–35% |
| 4–6 weeks | > 10 | Markdown 40–50%; explore liquidation |
| 2–4 weeks | < 3 | No markdown |
| 2–4 weeks | 3–6 | Markdown 30–40% |
| 2–4 weeks | > 6 | Markdown 50–60%; liquidation channels |
| < 2 weeks | Any remaining | Final clearance 60–75% off or liquidation |

### Markdown Velocity Curve

After applying a markdown, monitor the velocity response:

| Markdown Depth | Expected Velocity Increase | If Not Achieved Within 1 Week |
|---|---|---|
| 20% off | 1.5–2.0× | Deepen to 30% |
| 30% off | 2.0–3.0× | Deepen to 40% |
| 40% off | 3.0–4.0× | Deepen to 50% or explore liquidation |
| 50% off | 4.0–6.0× | If still not moving, this is dead stock — liquidate |

## Season-End Liquidation Decision

When the selling season is ending and inventory remains:

```
Liquidation Net Recovery = (Liquidation Price × Remaining Units) − Logistics Cost
Hold-to-Next-Season Net = RemainingUnits × SellThroughFraction × ExpectedNetPrice
                          + residual recovery − holding/handling/obsolescence/disposal costs
```

**Liquidation is preferred when:**
- Hold-to-next-season sell-through estimate < 60% (style risk, trend change)
- Holding cost for 9–12 months > 15% of original cost (typical for most retailers)
- Warehouse space is constrained and the space has higher-value alternative use
- The product is trend/fashion and will be visually dated next season

**Holding is preferred when:**
- Product is a classic/carryover style with minimal fashion risk
- Hold-to-next-season sell-through estimate > 80%
- Warehouse space is available at low marginal cost
- Liquidation offers are below variable cost (you'd lose money selling)
