# Ad formats

last-verified: 2026-11-16 · ttl-days: 120 · refresh: run scripts/ad_library.py on 5 to 10 strong advertisers in two categories, view the 30 oldest live ads, update counts/examples; re-check model names against MODEL_REGISTRY.md and Higgsfield's model list (open.higgsfield.ai).

Formats working advertisers run on Meta, how common each is, and how to make each for any business. From 336 live US Meta ads, 48 top DTC brands, pulled 2026-11-16; every ad viewed (189 images, 8 carousels, 94 videos as frame contact sheets, 45 as poster frames only). Real examples per format: `references/ad-formats-examples.md`. Hooks: `references/hooks.md`.

Counts are "all / running 60+ days"; 137 of 336 ran 60+ days. Run time is a signal, not proof: losers tend to be switched off, but heavy spenders Gymshark and Oura had nothing over two weeks. The pull was two weeks before Black Friday, inflating offer cards.

In format specs: **R** = real footage/photo, **M** = model-generated, **C** = code (HTML/CSS or edit); **L** = local service, **S** = SaaS, **P** = professional practice. DTC is as in the examples unless stated.

## What the pull showed

1. **Long runners are mostly simple stills.** Of 137 ads at 60+ days: hero stills 30, offer/price cards 15, creator endorsements 13, text statements 11, customer UGC 8, lifestyle montages 8, hands demos 7, native posts 5, catalog grids 5. 24 of the 34 oldest (203–572 days) are stills.
2. **Creator video rotates fast:** median 38.5 days, 13 of 50 reached 60 days (26% vs 41% overall). Customer UGC holds better (8 of 18, median 44.5). A batch needs lasting stills plus a stream of new UGC.
3. **Videos open on a person or a hand.** Of 94 contact-sheet videos, 46 open face-to-camera (21 captioning speech), 18 on hands holding the product; about a quarter of all 139 videos (34) open on a caption mid-sentence.
4. **Product shows early:** 192 of 197 stills at once; videos 68 of 94 within 2 seconds, 17 later, 9 never.
5. **Video phone-shot, stills studio:** 61 of 94 videos phone/native; 165 of 197 stills studio; motion graphics 7% of pull.
6. **Vertical, longer than expected:** 230 of 336 are 9:16; median video 34s, only 19 of 94 ≤15s.
7. **Winners get cloned:** 120 of 336 run as 2+ ads (up to 14); 33 first picks were exact duplicates under new IDs.
8. **Coffee runs longest, leans on hands:** 64 ads, median 84 days vs 42 rest; hands main human element in 38% vs 9%.
9. **Landing pages are ordinary:** September 2026 sweep of 17 DTC brands, 58% of ad-to-URL mentions pointed at plain product/collection/home pages. The ad must persuade; the page usually won't.

## The three routes

Take the first route the business can do, in this order.

- **Real.** Owner, staff, customer or paid creator on a phone: 9:16, 4K30, lens wiped, side window light, clip-on mic for speech. Only route for claims about a customer's experience.
- **Model** (tested 2026-11-16). Presenter/UGC-style video and exploring statics fast: Higgsfield Marketing Studio. Statics with exact copy: GPT Image 2.6 picture (Flare drafts, Sunburst finals/product consistency), HTML/CSS words. B-roll, foley, talking-object skits: Seedance 2.5 via Higgsfield or Replicate. Voiceover: ElevenLabs. Replicate is the API alternative for the same models; payloads/prices in `references/MODEL_REGISTRY.md`.
- **Code.** HyperFrames (or Remotion) cuts footage with captions, overlays, review/end cards; HTML/CSS sets exact text over photos so no misspelled model text ships. Mode: `modes/motion-ads.md`.

Truth rules: real reviews only, quoted exactly; an AI person may present/demonstrate, never pose as a customer or testimonial; before-and-afters show typical results. Full rules: `modes/ad-creative.md`.

### Higgsfield for ads

Setup, tested commands, costs, API coverage, limits: `references/ad-formats-production.md` (checked 2026-11-16, CLI 1.2.2). Marketing Studio builds ads around a product (link or photos) with a stock/generated presenter and made the most convincing face-to-camera presenter in testing; its DTC Ads Engine explores 42 static formats fast (~7 credits/image) but 3 of 4 outputs invented forbidden claims — claim-check everything, fix/rebuild copy in HTML before shipping. AI presenter modes: how-to, unboxing, showcase, TV spot; never `product_review` (fake testimonial). Transcribe clips, burn in captions, check platform AI-disclosure rules and label photorealistic AI people. Suits presenter video, hands demos/b-roll, unboxings/recipes, montages, talking object, animated explainers, fast still drafts, Ad Reference iteration of a winner.

