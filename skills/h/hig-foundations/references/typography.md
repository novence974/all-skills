---
title: "Typography | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/typography
---

# Typography

Typographic choices display legible text, convey an information hierarchy, communicate important content, and express brand or style. This is the guidance and the default-size specifications; the full Dynamic Type size tables, tracking values, and macOS font-variant APIs are in the detail files at the end. Apple's page last changed December 16, 2025 (emphasized weights added to the Dynamic Type specifications).

## Ensuring legibility

**Use font sizes that most people can read easily**, at various viewing distances and under a variety of conditions. Follow the recommended default and minimum text sizes for each platform, for custom and system fonts alike. Font weight affects legibility too: with a thin custom font, aim larger than the recommended sizes.

| Platform | Default size | Minimum size |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

**Test legibility in different contexts** — for example, game text on each platform the game runs on. If text is hard to read, use a larger type size, increase contrast by modifying text or background colors, add visible background shapes behind text, or use typefaces designed for optimized legibility, like the system fonts.

**In general, avoid light font weights.** Prefer Regular, Medium, Semibold, or Bold; avoid Ultralight, Thin, and Light, which can be difficult to see, especially when text is small.

## Conveying hierarchy

**Adjust font weight, size, and color to emphasize important information** and help people visualize hierarchy, and maintain the relative hierarchy and visual distinction of text elements when people adjust text sizes.

**Minimize the number of typefaces you use**, even in a highly customized interface. Mixing too many can obscure hierarchy, hinder readability, and make an interface feel inconsistent or poorly designed.

**Prioritize important content when responding to text-size changes.** People who choose a larger text size want the content they care about easier to read, not every word bigger: tab titles need not grow with tab content, and in a game, character dialog matters more than transient hit-damage values.

## Using system fonts

