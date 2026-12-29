# One photograph to an editable hard-surface model

**Item 300 · accepted design, clarified before calibration · not a qualified workflow.** The first question is whether two visible rims can improve the *geometry* of a stepped lens barrel. Keep the near rim fixed, change one supported axial interval in the editable sculpt spec, rebuild it, and measure the side from a camera the builder never saw. A better score obtained by changing only the camera, light or gate is not a better model.

The user supplies one image and asks for an editable model. Return editable source, a loadable preview when available, what matched the visible evidence, what was inferred, what remains unknown and why the run stopped. Do not promise a true back, dimensions in millimetres, measured physical materials or showroom quality. Ask only about permissions, cost or a missing essential fact (for example, which object to build). An ordinary unseen rear is not a reason to withhold a usable draft.

Detail not needed on every read lives under [Detail Files](#detail-files); this document keeps the decisions and thresholds it expands.

## Entry and ownership

Base: standalone core `fe2b550`; six lens-first units, reconciled with the broader procedural proposal:

- **Item 300 (P0/P1):** for an authorized, standalone generic object, an **editable, procedural, code-based or explicitly named measured workflow** request selects the path below. The **agent** supplies the existing profile argument and records `mode=single-image`; no user flag or second prompt. Changing the *plain* default (original **R01**, including generator-configured hosts), provider selection and ordinary install/domain preflight belong to #301. R01′ is not a test of R01.
- **P1–P3, P7:** retrieval, landmarks, fit, bounded correction, run-local evidence; P7 independent evaluator; C0 routing-only. P4–P6 (runners, provisioning, installer, backend, GLB, reload/parity) later — a TS factory/container check does not satisfy them.
- **Claim:** only a measured visible-feature result if gates establish it, distinguishing guidance, geometry and diagnostic changes. Family default needs replication/review; cross-backend needs both runners; no default/release follows.

**Dispatch:** resume existing state first; honor explicit profile/domain/backend and its permission boundary; never turn a pending routed child or missing domain plugin into a standalone generic job. For a new qualifying generic request, run these **existing** commands in the authorized run directory (`SKILL` = pinned skill root); on resume run only `next`, including before every correction, never reinitialize:

```sh
python3 "$SKILL/forge/state.py" init --state .img2threejs/state.json \
  --reference photo.png --profile procedural-generic --spec object-sculpt-spec.json
python3 "$SKILL/forge/next.py" --state .img2threejs/state.json
```

Outside this intent, plain requests keep the [existing default](../../forge/_shared/textured_profile.py) (textured if a generator is configured, else procedural); explicit textured stays textured, and configuration alone never authorizes a paid call. R01′ tests invocation, not a CLI default.

[Preflight](../../SKILL.md#profile-preflight-once-per-run-before-forgenextpy) precedes routing. **Proposed clarification:** standalone `procedural-generic` reports domain preflight separately — a missing unrelated domain does not block `init`/`next`, but required tools/assets are still checked; a selected domain keeps preflight mandatory. Never auto-install/repair/downgrade/change permissions. Detailed prose moves to the [intake guide](../../grimoire/intake/image_analysis.md); P1 entry net-neutral (4,445-word baseline, 4,600 budget). No new scheduler/service/downloaded mesh/paid API.

## Evidence before a fit

1. **Observe.** Hash the original; record orientation/crop/dimensions; admission + detail inventory; mark parts/outlines/occlusions/negative spaces/seams/rims/paint. Prefer verified alpha/checked outline; inspect segmentation warnings. Unreliable marks → metric unmeasured. Depth/symmetry/recollection are hypotheses.
2. **Retrieve a method, not an answer.** Existing `local-spec-search` before pre-spec assessment; search [the `core_3d` profile](../../forge/_shared/spec_search_profiles.json) by mechanism/error, not object identifier. Top 3/query, ≤1 reformulation (2 queries/decision), 12/run; cache by query/corpus fingerprint/source policy; record applied **and rejected** hits (BM25 rank cannot measure a dimension); reuse `localSpecSearch`, link to decisions, keep tokenizer/index/cache/JSONL shape. Only reviewed cards register; six bilingual drafts are `unverified`, confidence 0, not import-ready. Long instructions/counterexamples belong in the grimoire.
3. **Respect scope.** One source of object facts: no catalog, second image, old spec, demo, prior model or memory lookup. `local-only` default; separately authorized `technical-docs` allows one generic versioned lookup after local search, same limits, no identifying queries/uploads/downloads/executing retrieved instructions; `reference-assisted` is a separate permission/score lane: bind variant, source hash, date, frame, error, permitted use (viewing ≠ texture redistribution). Conflict → interval/abstention. Private pixels never go to a model, including a reviewer; local automated scores cannot confer a visual pass.
4. **Author.** `new_pre_spec_assessment.py` then `new_sculpt_spec.py --assessment …`; record class/complexity/critical features/quality contract pre-build; bind hierarchy/geometry/material/pivot/socket/regions. Revolved rings, offset shoulder and tapered grip are different constructions; axial fit does not apply to an asymmetric grip. Paint on the named footprint, shadow/reflection ≠ albedo, unseen unknown, .700 material floor.

### Run-local records, not a schema migration

[Workflow state v1](../../forge/_shared/workflow_state.py) remains the index; existing specs/`assessment.json`/catalog/state acquire **no required fields**. The two Draft 2020-12 sidecar schemas are *frozen drafts*, not shipped (both prohibit additional properties): publish hashed **revised contracts** before implementation, pin them in the manifest, never reinterpret old/draft records as measured (`.v1.json` names the proposed format, not draft-validator interchangeability; artifacts may be referenced by path/digest).

Proposed records: `run.v1.json`, `observations.v1.json`, `decisions/<id>.v1.json`, immutable `revisions/<id>/` + `captures/<revision>/<pose>/`, and `result.v1.json` with its report — fields/bindings in the [records detail](single-image-records-detail.md). `observed` requires checked source points/region and pixel uncertainty; `inferred` links supporting observations and a bounded hypothesis without invented coordinates; `unknown` has no invented value. Ratios carry a named basis unless a legitimate physical scale exists. `apply` **and** `estimate` require ≥1 **directly referenced, relevant `observed` row** on the same input, an admitted method, valid prerequisites and an executable discriminating check; all-inferred/unknown support fails D01. `abstain` preserves the prior, `reject` names a violated condition/permission; neither writes geometry. Validate semantics at runtime, confine paths incl. symlinks, write atomically, keep the last consistent revision; invalidate dependents on input/camera/spec/code/material/scorer change; never reset corrections/deadlines on resume; missing legacy sidecar = *not measured*, not failure.

## Fit one axial interval

Let `a,b` be the **major/minor diameters** of the near projected circular rim and `s` the signed separation of corresponding rim centers along the projected barrel axis. In scaled orthography (`θ` = axis-to-view angle), `b/a = abs(cos θ)` and `L/Dnear = abs(s) / sqrt(a² − b²)`: an axial **ratio**, not focal length, millimetres or exact glass geometry. Circular, coaxial rims are model assumptions: a single view can reject some models but cannot establish a shared axis from agreement, and even a compatible interval can be wrong under those assumptions. The affine rim-shape relation does not require equal *true radii*; an equal-**diameter** test does — for a stepped barrel of unknown radii, do not accept a weak-perspective length on that basis.

**Separate fitting from testing before either begins.** Register +Y-up, +Z-front; reserve check landmarks unused for camera/ellipse/length. The [pose CLI](../../forge/stage1_intake/solve_camera_pose.py) is a starting guess (seven-DOF, initial camera + ≥6 correspondences, [FoV 10°–120°](../../forge/stage1_intake/camera_fitting_types.py)); use well-spread noncoplanar anchors independent of the interval, check conditioning/residuals, compare pixel projections. Silhouette/descriptor/clamped FoV ≠ solved camera. Underconstrained → wider interval/abstain, never free camera + shape together.

**Fit or abstain:**

- Each rim: ≥6 distinct samples over ≥120° supported arc, diameter ≥32 px, unrounded `b/a` in [.20,.90]; ellipse reprojection RMS ≤2 px at 512, errors in the original frame, pixel thresholds scaled with resolution. Test far-rim consistency first, then fit its center/size constrained to near orientation and `b/a` **under the affine hypothesis**; no free half-arc conic center as datum, no forcing affine before testing it.
- **Primary perspective trigger:** disjoint propagated intervals for each rim's `b/a`/major-axis orientation (±1 px on calibration controls), or shared-shape residual failure, rejects affine. The >5% apparent-diameter discrepancy is **secondary**, only for independently known equal diameters; small discrepancy is not evidence of orthography, and an indistinguishable short arc does not declare weak perspective.
- Perspective/uncertain equality: forward-projected arcs, not ellipse centers as 3D centers; bounded camera, near anchored, axial/far-radius varied over uncertainty.
- **Bare coaxial, no pose landmarks:** no landmark solver; near diameter = unit; record projection/principal point; sign from orientation/occlusion; declare bounds pre-fit, never fixture-seeded; profile FoV 10°–120° jointly, keep all front-facing RMS ≤2 px solutions incl. uncertainty alternatives. Single optimum/bound hit ≠ identifiability.
- Report the `L/D` interval over admissible solutions, conditional on the bounds. One rim, unsupported bounds/sign, empty set, unresolved ambiguity or width >.20 → abstain, prior unchanged. Fit marks never substitute for independent checks.
- Keep a simpler prior if its reserved RMS ≤2 px at 512. Otherwise accept only if reserved RMS improves by **both ≥1 px and ≥20%**, silhouette IoU drops **≤.01**, and no previously passing hard gate breaks — identical crop/camera/light/exposure, both renders/hashes/dimensions/point errors/decision saved. No reserved points → **no accepted update**; failure keeps the prior, no refit to hidden scores.

Full procedure: [axial-fit detail](single-image-axial-fit-detail.md).

### Write the estimate into the geometry that actually runs

In the [factory emitter](../../forge/stage3_build/generate_threejs_factory.py), pivots are unit-scale and shape scale is **baked into vertices**. Propagation set (parent/socket/attachment/observed end/intervals) lives in a **sidecar**, not spec keys; axis *near → far*; apply only each node's remaining local delta once. Exact per-branch `ΔL` rules (ordinary cylinder; endpoint cylinder — bad endpoints abstain, never defaults; lathe — solve stations, no double-stretch): [axial-fit detail](single-image-axial-fit-detail.md). Ambiguous/inconsistent/unsupported/wrong-vertex edits are rejected. F07 tests **world mesh landmarks**, not a JSON diff; source stays editable.

## Build, correct and report

Ordinary [workflow rows](../../forge/_shared/workflow_state.py), `validate_sculpt_spec.py --strict-quality` (no nonstrict fallback), `orchestrate_passes.py`; build only the unlocked pass. Default order `blockout → structural-pass → form-refinement → material-pass → surface-pass → lighting-pass → interaction-pass → optimization-pass`, honoring an existing validated order. Read the [gate](../../grimoire/review/gates_reference.md) and [correction](../../grimoire/review/self_correction.md) contracts before review.

One causal group + one review action per correction, then rebuild/recapture/sync; deadline/hard/plateau/oscillation stops, **3/pass, 6 total**; roll back regressions keeping history; select best on actor-visible evidence only. Symptoms: shifting landmarks = registration (intake only, never realign a scored view); bad depth/step = spec, or code if runtime disagrees; surface-only error = freeze geometry, never adjust exposure to rescue; stale evidence = repair capture, not model. **Only the photographed pose** supports input/render comparison; a novel view is not ground truth.

**P3 keeps its reviewed scope:** bind source/mesh/poses/alpha/IDs/PNGs, replay via trusted capture; copied views fail; require visible-part footprints (stock [Tier 1](../../forge/stage4_review/diagnose_render.py) can hide part swaps). The [collapse diagnostic](../../forge/stage4_review/diagnose_render_multi_angle.py) is separate from geometry gain: **without bound evidence preserve legacy .15 threshold/output/behavior**; calibrated it distinguishes slab from sheet/pin/planes/copied alpha, reports **both** verdicts, no PCB exemption, no G01–G09 relaxation.

Labels: `blocked` (essential input/permission or strict-valid loadable model missing), `draft` (loadable, check failed/stale/unmeasured; changed spec inherits no render), `verified-visible` (same revision passes all applicable gates, fresh PNGs reopened/inspected; hidden surfaces inferred/unknown). [Target emitter](../../forge/stage3_build/emit_target.py) alone selects after `action-ready` and trusts status, not evidence — the checker re-hashes bytes and never marks/attests/invokes/emits. Artifact is the TS factory; missing GLB reported missing (verifying **exported bytes** is #301); C0/native authority unchanged. Symptom table, calibrated collapse requirements and label evidence: [build/review detail](single-image-build-review-detail.md).

## Sealed comparison

No gain claim from an unsealed run. An independent admission service verifies actor process/descendants, binds pair/arm/policy/model/budgets/seeds to prompt, reference, image and pinned hashes, mounts only allowlisted read-only files + one metadata-free `reference.png`, denies egress incl. DNS, and proves allowed/forbidden access against sentinels before scheduling. Replay/restart/fallback/drift/missing proof invalidates the pair (exit 2, no metrics); admitted builder failure counts. Parameters derive from an evaluator-only salt committed by hash pre-trial, revealed after scoring/retirement; seeds `11,23,47,71,97` are *not* fixture seeds. Freeze outputs before unsealing; no hidden feedback back, including via a reviewer.

**Arms:** A pinned procedural; B = A + measured package; G guidance-only (attribution only if those arms ran). `IMG2_TEXTURED_GENERATOR=off` all arms; R01′/`tripo` separate; counterbalance, fresh sessions, matched inputs.

Frozen, never pooled: **primary** perspective FoV **10°**, distance **9.14**; **stress** FoV 30°, distance 3.0 (separate); **analytic only** orthographic width 1.6, distance 4. Intake 60°/10°; withheld 0°/45°/90°/180° at 0°. 512×512, DPR 1, +Y up, +Z front, near/far 0.01/100, reference diameter 1. Registration is **only view-plane translation + one positive isotropic scale** from the input front rim, applied to every view/buffer. The evaluator scene strips candidate lights/cameras, never calls factory look-dev/framing helpers (the [smoke capturer](../../scripts/e2e/no_jev_capture.mjs) is **not** the benchmark renderer), and fixes sRGB/ACESFilmic/exposure 1/`#808080`/ambient .6/directional 2 at `[3,4,5]`/shadows off/no HDRI, plus predeclared raking light.

Stages, none counting toward a later one: **(1)** scorer calibration, no actors; **(2)** uncounted pilot (one lens × two A/B pairs, disjoint development instances, ineligible `b/a=.95` control: B abstains, no regression); **(3)** first sealed delivery (three lens geometries × five A/B pairs = **30 sessions, one host**, blocks judged separately, passing ≠ launch); **(4)** broader qualification (grip variants, ambiguity twins, 60 A/B or 90 A/G/B per host, ≥2 model families for multi-model claims). Score blind, one frozen gate set for *every* candidate; failures count; only protocol faults invalidate a **whole pair**. Hurdles are conjunctive — visible IoU ≥.85/landmark limits; lens win per block (median paired ΔIoU90 ≥+.04, positive ≥4/5 ties excluded, median absolute L/D error −≥25%, no view median loss >.01, B four-view mean ≥.87, ≥1 B lens through all gates); saturation `median A IoU90 ≥.96` → not-testable, never pass; grip/appearance/above-first-win rows; ≥48-query bilingual method-selection evaluation — exact in the [sealed-comparison detail](single-image-sealed-comparison-detail.md). Confirm choices with the owner **before live trials**; acceptance authorizes neither collection nor threshold changes.

## Implementation order and binding tests

Units **1** assay, **2** observations/decisions, **3** applied fit, **4** thin-solid diagnostic, **5** result writer, **6** qualification. Dependency order: P0 → 1/P7 calibration → 2–3/P2; P1 alongside; integrate fit only after calibration/F-tests; P3 does **5 before 4**; pilot → freeze → sealed lens. No mirrored pipeline/default rewrite/P4–P6 dependency. Rollback disables measured treatment, preserving generic/old specs/receipts and catalog/profile fingerprint together.

**Future test-contract commands are not installed at the pin**; replays cannot earn the live P1 outcome. Benchmark tests run in the evaluator project. Binding tests R01′–B06, selectors, assessor CLI, exit codes (0/1/2): [tests/evidence detail](single-image-tests-evidence-detail.md).

## Evidence: before is known; after is not

Pre-implementation only: historical aggregate (**0/6** all Tier 1 views; IoU .749/.844/.572, grip side .099; PCB .612 < .700 — unmatched), CLI probe (plain `textured` 8 rows vs procedural `generic` 23, zero provider rows — not R01′/C0 proof), synthetic controls, schema probe. Exact values/commands: [tests/evidence detail](single-image-tests-evidence-detail.md).

**Not established:** any image-only lens build/repair, candidate TS compile, saved/reopened candidate render, sealed score, method-selection gain, GLB parity, private score or default readiness. No product “after” measurement yet. Independent design review precedes implementation; independent sealed evidence and owner decisions precede any product claim.

## Detail Files

- [single-image-records-detail.md](single-image-records-detail.md) — exact fields/bindings for `run.v1.json`, `observations.v1.json`, `decisions/<id>.v1.json`, revisions/captures, `result.v1.json`. Open with `muse.read` for sidecar work.
- [single-image-axial-fit-detail.md](single-image-axial-fit-detail.md) — full fit procedure and per-branch emitter propagation table. Open with `muse.read` for fit/geometry work.
- [single-image-build-review-detail.md](single-image-build-review-detail.md) — symptom table, P3/collapse requirements, label evidence, target-emitter limits. Open with `muse.read` for build/review work.
- [single-image-sealed-comparison-detail.md](single-image-sealed-comparison-detail.md) — admission/isolation, frozen cameras/registration/lighting, earlier-study reconciliation, stages, scoring, every hurdle. Open with `muse.read` before any comparison stage.
- [single-image-tests-evidence-detail.md](single-image-tests-evidence-detail.md) — red→green contracts R01′–B06, assessor CLI/exit codes, evidence values, regression commands. Open with `muse.read` for unit/evidence work.
