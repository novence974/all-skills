# Film grammar: rhythm, motion and devices in full

Craft detail for [film-grammar.md](film-grammar.md), where the governing rules and hard numbers
stay. Open when chaining beats, timing rhythm, tagging compositions, filling the Devices block
or building an ending. Frames are at 30 fps.

## How ideas chain: the seven devices in full

Pick at least two per film.

### 3.1 Shared element (the object becomes the next beat)
The element that matters in beat N physically becomes the element of beat N+1. A highlighted item in a feed becomes the
insight pill of the next beat. The selected option collapses into the progress bar. A confirmation line blooms into the next
button. A caption collapses into the icon of the action it names. A send button drains and becomes the window the
answer appears in. The viewer reads cause and effect without being told. Recipes: `motion/turns.md` (object hand-off).

### 3.2 Sentence relay (the line carries across cuts)
A sentence is split across shots: the outer words keep their positions and directions across a hard cut while the middle
word is replaced by the thing it describes (a word becomes a picture). Or the last word of shot A is the first word of
shot B on a new ground (carried word). The line is the thread; grounds, sizes and colours may all change.

### 3.3 Recurring hub (chapters)
A map of N objects, one per feature (N = 3 is ideal, 4 maximum), that recurs at the start of each chapter. Each time,
the camera centres a different object and **dives into it**: its interior becomes the chapter's ground. The way out is a
snap zoom-out back to the hub. For the climax the hub reassembles with the product wired into every object. This is how
a 60 s, five-feature film feels like one place instead of a deck. Recipe: `motion/turns.md` (hub and dive).

### 3.4 Hero relay (one through-line object)
One simple, instantly recognisable shape (a disc, a sphere, a rounded tile, a cursor, the product mark) sits at or near
frame centre in every scene and is *re-meant* by what attaches to it: a selection box, a progress bar docking into it, a
loading ring around it, an avatar inside it, finally the logo built from it. Keep its screen position and radius identical
(within ~5 px) on both sides of every join.

### 3.5 One invented product carried through every feature (verb ladder)
For a tool (an editor, a generator, a builder), invent one plausible artefact (a campaign, a store, a report) and run every
feature on it: select it, change it, annotate it, ship it, see it in the world. Each verb section re-uses the previous
result, so the demo is one production story with a beginning and an end. Use the client's real domain; never reuse an
artefact from someone else's film.

### 3.6 Recurring word or shape (the rhyme)
A key word returns 2-3 times in new roles (the question, the answer, the outcome). A device that opened the film closes
it (the opening mosaic returns as the end transition; the opening mark replays; the selection grammar converges into the
logo). Bookends tell the viewer "this is the end" without a title card.

