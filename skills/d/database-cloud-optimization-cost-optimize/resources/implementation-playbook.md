# Cloud Cost Optimization Implementation Playbook

Partial design sketches, not a runnable cross-cloud optimizer. Helpers,
prices, provider clients, scripts, Terraform, and dashboards referenced here
must be implemented and tested before use; AWS examples do not implement
Azure/GCP support. Analysis alone authorizes nothing: resizing, lifecycle
deletion, purchases, notifications, and policy enforcement each need
explicit account/region/resource/budget authority.

## Ground rules for every section

- Collect completely: paginate every inventory call (NextToken/Marker or the
  service paginator) across every scoped account and region, and retain
  coverage/error records. Access failure or missing metrics is not zero use.
- Money: use `Decimal`, preserve currency/unit/period, and state the cost
  basis (e.g. unblended vs amortized). De-duplicate overlapping savings
  instead of summing alternatives; label estimates with their assumptions.
- Thresholds below are starting heuristics for flagging candidates, not
  proof. Confirm with peak/seasonal windows, SLOs, and the resource owner.
- Budgets and billing data are delayed; alerts are not a hard real-time
  spend cap. Never claim real-time cost tracking.

## 1. Cost analysis and visibility

Report total cost, cost by service, cost by resource, trends, anomalies,
waste, and optimization opportunities. Waste categories: unused resources,
oversized resources, unattached storage, idle load balancers, old
snapshots, untagged resources. Example flag: a running EC2 instance whose
7-day average CPU is under 5% is a candidate for review, not proven unused.
API pattern in Detail Files (code patterns).

## 2. Resource rightsizing

Cover EC2, RDS, containers, Lambda, and storage volumes. Starting
utilization bands: CPU low/high 20/80%, memory 30/85%, network 10/70%.
A candidate type must meet required vCPU and memory derived from observed
peaks; rank candidates by efficiency, then cost. Monthly saving ≈ hourly
rate difference × hours in the actual period at current regional rates
(×730 is only an approximation). Record resource, current/recommended type,
reason, current/new cost, saving, effort, and risk.

Before any resize check architecture/AMI/driver compatibility, memory,
burst credits, storage/IOPS, network, placement, and SLO/peak behaviour.
Automate only behind dry-run or explicit approval: snapshot first (a paid
mutation — wait for it and test restoration; a snapshot alone is not
application-consistent recovery), stop, change type, start, verify state,
roll back on failure. Stop/start may lose instance-store data or change
public addresses. Confirm account/region identity before acting.

## 3. Reserved Instances and Savings Plans

Analyse current coverage, usage patterns (12 months where available,
including growth trends), recommendations, ROI, and commitment risk. Heuristics by coefficient of
variation of usage per family: under 0.1, stable — compare Reserved
Instance terms and payment options; under 0.3, variable — Savings Plan
commitment around the 25th-percentile baseline; seasonal — spot with a
Savings Plan baseline. For each option report quantity or hourly commitment, term,
payment, upfront and monthly cost, total saving versus on-demand,
flexibility, and confidence.
Break-even months = incremental upfront ÷ positive recurring monthly
saving over the same horizon, including financing/opportunity cost.
Commitments are financial obligations, not automatic savings — model
workload change and expiry (track what expires in the next 30 days).

## 4. Spot instances

Candidates: batch processing, dev/test, stateless apps, CI/CD, data
processing. A suitability score above ~0.7 is a flag, not a decision.
Savings = current regional on-demand price minus spot price,
interruption/retry, and transfer costs — never a fixed percentage.
Strategies by interruption tolerance: high — diverse spot fleet (~10
pools, capacity-optimized allocation, up to 100% spot); medium — mixed
instances (~25% on-demand base, 75% spot, price-capacity-optimized where
the chosen API supports it — verify); low — spot with on-demand fallback
and checkpointing. Interruption notices and fallback capacity are not
guarantees. Terraform/handler sketch in Detail Files.

## 5. Storage

Analyse EBS volumes, S3 buckets, snapshots, lifecycle opportunities, and
compression. Per bucket: size, object count, current cost, storage-class
distribution, recommendations, potential savings. Example lifecycle
transitions to validate against access patterns: unpredictable access →
Intelligent-Tiering from day 1; predictable → Standard-IA at 30 days,
Glacier at 90, Deep Archive at 180. Scope rules to an approved prefix; add
no expiration/deletion by default — retention is a separate reviewed
decision. Applying a lifecycle configuration replaces the existing one:
read and merge current rules, review the full diff and retention/restore
costs, apply only with explicit authorization. For EBS, recommend volume
type from measured IOPS/throughput and size, with savings at regional rates.

