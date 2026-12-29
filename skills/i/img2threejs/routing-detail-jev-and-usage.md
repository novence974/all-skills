# Routing detail: Jev consent/budget and host usage accounting

Full contract behind `grimoire/intake/routing.md` §5 and the usage paragraphs of default host-model routing. Open when using explicit Jev, handling a consent/login/budget refusal, or exporting/interpreting host usage receipts.

## 5. Optional Jev consent, login and budget

- **Login (explicit Jev only).** When credentials are missing or rejected, the output carries
  `requestedCommand: "img2-jev login"`. Ask the user to run it. Never request, accept or handle
  their key in chat. The CLI's own probes are local: `auth-status` (exit 0 present, 3 missing,
  1 storage error) and `consent decision-status`; neither contacts TypeSafe. A present key can still
  be rejected at the first call.
- **Consent.** Image disclosure and paid calls need a separate explicit grant per run, for all four
  purposes together. When absent or declined, the output carries
  `requestedCommand: "img2-jev consent authorize-decisions"`, `requiredFlags: ["--workspace",
  "--run-id", "--token-budget", "--accept-image-disclosure", "--accept-paid-calls"]` and
  `purposes: [routing, build-strategy, quality-review, repair]`. Show the user the exact run id and
  token budget. Never authorize for them.
- **Four purposes or an explicit refusal.** `LiveConsent` accepts an enabled grant only with exactly
  the four purposes, a SHA-256 and integer `tokenBudget` from 1 to 2^53-1. An explicit user-run
  `img2-jev consent decline-decisions --workspace WS --run-id RUN --token-budget N` records a
  private disabled entry: `decision-status` returns `granted: false`, `purposes: []` and that exact
  entry's digest/budget. It authorizes no Jev image disclosure or call. It is distinct from missing
  consent; neither condition authorizes another recipient. Never decline or authorize on the user's behalf.
- **One shared budget.** `tokenBudget` is one run-wide number across all four groups. Each send
  reserves its request limit (default 64000 tokens) before dispatch and publishes its real usage
  after; `used + reserved + limit` above the budget is `budget-exhausted`; usage above the limit is
  `budget-overrun`. The Jev provider factory refuses a budget below 64000 outright
  (`budget-exhausted`). Reservations survive crashes and group switches. After a crash, one retry is
  allowed, then `ambiguous-paid-attempt`. Raising a budget is the user's act; repeat the
  authorization with the same run id and a larger number (plugin-jev `DECISIONS.md`).
- **Image disclosure.** Jev receives only its admitted bound images after a live Jev grant check;
  its pinned helper prepares private workspace assets and its pinned CLI sends them. Context
  projections remove original local paths. They are not sent to another program on refusal or outage.
- **Changes mid-flight.** Consent is re-probed live at every consult, consume and verification. A
  grant that changed since the decision was made is `consent-changed`.
- **Ceilings.** 60 minutes per object from first consultation (`deadline-exhausted`); only started
  repair applications count toward 3 per pass and 6 per object (`correction-budget-exhausted`).
  Rejected repair starts still count; strategy applications and reviews do not consume correction slots.

## Host usage counters, hostUsage and verification

**Usage counters are v1 compatibility fields, not measurements.** Newly generated default-host question
artifacts carry a top-level `usageNote` (outside `state` and `answerFormat`, so the context digest, answer
envelope and advisory stay v1). If the host has no usage telemetry, keep the template's `0/0`: it means
unavailable or unverified usage, not measured zero. Positive counts are host-reported and unverified.
The request limit and run budget apply to supplied counters, not verified runtime or billable usage.
Ledger totals are not measured charges and the run budget is not an enforced host-spend cap.
`--require-enforceable-spend-cap` refuses before routing. Never replace known counts with zero to
avoid a limit, or add a cached-input subset twice.

The default-host `img2.route-command` output adds an invocation-scoped `hostUsage` array, one row per valid
routing receipt consumed in that run, in consultation order and deduplicated by record: `decisionRef`,
`usageBasis: host-claim-unverified`, `usageStatus` (`unavailable-or-unverified` for a stored total of 0,
`reported-unverified` for a positive total) and `capBasis: supplied-counters-only`. Rows carry no numbers
(read the referenced record) and are shown for decided, pending-next-question and returned-overrun results;
they are omitted on any other error, for Jev, `--no-jev-account`, fallback and `--complete-child` output.
The label follows the stored receipt on replay. Keep `hostUsageNote` and `hostSpendCapEnforced: false`
with CLI receipt exports. Immutable v1 decision records and the journal are unchanged; an absent label
does not mean measured usage. The 64,000 per-decision limit still applies: a 227,239-token dragon report
overran it (`budget-overrun` in the receipt, potentially `routing-suspended` in the CLI).

The held workspace transaction exposes read-only `verify.host_routing(record, context)` and
`verify.host_routing_metadata()`. These reconstruct only the active journal request and recheck
source bytes, original metadata/authorization, record/context currency and original host grant.
They permit aggregate/round/consultation proof verification under a separate lifecycle controller,
not model consultation or lifecycle authorization. Closed helpers, replaced requests and stale
source/proofs refuse; ordinary `consume` still requires its matching live authority.
No request is restored or registered by verification.