### Lessons from a real batch

November 2026 coffee batch, 10 images/5 clips (full detail in production file): make a clean product reference image first (GPT Image 2.6 Sunburst from the real photo), pass it to every scene/video first frame so the product stays identical; set ad text in HTML/CSS, not in the model (in-photo labels/stickers may be generated); keep video text sharp via crisp first frame and small motion only; Seedance 2.5 native audio gives real foley prompted "Natural sounds only ... No speech, no music."; dialogue in double quotes comes out word for word — still speech-to-text check and burn in captions; claim-check end cards; Replicate via Python urllib 403s without a User-Agent.

## Stills

**1. Product hero still — 84/30.** Most common at any age; 9 of 34 oldest; 80/84 studio, 38 no text. Product alone, big, plain/single-color ground, ≤1 line; eye: product, then line. Fills half to two-thirds of frame, logo small. Variants: one-word tags pinned to parts; three-number stat row under it.
R sharp real product photo: card by window, phone 2x, straight/three-quarter/top-down/in hand. M GPT Image 2.6 edits of that photo for ground/light (Flare 4 drafts, Sunburst final); never generate product from nothing. C line/tags HTML/CSS → PNG.
L finished install straight on (new water heater, neat copper), or clean van. S the one selling screen, real UI on phone. P deliverable (sample report, aligner case), or front door with team. DTC product alone.

**2. Offer or price card — 40/15** (37 stills, 3 videos; 13 text-heavy, 10 motion graphics; Black-Friday inflated). Offer number biggest, product/what you get, terms one line, deadline only if real; eye: number. 10–15s video variant cycles bundle items.
R everything in offer laid out, shot above. M GPT Image 2.6 scene behind real product. C price/strike/terms HTML, digits exact. Watch: same offer on landing page, math checked, dated offers off on end date.
L "$89 furnace tune-up through Oct 31" over tech at unit. S "First month free" over screen. P "New-patient exam $99" over room. DTC bundle + free gift.

**3. Text-on-image statement — 30/11,** median 18d (many tests, few long runners). One statement, big type, single photo, frame mostly quiet; eye: line. 2–4 lines, then product/object (product usually in frame). Real photo behind, never flat gradient alone for a physical product.
R product or object the line is about. M GPT Image 2.6 photo behind words. C brand-font HTML/CSS → PNG. Material: photo + one hook-bank sentence.
L "Your water heater has a birthday. Check the sticker." over tank label. S contrarian line over screenshot. P "Most penalties come from one form." over that form. DTC dare/timely line over product.

**4. Review, quote or press static — tagged 4/4** (2 review stacks, 2 press, all 60+), plus ≥4 quote-led ads under other labels. Quote headline, attribution under, product beside; eye: quote. Attribution first name/year/source, stars only if review has them; optional 3 callouts. Keep quote, change design = iteration loop.
R real reviews (Google/Trustpilot/store/app store) as written, permission beyond public post, real product photo. M scene around real product; never let generator write/attribute review (testing attached invented name to real review). C quote/stars/attribution HTML exact.
L Google line over tech at that job. S G2/Capterra quote, title + company size, permission. P client quote where profession rules allow (law/finance/health restrict) or press mention.

**5. Native post or meme — 9/5,** median 60d, +19 as second label; 7/9 phone-shot. Phone photo/screenshot like a friend's post: chat bubbles, search bar, story text, link sticker; eye: caption, then photo. No logo/button; platform type: outlined white text, white caption boxes, handwritten note + arrow, link sticker.
R staff/customer photo where product lives (fridge, counter, truck seat). M reference image in real place prompted as phone photo (flash, tilt, ordinary room); a real batch's native POV still read as organic. C caption boxes/stickers HTML/CSS. Watch: screenshot real + permission, or plainly brand voice; never invented customer chat, engagement numbers or app screen.
L dashboard photo, "3 water heaters before lunch", real thank-you text with permission. S "The search: how do I stop double-booking crews / The solution:" over app. P handwritten note on desk. DTC fridge/counter photo.

**6. Before and after — 4/4,** median 145.5d, highest of formats with ≥4 ads. Same thing twice labeled, or drawn change; eye: difference. Side by side, same angle/light, labels, time between; drawn avoids body photos.
R same spot/angle/light, phone on mark, dates. M drawn/whiteboard true typical change; never generated "after" of real job/body/face. C labels/dates/split. Watch: typical only; Meta restricts body/health; health claims need support.
L drain/roof/lawn/carpet — strongest for trades. S old spreadsheet vs new screen. P shoebox of receipts vs closed month. DTC drawn health, photos home goods.

