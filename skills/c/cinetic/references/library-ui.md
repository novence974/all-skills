# Library: product UI

**What it is for:** the product at work, designed like a shipped product: typing, sending, a list, a card opening, a
state change, a pointer action, many things at once, integrations. Reach first for `Pointer` (any press or drag),
`PromptAnswer` (an assistant asked and answering), `RowExpand` (an item opening into its detail), `ActionMorph` (the one
action of a scene) and `NoticePile` (it keeps coming). Not here: other companies' real screens
([hosts](library-hosts.md)), joins out of a press other than `SendLaunch` (`WindowOpen`, `GrowIris` in
[turns](library-turns.md)), the product's mark ([objects](library-objects.md)). Near neighbours: `ActionMorph`
beside `MorphBox` (fx) and `CollapsePill` (turn), `SelectFrame` and `HandleGather` beside `CornerHunt` (fx) and
`CornerLine` (type); inside the category, `TaskRun` beside `RowCool`; see
[library.md](library.md#near-neighbours-across-categories) and [the product at
work](library.md#showing-the-product-at-work).

Import from the kit (`import { RowExpand, Pointer, lookLight } from '../../kit';`); the reel `library-ui` shows
every piece with its name: render it to see them move. Examples, numbers and cautions are in the detail files below.

## At a glance

<!-- library:pieces (written by scripts/library-docs.mjs from src/kit/library/catalog/; edit the catalogue, not this table) -->

| Piece | Does | About | Looks like | Reach for it for |
|---|---|---|---|---|
| [NoticePile](#noticepile) | build | 90 f | one notice lands alone and is held, then more, faster and faster, in a pile with depth; it can fold back | the "it keeps coming" beat: orders, messages or sign-ups arriving faster and faster |
| [CardFan](#cardfan) | enter, exit | 80 f | a card lands by shrinking and fans its siblings out from behind it, holds, folds them back and leaves upward | the "it is connected to the rest" beat: one card shown among its siblings |
| [BannerPop](#bannerpop) | enter | 54 f | a banner grows out of its icon, a badge pops, title and body arrive by word, a sheen crosses it once | one notification that matters |
| [RowExpand](#rowexpand) | emphasis, build | 80 f | an inbox row opens in place into its message: the same avatar, sender and subject travel to the header | one item in a list that opens into its detail |
| [PickList](#picklist) | emphasis | 70 f | a command palette: a query typed, the list travels in one move until the target row sits in the band, Enter | finding one thing among many |
| [BoardDrag](#boarddrag) | build | 80 f | a project board; the pointer lifts one card, carries it along an arc and drops it into another column | work moving forward on a board |
| [StepList](#steplist) | build, emphasis | 70 f | a stepped list carousel: the active label big beside an icon tile, neighbours fading by distance, steps accelerating | the "every format, every kind" beat: a long list of kinds said one after another |
| [TaskRun](#taskrun) | build | 80 f | rows join a card one by one with a spinner that closes to a check as the next arrives, the cadence accelerating | an agent or a setup working through its steps |
| [ActionMorph](#actionmorph) | emphasis, build | 100 f | a button becomes its own progress bar and closes into a check, the done label sliding out beside it | the one action of a scene: publish, send, deploy |
| [Pointer](#pointer) | emphasis | 40 f | a pointer that looks right: arcing, decelerating travel, a lifting shadow, a squash press and a soft ring | any press, drag or hover in a product scene |
| [PromptAnswer](#promptanswer) | build | 150 f | a prompt typed and sent, the text travels to its bubble, an answer card grows out of the composer word by word | an assistant asked and answering |
| [ChatThread](#chatthread) | build | 180 f | a chat in its window: typing dots widen into messages, a reply typed and sent from the composer, Read settles | a conversation between two people |
| [SettingsCard](#settingscard-toggleswitch-valueslider-selectframe) | build | 130 f | a settings card driven by a pointer: a toggle, a segment and a slider changed one after another | configuring the product, one control at a time |
| [ToggleSwitch](#settingscard-toggleswitch-valueslider-selectframe) | emphasis | 9 f | a switch whose knob travels with a stretch and a small overshoot while the track takes the accent | a setting turned on or off |
| [ValueSlider](#settingscard-toggleswitch-valueslider-selectframe) | emphasis | 24 f | a slider thumb follows eased keys, swelling with a soft accent halo while dragged, its value in a pill | a value dragged to a new setting |
| [CalendarWave](#calendarwave) | build | 60 f | a week fills in a wave: events appear as pale ghosts crossing the week diagonally, then take their colour | a schedule that fills itself |
| [PhoneDrop](#phonedrop) | enter, build, exit | 140 f | a phone drops in with weight, a notice settles, the camera pushes into its reply field, a reply is sent, it leaves | a message received and answered on a phone |
| [SelectFrame](#settingscard-toggleswitch-valueslider-selectframe) | emphasis | 18 f | a 2 px accent selection frame dragged open from its top-left corner, handles popping on one after another | a thing on a canvas being selected |
| [HubPill](#hubpill) | build | 75 f | words append into a hub pill that widens to fit and inks in from colour; each word brings a tool tile with a connector dot; the tiles fly out past the camera | integrations said as a line ("it connects to the tools you use"), one tool tile a word |
| [GhostFill](#ghostfill) | build | 60 f | ghost slots round a mark take their colours one app tile at a time, scattered, faster and faster, label pills popping beside a few | the "a whole set of tools in one place" beat: a registry, a suite, templates |
| [FeedRush](#feedrush) | emphasis | 80 f | a comment feed fills row by row, rushes into a vertical smear while a reading counter races, then brakes and lands on one highlighted row | the "it read all of it and found the one that matters" beat |
| [StatCount](#statcount) | enter, emphasis | 60 f | glass stat cards cut on blank over a picture, their figures appear and count up in whole numbers, each at its own rate | the cost or the scale of a problem, told in figures |
| [HandleGather](#handlegather) | emphasis | 26 f | a word types in fresh ink while small squares hop in from round the frame and lock as the handles of its selection box | a name or a title being picked out on a canvas: the opening of a design or agent tool |
| [DotCaret](#dotcaret) | enter | 40 f | a dot drops into a browser address field and stretches into the caret; the placeholder goes, the field widens, the view pushes in | a search or a request starting: the moment before typing |
| [ChipRoll](#chiproll) | emphasis | 45 f | an app chip inside a sentence rolls like a slot reel to the next tool, its neighbours faint above and below, the line closing up | the "it works with all of these" beat, said inside one line |
| [LinkPanel](#linkpanel) | build | 70 f | a column of sources joined to the rows of a panel by bracket connectors, light pulses run along them, each row lights as its pulse arrives and settles, the totals count up | the "everything flows into one place" beat: tracking, syncing, sources feeding one result |
| [BentoFly](#bentofly) | enter | 20 f | on a cut, photo tiles, solid tiles, discs and a pill arrive from every side already moving and brake into a bento grid | a world or a set of stories assembling at once: the open of a section |
| [SendLaunch](#sendlaunch) | join | 24 f | the send button lifts away and the composer falls out of frame; on the cut a small spark of pixels on a dark ground leads the app window in with a smear | a prompt sent and the product starting to work: from the request to the result |
| [FileDrop](#filedrop) | build | 40 f | the pointer carries a file in on an arc, the file swinging from its tip like a pendulum, drops it into the composer, the send button appears | a document handed to the product: a contract, a brief, a spreadsheet |
| [Cursor3D](#cursor3d) | emphasis | 20 f | a chunky extruded arrowhead cursor with a satin top, a side wall and a soft shadow glides onto a button, presses and rests with a slow tilt | a press in a soft, three-dimensional product world |
| [BackdropSwap](#backdropswap) | emphasis | 35 f | a phone holds its place at the centre while the pictures behind it hard-cut every five frames, the phone shifting a few pixels with each | the "wherever you are" beat: one product in many places |
| [FloodAway](#floodaway) | exit | 30 f | the cards round a line flood one by one with a saturated colour, keeping their shape and corners, then blow away outward, the outer ones first, turning edge-on | clearing a frame of clutter to leave one line: "too much of this", then the answer |
| [StickyType](#stickytype) | emphasis | 16 f | a sticky label appears as a square, stretches while its words type into it and draws a connector to what it annotates | a comment or a note pinned on a design, a page, a plan |
| [RowCool](#rowcool) | build | 60 f | a progress log under a shimmering header: each row lands with its verb in its icon's colour, cools to the ink as the next arrives, the block nudging up | an agent working through its steps, with each step's kind visible |
| [SkeletonSweep](#skeletonsweep) | build | 34 f | tinted skeleton bars cascade in a row a frame, then a warm band sweeps across and turns them into the real text behind it | an answer or a document being written in one go |

<!-- /library:pieces -->

## The design bar

Product UI in a film reads as real only when detailed: a generic white card with two grey lines reads as cheap.
These pieces are built that way; anything you add beside them should be too.

- Context: the focal component sits in its app (window with title bar and sidebar, palette, phone, panel with header
  and composer), not alone on the ground.
- Density inside it: avatars, names, timestamps, states and counts, small icons, hairline dividers, keyboard hints,
  hover and focus states; believable data (real names, amounts, file names, times), different in every row.
- Type hierarchy: one title weight (600-660), body 400-560, muted secondary lines; primary UI text 30 px or more at
  1080p, secondary 24 px or more.
- Surfaces: one family (`surfaceStyle(L, level, radius)`: hairline, lit top edge, layered shadow tinted to the ground,
  one light from above); radii in one scale per piece; even padding; pills padded (a quarter of the text size top and
  bottom, 0.7 at the sides: use `Pill`).
- Nothing cut: rows and labels sized for their text; scrolling lists soften only at the card's edges.
- Logos: every piece that shows an app takes `mark` (a React node, e.g. a `<Brand>`); without one it draws a neutral
  glyph tile. Never draw a look-alike of a real product's mark.
- Real third-party screens (GitHub, VS Code, Figma, Slack, a mail app): either the product's mark alone (`<Brand>`,
  `<BrandTile>`) or a faithful, detailed rebuild of its real screen (its layout, colours, icons and wording, with the
  film's content in it), from the [host screens](library-hosts.md) (`GitHubPullRequest`, `GitHubIssueColumn`,
  `VSCodeWindow`) or, for a host they lack, a current screenshot rebuilt element by element. Never a rough mock (a grey
  box with the host's name, a title bar and two lines).

Never: a screen shake or flash on a press, a card that leaves by fading while it rises, a thing that suddenly turns
the accent colour, a colour or light-dark switch with no reason, a faint gradient ground or wallpaper, a button only
partly highlighted, a line that lands the rest of its words at once while typing.

Every piece takes a look `L` (`lookLight(accent, ground)` or `lookDark(accent, ground)`), `at` (its first frame), its
content and `speed` (1 is the measured timing; it reaches the pointer, caret and checks inside). Times inside a piece
are relative to `at`. All are deterministic from the frame.

## Shared parts

### Surfaces and small parts

`surfaceStyle(L, level, radius)`; `<AppPane L w h title mark icon sidebar sideW right size>` a desktop window (three
neutral dots, the mark and name, a node at the right, an optional sidebar; children fill the content area, `paneBar(size)`
is the bar's height); `<PaneSidebar L items active heading more>`; `<SearchField L w placeholder hint>`; `<Pill L label
color icon size>` a padded tag; `<KeyHint L k size>` a key cap; `<Face name color size>` a neutral letter avatar and
`<Presence L color size>` its dot; `<MarkSlot mark icon colors size>` the passed logo or a glyph tile; `<Notice L n w
size>` a notification card (`n = { title, body, time, app, icon | letter, colors, mark }`).

### Pointer

A macOS-proportioned arrow (near-black, lit top, white outline, two-layer shadow that drifts while travelling and
closes on landing, lean into fast travel, squash press, soft ring): `<Pointer keys={[{ f, x, y }]} clicks={[f]}
size={66} exitAt={60} />`, `keys` giving the tip; it arcs and decelerates onto each target (`bow: 0` makes a move
straight, for a drag). `pointerAt(frame, keys)` and `pressOf(frame, clicks)` let a carried or pressed thing answer;
`touch` is a finger's soft contact dot instead of the arrow. Form: arrow for desktop/web under a mouse, `hand` only
for a link, `touch` on any phone or tablet screen (an arrow or hand there reads as fake and covers the label). The
target must answer the press (hover fill, dip, state change) and be 56-80 px tall. It stays visible for most of its
exit, so set `exitAt` `exitDur` frames before the next scene or shorten `exitDur`. Numbers in
[library-ui-sentence-scenes.md](library-ui-sentence-scenes.md#pointer).

### Caret, InkTyped, InkWords

`<Caret color height typing since />` (solid while typing, blinking every 15 f idle); `<InkTyped>` types on key
frames (`typingTimes`, never a burst), each character born in the accent and cooling to the ink; `<InkWords>` streams
words every 2 f. Detail in [library-ui-sentence-scenes.md](library-ui-sentence-scenes.md#caret-inktyped-inkwords).

## Pieces in detail

Each group's detail file is named at its head.

## Stacks

Detail in [library-ui-stacks-lists.md](library-ui-stacks-lists.md#stacks).

### NoticePile

### CardFan

### BannerPop

## Lists and grids

Detail in [library-ui-stacks-lists.md](library-ui-stacks-lists.md#lists-and-grids).

### RowExpand

### PickList

### BoardDrag

### StepList

### TaskRun

### CalendarWave

## Input and state

Detail in [library-ui-input-feeds.md](library-ui-input-feeds.md#input-and-state).

### PromptAnswer

### ChatThread

### ActionMorph

### SettingsCard, ToggleSwitch, ValueSlider, SelectFrame

### PhoneDrop

## Feeds, fills and links

Detail in [library-ui-input-feeds.md](library-ui-input-feeds.md#feeds-fills-and-links).

### FeedRush

### GhostFill

### LinkPanel

### StatCount

## Pieces of a sentence

Detail in [library-ui-sentence-scenes.md](library-ui-sentence-scenes.md#pieces-of-a-sentence).

### HubPill

### ChipRoll

### StickyType

### HandleGather

## Inputs and pointers

Detail in [library-ui-sentence-scenes.md](library-ui-sentence-scenes.md#inputs-and-pointers).

### DotCaret

### FileDrop

### Cursor3D

### RowCool

### SkeletonSweep

## Scenes and joins

Detail in [library-ui-sentence-scenes.md](library-ui-sentence-scenes.md#scenes-and-joins).

### BentoFly

### SendLaunch

### BackdropSwap

### FloodAway

## In the reel

Reel frames (`--film library-ui`) and the command showing just that piece in one still (in a film project;
`render --film library-ui --range a-b` for it in motion).

<!-- library:reel (written by scripts/library-docs.mjs from src/kit/library/catalog/; edit the catalogue, not this table) -->

| Piece | Reel | Frames | Strip of just this piece |
|---|---|---|---|
| NoticePile | `library-ui` | 0-169 | `node scripts/frames.mjs library --strip NoticePile` |
| CardFan | `library-ui` | 170-281 | `node scripts/frames.mjs library --strip CardFan` |
| BannerPop | `library-ui` | 282-365 | `node scripts/frames.mjs library --strip BannerPop` |
| RowExpand | `library-ui` | 366-521 | `node scripts/frames.mjs library --strip RowExpand` |
| PickList | `library-ui` | 522-633 | `node scripts/frames.mjs library --strip PickList` |
| BoardDrag | `library-ui` | 634-765 | `node scripts/frames.mjs library --strip BoardDrag` |
| StepList | `library-ui` | 766-855 | `node scripts/frames.mjs library --strip StepList` |
| TaskRun | `library-ui` | 856-955 | `node scripts/frames.mjs library --strip TaskRun` |
| ActionMorph | `library-ui` | 956-1105 | `node scripts/frames.mjs library --strip ActionMorph` |
| Pointer (in ActionMorph) | `library-ui` | 994-1062 | `node scripts/frames.mjs library --strip Pointer` |
| PromptAnswer | `library-ui` | 1106-1295 | `node scripts/frames.mjs library --strip PromptAnswer` |
| ChatThread | `library-ui` | 1296-1495 | `node scripts/frames.mjs library --strip ChatThread` |
| SettingsCard | `library-ui` | 1496-1645 | `node scripts/frames.mjs library --strip SettingsCard` |
| ToggleSwitch (in SettingsCard) | `library-ui` | 1530-1560 | `node scripts/frames.mjs library --strip ToggleSwitch` |
| ValueSlider (in SettingsCard) | `library-ui` | 1590-1630 | `node scripts/frames.mjs library --strip ValueSlider` |
| CalendarWave | `library-ui` | 1646-1745 | `node scripts/frames.mjs library --strip CalendarWave` |
| PhoneDrop | `library-ui` | 1746-1895 | `node scripts/frames.mjs library --strip PhoneDrop` |
| SelectFrame | `library-ui` | 1896-1955 | `node scripts/frames.mjs library --strip SelectFrame` |
| HubPill | `library-ui` | 1956-2045 | `node scripts/frames.mjs library --strip HubPill` |
| GhostFill | `library-ui` | 2046-2135 | `node scripts/frames.mjs library --strip GhostFill` |
| FeedRush | `library-ui` | 2136-2265 | `node scripts/frames.mjs library --strip FeedRush` |
| StatCount | `library-ui` | 2266-2345 | `node scripts/frames.mjs library --strip StatCount` |
| HandleGather | `library-ui` | 2346-2395 | `node scripts/frames.mjs library --strip HandleGather` |
| DotCaret | `library-ui` | 2396-2485 | `node scripts/frames.mjs library --strip DotCaret` |
| ChipRoll | `library-ui` | 2486-2555 | `node scripts/frames.mjs library --strip ChipRoll` |
| LinkPanel | `library-ui` | 2556-2655 | `node scripts/frames.mjs library --strip LinkPanel` |
| BentoFly | `library-ui` | 2656-2695 | `node scripts/frames.mjs library --strip BentoFly` |
| SendLaunch | `library-ui` | 2696-2755 | `node scripts/frames.mjs library --strip SendLaunch` |
| FileDrop | `library-ui` | 2756-2825 | `node scripts/frames.mjs library --strip FileDrop` |
| Cursor3D | `library-ui` | 2826-2895 | `node scripts/frames.mjs library --strip Cursor3D` |
| BackdropSwap | `library-ui` | 2896-2945 | `node scripts/frames.mjs library --strip BackdropSwap` |
| FloodAway | `library-ui` | 2946-3005 | `node scripts/frames.mjs library --strip FloodAway` |
| StickyType | `library-ui` | 3006-3050 | `node scripts/frames.mjs library --strip StickyType` |
| RowCool | `library-ui` | 3051-3135 | `node scripts/frames.mjs library --strip RowCool` |
| SkeletonSweep | `library-ui` | 3136-3185 | `node scripts/frames.mjs library --strip SkeletonSweep` |

<!-- /library:reel -->

## Detail Files

- `~/workspace/custom-skills/cinetic/references/library-ui-stacks-lists.md` — stacks, lists and grids (`NoticePile`
  to `CalendarWave`): example, numbers and caution each. Open with `muse.read` before using one of those pieces.
- `~/workspace/custom-skills/cinetic/references/library-ui-input-feeds.md` — input and state, feeds, fills and
  links (`PromptAnswer` to `StatCount`). Open with `muse.read` before using one of those pieces.
- `~/workspace/custom-skills/cinetic/references/library-ui-sentence-scenes.md` — `Pointer` and caret/typing in full,
  pieces of a sentence, inputs and pointers, scenes and joins (`HubPill` to `FloodAway`). Open with `muse.read`
  before using the pointer or one of those pieces.
