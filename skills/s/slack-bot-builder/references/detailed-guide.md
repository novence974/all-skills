> Catalog review modification (2026-10-23): corrected runnable examples and obsolete platform assumptions; upstream attribution retained.

# Slack Bot Builder - Detailed Guide

Detailed procedure and reference extracted from `SKILL.md` for focused loading; the root skill defines activation, examples, safety constraints, and limitations. Full code lives in the detail files listed at the end.

## Patterns

### Bolt app foundation

Bolt is Slack's recommended framework (Python, JavaScript/Node.js, Java). It handles authentication, event routing, request verification, and HTTP processing, with security checks and payload validation built in. Use it for any new Slack app, migrating from legacy APIs, and production integrations.

Initialize from environment variables only — never hardcode tokens:

```python
app = App(token=os.environ["SLACK_BOT_TOKEN"],
          signing_secret=os.environ["SLACK_SIGNING_SECRET"])
```

Handler shapes (full ticket app in detail file):

- `@app.message("hello")` — respond with `say(f"Hey there <@{message['user']}>!")`.
- `@app.command("/ticket")` — `ack()` immediately, then `client.views_open(trigger_id=body["trigger_id"], view={modal})`.
- `@app.view("ticket_modal")` — `ack()`, read `view["state"]["values"][block_id][action_id]`, act, notify via `client.chat_postMessage(channel=user_id, ...)`.
- `@app.action("approve_button")` — `ack()`, then `client.chat_update(..., blocks=[])` to remove interactive elements and prevent double-clicks.
- `@app.event("app_home_opened")` — `client.views_publish(user_id=event["user"], view={"type": "home", ...})`.
- `@app.event("app_mention")` — reply with `say(...)`.

Transport: Socket Mode (below), or HTTP through a web server, e.g. Flask `SlackRequestHandler(app)` handling `POST /slack/events` (and `/slack/commands`, `/slack/interactions` if configured).

Anti-patterns: not acknowledging within 3 seconds, blocking operations before ack, hardcoded tokens, skipping Socket Mode in development and fighting public-URL setup instead.

### Block Kit UI

Block Kit composes rich interactive messages from blocks (sections, actions, inputs) and elements (buttons, menus, text inputs). Use for rich layouts, interactive components, modal forms, and Home tabs. Prototype at https://app.slack.com/block-kit-builder.

Limits: 50 blocks per message, 50 per modal (24KB total), 100 in Home tabs, 3000 characters per text block, 10 elements per actions block, 100 options per select menu. Exceeding them fails with `invalid_blocks`, a modal that won't open, or truncation — validate before sending and paginate long content (~45 blocks/page, omit Previous on page 0 and Next at the end).

Rules: always pass fallback `text=` with `blocks=` for notifications/accessibility; handle button clicks idempotently (remove or disable the clicked element via `chat_update`); use dynamic `action_id`/`block_id` values when instances must be distinguished. Worked incident-notification, user-selector, and overflow-menu examples are in the detail file.

### OAuth installation

For distributing to multiple workspaces, public apps, and enterprise integrations. Scopes define permissions — request the minimum needed; tokens are workspace-specific; installation data must be stored persistently; scopes are additive but existing tokens keep their old scopes, so new scopes require re-authorization.

Bolt handles the flow: `OAuthSettings(client_id, client_secret, scopes, user_scopes, installation_store, state_store)` from `SLACK_CLIENT_ID`/`SLACK_CLIENT_SECRET`, with routes `/slack/install` and `/slack/oauth_redirect` wired through the request handler, plus `@app.oauth_success` / `@app.oauth_failure` hooks. Production installation/state stores must be database-backed (PostgreSQL, MongoDB, Redis); file stores are for development. Store bot tokens encrypted. Full code in the detail file.

Anti-patterns: unnecessary scopes upfront, plaintext token storage, unvalidated OAuth state (CSRF), assuming tokens gain new scopes after a config change.

### Socket Mode

Events over WebSocket instead of public HTTP: no public URL, works behind corporate firewalls, simpler local development. Use for local development, firewalled/internal tools, prototyping. Requires an app-level token (`xapp-...`, `connections:write` scope, created in App Settings > Basic Information > App-Level Tokens) passed to `SocketModeHandler(app, os.environ["SLACK_APP_TOKEN"])` — never the bot token. Async variant: `AsyncApp` + `AsyncSocketModeHandler.start_async()`.

Socket Mode supports production and multiple active connections; verify current connection/distribution limits, manage disconnections/reconnects, and deduplicate delivery across instances. For multiple instances or high traffic, HTTP webhooks are more reliable (no built-in load balancing in Socket Mode). Sync/async/reconnect code is in the detail file.

### Legacy Workflow Builder steps

Historical `WorkflowStep` API: do not deploy that legacy example as a current custom-step implementation; consult Slack's supported workflow APIs. The old edit/save/execute structure is kept in the legacy detail file below for reading or migrating old code.

## Sharp edges

### Missing 3-second acknowledgment — CRITICAL

