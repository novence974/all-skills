# Ai Sdk

Bundled reference for the **neon-ai-gateway** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

One API and one credential for frontier and open-source LLMs, built into your Neon branch and powered by Databricks.

## Where this file is used

- For a full AI SDK agent deployed as a Neon Function (streaming, tool calling, image generation, persistence), see the `neon-functions` skill's `references/ai-sdk.md`.

## Guidance

Apply the neon-ai-gateway workflow from `SKILL.md` to the **ai sdk** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- What It Does
- Setup
- Neon Infrastructure as Code (`neon.ts`)
- Environment variables
- Build agents with the Vercel AI SDK (recommended)
- Build agents with Mastra (recommended)
- Use with plain SDKs (lower-level)

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
