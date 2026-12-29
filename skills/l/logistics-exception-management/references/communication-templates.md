# Communication Templates — Logistics Exception Management

> **Reference Type:** Tier 3 — Load on demand when composing or reviewing exception communications.
>
> **Usage:** Each template includes variable placeholders in `{{double_braces}}` for direct substitution. Templates are organized by audience and escalation stage in the detail files listed at the end; open the one matching your scenario, substitute verified variables and prepare a draft. Sending requires direct user authorization.

## Drafting boundaries

All templates are drafts. Preserve the user's authority limits; do not send, file, settle, release rights, spend or disclose records without authorization. Use only verified recipients and minimum necessary information. Remove unsupported statements that a claim has been filed, loss confirmed, replacement approved or action completed. Do not use template urgency to bypass payment verification, legal review or emergency response. Conditional blocks are editorial instructions, not executable templates.

The legal cover letter is only for a verified claim within Carmack/Part 370 scope. Recheck actual contract and legal deadlines, claimant standing and service requirements. Nine months and two years under section 14706(e) are minimum permissible periods, not universal fixed statutory windows. Refer to [decision-frameworks.md](decision-frameworks.md) for the distinction between notice, monetary claim and suit deadlines.

## Template index

Match the template to the audience (carrier ops, carrier executive, customer, internal) and the stage of the exception lifecycle (detection, escalation, claims, resolution, post-mortem). When in doubt, start with the lowest-escalation template appropriate for the elapsed time and severity. Each template in the detail files carries its own when-to-use, tone guidance, what-not-to-say, subject line and body.

**Carrier** — [communication-templates-carrier.md](communication-templates-carrier.md)
1. Initial Exception Notification to Carrier (Standard) — first outreach, moderate severity.
2. Initial Exception Notification to Carrier (Urgent) — critical shipment, SLA breach within 24 hours.
6. Escalation to Carrier Account Manager — no substantive response from carrier operations.
7. Escalation to Carrier VP/Director — account manager has not resolved it.
13. Carrier Performance Warning — documented pattern of exceptions (typically 3+ incidents or a quarter below threshold).

**Customer** — [communication-templates-customer.md](communication-templates-customer.md)
3. Customer Proactive Update — Delay — confirmed/probable delay, including a no-ETA-yet variant.
4. Customer Proactive Update — Damage — damage confirmed or strongly suspected.
5. Customer Proactive Update — Loss — only when loss is confirmed after a thorough trace, never for a merely late or unlocated shipment.
14. Customer Apology with Resolution — significant exception fully resolved.

**Claims and settlement** — [communication-templates-claims.md](communication-templates-claims.md)
9. Claims Filing Cover Letter — formal freight claim, documentation assembled, deadline verified.
10. Settlement Negotiation Response (Accepting) — offer accepted and approved internally; confirm terms in writing.
11. Settlement Negotiation Response (Rejecting) — offer below documented loss; counter with evidence.

**Internal** — [communication-templates-internal.md](communication-templates-internal.md)
8. Internal Escalation to VP Supply Chain — exposure above authority (typically $25,000+), customer relationship at risk, or a decision above your level; escalate immediately for safety, fraud or expiring rights.
12. Post-Resolution Summary — exception fully resolved; permanent record feeding carrier scorecard reviews.

## Variable Reference

Common variables used across templates:

