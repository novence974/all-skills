---
title: "Wallet | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/wallet
---

# Wallet

> Reference snapshot adapted from the Apple source above; local corrections are editorial additions, not Apple endorsements. Verify current SDK availability, entitlements, regional eligibility, and App Review rules before implementation. Platform lists, dimensions, and screenshots describe the captured version, not an exhaustive current compatibility guarantee. Remote illustrations in the source are links, not bundled assets or verified renders, and are omitted here.

**Implementation boundary.** A pass does not itself authorize collecting identity or payment data. Check current regional availability, entitlements, signing and verification requirements; protect pass-signing private keys and identity payloads. Example legal-purpose strings apply only where their stated legal requirement is actually established.

Wallet securely stores credit and debit cards, driver's license or state ID, transit cards, event tickets, keys, and more on iPhone and Apple Watch. People use cards and passes for Apple Pay purchases, order tracking, identity confirmation, and activities like boarding a plane, attending a concert, or receiving a discount. Integrating Wallet lets your app create custom passes presented the moment they're needed, securely verify identity for access to personal content, and offer receipts and tracking where it's most convenient. Developer guidance: [Wallet](https://developer.apple.com/documentation/PassKit/wallet).

## Passes

- **Offer to add new passes.** When an action results in a pass — flight check-in, event-ticket purchase, store-reward registration — present system UI to add it with one tap ([`addPasses(_:withCompletionHandler:)`](https://developer.apple.com/documentation/PassKit/PKPassLibrary/addPasses\(_:withCompletionHandler:\))). If people may want to review first, show a custom view of the pass with an Add to Apple Wallet button ([`PKAddPassesViewController`](https://developer.apple.com/documentation/PassKit/PKAddPassesViewController)).
- **Passes created outside the app** (website, another device): suggest adding to Wallet next time the app opens; if people decline, don't ask again.
- **Add related passes as a group** — all boarding passes for a multi-connection flight at once, or a bundled set of event tickets downloadable together — so nobody adds them one by one. See [Distributing and updating a pass](https://developer.apple.com/documentation/WalletPasses/distributing-and-updating-a-pass).
- **Add to Apple Wallet button** for an existing pass not in Wallet (declined earlier or removed), wherever the pass information appears in the app ([`PKAddPassButton`](https://developer.apple.com/documentation/PassKit/PKAddPassButton)); an Add to Apple Wallet badge can go in email or on a webpage ([guidelines](https://developer.apple.com/wallet/add-to-apple-wallet-guidelines/)).
- **Link to the pass in Wallet** wherever your app shows that pass's information, labelled something like "View in Wallet."
- **Tell the system when a pass expires.** Wallet hides expired passes to reduce crowding, with a button to revisit them; set expiration date, relevant date, and voided properties correctly ([`Pass`](https://developer.apple.com/documentation/WalletPasses/Pass)).
- **Get permission before deleting a pass** — for example an in-app setting for manual vs automatic deletion, or an alert before deleting.
- **Make passes contextually relevant.** Supply when and where a pass is relevant so the system can surface it on the Lock Screen when it's most likely wanted (a gym card on entering the gym). See [Showing a Pass on the Lock Screen](https://developer.apple.com/documentation/WalletPasses/showing-a-pass-on-the-lock-screen). From iOS 18 and watchOS 11, the system starts a Live Activity for poster event ticket passes when they're relevant.
- **Update passes as events change** (flight delays, gate changes on a boarding pass).
- **Change messages only for time-critical updates.** They interrupt people's workflow: a gate change yes, a customer-service number change no, marketing never. They are per-field; see [Adding a Web Service to Update Passes](https://developer.apple.com/documentation/WalletPasses/adding-a-web-service-to-update-passes).

## Designing passes

Wallet's consistent design builds familiarity and trust; design a clean, simple pass that looks at home there rather than replicating a physical item.

- **Works on all devices.** Passes render differently per device — Apple Watch omits some iPhone images — so keep essential information out of elements that may be unavailable, and don't pad images (watchOS crops white space from some). Per-style Watch layouts are in the pass-styles detail file.
- **No device-specific language** ("slide to view" makes no sense on Apple Watch).
- **Instantly identifiable:** brand-linked colour helps recognition; keep content comfortably readable against the background.
- **Uncluttered front:** essential information (event date, account balance) in the top-right, visible while collapsed; extra information on the back (iOS) or details screen (watchOS).
- **Prefer NFC** so people just hold the device near a reader. With both NFC and a barcode/QR code, the code sits on the back (iOS) or details screen (watchOS); on iOS a code may go on the front if the design requires it.
- **Small image files** that still look great, since passes arrive by email or webpage.
- **A company/brand icon** (app icon or purpose-designed): the system shows it with Lock Screen pass information and Mail uses it for the pass in email.

Pass styles (boarding pass, coupon, store card, event ticket including the iOS 18 poster style, generic) define layout, field limits, and images; field areas, per-style rules, poster-ticket requirements, and Watch rendering are in `wallet-pass-styles.md` (see Detail Files).

## Order tracking

Wallet displays app or website orders and updates them as status changes; from iOS 17 people can start tracking in your app or website, with more ways to add orders to Wallet. A dashboard lists active and completed orders; each order shows items and shipping/pickup fulfilment. The [Wallet Orders](https://developer.apple.com/documentation/WalletOrders) schema takes product descriptions, status, contact information, and shipping/pickup details (estimated arrival, addresses, tracking numbers, pickup instructions), displayed in consistent system interfaces — supply as much information as you can, using the properties that match your order processes.

- **Easy to add:** after an Apple Pay transaction, add automatically via [`PKPaymentOrderDetails`](https://developer.apple.com/documentation/PassKit/PKPaymentOrderDetails) (app) or [`ApplePayPaymentOrderDetails`](https://developer.apple.com/documentation/ApplePayontheWeb/ApplePayPaymentOrderDetails) (web). From iOS 17, [`AddOrderToWalletButton`](https://developer.apple.com/documentation/FinanceKitUI/AddOrderToWalletButton) shows the system Track with Apple Wallet button on confirmation, status, and tracking pages or in email. Re-adding an order already in Wallet opens Wallet on that order.
- **Available immediately:** people must be able to confirm receipt while payment, processing, and fulfilment are pending; supply what you have at order time with a status [description](https://developer.apple.com/documentation/walletorders/order) like "Check back later for full order details."
- **Fulfilment promptly, status current:** supplying fulfilment data or changing status updates Wallet and can notify the customer. Reported fulfilment status drives values like Order Placed, Processing, Ready for Pickup, Picked Up, Out for Delivery, Delivered, Issue, or Canceled.
- **Logo:** high-resolution, nontransparent background, PNG or JPEG at 300x300 pixels, recognisable at dashboard and detail sizes ([logo](https://developer.apple.com/documentation/walletorders/merchant)).
- **Product images:** distinct, high-resolution, nontransparent, straightforward depiction on a solid background (lifestyle or busy contexts vanish at small sizes), PNG or JPEG at 300x300 pixels; shown in detail views, the dashboard, and notifications.
- **Brief, clear, localised text** (long text truncates), and the price shown must match the final confirmed price.

Order-management links, line items, app prioritisation, duplicate-notification avoidance, merchant contact methods, and shipping/pickup fulfilment detail are in `wallet-order-tracking.md` (see Detail Files).

## Identity verification

From iOS 16, people can store an ID card in Wallet on iPhone and let an app or App Clip access its information to verify identity in context (for example confirming identity while applying for a credit card in a banking app). For in-person mobile ID verification, see [ID Verifier](https://developer.apple.com/design/human-interface-guidelines/id-verifier). Apple doesn't create or see the ID documents people add, and shared identifying information arrives as encrypted data unreadable on the device ([Requesting identity data from a Wallet pass](https://developer.apple.com/documentation/PassKit/requesting-identity-data-from-a-wallet-pass)). The system Verify with Wallet button opens a sheet describing the request, where people agree or cancel.

- **Only when supported:** if the device can't return the information requested, don't show a Verify with Apple Wallet button; have a fallback verification method ready ([`VerifyIdentityWithWalletButton`](https://developer.apple.com/documentation/PassKit/VerifyIdentityWithWalletButton)).
- **Ask at the precise moment of need**, tied to the action requiring it — people can be suspicious of a request unrelated to their current action. Don't ask before people start the process or while merely creating an account.
- **Explain why:** a clear, succinct purpose string is required and shown in the sheet. Wording rules and Apple's examples are in `wallet-identity-verification.md`.
- **Ask only for what's needed:** to check someone is old enough, request an age threshold, not their age or birth date ([`age(atLeast:)`](https://developer.apple.com/documentation/PassKit/PKIdentityElement/age\(atLeast:\))).
- **State retention:** specify how long shared data is kept (a period, indefinitely, or only for the current verification); PassKit displays this in the sheet automatically ([`PKIdentityIntentToStore`](https://developer.apple.com/documentation/PassKit/PKIdentityIntentToStore)).
- **Button label and style** must match the use case; label choices and styling are in `wallet-identity-verification.md`.

## Platform considerations

No additional considerations for iOS, iPadOS, macOS, visionOS, or watchOS. Not supported in tvOS.

## Pass image dimensions

Create PNG files using these values (points) for guidance:

| Image | Supported pass styles | Filename | Dimensions (pt) |
|---|---|---|---|
| Logo | Boarding pass, coupon, store card, event ticket, generic pass | `logo.png` | Any, up to 160x50 |
| Primary logo | Poster event ticket | `primaryLogo.png` | Any, up to 126x30 |
| Secondary logo | Poster event ticket | `secondaryLogo.png` | Any, up to 135x12 |
| Icon | All | `icon.png` | 38x38 |
| Background | Event ticket, poster event ticket | `background.png` (event), `artwork.png` (poster) | 180x220 (event), 358x448 (poster) |
| Strip | Coupon, store card, event ticket | `strip.png` | 375x144 (coupon, store card), 375x98 (event) |
| Footer | Boarding pass | `footer.png` | Any, up to 286x15 |
| Thumbnail | Event ticket, generic pass | `thumbnail.png` | 90x90 |

Logo, primary-logo, and secondary-logo dimensions are maxima, not required values — a 30x30 primary logo needs no padding to reach 126x30.

## Resources

Related: [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay), [ID Verifier](https://developer.apple.com/design/human-interface-guidelines/id-verifier). Developer documentation: [FinanceKitUI](https://developer.apple.com/documentation/FinanceKitUI), [FinanceKit](https://developer.apple.com/documentation/FinanceKit), [PassKit (Apple Pay and Wallet)](https://developer.apple.com/documentation/PassKit), [Wallet Passes](https://developer.apple.com/documentation/WalletPasses), [Wallet Orders](https://developer.apple.com/documentation/WalletOrders). Videos: What's new in Wallet and Apple Pay — [WWDC24](https://developer.apple.com/videos/play/wwdc2024/10108), [WWDC23](https://developer.apple.com/videos/play/wwdc2023/10114), [WWDC22](https://developer.apple.com/videos/play/wwdc2022/10041).

## Detail Files

- `~/workspace/custom-skills/hig-technologies/references/wallet-pass-styles.md` — pass layout areas and field limits, each style's images/fields, poster event ticket metadata/artwork/contrast/backward-support rules, and Apple Watch pass layouts. Open with `muse.read` when choosing or laying out a pass style or checking Watch rendering.
- `~/workspace/custom-skills/hig-technologies/references/wallet-order-tracking.md` — order-management universal links, line items and receipts, app prioritisation, duplicate notifications, merchant contact, and shipping/pickup fulfilment values and status descriptions. Open with `muse.read` when implementing Wallet order tracking in detail.
- `~/workspace/custom-skills/hig-technologies/references/wallet-identity-verification.md` — purpose-string wording rules with Apple's identity and driving-privilege examples, and Verify with Wallet button labels and styling. Open with `muse.read` when writing a purpose string or choosing a verification button.
