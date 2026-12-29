# Library: type — texture and treatment

Each piece's behaviour, example, props (defaults in parentheses), numbers and caution. Common rules
and the never-list are in [library-type.md](library-type.md); import from the kit
(`import { RollType } from '../../kit';`).

## Type with a texture

### RollType
A line typed in place, character by character at an uneven pace, without a caret; its last digit then rolls like a
counter, one crisp whole step a frame with its neighbours faint above and below, holds the digit before last, and lands
on its value as a cut with a 2-frame settle while a low dash appears after it. A year becoming the next ("Spring
2027"), a version, a count.
```tsx
<RollType text="Spring 2027" from="3" at={T.year} size={160} />
```
- Props: `text`, `at`, `from` (the starting digits of the rolling tail), `per` (frames per typed character, 1.6),
  `rollDur` (frames of the last, slowing step, 5), `whole` (true: whole digits on every frame; false: the old last step
  that travels through fractions of a digit), `size`, `color`, `ghosts` (0.42), `caret`, `x`, `y`, `font`, `weight`,
  `seed`.
- A longer `from` rolls that many tail characters, each on its own, 2 f after the one before; a digit equal to its
  target holds still. Pass only the digits that change: for "5:48" from "5:42", `from="2"` rolls the 8 alone.
- `ghosts` sit 1.08 em above and below the line: with lines stacked closer (a vertical layout, a widget), `ghosts={0}`.
- Numbers: typing gaps of 0.45 to 1.75 of `per`, 1.8x after a space; the roll starts about 2 f after the last typed
  character; neighbours sit 1.08 em above and below.
- Caution: never blur the digits, never hold a frame with a digit half-rolled (`whole={false}` only for a roll that
  never rests); a roll of more than 6 steps reads as a slot machine.

### TrackedType
A word bent on a shallow crest, each letter in a thin outlined box that turns with it, its live screen coordinates
printed small above the box, a dot at its centre, and dashed loops with arrowheads running between the letters: the look
of motion tracking laid over type. `glitch` frames slice the letters for one frame each.
```tsx
<TrackedType text="Signal" at={T.word} size={400} glitch={[T.word + 44, T.word + 46]} />
```
- Props: `text`, `at`, `size`, `color`, `box`, `dot`, `path`, `bend` (-130 px at the ends), `dur` (40, the bend relaxing
  from 1.3x), `labels`, `paths` (5), `glitch`, `x`, `y`, `font`, `weight`, `seed`.
- Numbers: one box a frame; loops draw over 8 f, 1 f apart, their dashes crawling 2.2 px a frame.
- Caution: the coordinates are texture, not copy: keep them small and never put a message in them.

### TileWord
A giant word that builds itself out of a lattice: outlined cells (crosses, rings, slashes) sweep in on a tilted,
rippling plane and fill solid into a blocky word; it holds tilted, then a hard cut shows it flat and whole, every tile
with a dot at its centre, creeping. The turn of an argument, full width.
```tsx
<TileWord text="Next" at={T.turn} size={720} cell={28} />
```
- Props: `text`, `at`, `size`, `cell` (24), `color`, `ink` (the dots and grid: the ground), `dur` (14), `hold` (6),
  `leaveAt` (the tiles dissolve over 6 f), `x`, `y`, `font`, `weight` (700), `seed`.
- Numbers: the plane goes from rotateX 58, rotateY -38, rotateZ 26 and 2.3x to 24, -16, 9 and 1.32x (expo out, 14 f);
  cells appear as outlines over the first third and fill left to right; the flat word creeps 3 % over 60 f.
- Caution: one or two short words; give it the whole frame and a dark ground.

### DotWord
A word in dot-matrix, typed in letter by letter (each letter's dots pop in over two frames in a scatter), the dots soft
square LEDs. `glitch` frames slip bands of dot rows sideways for one frame.
```tsx
<DotWord text="slow" at={T.word} size={460} cell={22} glitch={[T.word + 39]} />
```
- Props: `text`, `at`, `per` (3, uneven), `size`, `cell` (22), `color`, `glitch`, `shape` (`square` or `round`), `x`,
  `y`, `font` (geist), `weight`, `seed`.
- Caution: a glitch frame is a seasoning: two in a shot at most, never on every word.

### LightWord
A wall of round lights in saturated colours, bulging like a screen seen through a lens, twinkling on twos; the camera
pulls back from big square pixels to a field of small dots while, on a dark plate in the middle, the label scrambles
through stray glyphs and finds its characters left to right. Then the coloured lights fall away column by column and
the label is redrawn in white lights on black.
```tsx
<LightWord text="2030" at={T.year} resolveAt={T.year + 40} size={260} />
```
- Props: `text`, `at`, `resolveAt` (at + 36), `decode` (24), `size`, `pitch` (34), `hues` (no purple or green in the
  default), `ground`, `bulge` (0.22), `x`, `y`, `font`, `weight`, `seed`.
- Numbers: big pixels at 3.2x the pitch hold 4 f, then pull back over 14 f (in-out); glyphs hold two frames; the fall
  is gravity with up to 4 f of stagger by column, gone in about 7 f.
- Caution: it fills the frame and is loud: a year, a number or one short word, once.

### DotDive
One letter becomes the way in: a small plain letter holds for 3 frames, cuts to the same letter in dot-matrix that grows
toward the lens, tilts back and turns into a deep field of dots the camera flies through. Cut to the next shot on its
last frame.
```tsx
<DotDive char="o" at={T.dive} dur={34} size={460} />
```
- Props: `char`, `at`, `dur` (34), `size`, `cell` (18), `color`, `dim`, `x`, `y`, `font`, `weight`, `seed`.
- Caution: the next shot must start on its last frame (`at + dur`); held longer it is an empty starfield.

## Words with a treatment

### OutlineFill
A title that is drawn before it is set: its glyphs write themselves one after another as a thin double contour, at an
uneven hand pace; then they fill from left to right, each glyph blooming in from a blur while its contour fades.
```tsx
<OutlineFill text="Field notes" at={T.title} size={240} color={ACCENT} ground={PAPER} />
```
- Props: `text`, `at`, `fillAt` (default 12 f after the last glyph is drawn), `gapMin` (3), `gapMax` (9), `fillEvery`
  (2), `size` (220), `color` (the fill), `line` (the contour), `ground` (must be the flat ground behind it), `leaveAt`,
  `x`, `y`, `font`, `weight` (700), `seed`. `drawTimes` gives the frame each glyph starts.
- Numbers: each glyph's contour draws in 4 f from its foot up; two lines about 0.018 em thick, 0.022 em apart, both
  outside the letter (strokes painted under a fill of the ground, so a variable font's overlapping inner contours
  never show, and touching glyphs share one outline); the fill one
  glyph every 2 f, each 5 f from a 0.06 em blur, the contour fading over the same frames.
- Caution: one per film, a title or a name in a heavy face; a ten-letter word takes 2-3 s to draw.

### RandomFill
A short line that comes up as if computed: its letters appear in a shuffled order across its whole length, two or three
a frame, the newest ones in a tint for 2 frames.
```tsx
<RandomFill text="Syncing your calendars" at={T.status} size={70} />
```
- Props: `text`, `at`, `rate` (2.5 letters a frame), `hold` (2), `tint`, `size` (64), `color`, `leaveAt`, `x`, `y`,
  `font`, `weight`, `seed`.
- Numbers: a 20-letter status is whole in about 8 f; no letter moves.
- Caution: up to about 30 letters; longer lines read as noise before they read as words.

### LetterRewrite
One word rewritten into the next in place: its letters go from the end, one every 2 frames, then the new word's letters
rise in from just under the baseline one by one, the line re-centring on every letter.
```tsx
<LetterRewrite from="Draft" to="Final" at={T.swap} size={150} />
```
- Props: `from`, `to`, `at`, `out` (2), `per` (2.5), `keep` (letters of a common start that stay), `size` (120),
  `color`, `toColor`, `leaveAt`, `x`, `y`, `font`, `weight`.
- Numbers: each new letter rises 0.12 em over 4 f (ease-out); the line re-centres by cut.
- Caution: short words where the change of word is the point; not for a sentence.

### ScrambleType
A decode: wrong glyphs change every few frames and lock into the real letters one by one, one or two of the wrong ones
in the accent, a soft glow behind while it scrambles. With `brackets` two corner brackets frame it and resize to the
word; `swaps` roll it to the next word inside them (the old word up and out, the new one up from below, both with a
vertical blur); `closeAt` shrinks the brackets' legs and dims the word.
```tsx
<ScrambleType text="Draft" at={T.step} brackets swaps={[{ at: T.s2, text: 'Review', size: 132 }]} closeAt={T.end} />
<ScrambleType text="Routing" at={T.label} step={1} per={1} lockAfter={2} order="left" glow={false} size={40} />
```
- Props: `text`, `at`, `step` (3), `lockAfter` (8), `per` (3), `order` (`random`, `left`), `grow` (build the string
  from the left, a glyph every n frames), `size` (90), `color`, `accent`, `glow`, `brackets`, `bracketColor`, `swaps`
  (up to three, `{ at, text, size }`), `closeAt`, `leaveAt`, `x`, `y`, `font`, `weight`, `seed`. `scrambleAt` gives the
  string at a frame.
- Numbers: glyphs every 3 f; the first two letters lock after 8 f, then one every 3 f; the roll 7 f, 70 % in the first
  3 f; brackets' legs 0.5 em, padding 0.42 em round the cap band; the close 6 f to 25 %.
- Caution: short words and labels (up to about 12 letters); a long line of noise reads as a fault.

### GradientPass
A colour gradient clipped to the glyphs passes along a line: letters appear at a soft leading edge in the first colour,
run through the colours, and a second, slower front turns them to the ink. With `from` the line is already there and
the fronts recolour it (a coloured title swept to white).
```tsx
<GradientPass text="Keep every idea without losing the thread" at={T.close} size={78} />
```
- Props: `text`, `at`, `speed` (1.4 letters a frame), `inkAfter` (18; -1 keeps the colours), `inkSpeed` (0.8), `stops`
  (`PASS_STOPS`: amber, orange, ember, brick), `soft` (3 letters), `slide` (0.4 em), `from`, `size` (96), `color`,
  `leaveAt`, `x`, `y`, `font`, `weight`.
- Numbers: a 40-letter line is revealed in about 28 f and inked by about 70 f; the ink front eases out at the end.
- Caution: one per film, on a closing line or a title; it needs a calm ground to read; keep the stops saturated (a
  pastel pink-to-blue wash reads cheap).

### TagSlap
Small tilted label tags slap across a big word one after another, each opening from its centre in three frames with its
text cropped by the opening edges.
```tsx
<TagSlap tags={[{ text: 'Launch films', at: T.a, x: 0.34, y: 0.44 }, { text: 'Product demos', at: T.b, x: 0.6, y: 0.58, rot: 2 }]} />
```
- Props: `tags` (`[{ text, at, x, y, rot }]`, places as shares of the frame), `color`, `ink`, `size` (0.075 of the
  height), `arrow`, `leaveAt`, `font`, `weight`.
- Numbers: 40 %, 75 %, 100 % of the width on the first three frames, no ease; tilted -3 to 3 degrees; a tag every 15-20 f.
- Caution: two or three tags, each a real attribute of what it sits on; sentence case, never uppercase mono.

### EchoStack
One word repeated into a stack of echoes: whole copies in rows above and below and a whole copy sliding out from behind
it to each side, every echo dimmer than the word, so the stack reads as depth and never as overprinted fragments; small
labels pop beside the upper and lower rows; then the echoes clear and the word, always whole, steps closer by cuts
until a fragment of one letter fills the frame (the way into the next scene).
```tsx
<EchoStack text="Growing" at={T.grow} labels={['team of four', 'first hundred users']} zoomAt={T.grow + 33} ground={DARK} />
```
- Props: `text`, `at`, `labels`, `labelsAt`, `zoomAt`, `size` (150), `color`, `ground` (must be the real ground),
  `leaveAt`, `x`, `y`, `font`, `weight` (600).
- Numbers: rows at 1.0 em (whole words, never cut through); the side copies a word and 0.3 em out, sliding over 3 f;
  rows +-2 at +4 f; tones: the word full, its sides and the near rows 40 %, the far rows 18 %; labels in pairs every
  3 f at 2.4 % of the frame's height; the zoom 1.7x, then 2.7x 3 f later (each held to 90 % of the frame's width, the word never cropped), then a 14x
  fragment from 5 f.
- Caution: one short word in a heavy sans on a flat ground; at most six short labels.
