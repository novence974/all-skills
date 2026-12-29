# Screenshot Angles

Bundled reference for the **blender-qa-review** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Production QA gate for Blender assets using viewport screenshots, validation checklists, naming audits, and ship/no-ship verdicts via MCP.

## Where this file is used

- Screenshot Angles | `references/screenshot-angles.md` | When needed

## Guidance

Apply the blender-qa-review workflow from `SKILL.md` to the **screenshot angles** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to Use
- Workflow
- Required Screenshots
- Checklists (load as needed)
- Defect Severity
- Verdict Template
- QA Verdict: [Asset]

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