### 3.7 Grounds follow the story
A film may stay on one ground. The ground, the colour mode (light or dark) and the accent change only when the story
changes place or state (evening to morning, the problem to the answer, the desk to the city), and then the whole frame
changes at once, covered by one clean turn ([ground changes](film-grammar.md#ground-changes)). Never the ground first and the card
after it, never an object that suddenly turns the accent colour, never a cross-dissolve between two grounds of
different tone (the midpoint is mud).

## 4. Rhythm

### 4.1 The pace curve
Plan beats per second, not a list (problem-reveal shown; pace is how often things change, not how
much is in frame): problem fast, piling up (0.6-0.9 s a beat); pivot ONE held beat (45-75 f)
still creeping; reveal medium, one big hit; features fast-in / readable-hold / fast-out; proof
faster; climax fastest; lockup slow, the only rest. Alternate FAST, SLOW, FAST, SLOW, FAST, HOLD,
breath gap (6-18 f) before climax and reveal.

### 4.2 Shot and beat lengths (30 fps)
A new beat every 0.8-2.2 s (30 s: 15-30 beats); inside a beat something larger than a caret
changes at least every 0.5 s except while reading; statements rest for their reading time, still
moving. Flaws: a hold with nothing to read, a beat too fast to follow — a viewer can say what
happened in every beat. Statement 30-45 f, titles 2-4 words, nothing over 1.5 s to read; reading
hold `words / 3 + 0.5` s minimum (9 words: 105 f), checked aloud. End budget: claim at full
reading time while its image moves, then lockup at most 2.5 s (75 f, claim may stay as subline),
together at most a fifth of the film (105 f under 18 s); shorten middle or claim, never reading
time, never pad the middle. Feature chapter as long as its action, usually 75-180 f, centrepiece
to 300 f; genre montages 9-18 f a shot, holographic cuts 2-8 f, transition beats 6-12 f.

### 4.3 Accelerating cadence
Lists, swaps and builds **compress**, never march: build rows 9, 9, 9, 7, 5, 4, 3, 3 f apart;
field swaps 7, 7, 7, 7, 7, 5, 5, 5, 3, 3, 3, 3, 3, 3, 4; deck entries alternating every 7-8 f.
Readable items 0.15-0.2 s (5-6 f) apart, about five readable steps at most, then one compressing
run. `stagger(i, base)` compresses with `pow(i, 0.82)`; hand-write intervals for a stronger ramp.
Deceleration is emphasis: a colour wave slowing letter by letter (2, 2, 2, 2, 3, 4, 4, 4 f)
weights the last letters; holding a line's final word ~14 f is the punch.

### 4.4 Designed silences
Near-silent opener (1-3 s) earning the music, bed entering on the first word not frame 0; breath
gaps (bed -10-20 dB, 6-18 f) before each act's hit; long-film breakdown (beat stopped 5-10 s
under the most intimate beat) so the drop lands hard; end drop-out 0.4-0.7 s before the final
kick, or a hard stop under a lockup of 2.5 s at most.

### 4.5 Cut on motion
Hard cuts land **while something moves**, on the fastest frame of an accelerating exit, never
after a settle; B enters moving the same way. A cut after a dead stop reads as "next slide" —
including into the lockup, whose mark enters mid-move.

### 4.6 Holds that are read
Never a still frame: slow life after settling (creep 0.5-1 % scale over 20 f, drift 0.5-2 px/f,
breathing light, counter, caret). Only the lockup's last moments may freeze, after creeping
(`check` excludes the last 1.5 s).

### Stay in motion
A film that stops reads as a slideshow; a move starting or ending with a jerk reads as buggy. This
is the one statement of the limits; every other page links here.

- **Nothing is ever fully still.** `frames.mjs check` fails over 15 fully still frames in a row
  before the last 1.5 s, or over 15 % of frames still, and names still runs of 9-15 f. Well-made
  films run about 7 % still. Fix a still stretch with an idle (`live`, a directed drift, a slow
  push, a breath), never a wiggle; a held beat keeps its idle.
- **Nothing stops dead.** Every landing covers most of its distance early and settles over 12-20
  more frames (exponential approach); speed reaches zero gently, never in one frame.
- **Exponential and logarithmic curves are the house way:** entrances arrive fast and settle long
  (expo-out); moves from rest ease in and out; zooms change scale by a constant ratio per frame
  (`logScale`), never linear; chained moves match speeds so the path has no corner. Never a linear
  ramp, whole-pixel stepping, a one-frame pop, a camera snap. The stepped clock
  ([two clocks](#5-two-clocks)) is for digital-by-nature content only, never position, scale or
  camera.
- **Every exit is the next entrance:** the last move hands its speed and subject to the next scene
  ([joins](#joins)).
- **Judge motion on every frame,** never on a sheet: consecutive-frame strips, the join images,
  `frames.mjs motion` (pops, dead stops, hard starts, stepping, stillness). Curves and helpers:
  [motion/entrances.md, Smooth motion](motion/entrances.md#smooth-motion).

**A result is held until it is read** (0.7-1.5 s, longer for a line by its reading time) with idle
life, then becomes the next object. Never a hold with nothing to read: an empty field waiting, a
finished state saying nothing new, a camera parked on a frame already understood.

## Action and escalation

### Clarity of action
Before, during and after, so the viewer can tell what happened. **Before (8-15 f):** actor
(pointer, finger, character, caret) and target in one frame, actor travelling on an arc, camera
may push in. **During (1-3 f contact, then 10-30 f of work):** the target visibly flips state,
then a working state naming what it does, in words or a counter ("Reading 3,412 comments"; a
percentage only when the number is the point). **After (20-45 f):** the result where the action
happened, large enough to read (UI text 30 px or more), held until read, then the next scene's
object; a press is answered by its target. **Scrolls and lists** need a reader (a counter or
marker saying what the scroll is) and a stop with a reason (the one row that matters, picked out)
— no scroll without both.

### Escalation: one, then more, then many
One thing first, alone, large, near, held 1.5-2 s; the second 0.8-1 s; then cadence compresses
(9, 7, 5, 4, 3, 3 f) while the camera pulls back, so the count grows without any frame losing its
subject. The run ends in a dense "many" frame (wall, pile, reel), then gathers into one object
(the turn's word, the result, the mark). One escalation an act; 30 s or more has two (problem and
product) or three.

## 5. Two clocks

**Digital things step, physical things ease.** Smooth clock, every frame: camera, footage, light,
objects with mass (`ease.out` / `ease.inOut`, springs). Stepped clock, on twos or threes: pixels,
mosaics, cell growth, voxels, the mark assembling, scramble glyphs, handles, a spinner at 45 deg
a frame, sprites (2-3 f a cel), stop-motion paper (5 f a step = 6 fps). Put both in one shot — a
stepped mosaic under a smooth push — the contrast reads as crafted. Stepped elements evaluate on
`fe = Math.floor(frame / 2) * 2` (twos) or `Math.floor(frame / 5) * 5` (6 fps), the camera on
`frame`. Editorial or handmade brand: **all graphics** on twos (15 fps), only photos/footage every
frame. Glass and light: everything on ones, one stepped element as a hand-made accent.

## Compositions

Tag every `BEATS.md` row; no two adjacent rows share a composition; at least four a film. Films
of 15 s or more carry one `spectacle` row (1.5-2.5 s, [menu](film-grammar.md#spectacle); continuous concept:
the concept itself). One-task, number, one-artefact and updates carry one `output-big` row
(result in macro or giant type, key words 120 px or more — number, word, picture or state),
landing before or instead of UI size, then carried into the UI.

Follow one artefact through real places when the story needs it; never two unrelated demos. Every
film has one scale jump and every UI film a macro moment; neither has to open it. A series rotates
compositions, never the same layout three times relabelled. Explaining is one claim a shot, on or
along the object, never a text column beside it. "Caption + centred card" everywhere is the
template look: card as frame (`full-ui`), detail (`macro`), or caption on the ground
(`statement`), never on a plate.

### One thing at a time

One subject and one thing to read a shot; everything else is ground, light or depth, quiet and
unreadable on purpose, never a second message. Interface one component at a time, phone-readable
(UI text 30 px or more on a 1920 frame, 40 px or more on 1080-wide, after zoom), built in steps
(frame, the row that matters, its state), never a whole dense screen at once; context (title bar,
status bar) quiet, partly off frame. A number or claim gets its own shot. The world is designed
in code — grounds, surfaces, objects, type, light; a photograph only by the bar in
[imagery](motion/imagery.md#house-rules). A statement alone on a designed, moving ground is fine,
not "plain".

## Devices

Films that look alike share concept and devices, not content. After the story and concept lines,
write a **Devices** block — one line per slot your concept family has (slots in
[film-grammar-menus.md](film-grammar-menus.md)), picked library-first ([library.md](library.md))
and from the menus below, by the story, not habit or examples (three worked blocks in
[film-grammar-examples.md](film-grammar-examples.md)). **One family of moves, varied each
recurrence:** nothing repeats identically, nothing over twice (dive plus snap-back counts as one);
the signature, the film's one visual idea (skill step 4) from story or world
([worlds.md](worlds.md)), returns 3-8 times (hook, joins, output or lockup) by a different move
each time; type arrivals count as moves, none over twice, claim arriving differently from
statements (`frames.mjs check` names repeats). **Budget:** one colour flood at most, a wall only
for a literal quantity claim, two odometers at most; each pick carries its reason.

### Strong moves often

Designed moves carry a film — camera through the product, an object becoming the next scene, type
building and transforming, a 3D turn, a library showpiece ([pick by job](library.md#pick-by-job));
plain rises and fades read as cheap however clean. **One every 3-4 s at least** (15 s: four or
more, 30 s: eight, 45 s: twelve), listed with start frames, designed joins counting; **linked**,
each ending where the next begins (object, direction, speed). Plain text rises/fades at most two
lines; showpieces are the default vocabulary; no entrance over twice. **Polished, not rushed:** a
half-done strong move is worse than a plain one — motion pass
([taste.md](taste.md#the-motion-pass)) until every frame is smooth. **Joins by class,** at least
two from the scene's own objects, [join test](#the-join-test) passing. **Not the default chain**
(flood, three-host relay, wall pulled back from, mark gathered out of it — one only if the story
calls, never most, never in that order) and **not the examples** (over two slots matching one
means re-pick the slots the story cares least about).

### Type treatment

One per film, repeated on statements from hook to claim ([type.md](type.md#8-few-words-built)): a
light sweep, a heat glow that cools, a decode, a word swap in place, type on a surface, a picture
inside the line, or the born tint — taken from the product's object or world (a kiln's heat, a
scanner's light, a receipt's paper). The born tint is one option, not the default.

### Openings

Frame 0 is never empty and already moving; the story decides what is there (hero, cost already
visible, the story's object, first words, the mark in a sting). One thing first, held long enough
to read, then a second, then more ([escalation](#action-and-escalation)). The menu — hero and the
cost, macro pull-back, cut-on stack, hot question, fast list hook, drop-in, four clocks, giant
cropped word, point to object, blueprint, with recipes and conditions — is in
[film-grammar-menus.md](film-grammar-menus.md).

### Ground changes

A film may stay on one ground throughout. Ground, colour mode and accent change only when the
story changes place or state, whole frame at once under one clean turn carrying the subject
([joins](#joins)), reason written in the join test. A ground is a flat clean colour, a real
picture or a bold designed scene, never a faint gradient
([palette rules](worlds.md#palette-rules-all-worlds)). Whole-frame turns: **dive** into the new
place (`DiveInto`, `motion/turns.md` 2.3); **iris/grow** from the action object, corners covered
(`GrowIris`, 3); **subject stays, place changes** under it (9.1); **movement through the cut**
(`WhipGate`, `Shove`); **material bridge** (`DotReveal`); **flood from an object** (`Flood`,
[kit.md](kit.md)), once at most, only covering the frame. Never ground first, an object suddenly
turning the accent, a colour flip with nothing carried, or a flash.

### Spectacle

The one shot that could never be a slide: 1.5-2.5 s, tagged `spectacle`, 15 s or more, usually
the "many" climax at 80-88 %; count its frames in `T`; one, not two. Picked by the claim — a wall
only when the claim is literally a quantity. The claim table (wall, cascade, accelerating
montage, object-lock swap, scale-out finale, morph chain, hero object in light, imagery in type,
dive to the detail, hub and dive, type spectacle, with recipes) is in
[film-grammar-menus.md](film-grammar-menus.md). It starts on the carried artefact, large; its
widest frame stays graphic: accent as thumbnail-visible shapes, at most about a tenth of the
frame; labels 28 px or more, all real content; line spectacles at most about 16 filled, labelled
endpoints, hairlines only with a filled rider, never a glow; never hundreds of tiny pale cells
or a hairline web as subject.

### Integrations

Never a row of logo tiles: one form, or none when the brief does not hinge on integrations
(`motion/cards-ui.md`). The artefact through real places (each host a real act with a real state
change, its screen a faithful, detailed rebuild), an object-lock swap, a sentence whose slot swaps
partner marks on the beat, or one host used for real in macro. A logo-only host tour takes at most
15 % of the film; the artefact is the largest text in each host (60 px or more). Other products as
real, current, full-colour marks (`<Brand>`) or faithful screen rebuilds, never rough mocks.

### Lockups

Born from what is on screen; in launch/feature films settles within 2.5 s (other formats:
[formats.md](formats.md)). An invented mark has an idea (glyph from the product's object,
`AppIcon` tile with depth, custom wordmark); vary the lockup film to film — mark alone, built in
3D then flattened, wordmark alone, mark over the last image — never the same glyph, wordmark and
small line centred by habit. Letter spacing fixed from the first frame. The ten births with
recipes are in [film-grammar-menus.md](film-grammar-menus.md); pick by the signature. The soft
scan (`motion/text.md` 10) is a finish beside the mark, not a birth.

Never a static logo card or fade to blank; centred wordmark on plain ground is the commonest
ending — prefer mark over last image, name as the sentence's last word, mark beside the product
at rest, or the product itself where the format allows. The claim on a designed ground or calm
payoff area, never a plate, fully readable (staying as the lockup's line if needed), said once.
A mid-film name reveal as the turn is fine; the end is then mark small with CTA, not a second
reveal. Explainers, brand and event films end on a card of up to 4 s, still creeping. The
product's mark is the user's file or an invented idea built once in the film; two or three
primitive rectangles are a placeholder, not a mark.

## 7. Planning discipline

1. Story block, concept line, beat list — before any motion.
2. Every beat in one `timeline.ts` (seconds -> frames once) driving picture **and** sound; total
   = sum of sequences minus overlaps.
3. Every join's class and carry written ([join test](#the-join-test)); "cut" alone is not an
   answer; no move identical or over twice ([Devices](film-grammar.md#devices)).
4. Mark held beats (one an act at most, each with idle), breath gaps, stepped-clock elements.
5. Name the poster frame in `BEATS.md` first — a crafted image, never a centred line on a ground;
   build, render and judge it alone; the film holds it 1.5 s or more.
6. Copy: titles 2-4 words, sentence case, real nouns, never lorem, no full stop unless needed.
   Stills per beat and a sheet before a full render; `taste.md` review, then the
   [polish loop](taste.md#5-the-polish-loop) — the first cut is never the film.
