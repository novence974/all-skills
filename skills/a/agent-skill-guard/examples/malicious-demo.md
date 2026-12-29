# Malicious Demo

Bundled reference for the **agent-skill-guard** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Deterministic pre-install security audit for SKILL.md, CLAUDE.md, .cursorrules, and mcp.json: catches hidden Unicode smuggling, exfiltration, and wallet poisoning.

## Where this file is used

- Illustrative output from auditing a synthetic malicious sample (`examples/malicious-demo.md`):
- User request: Audit examples/malicious-demo.md before installing it.
- Inputs: Local file path examples/malicious-demo.md

## Guidance

Apply the agent-skill-guard workflow from `SKILL.md` to the **malicious demo** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use
- Prerequisites
- How It Works
- Examples
- Limitations
- Safety and side effects
- Sources and related skills

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
