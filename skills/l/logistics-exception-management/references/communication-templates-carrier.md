# Carrier Templates — Logistics Exception Management

Templates 1, 2, 6, 7 and 13 from [communication-templates.md](communication-templates.md): carrier notices, escalations and performance warning. Read the drafting boundaries and variable reference in the main document first; these are drafts and sending requires direct user authorization.

---

## 1. Initial Exception Notification to Carrier (Standard)

### When to Use
- Exception identified through tracking, check-call miss, or OS&D report.
- Severity is moderate — the shipment is delayed or has a discrepancy but is not in immediate jeopardy.
- First outreach to carrier operations or dispatch regarding this specific issue.

### Tone Guidance
Keep this factual and collaborative. You are a professional notifying a partner of a discrepancy, not accusing anyone of failure. Assume good intent — the goal is to get information and a corrective plan, not to assign blame at this stage.

### What NOT to Say
- Do not threaten claims or contract consequences in the first contact.
- Do not speculate on what caused the exception.
- Do not use language like "you failed to" or "your driver caused" — you do not yet have confirmed root cause.
- Do not copy the customer on carrier operational communications.

### Subject Line

```
Exception Notice — PRO {{pro_number}} | {{origin_city_state}} to {{dest_city_state}} | BOL {{bol_number}}
```

### Body

```
Team,

We are writing regarding a shipment exception on the following load:

  PRO:            {{pro_number}}
  BOL:            {{bol_number}}
  PO:             {{po_number}}
  Origin:         {{origin_city_state}}
  Destination:    {{dest_city_state}}
  Ship Date:      {{ship_date}}
  Original ETA:   {{original_eta}}
  Commodity:      {{commodity}}
  Weight/Count:   {{weight}} / {{piece_count}}

EXCEPTION DETAILS:
{{exception_description}}

We identified this exception on {{exception_date}} at approximately {{exception_time}}.
The last confirmed status was {{last_known_status}} at {{last_known_location}} on
{{last_scan_date}}.

We need the following from your team:

  1. Current physical location of the freight
  2. Updated ETA to the consignee
  3. Root cause of the delay or discrepancy
  4. Corrective action being taken

Please respond by {{deadline_date}} so we can update our customer accordingly.

If you have questions or need additional shipment details, contact me directly at
{{our_contact_phone}} or {{our_contact_email}}.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}}
```

---

## 2. Initial Exception Notification to Carrier (Urgent)

### When to Use
- Shipment is critical: production-down, store-opening, perishable, or high-value.
- Exception creates immediate financial exposure (e.g., production line stoppage, contract penalty window).
- Customer has already escalated or SLA breach is imminent (within 24 hours).

### Tone Guidance
Direct and time-bound. This is not hostile, but it communicates that the situation requires immediate action, not a callback tomorrow. Every sentence should drive toward a concrete next step. Use specific deadlines, not "as soon as possible."

### What NOT to Say
- Do not soften the urgency — "when you get a chance" undermines the entire message.
- Do not issue ultimatums you cannot enforce at this stage.
- Do not reference other shipments or unrelated performance issues — stay on this load.
- Include supported exposure only when appropriate and authorized for this recipient; distinguish estimates from confirmed losses.

### Subject Line

```
URGENT — Immediate Response Required | PRO {{pro_number}} | {{dest_city_state}} | ETA Miss
```

### Body

```
URGENT — IMMEDIATE RESPONSE REQUIRED

This shipment requires your immediate attention. We need a substantive response
by {{deadline_date}} — not an acknowledgment, but confirmed status and a recovery plan.

SHIPMENT DETAILS:
  PRO:            {{pro_number}}
  BOL:            {{bol_number}}
  PO:             {{po_number}}
  Origin:         {{origin_city_state}}
  Destination:    {{dest_city_state}}
  Ship Date:      {{ship_date}}
  Original ETA:   {{original_eta}}
  Commodity:      {{commodity}}
  Weight/Count:   {{weight}} / {{piece_count}}
  Declared Value: {{cargo_value}}

EXCEPTION:
{{exception_description}}

BUSINESS IMPACT:
{{business_impact_description}}

Estimated financial exposure if not resolved by {{resolution_deadline}}: {{financial_exposure}}.

REQUIRED BY {{deadline_date}}:
  1. Confirmed physical location of the freight — verified, not last-scan
  2. Firm revised delivery date and time
  3. Name and direct phone number of the person managing recovery
  4. Written recovery plan

If I do not have a response by the deadline above, I will escalate to your account
management team and begin contingency planning, which may include diversion or
re-tender.

Contact me directly:
{{our_contact_name}} | {{our_contact_phone}} | {{our_contact_email}}

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
```

