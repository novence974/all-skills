# Routing And The Four-Group Decision Lifecycle

Read before running `python3 forge/route.py` or reporting a route/pending child. **Routing-only
release:** route decisions and pending child creation are supported; historical lifecycle contracts
(detail files) are reference only. `decision.py`, `terminal.py`, `cs2_evidence.py`, routed
placement, routed `next.py` edits and `route.py --complete-child` return `status: unsupported`,
`reasonCode: routing-only`, exit 3 before work/disclosure, incl. `img2 core-run`, explicit Jev and
caller policy. `forge/next.py --state <child-state>` only reads a pending checklist. No production
lifecycle policy ships; routed completion is unavailable for everyone. Standalone procedural/textured
workflows are separate; textured likeness defaults to an attested host model. Routing picks each
object's approved workflow; it never builds/accepts. Report decisions/children as progress, never a
finished reconstruction, accepted scene or deliverable.

## 0. What is and is not proven

- **Real-image held-out quality is unqualified** (`forge/benchmark_decisions.py`: `real` vs
  `protocol-fixture`; fixture labels/caller attestations prove no expert provenance or quality).
- **Integrity is not native parity:** `route_artifact.py` checks D18 bytes/container only, not
  runtime/visual/rig parity; native producers and composed-scene/D12 acceptance are separate.
- **Narrow probes are not qualification:** character 925 vertex samples, max delta `1.21e-8 m`
  (< `9.97e-5 m`); Pixi four authority + eight replay probes on Playwright 1.64.
- **Live Jev is measured, not qualified:** 44-case localization-v3 replay, 36 COCO images, 26/50
  owners (52%), 46/60 boxes (76.7%) vs 85%/80% floors; 44 consents revoked; reused images, derived
  labels, native delivery unproven.
- **Terminal mechanisms are conditional** on host approvals, independent producers, fresh replay and
  authenticated semantic review (lifecycle detail file), not blanket passes.

## 1. Authority

The base owns, and a provider answer can never change: candidate set/eligibility (§4); consent,
budget, 60-minute object deadline, correction ceilings (§5); SHA-256 evidence binding re-read
before/after use (`decision_control._binding`); journal/lease (`.img2threejs/route/journal.jsonl`,
`lease.json`); owner approval, terminal gates, artifact validation, composition, acceptance.

A decider (local host or consented Jev) answers only typed questions about base-filtered candidates.
Rejected: out-of-set candidate; group/subject/context-digest/model mismatch; executable/secret/
path-like fields (keys like `prompt`, `code`, `command`, `disableGate`, `decisionRefs`, any `*path`
key; strings starting `/`, `~/`, `file:`, drive letter → `unsafe-context`).

Answers never grant acceptance: `executionAuthorized: false` always; child operations also
`terminalStatus: "incomplete"`, `terminalAcceptance: false`, `deliverable: false`. Repair/strategy
cannot alter gates/thresholds/policy/frozen fields; quality `continue` needs measured AND semantic
pass (else `refine`/`request-input`) and is not scene acceptance; adapters validate actual
outputs/evidence before journalling `completed`/`rejected`. Exact field lists: lifecycle detail
file; `stage4_review/repair_decision.py`, `stage2_spec/strategy_decision.py`,
`stage4_review/quality_decision.py`.

## 2. The four groups and their typed edges

`decision_control.GROUPS` is the single table (context/advisory kind, question set, Jev step):
`routing` (`img2.route-context`/`img2.route-advisory`, `route-questions-v3`,
`jev-decision-routing`/`decision-routing`); `build-strategy`
(`img2.build-strategy-context`/`img2.build-strategy-advisory`, `strategy-questions-v1`,
`jev-decision-build-strategy`); `quality-review` (`img2.quality-review-context`/
`img2.quality-review-advisory`, `quality-review-questions-v1`, `jev-decision-quality-review`);
`repair` (`img2.repair-context`/`img2.repair-advisory`, `repair-decision-questions-v1`,
`jev-decision-repair`).

