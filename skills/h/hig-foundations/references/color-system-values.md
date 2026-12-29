# Color — system color values (RGB reference)

Detail for `color.md`, which holds the guidance on using these values. Source: https://developer.apple.com/design/human-interface-guidelines/color

Values below are R, G, B, for design reference only — do not hard-code them.

## System colors (SwiftUI)

| Name | SwiftUI API | Default light | Default dark | Increased contrast light | Increased contrast dark |
|---|---|---|---|---|---|
| Red | `red` | 255, 56, 60 | 255, 66, 69 | 233, 21, 45 | 255, 97, 101 |
| Orange | `orange` | 255, 141, 40 | 255, 146, 48 | 197, 83, 0 | 255, 160, 86 |
| Yellow | `yellow` | 255, 204, 0 | 255, 214, 0 | 161, 106, 0 | 254, 223, 67 |
| Green | `green` | 52, 199, 89 | 48, 209, 88 | 0, 137, 50 | 74, 217, 104 |
| Mint | `mint` | 0, 200, 179 | 0, 218, 195 | 0, 133, 117 | 84, 223, 203 |
| Teal | `teal` | 0, 195, 208 | 0, 210, 224 | 0, 129, 152 | 59, 221, 236 |
| Cyan | `cyan` | 0, 192, 232 | 60, 211, 254 | 0, 126, 174 | 109, 217, 255 |
| Blue | `blue` | 0, 136, 255 | 0, 145, 255 | 30, 110, 244 | 92, 184, 255 |
| Indigo | `indigo` | 97, 85, 245 | 109, 124, 255 | 86, 74, 222 | 167, 170, 255 |
| Purple | `purple` | 203, 48, 224 | 219, 52, 242 | 176, 47, 194 | 234, 141, 255 |
| Pink | `pink` | 255, 45, 85 | 255, 55, 95 | 231, 18, 77 | 255, 138, 196 |
| Brown | `brown` | 172, 127, 94 | 183, 138, 102 | 149, 109, 81 | 219, 166, 121 |

visionOS system colors use the default dark values.

## iOS and iPadOS system grays (UIKit)

| Name | UIKit API | Default light | Default dark | Increased contrast light | Increased contrast dark |
|---|---|---|---|---|---|
| Gray | `systemGray` | 142, 142, 147 | 142, 142, 147 | 108, 108, 112 | 174, 174, 178 |
| Gray (2) | `systemGray2` | 174, 174, 178 | 99, 99, 102 | 142, 142, 147 | 124, 124, 128 |
| Gray (3) | `systemGray3` | 199, 199, 204 | 72, 72, 74 | 174, 174, 178 | 84, 84, 86 |
| Gray (4) | `systemGray4` | 209, 209, 214 | 58, 58, 60 | 188, 188, 192 | 68, 68, 70 |
| Gray (5) | `systemGray5` | 229, 229, 234 | 44, 44, 46 | 216, 216, 220 | 54, 54, 56 |
| Gray (6) | `systemGray6` | 242, 242, 247 | 28, 28, 30 | 235, 235, 240 | 36, 36, 38 |

In SwiftUI, a related semantic gray is `gray`.