Apple provides two typeface families with an extensive range of weights, sizes, styles, and languages. Download them from [Fonts for Apple platforms](https://developer.apple.com/fonts/).

**San Francisco (SF)** is a sans serif family: SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew, and SF Mono. SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, and SF Hebrew also come in rounded variants, to coordinate with soft or rounded UI elements or provide an alternative typographic voice.

**New York (NY)** is a serif family designed to work well by itself and alongside the SF fonts.

The system provides SF and NY as *variable* fonts, combining styles in one file and interpolating intermediate ones. Variable fonts support *optical sizing*; on all platforms the system fonts support *dynamic optical sizes*, merging discrete optical sizes (like Text and Display) and weights into one continuous design interpolated to the point size, so discrete optical sizes are unnecessary unless a design tool doesn't support the variable font format.

Weights range from Ultralight to Black, and SF has several widths, including Condensed and Expanded. [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) use equivalent weights and align with text automatically, so symbols match adjacent text precisely at any size or style; consider symbols to convey a concept or depict an object, especially within text.

Access system fonts through the [`Font.Design`](https://developer.apple.com/documentation/SwiftUI/Font/Design) constants — don't embed system fonts in your app or game. [`Font.Design.default`](https://developer.apple.com/documentation/SwiftUI/Font/Design/default) is the system font on all platforms; [`Font.Design.serif`](https://developer.apple.com/documentation/SwiftUI/Font/Design/serif) is New York.

In a running app the system font adjusts tracking dynamically at every point size; interface mockups may need manual tracking values (see Detail Files).

## Text styles

The system text styles work with both typeface families. A *text style* specifies a combination of font weight, point size, and leading for each text size — *body* supports comfortable multi-line reading, *headline* distinguishes a heading from surrounding content. Together the styles form a hierarchy, and they scale proportionately when people change the system text size or turn on Larger Text in Accessibility settings.

**Consider using the built-in text styles.** They convey hierarchy through size and weight consistently, and with the system fonts they ensure support for Dynamic Type and larger accessibility type sizes where available.

**Modify the built-in text styles if necessary** with *symbolic traits*, the system API font adjustments: the bold trait adds weight for another hierarchy level, and traits adjust leading — *loose leading* (more space between lines) for wide columns or long passages, *tight leading* where height is constrained, such as a list row. Avoid tight leading for three or more lines even where height is limited. See [`leading(_:)`](https://developer.apple.com/documentation/SwiftUI/Font/leading\(_:\)).

Emphasized variants of a style use the bold trait: [`bold()`](https://developer.apple.com/documentation/SwiftUI/Text/bold\(\)) in SwiftUI, [`traitBold`](https://developer.apple.com/documentation/UIKit/UIFontDescriptor/SymbolicTraits-swift.struct/traitBold) in UIKit's [`UIFontDescriptor`](https://developer.apple.com/documentation/UIKit/UIFontDescriptor). The emphasized weight (medium, semibold, bold, or heavy) for each style is in the specification tables.

## Using custom fonts

**Make sure custom fonts are legible** at various viewing distances and under a variety of conditions, guided by the recommended minimum font sizes for styles and weights in the specifications.

**Implement accessibility features for custom fonts.** System fonts automatically support Dynamic Type (where available) and respond to accessibility features such as Bold Text; a custom font must implement the same behaviors. See [Applying custom fonts to text](https://developer.apple.com/documentation/SwiftUI/Applying-Custom-Fonts-to-Text). In a Unity-based game, use Apple's Unity plug-ins to support Dynamic Type, or let players adjust text size in other ways.

## Supporting Dynamic Type

Dynamic Type is a system-level feature in iOS, iPadOS, tvOS, visionOS, and watchOS that lets people adjust the size of visible text for readability and comfort; macOS doesn't support it. See also [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility). Dynamic Type size tables are in the detail files; tables are also in the [Apple Design Resources](https://developer.apple.com/design/resources/) for each platform. For developer guidance, see [Text input and output](https://developer.apple.com/documentation/SwiftUI/Text-input-and-output).

**Make sure your app's layout adapts to all font sizes**, with text and glyphs legible at every size. On iPhone or iPad, turn on Larger Accessibility Text Sizes in Settings > Accessibility > Display & Text Size > Larger Text and confirm the app remains comfortably readable.

**Increase the size of meaningful interface icons as font size increases**; SF Symbols scale automatically with Dynamic Type.

**Keep text truncation to a minimum as font size increases.** Aim to display as much useful text at the largest accessibility font size as at the largest standard font size. Avoid truncating text in scrollable regions unless people can open a separate view to read the rest; configure labels to use as many lines as needed ([`numberOfLines`](https://developer.apple.com/documentation/UIKit/UILabel/numberOfLines)).

**Consider adjusting your layout at large font sizes.** Inline items (glyphs, timestamps) and container boundaries can crowd text and cause truncation or overlapping; use a stacked layout with text above secondary items, and reduce the number of text columns. See [`isAccessibilityCategory`](https://developer.apple.com/documentation/UIKit/UIContentSizeCategory/isAccessibilityCategory).

**Maintain a consistent information hierarchy regardless of the current font size** — keep primary elements toward the top of a view even when text is very large.

## Platform considerations

- **iOS, iPadOS:** SF Pro is the system font; apps can also use NY.
- **macOS:** SF Pro is the system font; NY is available for Mac apps built with Mac Catalyst. No Dynamic Type. When necessary, use dynamic system font variants to match standard controls (see Detail Files).
- **tvOS:** SF Pro is the system font; apps can also use NY.
- **watchOS:** SF Compact is the system font; apps can also use NY. Complications use SF Compact Rounded.
- **visionOS:** SF Pro is the system font; if you use NY, specify the type styles you want. visionOS uses bolder versions of the Dynamic Type body and title styles and adds Extra Large Title 1 and Extra Large Title 2 for wide, editorial-style layouts. For vibrancy to indicate hierarchy in text and symbols, see [Materials > visionOS](https://developer.apple.com/design/human-interface-guidelines/materials#visionOS).

### visionOS text

**In general, prefer 2D text.** Visual depth makes characters harder to read; a small amount of 3D text can draw attention, but content people need to read and understand should have little or no visual depth.

**Make sure text looks good and remains legible when people scale it**: choose a text style that looks good at full scale, then test legibility at different scales.

**Maximize contrast between text and its container's background.** The system displays text in white by default, which contrasts strongly with the default background material; test any other text color in a variety of contexts.

**If text isn't on a background, consider making it bold** to improve legibility, and generally avoid shadows for contrast: the current space may have no surface to cast an accurate shadow on, and the needed shadow size and density can't be predicted.

**Keep text facing people as much as possible.** For text associated with a point in space, such as a label for a 3D object, use *billboarding* — rotate the text (around the y-axis for a label above an object) so it faces the wearer and its baseline stays perpendicular to their line of sight, instead of becoming unreadable from the side or an oblique angle.

## Specifications at default sizes

Full tables for every Dynamic Type and accessibility size are in the detail files. Point sizes are based on 144 ppi for @2x and 216 ppi for @3x designs (macOS: 144 ppi @2x; tvOS: 72 ppi @1x and 144 ppi @2x).

### iOS, iPadOS — Large (default Dynamic Type size)

| Style | Weight | Size (pt) | Leading (pt) | Emphasized weight |
|---|---|---|---|---|
| Large Title | Regular | 34 | 41 | Bold |
| Title 1 | Regular | 28 | 34 | Bold |
| Title 2 | Regular | 22 | 28 | Bold |
| Title 3 | Regular | 20 | 25 | Semibold |
| Headline | Semibold | 17 | 22 | Semibold |
| Body | Regular | 17 | 22 | Semibold |
| Callout | Regular | 16 | 21 | Semibold |
| Subhead | Regular | 15 | 20 | Semibold |
| Footnote | Regular | 13 | 18 | Semibold |
| Caption 1 | Regular | 12 | 16 | Semibold |
| Caption 2 | Regular | 11 | 13 | Semibold |

### macOS built-in text styles

| Text style | Weight | Size (pt) | Line height (pt) | Emphasized weight |
|---|---|---|---|---|
| Large Title | Regular | 26 | 32 | Bold |
| Title 1 | Regular | 22 | 26 | Bold |
| Title 2 | Regular | 17 | 22 | Bold |
| Title 3 | Regular | 15 | 20 | Semibold |
| Headline | Bold | 13 | 16 | Heavy |
| Body | Regular | 13 | 16 | Semibold |
| Callout | Regular | 12 | 15 | Semibold |
| Subheadline | Regular | 11 | 14 | Semibold |
| Footnote | Regular | 10 | 13 | Semibold |
| Caption 1 | Regular | 10 | 13 | Medium |
| Caption 2 | Medium | 10 | 13 | Semibold |

### tvOS built-in text styles

| Text style | Weight | Size (pt) | Leading (pt) | Emphasized weight |
|---|---|---|---|---|
| Title 1 | Medium | 76 | 96 | Bold |
| Title 2 | Medium | 57 | 66 | Bold |
| Title 3 | Medium | 48 | 56 | Bold |
| Headline | Medium | 38 | 46 | Bold |
| Subtitle 1 | Regular | 38 | 46 | Medium |
| Callout | Medium | 31 | 38 | Bold |
| Body | Medium | 29 | 36 | Bold |
| Caption 1 | Medium | 25 | 32 | Bold |
| Caption 2 | Medium | 23 | 30 | Bold |

### watchOS — Large (default on 40/41/42mm; Small on 38mm, xLarge on 44/45/49mm)

| Style | Weight | Size (pt) | Leading (pt) | Emphasized weight |
|---|---|---|---|---|
| Large Title | Regular | 36 | 38.5 | Bold |
| Title 1 | Regular | 34 | 36.5 | Semibold |
| Title 2 | Regular | 27 | 30.5 | Semibold |
| Title 3 | Regular | 19 | 21.5 | Semibold |
| Headline | Semibold | 16 | 18.5 | Semibold |
| Body | Regular | 16 | 18.5 | Semibold |
| Caption 1 | Regular | 15 | 17.5 | Semibold |
| Caption 2 | Regular | 14 | 16.5 | Semibold |
| Footnote 1 | Regular | 13 | 15.5 | Semibold |
| Footnote 2 | Regular | 12 | 14.5 | Semibold |

## Resources

- Developer documentation: [Text input and output](https://developer.apple.com/documentation/SwiftUI/Text-input-and-output) (SwiftUI), [Text display and fonts](https://developer.apple.com/documentation/UIKit/text-display-and-fonts) (UIKit), [Fonts](https://developer.apple.com/documentation/AppKit/fonts) (AppKit)
- Videos: [Get started with Dynamic Type](https://developer.apple.com/videos/play/wwdc2024/10074) (WWDC24), [Meet the expanded San Francisco font family](https://developer.apple.com/videos/play/wwdc2022/110381) (WWDC22), [The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175) (WWDC20)

## Detail Files

- `~/workspace/custom-skills/hig-foundations/references/typography-ios-sizes.md` — iOS/iPadOS text style weight, size, leading, and emphasized weight for every Dynamic Type size (xSmall–xxxLarge) and larger accessibility size (AX1–AX5). Open with `muse.read` when a size other than the default Large table above is needed.
- `~/workspace/custom-skills/hig-foundations/references/typography-watchos-sizes.md` — watchOS text style tables for xSmall–xxxLarge (with the default size per case) and AX1–AX3. Open with `muse.read` for any watchOS size other than the Large table above.
- `~/workspace/custom-skills/hig-foundations/references/typography-tracking.md` — tracking values by point size (1/1000 em and points) for SF Pro, SF Pro Rounded, New York, macOS/tvOS, SF Compact, and SF Compact Rounded. Open with `muse.read` when setting tracking in an interface mockup.
- `~/workspace/custom-skills/hig-foundations/references/typography-macos-variants.md` — macOS dynamic system font variant APIs (control content, label, menu, title, tool tips, and the rest). Open with `muse.read` when matching text to standard macOS controls.
