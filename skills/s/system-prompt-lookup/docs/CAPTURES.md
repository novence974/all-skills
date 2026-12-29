# Captures

Bundled reference for the **system-prompt-lookup** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Checks what a shipped AI product's system prompt and tool schema actually say, by reading a dated archive of captured prompts instead of recalling them. Use before asserting or accepting any claim about an agent's instructions.

## Where this file is used

- `docs/CAPTURES.md` lists every artifact that was pulled off the wire, with the date, the character
- curl -s "$BASE/docs/CAPTURES.md" | grep -i "claude code"
- **Solution:** Check `docs/CAPTURES.md` and label which one you used.

## Guidance

Apply the system-prompt-lookup workflow from `SKILL.md` to the **captures** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use This Skill
- How It Works
- Examples
- Best Practices
- Limitations
- Security & Safety Notes
- Common Pitfalls

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
