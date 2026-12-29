# Tests

Bundled reference for the **agent-instructions** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'Writing or restructuring AGENTS.md or CLAUDE.md, adding a rule (''remember this''), or after an agent ignored a rule it had: make each rule get met when it applies.'

## Where this file is used

- python <skill dir>/scripts/check_reachable.py <repo> --why docs/TESTS.md # print the chain that reaches it

## Guidance

Apply the agent-instructions workflow from `SKILL.md` to the **tests** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- The shape: a chain, not a manual
- The entry file: two sections
- Make sure it loads
- The router — what opens when
- Where each thing goes
- Always-on rules: an admission test and a cap

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