Slash commands, button/select clicks, modal submissions, and shortcuts must be acknowledged within 3 seconds, or the user sees "This command timed out" even though the code eventually runs — a classic works-in-dev, fails-in-production bug. Ack first, then do slow work (database, API, LLM) in the background and `respond(...)` with the result; for modals ack with `response_action="clear"` or `"update"`. Bolt lazy listeners (`app.command(...)(ack=..., lazy=[...])`) are an option with a supported deployment/runner; they are not an unbounded job queue. Code in the detail file.

### OAuth state not validated (CSRF) — CRITICAL

Generate a random state, store it, send it to Slack, and on callback verify the returned state matches and consume it once (short expiry, e.g. 300s; Redis-backed in production). Without this, an attacker can trick an admin into completing the flow with the attacker's authorization code. Code in the detail file.

### Exposed bot/user tokens — CRITICAL

Bot tokens (`xoxb-*`), user tokens (`xoxp-*`), and app-level tokens (`xapp-*`) grant full access within their scopes. Never hardcode them, log them, send them to a frontend, or store them unencrypted; read from environment, log `team_id` instead, encrypt at rest. If exposed: rotate in Slack API > Your App > OAuth & Permissions, update all deployments immediately, review audit logs. Code in the detail file.

### Unnecessary OAuth scopes — HIGH

Over-requesting (e.g. `admin` when `chat:write` suffices, `users:read.email` without needing email) scares installers, widens the blast radius of a leaked token, can violate enterprise policy, and can get the app rejected from the App Directory. Request minimum scopes and prompt re-auth only when a feature needs more.

| Use case | Scopes |
|---|---|
| Post messages | `chat:write` (+ `channels:join` if joining) |
| Slash commands | `commands`, `chat:write` |
| Respond to @mentions | `app_mentions:read`, `chat:write` |
| Read channel messages | `channels:history` (public), `groups:history` (private) |
| Read user info | `users:read` |
| Open modals | `commands` or trigger from event |
| Add reactions | `reactions:write` |
| Upload files | `files:write` |

### Block Kit limits exceeded — MEDIUM

See the limits under Block Kit UI above; validate block count, text length, and action count before sending rather than debugging `invalid_blocks` after.

### Socket Mode in production — HIGH

See Socket Mode above: plan reconnects and deduplication, or prefer HTTP for multi-instance/high-traffic production.

### Request signatures not verified — CRITICAL

Slack signs requests with `X-Slack-Signature` using the signing secret; without verification anyone who knows the webhook URL can spoof commands and events. This is separate from OAuth tokens: signing proves the request came from Slack. Bolt verifies automatically when `signing_secret` is provided. Manual verification (non-Bolt): reject timestamps older than 5 minutes, compute `v0=` + HMAC-SHA256 of `v0:{timestamp}:{raw_body}`, compare with `hmac.compare_digest`. Code in the detail file.

## Validation checks

| Check | Severity | Message |
|---|---|---|
| Hardcoded Slack token | ERROR | Hardcoded Slack token detected. Use environment variables. |
| Signing secret in source | ERROR | Hardcoded signing secret. Use `os.environ['SLACK_SIGNING_SECRET']`. |
| Webhook without signature verification | ERROR | Webhook without signature verification. Use Bolt or verify manually. |
| Token in client-side code | ERROR | Slack credentials exposed client-side. Only use server-side. |
| OAuth without state validation | ERROR | OAuth without state validation. Vulnerable to CSRF attacks. |
| Slow operation before ack | WARNING | Slow operation before ack(). Call ack() first, then process. |
| Missing ack() call | WARNING | Handler missing ack() call. Must acknowledge within 3 seconds. |
| Token storage without encryption | WARNING | Token stored without encryption. Encrypt tokens at rest. |
| Requesting admin scopes | WARNING | Requesting admin scope. Use minimal required scopes. |
| Potentially unused scope | INFO | Requesting users:read.email but may not use email. Verify necessity. |

## Collaboration

- AI-powered Slack bot → llm-architect (LLM for conversational bot)
- Voice notifications → twilio-communications (escalate alerts to SMS/voice)
- Workflow automation → workflow-automation (Slack as trigger/action in n8n/Temporal)
- Discord bot too → discord-bot-architect (cross-platform architecture)
- Full auth system → auth-specialist (OAuth, workspace management, enterprise SSO)
- Database for bot data → postgres-wizard (installations, preferences, history)
- High availability → devops (scale webhooks, monitoring, alerting)

## Detail Files

- `~/workspace/custom-skills/slack-bot-builder/references/bolt-and-block-kit-examples.md` — full Bolt ticket app, Block Kit incident notification/selectors, block validation/pagination, Socket Mode sync/async/reconnect, ack-then-background code. Open with `muse.read` when implementing handlers, modals, Home tabs, or rich messages.
- `~/workspace/custom-skills/slack-bot-builder/references/oauth-and-security-examples.md` — OAuth-enabled Bolt app and installation store sketch, state validation, token encryption/rotation, minimum-scope sets, manual signature verification. Open with `muse.read` when implementing multi-workspace install or any security-sensitive path.
- `~/workspace/custom-skills/slack-bot-builder/references/legacy-workflow-step.md` — historical WorkflowStep structure and anti-patterns. Open with `muse.read` only when reading or migrating old Workflow Builder code; do not deploy it as a current implementation.
