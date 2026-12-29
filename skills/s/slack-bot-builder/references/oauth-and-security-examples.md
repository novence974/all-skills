# OAuth and Security Examples

Open when implementing multi-workspace installation, state validation, token storage/rotation, or manual signature verification. Sketches marked as such use undefined placeholders (`db`, `encrypt`, `decrypt`, `Installation`) and must be completed for the app's stack; production stores should be database-backed (PostgreSQL, MongoDB, Redis), not files.

## OAuth-enabled Bolt app

```python
from slack_bolt import App
from slack_bolt.oauth.oauth_settings import OAuthSettings
from slack_sdk.oauth.state_store import FileOAuthStateStore
import os

app = App(
    signing_secret=os.environ["SLACK_SIGNING_SECRET"],
    oauth_settings=OAuthSettings(
        client_id=os.environ["SLACK_CLIENT_ID"],
        client_secret=os.environ["SLACK_CLIENT_SECRET"],
        scopes=["channels:history", "channels:read", "chat:write",
                "commands", "users:read"],
        user_scopes=[],
        installation_store=DatabaseInstallationStore(),  # sketch below
        state_store=FileOAuthStateStore(expiration_seconds=600),
    ),
)
# Bolt handles /slack/install and /slack/oauth_redirect;
# wire them through SlackRequestHandler in Flask like /slack/events.

@app.oauth_success
def handle_oauth_success(args):
    installation = args["installation"]
    app.client.chat_postMessage(
        token=installation.bot_token, channel=installation.user_id,
        text="Thanks for installing! Type /help to get started.")
    return "Installation successful! You can close this window."

@app.oauth_failure
def handle_oauth_failure(args):
    return f"Installation failed: {args.get('error', 'Unknown error')}"
```

Installation store sketch — save `team_id`, `enterprise_id`, encrypted `bot_token`, `bot_user_id`, `bot_scopes`, `user_id`, `installed_at` on install; `find_installation(enterprise_id, team_id, user_id=None, is_enterprise_install=False)` returns the decrypted installation or `None`.

Additional scopes: existing tokens keep old scopes; the user must re-authorize. Build `https://slack.com/oauth/v2/authorize?client_id=...&scope=<comma-joined>&team=<team_id>`.

## OAuth state validation (CSRF)

```python
import os
from flask import Flask, request, session, redirect
from slack_sdk.oauth import AuthorizeUrlGenerator
from slack_sdk.oauth.state_store import FileOAuthStateStore

flask_app = Flask(__name__)
flask_app.secret_key = os.environ["SESSION_SECRET"]
state_store = FileOAuthStateStore(expiration_seconds=300,
                                  base_dir="./oauth_states")  # Redis in production

@flask_app.route("/slack/install")
def install():
    state = state_store.issue()
    session["oauth_state"] = state
    return redirect(AuthorizeUrlGenerator(
        client_id=os.environ["SLACK_CLIENT_ID"],
        scopes=["channels:history", "chat:write"], user_scopes=[],
    ).generate(state))

@flask_app.route("/slack/oauth/callback")
def oauth_callback():
    received = request.args.get("state")
    if not received or received != session.get("oauth_state"):
        return "Invalid state parameter - possible CSRF attack", 403
    if not state_store.consume(received):  # one-time use
        return "State already used or expired", 403
    code = request.args.get("code")
    # ... exchange code for token
```

## Token handling

Never: hardcode `WebClient(token="xoxb-...")`, log a token, or return one to a frontend. Always: `os.environ["SLACK_BOT_TOKEN"]`, log `team_id` instead, send the frontend only what it needs (e.g. channel list).

Encrypt at rest (Fernet sketch):

```python
from cryptography.fernet import Fernet

class TokenStore:
    def __init__(self, encryption_key: str):
        self.cipher = Fernet(encryption_key)
    def save_token(self, team_id: str, token: str):
        db.execute("INSERT INTO installations (team_id, encrypted_token) VALUES (?, ?)",
                   (team_id, self.cipher.encrypt(token.encode())))
    def get_token(self, team_id: str) -> str:
        row = db.execute("SELECT encrypted_token FROM installations WHERE team_id = ?",
                         (team_id,)).fetchone()
        return self.cipher.decrypt(row[0]).decode()
```

Rotate an exposed token: Slack API > Your App > OAuth & Permissions > Rotate, update all deployments immediately, review Slack audit logs for unauthorized access.

## Minimum scopes by use case

```python
MINIMAL_SCOPES = ["chat:write", "channels:join"]        # notification bot
SLASH_COMMAND_SCOPES = ["commands", "chat:write"]
MENTION_BOT_SCOPES = ["app_mentions:read", "chat:write"]
# Start minimal (["chat:write", "commands"]); prompt re-auth only when a
# feature needs more, e.g. check client.auth_test() before reactions.
```

## Manual request-signature verification (non-Bolt only)

Bolt verifies automatically when `signing_secret` is provided. Otherwise:

```python
import hashlib, hmac, os, time
from flask import Flask, request, abort

flask_app = Flask(__name__)
SIGNING_SECRET = os.environ["SLACK_SIGNING_SECRET"]

def verify_slack_signature(req):
    timestamp = req.headers.get("X-Slack-Request-Timestamp", "")
    signature = req.headers.get("X-Slack-Signature", "")
    if not timestamp.isdigit() or abs(time.time() - int(timestamp)) > 60 * 5:
        return False  # replay protection
    base = f"v0:{timestamp}:{req.get_data(as_text=True)}"
    expected = "v0=" + hmac.new(SIGNING_SECRET.encode(), base.encode(),
                                hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)

@flask_app.route("/slack/events", methods=["POST"])
def slack_events():
    if not verify_slack_signature(request):
        abort(403)
    # safe to process
```
