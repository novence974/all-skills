# Rules From Bugs

Bundled reference for the **windows-agent-shell** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

'A coding agent on Windows: Git Bash path rewriting, PowerShell quoting and encoding, CRLF. Use when output comes back garbled, or it works here and breaks there.'

## Where this file is used

- **Write text containing backslashes with the file tool.** Run scripts by path and pass other text by path. Skip heredocs even with a quoted delimiter, because the Windows Bash tool can strip an escape. See `test-harness` § Generated files in `references/rules-from-bugs.md` for the related test rule.

## Guidance

Apply the windows-agent-shell workflow from `SKILL.md` to the **rules from bugs** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Operational boundaries
- When to Use
- First, know which shell runs the command
- Paths
- Arguments and quoting
- Encoding and line endings
- Claude Code auto mode on Windows Git Bash
- Commit messages and other text passed to a CLI

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
