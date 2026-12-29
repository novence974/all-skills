# Inventory Sources

Bundled reference for the **bumblebee** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Run Bumblebee supply-chain inventory and exposure scans on macOS/Linux to detect compromised packages, extensions, and MCP host configs.

## Where this file is used

- See `scripts/render_report.py` for the report layout. Bumblebee's own documentation lives at perplexityai/bumblebee — consult `docs/inventory-sources.md`, `docs/transport.md`, and `docs/state-model.md` when a question goes beyond what this skill covers.

## Guidance

Apply the bumblebee workflow from `SKILL.md` to the **inventory sources** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use This Skill
- Step 1 — Clarify the scan request
- Step 2 — Check Go
- Step 3 — Check or install Bumblebee
- Step 4 — Run the scan
- Step 5 — Generate the Markdown report
- Step 6 — Present results
- Safety and privacy notes

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
