# Readme

Companion reference for the `signed-audit-trails-recipe` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Step-by-step cookbook for setting up cryptographically signed audit trails on Claude Code tool calls. Use when explaining, evaluating, or demonstrating the pattern before committing to the protect-mcp runtime hooks. Covers Cedar policy, Ed25519 receipts, offline verification, tamper detection, CI/CD integration, and SLSA composition.

## What the skill says about this file

- name: signed-audit-trails-recipe
- description: Step-by-step cookbook for setting up cryptographically signed audit trails on Claude Code tool calls. Use when explaining, evaluating, or demonstrating the pattern before committing to the protect-mcp runtime hooks. Covers Cedar policy, Ed25519 receipts, offline verification, tamper det
- # Signed Audit Trails for Claude Code Tool Calls
- Cookbook-style walkthrough for cryptographically signed receipts on every
- Claude Code tool call. This is the teaching skill. For the runtime
- implementation, install the [`protect-mcp`](../../../protect-mcp/) plugin.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
