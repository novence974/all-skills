# img2threejs — unreleased detail

Detail behind the Unreleased section of `CHANGELOG.md`: core 2.5.0, and the
earlier unreleased routing, Jev and consent work. The textured profile,
native character, composition, planned Character Split, Jev decision
foundation and npm CLI 0.3.0 are in `CHANGELOG-unreleased-build-detail.md`.
Open this when implementing or reviewing the 2.5.0 procedural entry or a
routing/Jev path; the main changelog carries the summary and standing limits.

## 2.5.0 — editable procedural details

- Single-image procedural entry: `SKILL.md` routes an editable, procedural or
  code request for one standalone generic object to
  `--profile procedural-generic`. Plain default and provider selection are
  unchanged; this entry makes no provider calls.
- Six bilingual method cards (`core.procedural.*`, `inferred`, confidence 0.5)
  join bundled `core_3d` for manual decisions, not object evidence.
- Retrieval limits are operator instructions, not tool-enforced: 3 hits,
  2 queries per decision, 12 new queries per run with one reserved for
  assessment; reuse keyed on query, index fingerprint and source policy. The
  plain run note is likewise operator instruction.
- Object facts come from one image; additional references need separate
  permission and reporting. Lookup is local-only by default; permitted
  generic technical docs need recorded permission and a source receipt (URL,
  version, access time, content hash).
- Set the private measure-only lane before any read: approved local tools
  only; no image reader, model vision, crops, pixel logs or network. Missing
  tools leave checks `unmeasured`.
- Guide commands use the quoted skill root (`"$SKILL/forge/..."`,
  `"$SKILL/runtime/..."`).
- Manual fastener registration compares centres and axes against an
  independent datum, not mating fit or bearing contact; attachment proximity
  does not verify seating. No bundled registration or sweep verifier ships.
  Check the studied pair in both directions at each exported pose: `--allow`
  omits both. Review undecided counts; missing or inconclusive checks stay
  `unmeasured`. Static samples do not establish continuous clearance or
  motion. Flush contact can be flagged; reported depth is a bounding-box
  estimate, not physical penetration depth. The legacy 0.15 whole-view
  collapse ratio can flag a real thin plate; it does not measure per-part
  thickness. Report a loadable model with a failed required gate as `draft`;
  no side-wall discriminator ships.
- Standalone generic spec authoring no longer asks for a domain augmentation.
  Initial state bytes are unchanged; legacy runs already at authoring get the
  corrected command without a state rewrite. No threshold or gate behaviour
  changed; no live agent choice or reconstruction quality is claimed.
- Core version is `2.5.0` in the skill, README badge and new routing records.
- Editable models go through
  [detail construction](grimoire/build/detail_construction.md) for stepped
  hollow rims, asymmetric plates with real cutouts and phased radial details;
  check fit, print and material response without changing existing gates.
  Local search finds sleeve, plate and grip methods in English and
  Vietnamese. Use the guide at detail inventory when the object shows these
  cues, changing sections or joined hard and soft forms. The editable
  [construction studies](grimoire/build/studies/README.md) show what to
  change, what to keep fixed, how to transfer the methods and when a soft
  form needs a different one.
