---
title: "App Clips | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/app-clips
---

# App Clips

> Imported Apple HIG reference snapshot, with local review corrections. Source attribution is retained; this is not an official Apple skill or a guarantee of current API availability. Confirm target OS/SDK, device capabilities and current linked developer documentation before implementation. Dimension tables are design references, not fixed layout contracts. No Apple app, device or entitlement validation was performed.

An App Clip is a lightweight version of an app or game: an instantly available on-the-go task or demo, without downloading the full app. It stays on the device for a limited time and preserves privacy. Developer guidance: [App Clips](https://developer.apple.com/documentation/AppClip).

**Discovery.** At a physical location, people launch one by scanning an App Clip Code, NFC tag, or QR code; the App Clip Code is usually best because its distinct design is recognisable and trusted as fast and secure. On device, launch points include permitted location-based Siri Suggestions, Maps, Smart App Banners on websites, App Clip cards in Safari, and links shared in Messages. From iOS 17, an app can include links and App Clip previews that launch another app's App Clip.

**Good fits.** A finite in-the-moment task — renting a bike from its code, a coffee shop's advance ordering from a banner/card/Messages link, a food truck's seasonal-dish poster code, paying a restaurant bill via Maps/Siri/code/NFC, museum label codes revealing AR or audio — or a pre-purchase/subscription demo people can genuinely experience, such as a game tutorial plus first level, a free workout and meditation, or creating and saving a document in a text editor.

## Designing your App Clip

- **Complete the task or demo in the clip.** Never require installing the full app to finish the demo, task, or game level.
- **Essential features only.** Quick and focused; reserve advanced or complex features for the app. A demo should still give a real sense of the app or game.
- **Real value, not marketing.** Do not use a clip solely to advertise services or products, and do not display ads.
- **Native, not web views.** Use native components and frameworks for an app-quality experience; if only web components are available, link to the website instead.
- **Linear, focused UI.** No tab bars, complex navigation, or settings needed; minimise screens and entry forms and remove extraneous information.
- **Launch into context.** Skip unnecessary steps and open on the part most relevant to how the person arrived.
- **Usable immediately.** Include essential launch assets, omit splash screens. Where the supported clip type permits additional assets, show honest loading/progress rather than promising zero wait.
- **Keep it small.** Smaller launches faster, especially on limited bandwidth: cut unnecessary code and unused assets and avoid extra downloads that break immediacy.
- **Make it shareable.** Offer Messages-shareable links to specific points in the clip and encourage sharing; recipients launch it inside Messages.
- **Easy payment.** Consider [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) for express checkout and no-typing shipping details.
- **No account up front.** Do not require account creation before people benefit; ask after the task, or minimise what is asked — for example [Sign in with Apple](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple).
- **Smooth transition to the app.** Installing the full app replaces the clip, and invocations then launch the app. Keep that first app experience familiar and focused, with no extra steps such as logging in again.

### Preserving privacy

System limits protect privacy; for example, App Clips do not support ordinary background execution modes. Do not infer that every system-managed extension or permitted asset-delivery mechanism is unavailable — verify the specific OS/API in [Choosing the right functionality for your App Clip](https://developer.apple.com/documentation/AppClip/choosing-the-right-functionality-for-your-app-clip).

Limit data you store and handle, and store any of it (such as login information) securely. Never rely on previously stored local data: the system may have removed the clip and deleted all its data between launches. Keep account records server-side where appropriate, use secure short-lived session credentials, never upload or store a person's password merely to survive clip removal, and plan for local session loss and supported data handoff. Sign in with Apple keeps login information off the device; Apple Pay pays securely while respecting privacy.

### Showcasing your app

People do not manage App Clips and they do not appear on the Home screen; the system removes a clip after inactivity. The system promotes the full app on the App Clip card (launch the clip or visit the App Store page) and with an app banner at first launch; you may also show an in-clip overlay offering the download.

Do not compromise the experience by pushing installation: for an on-the-go clip the card and banner may be incentive enough, and a demo should be fully experienced before any install ask. At task completion or a natural pause, an [`SKOverlay`](https://developer.apple.com/documentation/StoreKit/SKOverlay) can offer the download. Recommend politely and nonintrusively — never repeatedly, never interrupting a task, and not via push notifications — and state the full app's additional features clearly. See [Recommending your app to App Clip users](https://developer.apple.com/documentation/AppClip/recommending-your-app-to-app-clip-users).

### Limiting notifications

A clip can schedule and receive notifications for up to 8 hours after launch. Request permission for a longer period only when genuinely needed — for example a car-rental clip whose function spans more than a day reminding someone to return the car. Keep notifications focused on completing the task (such as a food-delivery update), send them only in response to an explicit user action, never purely promotional; if the task finished inside the clip, none may be needed. See [Enabling notifications in App Clips](https://developer.apple.com/documentation/AppClip/enabling-notifications-in-app-clips).

### Creating App Clips for businesses

A platform provider can create several App Clip experiences in [App Store Connect](https://appstoreconnect.apple.com) powered by a single clip, presented with each individual business's or location's branding instead of the provider's. Keep that business branding front and centre and tone down your own, so people are not confused. One clip may serve many businesses or locations, and a person may use more than one at a time: handle that in the UI, offer switching between recent businesses/locations, and verify location on launch. See [Configuring App Clip experiences](https://developer.apple.com/documentation/AppClip/configuring-the-launch-experience-of-your-app-clip).

## App Clip card content

The system card is the first interaction, so its image and copy matter.

- **Informative image:** clearly communicates the features, supported tasks, or content. Prefer photography and graphics — the clip's value, or the associated business/point of interest — over an app UI screenshot.
- **Avoid text** in the header image: it is not localisable, can be hard to read, and looks worse.
- **Image spec:** 1800×1200 px PNG or JPEG, no transparency.
- **Concise copy:** title at most 30 characters, subtitle at most 56, purpose clear at a glance.
- **Action verb:** *View* for media or informational/educational content, *Play* for games, *Open* for everything else.

## App Clip Codes

Codes come as scan-only or NFC-integrated; use NFC-integrated where people can physically reach the code, scan-only where it is inaccessible or digital. Placement, sizing, spacing, messaging, colour-customisation, and legal/trademark rules are in the first detail file below; printing and calibration guidance is in the second.

## Platform considerations

No additional considerations for iOS or iPadOS. Not supported in macOS, tvOS, visionOS, or watchOS.

## Current implementation checks

App Clip size limits depend on OS, invocation type and demo eligibility; avoid treating one numerical limit as universal. Current developer guidance permits larger digital/demo configurations under specific conditions and describes limited Live Activity extension support. Validate these requirements in [Choosing the right functionality](https://developer.apple.com/documentation/AppClip/choosing-the-right-functionality-for-your-app-clip), including unsupported frameworks, privacy limits and launch testing. An invocation URL or scanned code is untrusted input: validate its business/location identifiers and authorization before allowing payments or account access.

## Resources

- [Guidelines for Using Apple Trademarks and Copyrights](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html)
- Videos: [What's new in App Clips](https://developer.apple.com/videos/play/wwdc2021/10012), [Build light and fast App Clips](https://developer.apple.com/videos/play/wwdc2021/10013)
- Snapshot history: demo App Clip guidance added 9 June 2025; guidance consolidated into one page 2 May 2023.

## Detail Files

- `~/workspace/custom-skills/hig-components-system/references/app-clips-codes.md` — code variants, placement, minimum sizes/spacing, call-to-action wording, colour customisation, and legal/trademark requirements. Open with `muse.read` when designing, placing, generating, or legally reviewing an App Clip Code.
- `~/workspace/custom-skills/hig-components-system/references/app-clips-printing.md` — print materials/process, resolution and CMYK conversion, large-batch validation, and printer calibration sheets. Open with `muse.read` before printing or manufacturing App Clip Codes.
