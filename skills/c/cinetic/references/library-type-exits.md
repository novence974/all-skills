# Library: type — exits and pictures

Each piece's behaviour, example, props (defaults in parentheses), numbers and caution. Common rules
and the never-list are in [library-type.md](library-type.md); import from the kit
(`import { PushApart } from '../../kit';`).

## Exits

The mask that closes is `RiseLine`'s `leaveAt`; the hard cut on the beat is `WeightLine`'s `leaveAt` (or the end of a
Sequence).

### PushApart
An exit made by what arrives: the gap between the two halves of a short line prises open while a dot grows in it and the
camera creeps in, then a cut in: the object whole in the middle with a small settle, the halves pushed to the frame's
edges, out of focus, sliding off.
```tsx
<PushApart left="Meet" right="Pico" from={T.line} at={T.push} objSize={420} size={130} node={<AppIcon size={420} ... />} />
```
- Props: `left`, `right`, `from` (the line cuts on), `at` (the push starts), `node` (drawn at `objSize`), `objSize` (420),
  `dur` (16), `size`, `color`, `x`, `y`, `font`, `weight`.
- Numbers: phase one 16 f: the camera 1 to 1.3x, the dot 1.5 % to 16 % of the object (log space); on the cut the camera
  is 1.75x, about 40 % of each half shows at the edges, blurred 9 px, sliding off over 12 f.
