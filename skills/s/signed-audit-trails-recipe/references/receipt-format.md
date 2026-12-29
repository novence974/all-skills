# Receipt Format

Bundled reference for the **signed-audit-trails-recipe** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Step-by-step cookbook for setting up cryptographically signed audit trails on Claude Code tool calls. Use when explaining, evaluating, or demonstrating the pattern before committing to the protect-mcp runtime hooks. Covers Cedar policy, Ed25519 receipts, offline verification, tamper detection, CI/CD

## Where this file is used

- tool and carries a signed public key; verify against an independently trusted key. See [`references/receipt-format.md`](references/receipt-format.md)

## Guidance

Apply the signed-audit-trails-recipe workflow from `SKILL.md` to the **receipt format** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Purpose
- Method
- What this gives you
- When to use the pattern
- Step 1: Install the hook configuration
- Step 2: Write a Cedar policy
- Step 3: Use Claude Code normally
- Step 4: Inspect a receipt

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
