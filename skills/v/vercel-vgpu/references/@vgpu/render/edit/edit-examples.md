# @vgpu/render/edit — Examples

Detail file for `edit.docs.md`: one worked example per export. All imports are from
`@vgpu/render/edit`. Most examples start from a single triangle
`positions: [0,0,0, 1,0,0, 0,1,0]`; that setup is written out once here and
referred to as `tri()` below only as shorthand in this file — the real API has
no such helper, so expand it when copying.

```ts
import { EditableMesh } from "@vgpu/render/edit";
const tri = () => EditableMesh.fromArrays({
  positions: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]),
});
```

## Creation and conversion

```ts
const editableMeshExample = EditableMesh.fromArrays({
  positions: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]),
  indices: new Uint32Array([0, 1, 2]),
});
const editableFaceCount: number = editableMeshExample.faceCount;
```

```ts
import { toEditable, toEditableWithDiagnostics } from "@vgpu/render/edit";

// A render Mesh in real code; cast here only to show the call shape.
const renderMesh = {
  vertexBuffer: {},
  vertexCount: 3,
  attributes: { stride: 12, position: { offset: 0, format: "float32x3" as const } },
  bbox: { min: new Float32Array([0, 0, 0]), max: new Float32Array([1, 1, 1]) },
} as unknown as Parameters<typeof toEditable>[0];

const editable = toEditable(renderMesh, { creaseAngle: Math.PI / 4 });

const diagnostics = toEditableWithDiagnostics(
  renderMesh as unknown as Parameters<typeof toEditableWithDiagnostics>[0],
);
const warningCodes = diagnostics.warnings.map((warning) => warning.code);
```

## Value, selection, and views

```ts
import type {
  EditableMeshValue, ElementDomain, ElementSelection,
  ScoredSelection, VertexView, EdgeView, FaceView, KernelHandle,
} from "@vgpu/render/edit";

const mesh: EditableMeshValue = tri();
const boundsMin = mesh.bounds.min;
const kernelHandle: KernelHandle = mesh.gpu.halfEdgeKernel;

const selectedDomain: ElementDomain = "edge";
const oneFace: ElementSelection = mesh.faces.byIndex([0]);
const longEdges = mesh.edges.where((edge) => edge.length > 0.5);

const scored: ScoredSelection = mesh.edges.scoreBy((edge) => edge.length);
const longestEdge = scored.top();

const boundaryVertices = mesh.vertices.where((v: VertexView) => v.isBoundary);
const sharpEdges = mesh.edges.where((e: EdgeView) => e.isSharp);
const upwardFaces = mesh.faces.where((f: FaceView) => f.normal[2] > 0);
```

## Shape editing

```ts
import { extrude, bevel, inset } from "@vgpu/render/edit";

const m1 = tri();
const extruded = extrude(m1, m1.faces.byIndex([0]), { distance: 0.2, inset: 0.1 });

const m2 = tri();
const beveled = bevel(m2, m2.edges.byIndex([0]), { offset: 0.05 });

const m3 = tri();
const insetResult = inset(m3, m3.faces.all(), { thickness: 0.2, depth: 0.05 });
// Panel: extrude(insetResult.mesh, insetResult.insetFaces, { distance: 0.2 })
```

## Subdivision and cuts

```ts
import { subdivideEdges, subdivideFaces, loopCut } from "@vgpu/render/edit";

const m4 = tri();
const edgeSubdivision = subdivideEdges(m4, m4.edges.byIndex([0]), { cuts: 2 });

const m5 = tri();
const faceSubdivision = subdivideFaces(m5, m5.faces.all(), { cuts: 1 });

const loopCutResult = loopCut(tri(), 0, { slide: 0.25 });
```

## Bridge and fill (hand-built ordered selections)

```ts
import { bridge, fillHole, gridFill, type ElementSelection } from "@vgpu/render/edit";

const twoTris = EditableMesh.fromArrays({
  positions: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1]),
  indices: new Uint32Array([0, 1, 2, 3, 4, 5]),
});
const twoLoops: ElementSelection =
  { domain: "edge", indices: [0, 1, 2, 3, 4, 5], count: 6, ordered: true };
const bridged = bridge(twoTris, twoLoops, { twist: 0 });

const boundary: ElementSelection =
  { domain: "edge", indices: [0, 1, 2], count: 3, ordered: true };
const filled = fillHole(tri(), boundary);
const gridFilled = gridFill(tri(), boundary, { spanMode: "auto" });
```

## Dissolve, weld, heal, normals

```ts
import {
  dissolveVertices, dissolveEdges, dissolveFaces,
  mergeByDistance, healManifold, recomputeNormals,
} from "@vgpu/render/edit";

const m6 = tri();
const dissolvedV = dissolveVertices(m6, m6.vertices.byIndex([0]));

const m7 = tri();
const dissolvedE = dissolveEdges(m7, m7.edges.byIndex([0]));

const m8 = tri();
const dissolvedF = dissolveFaces(m8, m8.faces.all());

const nearDup = EditableMesh.fromArrays({
  positions: new Float32Array([0, 0, 0, 0.00001, 0, 0, 0, 1, 0]),
});
const merged = mergeByDistance(nearDup, { threshold: 0.001 });

const dupFaces = EditableMesh.fromArrays({
  positions: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]),
  indices: new Uint32Array([0, 1, 2, 0, 1, 2]),
});
const healed = healManifold(dupFaces);

const normalsRecomputed = recomputeNormals(tri(), { weighting: "area" });
```

## Diagnostics

```ts
import { MeshEditError, MeshEditWarning } from "@vgpu/render/edit";

const err = new MeshEditError({
  code: "EMPTY_SELECTION",
  suggestion: "Select at least one face.",
});
const errCode = err.code;

const warning = new MeshEditWarning(
  "GRID_FILL_TRIANGULATED",
  "Triangle-only output was used.",
);
const warningReason = warning.reason;
```
