# Domain And Provider Access

Companion reference for the `supabase-production` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

'A Supabase query, RPC or migration, ''db push'', ''supabase link'', RLS or grants, a Supabase error: server-only keys, deny-all RLS, migrations via the CLI.'

## What the skill says about this file

- 1. **Use a separate development project unless the owner chooses a branch.** For a development branch of production, use the branch's own connection string and app keys. Leave the MCP unconfigured. A project scope can reach the parent, production (`environments`, `references/domain-and-provider-acce

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
