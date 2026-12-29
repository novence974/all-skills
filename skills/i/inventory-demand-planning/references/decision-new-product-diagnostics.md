# Decision Frameworks — New-Product Analogs and Dead-Stock Causes

Detail for [decision-frameworks.md](decision-frameworks.md) §§7 and 9. Open when scoring analogous items for a new product or running quarterly dead-stock root-cause analysis. Lifecycle, safety-stock, kill, WOS, and allocation rules stay in the main document.

## Analogous Item Selection

The quality of a new product forecast depends almost entirely on the quality of the
analogous items selected. Bad analogs produce bad forecasts regardless of the method.

### Selection Criteria (rank by importance)

| Criterion | Weight | How to Match |
|---|---|---|
| **Category/subcategory** | 25% | Must be same subcategory (e.g., "premium yogurt" not just "dairy") |
| **Price point** | 20% | Within ±20% of the new item's retail price |
| **Brand tier** | 15% | National brand → national brand analog; private label → private label |
| **Pack size / format** | 15% | Similar unit count, size, or weight |
| **Target demographic** | 10% | Same customer segment (value, mainstream, premium) |
| **Launch season** | 10% | Same quarter launch; seasonal patterns differ by quarter |
| **Distribution breadth** | 5% | Similar initial door count (±25%) |

### Analog Scoring

Score each candidate analog on the criteria above (1–5 scale per criterion, weighted).
Select the top 3–5 analogs with composite scores > 3.5. If no analogs score > 3.0, the
new product is truly novel — use category average with a 40% confidence band.

## Dead-Stock Root Cause Analysis

Run quarterly. Categorize dead stock by root cause to prevent recurrence:

| Root Cause | % of Dead Stock (typical) | Prevention |
|---|---|---|
| Over-buying (forecast too high) | 35–45% | Improve forecast accuracy; tighten override governance |
| Product failure (quality, customer rejection) | 15–20% | Faster new product kill decisions |
| Seasonal carryover (missed markdown window) | 15–25% | Enforce markdown timing model in decision-vendor-seasonal.md |
| Assortment change (delisted but not sold through) | 10–15% | Coordinate delist timing with sell-through |
| Phantom inventory (system says it exists but doesn't) | 5–10% | Regular cycle counts on zero-velocity items |
