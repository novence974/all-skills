# Changelog

All notable changes to **img2threejs** are documented here, in
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format; the project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
Skill versions and npm CLI versions are independent. Release publication
occurs only from an approved annotated version tag; merging a pull request
never changes the version or creates a release. GitHub Releases are the
canonical changelog from the governed `v1.4.3` tag onward.

This file is the current summary. The full notes behind it live in the detail
files listed at the end; open them before implementing or reviewing a path
named here.

## [Unreleased]

### 2.5.0 — Editable procedural details

Core version is `2.5.0` in the skill, README badge and new routing records.

- One-image procedural entry: `SKILL.md` and the README lead with it (#209).
  An editable, procedural or code request for one standalone generic object
  routes to `--profile procedural-generic`, choosing construction per part
  without jargon and delivering editable source with unseen details labelled
  inferred or unknown. Plain default and provider selection are unchanged, and
  this entry makes no provider calls. Standalone generic spec authoring no
  longer asks for a domain augmentation (#210); the detail guide's
  missing-augmentation workaround applies only to release 2.0.1.
- Object facts come from one image; additional references need separate
  permission and reporting. Lookup is local-only by default; permitted generic
  technical docs need recorded permission and a source receipt (URL, version,
  access time, content hash). Six bilingual method cards
  (`core.procedural.*`, `inferred`, confidence 0.5) in bundled `core_3d` serve
  manual decisions, not object evidence. Retrieval limits (3 hits, 2 queries
  per decision, 12 new queries per run with one reserved for assessment) and
  the plain run note are operator instructions, not enforced by tools.
- The private measure-only lane is set before any read: approved local tools
  only, no image reader, model vision, crops, pixel logs or network; missing
  tools leave checks `unmeasured`. Guide commands use the quoted skill root
  (`"$SKILL/forge/..."`, `"$SKILL/runtime/..."`).
- Editable models follow
  [detail construction](grimoire/build/detail_construction.md) (stepped hollow
  rims, asymmetric plates with real cutouts, phased radial details) and the
  [construction studies](grimoire/build/studies/README.md), used at detail
  inventory for those cues, changing sections or joined hard and soft forms.
  #209 added the manual clean-setup check, `forge/stage2_spec/detail_shapes.py`
  and the study modules, and changed no default, resolver, gate or existing
  workflow script. The manual example's exit 0 covers only selected domains
  and does not certify the installation; its exit-1 absence check (both plugin
  roots absent) is not a prerequisite for the agent entry.
- Measurement honesty: manual fastener registration compares centres and axes
  against an independent datum, not mating fit; proximity does not verify
  seating, and no bundled registration or sweep verifier ships. Static samples
  do not establish continuous clearance or motion, flush contact can be
  flagged, reported depth is a bounding-box estimate, and the legacy 0.15
  whole-view collapse ratio can flag a real thin plate. A loadable model with
  a failed required gate is `draft`; no side-wall discriminator ships. No
  threshold or gate behaviour changed, and no live agent choice or
  reconstruction quality is claimed.

### Earlier unreleased work

- **Routing is advisory and base-owned, and the integration release is
  routing-only.**
  Ordinary routing uses local host-model questions by default
  (`--decider model`); explicit `--decider jev` retains paid-call consent and
  release pins, and default preflight excludes Jev. A provider answer can only
  choose among candidates the base already admitted and never grants
  acceptance. Integrated build, consultation and completion are refused
  (`routing-only`, exit 3); only route decisions and pending children
  (`--create-children`) are created, and no production lifecycle policy ships.
  Pixi2D is reached only by an explicit 2D request (`--expected-output 2d`); a
  3D request is never downgraded to it. The four-group decision lifecycle
  (routing, build strategy, quality review, repair), consent, shared token
  budget, explicit-2D rule and terminal ownership live in
  `grimoire/intake/routing.md`.
- **Consent and accounting fail closed.** Executable outage fallback is
  refused (`fallback-disabled`); neither outage nor Jev consent authorizes
  another image recipient, and the optional host fallback
  (`--fallback-command` + `--fallback-sha256`) runs only after journalled Jev
  unavailability or an authenticated explicit refusal, never a valid answer.
  Jev send receipts carry an exact 64000-token reservation; unknown sends
  cannot authorize fallback, and cached reuse never double-debits.
  Default-host usage is labelled honestly (`0/0` is unavailable/unverified,
  positive counts self-reported); ledger totals are not measured charges or an
  enforceable spend cap. Hard input refusals (`invalid-credential`,
  `request-too-large`, `credential-in-context`,
  `missing-placement-evidence`, `consent-busy`) are never dressed up as
  outages. Named host-model likeness review works without Jev, but user
  attestation is required even when a Jev key exists.
- **Textured profile.** `forge/textured/` turns a reference image into a
  generated, textured GLB (bpy clean/render, consent-gated Jev likeness loop,
  up to four generations) and is the `state.py init` default when a generator
  MCP tool is configured; procedural profiles are explicit opt-in.
  `docs/TEXTURED.md` is the contract. The repository makes no generator call
  itself, and there is no rig/LOD or live Jev run. Generation caps, contained
  asset paths inside `gen-N/`, append-only `superseded-K.json` credit receipts
  and the full hash chain binding likeness to delivery all fail closed.
- **Native character and composition.** `native-character-v1` is an opt-in
  routed child created only with host `AggregateAuthority` approval (default
  rejects); completion needs journal-verified lifecycle receipts and
  independent terminal verification, and no production authority ships. A
  writer who erases every native claim in both child and parent state is still
  not detected (review P1-1, owner design decision). Composition checks
  re-hash inputs but do not authenticate manifest or measurement producers,
  and the offline compose-request command does not approve delivery. Routed
  interior children use the native interior workflow with authenticated
  component exclusions; `--complete-child` revalidates without rerouting.
- **Qualification is limited.** No real-image held-out quality, general
  Blender export parity, live Jev delivery or end-to-end scene/release
  acceptance is claimed. The isolated 44-case routing-v3 repair regression
  scored derived-owner accuracy 26/50 and human Box recall 46/60, below both
  promotion floors; no threshold calibration or release qualification is
  inferred from it. The Jev decision foundation (controller, supplied-report
  checks, scene checks) is internal API only.
- **Planned: the Character Split.** The base `character` domain is to join
  `plugin-character` so the base names no domain, with the same Three.js
  output for the same input as the acceptance rule and the base/domain
  partition written before any file moves. Until then the in-repo `character`
  domain still exists and is not trusted for routing (routed character uses
  `animated-character`).

### npm CLI 0.3.0 — Unreleased

The tarball now also ships the browser mesh exporters
(`runtime/scripts/export_mesh_geometry.mjs`, `export_mesh_buffers.mjs`,
`mesh_export.mjs`); 0.2.0 shipped `bin/img2threejs.mjs` only. The installer is
unchanged and installs the latest GitHub Release. A daily `download-stats`
workflow records npm downloads, clones, views, release asset downloads, stars
and forks on the `download-stats` branch, past GitHub's 14-day traffic window.

## Released

### [2.0.1] — 2026-11-05

Ships the post-2.0.0 `SKILL.md` guidance so `npx img2threejs install` (latest
GitHub release, #186) can route to plugins; `forge/` and `grimoire/` unchanged
since 2.0.0. Profile preflight picks from what the image shows, lists
available profiles, never falls back to `generic` silently, and gives the
plugin install commands and waits. Release notes are generated from v2.0.0
(`previous-governed-tag`), not v1.4.3.

### npm CLI 0.2.0 — 2026-11-05

Without `--ref`, `install`/`update` resolve the latest GitHub Release instead
of a pinned `v2.0.0`; prerelease, SHA and branch redirect targets are refused.
A beta install ahead of latest stable is left alone, and plain `install` no
longer downgrades it. `docs/INSTALL.md` §4 maps each `doctor` state and exit
code to one update action. Known limits: Node's `fetch` ignores `HTTPS_PROXY`
(pass `--ref <tag>` behind a proxy), and Windows is not supported yet.

### npm CLI 0.1.1 / 0.1.0 — 2026-10-07

0.1.0 published the installer to npm (`latest` tag): pinned-tag/commit install
for Hermes, Claude Code, Codex and OpenCode hosts, one managed checkout per
commit, offline `--dry-run`, downgrade rejection. 0.1.1 added tag-driven
trusted publishing (`cli-vX.Y.Z`) without a stored npm write token. The
then-default skill `v2.0.0` was superseded by 0.2.0's latest-release lookup.

### [2.0.0] — 2026-09-05 — The Plugin Update

Breaking: `cs2` is served by `plugin-cs2` (harness >= 0.2.1) and
`animated-character` by `plugin-character` (harness >= 0.2.3); the in-repo
domain modules are removed, an absent plugin fails loud naming what is
available, and an in-flight workspace is refused while its provider is absent
and resumes unchanged on reinstall. Persisted checklists do not migrate —
re-init to adopt plugin steps. A domain is no longer inferred from the
target's name (`detect_cs2_intent` removed; declare `--cs2`/`--profile cs2`),
local-spec-search defaults to `core_3d`, `objectClass.cs2: true` became
`objectClass.domain: "<id>"`, and `weapon-v1.4` no longer requires a CS2
marker. Domains register by presence in `forge/_shared/domains/`; the base
holds no list of domain names. Rigging may only ADD: nine Stage R steps join
the `animated-character` checklist in enforced order (repair, freeze, bind,
parity, measure, gates), with `mesh_parity.py` freezing
position/normal/uv/index (not skin weights) and `glb_rig_reference.py` reading
the rig from the GLB itself. Known limit: the base still names the `character`
domain (see the planned Character Split above).

### [1.5.2] — 2026-08-25

A clip that exists is not a clip that plays. `forge/stage5_rig/` gained
executable clip measurement (`clip_features.py`, N = 25), the corrected loop
rule (`poseReturn ≤ 0.5°` and hip displacement `≤ 0.01H`; unmeasured is
`loop = None`, never `false`), proximity skin conditioning (holes 974 px →
287 px, creases ~16% worse — a stated trade, not to be "fixed" by disabling
it), gait/foot-slide gates, and the G1–G10 runner where an absent input
reports `unevaluated`, never a pass. §R4 limb bands are hip-relative; global
features stay world-space.

### [1.5.1] — 2026-08-22

Code-only skin/cloth material profiles, measured-bound multipart GLB labels
(semantic assignments provisional until render confirmation),
executed-geometry gates, one deduplicated reconstruction loop in `SKILL.md`,
and the SDF quad pass bounded on all three axes.

### [1.5.0] — 2026-08-12 — The Character Update

Supersedes the unreleased `1.4.4-beta` line and `v1.5-beta` tags; `1.4.4` was
never a stable release. A `RigSpec` is derived from the component tree (61
components, 49 bones for a generated humanoid) and bound as real
`SkinnedMesh` geometry, with geodesic skinning through the solid. Hair became
a five-stage subsystem (`docs/HAIR_PIPELINE.md`): scalp field, hair evidence,
`(u, v)`-bound roots, `standProud` clearance, and the hard `scalp_exposure`
bald-patch gate; the default tier is `shell`, and `plane-card`/`tube`/`box`
are rejected for hair. Left/right is the importable `CHARACTER_LEFT_SIGN`
constant (character's left is `+X`) with hard chirality gates. Review gained
interior difference (silhouette IoU alone scored a faceless model `0.8803`),
the Divine Eye fitting loop and geometry-integrity gates; materials gained a
blocking gate that never decides from colour alone. Build gained
`tapered-sweep`, SDF/subdivision, UV unwrap and decimation; workflow gained
the `.img2threejs/state.json` checklist, correction ceilings, and fail-closed
routing below confidence `0.82`. Standing limits: no
`hairProfile` → `componentTree` compiler, `scalp_exposure` does not measure
the shipped (runtime-displaced) geometry, lock-tier hair parameters and gate
thresholds are derived not measured, `BoneSpec.ik` is unpopulated, pose-sweep
gating is not implemented, and hair dynamics/strand hair are permanently out
of scope.

### [1.4.3] — 2026-07-30

Governed-tag release publication (see the head of this file). Its "accepted
current line is `1.4.x`" note is superseded. The separate "Invalid historical
record: 1.5.0 — not released" entry from the retired push-to-`main` automation
is not an accepted release or baseline; do not confuse it with the real 1.5.0.

### [1.4.1] — 2026-07-26

CS2 hardening: assembly coverage gate (`check_part_coverage.py`), a dedicated
Glock-18 pistol component tree (not knife topology), structure-first guidance
for named/explodable parts, strict review evidence (map-stripped blockout,
ordered pass credit, thickness/long-axis views), and Tier 1
geometry-integrity checks.

### [1.4.0] — 2026-07-25 — Weapon Pipeline

CS2 intake and provenance contract with an atomic `cs2-intake.json` hand-off,
bilingual BM25 knowledge search, family-specific reconstruction (knife
adapters, projected-texture baking), evidence-backed `cs2_review.py`, and a
projection-first finish workflow (de-lit crops by default, procedural finishes
only as a disclosed fallback). Divine Eye rescue requires objectness,
soft-fidelity and proportion evidence, not IoU alone.

### [1.3.0] — 2026-07-22

Quality & efficiency: input integrity, geometry-truth gates, the Divine Eye
deterministic ensemble (IoU/scale hard gates, soft signals, `probe` routing),
multi-angle self-consistency, texture-finish analysis, objectness, the
`ground-blade` primitive, reference-grounded gradient stops with
`blue-collapse` flagging, the `candy-coat` finish, CIEDE2000 colour math,
report-only colour signals until calibrated, `InstancedMesh` emission, and
dependency-free extrude cutouts. `forge/` is pure Python 3.10+ stdlib.

### [1.2.0] — 2026-07-21

Humanoid character generator: character/hybrid detection with an anatomy-aware
track, measured humanoid template, gated proportion-lock and feature-placement
passes, per-part materials and colour recipes, surface-topology classification,
Tier-1 diagnostics, hash caching, and real extrude/lathe/tube geometry.

### [1.1.0] — 2026-07-15

Detail-first analysis: a required `detailInventory` of identity-defining
micro-details, and a strict-quality gate blocking code generation until every
detail maps to a real component or material entry.

### [1.0.0] — 2026-07-15

Initial release: staged sculpt pipeline (blockout → structure → form →
material → lighting → interaction → optimization) with a visual gate per pass,
image suitability validation, `ObjectSculptSpec` authoring, side-by-side
render review, pivots/sockets/colliders, and code-only TypeScript + JSON
output with no binaries.

## Detail Files

- `CHANGELOG-unreleased-detail.md` — 2.5.0 procedural entry and measurement
  limits, plus routing/Jev consent and accounting. Open with `muse.read`
  before implementing or reviewing those paths.
- `CHANGELOG-unreleased-build-detail.md` — the textured profile,
  native-character, composition and routed-child rules, the planned Character
  Split, the internal Jev decision foundation, and npm CLI 0.3.0. Open with
  `muse.read` before implementing or reviewing those paths.
- `CHANGELOG-release-history.md` — npm CLI 0.2.0 to 0.1.0 and skill 2.0.1/2.0.0,
  including the plugin breaking changes and migration rules. Open with
  `muse.read` when one of those releases' behaviour matters.
- `CHANGELOG-release-history-character.md` — skill 1.5.2 to 1.5.0: rigging,
  hair, chirality and review gates, with thresholds, measured values and the
  limits stated at those releases. Open with `muse.read` when one of those
  rules matters.
- `CHANGELOG-release-history-early.md` — skill 1.4.3 to 1.0.0, the invalid
  historical 1.5.0 record, and the release links. Open with `muse.read` when
  an early release's behaviour or threshold matters.