| Variable | Description | Example |
|---|---|---|
| `{{pro_number}}` | Carrier PRO / tracking number | `PRO 1234-5678-90` |
| `{{bol_number}}` | Bill of Lading number | `BOL-2025-04872` |
| `{{po_number}}` | Customer purchase order number | `PO-88431` |
| `{{shipment_id}}` | Internal shipment reference | `SHP-2025-11049` |
| `{{carrier_name}}` | Carrier legal or DBA name | `Acme Freight, Inc.` |
| `{{carrier_mc}}` | Carrier MC/DOT number | `MC-345678` |
| `{{carrier_scac}}` | Carrier SCAC code | `ACMF` |
| `{{origin_city_state}}` | Origin city and state | `Dallas, TX` |
| `{{dest_city_state}}` | Destination city and state | `Columbus, OH` |
| `{{ship_date}}` | Original ship date | `2025-09-14` |
| `{{original_eta}}` | Original estimated delivery | `2025-09-17` |
| `{{revised_eta}}` | Revised estimated delivery | `2025-09-19` |
| `{{customer_name}}` | Customer company name | `Midwest Distribution Co.` |
| `{{customer_contact}}` | Customer contact name | `Sarah Chen` |
| `{{our_contact_name}}` | Our representative name | `James Petrovic` |
| `{{our_contact_title}}` | Our representative title | `Transportation Manager` |
| `{{our_contact_email}}` | Our representative email | `jpetrovic@company.com` |
| `{{our_contact_phone}}` | Our representative phone | `(312) 555-0147` |
| `{{our_company}}` | Our company name | `Consolidated Shippers LLC` |
| `{{exception_date}}` | Date exception was identified | `2025-09-16` |
| `{{commodity}}` | Freight commodity description | `Automotive brake assemblies` |
| `{{weight}}` | Shipment weight | `12,400 lbs` |
| `{{piece_count}}` | Piece/pallet count | `14 pallets` |
| `{{freight_charge}}` | Freight charge amount | `$3,840.00` |
| `{{cargo_value}}` | Declared cargo value | `$47,200.00` |
| `{{claim_amount}}` | Claim dollar amount | `$47,200.00` |
| `{{claim_number}}` | Carrier-assigned claim number | `CLM-2025-0398` |
| `{{our_claim_ref}}` | Internal claim reference | `EXC-2025-1104` |
| `{{deadline_date}}` | Response or action deadline | `2025-09-18 by 14:00 CT` |
| `{{days_in_transit}}` | Days shipment has been moving | `5` |
| `{{last_known_location}}` | Last scan or check-call location | `Indianapolis, IN terminal` |

## Usage notes

**Variable Substitution:** All `{{variables}}` must be replaced before sending. If a value is unknown, do not leave the placeholder — either obtain the information or remove the section with a note that it will follow.

**Conditional Sections:** Sections wrapped in `{{#if}}...{{/if}}` are optional and should be included only when the condition applies (e.g., `{{#if pattern_exists}}` in the VP escalation template).

**Tone Calibration:** The tone guidance for each template reflects the appropriate register for that audience and situation. Do not soften escalation templates to be "nicer" or harden customer templates to be "tougher" — the calibration is deliberate.

**Legal Disclaimers:** The claims filing cover letter references the Carmack Amendment (49 U.S.C. § 14706), which applies to interstate motor carrier shipments. For brokered freight, international shipments, or intrastate moves, verify the applicable legal framework before sending. When in doubt, route through legal review.

**Timing:**
- Initial carrier notification: within 1 hour of exception discovery.
- Customer proactive update: within 2 hours of confirmed impact, or before the customer's next business-day start — whichever comes first.
- Escalation to account manager: after 4 hours without response (2 hours for urgent).
- Escalation to VP/Director: after 12–24 hours without account manager resolution.
- Claims filing: as soon as documentation is assembled, within the verified contractual/legal deadline, preserving notice and suit rights separately.
- Post-resolution summary: within 5 business days of closure.
- Performance warning: after pattern is documented, not during an active exception.
- Customer apology: 1–2 business days after resolution is confirmed.

## Detail Files

- `~/workspace/custom-skills/logistics-exception-management/references/communication-templates-carrier.md` — Templates 1, 2, 6, 7, 13 in full (when to use, tone, what not to say, subject, body). Open with `muse.read` when drafting to carrier operations, an account manager, a carrier VP/Director, or a performance warning.
- `~/workspace/custom-skills/logistics-exception-management/references/communication-templates-customer.md` — Templates 3, 4, 5, 14 in full, including the delay-with-no-ETA variant. Open with `muse.read` when drafting a customer delay, damage or loss update, or a post-resolution apology.
- `~/workspace/custom-skills/logistics-exception-management/references/communication-templates-claims.md` — Templates 9, 10, 11 in full. Open with `muse.read` when drafting a claims filing cover letter or a settlement acceptance/rejection.
- `~/workspace/custom-skills/logistics-exception-management/references/communication-templates-internal.md` — Templates 8 and 12 in full. Open with `muse.read` when drafting an internal VP Supply Chain escalation or a post-resolution summary.
