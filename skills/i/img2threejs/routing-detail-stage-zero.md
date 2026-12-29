# Routing detail: stage-zero enumeration, eligibility and decomposition

Full contract behind `grimoire/intake/routing.md` §4.1–4.4. Open when diagnosing a rejected candidate, a decomposition/crop-choice outcome, or the recorded second-proposals adapter.

### 4.1 Inputs

- Reference: an upright PNG or baseline JPEG. EXIF orientation is applied; the original SHA-256, the
  lossless upright reference and the pixel-centre transform are all retained. Progressive or
  unsupported JPEG, palette or interlaced PNG, EXIF-bearing PNG and ambiguous orientation fail
  explicitly (`reference-conversion-required`, `jpeg-conversion-required`,
  `invalid-reference-png`, `invalid-reference-jpeg`, `invalid-reference-exif`,
  `unsupported-reference-orientation`, `ambiguous-reference-orientation`).
- Object proposals (3D only): `img2.object-proposals` v1, `objects: [{objectId, label, role,
  approxBox, observations?, instanceOf?}]`. IDs and labels are lowercase hyphenated opaque
  identifiers. `role` is one of `scene-container`, `subject`, `prop`, `set-dressing`. Boxes are
  normalised `[left, top, right, bottom]` in upright space. At most 12 distinct route groups
  (`object-prioritisation-required`).
- A sealed proposal proves which objects were proposed. It does not prove the image has no omitted
  objects (`stage0_route/__init__` docstring).

### 4.2 Candidate enumeration

`Discovery.enumerate()` runs only read-only probes, never a card's commands, and never installs
anything:

1. `img2 --version --json` must report a `capabilities` command. Otherwise enumeration is
   degraded: no candidates, and Jev availability is `availability-unproven`.
2. For each edge in section 2, `capabilities` answers `answered`, `ambiguous` or `data-fault`. An
   `ambiguous` edge rejects with `provider-ambiguous`; no provider rejects with
   `provider-unavailable`; any `data-fault` degrades the whole enumeration and every candidate is
   then rejected with `enumeration-degraded`.
3. Each claimant must match by pinned bytes: `plugin.json` name, version and declared edge, the
   harness floor, and a pinned `route.json` card (`provider-identity-mismatch`,
   `harness-version-incompatible`, `route-card-missing`, `provider-pin-mismatch`,
   `provider-unpinned`, `unsafe-provider-path`, `provider-file-missing`, `invalid-provider-data`,
   `unapproved-provider`).
4. Declared dependency probes run as version checks (`blender>=`, `node>=`, `python3>=`).
   Character additionally requires actual Node, Chromium, bpy and approved Three facts; host
   selections include `IMG2_CHARACTER_NODE`, `IMG2_CHARACTER_BROWSER`, `IMG2_CHARACTER_BPY_PYTHON`,
   `IMG2_CHARACTER_THREE_ROOT` and `IMG2_CHARACTER_THREE_SHA256`. Availability alone never means
   the fixed terminal gate ran or passed.
5. `blockingGateProduced` is true only when a blocking `program` gate has a real pinned producer
   file. For `character` it is the fixed `tools/gate_routed_terminal.py` named by the card's
   `routedTerminalGate`. This is not evidence that any gate passed.
6. The base appends its own intrinsic `base:generic` candidate. It is eligible only when
   `generate_threejs_factory.py`, `run_gates.py` and `geometry_integrity.py` actually exist as regular
   files.

A candidate id is `<provider>:<sha256(resolvedSha:cardSha)>`, or `base:generic`. The model never sees
display-derived identity: it sees an opaque `candidate-<sha256(id)>` handle plus a trusted `routeId`
(`base-generic`, `interior`, `character`, `cs2`, `pixi2d`).

### 4.3 Eligibility

