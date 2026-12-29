# Domain And Provider Access

Bundled reference for the **app-lifecycle** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'Planning a SaaS stage, ''what''s next'', ''where are we'', calling a stage done: the detailed path from an idea to production, each stage with its done-when.'

## Where this file is used

- 9 | Go live | production resources and the production branch, with the custom domain on the production site; the first release, reviewed over the whole product | the production URL serves the reviewed commit, every runtime beside the app runs production's build on production's keys, `/health` answer

## Guidance

Apply the app-lifecycle workflow from `SKILL.md` to the **domain and provider access** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- What binds, in order
- Find the stage you are in
- Order the work by what the owner will see
- Group stages into phases the owner can try
- What holds at every stage
- Declare the shape before anything is built

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
