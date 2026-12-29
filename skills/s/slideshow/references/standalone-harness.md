# Standalone HyperFrames Slideshow Harness

## Why this exists

**Temporary workaround** for standalone demos opened via the bare player bundle — not the blessed authoring model. The durable engine-hosted path (future `hyperframes preview --slideshow` / studio present mode) will drive seek-timelines frame-by-frame, own the gesture frame, and read the island directly from the composition; when it ships, most of this collapses.

Until then, work around three facts:

1. The composition must expose a seekable `window.__timelines.root` timeline. Anything outside that seek path, such as Three.js loops or imperative entrance effects, must be self-driving.
2. `<hyperframes-slideshow>` reads the slideshow island from its **own innerHTML** (the wrapper element), not from the composition the player loads. The island must be duplicated into the wrapper.
3. The composition runs in the player's **iframe**; user keypresses and pointer events land on the **parent page**. Wrapper-owned SFX/global audio should live in the parent, where the activation token is reliable. Normal slide media stays in the composition and is stopped by the slideshow player on slide exit.

## The parent wrapper

The parent hosts both dist bundles, wraps the components, duplicates the island, and owns wrapper audio. For public/user-facing projects make it the root `index.html` (opening the project runs the deck) with the composition at e.g. `composition/index.html`; `demo.html` in repo examples is a reference name, not the preferred handoff.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Deck — Slideshow Demo</title>
    <!-- Global builds register <hyperframes-player> and <hyperframes-slideshow>; no import map needed. -->
    <script src="../../../packages/player/dist/hyperframes-player.global.js"></script>
    <script src="../../../packages/player/dist/slideshow/hyperframes-slideshow.global.js"></script>
    <style>
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100%; height: 100%; overflow: hidden; background: #111; }
    </style>
  </head>
  <body>
    <!-- tabindex="0" is critical: the element binds keydown (ArrowLeft/Right, Space,
         Backspace) to itself and cannot receive focus without it; arrow keys are dead. -->
    <hyperframes-slideshow tabindex="0" style="display:block;position:relative;width:100vw;height:100vh">
      <hyperframes-player interactive style="position:absolute;inset:0"
        src="composition/index.html"></hyperframes-player>
      <!-- DUPLICATED ISLAND — keep in sync with the island inside the composition.
           Update this copy whenever slides/fragments/hotspots/sequences change. -->
      <script type="application/hyperframes-slideshow+json">
        {
          "slides": [
            { "sceneId": "scene-one", "notes": "..." },
            { "sceneId": "scene-two", "notes": "...", "fragments": [8.3, 8.6] }
          ],
          "slideSequences": [
            { "id": "branch-one", "label": "Branch label",
              "slides": [{ "sceneId": "branch-scene", "notes": "..." }] }
          ]
        }
      </script>
    </hyperframes-slideshow>
    <!-- Built-in nav capsule renders Present; do not add a wrapper-level button.
         Parent SFX player lives here — see Audio/SFX. -->
  </body>
