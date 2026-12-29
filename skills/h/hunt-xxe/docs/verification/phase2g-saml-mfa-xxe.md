# Phase2G Saml Mfa Xxe

Bundled reference for the **hunt-xxe** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Hunting skill for xxe vulnerabilities.

## Where this file is used

- Python `lxml` (verified 6.x; likely ≥ 5.x) | Drops SYSTEM file content even with `resolve_entities=True`; may still issue network fetches when `no_network=False` | NO for file read (verified locally on 6.1.0 — see `docs/verification/phase2g-saml-mfa-xxe.md`)

## Guidance

Apply the hunt-xxe workflow from `SKILL.md` to the **phase2g saml mfa xxe** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Crown Jewel Targets
- Attack Surface Signals
- Step-by-Step Hunting Methodology
- Payload & Detection Patterns
- Common Root Causes
- Bypass Techniques
- Parser-ecosystem vulnerability matrix
- Gate 0 Validation

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
