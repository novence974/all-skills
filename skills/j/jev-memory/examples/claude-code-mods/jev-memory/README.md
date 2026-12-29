# Readme

Companion reference for the `jev-memory` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Set up an explicitly requested Claude Code memory mod using Treg and Jev, with informed consent for prompt transmission, recurring charges and local preference storage.

## What the skill says about this file

- name: jev-memory
- `.claude/jev-memory.md` and goes back into the first message of every later session. One check is one
- The mod lives in the treg repo at `examples/claude-code-mods/jev-memory`, inside a one-plugin local
- claude plugin install jev-memory@treg-mods --scope project
- `◆ jev memory` panel sits above the prompt and `/jev-memory` answers "Nothing saved yet".
- Make me a Claude Code mod called jev-memory. It's a classifier that runs after every turn and

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
