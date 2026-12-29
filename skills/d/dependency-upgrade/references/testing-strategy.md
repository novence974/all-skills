# Testing Strategy

Bundled reference for the **dependency-upgrade** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Master major dependency version upgrades, compatibility analysis, staged upgrade strategies, and comprehensive testing approaches.

## Where this file is used

- - `<support-root>/references/testing-strategy.md`
- - **references/testing-strategy.md**: Comprehensive testing approaches

## Guidance

Apply the dependency-upgrade workflow from `SKILL.md` to the **testing strategy** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Supporting material availability
- Do not use this skill when
- Instructions
- Use this skill when
- Semantic Versioning Review
- Dependency Analysis
- Compatibility Matrix
- Staged Upgrade Strategy

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
