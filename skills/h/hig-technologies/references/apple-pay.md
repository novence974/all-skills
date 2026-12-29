---
title: "Apple Pay | Apple Developer Documentation"
source: https://developer.apple.com/design/human-interface-guidelines/apple-pay
---

# Apple Pay

> Reference snapshot adapted from the Apple source above; local corrections are editorial additions, not Apple endorsements. Verify current SDK availability, entitlements, regional eligibility, and App Review rules before implementation. Platform lists and dimensions describe the captured version (platforms clarified December 16, 2025), not an exhaustive current compatibility guarantee.

Apple Pay is a secure, easy way to pay for physical goods and services — and for donations and subscriptions — in apps on iPhone, iPad, Mac, Apple Vision Pro, and Apple Watch, on websites, and in any browser. People authorize payment and provide shipping and contact information using credentials securely stored on the device. Where the device supports Face ID, Touch ID, or Optic ID, it performs authentication in most cases; sometimes authentication transfers to a nearby iPhone, iPad, or Apple Watch over secure Bluetooth or a scannable code.

**Apple Pay vs. In-App Purchase:** use Apple Pay for physical goods (groceries, clothing, appliances), services (club memberships, hotel reservations, event tickets), and donations. Use [In-App Purchase](https://developer.apple.com/design/human-interface-guidelines/in-app-purchase) for virtual goods such as premium app content and digital-content subscriptions.

Apps and websites that accept Apple Pay show it as a payment option with an Apple Pay button that brings up a payment sheet, which can show the linked card, amount including tax and fees, shipping options, and contact information; people adjust, then authorize. Developer guidance: [Apple Pay (PassKit)](https://developer.apple.com/documentation/PassKit/apple-pay) for apps, [Apple Pay on the Web](https://developer.apple.com/documentation/ApplePayontheWeb) for websites ([interactive demo](https://applepaydemo.apple.com)). Every website offering Apple Pay must include a privacy statement and follow the [Acceptable use guidelines for Apple Pay on the web](https://developer.apple.com/apple-pay/acceptable-use-guidelines-for-websites/).

## Offering Apple Pay

- **Offer it on every device and browser that supports it; don't present it where unsupported.** Check with [`PKPaymentAuthorizationController`](https://developer.apple.com/documentation/PassKit/PKPaymentAuthorizationController) (iOS, watchOS) or [`canMakePayments`](https://developer.apple.com/documentation/ApplePayontheWeb/ApplePaySession/canMakePayments) (web).
- **If you use the APIs to detect an active Wallet card, Apple Pay must be the primary — not necessarily sole — payment option everywhere you use them** (for example, pre-selected alongside other options). See [Offering Apple Pay in Your App](https://developer.apple.com/documentation/PassKit/offering-apple-pay-in-your-app) and [Checking for Apple Pay availability](https://developer.apple.com/documentation/ApplePayontheWeb/checking-for-apple-pay-availability).
- **Alongside other payment methods, offer Apple Pay at the same time and at least as prominently** on every page or screen that offers or accepts payment.
- **A button that starts the Apple Pay process must be the Apple-provided API button** — correct appearance and automatic localization. A custom button must not display “Apple Pay” or its logo; in that case show the Apple Pay mark or reference Apple Pay in text on the same page.
- **Use Apple Pay buttons only to start payment or, when appropriate, set-up.** If Apple Pay isn't set up, choosing the button gives people the chance to set it up. Never use the buttons for anything else.
- **Don't hide the button or make it look unavailable.** If it can't be used yet (size or color not selected), explain the problem after it's tapped or clicked.
- **The Apple Pay mark only communicates acceptance** — never use or position it as a payment button. If the mark indicates the selected method, a separate custom button in your design may initiate payment.
- If your website uses semantic markup for search engines, list Apple Pay as a payment option.

## Streamlining checkout

- **Keep checkout cohesive and branded.** Avoid opening different pages or windows, especially on the web, where a new window can look like a handoff to another site.
- **Assume people want Apple Pay when it's available:** present it first, larger than other options, or visually separated.
- **Single-item buttons on product detail pages** speed up individual purchases. They cover that item only, not cart contents; if the item was already in the cart, remove it after purchase.
- **Express checkout** for multi-item orders goes straight to the payment sheet with one shipping method and destination; coupon or promo-code entry can live on the sheet.
- **Collect necessary options (color, size) before the button.** If something is missing at checkout, highlight it, warn, and navigate to the field. Collect optional data (gift messages, delivery instructions) before checkout or after purchase — the payment sheet has no input for it. Likewise collect per-item shipping methods/destinations beforehand; the sheet selects a single method and destination for the whole order.
- **In-store pickup:** let people choose the location before the sheet, then show its address read-only on the sheet ([Displaying a Read-Only Pickup Address](https://developer.apple.com/documentation/PassKit/displaying-a-read-only-pickup-address)).
- **Prefer Apple Pay information** as complete and current, even over contact/shipping/payment details you already hold.
- **Don't require account creation before purchase.** Ask on the confirmation page, prepopulated from the payment sheet.
- **Report the transaction result in the payment sheet**, including actionable errors on failure. Then show an order confirmation or thank-you page with shipping timing and how to check status. Naming Apple Pay there is optional; if you do, write e.g. “1234 (Apple Pay)” or “Paid with Apple Pay.”

### Customizing the payment sheet

- **Request only essential information.** Asking for a shipping address on an electronically delivered gift card implies physical delivery and raises privacy concerns; an email address is enough there.
- **Show the active coupon/promo code, or let people enter it on the sheet** — reassuring generally, and especially useful in express checkout.
- **Let people choose the shipping method on the sheet,** with a clear description, cost, and optionally an estimated delivery/pickup date or range. iOS 15+ calendar and time-zone support ([`PKDateComponentsRange`](https://developer.apple.com/documentation/PassKit/PKDateComponentsRange)) keeps dates accurate across locations. A pickup window can be offered the same way, as a date/time range.
- **Use line items** ([`paymentSummaryItems`](https://developer.apple.com/documentation/PassKit/PKPaymentRequest/paymentSummaryItems)) for additional charges, discounts, pending costs, add-on donations, and recurring/future payments — label and cost, plus frequency for recurring. Don't itemize the products themselves. Keep line items short, specific, and on one line when possible.
- **Total line:** “Pay [_Business Name_]”, using the name that will appear on the bank/card statement. If you're an intermediary (marketplace, self-checkout for another store), name both businesses and their roles: “Pay [_End Merchant_ (via _Your Business_)]”.
- **Disclose possible post-authorization costs** where regulations allow — e.g. distance-based ride fares or a tip added after delivery — with a clear explanation and a subtotal marked Amount Pending. Reflect any preauthorized amount accurately.
- **Website icon:** sites supporting Apple Pay can show their icon in the summary view and payment sheet of the authorizing device as reassurance. Provide 60×60pt (120×120px @2x, 180×180px @3x).

## Handling errors

Validate when the sheet appears, when field values change, and after authentication, with clear, consistent, actionable messaging. System messaging flags problem fields on the sheet; provide customized messages for the detail view people see when they choose a field. Guidance: [`PKPaymentAuthorizationViewControllerDelegate`](https://developer.apple.com/documentation/PassKit/PKPaymentAuthorizationViewControllerDelegate) (iOS, watchOS), [Apple Pay on the Web](https://developer.apple.com/documentation/ApplePayontheWeb) (web).

- **Privacy limit:** before authorization you can access only the card type and a redacted shipping address. Validate what's available and report problems before authorization as far as possible, and always display errors when authorization fails.
- **Don't force compliance with your business logic.** Ignore irrelevant data and infer missing data: accept Zip+4 where five digits are required; accept phone numbers with or without dashes or country code.
- **Report the accurate status code** with your custom message so the system shows the right error: [`PKPaymentError`](https://developer.apple.com/documentation/PassKit/PKPaymentError) (iOS, watchOS), [Apple Pay Status Codes](https://developer.apple.com/documentation/ApplePayontheWeb/apple-pay-status-codes) (web).
- **Describe the problem specifically,** naming the field and what's expected — “Zip code doesn't match city”, not “Address is invalid”; “Shipping not available for this state” for an unserviceable address. Noun phrases, sentence-style capitalization, no ending punctuation, 128 characters or fewer.
- **Interruptions** (cancellation, timeout) dismiss the sheet: cancel any in-progress payment; people restart with the Apple Pay button. See the delegate above and [`oncancel`](https://developer.apple.com/documentation/ApplePayontheWeb/ApplePaySession/oncancel) (web).

## Subscriptions and donations

Apple Pay can authorize recurring fees — fixed (monthly movie-ticket subscription) or, where local regulations allow, variable (weekly grocery order) — including initial discounts and additional fees.

- **Clarify billing frequency and terms before the sheet;** reiterate frequency in line items along with discounts and upfront fees. If nothing is due at authorization, disclose when billing starts.
- **The total line is the amount billed at authorization.**
- **Show the sheet for a subscription change only when it adds fees** — not when cost decreases or stays the same.
- **Donations:** only [approved nonprofits](https://developer.apple.com/support/apple-pay-nonprofits/). Add a line item such as “Donation $50.00”, and offer predefined amounts ($25, $50, $100) plus an Other Amount option.

## Buttons and the Apple Pay mark

Use system-provided button types and styles; never design or mimic your own Apple Pay button. The full catalog — all 17 types (Buy, Pay, Check out, Continue, Book, Donate, Subscribe, Reload, Add Money, Top Up, Order, Rent, Support, Contribute, Tip, plain Apple Pay, Set up Apple Pay), styles (automatic, black, white with outline, white), position relative to Add to Cart, corner radius, and minimum sizes/margins — is in the detail file below.

The **Apple Pay mark** shows Apple Pay among other payment options; it is not a button.

- Use only Apple-provided artwork, unaltered except height, which must be equal to or larger than other payment-brand marks. Don't change width, corner radius, or aspect ratio; add a trademark symbol or other content; remove the border; add shadows, glows, or reflections; or flip, rotate, or animate it.
- Keep clear space of at least 1/10 of the mark's height; it must not share its border with another graphic or button.
- Artwork and full usage guidelines: [Apple Pay Marketing Guidelines](https://developer.apple.com/apple-pay/marketing/).

## Referring to Apple Pay

Use the name exactly as in the [Apple Trademark List](https://www.apple.com/legal/intellectual-property/trademark/appletmlist.html) — never plural or possessive — per the [Guidelines for Using Apple Trademarks](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html). Plain text may promote Apple Pay and indicate it as an option.

- Two words, uppercase A and P, lowercase elsewhere (“Apple Pay”). All-uppercase only when an established typographic style requires it. Correct: “Purchase with Apple Pay”, “Purchase with Apple Pay®”. Incorrect: “ApplePay”, “ Pay”, “APPLE PAY”.
- Never use the Apple logo in place of the word Apple. In the United States, add ® at the first body-text mention, but not when Apple Pay is a checkout selection option.
- Match your app's font face and size; don't mimic Apple typography. Never translate Apple Pay or other Apple trademarks — keep them in English within non-English text.
- A text-only description in a payment-selection context is allowed only when all payment options are text-only; if any option has an icon or logo, use the Apple Pay mark.
- Promoting your app's Apple Pay support follows the [App Store marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/).

## Platform considerations

No additional considerations for iOS, iPadOS, macOS, visionOS, or watchOS. Not supported in tvOS.

## Resources

- [Apple Pay Marketing Guidelines](https://developer.apple.com/apple-pay/marketing/)
- [Apple Pay — PassKit](https://developer.apple.com/documentation/PassKit/apple-pay)
- [Apple Pay on the Web](https://developer.apple.com/documentation/ApplePayontheWeb)
- [`WKInterfacePaymentButton` — WatchKit](https://developer.apple.com/documentation/WatchKit/WKInterfacePaymentButton)
- Video: [What's new in Apple Pay (WWDC2025)](https://developer.apple.com/videos/play/wwdc2025/201)

## Detail Files

- `~/workspace/custom-skills/hig-technologies/references/apple-pay-buttons.md` — full button-type catalog with use cases, button styles and their backgrounds, size/position rules, corner radius, and minimum dimensions/margins. Open with `muse.read` when choosing or laying out an Apple Pay button.
