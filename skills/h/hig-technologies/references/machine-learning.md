---
title: "Machine learning | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/machine-learning
---

# Machine learning

> Reference snapshot adapted from the Apple source above; local corrections are editorial additions, not Apple endorsements. Verify current SDK availability, entitlements, regional eligibility, and App Review rules before implementation. Platform lists, dimensions, and screenshots describe the captured version, not an exhaustive current compatibility guarantee. Remote illustrations are links, not bundled assets or verified renders.

Machine learning lets apps and games learn from data and usage patterns — image recognition, content recommendations, and the like — to improve existing experiences, create new ones, and help people accomplish more with less effort. For intelligent content creation, see [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai).

## Planning your design

Models perform tasks such as recognising images or finding relationships among numerical data. A great machine learning app depends on well-designed models as much as on a well-designed UI; for designing models, see [Create ML](https://developer.apple.com/documentation/CreateML). Keep the intended experience in mind while designing models: adjusting model behaviour can take a long time, so be prepared to change how you use data and metrics if the experience needs to change.

Because behaviour follows changing data and conditions, you cannot design reactions to a static set of scenarios. Instead, teach the app how to interpret data and react. Start by defining the role machine learning plays in the app, then use that role to define how the app receives and displays data — the input patterns (feedback, calibration) and output patterns (multiple options, confidence, attribution, limitations, corrections) below.

## The role of machine learning in your app

**Critical or complementary.** If the app still works without the feature, machine learning is complementary (keyboard QuickType suggestions); if it would not work, it is a critical dependency (Face ID face recognition). The more critical the feature, the more accuracy and reliability matter; people are more forgiving of a complementary feature whose results are not always top quality.

**Private or public.** Know what types of data the feature needs: the more sensitive the data, the more serious the consequences of inaccurate results. A health app that wrongly recommends seeing a doctor can cause anxiety and loss of trust; a music app recommending a disliked artist is an inconsequential mistake. Features using sensitive data must prioritise accuracy and reliability, and every app must protect privacy at all times.

**Proactive or reactive.** A proactive feature provides results unrequested and can prompt new tasks with unexpected, sometimes serendipitous results (Siri Suggestions proposing a shortcut from recent routines). A reactive feature responds to a request or action and helps with the current task (QuickType reacting to typing). Because people did not ask for proactive results, they tolerate low quality less; reducing intrusive or irrelevant proactive results may require additional data.

**Visible or invisible.** Visible features offer suggestions or choices people see and interact with, such as a list of likely words. Invisible features produce results people do not notice, such as the keyboard learning typing patterns to optimise each key's tap area. With visible features, people judge reliability as they choose among results; an invisible feature has a harder time communicating reliability or receiving feedback, because people may not know it exists.

**Dynamic or static.** Dynamic models improve as people interact (Face ID as faces gradually change) and often incorporate calibration and implicit or explicit feedback. Static models improve offline and affect the feature only when the app updates (Photos object recognition improving with each iOS release).

## Inputs: getting information from people

### Explicit feedback

Explicit feedback is information people provide in response to a specific request from the app, as opposed to implicit feedback gleaned from their actions. It is actionable, but it costs effort:

- Request it only when necessary; prefer learning from implicit feedback.
- Always make it voluntary, never mandatory-feeling.
- Describe each option and its consequences in simple, direct language; avoid imprecise terms such as “dislike”, which convey no consequence and can be hard to translate.
- Icons may clarify or emphasise an option, but never use an icon alone — granularity and consequences may be unclear.
- Consider multiple options, progressively more specific, so people can identify unwanted suggestions and remove them.
- Act immediately and persist the change: content people reject disappears at once and does not reappear elsewhere. Visible, remembered responses build trust in giving feedback.
- Feedback can also tune when and where results appear, not only whether they are liked.

### Implicit feedback

Implicit feedback arises from interaction and gives a wide view of behaviour and preferences without extra work. It is not required for a great machine learning app, but it can improve the experience.

- Always secure people's information with strict privacy controls; implicit feedback can gather potentially sensitive data.
- Help people control their information: say how the app gets and shares it and offer ways to restrict the flow. Effects crossing between apps can surprise people or make them assume private information is being shared, eroding trust.
- Do not let it narrow exploration. Reinforcing current behaviour helps in the short term but can worsen the experience long term if suggestions only match current interests.
- Use multiple signals where possible. Implicit feedback is indirect and intent is hard to discern from one action, so combining sources mitigates mistakes.
- Consider withholding private or sensitive suggestions: accounts and devices are shared, and people switch between personal and communal devices.
- Prioritise recent feedback — tastes change, and recent input best represents the person now (as with Face ID) — falling back to historical feedback when recent data is unavailable.
- Update predictions on a cadence matching the person's mental model of the feature: immediate for typing suggestions, not continuous where people need time to consider each result.
- Expect feedback to shift when the UI changes: even moving a button can noticeably change its amount and type without any change in benefit. Account for this when interpreting it.
- Beware confirmation bias: implicit feedback is constrained by what people can see and do, so it rarely reveals new things they might like. Do not rely on it alone.

### Calibration

Calibration is information a feature needs before it can function, such as scanning a face for Face ID. Use it only when the feature cannot function without that initial information; otherwise gather what you need through implicit or possibly explicit feedback.

- Always secure the information, and be clear about why it is needed: briefly describe the benefit, emphasising what the feature does rather than how it works.
- Collect only the most essential information; a minimal request makes people more comfortable and builds trust.
- Avoid asking more than once, and place calibration early; afterwards, evolve what you know through feedback. An exception is calibrating with an object rather than a person, such as a new field for a baseball-swing app.
- Make it quick and easy: prioritise a few important items and infer the rest, avoid information most people would have to look up, and avoid difficult actions.
- Give an explicit goal and show progress toward it, as Face ID does with its tick marks.
- If progress stalls, immediately offer actionable recommendations; never imply the person is at fault and never leave them without a clear next step.
- Confirm success and give a clear path into the feature.
- Let people cancel at any time, easily and without judgement; there is no need to message about the cancellation, since they will get another chance next time.
- Let people update or remove calibrated information, including outside the calibration flow.

## Outputs: presenting results and handling errors

### Mistakes

Mistakes are inevitable and can damage the experience and trust, even though people do not expect perfection. Anticipate and mitigate them, help people handle their full range of consequences, and learn from them only when doing so improves the app — learning can also cause unpredictability. The patterns that help are limitations (set expectations), corrections (a way to succeed despite a wrong result), attribution (insight into where suggestions come from), confidence (gauging quality to decide presentation), and explicit and implicit feedback (surfacing mistakes you might not know about).

- Match corrective actions and empathy to the consequence: an annoying keyboard suggestion and a route that causes a missed flight need different tools.
- Make frequent or predictable mistakes easy to correct, or people lose trust.
- Keep updating for evolving interests and preferences, through implicit feedback and domain information such as current trends, ideally with no work from the person.
- Address mistakes without complicating the UI. Corrections and limitations integrate seamlessly; attribution is harder to integrate, and a wrong attribution magnifies the original mistake.
- Be especially careful with proactive features: unrequested results get less patience, and their mistakes can make people feel they have less control.
- Improving one area affects others and overall accuracy, and mistakes evolve as models evolve. Use what you know about people's preferences to choose where to work.

### Corrections

Corrections let people fix mistakes, such as re-cropping a photo the app auto-cropped badly.

- Offer familiar, easy methods. Showing the steps or controls the app used helps: Photos highlights its auto-crop controls so people can refine or undo the result with the same controls.
- Provide immediate value — display the corrected content instantly, especially for critical features or direct input — and persist updates so the same correction is never needed twice.
- Let people correct their corrections, again responding immediately and persisting.
- Balance benefit against correction effort: if doing the task manually seems easier, people stop using the feature.
- Never rely on corrections to make up for low-quality results; that erodes trust and the feature's value.
- Learn from corrections — a form of implicit feedback — only when the correction will lead to higher-quality results.
- Prefer guided corrections (specific alternatives, less effort) over freeform ones (more input) when possible; combine both when it makes sense.

### Multiple options

Depending on the feature, a single result may work best; presenting multiple results gives people control, bridges the gap between predictions and what people actually want, and sets realistic expectations. Options appear as suggested options (proactive, from past interactions, such as Apple Music For You), requested options (reactive, from recent actions, such as QuickType), and corrections (such as Photos Auto-Crop).

- Prefer diverse options, balancing accuracy with variety, so people can choose what they prefer and may discover new items.
- Avoid too many options: each must be evaluated, adding cognitive load. Fit them on one screen without scrolling when possible.
- List the most likely option first, ranking by confidence when you know how it correlates with quality and using context such as time of day or location; preselect the first option when that helps people reach their goal quickly.
- Make options easy to distinguish and choose, with brief descriptions highlighting differences — important when choices are time-sensitive. Group many options into scannable categories.
- Learn from selections, which are implicit feedback, when it does not harm the experience; continuing to offer incorrect results decreases trust.

### Confidence

Confidence is a measure of certainty for a result. Not all models produce it by default; consider generating it if it can improve the experience. Higher confidence does not necessarily mean higher quality: verify that values correspond to result quality, for example across thresholds or app versions, and do not convey confidence to people if that correspondence is unsure. Know what your values mean before presenting them — prominent low-quality results erode trust even where people might forgive a complementary feature, especially with attribution or context.

- Translate values into concepts people already understand; a bare percentage does not explain how a result relates to them.
- Where attribution is not helpful, ranking or ordering can imply confidence. If confidence must be shown directly, use semantic categories rather than number ranges.
- In statistical contexts people expect numbers — weather, sports statistics, polling — show values such as intervals or percentages that help interpretation.
- Prefer actionable suggestions tied to the person's goal over numerical values when the goal is known.
- Adapt presentation by threshold: show high-confidence results directly, and ask for confirmation at lower confidence.
- When confidence is known to track quality, generally withhold low-confidence results, especially from proactive features; set a threshold below which nothing is offered.

### Attribution

An attribution expresses the basis or rationale for a result without explaining exactly how the model works. Use attributions to encourage people to change what they do, minimise the impact of mistakes, help people build a mental model of the feature, and promote long-term trust. They also help people distinguish among multiple options.

- Avoid being too specific (extra interpretive work; can feel like close watching) or too general (not useful; can feel impersonal). Strike a balance.
- Keep attributions factual and objective, based on analysis rather than implied understanding or judgement of emotions, preferences, or beliefs.
- Avoid percentages, statistics, and technical jargon, except when the result itself is statistical or technical, such as weather, sports, polling and elections, or scientific data.

### Limitations

Every feature has things it cannot do well and things it cannot do at all; when expectations mismatch capability, a limitation looks like a defect. Identify where limitations affect the experience, then set expectations before use, show how to get the best results during use, and explain inferior results when they occur.

- Help people form realistic expectations. For a rare limitation with serious effects, make people aware before they use the feature, in marketing or in context, so they can decide how to rely on it. For less serious effects, attribution may be enough.
- Demonstrate how to get the best results rather than leaving people to assume the feature does everything: placeholder text suggesting input, feedback during interaction that guides toward a result without overwhelming, and alternative ways to reach the goal instead of no results. Choose fallbacks from actual current platform capabilities, not from limitations described in older snapshots.
- Explain how a limitation caused an unsatisfactory result, so intermittent behaviour is understandable and people can adjust.
- Consider announcing when a limitation is resolved: frequent users learn to avoid failing interactions and may return to them once told.

## Platform considerations

No additional considerations for iOS, iPadOS, macOS, tvOS, visionOS, or watchOS in the captured guidance.

## Detail Files

- `~/workspace/custom-skills/hig-technologies/references/machine-learning-examples.md` — worked examples and distinctions (favouriting as implicit feedback, confidence and attribution wording, expectation mismatches, the obsolete macOS-timers example), the captured illustrations with alt descriptions and URLs, related guidance and developer-documentation links, WWDC25 videos, and the guidance change log. Open with `muse.read` when you need a concrete example, an illustration, or a resource link rather than the design rules above.
