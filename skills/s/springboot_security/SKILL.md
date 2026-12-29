---
name: "springboot_security"
description: "Start from the user goal and the current state of the work. Apply this method for enterprise authentication and authorization with spring security, jwt, oauth2, and rbac filters."
---

# Spring Boot Security Architecture

## Apply the method

- Start from the user goal and the current state of the work. Apply this method for enterprise authentication and authorization with spring security, jwt, oauth2, and rbac filters.

- Inspect the relevant files, data or live state before changing anything. Separate verified facts from assumptions and keep the scope to what the user authorized.

- Work in small verifiable steps. After each meaningful step, run the closest real check available and fix failures before building further on them.

- Prefer the simplest approach that fully meets the goal. Preserve existing behavior, user data and unrelated work unless the user explicitly approves changing them.

## Focus the work

- Aim for this outcome. Implements robust token-based auth pipelines with stateless security contexts.

- Aim for this outcome. Enforces fine-grained method-level permissions with `@PreAuthorize` annotations.

- Use this approach when the task involves the following. Securing enterprise Java microservices and RESTful Spring backends.

## Verify and report

- Verify the finished result through the same surface the user will use where practical. Report what passed, what remains untested and any blocker in plain language.

- Do not claim completion from a plan, a build log or a partial check alone. Name the evidence that proves the result.

## Safety adaptation

- Apply least privilege authentication and authorization, secure session or token handling, input validation and safe error responses. Keep secrets outside code and test denied access as well as allowed access.

## Example requests

- Write a Spring Boot 3 SecurityFilterChain to protect API endpoints with stateless JWT authentication.

## Source and attribution

- Adapted for Muse from the catalog entry for `springboot-security` in SayedGameaSayed/top-100-agent-skills, which is MIT licensed. Catalog source: SayedGameaSayed/top-100-agent-skills

- Upstream skill reference: affaan-m/ECC/tree/main/skills/springboot-security . Upstream license noted by the catalog: MIT. This local skill is an original safe adaptation of the catalog summary, not a copy of the upstream skill file.

## Available connectors

- Use only connectors already available in Muse for the task. This skill does not authorize connecting an account, sharing credentials or sending data to a new service.
