---
title: "Color | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/color
---

# Color

Judicious use of color can enhance communication, evoke your brand, provide visual continuity, communicate status and feedback, and help people understand information. System colors look good on various backgrounds and appearance modes and adapt automatically to vibrancy and accessibility settings, so they make an experience feel at home on the device. Custom colors can express an app's or game's unique personality. The guidance below applies to both.

Snapshot: Liquid Glass guidance updated 2025-12-16; system color values updated 2025-06-09. Check the source and target OS/SDK before implementation.

## Best practices

- **Don't use the same color to mean different things.** Use color consistently, especially for status or interactivity. If your brand color marks a borderless button as interactive, using the same or a similar color for noninteractive text is confusing.
- **Make every color work in light, dark, and increased contrast.** iOS, iPadOS, macOS, and tvOS offer light and dark appearances. System colors vary subtly by appearance to keep differentiation and contrast for text, symbols, and other elements; with Increase Contrast the differences become far more apparent. Prefer system colors, which already define variants for all these contexts. For a custom color, supply light and dark variants and an increased-contrast option for each that gives significantly higher visual differentiation. Even if your app ships in a single appearance mode, provide both light and dark colors to support Liquid Glass adaptivity. Example: in Notes, the yellow Done button keeps a white checkmark in default light and dark, but increased contrast darkens the yellow in light mode and switches the checkmark to black in both modes.
- **Test under varied lighting.** In bright surroundings colors look darker and more muted; in dark environments they appear bright and saturated. In visionOS, colors shift with the wall or objects in a person's physical surroundings and how they reflect light. Optimize for the majority of use cases.
- **Test on different devices.** True Tone displays (certain iPhone, iPad, and Mac models) use ambient light sensors to adjust the white point; reading, photos, video, and gaming apps can strengthen or weaken this with a white point adaptivity style (`UIWhitePointAdaptivityStyle`). Test tvOS apps on multiple brands of HD and 4K TVs with different display settings. On a Mac, test color profiles such as P3 and sRGB in System Settings > Displays.
- **Consider artwork and translucency.** Artwork variations may require nearby colors to change for visual continuity, so elements don't become overpowering or underwhelming: Maps uses a light scheme in map mode and a dark scheme in satellite mode. Colors also look different behind or on a translucent element such as a toolbar.
- **Prefer system color controls** where available if your app lets people choose colors. Built-in pickers (SwiftUI `ColorPicker`) give a consistent experience and let people save colors they can access from any app.

## Inclusive color

- **Never rely solely on color** to differentiate objects, indicate interactivity, or communicate essential information. Provide the same information another way — text labels or glyph shapes — so people with color blindness or other visual disabilities can understand it.
- **Avoid colors that make content hard to perceive.** Insufficient contrast makes icons and text blend into the background, and some combinations are indistinguishable to people who are color blind.
- **Consider other countries and cultures.** Red communicates danger in some cultures and has positive connotations in others; make sure colors send the intended message. Stocks shows a rising line in green in English and in red in Chinese.

## System colors

- **Don't hard-code system color values.** Documented values are design reference only; actual values may fluctuate from release to release and with environmental variables. Apply system colors through APIs such as SwiftUI `Color`. Reference RGB values are in the detail file below.
- iOS, iPadOS, macOS, and visionOS define *dynamic system colors* matching standard UI components and adapting to light and dark contexts. Each is defined semantically by purpose, not appearance: some are view backgrounds at different hierarchy levels, others foreground content such as labels, links, and separators.
- **Don't redefine dynamic colors' meanings.** Use them as intended so the interface stays consistent when platform appearance changes — don't use the `separator` color as a text color, or `secondaryLabel` as a background.

## Liquid Glass color

By default Liquid Glass has no inherent color and takes on colors from content directly behind it. You can tint some elements like colored or stained glass to emphasize a specific control, such as a primary call to action — the approach the system uses for prominent button styling. Symbols and text labels on Liquid Glass can also have color, as in a selected tab bar item.

For smaller elements like toolbars and tab bars, the system can adapt Liquid Glass between light and dark appearance in response to underlying content; symbols and text follow a monochromatic scheme by default, darker on light content and lighter on dark. Larger elements like sidebars are more opaque to preserve legibility over complex backgrounds and accommodate richer content.

