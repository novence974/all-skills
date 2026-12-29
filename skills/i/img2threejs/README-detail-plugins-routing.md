# img2threejs — plugin catalog and routed integration detail

Open when installing plugins, checking a routed domain, or verifying what routing can and cannot do.

## Generated plugin catalog

The table is generated from the live catalog (`scripts/ci/plugin_table.py`). `img2 plugins` lists all plugins. Open each plugin's linked README for its input requirements, dependencies and tool setup.

| Plugin / source README | Adds | Access | Install after harness setup |
|---|---|---|---|
| character | Character rigging and animation: skeleton from a GLB, skin conditioning, clip measurement, action design, and a twelve-check rig gate. | Public | `img2 add character --yes` |
| cs2 | Counter-Strike 2 weapon and glove skin reconstruction: intake contract, authoritative classification, finish/material recipes, and a blocking review gate. | Public | `img2 add cs2 --yes` |
| environment | Install and manage the private img2 environment plugin through the img2 harness. Authorized GitHub access is required. | **Private — authorized Git access required** | `img2 add environment --yes` |
| hello-cube | Turn an image into a deterministic Three.js cube (contract exerciser) | Public | `img2 add hello-cube --yes` |
| img2glb | Turn an image into a GLB 3D mesh via the hosted TRELLIS space | Public | `img2 add img2glb --yes` |

`interior`, `pixi2d` and `jev` are absent from this generated catalog table. Confirm local availability with `img2 plugins` and `img2 doctor`, because routing installs nothing.

## Routed plugins

| Plugin | Adds | Output kind | Reached when |
|---|---|---|---|
| `interior` | One enclosed metric Blender room, PBR/export and composition handoff | `3d-scene` | one enclosed `scene-container`; native geometry, material/part captures and semantic review remain separate gates |
| `character` | Rigged characters with frozen-pose parity and blocking rig gates | `rigged-3d` | explicit rig intent and actual per-child approved runtime/rig evidence; a narrow live probe is not blanket qualification |
| `cs2` | CS2 skin spec augmentation inside a base child | `spec-augmentation`, ending as a `3d-object` | authoritative source/classification approval plus mechanical and semantic terminal gates |
| `pixi2d` | Editable artwork in an existing PixiJS host | `2d-scene` | explicitly `--expected-output 2d`; never a downgrade from 3D |
| `jev` | Optional image-aware routing advice | none; advice only | explicit login and per-run four-purpose disclosure/paid-call consent |

Jev is optional. Only if you choose Jev, you rather than the agent sign in and grant its per-run consent for image disclosure and paid calls, with the commands in the [routing guide](grimoire/intake/routing.md). Never paste a key into chat. Missing consent suspends explicit Jev routing, and an authenticated decline is distinct from an outage. Neither permits disclosure to another recipient. Executable fallback commands are refused before any fallback work, and the standalone OMP fallback adapter also refuses.

## Routing limits and evidence

Read [`grimoire/intake/routing.md`](grimoire/intake/routing.md) before routing or creating children. Routing decides an eligible owner and can then initialize pending child states with independently approved harness pins. Neither result builds or accepts anything, and a pending child is not a build or a deliverable. Ordinary routing uses the host model by default, with no Jev installation, login or terminal requirement. Missing answers return `questions-ready`, and you answer them from the bound images with the current host model before resuming. The local `authorizationId` binds this routing request only, not build, review, repair or delivery authority. Integrated build strategy, review, repair and completion are unavailable for everyone in this release, including with explicit Jev or caller-supplied policy. Their commands return `routing-only` with exit 3, so do not request login to unlock them. Standalone textured `likeness.py` is separate, and its explicit Jev path still requires the existing image-disclosure and paid-call consent.

Host usage of `0/0` means unavailable or unverified, not measured zero, and positive counts are self-reported. Receipt displays and exports are not measured charges, and a token budget limits the counters you supply, not host spend. The v1 per-decision limit remains 64,000 tokens, and the 227,239-token dragon case still overruns it. See [deciders](grimoire/intake/routing.md#51-explicit-no-account-routing-decider).

CS2 0.3.0 uses a paired, incompatible terminal-request gate ABI. Core binds an immutable per-run descriptor into the authenticated review, and the global locator is discovery only. The CS2 evidence helper returns `routing-only` before policy loading or capture. The retained [CS2 evidence protocol](docs/PLUGINS.md#cs2-run-request-protocol) is not a supported CLI workflow or a terminal acceptance path in this release.

Observed evidence is narrow: actual Chrome scene placement/composition/measurement and CS2 capture/replay fixtures, a bpy interior geometry audit with four views, 925 character pose vertex comparisons, and Pixi authority/replay probes. Synthetic self-reference does not prove identity or artwork quality. No held-out real-image/expert qualification, renewed live Jev delivery or release acceptance is claimed. Initialized children and completed child rows remain progress; composition and independent scene acceptance are separate. Commands, exact trust boundaries and integration status: [`grimoire/intake/routing.md`](grimoire/intake/routing.md); plugin-side contract: [`docs/PLUGINS.md`](docs/PLUGINS.md#routed-plugins-and-the-advisory-boundary).
