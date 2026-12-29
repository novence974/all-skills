# Captures

Companion reference for the `system-prompt-lookup` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Checks what a shipped AI product's system prompt and tool schema actually say, by reading a dated archive of captured prompts instead of recalling them. Use before asserting or accepting any claim about an agent's instructions.

## What the skill says about this file

- `docs/CAPTURES.md` lists every artifact that was pulled off the wire, with the date, the character
- curl -s "$BASE/docs/CAPTURES.md" | grep -i "claude code"
- **Solution:** Check `docs/CAPTURES.md` and label which one you used.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
