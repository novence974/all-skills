# Framework Extensions

Bundled reference for the **applicationinsights-web-ts** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Instrument browser/web apps with the Application Insights JavaScript SDK (@microsoft/applicationinsights-web).

## Where this file is used

- - **React Router:** use `@microsoft/applicationinsights-react-js` `withAITracking` HOC (see references/framework-extensions.md).
- See references/framework-extensions.md for full React, React Native, Angular, Next.js, and Vite recipes.
- - references/framework-extensions.md — React, React Native, Angular, Next.js, Vite recipes.

## Guidance

Apply the applicationinsights-web-ts workflow from `SKILL.md` to the **framework extensions** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- Before Implementation
- Packages
- Installation
- Connection String
- Quick Start (npm)
- Quick Start (SDK Loader Script)
- Core Tracking APIs

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