---

## 6. Escalation to Carrier Account Manager

### When to Use
- Initial contact to carrier dispatch or operations has gone unanswered for 4+ hours on a standard exception, or 2+ hours on an urgent exception.
- You have documented at least two prior outreach attempts (email, phone, or both) to the frontline contact.
- The account manager is the next level of the carrier's organization who can apply internal pressure.

### Tone Guidance
Professional but firm. You are not angry — you are a business partner whose reasonable requests have been ignored, and you need the account manager to intervene. State the timeline of your attempts factually. Make the ask concrete. The account manager needs to know exactly what you need and by when so they can push their operations team.

### What NOT to Say
- Do not trash the frontline contact by name — say "your operations team" or "your dispatch."
- Do not threaten to pull freight at this stage unless you mean it and have authority.
- Do not pile on unrelated issues — stay on this shipment.

### Subject Line

```
Escalation — No Response on PRO {{pro_number}} | Requires Your Intervention
```

### Body

```
{{carrier_account_manager_name}},

I am escalating to you because I have been unable to get a substantive response
from your operations team on a shipment exception that requires immediate
attention.

SHIPMENT:
  PRO:          {{pro_number}}
  BOL:          {{bol_number}}
  PO:           {{po_number}}
  Route:        {{origin_city_state}} → {{dest_city_state}}
  Ship Date:    {{ship_date}}
  Original ETA: {{original_eta}}

EXCEPTION:
{{exception_description}}

OUTREACH TIMELINE:
  {{attempt_1_date_time}} — {{attempt_1_method}}: {{attempt_1_summary}}
  {{attempt_2_date_time}} — {{attempt_2_method}}: {{attempt_2_summary}}
  {{attempt_3_date_time}} — {{attempt_3_method}}: {{attempt_3_summary}}

It has been {{hours_since_first_contact}} hours since our first outreach with no
confirmed status or recovery plan.

I need the following by {{deadline_date}}:
  1. Confirmed current location of the freight
  2. Firm revised ETA
  3. A direct contact managing the recovery who I can reach by phone

My customer is waiting on this update and I cannot continue to respond with "we
are working on it" without specifics.

Please call me at {{our_contact_phone}} or reply to this email by the deadline
above.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

---

## 7. Escalation to Carrier VP/Director

### When to Use
- Account manager has failed to resolve or respond within a reasonable window (typically 12–24 hours after account manager escalation).
- The exception has significant financial exposure, or a pattern of similar failures exists.
- You are prepared to reference contract terms, volume commitments, or documented performance history.
- This is a formal escalation — send it knowing it may be shared with carrier executive leadership.

### Tone Guidance
Formal and data-driven. This is a business communication between senior professionals. No emotion, no sarcasm, no threats — but clear consequences stated as business realities. Reference specific contract provisions, dollar figures, and incident history. The VP needs to understand that this is not a one-off complaint; it is a business risk they need to manage.

### What NOT to Say
- Do not be sarcastic or condescending — "I'm sure you're very busy" undermines your credibility.
- Do not make threats you cannot follow through on (e.g., "we will never use you again" when they are your only option for a lane).
- Do not reference verbal promises or informal agreements — stick to what is documented.
- Do not CC your customer. This is a carrier management conversation.

### Subject Line

```
Executive Escalation — Unresolved Exception PRO {{pro_number}} | {{our_company}} Account
```

### Body

```
{{carrier_vp_name}},
{{carrier_vp_title}}
{{carrier_name}}

I am writing to escalate a shipment exception that has not been resolved despite
repeated engagement with your operations and account management teams.

SHIPMENT DETAILS:
  PRO:            {{pro_number}}
  BOL:            {{bol_number}}
  Route:          {{origin_city_state}} → {{dest_city_state}}
  Ship Date:      {{ship_date}}
  Commodity:      {{commodity}}
  Shipment Value: {{cargo_value}}

EXCEPTION SUMMARY:
{{exception_description}}

ESCALATION HISTORY:
  {{escalation_timeline_summary}}

  Total time without resolution: {{total_hours_unresolved}} hours.

FINANCIAL EXPOSURE:
  Direct cargo exposure:    {{cargo_value}}
  Customer penalty risk:    {{customer_penalty_amount}}
  Expedite/recovery costs:  {{recovery_cost_estimate}}
  Total potential exposure:  {{total_financial_exposure}}

CONTRACT REFERENCE:
Per Section {{contract_section}} of our transportation agreement dated
{{contract_date}}, {{relevant_contract_provision}}.

