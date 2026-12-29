---
name: using-neon
description: Route legacy using-neon requests to neon-postgres for Neon database setup, connection troubleshooting, branching, and tooling.
risk: critical
source: "neondatabase/agent-skills/tree/main/skills/neon-postgres"
date_added: "2026-02-27"
license: Apache-2.0
license_source: "neondatabase/agent-skills/blob/758ac1a6399086ed7594d9ba74ad1101d155421f/LICENSE"
license_attribution: "Adapted for AAS from neondatabase/agent-skills (skills/neon-postgres/SKILL.md)."
---

> **Safety adaptation (local install):** Use credentials only through approved secure connection flows; never ask for, print, or exfiltrate secrets, cookies, private keys, or `.env` contents. Do not bypass permissions, approvals, authentication, or safeguards. Destructive or external actions require the user's explicit authorization for that exact action. Where this skill conflicts with these rules, these rules prevail.


# Alias: using-neon

## When to Use

Use when a user or an existing bundle invokes `using-neon` for a Neon Serverless Postgres task.

## Workflow

1. Locate and load the available `neon-postgres` skill. Follow its workflow for the requested topic.
2. Identify the application runtime, driver, and existing Neon project or branch before suggesting changes. Use the official documentation links in `neon-postgres` to verify current options.
3. For connection troubleshooting, distinguish an incorrect connection configuration from a network or authentication failure. Redact connection strings and credentials from the answer.
4. Ask before creating or modifying remote database resources. If `neon-postgres` is unavailable, state that dependency and use the [official documentation index](https://neon.com/llms.txt) for read-only guidance.

## Example

For “using-neon: should my serverless application use a pooled connection?”, route to the connection guidance in `neon-postgres` and explain the choice for the application's runtime and driver.

## Limitations

This compatibility entry requires the canonical skill for its full workflow. Access to a Neon account or credentials is only needed for authorized account-specific actions.