**7. Us vs them — 9/2,** +3 charts as second label. Product beside generic alternative, short table; eye: two objects. 3–5 numeric rows, our side lit; long runners use unbranded stand-in.
R product photo + plain stand-in (unlabeled can/bottle). M stand-in. C table HTML exact. Watch: numbers sourced/dated, matching pack in picture; naming rival needs proof per row; generated layouts invent competitor claims — rebuild from own facts.
L "Price in writing before we start / Typical: 'depends'". S vs spreadsheet/whiteboard. P flat fee vs hourly.

**8. Catalog grid / "what you get" — 13/5** (6 stills, 5 carousels, 2 videos). Range/box contents, even grid or flat lay, one headline; eye: grid, then headline. One ground/light, optional stat row.
R flat lay overhead, phone on stand. M Sunburst unify separate photos into consistent set. C grid/stat row from real photos.
L "What's in a $149 tune-up", 12 checklist items. S features as grid of real screens. P what engagement includes.

**9. Lifestyle still — 7/6,** median 123d. Person using/holding product, one line; eye: face, then product. Plain backdrop or real room.
R staff/customer with permission, or half-day shoot. M reference image; AI person is a scene model, never captioned customer. C line over photo.
L homeowner in cool room as tech packs up (real, permission). S owner leaving 5pm, app on phone. P client + advisor at table.

## Video

Beats suit the pull's median (~30–45s). 15s cut: first 3s + best 8s proof + end card.

**10. Creator to camera — 50/13,** median 38.5d, most tested, fastest rotating; 37 under creator's page, 40/50 phone-shot. Talking to phone, product in hand, captions. First second: face + mid-sentence caption, or product at lens. Beats 0–2 hook/product, 2–10 problem/story, 10–25 use close-ups, 25–35 result/offer in their words, end card.
R paid creator who used it, or owner; one-page brief: audience, angle, 3 opening lines, must-shows, allowed/banned claims, paid-partnership label, raw 9:16 + all openings. M AI presenter (Marketing Studio how-to/unboxing/showcase/TV spot, never `product_review`), present/demo only, never "used it three weeks"; transcribe, caption, label AI. C 3 hook cuts over one body, captions, end card.
L owner/tech on job. S founder + screen inset. P dentist/attorney explaining one thing.

**11. Customer UGC testimonial — 18/8,** median 44.5d, all phone-shot, outlasts creator video. Real customer, own phone, own use. First: mid-sentence or product in hand + caption. Beats: confession/problem, what changed, use, result in their words.
R only: ask after good review, gift card/credit, written permission, disclose incentive; shot list 3 openings, in hand, in use, result, 5s sign-off. M never person; generated b-roll under real voice ok. C trims, captions, review/end card.
L homeowner on porch, fixed thing shown. S screen recording + face corner, "here's how I build Monday". P client video where allowed.

**12. Hands demo — 14/7,** median 56d, +19 second label, 11/14 phone; coffee favorite. Hands close, often no face. First: product in hand in use, frame 0. Beats: in hand, steps close-up, payoff, product beside result, offer; 10–30s.
R anyone's hands, overhead stand/POV; reach, open, use, satisfying moment, result, beside result. M Seedance image-to-video from reference, 3–5s macro (pour/steam/crinkle), native foley; never product doing what it doesn't. C step labels, captions, end card.
L tech's hands, satisfying step (filter sliding in). S hand + phone screen recording. P hands on the one form.

**13. Unboxing — 5/2,** +8 second label. Hands opening box naming contents. First: box, lid lifting. Beats: box, open, each item, exciting item, offer.
R owner/staff/customer at counter, hands fine. M Marketing Studio unboxing, presenter script only. C item labels, captions, end card.
L van doors, parts shelf. S first login/setup checklist. P welcome packet.

**14. Podcast/interview clip — 3/3,** median 203d. At mic mid-story, bold captions few words at a time. First: face at mic, caption moving. Beats: surprising claim/story 30–50s, b-roll, end card.
R real conversation, 2 clip mics, 2 phones, cut best 30–45s. M none, no AI guests. C captions, name lower-third, end card.
L owner on local podcast / 20-year tech sit-down. S founder on industry show. P partner on common mistake.