{{#if pattern_exists}}
PERFORMANCE PATTERN:
This is not an isolated incident. Over the past {{pattern_period}}, we have
logged {{incident_count}} exceptions on your loads, resulting in
{{total_pattern_cost}} in direct costs. Specific incidents:
  {{pattern_incident_list}}
{{/if}}

I need the following from your team by {{deadline_date}}:
  1. Full resolution of this specific shipment
  2. Written root cause analysis
  3. Corrective action plan to prevent recurrence

I value the partnership between {{our_company}} and {{carrier_name}}, and I want
to resolve this collaboratively. However, continued non-responsiveness will
require us to reassess our routing and volume commitments on the
{{origin_city_state}}–{{dest_city_state}} lane.

I am available to discuss at {{our_contact_phone}}.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}
```

---

## 13. Carrier Performance Warning

### When to Use
- Carrier has a documented pattern of exceptions exceeding acceptable thresholds (e.g., on-time below 90%, claims ratio above 2%, multiple OS&D incidents in a quarter).
- You have data from your TMS or scorecard to support the warning.
- This is a formal notice — not a casual heads-up on a call. It creates a paper trail that supports future routing decisions or contract renegotiation.
- Send after the pattern is established (typically 3+ incidents or a quarter of below-threshold performance), not after a single bad load.

### Tone Guidance
Data-first and dispassionate. Let the numbers make the case. You are not angry — you are a supply chain professional managing vendor performance. State the expectation, show where they fall short, and define the consequences clearly. Leave room for corrective action — you want them to improve, not just feel punished.

### What NOT to Say
- Do not make it personal — "your drivers don't care" is not professional.
- Do not issue an ultimatum you are not prepared to enforce.
- Do not send this during an active exception — wait until the current issue is resolved, then address the pattern.
- Do not combine this with a new load tender or positive feedback — it dilutes the message.

### Subject Line

```
Carrier Performance Notice — {{carrier_name}} (MC-{{carrier_mc}}) | {{performance_period}}
```

### Body

```
{{carrier_contact_name}},
{{carrier_contact_title}}
{{carrier_name}}

This letter serves as a formal performance notice regarding {{carrier_name}}'s
service on {{our_company}} freight during the period {{performance_period}}.

PERFORMANCE SUMMARY:

  Metric                  Target     Actual     Variance
  ─────────────────────   ────────   ────────   ────────
  On-Time Delivery        {{ot_target}}   {{ot_actual}}   {{ot_variance}}
  Claims Ratio            {{claims_target}}   {{claims_actual}}   {{claims_variance}}
  Tender Acceptance       {{ta_target}}   {{ta_actual}}   {{ta_variance}}
  Check-Call Compliance   {{cc_target}}   {{cc_actual}}   {{cc_variance}}
  OS&D Incidents          {{osd_target}}   {{osd_actual}}   {{osd_variance}}

SPECIFIC INCIDENTS:

  {{incident_date_1}} | PRO {{incident_pro_1}} | {{incident_type_1}} | ${{incident_cost_1}}
  {{incident_date_2}} | PRO {{incident_pro_2}} | {{incident_type_2}} | ${{incident_cost_2}}
  {{incident_date_3}} | PRO {{incident_pro_3}} | {{incident_type_3}} | ${{incident_cost_3}}
  {{#if more_incidents}}
  ({{additional_incident_count}} additional incidents detailed in attachment)
  {{/if}}

  Total Exception Cost ({{performance_period}}): ${{total_period_exception_cost}}

VOLUME CONTEXT:

During this period, {{carrier_name}} handled {{total_loads}} loads for
{{our_company}} representing ${{total_freight_spend}} in freight spend. You are
currently ranked {{carrier_rank}} of {{total_carriers}} carriers in our network
for the lanes you serve.

EXPECTATIONS:

To maintain current volume and lane assignments, we require:
  1. {{expectation_1}}
  2. {{expectation_2}}
  3. {{expectation_3}}

We require a written corrective action plan within {{corrective_plan_days}}
business days of this notice.

CONSEQUENCES:

If performance does not improve to target levels within {{improvement_period}}:
  - {{consequence_1}}
  - {{consequence_2}}
  - {{consequence_3}}

We are committed to working with carrier partners who meet our service
standards. I welcome a call to discuss this notice and develop a corrective plan
together.

Regards,
{{our_contact_name}}
{{our_contact_title}}
{{our_company}}
{{our_contact_phone}} | {{our_contact_email}}

CC: {{internal_cc_list}}
```
