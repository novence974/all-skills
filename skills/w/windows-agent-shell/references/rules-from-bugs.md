# Rules From Bugs

Companion reference for the `windows-agent-shell` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

'A coding agent on Windows: Git Bash path rewriting, PowerShell quoting and encoding, CRLF. Use when output comes back garbled, or it works here and breaks there.'

## What the skill says about this file

- **Write text containing backslashes with the file tool.** Run scripts by path and pass other text by path. Skip heredocs even with a quoted delimiter, because the Windows Bash tool can strip an escape. See `test-harness` § Generated files in `references/rules-from-bugs.md` for the related test rule.

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