Provider edges (`stage0_route/discovery.EDGES`, via `img2 capabilities --from-kind X --to-kind Y
--json`): `pixi2d` image→`pixi2d-scene` (`2d-scene`); `interior` image→`interior-scene-candidate`
(`3d-scene`); `character` `character-mesh`→`rigged-character` (`rigged-3d`); `cs2`
image→`cs2-skin-spec` (`spec-augmentation`); `base` intrinsic, not a plugin (`3d-object`).

Wiring: routing via `forge/route.py`; strategy/quality/repair adapters via `forge/decision.py`
(disabled). `WorkflowDecisions` calls real adapters; new children get lifecycle steps, legacy states
are not migrated. Routing ≠ strategy/review/repair ran; `BestOfN` is separate trusted-host API.

## 3. Entry point and output

```bash
python3 forge/route.py --workspace WS --run-id RUN --image ref.png --objects objects.json
# child init adds: --model-answers answers.json --create-children --harness-root R \
#   --harness-sha SHA --harness-executable R/bin/img2.mjs --harness-sha256 HEX
```

`--image`/`--objects` workspace-relative; `--objects` required for `--expected-output 3d` (default),
optional `2d`; also `--intent ID` (repeatable), `--explicit-route ID`. Child initialization requires
all four host-approved harness pins (canonical `harness` checkout, exact commit, `bin/img2.mjs`, its
SHA-256), never computed from workspace input; decision-only routing may supply the bundle for pinned
discovery. Partial bundle/child op without all pins = usage error. Pin proves an exact local package,
not third-party authenticity; Git/Node/OS stay trusted. Standalone `forge/stage0_route/route.py`
(read-only, no consent/model/paid adapter, exit 3, never Jev) is not the entry point.

One JSON object out (`kind: "img2.route-command"`, `version: 1`); exit 0 only `questions-ready`,
`decided`, `children-initialized`, `child-completed`, else 3; argument errors 2. Fields: `status`,
`decisionRef`/`sha256`, `reasonCode` (§10) + `requestedCommand`/`requiredFlags`/`purposes` when the
user must act, child/parent paths after `--create-children`, `executionAuthorized: false` always.
Default `--decider model` needs no Jev/auth/lock/TTY/network. Explicit `--decider jev` accepts only
the base release lock (`contractVersion` `jev-v4-four-decisions`, exact digests, no override) plus
external paid consent; routing never enrolls consent or fallback. §5.1 is separate legacy authority.

## 4. Stage zero: image to routing decision

Codes: `routing-detail-stage-zero.md`.

**Inputs.** Upright PNG or baseline JPEG; EXIF applied; original SHA-256, upright reference and
pixel-centre transform retained; other formats/orientations fail with explicit `*-conversion-required`
/ `invalid-reference-*` / `*-reference-orientation` codes (detail file). Proposals (3D only):
`img2.object-proposals` v1 `[{objectId, label, role, approxBox, observations?, instanceOf?}]`,
lowercase hyphenated opaque ids/labels, `role` ∈ `scene-container|subject|prop|set-dressing`,
normalised `[left,top,right,bottom]` boxes, ≤12 route groups (`object-prioritisation-required`). A
sealed proposal does not prove nothing was omitted.

**Enumeration/eligibility.** `Discovery.enumerate()` is read-only, runs no card commands, installs
nothing; no `capabilities` command → degraded/no candidates. Claimants must match pinned bytes;
character needs actual Node/Chromium/bpy/approved Three (availability ≠ gate ran);
`blockingGateProduced` = pinned producer exists, not passed. `base:generic` needs its three forge
files present. Model sees opaque candidate handle + trusted `routeId`. `evaluate_candidate` uses
program facts only; unknown observations never satisfy; `--explicit-route` drops non-matches. Cards:
`interior` = container + `enclosed-room` + `roomCount=1`, heavy, bpy≥4.3; `character` = intent
`rig`, heavy; `cs2`/`pixi2d` = none declared, local, python3≥3.10; `base:generic` = none, not 2D.

