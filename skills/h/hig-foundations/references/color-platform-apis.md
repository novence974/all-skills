# Color — platform dynamic-color APIs

Detail for `color.md`, which holds the guidance on using these colors. Source: https://developer.apple.com/design/human-interface-guidelines/color

## iOS and iPadOS foreground colors (UIKit)

| Color | Use for | UIKit API |
|---|---|---|
| Label | A text label that contains primary content. | `label` |
| Secondary label | A text label that contains secondary content. | `secondaryLabel` |
| Tertiary label | A text label that contains tertiary content. | `tertiaryLabel` |
| Quaternary label | A text label that contains quaternary content. | `quaternaryLabel` |
| Placeholder text | Placeholder text in controls or text views. | `placeholderText` |
| Separator | A separator that allows some underlying content to be visible. | `separator` |
| Opaque separator | A separator that doesn’t allow any underlying content to be visible. | `opaqueSeparator` |
| Link | Text that functions as a link. | `link` |

Background sets and hierarchy are in `color.md`.

## macOS dynamic system colors (AppKit)

Also visible in the Developer palette of the standard Color panel.

| Color | Use for | AppKit API |
|---|---|---|
| Alternate selected control text color | The text on a selected surface in a list or table. | `alternateSelectedControlTextColor` |
| Alternating content background colors | The backgrounds of alternating rows or columns in a list, table, or collection view. | `alternatingContentBackgroundColors` |
| Control accent | The accent color people select in System Settings. | `controlAccentColor` |
| Control background color | The background of a large interface element, such as a browser or table. | `controlBackgroundColor` |
| Control color | The surface of a control. | `controlColor` |
| Control text color | The text of a control that is available. | `controlTextColor` |
| Current control tint | The system-defined control tint. | `currentControlTint` |
| Unavailable control text color | The text of a control that’s unavailable. | `disabledControlTextColor` |
| Find highlight color | The color of a find indicator. | `findHighlightColor` |
| Grid color | The gridlines of an interface element, such as a table. | `gridColor` |
| Header text color | The text of a header cell in a table. | `headerTextColor` |
| Highlight color | The virtual light source onscreen. | `highlightColor` |
| Keyboard focus indicator color | The ring that appears around the currently focused control when using the keyboard for interface navigation. | `keyboardFocusIndicatorColor` |
| Label color | The text of a label containing primary content. | `labelColor` |
| Link color | A link to other content. | `linkColor` |
| Placeholder text color | A placeholder string in a control or text view. | `placeholderTextColor` |
| Quaternary label color | The text of a label of lesser importance than a tertiary label, such as watermark text. | `quaternaryLabelColor` |
| Secondary label color | The text of a label of lesser importance than a primary label, such as a label used to represent a subheading or additional information. | `secondaryLabelColor` |
| Selected content background color | The background for selected content in a key window or view. | `selectedContentBackgroundColor` |
| Selected control color | The surface of a selected control. | `selectedControlColor` |
| Selected control text color | The text of a selected control. | `selectedControlTextColor` |
| Selected menu item text color | The text of a selected menu. | `selectedMenuItemTextColor` |
| Selected text background color | The background of selected text. | `selectedTextBackgroundColor` |
| Selected text color | The color for selected text. | `selectedTextColor` |
| Separator color | A separator between different sections of content. | `separatorColor` |
| Shadow color | The virtual shadow cast by a raised object onscreen. | `shadowColor` |
| Tertiary label color | The text of a label of lesser importance than a secondary label. | `tertiaryLabelColor` |
| Text background color | The background color behind text. | `textBackgroundColor` |
| Text color | The text in a document. | `textColor` |
| Under page background color | The background behind a document’s content. | `underPageBackgroundColor` |
| Unemphasized selected content background color | The selected content in a non-key window or view. | `unemphasizedSelectedContentBackgroundColor` |
| Unemphasized selected text background color | A background for selected text in a non-key window or view. | `unemphasizedSelectedTextBackgroundColor` |
| Unemphasized selected text color | Selected text in a non-key window or view. | `unemphasizedSelectedTextColor` |
| Window background color | The background of a window. | `windowBackgroundColor` |
| Window frame text color | The text in the window’s title bar area. | `windowFrameTextColor` |

App accent-color behaviour (macOS 11+) is in `color.md`.
