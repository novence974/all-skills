# Express Checkout

Bundled reference for the **paypal-integration** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Master PayPal payment integration including Express Checkout, IPN handling, recurring billing, and refund workflows.

## Where this file is used

- The following are external prerequisites, not bundled files: `<support-root>/references/express-checkout.md`, `<support-root>/references/ipn-handling.md`, `<support-root>/references/refund-workflows.md`, `<support-root>/references/billing-agreements.md`, `<support-root>/assets/paypal-client.py`, `<s
- - **references/express-checkout.md**: Express Checkout implementation guide

## Guidance

Apply the paypal-integration workflow from `SKILL.md` to the **express checkout** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- Do not use this skill when
- Instructions
- Use this skill when
- Core Concepts
- Quick Start
- Express Checkout Implementation
- IPN (Instant Payment Notification) Handling

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
