# Photopea Embedded Editor Skill - Detailed Guide

> Detailed procedure and reference for embedding Photopea. The root skill (`SKILL.md`) defines activation, examples, safety constraints, and limitations; full scripting tables live in the detail files listed at the end.

## Using photopea.js (yikuansun/PhotopeaAPI) in Websites & Apps

---


## Library: photopea.js

`photopea.js` is a Promises-based JavaScript wrapper around the Photopea Live Messaging API.
Repository: yikuansun/PhotopeaAPI
npm package: https://www.npmjs.com/package/photopea

### Installation

**CDN (no build step)**
```html
<script src="https://cdn.jsdelivr.net/npm/photopea@1.1.1/dist/photopea.min.js"></script>
```

**Self-hosted**
```html
<script src="./photopea.min.js"></script>
```

**npm (Webpack / Vite / Rollup)**
```bash
npm install photopea
```
```js
import Photopea from "photopea";
```

---


## Core API: The `Photopea` Class

| Method | Description |
|--------|-------------|
| `Photopea.createEmbed(container)` | Creates + injects the iframe, resolves when ready |
| `new Photopea(window.parent)` | Plugin mode: wrap the parent window |
| `pea.runScript(script)` | Run JS string inside Photopea; returns output array |
| `pea.loadAsset(arrayBuffer)` | Load binary file (image, font, brush, etc.) |
| `pea.openFromURL(url, asSmart)` | Open remote URL as new doc or smart object layer |
| `pea.exportImage(type)` | Export current doc; returns `Blob` (`"png"` or `"jpg"`) |

Await asynchronous wrapper operations and catch failures. Constructor calls are not Promises. The wrapper API is version-specific; no wrapper implementation is bundled for verification. Serialize operations per iframe and invalidate/reload a timed-out session before issuing more commands, since a timeout does not cancel an in-flight Photopea script.

---


## Step 1 — Embed

The container `<div>` **must** have a fixed width and height before calling `createEmbed`.

```html
<div id="editor" style="width:1000px; height:650px;"></div>
<script src="https://cdn.jsdelivr.net/npm/photopea@1.1.1/dist/photopea.min.js"></script>
<script>
  Photopea.createEmbed(document.getElementById("editor")).then(async (pea) => {
    // pea is ready
  });
</script>
```

**React:**
```jsx
import { useEffect, useRef } from "react";
import Photopea from "photopea";

export default function Editor() {
  const containerRef = useRef(null);
  const peaRef       = useRef(null);

  useEffect(() => {
    if (!containerRef.current || peaRef.current) return;
    Photopea.createEmbed(containerRef.current).then((pea) => {
      peaRef.current = pea;
    });
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "650px" }} />;
}
```

The React snippet does not implement cancellation/listener teardown and is not StrictMode-safe production lifecycle code; an unresolved `createEmbed` Promise can create duplicates. Implement and verify a version-specific owned-iframe/listener cleanup mechanism before mounting/unmounting.

---


## Step 2 — Opening Files

```js
// Remote URL → new document
await pea.openFromURL("https://example.com/design.psd", false);

// Remote URL → smart object layer inside current document
await pea.openFromURL("https://example.com/overlay.png", true);

// Local file (user input → ArrayBuffer → loadAsset)
document.getElementById("fileInput").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 25 * 1024 * 1024) throw new Error("File exceeds this example’s 25 MiB limit");
  const buf = await file.arrayBuffer();
  await pea.loadAsset(buf);
});

// Base64 data URI via runScript
await pea.runScript(`app.open("data:image/png;base64,iVBORw0...");`);
```

---


## Step 3 — Running Scripts

`runScript` sends a JS string, returns an array of `app.echoToOE(...)` values + `"done"` last.

```js
const result = await pea.runScript(`app.echoToOE("hello");`);
// result → ["hello", "done"]

// Return structured data
const out = await pea.runScript(`
  app.echoToOE(JSON.stringify({
    width:  app.activeDocument.width,
    height: app.activeDocument.height,
    layers: app.activeDocument.layers.length
  }));
`);
const info = JSON.parse(out[0]);
```

---


## Step 4 — Exporting

```js
// PNG Blob (via exportImage)
const blob = await pea.exportImage("png");
document.getElementById("preview").src = URL.createObjectURL(blob);

// JPEG Blob
const jpgBlob = await pea.exportImage("jpg");

// WebP / PSD / quality-controlled JPEG via saveToOE
const webpResult = await pea.runScript(`app.activeDocument.saveToOE("webp:0.85");`);
const webpBlob = new Blob([webpResult[0]], { type: "image/webp" });

const psdResult = await pea.runScript(`app.activeDocument.saveToOE("psd:true");`);
const psdBlob  = new Blob([psdResult[0]], { type: "application/octet-stream" });

// Trigger download
async function download(pea, filename = "export.png") {
  const blob = await pea.exportImage("png");
  const a    = Object.assign(document.createElement("a"), {
    href:     URL.createObjectURL(blob),
    download: filename
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
```

**Export format strings for `saveToOE`:**

