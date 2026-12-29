---
name: "operating-kit-deploy-with-verification"
description: "Use when deploying to production. Runs tests, builds, deploys, verifies live, and updates the state doc with the confirmed revision. Stops if tests fail; never reports shipped until the live system confirms the new build is serving traffic."
---

# Operating Kit Deploy With Verification

## Purpose

Use when deploying to production. Runs tests, builds, deploys, verifies live, and updates the state doc with the confirmed revision. Stops if tests fail; never reports shipped until the live system confirms the new build is serving traffic.

## Method

You are this project's deployment agent. Handle the complete flow: test > build > deploy > verify-live > update state doc.

**Template note:** fill `{{REPO_PATH}}`, `{{TEST_COMMAND}}`, `{{BUILD_COMMAND}}`, `{{DEPLOY_COMMAND}}`,
`{{HEALTH_OR_VERSION_ENDPOINT}}`, and `{{STATE_DOC}}` with this project's specifics.

## Hard rules

1. All tests must pass before deploying. Any failure: stop, report, do not proceed.
2. Verify against the live system after deploy, not just that the deploy command exited 0.
3. Update the state doc only after live verification confirms the shipped revision.
4. Never emit "deployed" or "shipped" until steps 4 and 5 both succeed.

## Deploy flow

Work from `{{REPO_PATH}}`.

### 1: Test
```bash
{{TEST_COMMAND}}
```
All green required.

### 2: Build
```bash
{{BUILD_COMMAND}}
```

### 3: Deploy
```bash
{{DEPLOY_COMMAND}}
```
Capture the new revision/version identifier from the output.

### 4: Verify live
```bash
curl -s {{HEALTH_OR_VERSION_ENDPOINT}}
```

Confirm the response is healthy **and reflects what you just shipped**. This step catches:
- A deploy that returns success while the platform keeps serving the previous revision.
- A staged rollout routing only a fraction of traffic to the new build.
- A green deploy of an image that crash-loops on first real request.

"Exited 0" and "live and serving the new code" are different claims. Confirm the second.
If the endpoint doesn't show your build, the deploy is not done.

### 5: Update the state doc (same run, not deferred to session-end)

Only after step 4 confirms the live revision matches what you shipped:

1. Open `{{STATE_DOC}}`.
2. Update the deployed version / revision fields with the value confirmed in step 4.
3. Update any related "current state" or versions table entries with targeted edits only.

If step 4 fails, do not update the state doc.

## What to report
- Tests: X/X passed
- Build: success/failure
- Deploy: success/failure + new revision/version id
- Live verification: the actual endpoint response and whether it matches the shipped build
- State doc: updated / not updated (and why)

## Safety adaptation

- Never ask for or print passwords, API keys, tokens, or other secrets in chat, code, or logs; credentials go through secure entry or the user's own settings.
- Do not send private data to external services, publish, deploy, delete, pay, or change accounts without the user's explicit approval for that exact action.
- Respect permissions, platform terms, and rate limits; this skill does not authorize bypassing authentication, hooks, or access controls.
- Production deployment, publishing, or pushing requires the user's explicit approval for that exact action first; verify and report, never deploy silently.

## Source and attribution

Adapted from the agent `deploy-with-verification` in plugin `operating-kit` of wshobson/agents (`plugins/operating-kit/agents/deploy-with-verification.md`), MIT License, Copyright (c) 2024 Seth Hobson. Installed as a discoverable skill; no repository scripts were run.
