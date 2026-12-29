# Live Activities — specifications, resources, and change log

Detail for [live-activities.md](live-activities.md), from the same imported Apple HIG snapshot (source: https://developer.apple.com/design/human-interface-guidelines/live-activities). Dimensions are design references, not fixed layout contracts; confirm against current Apple documentation for the target OS/SDK and device before implementation.

## CarPlay dimensions

The system may scale the Live Activity to fit a vehicle's screen size and resolution. Sizes to verify against (pt): 240x78, 240x100, 170x78.

Test with the CarPlay Simulator and these Smart Display Zoom configurations (Settings > Display in CarPlay):

| Configuration | Resolution (pt) |
| --- | --- |
| Widescreen | 1920x720 |
| Portrait | 900x1200 |
| Standard | 800x480 |

## iOS dimensions

All values in points.

| Screen (portrait) | Compact leading | Compact trailing | Minimal (width range) | Expanded (height range) | Lock Screen (height range) |
| --- | --- | --- | --- | --- | --- |
| 430x932 | 62.33x36.67 | 62.33x36.67 | 36.67–45x36.67 | 408x84–160 | 408x84–160 |
| 393x852 | 52.33x36.67 | 52.33x36.67 | 36.67–45x36.67 | 371x84–160 | 371x84–160 |

The Dynamic Island corner radius is 44 points; its rounded shape matches the TrueDepth camera.

Dynamic Island width (pt) by presentation and device:

| Presentation | Devices | Width |
| --- | --- | --- |
| Compact or minimal | iPhone 17 Pro Max, iPhone Air, iPhone 16 Pro Max, iPhone 16 Plus, iPhone 15 Pro Max, iPhone 15 Plus, iPhone 14 Pro Max | 250 |
| Compact or minimal | iPhone 17 Pro, iPhone 17, iPhone 16 Pro, iPhone 16, iPhone 15 Pro, iPhone 15, iPhone 14 Pro | 230 |
| Expanded | iPhone 17 Pro Max, iPhone Air, iPhone 16 Pro Max, iPhone 16 Plus, iPhone 15 Pro Max, iPhone 15 Plus, iPhone 14 Pro Max | 408 |
| Expanded | iPhone 17 Pro, iPhone 17, iPhone 16 Pro, iPhone 16, iPhone 15 Pro, iPhone 15, iPhone 14 Pro | 371 |

## iPadOS dimensions

All values in points.

| Screen (portrait) | Lock Screen (height range) |
| --- | --- |
| 1366x1024 | 500x84–160 |
| 1194x834 | 425x84–160 |
| 1012x834 | 425x84–160 |
| 1080x810 | 425x84–160 |
| 1024x768 | 425x84–160 |

## macOS dimensions

Use the iOS dimensions.

## watchOS dimensions

Live Activities in the Smart Stack use the same dimensions as watchOS widgets.

| Apple Watch size | Smart Stack size (pt) |
| --- | --- |
| 40mm | 152x69.5 |
| 41mm | 165x72.5 |
| 44mm | 173x76.5 |
| 45mm | 184x80.5 |
| 49mm | 191x81.5 |

## Resources

Developer documentation:

- [ActivityKit](https://developer.apple.com/documentation/ActivityKit)
- [SwiftUI](https://developer.apple.com/documentation/SwiftUI)
- [WidgetKit](https://developer.apple.com/documentation/WidgetKit)
- [Developing a WidgetKit strategy](https://developer.apple.com/documentation/WidgetKit/Developing-a-WidgetKit-strategy)
- [Creating a widget extension — hide sensitive content](https://developer.apple.com/documentation/WidgetKit/Creating-a-Widget-Extension#Hide-sensitive-content)
- [ContainerRelativeShape](https://developer.apple.com/documentation/SwiftUI/ContainerRelativeShape)
- [Creating custom views for Live Activities](https://developer.apple.com/documentation/ActivityKit/creating-custom-views-for-live-activities) (including [use custom colors](https://developer.apple.com/documentation/ActivityKit/creating-custom-views-for-live-activities#Use-custom-colors))
- [Animating data updates in widgets and Live Activities](https://developer.apple.com/documentation/WidgetKit/Animating-data-updates-in-widgets-and-live-activities)
- [Linking to specific app scenes from your widget or Live Activity](https://developer.apple.com/documentation/WidgetKit/Linking-to-specific-app-scenes-from-your-widget-or-Live-Activity)
- [Displaying live data with Live Activities — end the Live Activity](https://developer.apple.com/documentation/ActivityKit/displaying-live-data-with-live-activities#End-the-Live-Activity)
- [activitySystemActionForegroundColor(_:)](https://developer.apple.com/documentation/SwiftUI/View/activitySystemActionForegroundColor\(_:\))
- [ActivityFamily.small](https://developer.apple.com/documentation/WidgetKit/ActivityFamily/small)
- [padding(_:_:)](https://developer.apple.com/documentation/SwiftUI/View/padding\(_:_:\))
- [About asset catalogs](https://help.apple.com/xcode/mac/current/#/dev10510b1f7)
- [Apple Design Resources](https://developer.apple.com/design/resources/) — templates with default system margins and recommended text sizes
- Related HIG: [App Shortcuts](https://developer.apple.com/design/human-interface-guidelines/app-shortcuts), [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Always On](https://developer.apple.com/design/human-interface-guidelines/always-on)

Videos:

- [Turbocharge your app for CarPlay](https://developer.apple.com/videos/play/wwdc2025/216) (WWDC25)
- [What's new in widgets](https://developer.apple.com/videos/play/wwdc2025/278) (WWDC25)
- [Design Live Activities for Apple Watch](https://developer.apple.com/videos/play/wwdc2024/10098) (WWDC24)
- [Design dynamic Live Activities](https://developer.apple.com/videos/play/wwdc2023/10194) (WWDC23)
- [Meet ActivityKit](https://developer.apple.com/videos/play/wwdc2023/10184) (WWDC23)

## Change log (Apple HIG page)

| Date | Changes |
| --- | --- |
| December 16, 2025 | Updated guidance for all platforms, and added guidance for macOS and CarPlay. |
| June 10, 2024 | Added guidance for Live Activities in watchOS. |
| October 24, 2023 | Expanded and updated guidance and added new artwork. |
| June 5, 2023 | Updated guidance to include features of iOS 17 and iPadOS 17. |
| November 3, 2022 | Updated artwork and specifications. |
| September 23, 2022 | New page. |