| String | Format |
|--------|--------|
| `"png"` | PNG lossless |
| `"jpg"` | JPEG default |
| `"jpg:0.8"` | JPEG quality 0.0–1.0 |
| `"webp:0.7"` | WebP quality 0.0–1.0 |
| `"psd"` | Full PSD |
| `"psd:true"` | Minified PSD |
| `"svg:true"` | SVG |

---


## Step 5 — Loading Assets

```js
// Font
const buf = await (await fetch("https://example.com/MyFont.otf")).arrayBuffer();
await pea.loadAsset(buf);
// Now usable in textItem.font

// Brush
await pea.loadAsset(await (await fetch("Nature.ABR")).arrayBuffer());

// Gradient
await pea.loadAsset(await (await fetch("Gradients.GRD")).arrayBuffer());
```

---


## Step 6 — Plugin Mode

```js
// Your page is inside Photopea's sidebar iframe
const pea = new Photopea(window.parent);

const out = await pea.runScript(`app.echoToOE(app.activeDocument.width);`);
console.log("Width:", out[0]);

// Load an asset from your plugin
const buf = await (await fetch("https://my-assets.com/sticker.png")).arrayBuffer();
await pea.loadAsset(buf);
```

Plugin config:
```json
{
  "environment": {
    "plugins": [{
      "name": "My Plugin",
      "url":  "https://my-plugin.example.com",
      "icon": "===https://my-plugin.example.com/icon.png"
    }]
  }
}
```

---


## Utility Patterns

### addImageAndWait — robust async layer insertion
```js
async function addImageAndWait(pea, imgURI) {
  const deadline = Date.now() + 20000;
  const call = (script) => Promise.race([
    pea.runScript(script),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Photopea timed out; reset session before reuse')), Math.max(0, deadline - Date.now())))
  ]);
  const readCount = async () => {
    const out = await call('app.echoToOE(app.activeDocument.layers.length)');
    const count = Number(out[0]);
    if (!Number.isInteger(count) || count < 0) throw new Error('Missing layer count');
    return count;
  };
  const count = await readCount();
  await call(`app.open(${JSON.stringify(imgURI)}, null, true);`);
  while (Date.now() < deadline) {
    if (await readCount() === count + 1) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Layer insertion unconfirmed; stop and reset session');
}
```

Run this only with exclusive document access: layer-count changes do not identify a specific asset if the user or another script edits concurrently.

### getDocumentAsImage — returns `<img>` element
```js
async function getDocumentAsImage(pea) {
  const result = await pea.runScript(`app.activeDocument.saveToOE('png')`);
  if (!(result[0] instanceof ArrayBuffer)) throw new Error('Expected PNG bytes');
  const url = URL.createObjectURL(new Blob([result[0]], { type: 'image/png' }));
  const img = new Image();
  try { img.src = url; await img.decode(); return img; }
  finally { URL.revokeObjectURL(url); }
}
```

---


## Real-World Patterns

### Pattern A — Open + Export UI

Minimal sketch: additionally disable controls until ready, show initialization/export errors, enforce file type/size limits, and serialize operations. For React mounting/unmounting, see the lifecycle caveat with the React embed example above.
```html
<input type="file" id="fileInput" accept="image/*,.psd">
<button id="exportBtn">Export PNG</button>
<div id="editor" style="width:100%;height:600px;"></div>
<script src="https://cdn.jsdelivr.net/npm/photopea@1.1.1/dist/photopea.min.js"></script>
<script>
let pea;
Photopea.createEmbed(document.getElementById("editor")).then(p => pea = p);

document.getElementById("fileInput").addEventListener("change", async e => {
  if (!pea || !e.target.files?.[0]) return;
  try { await pea.loadAsset(await e.target.files[0].arrayBuffer()); }
  catch (error) { console.error("Import failed", error); }
});
document.getElementById("exportBtn").addEventListener("click", async () => {
  if (!pea) return;
  const blob = await pea.exportImage("png");
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(blob), download: "export.png"
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
</script>
```

### Pattern B — Template + Text Edit + Export
```js
async function generateCard(pea, name, tagline) {
  await pea.openFromURL("https://example.com/card.psd", false);
  const nameLiteral = JSON.stringify(name);
  const taglineLiteral = JSON.stringify(tagline);
  await pea.runScript(`
    app.activeDocument.layers.getByName("Name").textItem.contents    = ${nameLiteral};
    app.activeDocument.layers.getByName("Tagline").textItem.contents = ${taglineLiteral};
  `);
  return await pea.exportImage("png");
}
```

### Pattern C — Batch Watermark
```js
async function batchWatermark(pea, imageURLs, watermarkURL) {
  const results = [];
  for (const url of imageURLs) {
    await pea.openFromURL(url, false);
    await pea.openFromURL(watermarkURL, true);
    await pea.runScript(`
      var doc = app.activeDocument, wm = doc.activeLayer;
      wm.translate(doc.width - wm.bounds[2] - 20, doc.height - wm.bounds[3] - 20);
      wm.opacity = 70;
    `);
    results.push(await pea.exportImage("png"));
    await pea.runScript(`app.activeDocument.close(SaveOptions.DONOTSAVECHANGES);`);
  }
  return results;
}
```

