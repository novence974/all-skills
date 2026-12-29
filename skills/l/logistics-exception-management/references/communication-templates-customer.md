# Customer Templates — Logistics Exception Management

Templates 3, 4, 5 and 14 from [communication-templates.md](communication-templates.md): proactive customer updates and apology. Read the drafting boundaries and variable reference in the main document first; these are drafts and sending requires direct user authorization. Do not state a claim was filed, a loss confirmed, or a replacement approved unless verified.

---

## 3. Customer Proactive Update — Delay

### When to Use
- Transit delay confirmed or highly probable (revised ETA is beyond the committed window).
- Send this before the customer discovers the delay on their own. Proactive communication preserves trust; reactive communication erodes it.
- You have a revised ETA — even if approximate. If you have no ETA at all, say so and commit to a follow-up time.

### Tone Guidance
Honest and solution-forward. Acknowledge the delay plainly — do not bury it in qualifiers. Lead with the revised timeline, then explain briefly. The customer wants to know "when will I get my freight" before they want to know "what happened." Do not name the carrier or assign blame to any specific party.

### What NOT to Say
- Do not blame the carrier by name — say "our carrier partner," not "XYZ Trucking messed up."
- Do not say "unforeseen circumstances" — be specific about the cause category (weather, equipment, routing).
- Do not promise a revised ETA you cannot support. If uncertain, give a range.
- Do not use "we apologize for any inconvenience" — it reads as form language. Be specific about the impact you understand.

### Subject Line

```
Shipment Update — PO {{po_number}} | Revised ETA {{revised_eta}}
```

### Body

```
{{customer_contact}},

I want to update you on PO {{po_number}} (our reference {{shipment_id}}) shipping
from {{origin_city_state}} to {{dest_city_state}}.

This shipment is experiencing a transit delay. The original estimated delivery was
{{original_eta}}. Based on current status, the revised delivery estimate is
{{revised_eta}}.

CAUSE: {{delay_cause_customer_facing}}

HERE IS WHAT WE ARE DOING:
  - {{action_item_1}}
  - {{action_item_2}}
  - {{action_item_3}}

I will send you another update by {{next_update_time}} with confirmed delivery
details. If the timeline shifts further in either direction, you will hear from me
immediately.

If this delay impacts your operations and you need us to evaluate expedited
alternatives, please let me know and I will have options to you within
{{expedite_response_window}}.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

### Variant — Delay with No ETA Yet

When you cannot provide a revised ETA, replace the ETA section:

```
This shipment is experiencing a transit delay. The original estimated delivery was
{{original_eta}}. We do not yet have a confirmed revised delivery time, but I am
working to get one and will update you by {{next_update_time}} today.
```

---

## 4. Customer Proactive Update — Damage

### When to Use
- Carrier or consignee has reported visible damage at delivery or in transit.
- Damage is confirmed or strongly suspected (e.g., photos from driver, consignee notation on POD).
- Send before the customer calls you. If they are the consignee, send before they have to chase you for next steps.

### Tone Guidance
Lead with the resolution, not the problem. The customer's first question is "what are you going to do about it" — answer that before describing the damage. Be specific about the remediation path (replacement, credit, re-ship) and timeline. Express genuine concern for the business impact without being dramatic.

### What NOT to Say
- Do not lead with the damage description. The opening paragraph should be about the resolution path.
- Do not say "these things happen in transit" — it minimizes the customer's loss.
- Do not speculate on cause (packaging, handling, weather) until investigation is complete.
- Do not ask the customer to file a claim — that is your job.

### Subject Line

```
PO {{po_number}} — Delivery Update and Resolution Plan
```

### Body

```
{{customer_contact}},

I am reaching out regarding PO {{po_number}} (our reference {{shipment_id}})
delivered to {{dest_city_state}} on {{delivery_date}}.

We have identified damage to a portion of this shipment and I want to walk you
through the resolution we are putting in place.

RESOLUTION:
  {{resolution_description}}

  Timeline: {{resolution_timeline}}

DAMAGE DETAILS:
  Items Affected:   {{damaged_items_description}}
  Extent:           {{damage_extent}}
  Pieces Affected:  {{damaged_piece_count}} of {{piece_count}} total

We propose to coordinate the carrier claim and investigation, subject to
confirmed claimant authority. Please preserve goods, packaging and relevant
records and tell us about any notice or insurance deadlines affecting you.

What we do need from you:
  - Confirmation of the affected quantities once your receiving team completes
    inspection
  - Direction on whether you want us to {{resolution_option_a}} or
    {{resolution_option_b}}

I understand this impacts your {{customer_impact_area}} and I take that seriously.
I will stay on this personally until it is fully resolved.

Next update from me: {{next_update_time}}.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

