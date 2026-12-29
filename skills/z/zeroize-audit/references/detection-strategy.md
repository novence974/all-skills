# Detection Strategy

Companion reference for the `zeroize-audit` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Detects missing zeroization of sensitive data in source code and identifies zeroization removed by compiler optimizations, with assembly-level analysis, and control-flow verification. Use for auditing C/C++/Rust code handling secrets, keys, passwords, or other sensitive data.

## What the skill says about this file

- This catalog copy contains the inline guidance below, but does not include the referenced supporting paths, including `tools/`, `schemas/`, `configs/`, `prompts/`, `workflows/` and `references/detection-strategy.md`. They are external prerequisites, not bundled files:
- Analysis runs in two phases. For complete step-by-step guidance, see `{baseDir}/references/detection-strategy.md`.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
