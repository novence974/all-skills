# img2threejs — history, roadmap detail, links and sponsors

Open for release history, future themes, project links, support or sponsor descriptions. None of this is needed to run a reconstruction.

## Links

- Changelog: [CHANGELOG.md](CHANGELOG.md) · Runtime: Three.js · Tooling: Python 3.10+ standard library (`forge`), scripts in `forge`/`scripts`
- npm package: https://www.npmjs.com/package/img2threejs · Repository: img2threejs/img2threejs
- Star history: https://www.star-history.com/#img2threejs/img2threejs&Timeline

## Shipped earlier

- **v1.0** — object pipeline: staged sculpt, render-vs-reference review loop, action-ready hierarchy.
- **v1.1** — detail-first analysis: required detail inventory, strict-quality gate.
- **v1.2** — humanoid character generator: anatomy track, proportion-lock and feature-placement passes.
- **v1.3** — quality & efficiency: the Divine Eye deterministic review harness, input-integrity and geometry-truth gates, reference-grounded texture and gradient analysis, CIEDE2000 colour math.
- **v1.4 — The Weapon Update** — CS2 image-matched reconstruction: provenance-aware intake, projection-first finishes, family-specific weapon adapters, and structural review gates.
- **v1.4.1** — CS2 hardening: explicit component coverage, a dedicated Glock-18 assembly contract, map-stripped blockout evidence, and stricter geometry-integrity checks.
- **creature generator** — 4 body plans (quadruped / avian / winged-dragon / serpentine), `animalAnatomy` spec, spine-loft geometry, ΔE00 colour gates.
- **v1.5 — The Character Update** — a skeleton derived from the component tree and bound to `SkinnedMesh` geometry, geodesic skinning, hair as a five-stage subsystem with a hard scalp-exposure gate, chirality gates, interior-difference review, the `tapered-sweep` primitive, the material pipeline with a blocking acceptance gate, and resumable workflow state. Not included: the `hairProfile` compiler, IK, pose-sweep gating, clothing.
- **v2.0 — The Plugin Update** — the domain registry, pull-based spec augmentation with raise-only quality floors, the emission-target socket with provenance, per-plugin blocking gates, and the img2 harness (`img2 install/add/doctor`). CS2 extracted into `plugin-cs2`, `animated-character` served by `plugin-character`. The static `character` domain is still built into the core.
- **v2.0.1** (2026-11-05) — Profile preflight and plugin setup guidance help users identify missing plugins before a build.

## Future themes

No confirmed dates; numbers below are tentative where shown.

- **Character split** — the in-repo static `character` domain joins `plugin-character`, so the base names no domain and the v2.0 plugin split closes.
- **Environment** — buildings, rooms, streets, vegetation, terrain-aware and multi-object reconstruction.
- **Game Pipeline** — Unity and Unreal exporters, a Blender bridge, LOD and collision-mesh generation.
- **Animation** — auto rigging, auto skin weights, Mixamo compatibility, facial rig.
- **AI Studio** (unscheduled, tentative) — web UI, batch processing, visual prompt builder, cloud rendering.
- **v3.0 — The Procedural World Update** (tentative) — multi-view reconstruction, procedural city generation, semantic world understanding.

Full roadmap: [ROADMAP.md](ROADMAP.md). Technical specification: [docs/UPGRADE_PLAN.md](docs/UPGRADE_PLAN.md).

## Support

img2threejs is free and open source. Support: [Ko-fi](https://ko-fi.com/O8A625YLSR); VietQR / MoMo / PayPal also work — see the [donate page](https://img2threejs.io/donate.html). Sponsor contact: hoainho.work@gmail.com.

Sponsorship pays for compute, not for coverage: a sponsor's product is described here in its own terms, and no gate, default or benchmark in this repository is weighted toward one.

## Sponsors

Reconstruction-by-code is an inference workload before it is a graphics one: every gate rerun, every render-vs-reference pass and every material fit spends tokens. These five pay for that loop. The Infistar link is a referral link.

- **MiniMax** — token-plan model API. Global AI foundation model company founded in early 2022; multimodal models spanning text, audio, image, video and music; also publishes MiniMax Code, MiniMax Design, MiniMax Audio and Talkie. Token plan covers the M3, M2.7, M2.5, H3, Speech 2.8 and Music 3.0 families. https://platform.minimax.io/subscribe/token-plan
- **Atlas Cloud** — full-modal AI inference platform: one API for video generation, image generation and LLM access, 300+ curated models. Its coding plan is the budget-friendly route to that API. https://www.atlascloud.ai/console/coding-plan
- **Tripo** — prompt/image to 3D: High Detail meshes up to 2M polygons, quad Smart Mesh 500–50K triangles, AI auto-rigging, PBR texturing up to 8K, part-level segmentation; exports GLB, FBX, OBJ, USD, STL, 3MF; plugins for Blender, Unity, Unreal, Godot, Cocos, ComfyUI. A Tripo mesh/auto-rig can baseline a procedural rebuild's silhouette, proportion and joint placement; generated geometry is a hypothesis about unseen surfaces, so hidden sides still need real photos or measurements. https://www.tripo3d.ai/
- **Hyper3D** — Rodin generates a 3D asset from a prompt or image in seconds; bounding-box, voxel and point-cloud ControlNet guidance, partial editing, smart low-poly optimisation, ChatAvatar rigged faces; exports STL, FBX, OBJ, GLB, glTF, USDZ. A generated back is a design hypothesis; only real photos or measurements evidence hidden sides. https://hyper3d.ai/
- **Infistar** (referral link) — unified multi-model API, 200+ official models from 16 brands (Claude, GPT, Gemini, Grok, DeepSeek and more) with one key, pricing from 0.1x official rates, 1,000+ redundant routes with automatic failover, vision and code generation; ¥5 free credit via its exclusive link. https://www.infistar.cc/register?aff=5HFLFPHZ&ref_source=link
