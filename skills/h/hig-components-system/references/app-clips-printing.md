---
title: "App Clip Codes — printing detail"
source: https://developer.apple.com/design/human-interface-guidelines/app-clips
---

# Printing App Clip Codes

Detail for `app-clips.md`: production and printer-calibration guidance from the imported Apple HIG snapshot. Confirm current Apple guidance before production; this is not an official Apple skill.

Print codes yourself or use a professional printing service such as [RR Donnelley](https://touchless.acc.rrd.com/). Always test printed codes before distributing them, from a variety of angles, so they stay scannable for a long time.

## Materials and process

- Use high-quality, non-textured materials with matte finishes. Avoid shine, gloss, reflective or holographic overlays, and thin laminate finishes or materials; if laminating, use matte laminate.
- Outdoors, use UV-resistant materials or coatings against fading from sunlight, rain, and weather.
- Professional printing: flexographic for best results. Desktop printing: inkjet for best results.
- For NFC-integrated codes, choose Type 5 NFC tags, at least 35 mm in diameter or equivalent size.

## Resolution and colour

- Rasterising the SVG: at least 600 ppi. Printing: minimum 300 dpi.
- Level and calibrate the printer first; avoid poor colour-channel alignment, inaccurate gamma, artifacts, and elliptical or otherwise distorted codes. On receipt printers, print as close to the paper's maximum bounds as possible.
- Generated SVGs (App Store Connect and the [App Clip Code Generator](https://developer.apple.com/app-clips/resources/)) are in sRGB. For matching print colours, convert to CMYK with a relative colorimetric (media-relative) intent: “Generic CMYK ICC profile” on CMYK printers, “Gracol 2013 ICC profile” on CMYKOV printers, colour tolerance CIELab Delta E of 2.5.
- On a grayscale-only printer, generate only grayscale codes; colour codes printed in grayscale may scan less reliably.

## Large batches

- Thoroughly test the printing workflow and verify printed codes: small, inexpensive runs using a subset of codes first.
- Print on templates with padded regions showing each code's encoded invocation URL and SVG filename alongside it, for validation at print time.
- A code does not reveal which URL it encodes by looking at it, so keep a file mapping each SVG file to its invocation URL. Careful file management, versioning, and change tracking are key to avoiding faulty print runs, especially with a professional service and many SVG files. See [Preparing multiple App Clip Codes for production](https://developer.apple.com/documentation/AppClip/preparing-multiple-app-clip-codes-for-production).

## Verifying printer calibration

Apple provides [printer calibration test sheets](https://developer.apple.com/app-clips/resources/printer-calibration-test-sheets.zip):

- Print the sheet with text boxes for each default colour pair, following its instructions and at the right scale, to verify your printer produces high-quality codes in your chosen colour pair.
- Print the sheet with two grayscale bars to verify grayscale settings; if specific grays are light or missing, the printer may need calibration or may be unsuitable for reliably scannable codes.

## Detail Files

- `~/workspace/custom-skills/hig-components-system/references/app-clips.md` — App Clip design, privacy, notifications, businesses, and card content. Open with `muse.read` for the main guidance.
- `~/workspace/custom-skills/hig-components-system/references/app-clips-codes.md` — code variants, placement, sizing, messaging, customisation, and legal rules. Open with `muse.read` when designing or placing a code.