**Decomposition (3D).** Decider localises first: visibility/Box/`missingObjects` only; valid absence
grants no authority; rounds journal-sealed BEFORE consultation. Visible <0.5 → `dropped`; box IoU
≥0.3 → decider box adopted, <0.3 → `crop-choice`, unresolved suspends; same-label non-instance IoU
>0.6 → `merged`, `instanceOf` separate. `missingObjects` ≥0.7 → one host callback for additions, no
third round, empty = recorded negative. CLI adapter `--second-objects FILE --second-objects-sha256
HEX` (hash-approved envelope, detail file); absent it → `second-proposal-adapter-required`. CLI never
launches a model, enrolls consent, guesses or retries.

**Selection.** `instanceOf` group consulted once over members' candidate intersection; non-leaders
`placementOnly`. `anyFits.noul` <0.5 → `request-input`/`none-fits`. Primary decider probability
<0.80 or confidence <0.50 → `uncertain` if >1 candidate else `request-input`; fallback <0.82 →
`request-input`, never `uncertain`. Outcomes `resolved`; `best-of-n` (primary Jev/host, uncertain or
margin <0.25); `request-input` (no common route, none fits, paid/licensed
`route-action-consent-required`, unresolved decomposition); `dropped`/`merged`. `decided` (exit 0)
allows `best-of-n` rows, which block children/verification (`route-execution-unresolved`); CLI never
invokes `BestOfN`. Paid/licensed owner → `paid-or-licensed-owner-not-authorized`; heavy local cost is
not paid consent.

**Evidence.** Immutable `decision-<sha256>.json` under `.img2threejs/route/` (`latest-<run>.json`
pointer only), snapshots under `route-inputs/<category>/`, records under `decisions/<group>/`.
Revisions increment only when their inputs (incl. consent digest) change; unchanged context+consent
reuses cache, no new Jev call. `phase` ∈ `routing|decided|suspended` with `suspendedAt`.

## 5. Optional Jev consent, login and budget

