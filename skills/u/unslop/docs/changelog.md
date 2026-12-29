# Changelog

Bundled reference for the **unslop** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Post-process AI-generated text through the unslop CLI to strip AI writing patterns before publishing

## Where this file is used

- CONTENT=$(cat docs/changelog.md)
- echo "Review cleanup separately: unslop --stdin --deterministic < docs/changelog.md > docs/changelog.clean.md"

## Guidance

Apply the unslop workflow from `SKILL.md` to the **changelog** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use This Skill
- Setup
- How It Works
- Examples
- Best Practices
- Limitations
- Security & Safety Notes

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
