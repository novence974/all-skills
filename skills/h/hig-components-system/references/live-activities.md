---
title: "Live Activities | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/live-activities
---

# Live Activities

> Imported Apple HIG reference snapshot, with local review corrections. Source attribution is retained; this is not an official Apple skill or a guarantee of current API availability. Confirm target OS/SDK, device capabilities and current linked developer documentation before implementation. Dimension tables are design references, not fixed layout contracts. No Apple app, device or entitlement validation was performed.

A Live Activity lets people track an activity, event, or task at a glance, with frequent content and status updates over a few hours and interaction with the displayed information — beyond what push notifications do. Examples: time until a food delivery arrives, live soccer-match information, real-time fitness metrics with controls to pause or cancel a workout.

Live Activities start on iPhone or iPad and appear in system locations across a person's devices (paired-device appearances depend on OS, device, account, and settings — not universally automatic):

| Platform | Location |
| --- | --- |
| iPhone and iPad | Lock Screen, Home Screen; Dynamic Island and StandBy on iPhone |
| Mac | Menu bar |
| Apple Watch | Smart Stack |
| CarPlay | CarPlay Dashboard |

Not supported in tvOS or visionOS. No additional considerations for iOS or iPadOS beyond this page.

## Presentations (anatomy)

The system chooses a presentation, or a combination, per device and location, so a Live Activity must support all four; the system also derives default appearances for other contexts from them (for example, the compact leading and trailing elements are combined into one view for Apple Watch and CarPlay).

- **Compact** — Dynamic Island when only one Live Activity is active: two elements, one leading and one trailing the TrueDepth camera, showing up-to-date essential information.
- **Minimal** — Dynamic Island when multiple Live Activities are active: two are shown, one attached to the Dynamic Island and one detached (circular or oval depending on content size). Tap opens the app; touch and hold shows expanded.
- **Expanded** — shown when a compact or minimal Live Activity is touched and held.
- **Lock Screen** — a banner at the bottom of the Lock Screen, laid out similarly to expanded. On devices without the Dynamic Island, an alert briefly shows this presentation as a banner overlaying the Home Screen or other apps.
- **StandBy** (iPhone) — appears in minimal; tapping transitions to the Lock Screen presentation scaled up 2x to fill the screen. A custom Lock Screen background color is extended to the whole screen for a seamless full-screen design.

Start with the iPhone design for each presentation, then refine for StandBy, CarPlay, and Apple Watch. Support all locations, devices, and appearances; use the specification values (see Detail Files) as guidance, since actual on-screen size may vary or change.

## Best practices

- **Defined beginning and end.** Best for short-to-medium activities that don't exceed eight hours.
- **Glanceable essentials only.** Prioritize the most useful information concisely; tapping opens the app for detail. Don't display everything.
- **No ads or promotions** — only information related to the ongoing event or task.
- **Avoid sensitive information.** Live Activities are prominently visible (Lock Screen, Always-On display) to casual observers. Show an innocuous summary and let people tap into the app for the sensitive part, or redact sensitive views and let people configure whether sensitive data shows.
- **Match the app's visual aesthetic and personality** in both dark and light appearances, so it is recognizable and connected to the app.
- **Logo mark without a container** if included; don't use the entire app icon.
- **Don't add elements to the app that draw attention to the Dynamic Island** — the Live Activity appears there while the app isn't in use, and other items can appear there while it is open.
- **Legible text:** large, heavier weight (medium or higher); small text sparingly; key information readable at a glance.

## Layouts

- Adapt to different screen sizes, presentations, and scale factors; provide appropriately sized content and assets for various devices.
- Use only the space needed; adjust element size and placement so elements fit well together.
- Use familiar layouts: templates in Apple Design Resources provide default system margins and recommended text sizes, keeping the Live Activity legible and consistent with surroundings such as the watchOS Smart Stack.
- **Consistent, concentric margins:** even matching margins between rounded shapes and the Live Activity's edges and corners, so elements don't poke into the rounded shape. For a rounded rectangle near a corner, match its corner radius to the outer radius minus the margin (SwiftUI `ContainerRelativeShape`).
- **Separate content blocks** with an inset container shape or a thick line; don't draw content all the way to the Dynamic Island's edge.
- Tip for aligning nonrounded content in rounded corners: blur it in the drawing tool — the best alignment with the outer perimeter is easier to judge blurred.
- **Change height dynamically** on the Lock Screen and in expanded as information grows or shrinks — e.g. a rideshare activity stays compact while locating a driver, then extends for pickup time and driver details.

## Colors

- Custom background colors can't be set for compact, minimal, or expanded, but can for Lock Screen; consider color and opacity carefully there. If a custom background color or image is used, ensure sufficient contrast, especially for tint colors on Always-On displays with reduced luminance.
- Dynamic Island presentations sit on a black opaque background: use bold colors for text and objects to express the app's character, stand out from other Live Activities, and reinforce relationships between elements.
- Tint the key line (shown around the Dynamic Island on dark backgrounds, e.g. Dark Mode) to match the content's colors.

## Transitions and animation

Besides extending and contracting transitions, system and custom animations run at most two seconds; the system doesn't animate on Always-On displays with reduced luminance.

- Animate to reinforce the information and draw attention to updates: default content-replace transitions, or custom scale/opacity/movement; e.g. numeric transitions for score changes, fading a timer out at zero.
- Animate layout changes (StandBy expansion, new information) by moving existing elements to their new positions rather than removing and re-adding them.
- Avoid overlapping elements: sometimes animate an element out and back in at its new position; in lists, animate only the moving element and fade the others in and out.

