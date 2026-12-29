# img2threejs — unreleased build detail

Detail behind the Unreleased section of `CHANGELOG.md`: the textured
profile, native character, composition and routed children, the planned
Character Split, the internal Jev decision foundation, and npm CLI 0.3.0.
Core 2.5.0 and the routing/Jev/consent work are in
`CHANGELOG-unreleased-detail.md`. Open this when implementing or reviewing
any path named here; the main changelog carries the summary and the
standing limits.

## Textured profile (earlier unreleased)

- `textured` build profile and `forge/textured/` (inspect, normalize, render,
  sheet, generate, likeness, decide, deliver): a reference image becomes a
  generated, textured GLB, cleaned and rendered with bpy, measured with a Jev
  likeness loop (consent-gated, budgeted, never printing keys; no-account mode
  journals `model:<id>`), with up to four generations. It is the default for
  `forge/state.py init` when a generator MCP tool is configured; procedural
  profiles are an explicit opt-in (`--profile generic|<domain>` or
  `procedural-*`). Routing and plugin ownership are unchanged; `SKILL.md` and
  README describe the textured product; `docs/TEXTURED.md` is the contract.
  Tests that start a procedural run through `state.py init` now pass
  `--profile generic`; the degraded `--profile` choice set is
  `generic,textured,procedural-generic`. Not done: no generator call is made
  by this repository (the host's MCP tool is an agent step), no rig/LOD, no
  live Jev run.
- Hardening: the Jev plugin pin covers every `REQUIRED_PROVIDER_FILES` entry
  (no-follow reads, verified bytes staged privately and run from the copy,
  scrubbed child environment); `generate.py` takes the generation cap only
  from workflow state (`--max-generations` can only lower it), refuses
  `--overwrite` once a likeness or decision exists, and archives replaced
  receipts as `superseded-K.json` so credit totals are append-only;
  `generate.json` asset paths must resolve inside `gen-N/` (inspect,
  normalize); docs name `--domain animated-character` for the rig track and
  `state.py init` says when a domain adds no rig rows.
- Three gaps closed: `generate.py record` fails closed on the generation cap
  (missing, unreadable or invalid state, or `textured.maxGenerations` outside
  1..8 or non-int, refuses recording; workflow validation enforces the same
  range); inspect and normalize share one `require_contained_model` check
  refusing a `.gltf`/`.glb`/`.obj`/`.mtl` whose external buffers, textures or
  material libraries are absolute, `..`, `file:`/`http(s):` or resolve
  (symlinks followed) outside `gen-N/` (binary FBX is not parsed); credit
  totals enumerate every `superseded-*.json` so a missing archive number
  cannot hide receipts.
- Textured likeness is bound to the complete
  generated/inspected/normalized/rendered/reference/sheet hash chain and
  judged receipts are immutable. Model answers require a live v2
  run/reference/generation/model grant; they cannot replace Jev verdicts or
  declare an outage. `decide` and delivery revalidate every binding; `--gen`
  cannot bypass acceptance. Render copy inputs are confined and
  collision-free; delivery stages first and restores the prior final on
  activation failure.
- Superseded generation attempts count against the original canonical
  workspace cap; duplicate historical inputs and cap increases are refused.
  Legacy textured receipts without cap/hash authority fail closed for explicit
  owner reconciliation; procedural sculpt specs are unchanged. OBJ material
  references are checked regardless of filename extension.

## Native character, composition and routed children (earlier unreleased)

- Unsafe native state locks (symlinks, non-regular files, multiple links or
  the controller lock's device/inode) are rejected with `state-lock-unsafe`.
  Nonblocking acquisition retries for at most 10 seconds before
  `state-lock-timeout`; either refusal publishes nothing and releases the
  controller lock.
- Opt-in `native-character-v1` routed child: `OwnerProfile.workflow` is only a
  claim, and `RouteParent` creates the native checklist and `native-plan.json`
  solely when the host `AggregateAuthority.approve_native_character` (new,
  additive; default rejects) approves the exact
  workflow/profile/provider/subject/revision/crop, re-checked on resume and
  before any write. `forge/next.py --state` resolves such a child's pass only
  through the host `NativePolicy` callbacks with live authorization (never
  sculpt synchronization, budgets preserved); completion still needs
  journal-verified lifecycle receipts and independent terminal verification.
  No production authority ships here, and sculpt children are unchanged.
- Native hardening: native-ness is cross-checked against the parent
  descriptor, plan artifact and native rows so a deleted or altered
  `routeChild.workflow` fails closed; `--excluded-root` and the policy module
  are canonicalised before comparison; the policy pin and run are verified
  before any journal write; native completion re-reads the authorised plan and
  state under the lease before publishing and requires every setup row `done`.
- Remaining native review findings closed: native-ness is read only from the
  explicit `workflow` claim in the child and the parent descriptor, never from
  the `native-plan.json` file name or checklist ids, so a standalone sculpt
  spec with that name behaves exactly as before; a skipped `repair-decision`
  completes a native child only when its evidence resolves to a
  journal-verified, passing `quality-review` receipt; native pass publication
  runs inside an exclusive `fcntl.flock` critical section beside the state
  (read, verify, authorize, write, rename), re-reads state under the lock, and
  aborts without publishing if the plan or state drifted. Where `flock` is
  unavailable only the pre-rename drift check remains. A writer who erases
  every native claim in both child and parent state is still not detected
  (review P1-1, owner design decision; recorded as an expected-failure test).
- Routing questions v3 separate typed object localization from route
  selection, expose the full current inventory, and keep valid absence as
  reconciliation data. File-backed second-proposal inputs are pinned into
  routing identity and proof verification; all existing routing and crop gates
  remain unchanged.
- Child completion accepts a skipped repair only after journal-backed
  lifecycle verification proves passing quality; every other required native,
  final and rig gate remains mandatory.
- Isolated 44-case routing-v3 repair regression: derived-owner accuracy 26/50
  and human Box recall 46/60, below both promotion floors. The campaign
  charged 334,113 ledger tokens across 129 completed durable attempts; 44
  consents were revoked. No threshold calibration, fresh held-out quality,
  native delivery or release qualification is inferred.
- Composition gate checks re-hash the current scene module and recorded input
  files before assessing supplied measurements; they do not authenticate the
  manifest or measurement producers. Composition distinguishes group-scoped
  `capability-unavailable` from run-wide Jev outages when validating fallback
  placements. Invalid composition artifacts return structured JSON refusals
  instead of uncaught exceptions. Parent `forge/next.py --state` prints a
  runnable command to inspect the first pending routed child from its own
  workspace. Repeated routed instances share their leader's child; completion
  requires the leader artifact to name the exact group and owner route. Routed
  parent status reports never load or synchronize an unrelated sculpt spec.
  Composition resolves artifact file paths relative to each child manifest,
  matching child terminal validation. An offline compose-request command joins
  parent child descriptors to supplied placement evidence; it does not
  authenticate producers or approve delivery.
- The routed four-group decision lifecycle is documented in
  `grimoire/intake/routing.md`, with one mandatory decision-lifecycle entry in
  `SKILL.md`: the four decision groups and typed edges (routing, build
  strategy, quality review, repair); candidate enumeration and eligibility;
  per-object children, revisions and the parent checklist; login, four-purpose
  consent and the single shared token budget; the host-model fallback and its
  proven-outage rule; the explicit-2D rule; terminal artifact ownership
  (`ownerRoute`, `ownedObjectIds`, `excludeComponents`); and the reason codes
  a caller can observe.
- Routing is advisory and base-owned. A provider answer (Jev or a
  host-approved model fallback) can only choose among candidates the base
  already admitted and never grants acceptance. Pixi2D is reached only by an
  explicit 2D request (`--expected-output 2d`); a 3D request is never
  downgraded to it.
- Routed-child `forge/decision.py` boundaries and
  `forge/terminal.py prepare|consult`, with separately pinned host policy,
  immutable candidate receipts and verified completion through
  `route.py --complete-child`. Routing guidance is reconciled with conditional
  native/Pixi/CS2 authorities, actual placement/measurement producers and the
  explicitly selected OMP adapter; landed commands and narrow runtime
  observations do not establish integrated terminal, held-out-corpus or
  release qualification.
- Optional host model fallback through paired `--fallback-command PATH` and
  `--fallback-sha256 HEX`. The host-named program is re-verified before/after
  use and consulted only after journalled Jev unavailability/request failure
  or an authenticated explicit refusal — never a valid Jev answer.
  Image-capable fallback receives projected JSON plus only bound PNG/JPEG
  copies through a private pinned manifest and requires fresh exact
  program-digest approval; declining Jev alone enrolls no other program. File
  pins cover only the named program, not its interpreter/imports, and this is
  not a sandbox.
- Semantic repair closes around journal-authenticated before/after quality,
  exact host-admitted physical capture configuration and frozen
  improvement/regression criteria; deterministic hard-gate blocks are
  journalled without fabricating visual review. Only repair starts count
  against correction ceilings, and terminal quality must still pass. CS2
  terminal approval also pins the complete host-reviewed browser bundle, not
  just its executable.
- Post-repair `quality` operation `trial` is exposed only for a journal-begun
  successor; repair finish consumes its stored review without prematurely
  advancing canonical quality or the incumbent. Native setup-scoped workflows
  preserve their pass sentinel while the actual native resolver still
  validates the requested pass. Fallback deadlines cover preflight and
  supervised descendants.
- A complete host-approved harness pin bundle allows decision-only routing;
  partial bundles still refuse before journal creation, and no child is
  created without `--create-children`.
- The routed plugins (`interior`, `character`, `cs2`, `pixi2d`, `jev`) are
  described in the README and `docs/PLUGINS.md`: what each adds, its output
  kind and the advisory boundary.
- Qualification remains limited: no real-image held-out quality, general
  Blender export parity, live Jev delivery or end-to-end scene/release
  acceptance is claimed. Narrow observed character parity, reviewed Pixi
  replay and nonprivate OMP transport results are distinguished from per-child
  semantic/terminal gates and independent scene acceptance in
  `grimoire/intake/routing.md`.
- The routed-child rules (login, consent, explicit 2D, `--create-children`,
  `--complete-child`, progress-not-delivery) live in
  `grimoire/intake/routing.md`, not in `SKILL.md`; `SKILL.md`'s `Left and
  right` and `Hair` sections are condensed pointers to `grimoire/scripts.md`
  and `docs/HAIR_PIPELINE.md`.
- Routed interior children use the native interior workflow and an explicit
  component-exclusion step instead of the generic sculpt checklist. Native
  evidence and terminal acceptance remain independently gated. They receive
  sorted `routeChild.excludedObjectIds` from the authenticated aggregate;
  each excluded object ID must also be its intake component identity and
  Blender component tag, with no label mapping inferred. Completion
  independently rederives the list and rejects missing, malformed or stale
  admitted intake/spec exclusions before terminal verification. Multiple
  interior containers are refused; other child profiles and independent
  native/visual authority gates are unchanged. Each interior artifact's owner
  route and owned object IDs are validated against its verified child
  descriptor before terminal review.
- `--complete-child` revalidates the saved route and terminal gates without
  rerouting or a new model call.

## Planned: the Character Split

The base `character` domain joins `plugin-character`, so the base names no
domain and the v2.0 plugin split closes. This is planned, not done: the
in-repo `character` domain still exists (see the 2.0.0 known limit in the
release history).

- The in-repo `character` domain is to be removed; `plugin-character`
  (already serving `animated-character`) will carry the full character
  workflow — anatomy, hair, materials, Stage R rig and animation.
- The seam is to be hardened: pass-id enforcement at the validation site, the
  inbound base-to-plugin import broken, and a contract clause forbidding the
  base from importing plugin code.
- Acceptance rule: the character build keeps emitting the same Three.js output
  for the same input across the move. The partition of every
  character/rig-named line as base mechanism or domain content is written down
  *before* any file moves.

## Jev decision foundation (internal, earlier unreleased)

- A standard-library shared controller for routing, build strategy, quality
  review and repair: evidence/revision-bound decisions, explicit login
  suspension and unavailable-provider fallback, durable leases/journals, token
  reservations and single-successor trial recovery.
- Deterministic supplied-report quality/regression checks and an offline
  benchmark CLI that keeps missing evidence unevaluated and never qualifies
  real-image fidelity from protocol fixtures.
- Independently versioned scene checks for bound supplied measurements,
  including object coverage, contact, scale, interpenetration, silhouette and
  interior difference. These do not produce measurements or independently
  authorise delivery.
- These are internal foundation APIs. Automatic profile selection, plugin
  adapters, pass hooks, scene composition and live Jev qualification are not
  implied by these modules or their tests.

## npm CLI 0.3.0 — unreleased

- The npm tarball also ships the browser mesh exporters
  (`runtime/scripts/export_mesh_geometry.mjs`, `export_mesh_buffers.mjs` and
  their shared `mesh_export.mjs`), as `package.json` has listed since #205.
  0.2.0 shipped `bin/img2threejs.mjs` only. The installer itself is unchanged
  and still installs the latest GitHub Release.
- A daily `download-stats` workflow records npm downloads, git clones and
  views, release asset downloads, stars and forks on the `download-stats`
  branch, so all-time totals outlive GitHub's 14-day traffic window. README
  badges read its totals.
