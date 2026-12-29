# Domain And Provider Access

Bundled reference for the **supabase-production** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'A Supabase query, RPC or migration, ''db push'', ''supabase link'', RLS or grants, a Supabase error: server-only keys, deny-all RLS, migrations via the CLI.'

## Where this file is used

- 1. **Use a separate development project unless the owner chooses a branch.** For a development branch of production, use the branch's own connection string and app keys. Leave the MCP unconfigured. A project scope can reach the parent, production (`environments`, `references/domain-and-provider-acce

## Guidance

Apply the supabase-production workflow from `SKILL.md` to the **domain and provider access** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- Supabase's own skills: get them, prefer them for the API
- The choices
- Scheduled SQL with `pg_cron`
- Applying a migration
- Before a promotion
- Setting it up the first time

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