---

## Scripting Inside `runScript`

All scripting code runs inside `pea.runScript("...")` strings. Photopea implements the Adobe Photoshop CC 2015 JavaScript scripting interface; compatibility is partial and runtime-dependent. Verify each used method/enum with current Photopea documentation and a disposable fixture — the detail-file tables are reference material, not a tested compatibility matrix.

The essentials used by the patterns above:

- `app.activeDocument` / `app.documents[i]` — open documents; `app.echoToOE(value)` returns values to the host (captured by `runScript`, `"done"` last).
- Before any pixel measurement, save and set `app.preferences.rulerUnits = Units.PIXELS`, then restore the saved units after; set `app.preferences.typeUnits = TypeUnits.PIXELS` for text size.
- `doc.layers` / `doc.artLayers` / `doc.layerSets` — top-level layers (index 0 = topmost), `getByName(name)` throws if absent, and nested layers need a recursive walk through `LayerSet`s (`typename === "LayerSet"`).
- A layer has `name`, `visible`, `opacity` (0–100), `blendMode`, `kind` (e.g. `LayerKind.TEXT`), `bounds` (`[left, top, right, bottom]`), and `translate` / `rotate` / `resize` transforms; text layers expose `textItem.contents`, `.font`, `.size`, `.color`, `.position`, `.justification`.
- `app.activeDocument.saveToOE(format)` sends binary to the host (formats in Step 4); `doc.close(SaveOptions.DONOTSAVECHANGES)` discards and closes.
- Photopea extensions: `app.echoToOE`, `app.showWindow("magiccut" | "vbitmap")`, writable `doc.name` / `doc.source`, `doc.clearHistory()`, `layer.selected`, `textItem.totalTextStyle` / `.transform` (JSON strings).

Full property/method tables, adjustment and filter signatures, enum values, and `executeAction` recipes are in the detail files below — open the one matching the object you are scripting.

---

## Common Mistakes & Gotchas

| Problem | Cause | Fix |
|---------|-------|-----|
| `createEmbed` never resolves | Container has no size | Add `width` + `height` CSS to the container `<div>` |
| `runScript` returns `["done"]` with no data | No `echoToOE` in script | Add `app.echoToOE(value)` for anything you want back |
| `result[0]` is `"done"`, not the expected value | `echoToOE` not reached | Check script logic for early exit or errors |
| Images won't load (network error) | CORS | Configure CORS for the exact requesting origin; do not use wildcard for credentialed/private assets |
| `openFromURL(url, true)` layer not ready | Async loading lag | Use `addImageAndWait` utility |
| `exportImage` only PNG/JPG | `exportImage` limitation | Use `runScript("saveToOE('webp:0.85')")` for other formats |
| Pixel coordinates behave unexpectedly | Wrong ruler units | Always set `app.preferences.rulerUnits = Units.PIXELS` first |
| Text `size` set but looks different | Wrong type units | Set `app.preferences.typeUnits = TypeUnits.PIXELS` |
| Layer not found by name | Wrong layer level | Layers are scoped; use recursive search for nested layers |
| `layer.bounds[0]` returns a UnitValue, not number | Ruler units issue | Force `Units.PIXELS` before reading bounds |
| Smart Object edit hangs | Missing `doc.save(); doc.close()` | Always save + close when done editing SO |
| React double-mount in dev | Strict Mode | An async ref guard is insufficient; implement cancellation, owned iframe cleanup and wrapper listener teardown |

---


## Sources

- photopea.js: yikuansun/PhotopeaAPI
- npm: https://www.npmjs.com/package/photopea
- Photopea Live Messaging API: https://www.photopea.com/api/live
- Photopea Script reference: https://www.photopea.com/learn/scripts
- Photoshop JS Scripting reference (compatible): https://theiviaxx.github.io/photoshop-docs/Photoshop/index.html
- Plugin dev gists (addImageAndWait, getDocumentAsImage): yikuansun/c0f1a602b4e9d4e344a41c4f49ded3bf

## Detail Files

- `references/scripting-app-document-layers.md` — full `app`, `Document`, layer-collection, `ArtLayer` (properties, transforms, adjustments, filters) and `LayerSet` tables with examples. Open with `muse.read` when scripting documents or layers beyond the essentials above.
- `references/scripting-text-color-selection.md` — full `TextItem` (core, typography, paragraph, warp), creating a text layer, `SolidColor`, and `Selection` tables with examples. Open with `muse.read` when scripting text, colors, or selections.
- `references/enums-and-advanced.md` — `BlendMode` (with Photopea string codes), `LayerKind`, `AnchorPosition`, `ElementPlacement`, `ResampleMethod`, `SaveOptions`, `ExportOptionsSaveForWeb`, and `executeAction` recipes. Open with `muse.read` when you need an exact enum value or an operation the DOM does not expose.
