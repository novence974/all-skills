# Auth V1

Companion reference for the `grounded-vault` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Use when maintaining a durable Markdown knowledge store that agents compile from sources, when every number or quote in a wiki page must trace back to an immutable source, or when compiled pages need cheap drift detection against the code they describe. Teaches the raw/wiki/archive layout, per-claim provenance links, and git fingerprints for zero-token staleness checks.

## What the skill says about this file

- > Raw: [raw/notes/auth-v1.md](../raw/notes/auth-v1.md), [raw/adr/0007-jwt.md](../raw/adr/0007-jwt.md)

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
