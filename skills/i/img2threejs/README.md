# img2threejs

**Build editable Three.js models from a single photo.** Version 2.5.0, Apache License 2.0 ([LICENSE](LICENSE)). [Showcase](https://img2threejs.io/) · [Playground](https://playground.img2threejs.io/) (sign-in required)

For the highest quality, use **native procedural Three.js**: refine each part's shape and materials in code, with no mesh provider or Jev. For a quick textured GLB draft, **Hyper3D** or **Tripo** are optional generators. If you leave the choice open, img2threejs selects a textured GLB when a generator is configured and procedural Three.js otherwise; configuring a generator does not authorize a paid call.

**Local installation note (2026-12-25):** installed here in full (570 files) at Hamad's order; its scripts were copied, not run. Tool downloads, script runs and paid calls need his permission first. He does not use a payment card — free, no-card routes only — so do not start a paid Tripo, Hyper3D or Jev call without his explicit approval.

<a id="textured-glb-requirements"></a>
<a id="optional-tripo-setup-for-textured-glbs"></a>

### Optional textured GLB workflows

- **Generation** — Export a GLB from Hyper3D, or connect a Tripo MCP account for built-in generation. Check the credit cost first; each Tripo generation costs credits.
- **Rendering** — For the built-in workflow, set up Blender's `bpy` with `img2 provision` or [use an existing runtime](docs/TEXTURED.md#requirements).
- **Review** — [Authorize the host model](docs/TEXTURED.md#host-model-review-default) (`model:<id>`) before sharing images. [Guide](docs/TEXTURED.md).

## Try it with one photo

Open a trusted, writable checkout (or GitHub **Code → Download ZIP**), start a new project outside that folder, attach a photo you may use, and give your agent this prompt with the real `SKILL.md` path.

> Read /path/to/img2threejs/SKILL.md. Rebuild the object in this photo as editable procedural Three.js without mesh providers. Compare your renders with the photo, show close-ups and label any details you inferred.

If already installed, replace the first sentence with "Use img2threejs." No command line needed; the agent runs every step.

A successful run gives an editable JSON spec, a `THREE.Group` factory, rendered views and uncertainty notes. One photo cannot show the back or the inside, so those stay inferred or unknown.

Running commands yourself: [manual steps](docs/INSTALL.md#run-the-first-steps-yourself) (own exit-1 stops). Part construction: [guide](grimoire/build/detail_construction.md), [lens/radio studies](grimoire/build/studies/README.md).

## What it does

One reference image becomes a TypeScript `THREE.Group` factory (primitives, procedural shaders, generated geometry) with pivots, sockets and colliders, ready to animate. Runs under Hermes, Claude Code, Codex or OpenCode, agent-agnostic: "agent vision"/"agent browser tool" means whatever the host provides (native image reading, browser MCP, project preview, user screenshot).

- **Subjects.** Each subject is classified `object`, `character` or `hybrid`. Objects follow the hard-surface pipeline; characters route through an anatomy-aware track (head-unit proportions, facial landmarks, pose) in `grimoire/character/reconstruction.md`.
- **Detail-first.** Before codegen, `detailInventory` lists identity-defining details (gloss, bevel, screws/rivets, linework, contours, stains, wear); each must map to a component/material, and a strict gate blocks generation until complete. `grimoire/intake/detail_inventory.md`
- **Maximum likeness (opt-in).** Projection-first: fit parametric template to landmarks, de-light, camera-match, project reference onto mesh. No 100% guarantee from one image; per-region confidence, more views asked when it matters. `grimoire/character/likeness_maximization.md`
- **Visual hull (opt-in).** `geometryDescriptor.visualHull` intersects ≥2 deterministic orthographic silhouettes into a bounded welded voxel mesh; unseen = low-confidence. `grimoire/scripts.md`
- **CS2 gates.** Knife/Glock-18 family contracts; review records exactness tier, family, painted/projection coverage, per-region confidence, approximation notes, versioned scene metadata. Coverage and map-stripped blockout gates stop texture standing in for structure. CS2 plugin `docs/cs2/review-gates.md`.
- **Resumable.** `forge/state.py` records an ordered, evidence-backed checklist (generic + registered domains incl. in-repo `character`, CS2, `animated-character`); `forge/next.py --state` resumes, spec/render/review gates authoritative.
- **Materials.** Each visible region: crop, analyze, resolve against the versioned material registry, fit into `ObjectSculptSpec`, render controlled views, accept only after per-region comparison. [`docs/materials/README.md`](docs/materials/README.md)
- **Python-assisted rendering.** Python may orchestrate camera batches, hashes, manifests and deterministic diagnostics, but the target browser Three.js route remains the rendering authority. See [`grimoire/build/python_threejs_render_bridge.md`](grimoire/build/python_threejs_render_bridge.md).

## How it works

Staged pipeline: image → spec → one vision-reviewed pass at a time (`blockout → structural → form → material → surface → lighting → interaction → optimization`), self-correcting until identity features clear thresholds. Python scripts validate/gate; tokens go to visual judgment and code. Diagram/gates/scripts/token design: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md); script flags [`grimoire/scripts.md`](grimoire/scripts.md); gate contract [`grimoire/review/gates_reference.md`](grimoire/review/gates_reference.md).

## Quick start

Needs **Node.js ≥ 18, Git and Python ≥ 3.10**, and one of Claude Code, Codex, OpenCode or Hermes. The installer supports macOS and Linux.

### 1. Install the base skill

Follow [`docs/INSTALL.md` §1](docs/INSTALL.md#1-install-the-skill) or paste its [agent prompt](docs/INSTALL.md#paste-this-to-your-agent); Hermes named-profile users also link the skill into that profile (§1). Then **restart your agent** and continue below. Pinned release, manual/single-agent install, expected output, [troubleshooting](docs/INSTALL.md#6-when-something-is-off), uninstall, Cursor: [`docs/INSTALL.md`](docs/INSTALL.md). Update: matching row in [§4](docs/INSTALL.md#4-update-an-existing-install).

### 2. Install the plugin harness

Optional unless you request their domain. Default selection: character, cs2, interior, pixi2d; Jev opt-in; explicit subset allowed; a missing domain never silently becomes generic. Separate `img2` harness (`~/.img2`), set up once — [`docs/INSTALL.md` §3](docs/INSTALL.md#3-required-plugins-and-runtime-preflight) says what it changes. Explicit standalone `procedural-generic` works without plugins, separate from full install and any requested domain. Base skill is not a plugin: **do not `img2 add` this repository.**

Generic objects and static `procedural-character` are built in; animated/other domains need their plugin via `img2` after [harness setup](docs/PLUGINS.md#install). Missing plugin (`cs2`, `animated-character`) fails loud naming what is installed. Installed plugins contribute checklist steps, evidence, spec augmentation (raise-only quality floors) and blocking gates.

Provisioning records the subset in `$IMG2_HOME/runtime/selectors.json`; routed pins live in `plugins.lock.json`. Before routing, run the [preflight](docs/INSTALL.md#3-required-plugins-and-runtime-preflight): selected plugins at their pins plus resolved dependencies, without probing Jev (even in older all-five selections). Jev is not required for routing or likeness review; only an explicit Jev decider needs pinned Jev and usable auth. Unselected capabilities say `not installed by choice`. Older installers may install only the skill; bundled install/repair is not supplied by this core check. The [E2E runner](docs/E2E.md) accepts object roles and typed observations for room routing; interior requires `interior-bpy>=4.3` through trusted `IMG2_BLENDER_PYTHON`, not a separate Blender CLI.

The private `environment` plugin needs GitHub access to its repository and working Git credentials; the public [`img2-environment`](https://www.npmjs.com/package/img2-environment) installer bootstraps the harness but grants no access. Hermes users link each plugin by hand ([`docs/INSTALL.md` §3](docs/INSTALL.md#3-required-plugins-and-runtime-preflight)). Plugin visibility/pipeline: [`docs/PLUGINS.md`](docs/PLUGINS.md); writing one: WRITING_A_PLUGIN.md. Catalog, routed table, routing limits and evidence: [README-detail-plugins-routing.md](README-detail-plugins-routing.md).

**Routed integration is routing only.** It decides an eligible owner and can initialize pending child states, but builds and accepts nothing; integrated build, review, repair and completion are unavailable in this release and their commands return `routing-only` with exit 3. Read [`grimoire/intake/routing.md`](grimoire/intake/routing.md) before routing or creating children.

### 3. Run a reconstruction in your agent

Restart the agent (or start a new session) after installing skills, then give it the prompt from [Try it with one photo](#try-it-with-one-photo). In Claude Code you can also attach an image or give its path and invoke the skill by name:

> /img2threejs Rebuild the object in ./reference.png as a procedural Three.js model. Keep its proportions, silhouette and colours. Follow the quality gates. Report the output files, render-review evidence and any inferred regions.

Other hosts: ask the agent to use the installed skill with that image. Editable/procedural/code-built single-object requests use the [single-image procedural entry](SKILL.md#single-image-procedural-entry): `--profile procedural-generic`, method decisions in a run note, observations/inferences/unknowns distinguished. Method cards/retrieval guide, not measure; [mechanical recipes](grimoire/build/mechanical_fits.md) are manual/static, not verified fit/clearance. A local-measurement-only private image is never shown to a model. Unavailable checks: report not measured.

Under [standalone preflight](grimoire/intake/procedural_decisions.md#standalone-preflight), unrelated domain failures are reported separately and do not block standalone `init`/`next`; a requested domain keeps its own preflight, never generic fallback. Generic lookup uses bundled `core_3d`; `--collection` selects only the search corpus. Missing required local tool: stop — this lane installs, repairs and calls no provider. Plain default/provider selection unchanged.

For a plugin workflow, name the profile explicitly:

> Use img2threejs with the installed cs2 domain and ./reference.png. Follow the cs2 profile and its family-specific reconstruction and review gates.

> Use img2threejs with the installed character plugin and ./reference.png. Follow the animated-character profile. Do not claim animation readiness until its rig gates pass.

The agent validates, assesses, specs, generates pass by pass and reviews renders; installation alone does none of that. Resume from saved state in the project folder, or use the [manual steps](docs/INSTALL.md#run-the-first-steps-yourself).

### 4. Audit and maintain the installation

[Base `doctor`](docs/INSTALL.md#4-update-an-existing-install) shows linked agents; harness checks cover plugins/runtimes. Judge likeness/animation by rendered comparisons + domain checks. [Plugin update check](docs/INSTALL.md#4-update-an-existing-install) may exit 1 when an update is pending; local `--link` checkouts are live and left in place. [Troubleshooting](docs/INSTALL.md#6-when-something-is-off), replacement rules.

### Driving it harder

Change one part per follow-up — e.g. "Give the dial grip twice as many ribs. Leave every other part alone and show the close-up again." Other subjects:

- **A specific person or character** — `Maximize likeness: fit the parametric template to the landmarks, de-light and camera-match the reference, then project it. Tell me which regions are inferred.`
- **An animal or creature** — `This is a creature, not a humanoid — use the quadruped body plan and the body-unit proportion system.`
- **A saturated anodized or candy finish** — `The coat is candy-coat, not gem-metal. Keep the hue; do not let the environment steal it.`
- **A cost ceiling** — `Stay at low effort and skip the presentation composer; I only need the evaluation render.`

### Choosing a workflow

- **Native procedural Three.js** — Ask for editable code, procedural geometry or no mesh providers to select this even when a generator is configured. Refine individual parts against the photo; use the [Blender shape bench](grimoire/build/detail_construction.md#optional-blender-shape-bench-evaluate-and-transfer-a-section) to measure complex cross-sections.
- **Hyper3D (optional)** — Generate a model in Hyper3D Rodin and export it as a GLB. For character projects, that file can serve as a measurement reference (next section).
- **Tripo (optional)** — The built-in textured workflow uses Tripo MCP; confirm the credit cost before generating, then use Blender's `bpy` to inspect and render. [Authorize the host model](docs/TEXTURED.md#host-model-review-default) before sharing images for review.

[Standard prompts](docs/standard-prompts/README.md): four copy-paste prompts, one per job.

### Copy-paste prompts for the GLB-reference route

Rebuilding a character from a **GLB reference** rather than a photo is a different route with its own gates — the GLB is a measurement instrument and never ships.

| Prompt | Use it when | Do not use it when |
|---|---|---|
| [Build](docs/GLB_CHARACTER_PROMPT.md) | you have a GLB and no built surfaces yet | there is no GLB, or the build already completed and merely looks wrong |
| [Polish](docs/GLB_CHARACTER_POLISH_PROMPT.md) | the build completed and the result does not look like the GLB | the surfaces were never built — that is a build re-run, not a polish |
| [Animation](docs/GLB_CHARACTER_ANIMATION_PROMPT.md) | the figure looks right standing still and has passed the build gates | the surface is ungated, or `joint_loops.py` fails — that is a surface finding no weight tuning reaches |

They force every parameter the GLB carries (size, proportions, per-band widths/centroids, base colour, roughness, metalness) to the measured value, with its proving check. Not 1:1: rigging/animation usually absent (`skinCount: 0`, `animationCount: 0`); textures/normal maps not copied (code-only contract); nothing finer than node cell size carries. **Reference, not a guarantee** — figures came from one character; run the matching prompt, not all three in sequence.

## Why it is token-efficient

Deterministic scripts do the mechanical work (validation, gating, spec authoring, PBR extraction, comparison-sheet packaging, pipeline state) and never score visuals; model tokens go to visual judgment and code. Core Python validation is 3.10+ stdlib (installer/rendering/optional workflows have their own [requirements](docs/INSTALL.md)); codegen emits only the unlocked pass; the strict gate blocks shallow specs before any Three.js; each pass is judged from one comparison sheet; output is diffable TypeScript + JSON, not multi-megabyte meshes. Breakdown: [docs/TOKEN_COST.md](docs/TOKEN_COST.md).

## Optional tooling

- **Reference-fidelity evidence** — SAM2 masks, Depth Anything V2 depth priors, MediaPipe landmarks, Chrome DevTools diagnostics, Three.js scene inspection, Playwright fallback, Context7 retrieval; no runtime deps added to the stdlib core, and these tools never approve a pass or silently provide geometry. [`docs/integrations/reference_fidelity_tooling.md`](docs/integrations/reference_fidelity_tooling.md)
- **GLB-baseline character pipeline** — [`integrations/glb_character_pipeline`](integrations/glb_character_pipeline) turns a **multipart GLB (measurement instrument) plus its diffuse image** into shipped procedural TypeScript; no `.glb`/`.bin` fetched at runtime. Own `pyproject.toml`/`uv.lock` keeps `forge` dependency-free; uses a showcase checkout via `IMG2THREEJS_SHOWCASE_ROOT`. Only when a GLB exists to measure — skip otherwise. Reproduces `girl-character`'s `crossSections.ts` exactly (748 rings, 86,240 points). [`PIPELINE.md`](integrations/glb_character_pipeline/PIPELINE.md)

## What you get

- An `ObjectSculptSpec` JSON: the full component tree, materials, repetition systems, sockets, and a recorded review history for every pass.
- A TypeScript `createObjectNameModel(spec, options)` factory returning a `THREE.Group`, with `root.userData.sculptRuntime` exposing nodes, sockets, colliders and destruction groups.
- For character builds, `root.userData.rig`: bones, one shared `Skeleton`, bone order and index map, and a `bound` flag computed from whether every skinned mesh actually bound.
- A render plus comparison sheets documenting the fidelity at each pass.

Full artifacts: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Roadmap

**Current version · v2.5.0 — Editable procedural details.** Start with [one photo](#try-it-with-one-photo) and build [close-up details](grimoire/build/detail_construction.md) in native Three.js; the [lens and radio studies](grimoire/build/studies/README.md) show how to change a dimension, rebuild and check the result from several angles.

**Latest GitHub release · v2.4** · 2026-12-14 — textured GLB (Blender inspects/normalizes/renders), image review (authorize host model), routing (runtimes and rejection reasons; tasks stay pending), browser export (world-space geometry, local-space mesh buffers). Pre-publication source: [pin full commit SHA](docs/INSTALL.md#install-a-pinned-release); installer expects a three-part tag, so for `v2.4` use the [release commit](ROADMAP.md#version-labels).

Earlier releases, future themes and tentative targets: [README-detail-history-sponsors.md](README-detail-history-sponsors.md). Full roadmap: [ROADMAP.md](ROADMAP.md); technical specification: [docs/UPGRADE_PLAN.md](docs/UPGRADE_PLAN.md).

## Limits

A single photo cannot establish depth or hidden surfaces. The skill uses symmetry only where the visible shape supports it, labels inferred details and can stop to ask for more evidence. Expect stylized characters and the best results on hard-surface objects.

## Contributing and license

Contributions welcome (material recipes, gates, host coverage, demos): [CONTRIBUTING.md](CONTRIBUTING.md), [roadmap](ROADMAP.md). Apache 2.0: [LICENSE](LICENSE).

Image attribution: EOS M6 render's 180 mm lens (`assets/eos-m6-lens-studio.png`) modelled from [Lucasbosch's photograph](https://commons.wikimedia.org/wiki/File:Canon_EF_180mm_f3.5L_Macro_USM_front_angled.jpg); adapted artwork/renderings under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), software license unchanged. Credits.

## Detail Files

- `~/workspace/custom-skills/img2threejs/README-detail-plugins-routing.md` — generated plugin catalog (character/cs2/environment/hello-cube/img2glb with access and install commands), routed-plugin table, Jev consent rules, routing-only limits, usage-counter caveats, CS2 0.3.0 gate ABI and the narrow observed-evidence list. Open with `muse.read` when installing plugins or checking what a routed domain can do.
- `~/workspace/custom-skills/img2threejs/README-detail-history-sponsors.md` — project links, shipped releases v1.0–v2.0.1, future themes and tentative targets, support/donate routes and the five sponsor descriptions. Open with `muse.read` for release history or sponsor/support detail; not needed to run a reconstruction.
