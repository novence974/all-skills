# Binding tests and evidence ledger — detail

The full test contracts and pre-implementation evidence behind [the main design](single-image-reconstruction.md). Open this when implementing a unit or checking what has actually been established.

## Implementation order and binding tests

The six original units remain: **1** independent assay; **2** original-image observations and run-local decisions; **3** applied and propagated fit; **4** optional thin-solid diagnostic; **5** truthful result writer; **6** qualification. Dependencies, not their numbers, set delivery order: P0 entry/compatibility → unit 1/P7 scorer calibration → units 2–3/P2 pure fits and geometry controls. P1 retrieval can proceed alongside this work; integrate the fit into the generic skill only after calibration and F-tests. For P3, do **5 before 4**. Then uncounted pilot → freeze seal → unit 6 first sealed lens run. No mirrored pipeline, default/profile rewrite or dependency on P4–P6 to start these design tests. Disable measured treatment for new runs to roll back; preserve explicit generic, old specs/state and immutable receipts. Roll back catalog/profile fingerprint together.

**Future commands below are test contracts, not commands installed at the pin.** Core tests replay recorded CLI calls and exercise the checker, emitter and result path. Only the P1 guidance and retrieval evaluation measures live intent: in matched fresh sessions compare observed choices on the same input, prompt, configuration and budgets across arms. A replay cannot earn that outcome. Run benchmark tests from the separate evaluator project. Each shell function selects one exact unittest case; a missing case must error, not discover zero tests:

```sh
entry() { python3 -B -m unittest -v "forge.tests.test_single_image_entry.Entry.$1"; }
decision() { python3 -B -m unittest -v "forge.tests.test_procedural_decisions.Decisions.$1"; }
fit() { python3 -B -m unittest -v "forge.tests.test_single_image_measure.Axial.$1"; }
result() { python3 -B -m unittest -v "forge.tests.test_single_image_result.Receipt.$1"; }
bench() { python3 -B -m unittest -v "tests.test_single_image_bench.Protocol.$1"; }
```

| ID / command | Binding red → green; retain the discriminating output |
|---|---|
| **R01′ (R01-prime)** `entry test_r01_prime` | Replay a recorded editable-request trace (argv and checklist rows) against the real CLI in clean HOME/IMG2_HOME, `IMG2_TEXTURED_GENERATOR=tripo`, no provider calls. Compare actual profile and rows to the trace. Negative: omit `--profile` and its value from the editable argv; `textured` and its provider rows must fail the editable contract. Positive: `init --profile procedural-generic` → `generic`, zero `forge/textured/*`/provider rows or calls. Plain `init` still selects `textured`. Domain preflight exits 1 on clean host; generic `init` and `next` succeed without installation; a requested missing domain stays blocked. |
| **R02** `entry test_r02` | Three independent controls: explicit textured stays textured without executing a provider; resume existing state via `next` with step/budget intact, re-`init` exits 2 without overwrite; on a real decided C0 parent `state.py mark` returns `routing-only`, exit 3, parent/child bytes unchanged, child pending. Wrong route, reset or write is red. |
| **D01** `decision test_d01` | A well-shaped `apply` (repeat for `estimate`) links only inferred/unknown rows or a method. Runtime rejects no observed support even though the old shape check permits all-inferred IDs. Green positive: admitted same-input observed marks, method, parameter and check resolve, bounds/units valid. Wrong source/hash, unusable arc or missing independent check cannot authorize a fit. |
| **F06** `fit test_f06` | Known public synthetic near D=1, far D=.8, L=.6, FoV 30°, distance 3, azimuth 60°, elevation 10°. `b/a` ≈.418/.568; treating weak `.531` as accepted is red. Reject affine, project at fixed perspective, recover `.6±.03` on independent points **or explicitly abstain** with prior intact. Separately, on an eligible bare two-rim development control with reserved checks, withhold truth from the fit: require `L/D` within ±.03 of truth and interval width ≤.20 across the admissible profile. Removing the far rim must instead preserve the prior. A per-case abstention is not a benchmark win. |
| **F07** `fit test_f07` | For ΔL=+.1, height-only shifts centered-cylinder ends −.05/+.05; height plus pivot position alone shifts valid endpoint-cylinder ends 0/0. Both fail. Measure rebuilt world vertices and child/socket anchors: along the rotated axis require near/far 0/+.1, near/far child 0/+.1, downstream sibling +.1 and unrelated part 0, all within `1e-6`, no transverse drift. Test ordinary scale precedence, solved lathe stations without double stretch and a valid endpoint edit. A cylinder with an attachment but missing or malformed endpoints must abstain with unchanged spec and anchors, never fall through to a height edit. |
| **F08** `fit test_f08` | Near-front `b/a=.95`: red if any axial update is admitted; green: explicit ineligible reason and byte-identical prior spec SHA-256. Ineligible-pose A/B control must not regress vs A. Also keep F01–05: `200,100,180` → initial 1.0392 only; `.195`, 119° or five points each reject; equal-D 6% discrepancy triggers perspective; 5→4.1 px or IoU −.011 rolls back; both ambiguous backs unknown. |
| **G10** `result test_g10` | Feed an all-done v1 state with nonexistent evidence → `blocked`; mutate a loadable spec after capture → `draft`, stale digest chain. Red if either gains `verified-visible`, a target or terminal authorization. Unchanged positive with genuine full evidence gets only its scoped label. Rehash artifacts; result writer never calls or bypasses `emit_target`. |
| **B04** `bench test_b04` | Inject evaluator module/symlink in the actor export or deliberately derive instance parameters from public sampling seeds → protocol invalid exit 2 **for both arms**, invalidate pair. Green control: isolated hashed export, no access, committed secret-key derivation independently reproduces the instance after scoring/retirement. |
| **B05** `bench test_b05` | L +30%, tilt to compensate at intake. No free rotation: log the allowed front-rim registration, wrong canonical axis and **IoU90 <.85** despite favorable intake; unchanged control passes. Red if optimizing pose hides the defect. |
| **B06** `bench test_b06` | Add a bright factory look-dev rig (including nested lights/camera) to otherwise identical geometry/materials. Compare both actual evaluator captures: ID mask and per-part ΔE unchanged at frozen exposure under the same lights; changed paint still changes ΔE. Red if the factory can set the scored lighting or exposure. |