`route_eligibility.evaluate_candidate` runs before any consultation, with program-owned facts, never
facts from a card or a provider reply. Rejection reasons: `invalid-route-card`,
`invalid-output-request`, `output-kind-mismatch`, `provider-ambiguous`, `provider-unavailable`,
`no-blocking-gate`, `invalid-observations`, `dependency-missing:<probe>`,
`missing-required-roles`, `excluded-roles`, `missing-required-intent`, `excluded-intent`,
`unknown-observation:<key>`, `excluded-observation:<key>`, `missing-required-observation:<key>`.
Observation keys are `enclosure`, `roomCount`, `articulation`, `flatness`, `multiplicity`,
`stylization`; an unknown value never satisfies a requirement. `--explicit-route` removes every
candidate whose id or provider differs (`explicit-route-mismatch`).

The route cards shipped with the sibling plugins:

| Card | Requires | Not for | Cost | Dependencies |
|---|---|---|---|---|
| `interior` | role `scene-container`, `enclosure` `enclosed-room`, `roomCount` 1 | `roomCount` greater than 1 | heavy | `interior-bpy>=4.3` through trusted `IMG2_BLENDER_PYTHON` |
| `character` | intent `rig` | none declared | heavy | Python, Node, Chromium, bpy and approved Three (section 4.2) |
| `cs2` | none | none | local | `python3>=3.10` |
| `pixi2d` | none (explicit 2D enforced by the base) | none | local | `python3>=3.10` |
| `base:generic` | none | explicit 2D | local | none |

The character card's `display.notFor` still states the conservative readiness prerequisite. The
implementation now has an actual GLB/native rig oracle, frozen-world-vertex comparison and browser
sweep; the narrow observed probe in section 0 does not waive missing per-child measurements.

### 4.4 Decomposition (3D)

Before route selection, the selected decider localises every proposed object (`passId: decomposition`).
Routing-v3 localization has empty candidates and asks only visibility, Box and `missingObjects`
primitives—not a forced route Choice or candidate-fit judgment. A valid absence is answered data;
it does not grant route or execution authority. Each call sees the full accumulated inventory,
while its target list names only the objects being localized in that round.
Rounds are sealed in the journal BEFORE their first consultation. The base reconciles the answers:

- `object:<id>:visible` below 0.5: the object is `dropped` (`object-not-visible`).
- Box IoU between the proposal and the decider's box of at least 0.3: the decider's box is adopted.
- Below 0.3: the decider answers a second choice (`passId: crop-choice`) between the proposal
  and decider crops (wire values `model-crop` and `jev-crop`). An unresolved choice marks the
  latter low-confidence and suspends promotion (`decomposition-low-confidence` or the choice's own reason).
- Same label, neither an explicit instance, box IoU above 0.6: `merged` (`duplicate-object`).
  Explicit instances (`instanceOf`) stay separate placements even when boxes overlap.
- `missingObjects` at 0.7 or above in round 1 invokes a trusted host callback once
  (`Router(second_proposals=...)`) for ADDITIONS with new ids. There is no third round
  (`missing-objects-after-round-limit`). Empty additions are a recorded negative
  (`second-proposals-empty`), never success or permission to replay the callback.

`forge/route.py` can supply that callback through the optional pair
`--second-objects FILE --second-objects-sha256 HEX`, for 3D routing only. The workspace-relative
regular JSON file is exact-byte hash-approved host data, not a model attestation or executable.
Its closed envelope has `kind: "img2.recorded-second-proposals"`, integer `version: 1`,
`imageSha256`, `firstRoundProposalSha256`, and an `objects` additions array. The first-round hash
is SHA256 of the original proposal document's strict compact canonical JSON, without a newline.
Existing ids cannot be replaced. Image and initial-proposal scope are checked before a decision
session; the file is rehashed on consumption and bound into route identity and proof revalidation.
The CLI does not launch a model, enroll consent, guess missing objects or retry an empty result.
Without this explicit data adapter, a missing-objects trigger still requests input with
`second-proposal-adapter-required`.
