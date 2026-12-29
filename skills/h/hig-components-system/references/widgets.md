---
title: "Widgets | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/widgets
---

# Widgets

> Imported Apple HIG reference snapshot, with local review corrections. Source attribution is retained; this is not an official Apple skill or a guarantee of current API availability. Confirm target OS/SDK, device capabilities and current linked developer documentation before implementation. Dimension tables are design references, not fixed layout contracts. No Apple app, device or entitlement validation was performed.

A widget provides quick access to essential information and focused interactions from your app or game in additional contexts: timely, glanceable content on the iPhone/iPad Home and Lock Screens, Mac desktop and Notification Center, a horizontal or vertical Vision Pro surface, or at a fixed position in the Watch Smart Stack.

Design for size, context (devices and system experiences) and the rendering mode/color treatment they receive, together. WidgetKit provides defaults per size and context; a custom design per context can serve your content better. Example images are in `widgets-examples.md` (Detail Files).

## Families and where they appear

### System family

Small, medium, large, extra large and extra large portrait; may include interactive elements.

| Widget size | iPhone | iPad | Mac | Apple Vision Pro |
|---|---|---|---|---|
| System small | Home Screen, Today View, StandBy, CarPlay | Home Screen, Today View, Lock Screen | Desktop, Notification Center | Horizontal and vertical surfaces |
| System medium | Home Screen, Today View | Home Screen, Today View | Desktop, Notification Center | Horizontal and vertical surfaces |
| System large | Home Screen, Today View | Home Screen, Today View | Desktop, Notification Center | Horizontal and vertical surfaces |
| System extra large | Not supported | Home Screen, Today View | Desktop, Notification Center | Horizontal and vertical surfaces |
| System extra large portrait | Not supported | Not supported | Not supported | Horizontal and vertical surfaces |

### Accessory family

Circular, corner, inline and rectangular; very limited information because of their size.

| Widget size | iPhone | iPad | Apple Watch |
|---|---|---|---|
| Accessory circular | Lock Screen | Lock Screen | Watch complications, Smart Stack |
| Accessory corner | Not supported | Not supported | Watch complications |
| Accessory inline | Lock Screen | Lock Screen | Watch complications |
| Accessory rectangular | Lock Screen | Lock Screen | Watch complications, Smart Stack |

Exact point dimensions per screen and device are in `widgets-dimensions.md`.

## Appearances and rendering modes

A widget can appear full-color, monochrome with a tint color, or clear and translucent. Depending on location, device and the person's customization, the system may apply a tinted or clear appearance to the widget and its full-color images, symbols and glyphs:

- **iPhone/iPad Home Screen:** people choose light, dark, clear or tinted. Light and dark are full-color. Clear desaturates and adds translucency, highlights and the Liquid Glass material. Tinted desaturates, then applies the person's selected tint color.
- **Apple Vision Pro:** a 3D object in a frame, full-color with a glass- or paper-like coating that responds to lighting; people can instead choose a tinted appearance from system-provided color palettes.
- **iPad Lock Screen:** monochromatic, no tint color. A rectangular accessory widget is likewise monochromatic without tint on the iPhone and iPad Lock Screen, but on Apple Watch it can be a full-color or tinted complication and can appear in the Smart Stack.
- **iPhone StandBy:** scaled up with the background removed; when ambient light falls below a threshold, monochromatic with a red tint.

Each appearance uses a rendering mode set by platform and the person's settings:

