# Malicious Demo

Companion reference for the `agent-skill-guard` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Deterministic pre-install security audit for SKILL.md, CLAUDE.md, .cursorrules, and mcp.json: catches hidden Unicode smuggling, exfiltration, and wallet poisoning.

## What the skill says about this file

- Illustrative output from auditing a synthetic malicious sample (`examples/malicious-demo.md`):
- User request: Audit examples/malicious-demo.md before installing it.
- Inputs: Local file path examples/malicious-demo.md

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