- **Apply color sparingly**, to the material and to symbols or text on it. Reserve it for elements that truly benefit from emphasis, such as status indicators or primary actions. For primary actions, color the background rather than the symbol or text: the system applies the app accent color to prominent buttons like Done. Don't color the background of multiple controls — in a toolbar, only Done gets the accent background, not every button.
- **Avoid similar label colors over colorful backgrounds.** Too much color overwhelms and hurts readability; with colorful backgrounds or rich content, prefer monochromatic toolbars and tab bars or an accent with sufficient differentiation. With primarily monochromatic content, using your brand color as the accent effectively reflects your identity.
- **Watch color placement in the content layer.** Avoid overlap of similar colors between content and controls. Colorful content may scroll underneath controls intermittently, but the default or resting state — such as the top of a scrollable screen — must maintain clear legibility.

## Color management

A *color space* (or gamut) represents the colors in a color model like RGB or CMYK; common spaces are sRGB and Display P3, which contains more colors. A *color profile* describes a space's colors with formulas or tables mapping colors to numerical representations; an image embeds its profile so a device can reproduce its colors correctly.

- **Apply color profiles to images** so colors appear as intended on different displays. sRGB produces accurate colors on most displays.
- **Use wide color on compatible displays.** P3 produces richer, more saturated colors than sRGB: photos and videos look more lifelike, and visual data and status indicators can be more meaningful. When appropriate, use the Display P3 profile at 16 bits per channel when the workflow supports it and export PNG. Designing wide-color images and selecting P3 colors requires a wide color display.
- **Provide color space–specific variations if necessary.** P3 colors and images generally appear fine on sRGB displays, but two very similar P3 colors may become hard to distinguish there, and P3 gradients can appear clipped. Use the Xcode asset catalog to provide per-space image and color versions when fidelity on both matters.

## Platform considerations

### iOS, iPadOS

Two sets of dynamic background colors — *system* and *grouped* — each with primary, secondary, and tertiary variants conveying hierarchy. Use grouped colors (`systemGroupedBackground`, `secondarySystemGroupedBackground`, `tertiarySystemGroupedBackground`) with a grouped table view; otherwise use the system set (`systemBackground`, `secondarySystemBackground`, `tertiarySystemBackground`). In both sets: primary for the overall view, secondary for grouping content within it, tertiary for grouping within secondary elements. Foreground colors (`label` through `link`) are tabulated in the detail file below.

### macOS

Dynamic system colors are tabulated in the detail file below. Since macOS 11, an app *accent color* can customize buttons, selection highlighting, and sidebar icons; the system applies it when General > Accent color is set to *multicolor*. If a person chooses another accent, theirs replaces yours — except a sidebar icon with a fixed color you specify, which keeps its color because it carries meaning.

### tvOS

Choose a limited palette coordinating with your app logo; subtle color communicates brand while deferring to content. Don't use color alone to indicate focus — subtle scaling and responsive animation are the primary ways to denote interactivity for a focused element.

### visionOS

Use color sparingly, especially on glass: standard windows use the system glass material, and colors of physical and virtual objects showing through can affect legibility of colorful content. Prefer color where it calls attention to important information or shows relationships, and in bold text and large areas — color in lightweight text or small areas is harder to see. In fully immersive experiences, keep brightness balanced for visual comfort: high contrast directs attention but can discomfort eyes adjusted to low light, so make content fully bright only when the context is also bright, and avoid a bright object — especially flashing or moving — on a very dark or black background.

### watchOS

Use background color to support existing content or supply information, establishing a sense of place — in Activity, each Move, Exercise, and Stand ring view has a background matching the ring — rather than as a solely visual flourish. Avoid full-screen background color in views likely to stay onscreen long, such as workout or audio-playing apps. People may prefer graphic complications in tinted mode over full color: the system can apply a single color based on the wearer's selected color to a complication's images, gauges, and text.

## Resources

Related: [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Apple Design Resources](https://developer.apple.com/design/resources/). Developer documentation: SwiftUI [`Color`](https://developer.apple.com/documentation/SwiftUI/Color), UIKit [`UIColor`](https://developer.apple.com/documentation/UIKit/UIColor), AppKit [Color](https://developer.apple.com/documentation/AppKit/color). Video: [Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219) (WWDC25).

## Detail Files

- `~/workspace/custom-skills/hig-foundations/references/color-platform-apis.md` — iOS/iPadOS foreground dynamic colors (8, UIKit) and macOS dynamic system colors (35, AppKit), each with its intended use. Open with `muse.read` when choosing a semantic foreground or macOS color.
- `~/workspace/custom-skills/hig-foundations/references/color-system-values.md` — reference RGB values for the 12 system colors and 6 iOS/iPadOS system grays across light, dark, and increased-contrast variants. Open with `muse.read` when you need a reference value for design work.
