# Domain And Provider Access

Companion reference for the `app-lifecycle` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

'Planning a SaaS stage, ''what''s next'', ''where are we'', calling a stage done: the detailed path from an idea to production, each stage with its done-when.'

## What the skill says about this file

- 9 | Go live | production resources and the production branch, with the custom domain on the production site; the first release, reviewed over the whole product | the production URL serves the reviewed commit, every runtime beside the app runs production's build on production's keys, `/health` answer

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
