# Apple Pay Buttons — Detail

Detail for [Apple Pay](apple-pay.md), adapted from Apple's Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/apple-pay

Verify current SDK availability and supported button types before implementation; an unsupported type may be replaced by the plain Apple Pay button.

## System buttons only

Don't create your own Apple Pay button design or mimic the system designs. Use the Apple-provided APIs: [`PKPaymentButtonType`](https://developer.apple.com/documentation/PassKit/PKPaymentButtonType) and [`PKPaymentButtonStyle`](https://developer.apple.com/documentation/PassKit/PKPaymentButtonStyle) (iOS/macOS), [`WKInterfacePaymentButton`](https://developer.apple.com/documentation/WatchKit/WKInterfacePaymentButton) (watchOS), and [Apple Pay on the Web](https://developer.apple.com/documentation/ApplePayontheWeb) (web). The API gives an Apple-approved caption, font, color, and style; ideal proportions at any size; automatic translation into the device language; configurable corner radius; and a system VoiceOver alternative-text label.

## Button types

Choose the type whose wording matches the terminology and flow of the purchase.

| Type | Use when |
|---|---|
| Buy with Apple Pay | People make a purchase, e.g. a product detail or shopping cart page. |
| Pay with Apple Pay | People pay bills or invoices, e.g. utilities, plumbing, car repair. |
| Check out with Apple Pay | Shopping cart/purchase flow whose other buttons start with “Check out”. |
| Continue with Apple Pay | Shopping cart/purchase flow whose other buttons start with “Continue with”. |
| Book with Apple Pay | Booking flights, trips, or other experiences. |
| Donate with Apple Pay | An [approved nonprofit](https://developer.apple.com/support/apple-pay-nonprofits/) accepts donations. |
| Subscribe with Apple Pay | Purchasing a subscription, e.g. gym membership or meal-kit delivery. |
| Reload with Apple Pay | The service uses “reload” for adding money to a card, account, or payment system, e.g. transit or prepaid phone. |
| Add Money with Apple Pay | The service uses “add money” for the same purpose. |
| Top Up with Apple Pay | The service uses “top up” for the same purpose. |
| Order with Apple Pay | Placing orders, e.g. meals or flowers. |
| Rent with Apple Pay | Renting items such as cars or scooters. |
| Support with Apple Pay | The service uses “support” for giving money to projects, causes, organizations, or other entities. |
| Contribute with Apple Pay | The service uses “contribute” for the same purpose. |
| Tip with Apple Pay | People tip for goods or services. |
| Apple Pay (plain) | Stylistic reasons require a smaller minimum width or no call to action. Also the system fallback when a chosen type isn't supported on the running OS version, or when the specified size can't accommodate the translated title. |
| Set up Apple Pay | The device supports Apple Pay but it isn't set up yet; show it on a Settings page, user profile, or interstitial. Tapping must initiate adding a card. There is no automatic replacement if the translated title doesn't fit. |

## Styles

The `automatic` style ([`PKPaymentButtonStyle.automatic`](https://developer.apple.com/documentation/PassKit/PKPaymentButtonStyle/automatic)) lets the current system appearance determine button appearance. For web, see [`ApplePayButtonStyle`](https://developer.apple.com/documentation/ApplePayontheWeb/ApplePayButtonStyle). If controlling appearance yourself:

- **Black** — on white or light backgrounds with sufficient contrast; never on black or dark backgrounds.
- **White with outline** — on white or light backgrounds that don't provide sufficient contrast; never on dark or saturated backgrounds.
- **White** — on dark backgrounds with sufficient contrast; not on light backgrounds.

## Size and position

- Display prominently: no smaller than other payment buttons, and avoid making people scroll to see it.
- Relative to an Add to Cart button: side by side, Apple Pay goes on the **right**; stacked, Apple Pay goes **above**.
- Adjust corner radius to match other buttons — square, default rounded, or capsule/lozenge ([`cornerRadius`](https://developer.apple.com/documentation/PassKit/PKPaymentButton/cornerRadius)).
- Maintain minimum size and margins, allowing for locale-dependent title length.

| Button | Minimum width | Minimum height | Minimum margins |
|---|---|---|---|
| Apple Pay (plain) | 100pt (100px @1x, 200px @2x) | 30pt (30px @1x, 60px @2x) | 1/10 of button height |
| Book / Buy / Check out / Donate / Set up / Subscribe with Apple Pay | 140pt (140px @1x, 280px @2x) | 30pt (30px @1x, 60px @2x) | 1/10 of button height |