- **[Full color](https://developer.apple.com/documentation/WidgetKit/WidgetRenderingMode/fullColor)** — system family widgets on all platforms; the system does not change your views' colors. Support light and dark: prefer light backgrounds for light appearance and dark for dark, use semantic system colors so text and backgrounds adapt, or put color variants in your asset catalog. See [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Asset management](https://developer.apple.com/documentation/Xcode/asset-management) and [Supporting Dark Mode](https://developer.apple.com/documentation/UIKit/supporting-dark-mode-in-your-interface).
- **[Accented](https://developer.apple.com/documentation/WidgetKit/WidgetRenderingMode/accented)** — system family widgets (except on Mac; see table) and accessory widgets on Apple Watch. The system removes the background (a tinted color effect for tinted appearance, Liquid Glass for clear) and divides views into an accent group and a primary group, applying a solid color to each. Group components accordingly with [`widgetAccentable(_:)`](https://developer.apple.com/documentation/SwiftUI/View/widgetAccentable\(_:\)). The colors applied depend on platform, rendering mode and user appearance choices — do not hard-code an assumption that both groups are always white. On Apple Watch the system tints primary content white and accented content in the watch-face color. See [Optimizing your widget for accented rendering mode and Liquid Glass](https://developer.apple.com/documentation/WidgetKit/optimizing-your-widget-for-accented-rendering-mode-and-liquid-glass).
- **[Vibrant](https://developer.apple.com/documentation/WidgetKit/WidgetRenderingMode/vibrant)** — Lock Screen on iPhone and iPad, and iPhone StandBy in low light. Text, images and gauges are desaturated and colored for the Lock Screen background or a macOS desktop; people can customize the Lock Screen tint. For legibility: pixel opacity sets the strength of the blurred background material (fully transparent lets it pass through), and brightness sets vibrancy — brighter gray, more contrast. Render images, numbers and text at full opacity; white or light gray for prominent content, darker grayscale for secondary hierarchy; confirm grayscale contrast and use opaque grayscale values rather than opacities of white.

| Platform | Full-color | Accented | Vibrant |
|---|---|---|---|
| iPhone | Home Screen, Today View, StandBy, CarPlay (background removed) | Home Screen, Today View | Lock Screen, StandBy in low light |
| iPad | Home Screen, Today View | Home Screen, Today View | Lock Screen |
| Apple Watch | Smart Stack, complications | Smart Stack, complications | Not supported |
| Mac | Desktop, Notification Center | Not supported | Desktop |
| Apple Vision Pro | Horizontal and vertical surfaces | Horizontal and vertical surfaces | Not supported |

Developer guidance: [Preparing widgets for additional platforms, contexts, and appearances](https://developer.apple.com/documentation/WidgetKit/Preparing-widgets-for-additional-contexts-and-appearances) and [`WidgetRenderingMode`](https://developer.apple.com/documentation/WidgetKit/WidgetRenderingMode).

## Best practices

- **Simple ideas tied to the app's main purpose,** timely and relevant (Weather prioritizes high/low and conditions — what people check).
- **Quick access to wanted content:** meaningful content, useful actions, deep links. Replicating an app icon offers little value.
- **Prefer dynamic information that changes through the day.** Unchanging content may lose its prominent position; keep it fresh enough to invite viewing (not minute-to-minute).
- **Look for opportunities to surprise and delight,** e.g. a unique treatment on birthdays or holidays.
- **Multiple sizes only when they add value.** Small typically shows one piece of information; larger adds layers/actions. Do not stretch small content to fill a larger area — one best size beats every size.
- **Balance density:** sparse looks unnecessary, dense is not glanceable. Essential at a glance, more on a longer look; if dense, go larger or replace text with graphics.
- **Only information directly related to the main purpose.** Larger sizes show more/detailed data but stay centered (every Calendar size shows upcoming events, widening the range).
- **Brand thoughtfully:** colors, typefaces and glyphs for recognition, without overpowering information. Logo/app icon seldom needed; a small top-right logo suffices for multi-source content.
- **Choose between automatic content and letting people customize.** Stocks lets people select tracked symbols; Podcasts automatically shows recent content. See [Making a configurable widget](https://developer.apple.com/documentation/WidgetKit/Making-a-Configurable-Widget).
- **Avoid mirroring the widget's appearance in your app** — looking like a widget without behaving like one confuses people.
- **Let people know when authentication adds value,** e.g. “Sign in to view reservations” when signed out.

### Updating content

Widgets periodically refresh but do not support continuous, real-time updates, and the system may adjust update limits.

- **Keep the widget up to date.** Set frequency from how often data changes and when people need it — tidal conditions are useful hourly though they change constantly. If people likely check more often than you can update, show when data was last updated.
- **Let the system refresh dates and times** to preserve update opportunities, and show content quickly without hiding stale data behind placeholder content. See [Keeping a widget up to date](https://developer.apple.com/documentation/WidgetKit/Keeping-a-Widget-Up-To-Date).
- **Animate transitions** to draw attention to updates: many SwiftUI views animate by default; standard and custom animations up to two seconds work. See [Animating data updates in widgets and Live Activities](https://developer.apple.com/documentation/WidgetKit/Animating-data-updates-in-widgets-and-live-activities).

### Interactivity

Tapping or clicking a widget launches its app; buttons and toggles (e.g. Reminders completing a task) act without launching. Interacting anywhere that is not a button or toggle launches the app.

- **Offer simple, relevant functionality; reserve complexity for the app** — an easy way to complete a task directly related to the content.
- **Deep-link to the right location:** details and actions directly related to the widget's content, never making people navigate there (a medium Stocks widget opens the page for that symbol).
- **Stay glanceable and uncluttered** despite multiple links, buttons and toggles; avoid app-like layouts. Size targets so people can tap or click with confidence and without accidental actions. Inline accessory widgets offer only one tap target.

### Margins and padding

Widgets scale across screens and areas; supply appropriate sizes and let the system resize (iOS: large-device content resized down; iPadOS: rendered large, scaled down for Home Screen). Guidance: `widgets-dimensions.md`, [Apple Design Resources](https://developer.apple.com/design/resources/); production: flexible [SwiftUI](https://developer.apple.com/documentation/SwiftUI).

- **Use standard margins:** 16 points for most widgets, to avoid crowding edges. Tighter 11-point margins can work for content groupings (graphics, buttons, background shapes). Margins are smaller on the Mac desktop and on the Lock Screen, including StandBy. See [`padding(_:_:)`](https://developer.apple.com/documentation/SwiftUI/View/padding\(_:_:\)).
- **Coordinate content corner radius with the widget's** using a SwiftUI container; see [`ContainerRelativeShape`](https://developer.apple.com/documentation/SwiftUI/ContainerRelativeShape).

### Text

- **Prefer the system font, text styles and SF Symbols** — at home on any platform, many weights/styles/sizes, symbols that align and scale with text. Use a custom font sparingly and glanceably; custom for large text with SF Pro for smaller text often works. See [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) and [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
- **Avoid very small font sizes:** generally 11 points or larger.
- **Avoid rasterizing text:** always use text elements and styles so text scales and VoiceOver can speak it.
- In iOS, iPadOS and visionOS, widgets support Dynamic Type sizes from Large to AX5 when you use [`Font`](https://developer.apple.com/documentation/SwiftUI/Font) for a system font or [`custom(_:size:)`](https://developer.apple.com/documentation/SwiftUI/Font/custom\(_:size:\)) for a custom font. See [Supporting Dynamic Type](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type).

### Color

- **Enhance without competing:** beautiful color draws the eye but must not block absorbing information at a glance. Your asset catalog can also specify colors for the system-generated editing-mode interface.
- **Convey meaning without relying on specific colors:** widgets can appear monochromatic (with or without a custom tint) and watchOS may invert colors by watch face. Add text and iconography.
- **Use full-color images judiciously:** tinted and clear appearances desaturate them by default; you may force full color, but it draws special attention and can feel out of place (e.g. in a clear appearance). Reserve full-color images for media content such as album art, smaller than the widget.

## Previews and placeholders

- **Realistic gallery preview** of capabilities per type/size: real data, or realistic simulated data if real data is slow.
- **Placeholder content** while loading: static components plus semi-opaque shapes (rectangles for text lines, circles/squares for glyphs/images).
- **Write a succinct description** beginning with an action verb (“See the current weather conditions and forecast for a location”, “Keep track of your upcoming events and meetings”). Avoid “This widget shows…”, “Use this widget to…” and “Add this widget.” Use approachable language and [sentence-style capitalization](https://support.apple.com/guide/applestyleguide/c-apsgb744e4a3/web#apdca93e113f1d64).
- **Group sizes with a single description,** however many sizes, so they read as perspectives on the same content, not different widgets.
- **Consider coloring the gallery Add button** with a brand color.

## Platform considerations

No additional considerations for macOS. Not supported in tvOS.

### iOS and iPadOS

Lock Screen widgets resemble watch complications and follow [Complications](https://developer.apple.com/design/human-interface-guidelines/complications) principles too. Provide useful information, not just another app launcher; design complications and Lock Screen widgets in tandem. Shapes: inline text above the clock, circular and rectangular below.

- **Support the Always-On display on iPhone:** Lock Screen widgets render with reduced luminance, so use gray levels with enough contrast to stay legible. See [Creating accessory widgets and watch complications](https://developer.apple.com/documentation/WidgetKit/Creating-accessory-widgets-and-watch-complications).
- **Offer Live Activities for real-time updates:** widgets do not show real-time information. For tracking a task or event for a limited time with frequent updates, use Live Activities; they share frameworks and design similarities with widgets, so developing both in tandem and reusing components can pay off. See [Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities) and [ActivityKit](https://developer.apple.com/documentation/ActivityKit).

#### StandBy and CarPlay

In StandBy, iPhone shows two small system family widgets side by side, scaled up to fill the Lock Screen. Supporting StandBy also ensures widgets work well in CarPlay: both use the small widget with the background removed, scaled to the Widgets-screen grid. Glanceable information and large text matter especially in CarPlay.

- **Limit rich images and color as meaning carriers in StandBy.** Scale up and rearrange text for reading at a distance, and do not use background colors, so the widget blends with the black background. See [Displaying the right widget background](https://developer.apple.com/documentation/WidgetKit/Displaying-the-right-widget-background).

### visionOS

3D objects on horizontal/vertical surfaces, persisting across Vision Pro off/on at consistent real-world scale; size, mounting and treatment shape perception. Full-color by default, accented with system tint palettes; elevated frame width and widget-unique options customizable; no systemwide light/dark (Music poster offers its own theme from album art). Adapt to surroundings (poster glanceable across the room; small productivity widget on a desk) and test all palettes/lighting, including tint-excluded elements in every palette. Thresholds, mounting and treatment: `widgets-visionos.md`. See [Updating your widgets for visionOS](https://developer.apple.com/documentation/WidgetKit/Updating-your-widgets-for-visionOS).

### watchOS

- **Provide a colorful background that conveys meaning.** Smart Stack widgets default to black; a custom color can add meaning, e.g. Stocks red for falling values, green for rising.
- **Encourage the system to display or elevate your widget in the Smart Stack** with relevancy information — location-based, or tied to ongoing system actions such as a workout. See [RelevanceKit](https://developer.apple.com/documentation/RelevanceKit).

## Resources

[Layout](https://developer.apple.com/design/human-interface-guidelines/layout); [WidgetKit](https://developer.apple.com/documentation/WidgetKit); [Developing a WidgetKit strategy](https://developer.apple.com/documentation/WidgetKit/Developing-a-WidgetKit-strategy). Videos and the change log (through December 16, 2025): `widgets-examples.md`.

## Runtime and privacy checks

Use the actual widget rendering mode and family from the environment, and test full-color, accented, vibrant and clear treatments where available. The historical occurrence table above is not an SDK availability guarantee. Timeline reload requests are budgeted; timestamps and system-rendered dates can update without a fresh network timeline. Do not implement a critical real-time monitor as a widget. Preview snapshots should use synthetic/redacted content and avoid revealing a signed-in person's private data in galleries or shared contexts. Interactive buttons/toggles require supported App Intents; validate authorization and keep mutations idempotent.

## Detail Files

- `~/workspace/custom-skills/hig-components-system/references/widgets-dimensions.md` — full point-dimension tables: iOS (10 screen sizes × small/medium/large/circular/rectangular/inline), iPadOS canvas/device sizes including extra large, visionOS sizes in pt and mm, watchOS Smart Stack sizes. Open when sizing a layout for a specific screen or device.
- `~/workspace/custom-skills/hig-components-system/references/widgets-visionos.md` — visionOS in full: spatial context, `simplified`/`default` distance thresholds and responsive detail, family size vs surroundings, 75–125% scaling, elevated vs recessed mounting (including `supportedMountingStyles(_:)` and frame-width testing), paper vs glass treatment. Open for any Vision Pro widget work.
- `~/workspace/custom-skills/hig-components-system/references/widgets-examples.md` — Apple-hosted example images (sizes, appearances, StandBy correct/incorrect, placeholders, gallery) as links with alt-text summaries, plus WWDC videos and the HIG change log. Open when you need a visual reference or the snapshot's provenance dates.
