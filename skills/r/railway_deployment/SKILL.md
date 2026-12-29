---
name: "railway_deployment"
description: "Deploy and operate an app on Railway with explicit services, variables and rollback."
---

# Railway Deployment

## Purpose

Deploy and operate an app on Railway with explicit services, variables and rollback.

## Method

1. Map the app to services (web, worker, database) and private networking between them.
2. Set variables through Railway's UI/CLI by the owner; never paste secrets in chat or commit them.
3. Deploy to a preview/staging environment first; check logs and health before production.
4. Attach domain, verify TLS, and document the rollback path before announcing.

## Safety adaptation

- Deployments and any paid usage need explicit approval; free-tier limits stated plainly; secrets never in chat or repo.
- Never request secrets, passwords or tokens in chat; use secure entry or the owner's own settings.
- No sending, publishing, deleting, paying or account changes without explicit approval.
- State limits and unverified parts plainly; never invent metrics or results.

## Source and attribution

Adapted in original wording from hoodini/ai-agents-skills — skills/railway (no root licence found; original adapted wording). No code from the source
repository was run or copied.