</html>
```

`interactive` is required for decks with clickable page content or media controls. Without it, iframe pointer events are disabled by the player shell and a click on the composition can be interpreted as a player play/pause toggle instead of a slide interaction.

### Per-slide `autoplay`

`"autoplay": true` on a slide plays its first `<video>` from the start on landing; the slideshow still holds (never auto-advances), so it only saves a manual play click. Use when the video **is** the primary content and its end cues Next (cold-open promo, demo clip); not for background/ambient loops or talk-over footage, which start on the presenter's cue via `interactive`. One clip per slide.

### Presenter media, visualizers, and notes

Presenter/audience mode syncs slide position via a deck-scoped `BroadcastChannel`. If the presenter controls composition media (play/pause/seek/mute/rate), mirror native media events over that channel — media element as source of truth, never a custom button's private state, publish only from presenter mode (audience muted autoplay is a local workaround, not shared state). `BroadcastChannel` carries no user activation to the audience: try playback muted first; if `media.play()` rejects, stop chasing `timeupdate`, show an audience unlock control, store the latest intent, retry after a click/key. Full bridge in the detail file.

Wire waveform/beat-grid/canvas/timeline visualizers to the native media element so native/custom controls, presenter sync, slide-exit cleanup, and global mute share one event path. No `requestAnimationFrame` for media sync in compositions (lint rejects wall-clock loops); prefer `requestVideoFrameCallback()`, native `timeupdate`/seek as fallback. Use a dedicated `data-media-sync-wired` marker — reusing `data-wired` for rendered DOM and listeners makes pre-rendered HTML skip listener setup. Full wiring in the detail file.

The shared `<hyperframes-slideshow>` presenter already renders speaker notes as an editable textarea stored in `localStorage`; do not add deck-specific note editors when it is available. Custom wrappers that cannot use the shared chrome must use the exact storage contract in the detail file so notes migrate cleanly (prefix `hf-slideshow:presenter-notes:v1:`, `notes-storage-key` for a stable deck id, clearing saves an empty string rather than removing the value).

## Playhead-driven scene visibility

Without the engine, scenes are driven by a `root` GSAP timeline on its own clock. The visibility controller reads `window.__timelines.root.time()` via that timeline's `onUpdate` and sets opacity/visibility/pointer-events; only the active scene is visible. Scene backgrounds must be `transparent` if a Three.js canvas sits behind them; the body/html background and scene inline `background` set the visual fill.

For converted source pages, preserve design, motion language, interactive/media behavior, and presentation affordances as closely as practical; port widgets exactly where practical (custom canvas players, waveform/timeline decorations, expanding rings, playheads, hover states, wiring — source material, not polish). Audit atypical movement: scroll-scrubbed cameras, parallax, pinned sections, horizontal scrollers, snapping, translated/scaled worlds, zoom-to-element. Extract scroll-progress stops, easing, and camera/focus states and re-host on slideshow navigation (timeline positions, fragments, harness hooks); translate scroll into camera travel/zoom, never literal page-scroll in a slide. Recurring mechanics belong in the player/harness, not fragile copies.

Scroll-world sources: navigation seeks straight to the hold frame, bypassing in-timeline interpolation, so correct cameras still jump. Add the detail file's navigation-camera transition for manual changes only (direct-open/presenter UI); timeline seeks stay static/deterministic, single-frame render seeks stay correct, transition off for measurement/load/resize/validation. Wrapper sets `iframe.contentWindow.__hfCameraTransitionsEnabled = true` once the iframe is available.

Before validation, resolve source font variables. Lint accepts concrete generic stacks such as `system-ui, sans-serif` and `ui-monospace, monospace`, or real `@font-face` declarations pointing at local font files. It does not accept `font-family: var(--f-body)` / `var(--f-mono)` as render-safe.

```html
<!-- In the composition -->
<style>
  .scene-frame {
    position: absolute; top: 0; left: 0;
    width: 1920px; height: 1080px; overflow: hidden;
    opacity: 0;            /* hidden at rest; controller shows the active one */
    visibility: hidden;    /* opacity:0 alone still lets invisible frames block clicks */
    pointer-events: none;  /* inactive scenes must not swallow events */
  }
</style>

<!-- Mark the first scene's elements with their final non-hidden state so the deck
     is not blank before the controller fires; it calls updateVisibility(0) on load.
     With Three.js behind, background: transparent; 3D canvas + body color fill. -->
<div id="scene-cover" class="scene-frame clip" data-composition-id="cover"
     data-start="0" data-duration="9" style="background: transparent"><!-- content --></div>
<div id="scene-problem" class="scene-frame clip" data-composition-id="problem"
     data-start="9" data-duration="9" style="background: transparent"><!-- content --></div>

<script>
  (function () {
    window.__timelines = window.__timelines || {};
    var tl = gsap.timeline({ paused: true });
    tl.to({}, { duration: 108 }); // one to() for the full duration = seekable range
    window.__timelines["root"] = tl;
  })();
</script>

<script>
  (function () {
    var scenes = [ // all scenes, including branch scenes
      { id: "scene-cover", start: 0, end: 9 },
      { id: "scene-problem", start: 9, end: 18 },
    ];
    var lastActiveId = null;
    function updateVisibility(t) {
      for (var i = 0; i < scenes.length; i++) {
        var s = scenes[i], el = document.getElementById(s.id);
        if (!el) continue;
        var active = t >= s.start && t < s.end;
        el.style.opacity = active ? "1" : "0";
        el.style.visibility = active ? "visible" : "hidden";
        el.style.pointerEvents = active ? "auto" : "none";
        if (active && lastActiveId !== s.id) {
          lastActiveId = s.id;
          fireEntrance(el); // see Entrances; fragment reveals also go here
        }
      }
    }
    window.__hfSetTime = updateVisibility;
    updateVisibility(0); // show first slide immediately; avoids blank on load
    var root = window.__timelines && window.__timelines["root"];
    if (root) root.eventCallback("onUpdate", function () { updateVisibility(root.time()); });
  })();
