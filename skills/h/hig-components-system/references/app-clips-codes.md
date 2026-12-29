---
title: "App Clip Codes — detail"
source: https://developer.apple.com/design/human-interface-guidelines/app-clips
---

# App Clip Codes

Detail for `app-clips.md`: code variants, placement, sizing, messaging, customisation, and legal/trademark rules from the imported Apple HIG snapshot. Confirm current Apple guidance before production; this is not an official Apple skill.

## Variants and generation

App Clip Codes use only Apple-provided designs and follow Apple's size, placement, and printing guidelines. Choose the badge design with the App Clip logo ( App Clip), or the design without it when space is at a premium. Use a default colour pair or custom foreground/background colours. Generate codes in [App Store Connect](https://appstoreconnect.apple.com) or with the [App Clip Code Generator](https://developer.apple.com/app-clips/resources/) command-line tool. See [Creating App Clip Codes](https://developer.apple.com/documentation/AppClip/creating-app-clip-codes).

- **Scan-only:** camera glyph in the centre; scan with the Camera app or Code Scanner in Control Center.
- **NFC-integrated:** iPhone glyph in the centre; hold the device close, use NFC Tag Reader in Control Center, or scan with Camera/Code Scanner. Examples: a coffee-shop menu code to order, a code on each gas pump to pay, event material launching a playable game demo.

Use NFC-integrated when people can physically access the code — restaurant tabletop, near a retail register, storefront window, signage, gift card or coupon. Use scan-only when the code is physically inaccessible or displayed digitally — posters and printed advertising, signage behind a counter or unreachable in a window, digital displays, email, or social-media images.

## Placement and scanning reliability

- Include the App Clip logo when space allows. Omit it if clear-space requirements cannot be met, on disposable paper or plastic, or on items associated with gambling or drinking (playing cards, poker chips, bar coasters). The logo appears only as part of the badge below the code, never on its own.
- Place codes only on flat or cylindrical surfaces. On a cylinder (for example a scooter handlebar), code width must not exceed one-sixth of the circumference (60°).
- Keep the code as flat as possible. Avoid deformable materials that fold or crumple (paper, plastic, fabric); on a bag, flexible box, or similar object, put the code on a rigid card attached to the object. Stickers must adhere well to flat surfaces.
- Choose a location with enough light; do not require scanning from a wide angle.
- Keep the code unobstructed: no overlaid text, logos, or images; never animate or dim it.
- Display it upright; do not rotate the code or angle the centre glyph.

### Minimum sizes and spacing

| Type | Minimum |
|---|---|
| Printed communications | 3/4 inch (1.9 cm) diameter |
| Digital communications | 256×256 px, PNG or SVG |
| NFC-integrated | Embedded NFC tag at least 35 mm diameter or equivalent; with a 35 mm tag the printed code is at least 1.37 inches (3.48 cm) diameter |

Keep the distance-to-code-size ratio at no more than 20:1, preferably 10:1. For example, scanning from 40 inches (101 cm) needs a code at least 4 inches (10.16 cm) in diameter. Near a QR code or other scannable item, make the App Clip Code at least that item's size.

Minimum clear space around a code equals the distance between the centre glyph and the circular code. Leave enough space between adjacent codes, graphics, or materials for each code to scan reliably.

## Call-to-action messaging

Add clear messaging explaining how to launch the clip, especially for the design without the App Clip logo — for example a call to action beside the code in an email or on a poster. Use Apple's suggested wording or your own simple, clear copy:

- Scan-only: “Scan to *[what people can do]*.” or “Scan using the camera on your iPhone or iPad to *[what people can do]*.”
- NFC-integrated: “Scan to *[what people can do]*.” or “Hold your iPhone near the *[object]* to launch an App Clip that *[what people can do]*.”

See also [NFC](https://developer.apple.com/design/human-interface-guidelines/nfc).

## Customising

Always use the generated code unchanged. Do not create your own design or modify a generated code: no filters, augmented colours, glows, shadows, gradients, or reflections, all of which hurt scanning. When scaling, preserve the aspect ratio and scale every attribute, including stroke widths.

Choose colours with enough contrast for accurate scanning. Each code has a foreground colour, a background colour, and a third generated colour derived from them. App Store Connect and the generator offer default pairs and accept custom foreground/background colours, but refuse combinations that would scan suboptimally; both can suggest a foreground colour based on your background. See [Creating App Clip Codes with the App Clip Code Generator](https://developer.apple.com/documentation/AppClip/creating-app-clip-codes-with-the-app-clip-code-generator) and [Creating App Clip Codes with App Store Connect](https://developer.apple.com/documentation/AppClip/creating-app-clip-codes-with-app-store-connect).

## Legal and trademark requirements

- Only Apple-provided App Clip Codes created in App Store Connect or with the generator, following these guidelines, are approved for use, to indicate an App Clip's availability. Apple may update the design at its discretion.
- If the App Clip is no longer active, stop displaying its code.
- Do not use the code — including the Apple logo, App Clip mark, or code designs — in your company or product name, and do not seek copyright or trademark registration for the codes or their elements.
- Do not use codes in any way likely to reduce, diminish, or damage the goodwill, value, or reputation associated with Apple or App Clips; infringe any third party's trademarks or proprietary rights; or confuse people about the source of products or services.
- Apple retains all rights to its trademarks, copyrights, and other intellectual property in these materials.
- Do not add a symbol to generated codes.
- Do not translate Apple trademarks; they remain in English even inside other-language text. With Apple's approval, the legal notice and credit lines (not the trademarks) may be translated for materials distributed outside the U.S.
- Follow the [Guidelines for Using Apple Trademarks](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html): for example, Apple trademarks cannot appear in your app name or images, and “App Clips” / “App Clip Code” always use title case.

## Detail Files

- `~/workspace/custom-skills/hig-components-system/references/app-clips.md` — App Clip design, privacy, notifications, businesses, and card content. Open with `muse.read` for the main guidance.
- `~/workspace/custom-skills/hig-components-system/references/app-clips-printing.md` — printing, batch production, and calibration. Open with `muse.read` before manufacturing codes.
