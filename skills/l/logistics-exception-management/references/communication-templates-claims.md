# Claims and Settlement Templates — Logistics Exception Management

Templates 9, 10 and 11 from [communication-templates.md](communication-templates.md): claims cover letter and settlement responses. Read the drafting boundaries and variable reference in the main document first. The cover letter is only for a verified claim within Carmack/Part 370 scope; recheck contract and legal deadlines, claimant standing and service requirements. Filing, settling or releasing rights requires direct user authorization.

---

## 9. Claims Filing Cover Letter

### When to Use
- Decision has been made to file a formal freight claim against the carrier.
- All supporting documentation has been gathered (BOL, POD, inspection reports, photos, invoice, packing list).
- The authorized owner has verified the applicable deadline and filing requirements.

### Tone Guidance
Formal and precise. This is a legal document. No emotion, no narrative, no relationship language. State the facts, cite the applicable law, list the enclosed documents, and demand payment. Every statement should be supportable with evidence. Use the carrier's legal name and MC number, not their DBA or sales contact's name.

### What NOT to Say
- Do not editorialize about the carrier's service or your frustration.
- Do not include demands beyond the provable loss amount — consequential damages require separate analysis and legal review.
- Include the actual filing date and a supported specified or determinable claim amount; verify the requirements for a proper claim.
- Do not reference settlement discussions or verbal admissions of fault.

### Subject Line

```
Formal Freight Claim — PRO {{pro_number}} | Claim Amount: ${{claim_amount}}
```

### Body

```
                                              {{current_date}}

VIA EMAIL AND CERTIFIED MAIL

{{carrier_legal_name}}
{{carrier_claims_address}}
MC-{{carrier_mc}} / DOT-{{carrier_dot}}

Attn: Claims Department

RE:   Formal Freight Claim
      PRO Number:       {{pro_number}}
      BOL Number:       {{bol_number}}
      Ship Date:        {{ship_date}}
      Origin:           {{origin_city_state}}
      Destination:      {{dest_city_state}}
      Our Reference:    {{our_claim_ref}}
      Claim Amount:     ${{claim_amount}}

Dear Claims Department:

{{our_company}} hereby files this formal claim for {{claim_type}} against
{{carrier_legal_name}} pursuant to the Carmack Amendment, 49 U.S.C. § 14706,
and applicable regulations at 49 C.F.R. Part 370.

FACTS:

On {{ship_date}}, {{our_company}} tendered {{piece_count}} of {{commodity}},
weighing {{weight}}, to {{carrier_legal_name}} at {{origin_facility}},
{{origin_city_state}}, for transportation to {{dest_facility}},
{{dest_city_state}}, under BOL {{bol_number}}.

{{claim_facts_paragraph}}

CLAIMED AMOUNT:

The total claimed amount is ${{claim_amount}}, computed as follows:

  {{claim_calculation_line_items}}

  Total: ${{claim_amount}}

This amount represents the {{value_basis}} of the goods at the time and place
of shipment, supported by the enclosed invoice documentation.

ENCLOSED DOCUMENTATION:

  1. Bill of Lading (BOL {{bol_number}})
  2. Delivery receipt / Proof of Delivery with consignee notations
  3. {{inspection_report_description}}
  4. Photographs of {{photo_description}}
  5. Commercial invoice(s) — Invoice No. {{invoice_numbers}}
  6. Packing list
  7. Shipper's certificate of value / weight
  {{#if additional_documents}}
  8. {{additional_documents}}
  {{/if}}

DEMAND:

{{our_company}} requests payment of the supported amount of ${{claim_amount}}.
Where Part 370 applies, please acknowledge this claim under 49 C.F.R. § 370.5
and process it under § 370.9. If it remains pending after 120 days, provide
the required written status and reasons, then updates every succeeding
60-day period. This request does not assert a statutory 30-day payment duty.

Please direct all claim correspondence to:

  {{our_contact_name}}
  {{our_contact_title}}
  {{our_company}}
  {{our_claims_address}}
  {{our_contact_email}}
  {{our_contact_phone}}

  Claim Reference: {{our_claim_ref}}

{{our_company}} reserves all rights and remedies available under applicable
law, including the right to pursue this claim in a court of competent
jurisdiction if not resolved within the regulatory timeframe.

Respectfully,


{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
```

---

## 10. Settlement Negotiation Response (Accepting)

### When to Use
- Carrier has offered a settlement amount and you have decided to accept it.
- The settlement amount has been approved internally (check your authority level — partial settlements often require management sign-off).
- You are ready to close the claim and release the carrier from further liability on this shipment.