</script>
```

## Imperative entrances and fragments

Seek-timeline tweens never fire without the engine, so fire imperative `gsap.from()` on scene activation (GSAP's ticker, playhead-independent). Fragments reveal on first playhead-crossing of their hold-time; bunch hold-times within 300–500 ms of scene start for snappy ArrowRight reveals. Items start `opacity: 0`, untouched by entrances until crossing, reset on re-entry.

```js
function fireEntrance(sceneEl) {
  // [data-anim] on eyebrows, headlines, subheads, card grids
  var animEls = sceneEl.querySelectorAll("[data-anim]");
  if (!animEls.length) return;
  gsap.from(animEls, { opacity: 0, y: 28, duration: 0.4, stagger: 0.07,
    ease: "power2.out", overwrite: true }); // cancel in-flight on rapid changes
}

// Fragment times are absolute composition seconds, bunched near scene start.
var fragments = [
  { time: 9.3, id: "prob-item1", revealed: false },
  { time: 9.6, id: "prob-item2", revealed: false },
];
function revealFragment(id) {
  var el = document.getElementById(id);
  if (el) gsap.fromTo(el, { opacity: 0, x: -24 },
    { opacity: 1, x: 0, duration: 0.35, ease: "power2.out", overwrite: true });
}
// Inside updateVisibility(t):
for (var f = 0; f < fragments.length; f++) {
  if (!fragments[f].revealed && t >= fragments[f].time) {
    fragments[f].revealed = true;
    revealFragment(fragments[f].id);
  }
}
// On scene re-entry, reset fragment states:
if (active && lastActiveId !== s.id && s.id === "scene-problem") {
  for (var f = 0; f < fragments.length; f++) {
    fragments[f].revealed = false;
    var pEl = document.getElementById(fragments[f].id);
    if (pEl) gsap.set(pEl, { opacity: 0, clearProps: "transform" });
  }
}
```

## Scenes bootstrap postMessage

The component needs scene ranges to map `sceneId` to playhead position; the composition (not wrapper) posts them after load. Include **every** scene — main, branch, hotspot-only — or it cannot be seeked to. `id` matches `data-composition-id`; branch scenes last, absent from the island's main slides.

```js
(function () {
  var FPS = 30, totalSeconds = 108; // match the composition's data-duration
  var scenes = [
    { id: "cover", start: 0, duration: 9 },
    { id: "problem", start: 9, duration: 9 },
    { id: "solution", start: 18, duration: 9 },
    { id: "market-sizing", start: 99, duration: 9 }, // branch scene, listed last
  ];
  function postTimeline() {
    parent.postMessage({ source: "hf-preview", type: "timeline",
      durationInFrames: totalSeconds * FPS, scenes: scenes }, "*");
  }
  // ~300ms delay so the parent frame has settled
  if (document.readyState === "complete") setTimeout(postTimeline, 300);
  else window.addEventListener("load", function () { setTimeout(postTimeline, 300); });
})();
```

## Audio/SFX

Wrapper SFX live in the parent: user-activation gates `AudioContext`/`play()`, an unclicked iframe is often autoplay-blocked, and keypresses land on the parent. Normal slide media stays in the composition; `hyperframes-player.stopMedia()` stops it on slide/sequence changes (iframe `<video>`/`<audio>`, runtime WebAudio, parent proxies). Same-slide fragments do not stop media; global parent audio (`audio-src`) is left alone. Do not hand-roll per-slide cleanup.

Every copied `<video>`/`<audio>` with a `src` must be timed for HyperFrames ownership, with `data-has-audio="true"` only for audible media (muted autoplay loops can omit it) and never `preload="none"`:

```html
<video src="assets/demo.mp4" controls playsinline preload="metadata"
  data-start="0" data-duration="96" data-has-audio="true"></video>
```

Iframe media belongs to the iframe's DOM realm: parent fallback code must not use the parent's `el instanceof HTMLMediaElement` check for iframe nodes — in real browsers it fails and leaves videos audible. Use `el.ownerDocument.defaultView.HTMLMediaElement` or a tag/duck-type guard before setting `muted` or calling `pause()`.

### Mute: built-in `<hyperframes-slideshow sound>`

`sound` on `<hyperframes-slideshow>` renders a speaker button as the **leftmost nav-capsule item** (prev/next ghost styling); no composition mute button (`#sfx-mute` coral is removed), and without `sound` the control is hidden. It tracks `muted` (default `false`, getter), reflects `data-hf-muted` on the host, mutes child player media + top-level `<audio>`/`<video>` globally, and dispatches `CustomEvent("hf-sound", { detail: { muted }, bubbles: true, composed: true })` per toggle. Browser-check iframe media after toggling: all should report `muted: true`.

Wrapper-owned `new Audio(...)` objects are not attached to the DOM, so the parent player must mirror `hf-sound` onto each clip and skip play while muted:

