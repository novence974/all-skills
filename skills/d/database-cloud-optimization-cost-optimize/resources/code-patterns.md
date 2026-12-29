# Code Patterns (detail for implementation-playbook.md)

Partial sketches only — every helper, price lookup, provider client, and
script below must be implemented and tested before use, under the ground
rules in `implementation-playbook.md` (complete paginated collection,
`Decimal` money with currency/unit/period, approval before mutation).

## Cost by service (AWS Cost Explorer)

`ce.get_cost_and_usage` with `TimePeriod` start/end dates,
`Granularity='DAILY'`, `Metrics=['UnblendedCost']`,
`GroupBy=[{'Type':'DIMENSION','Key':'SERVICE'}]`. Aggregate
`ResultsByTime[].Groups[]` by `Keys[0]`; per service compute total, average
daily, trend, and percentage of total. State the cost basis (unblended vs
amortized) in any report.

## Idle EC2 flag

`ec2.describe_instances(Filters=[instance-state-name=running])`, then
CloudWatch `get_metric_statistics(Namespace='AWS/EC2',
MetricName='CPUUtilization', Dimensions=[InstanceId], 7 days, Period=3600,
Statistics=['Average'])`. Average CPU < 5% flags a candidate for review —
it is not proof the instance is unused (check memory, network, jobs,
seasonality, owner).

## EC2 resize sequence

Dry-run or explicit approval first. Snapshot is a paid mutation: create only
after approval, wait for completion, and verify restoration before relying
on it; a snapshot alone is not application-consistent recovery. Then stop →
wait `stopped` → `modify_instance_attribute(InstanceType={'Value': new})` →
start → wait `running`; roll back on failure and log per-instance errors.
Stop/start may lose instance-store data or change public addresses.

## S3 lifecycle proposal

Example transitions to validate against access data and retention rules —
unpredictable access: `INTELLIGENT_TIERING` at day 1; predictable:
`STANDARD_IA` 30d → `GLACIER` 90d → `DEEP_ARCHIVE` 180d. Scope each rule with
`Filter={'Prefix': approved_prefix}`. No expiration/deletion rule by
default; retention is a separate reviewed decision.
`put_bucket_lifecycle_configuration` replaces the whole configuration:
read and merge existing rules, review the complete diff plus
retention/restore costs, and apply only with explicit authorization.

## Spot fleet / interruption handler (Terraform sketch, incomplete)

Sketch: `aws_spot_fleet_request` with IAM fleet role,
`allocation_strategy="diversified"`, target capacity, `valid_until`,
dynamic launch specifications over instance types (AMI, key, subnet chosen
by index — requires a list, not a set — weighted capacity, per-type max
spot price, `user_data` from a template with interruption handler and
checkpoint bucket), `create_before_destroy`; plus a Lambda interruption
handler (zip, role, handler, a currently supported Python runtime chosen at
deploy time, env `CHECKPOINT_BUCKET` / `SNS_TOPIC_ARN`). IAM policies,
networking, checkpoint/restore logic, and price variables must still be
specified.

## Kubernetes cost controllers (sketch, incomplete)

YAML stored inside a ConfigMap installs nothing when applied. Use
version-compatible official manifests/charts with required
RBAC/service accounts, cloud identity, CRDs, discovery, disruption budgets,
and full labels/selectors; placeholder image tags are not deployable.

- VerticalPodAutoscaler: target Deployment, `updateMode: "Off"` first
  (recommendations only; eviction/resizing needs an approved rollout),
  example bounds min 100m CPU/128Mi, max 2 CPU/2Gi.
- Cluster-autoscaler (AWS): `--skip-nodes-with-local-storage=true`
  (protect node-local data; assess actual durability), `--expander=priority`,
  ASG tag auto-discovery
  (`k8s.io/cluster-autoscaler/enabled`, `.../cluster-name`),
  `--scale-down-enabled=true`, `--scale-down-unneeded-time=10m`,
  `--scale-down-utilization-threshold=0.5`, image version matched to the
  cluster.
- AWS node termination handler DaemonSet: `NODE_NAME` from
  `spec.nodeName`, `ENABLE_SPOT_INTERRUPTION_DRAINING=true`,
  `ENABLE_SCHEDULED_EVENT_DRAINING=true`, reviewed image version.

## Lambda cost controller

Read current-month Lambda cost; compare with a `MONTHLY_BUDGET` environment
value; above 80%, identify high-cost functions and report recommendations
only. Repeatedly halving reserved concurrency is not idempotent and can
throttle production while charges continue elsewhere — do not automate it.
Notifications require the approved recipient/channel scope. Provisioned
concurrency: schedule around predictable peaks; if unpredictable and
average cold starts are under ~10/minute, consider removing it (validate
latency impact first).

## Auto-tagging on creation

CloudTrail `Create*` event → extract resource ARN → tags: `Creator` from
`userIdentity.userName` when present, `CreatedDate` (YYYY-MM-DD),
`Environment` resolved from a trusted account/resource inventory — IP
addresses do not encode environment; unknown stays `unknown`.

## Cost allocation query (shape)

Group current-month costs by `environment`, `department`, `project`
(left-join resource tags on `resource_id`), sum amount, and compute
percentage with a `NULLIF(SUM(SUM(amount)) OVER (), 0)` guard. Adapt table
and column names to the actual billing export (e.g. CUR/Athena).

## Cost anomaly alerts (AWS)

`ce.create_anomaly_monitor` (`MonitorType='DIMENSIONAL'`,
`MonitorDimension='SERVICE'`), then `ce.create_anomaly_subscription` with a
threshold chosen for the account (no default threshold), `Frequency='DAILY'`,
and approved email/SNS subscribers only — never example addresses or ARNs.
