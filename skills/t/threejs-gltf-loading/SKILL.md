---
name: "threejs-gltf-loading"
description: "Loads glTF/GLB models into three.js r187 and plays their animations: GLTFLoader, DRACO, Meshopt and KTX2 decoders, AnimationMixer cross-fades and SkeletonUtils clones."
risk: "critical"
source: "gamedev-skills/awesome-gamedev-agent-skills/blob/38c4a0267b7fc7e454a53186992ba30d209f04ac/skills/web-engines/threejs-gltf-loading/SKILL.md"
source_repo: "gamedev-skills/awesome-gamedev-agent-skills"
source_type: "community"
date_added: "2026-12-13"
license: "Apache-2.0"
license_source: "gamedev-skills/awesome-gamedev-agent-skills/blob/38c4a0267b7fc7e454a53186992ba30d209f04ac/LICENSE"
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# three.js glTF loading

## Limitations

Adapted 2026-12-13 from the upstream guide. Resolve relative file paths in its source directory. Review tools in that checkout before use. Confirm installs, data transfers, charges and publication separately. Keep secrets local and preserve originals. Match the project’s engine version. Test the smallest playable case before integrating.

Loads `.gltf` / `.glb` models, including compressed geometry (DRACO, Meshopt) and textures
(KTX2), and plays their animation clips. Patterns target **r187**; an existing project keeps
its pinned release unless the user asks to upgrade. glTF is the runtime format to default
to: OBJ has no scene graph or animation, and FBX is heavy to parse in a browser.

## When to use

- Importing a model or character, inspecting its node hierarchy, playing or blending clips,
  spawning many copies of an animated enemy, or fixing a model that does not appear.
- Files are `.gltf` / `.glb`, or code imports `GLTFLoader`, `DRACOLoader` or `KTX2Loader`
  from `three/addons/loaders/...`.
- Not for the renderer, camera and loop (`threejs-scene-setup`), the model's lighting and
  materials (`threejs-materials-lighting`), or modelling and export settings in a DCC tool.

## Workflow

1. **Inspect the file before writing loader code** when `gltf-transform` is available:
   `npx @gltf-transform/cli inspect model.glb` lists meshes, extensions (for example
   `KHR_draco_mesh_compression`, `EXT_meshopt_compression`, `KHR_texture_basisu`), clips and
   texture sizes. Each listed compression extension needs its decoder attached.
2. **Load with `GLTFLoader`** (`loadAsync` in async code). The result has `gltf.scene`, the
   root `Object3D`, and `gltf.animations`, an `AnimationClip[]`.
3. **Add `gltf.scene` and frame it.** glTF units are metres; log names and bounds to find
   the parts code will control.
4. **One `AnimationMixer` per animated root**, actions from `mixer.clipAction(clip)`, and
   `mixer.update(seconds)` every frame.
5. **Attach decoders** for the extensions found in step 1. Since r185 `DRACOLoader` and
   `KTX2Loader` find their bundled decoder files without a path.
6. **Verify** with [Verify](#verify).

## Patterns

### 1. Load and frame a model

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const gltf = await new GLTFLoader().loadAsync('assets/robot.glb');
const root = gltf.scene;
scene.add(root);

const box = new THREE.Box3().setFromObject(root);
console.log('size (m):', box.getSize(new THREE.Vector3()).toArray());
console.log('clips:', gltf.animations.map((c) => c.name));
```

### 2. Play a clip

```js
const timer = new THREE.Timer();            // THREE.Clock is deprecated since r183
const mixer = new THREE.AnimationMixer(gltf.scene);
const run = THREE.AnimationClip.findByName(gltf.animations, 'Run') ?? gltf.animations[0];
mixer.clipAction(run).play();

renderer.setAnimationLoop(() => {
  timer.update();
  mixer.update(timer.getDelta());           // seconds, not milliseconds
  renderer.render(scene, camera);
});
```

## Continue the workflow

Continue with the [local guide](references/guide.md) before carrying out the remaining steps.

Verify · Gotchas · References

## Bundled-files note (catalog completeness)

The following paths are mentioned above but are **not included** in this catalog entry. Do not claim they were run or read from this folder; obtain them from the skill's upstream source with the user's approval, create them during the work where they are runtime/user-project paths, or implement the step inline following `SKILL.md`.

- `assets/robot.glb` — binary/example asset not bundled in this catalog entry.
