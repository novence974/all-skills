# Wallet — pass styles and Apple Watch layouts

Detail for `wallet.md` (Apple HIG Wallet snapshot; verify current SDK, entitlements, regional eligibility, and App Review rules before implementation). Open when choosing a pass style, laying out fields/images, building a poster event ticket, or checking how a pass renders on Apple Watch.

## Layout areas and fields

Pass styles specify appearance, content layout, and the information the system needs to suggest a pass when relevant. All styles use four basic areas: a top row (logo, logo text, essential area), a primary area, a secondary/auxiliary area, and a bottom area for codes and an optional footer. All passes display a logo image; some display additional images depending on style. Information goes in [`PassFields`](https://developer.apple.com/documentation/WalletPasses/PassFields):

- **Header** (essential area): critical information that stays visible when the pass is collapsed in Wallet.
- **Primary**: important information that helps people use the pass.
- **Secondary and auxiliary**: useful information people might not need every time.
- **Back** (not in the front layout): supplemental details that don't need to be on the front.

In general a pass can have up to three header fields, one primary field, up to four secondary fields, and up to four auxiliary fields; depending on content volume, some fields may not be visible. Display text only in pass fields — never embed text in images (inaccessible, and not all images show on all devices) — and avoid custom fonts that make text hard to read.

## Styles

**Boarding passes** — train tickets, airline boarding passes, other transit; typically one trip with a specific start and end point. Logo and footer images; up to two primary fields and up to five auxiliary fields.

**Coupons** — coupons, special offers, discounts. Logo and strip images; up to four secondary and auxiliary fields, all on one row.

**Store cards** — loyalty, discount, points, and gift cards; if the related account carries a balance, the pass usually shows the current balance. Logo and strip images; up to four secondary and auxiliary fields, all on one row.

**Event tickets** — entry to concerts, movies, plays, sporting events; typically one event, but one pass can cover several (season ticket). Logo, strip, background, or thumbnail images — if you supply a strip image, don't include a background or thumbnail. An extra row of up to four auxiliary fields is available via the `row` property of [`PassFields.AuxiliaryFields`](https://developer.apple.com/documentation/WalletPasses/PassFields/AuxiliaryFields-data.dictionary).

**Generic passes** — anything that fits no other category, such as a gym membership or coat-check claim. Logo and thumbnail images; up to four secondary and auxiliary fields, all on one row.

## Poster event tickets (iOS 18+)

A contactless event-ticket style with prominent event artwork, easy access to additional event information, and integration with system apps like Weather and Maps. Poster event tickets aren't compatible with tickets that require a QR code or barcode for entry.

- Displays an event logo and background image, optionally a separate ticket-issuer or event-company logo. The system structures ticket information and suggests actions from your event metadata: a required set of [`SemanticTags`](https://developer.apple.com/documentation/WalletPasses/SemanticTags) for all poster tickets, plus a required set per event type (general, sports, live performance), plus optional metadata such as an admission level shown with seating. See [Supporting semantic tags in Wallet passes](https://developer.apple.com/documentation/WalletPasses/supporting-semantic-tags-in-wallet-passes).
- In Wallet, metadata generates a Maps shortcut to venue directions and an event guide below the ticket (weather forecast, venue map, quick actions like baggage policy or ordering food). Show one to four quick-action buttons; more than four collapse into a menu. Optional additional ticket information, such as pre-paid parking, also appears below the ticket.
- **Background:** vibrant, engaging, easily identifiable among other passes; limit text in the artwork. If the background is a solid colour or has a solid colour in the footer, consider a footer background colour to blend it with the footer (`footerBackgroundColor` in [`Pass`](https://developer.apple.com/documentation/WalletPasses/Pass)).
- **Safe area:** header and footer information overlaps the background image; position artwork content in the safe area so it isn't covered.
- **Contrast:** by default the system adds a header gradient and footer blur; adjust them if more contrast is needed. The system can pick text colours automatically from the background; custom colours must keep sufficient contrast, especially with a footer background colour or a seat-section colour for wayfinding. See `useAutomaticColors` in `Pass` and `seatSectionColor` in [`SemanticTagType.Seat`](https://developer.apple.com/documentation/WalletPasses/SemanticTagType/Seat-data.dictionary).
- **Additional information tile:** put helpful extra event details there; keep any essential front-of-ticket text short to avoid footer clutter. See `additionalTicketAttributes` in `SemanticTags` and [`PassFields.AdditionalInfoFields`](https://developer.apple.com/documentation/WalletPasses/PassFields/AdditionalInfoFields-data.dictionary).
- **Earlier iOS:** keep supplying primary, secondary, and auxiliary `PassFields` information and image assets so the system can generate the appropriate ticket style per device; otherwise the ticket appears empty on earlier iOS.

## Passes for Apple Watch

Watch shows passes in a scrolling carousel of cards; people can add a pass to Apple Watch even without a watch-specific app. Tapping a pass opens a scrolling details screen; sometimes a specific transaction can be tapped for more information.

Basic Watch layout: top row logo image + essential field, then primary field, then secondary/auxiliary fields; anything that doesn't fit goes to the details screen. In every style, watchOS crops the strip image to the card aspect ratio and may crop white space from other images.

Per-style Watch rows:

- **Boarding:** logo + departure/boarding time; origin and destination; passenger name and seat.
- **Coupon:** logo + expiration date; strip image; third row unused.
- **Store card:** logo + unused area; strip image; member name and number.
- **Event ticket:** logo + event start date; event information; attendee name and seat location.
- **Generic:** logo + expiration date; strip image; name and number.
