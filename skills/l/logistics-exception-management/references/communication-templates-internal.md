# Internal Templates — Logistics Exception Management

Templates 8 and 12 from [communication-templates.md](communication-templates.md): internal escalation and post-resolution summary. Read the drafting boundaries and variable reference in the main document first; these are drafts and distribution requires direct user authorization.

---

## 8. Internal Escalation to VP Supply Chain

### When to Use
- Financial exposure exceeds your authority threshold (typically $25,000+ or customer-specific triggers).
- Customer relationship is at risk and executive-to-executive communication may be required.
- A decision is needed that is above your pay grade: re-tender, expedite at premium cost, authorize production-down recovery, or waive contractual terms.
- You need VP awareness even if you do not need VP action — significant exceptions should not be surprises.

### Tone Guidance
Brief and structured. Your VP does not need the narrative — they need the numbers, the exposure, what you have already done, and what you need from them. Lead with the decision or awareness item. Use bullet points. This is an internal operational brief, not a customer communication.

### What NOT to Say
- Do not editorialize — "the carrier is terrible" adds nothing. State the facts.
- Do not bury the financial number. It should be in the first three lines.
- Do not present problems without proposed solutions.
- For safety, fraud or expiring rights, escalate immediately even if routine steps are incomplete.

### Subject Line

```
[ACTION REQUIRED] Exception — {{customer_name}} PO {{po_number}} | ${{financial_exposure}} Exposure
```

### Body

```
{{vp_name}},

Flagging an active exception that requires {{your_awareness / your_decision}}.

BOTTOM LINE:
  Customer:          {{customer_name}}
  Shipment:          PO {{po_number}} / PRO {{pro_number}}
  Exception Type:    {{exception_type}}
  Financial Exposure: ${{financial_exposure}}
  Customer Risk:     {{customer_risk_level}} — {{customer_risk_description}}

SITUATION:
  {{two_to_three_sentence_summary}}

WHAT I HAVE DONE:
  - {{action_taken_1}}
  - {{action_taken_2}}
  - {{action_taken_3}}

WHAT I NEED FROM YOU:
  {{decision_or_action_needed}}

  Options:
    A. {{option_a}} — Cost: ${{option_a_cost}} | Timeline: {{option_a_timeline}}
    B. {{option_b}} — Cost: ${{option_b_cost}} | Timeline: {{option_b_timeline}}

  My recommendation: Option {{recommended_option}} because {{rationale}}.

I need a decision by {{decision_deadline}} to execute the recovery plan.

—{{our_contact_name}}
```

---

## 12. Post-Resolution Summary

### When to Use
- Exception has been fully resolved — freight delivered, claim settled, or loss remediated.
- Distribute to internal stakeholders: operations, account management, finance, and carrier procurement.
- This becomes the permanent record of the exception and feeds carrier scorecard reviews.

### Tone Guidance
Neutral and analytical. This is a post-mortem, not a complaint. State what happened, what it cost, what was done, and what should change. Be specific about lessons learned — vague statements like "we need to communicate better" are worthless. Recommend concrete process changes.

### What NOT to Say
- Do not assign personal blame to individuals — focus on process and system failures.
- Do not omit the financial impact even if the claim was settled favorably — the true cost includes staff time, expedite charges, and customer goodwill.
- Do not skip the "prevention" section. If you cannot recommend a prevention step, say so and explain why.

### Subject Line

```
[CLOSED] Exception Summary — {{customer_name}} / PRO {{pro_number}} | {{exception_type}}
```

### Body

```
EXCEPTION POST-RESOLUTION SUMMARY
====================================

Exception Reference:  {{our_claim_ref}}
Status:               CLOSED — {{closure_date}}
Prepared by:          {{our_contact_name}}
Distribution:         {{distribution_list}}

1. SHIPMENT DETAILS
   Customer:       {{customer_name}}
   PO:             {{po_number}}
   PRO:            {{pro_number}}
   BOL:            {{bol_number}}
   Carrier:        {{carrier_name}} (MC-{{carrier_mc}} / SCAC: {{carrier_scac}})
   Route:          {{origin_city_state}} → {{dest_city_state}}
   Ship Date:      {{ship_date}}
   Commodity:      {{commodity}}
   Weight/Pieces:  {{weight}} / {{piece_count}}

2. EXCEPTION SUMMARY
   Type:            {{exception_type}}
   Discovered:      {{exception_date}}
   Root Cause:      {{confirmed_root_cause}}
   Description:     {{exception_narrative}}

3. TIMELINE
   {{exception_timeline}}

4. FINANCIAL IMPACT
   Cargo Loss/Damage:              ${{cargo_loss_amount}}
   Freight Charges (original):     ${{freight_charge}}
   Expedite / Recovery Costs:      ${{recovery_costs}}
   Customer Penalties / Credits:   ${{customer_penalties}}
   Internal Labor (est.):          ${{internal_labor_cost}}
   ─────────────────────────────────
   Total Cost of Exception:        ${{total_exception_cost}}

   Claim Filed:                    ${{claim_amount}}
   Settlement Received:            ${{settlement_amount}}
   Net Unrecovered Loss:           ${{net_loss}}

5. CUSTOMER IMPACT
   {{customer_impact_summary}}
   Customer Satisfaction Status:   {{csat_status}}
   Relationship Risk:              {{relationship_risk_level}}

6. CARRIER SCORECARD IMPACT
   Carrier:                {{carrier_name}}
   Incidents (trailing 12 months): {{trailing_12_incident_count}}
   On-Time Rate Impact:            {{ot_rate_impact}}
   Claims Ratio Impact:            {{claims_ratio_impact}}
   Recommended Action:             {{carrier_recommended_action}}

7. LESSONS LEARNED
   {{lesson_1}}
   {{lesson_2}}
   {{lesson_3}}

8. PROCESS IMPROVEMENTS
   {{improvement_1}} — Owner: {{owner_1}} — Due: {{due_date_1}}
   {{improvement_2}} — Owner: {{owner_2}} — Due: {{due_date_2}}
   {{improvement_3}} — Owner: {{owner_3}} — Due: {{due_date_3}}

====================================
Filed in: {{document_management_location}}
```