- `SKILL.md` and the README lead with the one-image procedural path (#209):
  choose construction per part without needing jargon, deliver editable
  source, label unseen details inferred or unknown. The
  [one-photo start](README.md#try-it-with-one-photo) links a
  [manual clean-setup example](docs/INSTALL.md#run-the-first-steps-yourself)
  that starts outside the checkout and hands off at image analysis (exit 0,
  not a stop). Its separate exit-1 absence check requires both plugin roots
  absent; that is not a prerequisite for the agent entry from #210. Exit 0
  covers only selected domains and does not certify the installation. #209
  added that manual check, `forge/stage2_spec/detail_shapes.py` and the study
  modules; it changed no default, resolver, gate or existing workflow script
  (`forge/preflight.py`, `forge/state.py`, `forge/next.py`). The
  no-augmentation generic authoring above is from #210; the detail guide's
  missing-augmentation workaround applies only to release 2.0.1.

## Routing, Jev and consent (earlier unreleased)

- Named host-model likeness review and candidate comparison work without
  installing or logging in to Jev. User attestation is required even when a
  Jev key exists. At the generation cap, choose only among passing candidates
  or stop without delivery.
- `state.py init --domain D` uses the generator-based profile default and
  prints the chosen path.
- The integration release only decides routes and creates pending children
  (`--create-children`). Integrated build, consultation and completion are
  refused (`routing-only`, exit 3) before work, disclosure or policy loading,
  including with explicit Jev and through direct core entrypoints. No
  production lifecycle policy ships. Explicit Jev routing still requires its
  separate paid consent. Pending child checklist status remains read-only
  through `next.py --state`.
- Executable outage fallback is refused at CLI ingress, shared dispatch and
  the standalone OMP adapter (`fallback-disabled`). Neither outage nor Jev
  consent authorizes another image recipient.
- Default-host usage is labelled in questions and CLI receipt exports: `0/0`
  is unavailable/unverified; positive counts are self-reported. Ledger totals
  are not measured charges or an enforceable host spend cap;
  `--require-enforceable-spend-cap` refuses before routing. V1 accounting is
  unchanged: the 64,000 per-decision limit still rejects the reported
  227,239-token dragon case.
- Ordinary routing uses local host-model questions by default
  (`--decider model`), with accumulated typed answers and honest non-Jev
  provenance. Journal-backed `authorizationId` scopes the
  workspace/run/source/request/model/budget to routing only, without Jev auth
  or TTY. Explicit `--decider jev` retains paid-call consent and release
  pins. Eligibility and confidence thresholds are unchanged. Default
  preflight likewise excludes Jev, including older all-five selections;
  explicit `preflight.py --decider jev` adds its unchanged registration, pin,
  decision-edge and auth gates. Explicit Jev can discover a registered pinned
  provider outside domain download selection; the dedicated consented E2E Jev
  runner now selects `--decider jev` explicitly. Expanded boundary regressions
  cover malformed/untrusted answer files, source/request replay, workspace
  isolation, reservation-safe retries, Unicode paths, 2D routing, and
  refusals that must not grant lifecycle, paid-action or native execution
  authority.
- Explicit legacy no-account credential probes prefer the selected Jev
  installation; a stale default install cannot shadow valid selected auth,
  invalid selected bytes still fail closed, and per-user credential presence
  remains a veto.
- Committed Jev inventories are verified with one bounded archive from a
  separately pinned host Git, not per-file harness invocations. Live no-follow
  hashes and full harness execution checks remain; no time- or
  modification-based trust cache is introduced.
- CS2 0.3.0 immutable run-request gate ABI is paired with authenticated
  context/run/report bindings; incompatible gates and authorizing or
  mismatched replay envelopes are rejected. Global selection is discovery
  only. Non-routed CS2 evidence protocol checks and non-authorizing receipts
  stay at library level; `cs2_evidence.py prepare|consult` refuses before
  policy loading, capture or consultation. The required CI fixture is the
  exact published CS2 `edec2d3afcf9b4d63376ef63938d5727ea1baa20`, not a final
  release-lock update. Native source/classification/calibration and semantic
  approval remain separate.
- Embedded GLB textures render in delivered-model captures by allowing only
  the required blob connections; image-loader failures refuse capture instead
  of silently producing an untextured success.
- Typed placement camera/depth/support/size-prior facts must come from current
  hash-bound records; missing, invalid or contradictory facts are rejected
  before Jev CLI dispatch. Legacy placement contexts need fresh producer
  facts, never model-invented metric defaults. The complete Jev 0.5.0 CLI
  import surface is pinned.
- `invalid-credential`, `request-too-large`, `credential-in-context`,
  `missing-placement-evidence` and `consent-busy` are hard input refusals,
  not model outages; unproven send liabilities remain reserved.
- Jev send receipts are nonce/context/consent/prepared-asset-bound with an
  exact 64000-token reservation. Proven unsent/rejected calls release it,
  billed malformed responses keep their actual debit, and unknown sends
  cannot authorize fallback. Cached reuse requires a persisted host-verified
  settlement for the same request, subject and live consent; it never
  double-debits.
- Bounded prepared-image manifests are parsed separately from model context
  JSON, so legitimate base64 image bodies do not hit the 16384-character
  context-string limit before settlement. Metadata, duplicate/nonfinite JSON
  rejection, manifest hashes and receipt bindings remain strict; real pinned
  Jev CLI regressions exercise large images with mocked HTTPS, not paid API
  calls.
- Purpose-scoped v2 legacy grant validation and unchanged historical records
  are retained. A v1 grant requires personal re-attestation; absent or
  inconclusive pinned auth is not proof of no account. Only routing is
  exposed in this release, even with a broader historical grant.
- Known Jev usage is accounted before semantic validation, with full
  reservations retained for invalid usage; rejected responses remain
  auditable and identical requests are not resent. Authority/best-of-N
  subprocess environments are allowlisted, and unsafe trial outputs are
  durably recorded as failures without suppressing `unsafe-output` rejection.
- Python 3.10 browser hashing, the existing skill budget and the plugin
  install anchor are restored. CS2 contract fixtures require an explicit
  pinned checkout rather than a guessed sibling; CI runs disjoint unit and
  mandatory code-only CS2 profiles, with isolated HOME and no missing-fixture
  skip. Jev 0.5.0 has a complete verified CLI import pin; coordinated Harness
  pins remain PR candidates. Full native/visual quality acceptance and
  character material baselines remain separate and unverified.
- Missing allowlisted dependency executables report
  `dependency-missing:<probe>` in pinned routing; permission errors, harness
  execution and all pin verification remain fail-closed. E2E gained `--role`
  and repeatable JSON-or-string `--observation key=value`, both bound to
  workspace reuse. The runner retains caller PATH/runtime selectors; interior
  uses trusted `IMG2_BLENDER_PYTHON` for `interior-bpy>=4.3`, never an
  unrelated Blender CLI. See `docs/E2E.md`.
- Fail-closed provisioned runtime selector fallback does not change real
  environment precedence; selected-plugin installation preflight and visible
  per-object route rejection reasons were added. Ordinary installation selects
  the four domain plugins, with Jev explicitly optional.
- Offline Jev release-lock regeneration/checking runs from the harness plugin
  pin and exact Git object bytes. The core lock was regenerated for published
  Jev `4961464246734dbfbc0e4b8b60adbe9a9b8192e9`; pin parity is enforced in
  tests when the harness lock is available.
- The E2E root `provision.json` schema is documented and distinguished from
  harness `setup` runtime receipts; missing/invalid route-runner records name
  the path and recovery docs.
- Character dependency probe: `character-bpy>=` accepts the single `" LTS"`
  suffix LTS bpy builds print (e.g. `4.5.15 LTS`), so the character plugin is
  no longer rejected as `dependency-missing:character-bpy>=4.3` and the router
  no longer falls back to generic. Every other version shape still fails
  closed.
- Routed character owner profile is the plugin-declared domain id
  `animated-character` (was `character`), so a routed character child can pass
  the native terminal authority profile check. The pinned `domain.json` id
  and definition are verified for the character provider like every other
  plugin; the in-repo `character` domain is no longer trusted for routing. A
  state file written with profile `character` fails closed (no bypass).