## 6. Network

Analyse data transfer (inter-region, internet egress, inter-AZ, VPC
peering), NAT gateways, load balancers, VPC endpoint opportunities, and
CDN use. Flags: inter-region transfer over ~1,000 GB/mo
— consider region consolidation, modelling resilience, compliance, and
migration cost before claiming savings; internet egress over ~10,000 GB/mo
— consider a CDN, modelling cache-hit ratio, CDN request/egress, and
invalidation costs. NAT: where a VPC has multiple available gateways and
traffic analysis supports it, consolidation may save the regional hourly
and data rates, but can reduce AZ resilience and increase cross-AZ charges.
VPC endpoints: check services in use (e.g. S3, DynamoDB, EC2, SNS, SQS)
against existing endpoints and propose only — create nothing during
analysis; interface endpoints incur hourly/data costs and differ from
gateway endpoints. CloudFront: review price class and cache behaviours.

## 7. Containers

Optimise ECS/Fargate clusters, task sizing, scheduling, and Fargate Spot.
Flag tasks averaging under ~30% CPU or ~40% memory, then choose a
supported CPU/memory pair after peak-load testing — do not multiply
arbitrary percentages. Kubernetes: start VerticalPodAutoscaler in
recommendation-only mode, use a cluster-compatible autoscaler and node
termination handling for spot/scheduled draining. Sketches in Detail Files
are incomplete; stored YAML installs nothing by itself.

## 8. Serverless

Lambda: optimise memory size (measured cost/performance, not memory alone)
and timeout (a shorter timeout caps charges from hanging functions but must
not kill legitimate work). Cost controls: compare current-month cost with
an approved budget; above ~80%, identify high-cost functions and report
recommendations only. Do not automate repeatedly halving concurrency — it
is not idempotent and can throttle production while charges continue
elsewhere; notifications need an approved recipient/channel. Provisioned
concurrency: schedule it around predictable peaks; if use is unpredictable
and cold starts are rare (under ~10/minute average), consider removing it
after checking latency impact.

## 9. Cost allocation and tagging

Required tags: `Environment` (prod/staging/dev/test), `CostCenter`,
`Project`, `Owner`, `Department`. Provide tagging automation, enforcement,
and allocation reporting. Auto-tagging on creation can set `Creator` and
`CreatedDate` from the event, but `Environment` must come from a trusted
account/resource inventory — IP addresses do not encode it, and unknown
stays unknown. Allocation reports group spend by environment, department,
and project with percentages guarded against zero totals.

## 10. Monitoring and alerts

Set up budget, anomaly, threshold, and forecast alerts scoped to approved
recipients (example thresholds and addresses from sketches are not
defaults). Dashboards show current and projected spend against budget,
identified opportunities, realized savings, coverage, and expiring
commitments, each labelled with billing period and data-delay timestamp.
Dashboard field lists and template cautions in Detail Files.

## Output format

1. **Cost analysis report** — breakdown of current cloud costs.
2. **Optimization recommendations** — prioritized, de-duplicated savings.
3. **Implementation scripts** — only for approved changes, with dry-run.
4. **Monitoring dashboards** — billing-period tracking with delay
   timestamps and scoped alerting.
5. **ROI calculations** — savings projections and payback periods.
6. **Risk assessment** — per optimization, with rollback.
7. **Implementation roadmap** — phased approach.
8. **Best practices guide** — long-term cost management.

Deliver immediate savings while establishing sustainable cost practices
that maintain performance and reliability.

## Detail Files

- `~/workspace/custom-skills/database-cloud-optimization-cost-optimize/resources/code-patterns.md` — API/code sketches (Cost Explorer, idle-EC2 flag, resize sequence, S3 lifecycle, spot Terraform, Kubernetes controllers, Lambda cost controller, auto-tagging, allocation query, anomaly alerts) and their incompleteness; open when implementing a section.
- `~/workspace/custom-skills/database-cloud-optimization-cost-optimize/resources/dashboard-templates.md` — reservation and executive dashboard field lists and template safety cautions; open when building a dashboard.
