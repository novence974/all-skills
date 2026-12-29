---
name: context7-auto-research
description: "Resolve a library in Context7 and retrieve documentation for the version used by the project."
risk: critical
source: community
date_added: "2026-02-27"
license: CC-BY-4.0
license_source: "sickn33/agentic-awesome-skills/blob/87b76a6084fa1f194041f2bf931451a248c8a662/LICENSE-CONTENT"
license_attribution: "Original AAS prose in the revised guide, PR #2843. Earlier material, software and supporting files are outside this declaration."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Context7 Auto Research

## When to Use

Resolve a library in Context7 and retrieve documentation for the version used by the project.

## Workflow

1. Read the project's manifest and lockfile to identify the exact dependency and version. Formulate a narrow question using the affected API name.
2. In the configured Context7 connector, resolve the library name and confirm the candidate matches the package and maintainer. Query the selected library for the API, version and runtime in use.
3. Compare the returned example with the installed types or public API. Cite the source and verify the proposed change using the relevant local check. If version-specific documentation is unavailable, state that gap and consult the official versioned docs.

## Example

For an API missing in an older dependency version, resolve the library and ask for the version from the lockfile. Confirm the result against the installed types.

## Limitations

Provider-specific actions need the corresponding configured tool and authorization. Report any unavailable source or operation.

Upstream project: BenedictKing/context7-auto-research