---

## 5. Customer Proactive Update — Loss

### When to Use
- Shipment is confirmed lost — not just delayed or unlocated. A shipment is "lost" when the carrier has confirmed they cannot locate the freight after a thorough trace. A missing scan or unanswered trace alone does not confirm loss.
- This is the most sensitive exception communication. The customer is learning that their goods are gone. Do not send this template for a shipment that is merely late or temporarily unlocated.

### Tone Guidance
Empathetic, direct, and action-oriented. Do not hedge or use passive constructions — "your shipment has been lost" is clearer than "there appears to be a situation involving the non-delivery of your order." Immediately establish the action plan. The customer needs to know three things: (1) what happened, (2) what you are doing right now, and (3) when they will have resolution. Convey that you understand the severity.

### What NOT to Say
- Do not say "misplaced" or "misrouted" if the shipment is confirmed lost — it sounds like you are minimizing.
- Do not say "we are still looking into it" without a concrete next step and deadline.
- Do not blame the carrier by name.
- Do not lead with the claims process — lead with the replacement or remediation plan. The customer needs their goods, not a claims education.
- Do not use "unfortunately" more than once.

### Subject Line

```
PO {{po_number}} — Shipment Status and Immediate Action Plan
```

### Body

```
{{customer_contact}},

I need to share a difficult update on PO {{po_number}} (our reference
{{shipment_id}}), originally shipping {{origin_city_state}} to
{{dest_city_state}} on {{ship_date}}.

After an extensive trace with our carrier partner, we have confirmed that this
shipment — {{piece_count}} of {{commodity}}, valued at {{cargo_value}} — has
been lost in transit. I know this creates a real problem for your team and I want
to lay out exactly what we are doing about it.

IMMEDIATE ACTION PLAN:

  1. REPLACEMENT / RE-SHIP:
     {{replacement_plan}}
     Expected availability: {{replacement_date}}

  2. FINANCIAL REMEDIATION:
     {{financial_remediation_plan}}
     Timeline: {{financial_remediation_timeline}}

  3. CARRIER CLAIM:
     We have filed a formal cargo claim against the carrier. This is our
     responsibility to manage — you do not need to take any action on the
     claim.
     Claim reference: {{our_claim_ref}}

  4. PREVENTION:
     {{prevention_steps}}

I will call you at {{follow_up_call_time}} to discuss this directly and answer
any questions. If you need to reach me before then, my cell is
{{our_contact_phone}}.

I take full ownership of making this right.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

---

## 14. Customer Apology with Resolution

### When to Use
- A significant exception has been fully resolved and the customer has received their freight, replacement, or credit.
- The exception was severe enough to warrant a formal acknowledgment beyond the operational updates already sent.
- You want to reinforce the relationship and demonstrate that systemic improvements are being made — not just a one-time fix.

### Tone Guidance
Genuine and specific. A good apology names the specific impact, describes what was done, and commits to specific prevention steps. It does not grovel or over-apologize — the customer is a business partner, not a victim. It should feel like it was written by a senior professional who understands their business, not a customer service script. End on a forward-looking note.

### What NOT to Say
- Do not use "we apologize for any inconvenience" — name the actual impact. "I know the two-day delay forced your team to reschedule the retail reset" is ten times more effective.
- Do not blame the carrier or any third party. You own the customer relationship.
- Do not make promises you cannot keep. "This will never happen again" is not credible. "Here are the three specific steps we are implementing" is.
- Do not make this a sales pitch or segue into new services. Stay focused on the resolution.
- Do not send this the same day as the resolution — wait 1–2 business days so the customer has confirmed the resolution is satisfactory.

### Subject Line

```
PO {{po_number}} — Resolution Confirmed and Path Forward
```

### Body

```
{{customer_contact}},

Now that PO {{po_number}} has been fully resolved, I want to close the loop
personally.

WHAT HAPPENED:
On {{exception_date}}, {{exception_summary_one_sentence}}. This resulted in
{{specific_customer_impact}}.

WHAT WE DID:
  - {{resolution_action_1}}
  - {{resolution_action_2}}
  - {{resolution_action_3}}
  - Final resolution: {{final_resolution_summary}}

WHAT WE ARE CHANGING:
I do not want to repeat what you experienced. Here are the specific steps we
are putting in place:

  1. {{prevention_step_1}}
  2. {{prevention_step_2}}
  3. {{prevention_step_3}}

{{#if financial_goodwill}}
GOODWILL:
{{financial_goodwill_description}}
{{/if}}

I value your business and I value the trust your team places in us. I take it
personally when we fall short of the standard you expect.

If you have any remaining concerns about this shipment or anything else, I am
always available at {{our_contact_phone}}.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```