- Caution: the object must be worth the frame (the product's icon, its character, its device); a generic shape wastes the
  move.

### BlockOut
An exit that is also a turn: on `at` the line is replaced by a solid block of its own width, as if the words were
selected; two frames later the block grows to cover the whole frame (the next shot starts on its colour) or snaps shut to
the right.
```tsx
<BlockOut text="Done in seconds" from={T.line} at={T.out} block={INK} cover={NIGHT} size={130} />
```
- Props: `text`, `from`, `at`, `mode` (`cover` or `collapse`), `block`, `cover`, `dur` (12 cover, 7 collapse), `size`,
  `color`, `x`, `y`, `font`, `weight`.
- Numbers: the block is the line's ink width plus 0.06 em a side and 0.86 em tall from the cap line; the cover grows in
  log space (in-out, 12 f) from the block's box to the frame.
- Caution: the next shot must start on exactly the cover's colour, or the turn reads as a colour jump.


### CutAway
A held line taken apart by cut: from `at` it loses whole words from its end, two a frame, the rest re-centring on every
step, or from its start, one every two frames, the rest staying where it was. The next phrase then cuts on alone.
```tsx
<CutAway text="Your files sit in six different apps" at={T.out} />
<CutAway text="Get data from anywhere" at={T.out} from="start" per={2} />
```
- Props: `text`, `at`, `per` (1), `step` (2 from the end, 1 from the start), `from` (`end`, `start`), `size`, `color`,
  `x`, `y`, `font`, `weight`.
- Numbers: a five-word line is gone in 3 frames from the end; from the start a word every 2-3 frames, nothing moves.
- Caution: a hard cut is still the default exit; use this when the taking apart is the point.

### SlideOff
A held line leaves sideways at speed: it creeps, then accelerates (each frame's step 1.3 times the last) and smears more as it
goes, and the cut comes while it moves. Two lines can shear apart, the first to the left and the second to the right.
```tsx
<SlideOff lines={['Plan less', 'ship more']} at={T.out} dur={14} dir="shear" size={150} />
```
- Props: `lines` (one or two), `at`, `dur` (14), `dir` (`left`, `right`, `shear`), `leaveAt` (default `at + dur`),
  `size`, `color`, `x`, `y`, `font`, `weight` (600).
- Numbers: 45 % of the width over 14 f; the smear 0.15 of the speed in px, up to 0.35 em on the last frames.
- Caution: an exit at speed belongs where the next shot starts moving the same way; before a still shot it stumbles.

### EatSquares
A name eaten from the left, a glyph a frame, while a row of solid squares grows in its place, each from a speck to full
size, until only the squares remain: the word becomes a mark or the start of a grid.
```tsx
<EatSquares text="Gridwork Studio" at={T.eat} size={96} color={ACCENT} />
```
- Props: `text`, `at`, `per` (1), `count` (4), `size`, `color`, `square`, `leaveAt`, `x`, `y`, `font`, `weight`.
- Numbers: a square starts when the eaten front passes its place and grows 22, 50, 80, 100 % over 4 f; squares 0.62
  em, 0.45 em apart, the row centred where the word was.
- Caution: the squares must lead somewhere (a mark, a grid of results).

### ClipExit
An object slides across a held line and the letters are cut at its leading edge: the line goes behind the thing the
film shows next. Sideways, the object and the line travel toward each other (the line slides into the icon while the
icon moves over it); from below, a window rises over a heading and cuts it at its top edge.
```tsx
<ClipExit text="Your team in one view" at={T.out} w={150} h={150} node={<AppIcon size={150} ... />} />
```
- Props: `text`, `at`, `dur` (2 frames a word sideways, 6 from below), `from` (`left`, `right`, `below`), `node`, `w`,
  `h`, `meet` (0.5), `rest` (from below: where the object stops), `objectAt`, `size`, `color`, `x`, `y`, `font`,
  `weight`, `idle` (true).
- Numbers: sideways a critically damped push from rest that lands on its last frame (half-way at 30 % of the time);
  the object starts a quarter em clear of the line's first letter (show it from the start with `objectAt`); from below
  6 f ease-in; the object then keeps a slow idle (`idle`).
- Caution: the object must be what the film shows next; a plain shape crossing the line reads as a wipe.

## Words and pictures

### InlineChip
A rounded picture opens inside a sentence between two words, from a sliver to its width, pushing the words apart while
the line stays centred; its picture changes every few frames and it can grow later, the picture taking over.
```tsx
<InlineChip text="We map the coast from above every morning" after={3} at={T.chip} pictures={['img/a.jpg', 'img/b.jpg']} every={12} />
```
- Props: `text`, `after` (the word before the chip), `at`, `open` (4), `w` (1.4 em), `h` (0.8 em), `pictures` (files
  under `public/` or nodes), `every` (11) or `times`, `grow` `{ at, dur, w, h }`, `words` (a frame per word), `size`,
  `color`, `chip`, `leaveAt`, `x`, `y`, `font`, `weight`.
- Numbers: opens in 4 f ease-out from 0.08 em; radius 22 % of its height; swaps by cut. For a picture that reads as
  one, set it about 2 x 1 em (the reel: `w={2.1} h={1.0}`, growing to 3.4 x 1.7 em); the default is a small inline mark.
- Caution: the chip shows what the sentence names, never a decoration; one chip a line.

### PartStack
Two words of a held line part to open a slot and small pictures cut on into it one after another, overlapping in a
loose cluster: the people, places or things the line is about arrive inside the sentence.
```tsx
<PartStack text="Every coast matters" after={0} at={T.part} pictures={['img/a.jpg', 'img/b.jpg', 'img/c.jpg']} />
```
- Props: `text`, `after` (the word before the slot), `at`, `pictures` (files under `public/` or nodes), `every` (2.5),
  `gap` (2.6 em), `size` (90), `color`, `edge`, `leaveAt`, `x`, `y`, `font` (the sans), `weight` (500), `seed`.
- Numbers: the words part 2.6 em in 9 f (expo out), the left word taking 45 % of it; the first picture 2 f in, then one
  every 2-3 f; tiles 1 x 1.15 em with a light edge, reaching above and below the words, the cluster centred in the slot
  0.15 em clear of each word; once full the slot narrows 0.2 em over 10 f.
- Caution: four to seven real pictures of the subject; never icons or grey blanks.

### SplitWord
A big word split in two around a picture: the halves cut on either side of it, the left first, their inner letters
tucked under its edges, while the picture smears vertically and swaps to the next one (`slide`: the halves slide out
from behind it instead).
```tsx
<SplitWord text="Mapping" split={3} at={T.word} pictures={['img/a.jpg', 'img/b.jpg']} swaps={[T.word + 30]} size={210} />
```
- Props: `text`, `split` (letters in the left half), `at`, `stagger` (5), `slide`, `pictures`, `swaps`, `w` (1.3 em), `h` (1 em),
  `size` (190), `color`, `leaveAt`, `x`, `y`, `font`, `weight` (600).
- Numbers: the right half 5 f after the left, each tucked 0.12 em under the picture; the picture smears 5 f before a
  swap and 1 f after.
- Caution: one word of 6-10 letters, split where both halves read; the picture is the word's subject.

### HingeWord
A word in a slot that arrives hinged on its baseline, flipping up from lying flat while it rises a little and darkens
from grey to ink; to swap, it steps back toward the grey it came from, tips back and rises out while the next word
flips up. `heat` gives that step a colour path instead, only when the colour means something.
```tsx
<HingeWord words={['Coastlines', 'Harbours', 'Islands']} times={[T.a, T.b, T.c]} x={940} size={84} />
```
- Props: `words`, `times`, `heat` (none: back toward `grey`; or paths used in turn, such as `HEAT_GOLD`, `HEAT_ROSE`), `size` (72), `color`, `grey`, `align`
  (`left`), `leaveAt`, `x`, `y`, `font`, `weight`.
- Numbers: 70 to 0 degrees over 7 f (expo out), rising 0.35 em; the step back 9 f, five steps, one every 2 f; out over 3 f to -60
  degrees.
- Caution: one word in a slot, not a whole line.

### GatherLine
The words (or letters) of a line sit scattered across the frame and drift slowly, then gather into one set line: on a
single frame, or by a short ease-in slide.
```tsx
<GatherLine text="Every note finds its place" at={T.a} gatherAt={T.a + 26} size={84} />
```
- Props: `text`, `at`, `gatherAt`, `by` (`word`, `letter`), `mode` (`snap`, `slide`), `dur` (4), `spread` (`[0.5,
  0.32]`), `drift` (4 px a frame at 1080 p), `colors` (scattered pieces shuffle colours every 3 f), `size`, `color`,
  `leaveAt`, `x`, `y`, `font`, `weight`, `seed`.
- Numbers: each piece in its own cell of a grid over the spread (never on another), drifting 3-5 px a frame along one
  shared current for 15-25 f; the snap is one frame; the slide 4 f ease-in.
- Caution: the scattered pieces are already the line's size and face, or the snap reads as a jump.