## Interactivity

- Tapping must open the app at the related details and actions (deep link) — don't make people navigate to find them.
- Keep actions simple and direct. Buttons and toggles take space from information; include them only for essential functionality directly related to the activity, activated once or temporarily paused/resumed (music playback, workouts, microphone recording). Prefer a single interactive element to avoid accidental taps on the wrong control.
- Consider letting people respond to an update, e.g. a rideshare button to contact the driver while waiting.
- Validate action authorization in the app/intent: a visible control does not itself authenticate a sensitive operation.

## Starting, updating, and ending

- Start at appropriate, expected times (after a food order, a rideshare request, a favorite team's match beginning) — unexpected Live Activities can be unwanted. Make it easy to turn off in the corresponding app view (e.g. unfollow a game or team), or people may disable Live Activities in Settings altogether.
- Offer an App Shortcut that starts the Live Activity (e.g. via the iPhone Action button).
- Update only when new content is available; otherwise keep the same display.
- Alert only for essential updates requiring attention. Alerts light up the screen, play the notification sound by default, and show expanded (or a banner without Dynamic Island). Don't alert too often or for non-crucial updates, and don't send push notifications for the same updates.
- Prefer one Live Activity with a dynamic layout rotating through multiple events over separate activities people must jump between (e.g. one sports activity cycling through points, substitutions, and fouls across matches).
- End immediately when the task or event ends, with a truthful final state. Ending removes it at once from the Dynamic Island and CarPlay; on the Lock Screen, Mac menu bar, and watchOS Smart Stack it can remain up to four hours. Set a custom dismissal time proportional to the activity's duration — usually 15 to 30 minutes (e.g. a rideshare summary with tipping for 30 minutes after the ride).

Frequent updates do not guarantee a refresh rate or a reliable real-time alarm. Respect ActivityKit eligibility, user settings, APNs budgets, and activity lifetime/dismissal rules for the target OS; supply timestamps and stale states.

## Presentation guidance

### Compact

- Show the most important dynamic, up-to-date information, easy to understand (e.g. two team logos and the score).
- Design leading and trailing to read as a single piece of information despite the camera between them, with consistent color and typography.
- Keep content as narrow as possible and snug against the TrueDepth camera: no padding between content and camera, don't obscure key status-bar information, keep leading and trailing similarly sized and balanced (shortened units or less precise data help).
- Both elements link to the same related app screen.

### Minimal

- Be recognizable, and show updated information rather than just a logo where possible (e.g. Timer shows remaining time, not a static icon).

### Expanded

- Expanded is an enlarged version of compact/minimal: maintain relative placement of elements so expansion is coherent and predictable.
- Wrap content tightly around the TrueDepth camera; avoid empty room around it, using space efficiently and diminishing the camera's presence.

### Lock Screen

- Don't replicate notification layouts; make a layout specific to the activity's information.
- Choose colors that work on a personalized Lock Screen (wallpapers, tint colors, widgets); use custom background/tint colors and opacity sparingly while staying legible.
- Look great with enough contrast in Dark Mode and on Always-On displays. Default background is light in light appearance and dark in dark appearance; a custom background must work in both or differ per appearance. Verify on an Always-On device with reduced luminance, where the system adapts colors.
- Verify the system-generated dismiss button color against the design; adjust with `activitySystemActionForegroundColor(_:)` if needed.
- Standard layout margin is 14 points, aligning with notifications; tighter margins only for elements like graphics or buttons, without crowding the edges.

### StandBy

- Assets must look great at the larger scale; consider a custom layout using the extra space.
- Consider the default background color: it blends with the device bezel, looks softer in the surroundings, and lets the system scale the activity slightly larger (no margins around the TrueDepth camera to account for).
- Use standard margins; don't extend graphic elements to the screen edge, or content gets cut off and looks broken.
- Verify in Night Mode, where the system applies a red tint — colors must keep enough contrast.

### CarPlay

- The system combines the compact leading and trailing elements into a single Dashboard layout. The same design applies to CarPlay and Apple Watch, so design for both.
- Interactive elements are deactivated in CarPlay. If people are likely to start or observe the activity while driving, prefer timely content over buttons and toggles, and consider that carefully before including them in a custom layout.
- For larger text or additional information, declare support for the `ActivityFamily.small` supplemental activity family for a custom layout instead of the default appearance.

### macOS

Active Live Activities appear in the menu bar of a paired Mac in compact, minimal, and expanded presentations. Clicking launches iPhone Mirroring to display the app.

### watchOS

- A Live Activity begun on iPhone appears at the top of the paired Apple Watch Smart Stack; by default the view combines the compact leading and trailing elements.
- Tapping opens the watchOS app if there is one; without one, it opens a full-screen view with a button to open the app on the paired iPhone.
- Consider a custom watchOS layout for more information and interactivity (button or toggle) — but that layout also applies in CarPlay (see above), so omit buttons/toggles there if driving use is likely.
- Focus Smart Stack space on essential information: progress (e.g. delivery arrival estimate), interactive controls (stopwatch/timer), and significant updates (e.g. score changes).

## Detail Files

- `~/workspace/custom-skills/hig-components-system/references/live-activities-specifications.md` — dimension tables for CarPlay, iOS, iPadOS, macOS, and watchOS; developer-documentation and WWDC video links; Apple HIG page change log. Open with `muse.read` when sizing a layout for a specific device/presentation or looking up a linked resource.