### Tone Guidance
Professional and conclusive. You are closing a business matter, not doing the carrier a favor. Confirm the exact terms clearly — amount, payment method, timeline, and scope of release. Do not express gratitude for the settlement or suggest the amount was generous. It is a business resolution.

### What NOT to Say
- Do not say "thank you for your generous offer" — you are accepting fair compensation, not a gift.
- Do not leave any ambiguity about what is being released — specify the PRO, BOL, and claim reference.
- Do not agree to confidentiality clauses or broad releases without legal review.
- Do not accept verbally — always confirm in writing.

### Subject Line

```
Claim Settlement Acceptance — PRO {{pro_number}} | Claim {{our_claim_ref}}
```

### Body

```
{{carrier_claims_contact}},

This letter confirms {{our_company}}'s acceptance of the settlement offer
received on {{offer_date}} regarding the following claim:

  PRO Number:     {{pro_number}}
  BOL Number:     {{bol_number}}
  Our Reference:  {{our_claim_ref}}
  Your Reference: {{claim_number}}

SETTLEMENT TERMS:

  Settlement Amount: ${{settlement_amount}}
  Payment Method:    {{payment_method}}
  Payment Due:       Within {{payment_days}} business days of this acceptance
  Scope of Release:  Only the specific approved claim described in {{approved_release_scope}}, PRO
                     {{pro_number}} / BOL {{bol_number}} for the shipment of
                     {{commodity}} from {{origin_city_state}} to
                     {{dest_city_state}} on {{ship_date}}

Upon receipt of ${{settlement_amount}}, {{our_company}} releases
{{carrier_legal_name}} (MC-{{carrier_mc}}) only to the extent of {{approved_release_scope}}. No broader
release or waiver is authorized by this draft.

This release does not extend to any other shipments, claims, or obligations
between the parties.

Please remit payment to:

  {{our_company}}
  {{our_remittance_address}}
  {{our_payment_details}}

  Reference: {{our_claim_ref}}

Please confirm receipt of this acceptance and expected payment date.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

---

## 11. Settlement Negotiation Response (Rejecting)

### When to Use
- Carrier's settlement offer is below your documented loss amount and you have evidence to support a higher claim.
- You are prepared to counter-offer with a specific amount backed by documentation.
- You have reviewed the carrier's stated basis for the reduced offer and can address their objections.

### Tone Guidance
Firm and evidence-based. You are not offended by a low offer — you are correcting an inaccurate valuation. Walk through their reasoning, point out where it is wrong, and anchor your counter to specific evidence. Keep the door open for resolution but make clear that the documented loss supports your position.

### What NOT to Say
- Do not say "this is insulting" or express emotion about the offer amount.
- Do not threaten litigation in the same sentence as a counter-offer — it contradicts the settlement posture.
- Do not accept their framing if it is incorrect (e.g., if they depreciated new goods or excluded documented items).
- Do not counter without supporting documentation — attach the evidence.

### Subject Line

```
Claim {{our_claim_ref}} — Settlement Offer Declined | Counter-Offer Enclosed
```

### Body

```
{{carrier_claims_contact}},

We have reviewed your settlement offer of ${{offered_amount}} dated
{{offer_date}} for the following claim:

  PRO Number:     {{pro_number}}
  BOL Number:     {{bol_number}}
  Our Reference:  {{our_claim_ref}}
  Your Reference: {{claim_number}}
  Original Claim: ${{claim_amount}}

We are unable to accept this offer. Our original claim of ${{claim_amount}} is
supported by documented evidence, and the offered amount does not adequately
compensate for the loss.

RESPONSE TO YOUR STATED BASIS FOR REDUCTION:

{{carrier_reduction_reason_1}}:
  Our response: {{our_response_1}}
  Supporting documentation: {{supporting_doc_1}}

{{carrier_reduction_reason_2}}:
  Our response: {{our_response_2}}
  Supporting documentation: {{supporting_doc_2}}

{{#if carrier_reduction_reason_3}}
{{carrier_reduction_reason_3}}:
  Our response: {{our_response_3}}
  Supporting documentation: {{supporting_doc_3}}
{{/if}}

COUNTER-OFFER:

{{our_company}} is willing to settle this claim for ${{counter_offer_amount}},
which reflects {{counter_offer_basis}}.

This counter-offer is supported by the following enclosed documentation:
  {{counter_offer_documentation_list}}

We request your response within {{response_days}} business days. We remain open
to resolving this matter directly and would welcome a call to discuss if that
would be productive.

If we are unable to reach a fair resolution, we will need to evaluate our
options under the applicable terms and law, including action deadlines
measured from qualifying written disallowance where 49 U.S.C. § 14706(e) applies.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```