Full contract: `routing-detail-jev-and-usage.md`. Missing/rejected credentials →
`requestedCommand: "img2-jev login"`; user runs it, never handle their key in chat (probes are local;
a present key may still be rejected). Disclosure+paid calls need an explicit per-run grant for all
four purposes; absent/declined → `img2-jev consent authorize-decisions` with required flags/purposes
— show exact run id/budget, never authorize/decline for the user. Explicit decline = disabled entry,
distinct from missing; neither authorizes another recipient. One run-wide `tokenBudget`; each send
reserves its limit (default 64000) first (`budget-exhausted`/`budget-overrun`, factory refuses
<64000, reservations survive crashes, one retry then `ambiguous-paid-attempt`, raising budget is the
user's act). Jev gets only admitted bound images after a live grant check, paths removed; refusal/
outage sends nothing elsewhere. Consent re-probed at consult/consume/verification
(`consent-changed`). Ceilings: 60 min/object; started repairs 3/pass, 6/object.

### Default host-model routing

```bash
python3 forge/route.py --workspace WS --run-id RUN --image ref.png --objects objects.json
python3 forge/route.py --workspace WS --run-id RUN --image ref.png --objects objects.json --model-answers answers.json
```

First returns `questions-ready` + `questionsRef`, no Jev/login/terminal (`questions` = same request).
Read sanitized `state`, typed `questions`, `imageBindings`; the actual host model fills
`answerFormat.answers` + actual usage. Accumulate all advisories in
`{"kind":"img2.route-model-answers","version":1,"authorizationId":"<request id>","answers":[]}` and
resume until decomposition/crop-choice/routing are answered. Core invokes no model, has no default
answers. Identity/usage are host claims (`--model-id` default logical `host-agent`; `--token-budget`
default 256000, 64000 reservation, §4 thresholds); keep flags identical on resume.

Usage counters are v1 compatibility fields, not measurements: `0/0` = unavailable/unverified, not
zero; positive = host-reported unverified; limits bind supplied counters, not spend (ledger ≠
charges, budget ≠ spend cap; `--require-enforceable-spend-cap` refuses). Never zero known counts or
double-count cache. Per-decision 64,000 limit applies (227,239-token dragon overran). `hostUsage`/
`usageNote`/export labels/`verify.host_routing(_metadata)`: Jev/usage detail file.

`HostModelRouting` journal-binds bytes/inputs/workspace/run/model/budget; consumption revalidates;
decided output: `decisionMode: host-model`, `decider: model:<id>`, `presentedAsJev: false`,
`authorizationId`; pending never claims a decision. Routing-only authorization — not no-account or
paid consent, cannot authorize lifecycle/delivery. `--create-children` may initialize genuinely
decided verified children; never request login/consent/policy to resume them. Explicit Jev keeps
pins/auth/consent even if install excludes Jev; conflicts with `--no-jev-account`.

### 5.1 Explicit no-account routing decider

Legacy, distinct from default host routing; full contract `routing-detail-no-account.md`. Never infer
consent from missing credentials/refusal/outage. Requires proof of no account + user-run grant
(`attest-no-jev-account`, type `attest RUN MODEL` on `/dev/tty`; `revoke RUN` revokes) binding
user/workspace/run/reference hashes/model/budget/purposes, no implicit scope; budget ≥64000, expiry
default 1800s. Present credential → `jev-account-present`; inconclusive storage = unknown, not proof.
Records: `decider: model:<id>`, `presentedAsJev: false`, `decisionMode: no-account`; authority
re-read at consult/consume/verification and invalidated by expiry/revocation/changed bytes/new Jev
enrollment, cached receipts included. Not the §6 fallback; routing only here — lifecycle/completion
commands refuse even with grant/image/answers/pins. Textured `attest-host-model` never probes Jev
and cannot replace verdicts.

## 6. Executable outage fallback is disabled

`--fallback-command`/`--fallback-sha256` → `fallback-disabled`, exit 3, before inspection/launch/
transport; `forge/omp_model_fallback.py` refuses unread. A pinned program is not consent;
refusal/outage authorizes no other recipient. Report the primary refusal. Default host routing
remains for a fresh request, consuming no Jev consent.

## 7. Explicit 2D

Pixi2D only via `--expected-output 2d`; never inferred, no fallback either way, never to bypass
failed 3D. Eligibility rejects pixi2d for 3D and non-pixi2d for 2D; 2D ignores `--objects`, one
`whole-image` proposal, no decomposition; no candidate → `explicit-2d-unavailable`; owner mapping and
inventory must be exactly 2D/`whole-image` (`unapproved-owner-profile`, `explicit-2d-mismatch`);
`skipComposition: true`; child is a `2d-scene`.

## 8. Children, revisions and the parent checklist

`--create-children` only on `decided` with every row `resolved`/`dropped`/`merged`; existing parent
→ `existing-parent-preserved`, differing child never reset (`existing-state-conflict`). Before
writing, aggregate authority re-verifies provider pins, dependencies, journal round seals, owner
approval and the decision (`RouteAuthority`). Base-approved owners: `base:generic`→`generic`/
`3d-object`, `character`→`character`/`rigged-3d`, `cs2`→`cs2`/`3d-object` (spec-augmentation
consumed in-child), `interior`→`interior`/`3d-scene`, `pixi2d`→`pixi2d`/`2d-scene`.

One child per artifact-owning object: `.img2threejs/objects/<id>/rev-<revision>/state.json` + crop;
placement-only instances share the leader's child (artifact names owner route + all `ownedObjectIds`);
changed leader revision = new directory. Parent `.img2threejs/state.json`: decision, descriptors,
checklist (`object:<id>` per child, then 3D-only `composition`/`scene-gates` → `forge/compose.py
scene|gates`). Inspect: `python3 forge/state.py status --state .img2threejs/state.json`. Children
keep native steps (sculpt/profile; interior six intake→delivery; Pixi six snapshot→editable-review)
plus pending `strategy-spec`/`strategy-build`/`quality-review`/`repair-decision`; creating them
builds nothing and no integrated build follows. Interior child: `routeChild.excludedObjectIds` =
all other resolved objects sorted; two containers → `multiple-containers`. Disabled lifecycle/
`--complete-child` contracts: lifecycle detail file.

## 9. Terminal artifact ownership and composition

Conditional, per-child, never scene acceptance (lifecycle detail file). Dispatch: CS2→`CS2TerminalAuthority`, base/interior/character→`NativeTerminalAuthority`,
Pixi→reviewed gate/semantic consumer/`PixiCaptureAuthority`. Missing/revoked policy, stale evidence,
failed measurement or unauthenticated review blocks the child; digest/pass flag/`review.json` is
never authority. Generic/interior need reviewed closure, actual geometry/captures, journal semantic
review, fresh replay; character adds GLB skin/animation, frozen vertex parity, ≥12 blocking gates,
browser views; CS2 adds source/calibration/browser-bundle approval, two-phase GLB capture,
mechanical gates, rerender; Pixi adds approved requirements, exact editable closure, authenticated
semantic review, fresh CDP replay. Structural captures ≠ semantic identity; Pixi ≠ arbitrary-JS
confinement; CS2 surrogates ≠ source truth/BRDF/asset identity.

Artifacts are D18 manifests (hashed `files`, metre/+Y/+Z, `bottom-centre` pivot, `scaleEstimate`,
`roomDimensions`/`rig` as applicable) plus `ownerRoute`, `ownedObjectIds`, container
`excludeComponents`. `compose.py scene` writes a NEW candidate without advancing state or accepting;
`gates` checks external measurements against inventory ids (missing/stale = `unevaluated`). Exits
0/2/3, always `deliverable: false`, 2D bypasses unread. Source-only refuses
(`source-consumer-unavailable`); composition needs supported GLBs.

## 10. Reason codes

Catalogue: `routing-detail-reason-codes.md`. Report the caller-visible code. Top level prints only allow-listed codes or verbatim `ParentError`, else
`invalid-routing-input`; suspended decisions print `routing-suspended` unless the cause is
allow-listed. `routing-failed`/`route-round-link-mismatch` are allow-listed but unraised.
`compose.py` prints `reasonCode`+`field`, always `deliverable: false`.

## 11. Known gaps and where to check

Missing terminal approval blocks, never auto-approves; producers ≠ qualification. Strategy/review/
repair code exists but refuses `routing-only`; host authenticates producer/provenance/permission
separately. Router–composer join ≠ scene delivery; depth/support/mask provenance and scene
acceptance stay with the parent. Outages authorize no alternate disclosure/executable.
`base:generic` may emit TypeScript; composition needs a GLB. `best-of-n`/`compare-plans` recorded,
never executed by the CLI. One image cannot prove hidden sides or completeness. Interior = one room;
pinned 0.3.1 excludes unreleased 0.4 house pipeline.

Tests (all `forge/tests/`): routing `test_stage0_route.py`, `test_route_cli.py`,
`test_route_eligibility.py`, `test_route_round_journal.py`; controller/consent
`test_decision_control.py`, `test_decision_recovery.py`; parent/terminal `test_route_parent.py`,
`test_route_authority.py`, `test_cross_route_contracts.py`; artifacts/composition
`test_route_artifact.py`, `test_scene_composer.py`, `test_compose_cli.py`; groups 2–4
`test_strategy_decision.py`, `test_native_strategy_decision.py`, `test_quality_decision.py`,
`test_repair_decision.py`, `test_workflow_decisions.py`, `test_omp_model_fallback.py`,
`test_best_of_n.py`. Fixture tests prove protocol/fail-closed paths, not real-image quality, live
behaviour, Blender parity or a deliverable.

## Detail Files

Under `~/workspace/custom-skills/img2threejs/`; open with `muse.read` when named above.

- `routing-detail-stage-zero.md` — enumeration/eligibility codes, cards, decomposition,
  second-proposals envelope.
- `routing-detail-jev-and-usage.md` — Jev login/consent/budget/disclosure; host usage/`hostUsage`.
- `routing-detail-no-account.md` — `--no-jev-account` attestation behind §5.1.
- `routing-detail-lifecycle-terminal.md` — disabled lifecycle, `--complete-child`, terminal
  authority, D18/composition/placement.
- `routing-detail-reason-codes.md` — reason-code catalogue by layer.
