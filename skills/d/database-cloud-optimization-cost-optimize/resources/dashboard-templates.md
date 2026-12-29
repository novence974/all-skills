# Dashboard Templates (detail for implementation-playbook.md)

Field lists for two dashboards (reservation, executive cost). Any HTML
template with placeholder values and CDN libraries (Chart.js, D3) is not a
functioning app. When building: bind
real data, escape inserted values, use DOM text nodes for untrusted data,
pin or self-host external libraries, and label every figure with its
billing period and data-delay timestamp — billing data is delayed, so do
not claim real-time cost tracking (a 60-second page refresh does not make
the underlying data real-time).

## Reservation & savings dashboard — fields

- Current coverage %; on-demand cost; reserved cost.
- Potential savings per month; count of recommendations.
- Reservations expiring in the next 30 days (count).
- Coverage chart; savings chart.
- Recommendations table: type, resource, term, upfront, monthly savings,
  ROI, action.

## Executive cost dashboard — fields

- Current month spend; trend % vs last month.
- Projected month-end spend; budget.
- Optimization opportunities: total identified savings; recommendation
  count.
- Realized savings month-to-date and year-to-date.
- Spend-trend, service-breakdown, and optimization-progress charts.
- Recommendations table: priority, service, recommendation, monthly
  savings, effort, action.