Additional implementation checks: public K01–11 and sealed retrieval above; unit 4's paired plate/sheet/pin/planes, missing angle/hole and copied-alpha controls; stage-dependent build/review/rollback and legacy strict-spec replay. Future assessor CLI, run **only in evaluator isolation**, no public fixture seed arguments:

```sh
python3 single_image_bench.py calibrate --suite hard-surface-v1 --out "$CAL"
python3 single_image_bench.py prepare --stage pilot --out "$DEV_SEAL"
python3 single_image_bench.py prepare --stage sealed-lens --out "$SEAL"
# Between prepare and score: export the neutral input, run matched actors, freeze their outputs.
python3 single_image_bench.py score --seal "$SEAL" --stock "$A" --candidate "$B" --out "$REPORT"
```

Score exit 0 only for a valid, qualified stage; 1 for a valid negative/not-testable outcome; 2 for invalid protocol. Keep per-attempt outputs on all paths. Calibration and pilot success establish only the stated stage, not a product verdict.

## Evidence ledger: before is known; after is not

- **Historical aggregate, not a matched treatment comparison:** six emitted blockouts in eight sessions, **0/6** passed all four Tier 1 views. Reported mean IoUs: camera .749, lens .844, grip .572; grip side .099. PCB material .612 < .700. These prioritize the lens side and part evidence. Do not subtract them from a synthetic result. [Offline smoke](../../scripts/e2e/no_jev.py) replays an authored generic spec with `request-input`; it does not author a model from one image.
- **Fresh CLI probe on the pin:** configured generator, plain vs explicit procedural → `textured` (8 rows) vs `generic` (23 rows, zero textured/provider rows); explicit textured had 8 rows. Clean domain preflight exit 1, standalone generic `next` exit 0, re-init exit 2. A state carrying the route-decision guard returned `routing-only`/3 on `mark`. These are entry/guard observations, not a completed R01′ agent-intent test or real C0 trial.
- **Fresh synthetic optics, not photographs:** ideal `a=200,b=100,s=104` gives `.60044` vs a deliberately short `.35` (truth `.60`); `s=180` gives `1.03923`. At ±1 px on all three measurements, interval width was `.02355` for `a=200,b/a=.5` but `.27443` for `a=64,b/a=.9`: the latter fails despite meeting the pixel/ratio floors. In perspective, equal-D primary had ratios `.46768/.51744`, diameter ratio `1.03293`, weak L/D `.58121` (−3.13%); stepped stress `.41762/.56809`, diameter ratio `1.38725`, weak `.53121` (−11.46%). Forward projection with a **known** camera and near anchor recovered `.600` on these noise-free controls. With 16 known noncoplanar landmarks, the pinned solver's orthographic control stalled at FoV `10.00075°`, RMS `3.5119 px`; perspective truth `10°` gave `10.00030°`, RMS `.00014 px`, also reported `stalled`. Residuals distinguish the cases; a status string does not certify either fit.
- **Fresh synthetic geometry/registration:** measuring Three.js vertices in a rotated frame, height-only +.1 shifted near/far by `−.05/+.05`; propagated cylinder and lathe yielded `0/+.1`, children `0/+.1`. Double-scaled lathe yielded `−.058333/+.158333`. A rasterized +30% cylinder tilted 18.228° at the intake had IoU90 `.63750` under front-rim-only registration vs `1.00000` for the identical control. These test transform and registration assumptions, **not** a strict-generated lens, a browser screenshot or a B05 qualification result.
- **Fresh schema probe:** the frozen decision validator accepted `apply` and `estimate` referencing only inferred/unknown IDs; it rejected the new `estimate` property. The observation validator rejected `kind` and `sourceSha256` as additional properties. This is why both revised sidecar schemas **and** a cross-record semantic check are required.

Existing checkout regression commands (not the proposed selectors or an image-quality test):

```sh
python3 -B scripts/ci/md_links.py docs/design/single-image-reconstruction.md
python3 -B scripts/ci/md_tables.py docs/design/single-image-reconstruction.md
python3 -B scripts/ci/skill_budget.py
PYTHONPATH=forge/tests python3 -B -m unittest -v forge.tests.test_textured_workflow.DefaultProfileTest \
  forge.tests.test_workflow_state forge.tests.test_preflight forge.tests.test_routing_only_scope \
  forge.tests.test_camera_fitting forge.tests.test_camera_fitting_safety \
  forge.tests.test_target_reference_conformance.ReferenceTargetOracleReplay
```

**Not established:** any image-only lens build/repair, candidate TS compile, saved and visually reopened candidate render, sealed score, method-selection gain, GLB parity, private score or default readiness. No product “after” measurement yet. Independent design review precedes implementation; independent sealed evidence and owner decisions precede any product claim.