**15. Expert/professional — 5/2,** all face-to-camera. Visible credential (scrubs, title card) explaining one thing, visible first second. Beats: symptom/question, explanation, product as answer, end card.
R only real expert/credential, business tie disclosed. M never expert; insets/b-roll. C name/credential lower-third, captions, insets.
L master plumber, license on screen. S industry operator, permission. P practitioner — native format.

**16. Founder/maker — 3/3** (2 founder, 1 factory). Founder + product cut with making. First: product at lens or striking process moment. Beats: insider-only claim, how made, product, offer.
R founder phone at work, process b-roll. M Seedance only unfilmable non-proof shot; never fake factory. C captions, b-roll, end card.
L owner warehouse, "we stock 40 water heaters so you get one today". S founder in customer truck. P partner in office.

**17. Skit/comedy — 7/4.** Scene underway, caption sets up; first: mid-scene. Beats: set-up, turn, product punchline/prop, end card.
R staff/creators; label dramatization if could read real. M Seedance/AI actors plainly fictional only, never customers. C captions, end card.
L neighbor DIY fix. S dispatcher Monday. P tax-season skit.

**18. Reply to a comment — 1 tagged,** 4 videos open on bubble. Bubble top, answering; first: bubble + person/product. Beats: read, answer, proof, offer.
R owner/staff, real comment. M product macros under answer. C bubble (name blurred unless agreed), captions, end card.
L "Why so expensive?" parts + warranty. S "Does it work without signal?" screen recording. P "Do I need a lawyer for this?"

**19. Recipe/how-to — 2/1,** +9 second label. Result first, steps, product each; first: payoff + title. Beats: result, steps 1–3 labels, result beside product.
R hands overhead phone. M Seedance hero pour/steam. C step titles, captions, end card.
L "How to read your water heater's age in 10 seconds." S "Build next week's schedule in 2 minutes." P "Where to find last year's AGI."

**20. Brand/lifestyle montage — 18/8** (10 studio, 7 phone). Short well-lit use shots, little/no text; first: product close, good light. Beats: 5–8 shots 1–3s, product in each, logo/offer last.
R short shoot real setting. M Seedance from reference (Packshot/Motion templates), native foley. C cut, one caption, end card.
L day on truck, 8 shots. S app on phones in real places. P office, team, handshake.

**21. Animated/3D explainer — 3** (3D anatomy, animated illustration, animated comparison). Inside body/machine made visible; first: striking problem picture. Beats: problem, fix, product, end card.
R none. M Seedance or GPT Image 2.6 GIF storyboard. C labels/captions. Watch: animated mechanism is a claim, needs support.
L sediment cutaway, water heater. S data job→invoice. P case timeline.

## Seen once or twice (not formats yet)

First-person "Here's why" checklist over phone photo of steaks and the box (ButcherBox 13d); "News flash" that isn't news (ButcherBox 13d — skip, misleads); fit-finder body-shape chart (Honeylove 20d); in-store aisle announcement (Everyday Dose 68d); retailer co-branded cards (Helix 284d). Last two translate for local: "Now at the Main St. hardware store", "We're in your neighborhood Tuesday".

## "Real footage" by business

| | UGC | Hands demo | Proof |
|---|---|---|---|
| Local service | Tech on job, dash phone, before/after | One satisfying step, close | Google reviews, finished job |
| SaaS | Screen recording, face corner | Hand holding phone/app | G2/Capterra quotes, customer number |
| Practice | Practitioner explaining one thing | Form, tool, case file | Client quotes where allowed, press |
| DTC | Customer phone at home | Hands, package, pour | Starred reviews, before/after |

## New, untested

**GPT Image 2.6 GIFs** (Nov 4, 2026 release; output `gif`, 2–16 frames, small frames; none in pull — tests only): animated mascot, product loop (steam, sweating can, lid), reaction meme from own character/product, animated storyboard before paying for video. Prompt last frame = first or loop jumps; check platform ad preview. Specs/batch: production file.

**Talking object:** two products with cartoon faces, 3 dialogue lines, ~10s, one GPT Image 2.6 frame + Seedance image-to-video, lines in double quotes. Not in pull; test as native/skit. Detail: production file.

## Detail Files

- `references/ad-formats-examples.md` — real example ads per format (brand, days at 2026-11-16 pull, description, ad-library link) plus examples cited in specs. Open with `muse.read` when choosing/imitating a format.
- `references/ad-formats-production.md` — Higgsfield setup, tested commands, costs, API/limits; full batch lessons; GIF specs and talking-object test. Open with `muse.read` before generating with Higgsfield, Seedance or GPT Image 2.6.
