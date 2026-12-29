# Ad production detail: Higgsfield, batch lessons, GIFs, talking object

Detail behind `ad-formats.md`: Higgsfield setup, tested commands, costs and limits (checked 2026-11-16), lessons from a real November 2026 coffee batch, and two untested formats. Open this file before generating ads with Higgsfield, Seedance or GPT Image 2.6, or when checking what the tools actually did in testing. Model payloads and prices are in `MODEL_REGISTRY.md`; re-check model names against it and Higgsfield's model list (open.higgsfield.ai) on refresh.

## Higgsfield for ads (checked 2026-11-16 on higgsfield.ai and its API docs, and tested with the Higgsfield CLI 1.2.2)

- **Setup.** `npm i -g @higgsfield/cli`, then `higgsfield auth login` (opens a browser), then
  `higgsfield workspace set <id>`. The companion agent skills install with
  `npx skills add higgsfield-ai/skills`. The Higgsfield MCP connector reaches the same tools from a
  chat. Generations spend credits from the Higgsfield account.
- **Marketing Studio** builds ads around a product added by link or photos, with a presenter from
  40+ stock avatars or one you generate. Template groups: UGC, Product shot, Motion, TikTok, Ads,
  Posters and Marketplace (1,500+ templates). "Click to Ad" turns a product link into a video. "Ad
  Reference" takes a 4 to 30 second ad you upload and remakes its structure and timing around your
  product, a different presenter or a new hook. Single tools include Packshot, Macroshot Product,
  Giant Product, Mascot and ASMR Promo.
- **Marketing Studio video, tested.** `higgsfield generate create marketing_studio_video --mode
  ugc_how_to --product_ids @file --duration 15 --aspect_ratio 9:16 --resolution 720p
  --generate-audio true` cost 75 credits and took about 2 minutes. It made the most convincing
  face-to-camera presenter of anything in the test, and face to camera is the most common video
  opening in the live ads. It stayed within the facts it was given. Misses: one garbled phrase, a
  French press where the brief said pour-over, and no captions. So transcribe every clip to check
  the words, and burn in captions in the edit.
- **Which modes.** With an AI presenter, use the how-to, unboxing, product showcase or TV spot
  modes. Never `product_review` mode with an AI presenter: that is a fake testimonial. Check the ad
  platform's current AI-content disclosure rules for photorealistic AI people and label the ad.
- **DTC Ads Engine, tested.** `higgsfield marketing-studio dtc-ads generate --format-id <id>
  --product <product>` makes statics in 42 ad formats that map onto `ad-formats.md` (Customer Quote,
  Comparison Table, Organic Post, Whiteboard Explainer, Then vs Now, Social Comment, Stat Surround,
  Trending Post and more). About 7 credits and a minute per 3:4 2K high-quality image; the product
  stays consistent from uploaded product photos and the text renders cleanly. But 3 of 4 outputs
  invented things the brief forbade: a reviewer name attached to a real review, a made-up website,
  and negative claims about competitors. Use it to explore many formats fast; every output goes
  through the claim check, and the copy is fixed or rebuilt in HTML before anything ships.
- **Virality Predictor** is documented, but CLI 1.2.2 returned "Model type text is not supported by
  generate create yet". It is available in the Higgsfield web app; re-check the CLI later.
- **Length and cost.** Higgsfield's own pages give 15 seconds per Marketing Studio video in one
  place and up to 30 seconds for UGC and Motion in another; check the current Higgsfield docs.
  Their guide priced a 15-second video at 90 to 107.5 credits (about $4.41 to $5.27, checked by
  Higgsfield 2026-10-31); the test above spent 75.
- **The REST API** (`HF_API_KEY_ID` + `HF_API_KEY_SECRET`, async request and status URL) serves the
  models: Seedance 2.5 (up to 30 seconds from text, image, video or audio, from $0.118 a second),
  Kling 4.0, Genjutsu motion transfer (keeps a video's motion, swaps the character, product or
  setting) and Marketing Studio Image. Higgsfield's guide says Marketing Studio video is not in the
  public API; use the CLI, the MCP connector or the web app for it. Failed and moderated requests
  are not charged. Anything else: check the current Higgsfield docs.
- **Formats it suits:** creator-style presenter videos (as a presenter, never a customer), hands
  demos and product b-roll (Packshot, Macroshot), unboxings and recipes, lifestyle montages, the
  talking object, animated explainers, fast drafts of the still formats, and Ad Reference for
  iterating a winner (same format, new hook).

## Making it: lessons from a real batch

From a coffee batch made with these tools in November 2026 (10 images, 5 clips):

1. **Make a product reference image first.** A clean GPT Image 2.6 Sunburst product shot, made
   from the real product photo, then passed as the reference image to every scene and every video
   first frame (`input_images` on Replicate, `image[]` on OpenAI's edits endpoint). The bag stayed
   the same across all 15 assets.
2. **Set ad text in HTML/CSS over the photo, not inside the model.** Exact words, brand fonts, no
   misspellings. Text that belongs to the photo (a label, a sticker on the bag) is fine to generate.
3. **Keep text sharp in video by starting from a crisp first frame with small motion.** When the
   bag turned mid-clip, Seedance garbled a sticker date. Re-run from a first frame with the sticker
   sharp and facing camera, prompted "small natural handheld motion only", and the date stayed
   readable for the whole clip.
4. **Seedance 2.5's native audio gives real-sounding foley for free:** foil crinkle, beans into a
   grinder, a kettle pour. Prompt "Natural sounds only ... No speech, no music."
5. **Dialogue in double quotes comes out word for word.** Check it with a speech-to-text pass
   (`npx hyperframes transcribe`), then burn in captions anyway: most people watch muted.
6. **Run the claim check on end cards too.** "At your door this week" was caught and replaced with
   "Shipped by Wednesday", because the business only promises shipping within 48 hours.
7. **Calling Replicate from Python's urllib returns 403 without a User-Agent header.** Set one.

## New, untested: GPT Image 2.6 GIFs

The November 4, 2026 Images 2.6 release can return an animated GIF: set the output format to
`gif`, 2 to 16 frames (default 9), each frame shown 20 to 2,000 ms (default 200). All frames share
one image budget, so frames are small (a 1:1 GIF on Replicate is 512x512). Nobody in the pull ran one, so treat these as tests:

- **An animated brand character** (a mascot that waves, blinks or holds the product).
- **A product loop:** steam rising, a can sweating, a lid opening and closing.
- **A reaction meme** built from the brand's own character or product, for a native post.
- **An animated storyboard** before paying for video: 9 to 12 frames of the planned ad to check the
  idea and the order of shots.

From a real batch: 12 frames at 720x720 and 110 ms per frame worked for a mascot loop. Tell the
prompt the last frame must match the first, or the loop jumps (a stamp mark vanished at the seam).
Check how the GIF plays in the platform's ad preview before launch.

## New, untested: the talking object

Also from that batch: two products with cartoon faces trading three lines of dialogue, about 10
seconds, made from one GPT Image 2.6 frame and Seedance 2.5 image-to-video, with the lines in double
quotes so the speech comes out exactly. Not seen in the pull; test it as a native or skit piece.
