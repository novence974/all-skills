---
name: implement
description: Implement a piece of work based on a PRD or set of issues.
risk: critical
source: mattpocock/skills/tree/main/skills/engineering/implement
source_repo: mattpocock/skills
source_type: community
date_added: 2026-07-01
license: MIT
license_source: mattpocock/skills/blob/main/LICENSE
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.



## When to Use

Use this skill when you need to implement a piece of work based on a PRD or set of issues.

Implement the work described by the user in the PRD or issues.

Use the project's actual test workflow at pre-agreed seams; `/tdd` is an upstream command, not a promised available host tool. Preserve the attached plan and existing todos.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Review the net diff and actual verification evidence. Use `/review` only when available; otherwise perform the review directly.

Commit only the authorized scope on a topic branch following repository policy; inspect staged files and preserve unrelated work. Do not commit to a protected default branch or publish merely because implementation was requested.

## Example

**User request:**

> Implement a piece of work based on a PRD or set of issues.

## Limitations

- Use this skill only when the task clearly matches its upstream source and local project context.
- Verify commands, generated code, dependencies, credentials, and external service behavior before applying changes.
- Do not treat examples as a substitute for environment-specific tests, security review, or user approval for destructive or costly actions.
