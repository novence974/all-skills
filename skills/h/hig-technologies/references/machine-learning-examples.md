---
title: "Machine learning — examples, illustrations, and resources"
source: https://developer.apple.com/design/human-interface-guidelines/machine-learning
---

# Machine learning: examples, illustrations, and resources

Detail for [machine-learning.md](machine-learning.md), adapted from the Apple source above. Remote illustrations are links, not bundled assets or verified renders. Verify current SDK availability, entitlements, regional eligibility, and App Review rules before implementation.

## Worked examples and distinctions

- **Explicit vs implicit feedback:** Favouriting (marking for quick future access) and social feedback (expressing emotions toward others) look like explicit feedback but are implicit: they serve the person's own goals rather than answering an app-specific request, and the app gathers signal from them.
- **Explicit-feedback wording:** Prefer consequence-stating options such as “Suggest less pop music”, “Suggest more thrillers”, or “Mute politics for a week” over imprecise terms such as “dislike”, which do not convey consequences and can be hard to translate.
- **Implicit-feedback intent:** Viewing a photo, sharing it in a message, and adding it to a shared album does not necessarily mean positive feelings about it — one reason to combine multiple signals.
- **Update cadence:** Typing suggestions are expected to update immediately while typing; continuously updated song recommendations make individual songs hard to consider and can feel rushed or overwhelming.
- **Guided vs freeform correction:** Speech-to-text offering a list of alternative completions is guided; adjusting a Photos auto-crop by hand is freeform.
- **Trade-offs between categories:** Optimising an image-recognition app for dogs may reduce its ability to recognise cats.
- **Diverse options:** Apple Maps generally offers more than one route, such as a route without tolls, a scenic route, or a route using highways.
- **Confidence wording:** A “97% match” label on a suggested song does not by itself help someone choose; “Because you listen to pop music” is more actionable. For travel-price prediction, semantic categories such as “high chance” and “low chance” can replace ranges of numbers, and “This is a good time to buy” or “Consider waiting for a better price” can beat percentages entirely.
- **Confidence thresholds:** In Photos, high-confidence face recognition simply shows the photos containing a person; at lower confidence it asks the person to confirm before showing more.
- **Attribution wording:** “Because you've read mysteries” can introduce thriller suggestions; “New books by authors you've read” helps distinguish among options; “Because you read nonfiction” is factual where “Because you love nonfiction” implies a judgement about emotion or preference.
- **Expectation mismatches:** People might expect Photos search to cover every category they can imagine, Siri to answer ill-defined queries such as “What is the meaning of life?”, or Face ID to work from every angle. Each mismatch can make a limitation look like a defect.
- **Showing best use:** The Photos search bar placeholder “Photos, People, Places…” suggests input, and Photos describes how it scans the library to offer suggestions. Animoji responds to current conditions and suggests adjusting lighting or moving closer, and tells people it does not work well in the dark.
- **Obsolete limitation example:** Do not use the older claim that macOS has no timers. [Clock on Mac supports timers](https://support.apple.com/guide/clock-mac/apdw3d5aebf9/mac); do not replace an available timer with a reminder merely because an older snapshot described that limitation. Choose fallbacks from actual current platform capabilities.

## Illustrations in the captured guidance

- Introduction — sparkly stars suggesting intelligence, overlaid with grid lines and tinted blue: https://docs-assets.developer.apple.com/published/6fe06d9e174eb8a410485291f18f3428/technologies-machine-learning-intro%402x.png
- Explicit feedback — menu over presented content on iPhone, including “Love” and “Suggest Less Like This”: https://docs-assets.developer.apple.com/published/0e334bc6d525d9f3f7c67feda7a7d6a3/machine-learning-explicit-feedback%402x.png
- Implicit feedback — Workout on Apple Watch, “It looks like you're working out”, with “Record Outdoor Run” and “Record Indoor Run”: https://docs-assets.developer.apple.com/published/68449e74388866bc399481c1edf3c285/machine-learning-implicit-feedback%402x.png
- Calibration — Face ID setup on iPhone, face in a circular frame with tick marks and a “Get Started” button: https://docs-assets.developer.apple.com/published/35c07afee36cc51a609e574ef26d2ddf/machine-learning-calibration%402x.png
- Corrections — Camera photo of a flower in crop/straighten editing mode, grab bars and tilt wheel visible: https://docs-assets.developer.apple.com/published/5d7804fb0a2eadb8e384ae2fc6a5ae0c/machine-learning-corrections%402x.png
- Multiple options — Maps on Mac showing three routes between San Francisco and Apple Park: https://docs-assets.developer.apple.com/published/0daed168f6ffe2e94d93384a6eb01537/machine-learning-multiple-options%402x.png
- Confidence — flight tracker on iPhone, SFO to LAX June 3–7, lowest cost with a recommendation to watch over the next four weeks, “Track” and “View Flights” buttons: https://docs-assets.developer.apple.com/published/7a0d563c16ee37610e81485029b35707/machine-learning-confidence%402x.png
- Attribution — iPhone screen with a “For You” row of recommended videos: https://docs-assets.developer.apple.com/published/e071666dc22644640278e74736950868/machine-learning-attribution%402x.png
- Limitations — Memoji recording sheet on iPhone with a “Low light” message: https://docs-assets.developer.apple.com/published/fca31a41168248b160fde791dc573041/machine-learning-limitations%402x.png

## Resources

Related guidance:

- [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)
- [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)

Developer documentation:

- [Apple Intelligence and machine learning](https://developer.apple.com/documentation/TechnologyOverviews/ai-machine-learning)
- [Create ML](https://developer.apple.com/documentation/CreateML)
- [Core ML](https://developer.apple.com/documentation/CoreML)

Videos:

- [Explore prompt design & safety for on-device foundation models](https://developer.apple.com/videos/play/wwdc2025/248) (WWDC25) — thumbnail: https://devimages-cdn.apple.com/wwdc-services/images/3055294D-836B-4513-B7B0-0BC5666246B0/6F92E66E-52A5-4289-9F76-A3E6983F9250/10049_wide_250x141_1x.jpg
- [Discover machine learning & AI frameworks on Apple platforms](https://developer.apple.com/videos/play/wwdc2025/360) (WWDC25) — thumbnail: https://devimages-cdn.apple.com/wwdc-services/images/3055294D-836B-4513-B7B0-0BC5666246B0/51620FBA-75C7-46B5-BCBA-800F38AEE3A5/10048_wide_250x141_1x.jpg

## Change log of the captured guidance

- October 24, 2023 — Added art to the Corrections section.
- May 2, 2023 — Consolidated guidance into one page.
