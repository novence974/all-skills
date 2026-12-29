---
title: "Siri | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/siri
---

# Siri

## Scope: legacy SiriKit vs. current integration

The custom-intent, exact-phrase, donation, and Siri watch-face examples in this snapshot describe legacy SiriKit integrations. For new custom actions, evaluate [App Intents](https://developer.apple.com/documentation/appintents) and [App Shortcuts](https://developer.apple.com/design/human-interface-guidelines/app-shortcuts) against the target OS. Do not transfer the old exact-phrase or Add to Siri model to every modern integration — Add to Siri support was removed on June 5, 2023 — and check current availability of each domain, surface, and API before selecting an implementation.

> Reference snapshot adapted from the Apple source above; local corrections are editorial additions, not Apple endorsements. Verify current SDK availability, entitlements, regional eligibility, and App Review rules before implementation. Platform lists, dimensions, and screenshots describe the captured version, not an exhaustive current compatibility guarantee. Remote illustrations in the source are links, not bundled assets or verified renders.

Siri helps people accomplish everyday tasks quickly by voice, touch, or automation. With [SiriKit](https://developer.apple.com/documentation/SiriKit), an app defines the tasks it supports so people can perform them through Siri even when the app is not running; accessory makers integrate through [HomeKit](https://developer.apple.com/design/human-interface-guidelines/homekit) or [AirPlay](https://developer.apple.com/design/human-interface-guidelines/airplay). People can:

- Ask Siri to perform a system-defined task the app supports — send a message, play a song, start a workout.
- Run a *shortcut* to accelerate an app action onscreen or by voice, and adjust or combine shortcuts into multistep ones in the Shortcuts app.
- Tap a *suggestion*: Siri suggests shortcuts based on context and information the app provides.
- Control an accessory that integrates with the app.

In the captured snapshot Siri works on iPhone, iPad, Mac, Apple Watch, HomePod, and AirPods. You customize the flow and functionality of supported tasks for your business requirements, write dialogue in your company's style and tone, and design custom UI in your app's visual style.

Approach integration by learning how people use the app without voice, then: identify key tasks people perform regularly; drive engagement by telling the system about them and supporting suggestions; design natural conversational flows for voice actions; and explore hands-free use and the devices involved, such as Apple Watch or iPad.

## Intents: resolve, confirm, handle

An *intent* represents a task the app supports; app–Siri communication is based on intents. SiriKit defines *system intents* for common tasks, grouped into *domains* (messaging, calling, workouts). Prefer system intents when they fit — they are easier and still customizable. Create a *custom intent* only for tasks no system intent represents, such as ordering a meal or shopping for groceries.

Siri performs the language processing and semantic analysis that turns requests into intents, except for the personal phrase a person creates to run a shortcut: spoken exactly, Siri recognizes it without additional processing.

An intent is processed in three phases:

1. **Resolve** — agree on what the request means. Ask for everything needed and clarify ambiguity (for example, which of several contacts named Amy). Intent details such as a recipient's name are *parameters*; indicate which are required and which optional. See [Resolving the Parameters of an Intent](https://developer.apple.com/documentation/SiriKit/resolving-the-parameters-of-an-intent).
2. **Confirm** — with all information in hand, let people verify they want to complete the task; financial-impact tasks require confirmation. Surface blocking errors here rather than at payment time — for example, that a pickup location is closed. See [Confirming the Details of an Intent](https://developer.apple.com/documentation/SiriKit/confirming-the-details-of-an-intent).
3. **Handle** — perform the task and report what was done, visually and textually (for example, a coffee-order receipt); Siri can speak or display it. See [Handling an Intent](https://developer.apple.com/documentation/SiriKit/handling-an-intent).

## Suggestions

People perform only a handful of an app's actions regularly. Tell the system about regular actions and about new ones people may want, so Siri can suggest shortcuts for both at the right moment — for example, a coffee app shares its *order coffee* action for weekday-morning suggestions, and a new seasonal variation people have not tried yet.

Siri uses signals such as location, time of day, and motion (walking, running, driving) and can offer suggestions on the lock screen, in search results, or on the Siri watch face; it can also suggest system-app actions, such as adding a shared event in Calendar. Examples: suggesting *order coffee* shortly before 7:30 a.m. to a daily coffee drinker; reminding someone to turn on Do Not Disturb before a movie they bought tickets for; suggesting an automation that starts a workout and its playlist on entering the usual gym; suggesting a ride home on entering the airport after a home-bound flight.

Sharing action information also lets people create shortcuts in the Shortcuts app for the system and custom intents supported. Donation mechanics, suggested shortcuts, and watch-face relevance are in the detail file below.

## Designing the voice experience

A great voice interface makes people confident of the result even when unsure what to say, and minimizes lengthy exchanges.

**System intents:** Siri handles natural-language processing and already knows the domain dialogue, so you supply essential information and app-specific terminology rather than writing dialogue. Indicate a missing required parameter and Siri asks, for example, “Who do you want to send it to?” You can still enhance contextually — “play MyMusicApp” on entering the gym could play the workout playlist.

**Custom intents (legacy):** people start with a personal invocation phrase and must speak it precisely or Siri does not initiate the intent. Suggest a memorable phrase, and write clear, direct follow-up dialogue that completes the action in as few steps as possible, building on what you know: *Order coffee* might prompt “What size of cappuccino?”; a grocery *Add to cart* might ask “OK, what do you want?”

**Context varies** — car, workout, device in hand, HomePod — and you do not always know it. Supply information Siri can provide both vocally and visually so it can choose; through AirPods, Siri speaks. In voice-only situations Siri verbalizes onscreen information: a food-delivery confirmation might be spoken in full (“Your total is fifteen dollars, and your order will take thirty minutes to arrive at your door. Ready to order?”) where onscreen it is just “Ready to order?” For custom intents, you supply that voice-only dialogue.

## System intents

Siri defines the conversational flow; the app provides the data. The captured domains — VoIP Calling, Workouts, Lists and Notes, Media, Messaging, Payments, and Car Commands, with their individual intents — are tabled in the detail file below.

- **Respond fast and accurately; complete requests without leaving Siri whenever possible.** If the request must finish in the app, go directly to the expected destination — no intermediary screens or messages.
- **For financial impact, default to the safest and least expensive option.** Never deceive or misrepresent; do not default to the most expensive pricing level or charge extra fees without informing people.
- **For ambiguous media requests, offer alternative results** in the Siri UI so people can pick different content.
- **On Apple Watch, minimize interaction.** Prefer intelligent defaults (a nonspecific “Play music with MyMusicApp” plays a favorite playlist); if options are necessary, offer a small number of relevant choices.

### Enhance system-intent voice support

- **Create example requests** for the Help guide in the Siri interface, showing the easiest, most efficient phrasing. See [Intent Phrases](https://developer.apple.com/documentation/SiriKit/intent-phrases).
- **Define custom vocabulary** people actually use — account names, contact names, photo tags and album names, ride options, workout names. Terms must be nongeneric and unique to the app; never include other app names, terms obviously connected with other apps, inappropriate language, or reserved phrases such as *Hey Siri*. Recognition is not guaranteed.
- **Consider alternative app names** people might use (a UnicornChat app might define *Unicorn*). Never impersonate another app by listing its name.

### Custom interface for a system intent

An iOS app may supply custom elements or a full custom UI for Siri or Maps to display with the intent response; a watchOS app cannot provide custom UI for Siri on Apple Watch. See [Creating an Intents UI Extension](https://developer.apple.com/documentation/SiriKit/creating-an-intents-ui-extension).

- **Avoid extraneous or redundant information** that distracts from the action or duplicates what the system displays (see [`INParameter`](https://developer.apple.com/documentation/Intents/INParameter)).
- **The action must work without viewing the interface** — people can switch to voice-only at any time, so Siri must be able to speak the same information.
- **Use ample margins and padding**: generally 20 points between each edge and the content, aligned with the center of the app icon above the interface; content that flows naturally offscreen, such as a map, is the exception.
- **Minimize height** — no taller than half the screen, so everything is visible without scrolling alongside the prompt, spoken response, and waveform.
- **Do not show the app name or icon**; the system already does.

## Custom intents

Create a custom intent for an everyday task that fits no SiriKit domain; custom and system intents can both back shortcuts. Model the intent on the closest system-defined *intent category* (generic, information, order, start, share, create, search, download, other — verbs tabled in the detail file). Category choice shapes Siri's speech and interface controls, and can trigger requirements: the order category's financial impact means authentication before completion, with defaults such as “Ready to order?” and “OK. Ordering.”

Three response types exist: **confirmation** (people still want the action), **success** (the action has been initiated), and **error** (it cannot be completed). Several categories define default dialogue per type. Customize with a template combining your dialogue and placeholders for values the app supplies; depending on type, custom dialogue precedes or follows the default — a coffee confirmation might begin “Your large coffee with cream comes to $2.50” and end with “Ready to order?” (the share category's default success is “OK. Shared.”)

Design rules:

- **Adopt a built-in intent when one represents the action** — for example, [`INSendMessageIntent`](https://developer.apple.com/documentation/Intents/INSendMessageIntent) for messaging or [`INPlayMediaIntent`](https://developer.apple.com/documentation/Intents/INPlayMediaIntent) for media — instead of defining a custom one.
- **Pick the category that most closely matches the action.** If the primary purpose is retrieving or showing information (a sports score, the weather), use the information category; other categories add taps.
- **Accelerate common, useful, familiar tasks**, and make the intent work in every initiation scenario: voice with or without a screen, lock-screen or Siri-face suggestions, search, and multistep shortcuts.
- **Keep tasks clearly defined and not overly complex**; do not counteract the shortcut's simplicity with a lengthy conversation, and limit error opportunities.
- **Design intents to be long-lived.** Avoid date-specific or temporary-data intents (one per travel itinerary); use follow-up questions to select among upcoming trips instead.
- **Do not request permission to use Siri** when the app supports only custom intents; asking slows people down and discourages use.
- **Support background operation** so shortcuts run quickly without pulling people out of context, enabling hands-free and voice-only completion.

### Parameters and follow-up questions

Parameters (size, flavor, location) let people personalize an intent by answering follow-ups or editing values in the Shortcuts app. Defaults simplify: an *order ground coffee* intent can ask “Do you want coarse-ground coffee?” and list other grinds only if declined. In voice-only use Siri speaks the questions and returns the answers; edits in Shortcuts arrive with the next run. See [Adding User Interactivity with Siri Shortcuts and the Shortcuts App](https://developer.apple.com/documentation/SiriKit/adding-user-interactivity-with-siri-shortcuts-and-the-shortcuts-app).

- **Require as few follow-ups as possible** — often none; usually one or two at most.
- **List the smallest useful set of options**, sorted meaningfully (recency, frequency, popularity); individual menu items parse more easily than whole orders.
- **Make each question meaningful**; granular or near-identical choices make the conversation repetitive and feel like too much work.
- **Name parameters simply** — *soup*, *size*, *location*.
- **Ask for confirmation only when necessary, and never more than once.** Financial-impact tasks must confirm before completing. Destructive changes, sensitive sharing, security changes, and consequential physical actions also need appropriate authorization and recoverability; routine low-impact actions may proceed without redundant prompts.
- **Ask follow-ups conditionally** — pickup-or-delivery first, specific location only after delivery is chosen.
- **Prioritize options by context**, such as nearby pickup locations, so people need not create separate shortcuts per option.
- **Use dynamic parameter options thoughtfully**: during shortcut setup, present context-relevant values (stores closest to the device) or a comprehensive list for building the shortcut; during a run, people prefer a short list. See the `storeLocation` parameter in the [Soup Chef sample](https://developer.apple.com/documentation/SiriKit/soup-chef-accelerating-app-interactions-with-shortcuts).

Parameter summaries and other shortcut-customization mechanics are in the detail file below.

### Voice experience for custom intents

- **Write conversational dialogue**; script it and act it out to find unnatural exchanges.
- **Make errors specific**: “Sorry, we're out of chicken noodle soup,” not “Sorry, we can't complete your order.”
- **Voice responses must carry the same essential information as visuals** for HomePod, AirPods, and CarPlay use, and be concise and descriptive: “Which soup?” beats “Which one?”
- **Avoid unnecessary repetition and humor** — frequent prompts and errors are heard repeatedly; use conversational context to trim detail.
- **Support natural replies** with app-specific synonyms (for example, *bowl* for *large*, choosing “the second one”) and spoken alternatives to onscreen lists (“Which order? The one with clam chowder only or the one that includes tomato?”).
- **Exclude the app name** from responses; the system provides attribution and speaks the name less often as a shortcut is reused.
- **Never mimic or manipulate Siri**, impersonate it, reproduce its functionality, or make a response appear to come from Apple.
- **Be appropriate and respect parental controls**; never present offensive or demeaning content.
- **Avoid personal pronouns**; keep content inclusive.
- **Consider a “more options” path** into the app — “See more in *App Name*” onscreen, “More options” by voice.
- **Keep responses device-independent** across Apple Watch, HomePod, iPad, iPhone, and CarPlay; any device-specific wording must name the actual device.
- **Do not advertise**: no advertisements, marketing, or in-app purchase pitches in intent content.

## Shortcuts and suggestions

People discover and use supported intents several ways: Siri suggests a shortcut for an action performed at least once (search, lock screen, Shortcuts app); the app supplies shortcuts for actions not yet taken (Shortcuts app, Siri watch face); the Shortcuts app lists shortcuts, combines actions from different apps into multistep shortcuts, and automates them by conditions such as time of day or location. The Shortcuts app is available in macOS 12 and later and watchOS 7 and later. See [SiriKit](https://developer.apple.com/documentation/SiriKit).

### Shortcut titles, subtitles, and images

Titles and subtitles appear with suggestions; on iPhone and Apple Watch a suggestion can also show an image.

- **Be concise but descriptive.** The title conveys what happens when the shortcut runs; the subtitle supplements without duplicating it.
- **Start with a verb, sentence-style capitalization, no punctuation** — a brief instruction: *Order my favorite coffee* and *Show today's forecast*, not *Large latte* or *Weather forecast*.
- **Lead with important information**; long titles and subtitles truncate by device.
- **Exclude the app name**; the system identifies the app.
- **Localize titles and subtitles.**
- **Consider a custom image** (for example, the favorite coffee): 60×60 pt (180×180 px @3x) for iOS; 34×34 pt (68×68 px @2x) for the Siri watch face on the 44mm Apple Watch, scaled down by watchOS for smaller watches.

### Default phrases (legacy)

Apps provide default phrases at setup; people can personalize them when adding a shortcut to Siri.

- **Keep phrases short and memorable** — they must be spoken verbatim; two- and three-word phrases work best, and long phrases truncate.
- **Make them accurate and specific to the shortcut's scope**: *Reorder coffee* or *Order my usual coffee*; *Watch baseball*, not *Watch sports*. Do not imply people can vary the phrase for a different result, as *Order a large clam chowder* might suggest substituting “small” or “lobster bisque.”
- **Do not commandeer core Siri commands** — never suggest *Call 911* or include *Hey Siri*.

## Platform notes

Platform considerations in the captured snapshot: no additional considerations for iOS, iPadOS, macOS, tvOS, visionOS, or watchOS.

## Detail Files

- `~/workspace/custom-skills/hig-technologies/references/siri-legacy-intents-and-shortcuts.md` — system-intent domain table, custom-intent categories and verbs, donation rules, suggested and Siri-watch-face shortcuts, and parameter-summary/customization mechanics. Open with `muse.read` when implementing or reviewing legacy SiriKit intents, donations, or customizable shortcuts.
- `~/workspace/custom-skills/hig-technologies/references/siri-editorial-and-resources.md` — Siri pronouns and *Hey Siri* typesetting, locale translations, Shortcuts and Apple-product terminology, trademark rules, and resources. Open with `muse.read` when writing or localizing Siri-related copy or checking attribution.
