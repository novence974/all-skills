---
name: "django_security"
description: "Start from the user goal and the current state of the work. Apply this method for security audit protocols for django: csrf protection, sql injection prevention, cors, and auth hardening."
---

# Django Security Hardening

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for security audit protocols for django: csrf protection, sql injection prevention, cors, and auth hardening.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Prevents OWASP Top 10 vulnerabilities across Django endpoints and admin panels.

- Aim for this outcome. Enforces secure session cookies, Content Security Policies, and rate limits.

- Use this approach when the task involves the following. Hardening Django web apps and enterprise portals before public launch.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Apply secure defaults for authentication, sessions, CSRF, headers, uploads and database access. Keep secrets outside code and verify authorization on every sensitive view.

## Example requests

- Audit settings.py and recommend necessary production security configurations and headers.

## Source and attribution

- Adapted for Muse from the catalog entry for `django-security` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: affaan-m/ECC/tree/main/skills/django-security . Upstream license noted by the catalog: MIT. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