```js
var muted = false;
var slideshow = document.querySelector("hyperframes-slideshow");
if (slideshow) slideshow.addEventListener("hf-sound", function (e) {
  muted = e.detail && e.detail.muted === true;
  Object.keys(clips).forEach(function (name) { clips[name].muted = muted; });
});
// In the message handler: if (muted) return;
```

The composition posts sfx cues **unconditionally** and does not track mute state; the parent gates on `muted`. The full parent player (preloaded clips, first-gesture unlock priming, gated message handler) is in the detail file below.

```js
// In the composition
function playSfx(name) {
  try { parent.postMessage({ type: "hf-sfx", name: name }, "*"); } catch (e) {}
}
// playSfx("advance") next main-line slide · ("back") return from branch
// playSfx("branch-enter") entering a branch · ("fragment") fragment revealed
```

**Sourcing SFX:** resolve each file with `npx hyperframes media-use resolve --type sfx --intent "<whoosh | click | transition>" --project .` (Openverse CC0 / CC BY, bundled library offline; CC BY credits land in a `CREDITS.md` beside the resolved files), copy the files to a local `sfx/` directory next to the wrapper, and reference them by relative path. Do not fetch SFX at render time — the determinism rule forbids runtime network requests; pre-download and commit them.

## Three.js (optional)

Ambient Three.js behind the slides, under these rules; full setup code is in the detail file below.

- **Own rAF loop** — independent of the HF seek timeline and playhead position.
- **One persistent canvas** — created once; update geometry/materials in-place per scene.
- **Guard renderer creation** — WebGL may be unavailable (software-GL, some CI). Create inside try/catch once; on failure hide the canvas, expose no-op stubs, do not start the loop, and silence `console.error` during creation, restoring it in `finally`.
- **Full-bleed, behind content** — canvas fixed at `z-index: 0`, `pointer-events: none`, scene frames at `z-index: 1`, backgrounds `transparent`. Keep type legible with a radial-gradient scrim on the text container, not the scene frame, so 3D shows in the margins.
- **Mood hook** — expose `window.__threeApplyMood(sceneKey)` so the visibility controller can switch particle colors, toggle sub-objects, or change the clear color when the active scene changes.

## Foot-gun checklist

| Failure | Symptom | Fix |
| --- | --- | --- |
| Island not duplicated | No chrome/counter/prev-next | Copy island verbatim into wrapper `<hyperframes-slideshow>` |
| SFX in iframe | Transition sounds silent | SFX + unlock in parent; post `{type:'hf-sfx',name}` |
| No self-clock | Scenes stacked/wrong slide | Root timeline + `onUpdate` controller |
| Content `opacity:0`, no engine | Blank slides | `updateVisibility(0)` synchronously |
| Keydown without focus | Arrows dead | `tabindex="0"` on `<hyperframes-slideshow>` |
| Opaque scene background | 3D invisible | Transparent `.scene-frame`; fill on text scrim |
| WebGL spams headless | Console noise, loop runs | Silence `console.error` in creation, restore in `finally`, guard loop on renderer |
| Branch scene not in manifest | Hotspot → blank slide | All scenes in `postTimeline()` `scenes` |
| Bright content in nav zone | Bleeds behind nav pill | Keep bottom-right ~360×140px clear; matching gradient overlay if bright there |
| Visualizer own timer | Drifts from video/controls | Media events + `media.currentTime` only |
| One `data-wired`, two meanings | Pre-rendered HTML skips listeners | Separate `data-timeline-rendered`/`data-media-sync-wired` |
| Presenter media not bridged | Audience misses play/pause/seek/mute | Mirror native events over `BroadcastChannel("hf-slideshow:"+location.pathname)` |
| Audience play blocked | Time jumps, never plays | Muted first; unlock button; stop chasing `timeupdate` |
| Audience mute publishes back | Presenter audio cuts | Publish only from presenter mode |
| Media lacks timing | Lint errors, preview/render diverge | `data-start`/`data-duration`/`data-has-audio`; no `preload="none"` |
| Font variables kept | StaticGuard errors | Concrete stacks or local `@font-face` |
| Scroll/camera source jumps | Navigation snaps | Camera transition hook; off for measurement/load/resize/validation |

## Detail Files

- `references/standalone-presenter-media.md` — full presenter/audience media bridge, media-driven visualizer wiring, and editable-notes storage contract; open when building any of those.
- `references/standalone-camera-transitions.md` — navigation camera transition CSS/JS for converted scroll/world pages; open when manual slide navigation snaps between focal points.
- `references/standalone-audio-parent.md` — full parent SFX player script (clips, unlock priming, mute gating); open when wiring wrapper-owned SFX.
- `references/standalone-threejs.md` — full Three.js setup, mood hook, rAF loop, and scrim CSS; open when adding an ambient 3D backdrop.
