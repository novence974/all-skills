# Environments And Branches

Bundled reference for the **release-gate** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'Before ''push it'', ''ship it'', a deploy, release or go-live, or calling a stage done: the gate, the owner''s preview, go/no-go, promote, prove it serves, roll back.'

## Where this file is used

- - **Link deployed development or use a temporary development tunnel.** Prefer the deployed development URL when hosting exists and contains the change. Otherwise, or before deployment, use a Cloudflare quick tunnel to `next dev`. Its address is public: use development only, share the link only with 

## Guidance

Apply the release-gate workflow from `SKILL.md` to the **environments and branches** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- Two branches, named once
- The product's records
- Stage and phase close
- Deploying pushes and production promotions
- What counts as evidence
- The independent review — mandatory at every release

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
