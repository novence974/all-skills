# Bolt and Block Kit Examples

Open when implementing a handler, modal, Home tab, incident-style message, selector, or Socket Mode entry point. `create_ticket`, `acknowledge_incident`, and similar calls are placeholders for the app's own system.

## Bolt ticket app (Python)

```python
from slack_bolt import App
from slack_bolt.adapter.socket_mode import SocketModeHandler
import os

app = App(
    token=os.environ["SLACK_BOT_TOKEN"],
    signing_secret=os.environ["SLACK_SIGNING_SECRET"],
)

@app.message("hello")
def handle_hello(message, say):
    say(f"Hey there <@{message['user']}>!")

@app.command("/ticket")
def handle_ticket_command(ack, body, client):
    ack()  # within 3 seconds
    client.views_open(
        trigger_id=body["trigger_id"],
        view={
            "type": "modal",
            "callback_id": "ticket_modal",
            "title": {"type": "plain_text", "text": "Create Ticket"},
            "submit": {"type": "plain_text", "text": "Submit"},
            "blocks": [
                {"type": "input", "block_id": "title_block",
                 "element": {"type": "plain_text_input", "action_id": "title_input"},
                 "label": {"type": "plain_text", "text": "Title"}},
                {"type": "input", "block_id": "desc_block",
                 "element": {"type": "plain_text_input", "multiline": True,
                             "action_id": "desc_input"},
                 "label": {"type": "plain_text", "text": "Description"}},
                {"type": "input", "block_id": "priority_block",
                 "element": {"type": "static_select", "action_id": "priority_select",
                             "options": [
                                 {"text": {"type": "plain_text", "text": "Low"}, "value": "low"},
                                 {"text": {"type": "plain_text", "text": "Medium"}, "value": "medium"},
                                 {"text": {"type": "plain_text", "text": "High"}, "value": "high"}]},
                 "label": {"type": "plain_text", "text": "Priority"}},
            ],
        },
    )

@app.view("ticket_modal")
def handle_ticket_submission(ack, body, client, view):
    ack()
    values = view["state"]["values"]
    title = values["title_block"]["title_input"]["value"]
    desc = values["desc_block"]["desc_input"]["value"]
    priority = values["priority_block"]["priority_select"]["selected_option"]["value"]
    user_id = body["user"]["id"]
    ticket_id = create_ticket(title, desc, priority, user_id)
    client.chat_postMessage(channel=user_id,
                            text=f"Ticket #{ticket_id} created: {title}")

@app.action("approve_button")
def handle_approval(ack, body, client):
    ack()
    user = body["user"]["id"]
    # Remove interactive blocks to prevent double-clicks.
    client.chat_update(channel=body["channel"]["id"], ts=body["message"]["ts"],
                       text=f"Approved by <@{user}>", blocks=[])

@app.event("app_home_opened")
def update_home_tab(client, event):
    client.views_publish(
        user_id=event["user"],
        view={"type": "home", "blocks": [
            {"type": "section",
             "text": {"type": "mrkdwn", "text": "*Welcome to the Ticket Bot!*"}},
            {"type": "actions", "elements": [
                {"type": "button",
                 "text": {"type": "plain_text", "text": "Create Ticket"},
                 "action_id": "create_ticket_button"}]},
        ]},
    )

if __name__ == "__main__":
    SocketModeHandler(app, os.environ["SLACK_APP_TOKEN"]).start()
```

Production HTTP instead of Socket Mode:

```python
from flask import Flask, request
from slack_bolt.adapter.flask import SlackRequestHandler

flask_app = Flask(__name__)
handler = SlackRequestHandler(app)

@flask_app.route("/slack/events", methods=["POST"])
def slack_events():
    return handler.handle(request)
# Same handler for /slack/commands and /slack/interactions if configured.
```

## Block Kit incident notification

Header with severity emoji (`critical` red, `high` orange, `medium` yellow, `low` white circle), a fields section (incident, severity, service, `<!date^...>` reported time), description truncated to 2000 chars, divider, actions (Acknowledge primary; Resolve danger with confirm dialog; View Details with URL), and a context footer with incident ID and runbook link. Always pass fallback `text=` alongside `blocks=`.

```python
def build_notification_blocks(incident: dict) -> list:
    severity_emoji = {"critical": ":red_circle:", "high": ":large_orange_circle:",
                      "medium": ":large_yellow_circle:", "low": ":white_circle:"}
    return [
        {"type": "header", "text": {"type": "plain_text",
            "text": f"{severity_emoji.get(incident['severity'], '')} Incident Alert"}},
        {"type": "section", "fields": [
            {"type": "mrkdwn", "text": f"*Incident:*\n{incident['title']}"},
            {"type": "mrkdwn", "text": f"*Severity:*\n{incident['severity'].upper()}"},
            {"type": "mrkdwn", "text": f"*Service:*\n{incident['service']}"},
            {"type": "mrkdwn", "text": f"*Reported:*\n<!date^{incident['timestamp']}^{{date_short}} {{time}}|{incident['timestamp']}>" }]},
        {"type": "section", "text": {"type": "mrkdwn",
            "text": f"*Description:*\n{incident['description'][:2000]}"}},
        {"type": "divider"},
        {"type": "actions", "block_id": f"incident_actions_{incident['id']}", "elements": [
            {"type": "button", "text": {"type": "plain_text", "text": "Acknowledge"},
             "style": "primary", "action_id": "acknowledge_incident", "value": incident["id"]},
            {"type": "button", "text": {"type": "plain_text", "text": "Resolve"},
             "style": "danger", "action_id": "resolve_incident", "value": incident["id"],
             "confirm": {"title": {"type": "plain_text", "text": "Resolve Incident?"},
                         "text": {"type": "mrkdwn", "text": "Are you sure this incident is resolved?"},
                         "confirm": {"type": "plain_text", "text": "Yes, Resolve"},
                         "deny": {"type": "plain_text", "text": "Cancel"}}},
            {"type": "button", "text": {"type": "plain_text", "text": "View Details"},
             "action_id": "view_incident", "value": incident["id"],
             "url": f"https://incidents.example.com/{incident['id']}"}]},
        {"type": "context", "elements": [{"type": "mrkdwn",
            "text": f"Incident ID: {incident['id']} | <https://runbook.example.com/{incident['service']}|View Runbook>"}]},
    ]

def send_incident_notification(channel: str, incident: dict):
    app.client.chat_postMessage(
        channel=channel,
        text=f"Incident: {incident['title']}",  # fallback for notifications
        blocks=build_notification_blocks(incident),
    )

@app.action("acknowledge_incident")
def handle_acknowledge(ack, body, client):
    ack()
    incident_id = body["actions"][0]["value"]
    user = body["user"]["id"]
    acknowledge_incident(incident_id, user)
    blocks = body["message"]["blocks"]
    blocks[-1]["elements"].append(
        {"type": "mrkdwn", "text": f":white_check_mark: Acknowledged by <@{user}>"})
    action_block = next(b for b in blocks
                        if b.get("block_id", "").startswith("incident_actions"))
    action_block["elements"] = [e for e in action_block["elements"]
                                if e["action_id"] != "acknowledge_incident"]
    client.chat_update(channel=body["channel"]["id"],
                       ts=body["message"]["ts"], blocks=blocks)
```

Selectors: a `section` with `accessory` `{"type": "users_select", "action_id": "assign_user", "placeholder": ...}` for assignment; an `overflow` accessory with Edit/Delete/Share options (`edit_{id}` etc.) for task menus.

## Block Kit validation and pagination

```python
BLOCK_KIT_LIMITS = {
    "blocks_per_message": 50, "blocks_per_modal": 50, "blocks_per_home": 100,
    "text_block_chars": 3000, "elements_per_actions": 10,
    "options_per_select": 100, "modal_total_bytes": 24 * 1024,
}

def validate_blocks(blocks: list) -> tuple[bool, str]:
    if len(blocks) > BLOCK_KIT_LIMITS["blocks_per_message"]:
        return False, f"Too many blocks: {len(blocks)} > 50"
    for block in blocks:
        if block.get("type") == "section":
            text = block.get("text", {}).get("text", "")
            if len(text) > BLOCK_KIT_LIMITS["text_block_chars"]:
                return False, f"Text too long: {len(text)} > 3000"
        if block.get("type") == "actions" and \
                len(block.get("elements", [])) > BLOCK_KIT_LIMITS["elements_per_actions"]:
            return False, "Too many actions"
    return True, "OK"
```

Paginate long content at ~45 blocks per page with Previous/Next action buttons (`page_{n}` action IDs); omit Previous on page 0 and Next at the end.

## Socket Mode (sync, async, reconnect)

App-level token (`xapp-...`, `connections:write` scope) is created in App Settings > Basic Information > App-Level Tokens. Never substitute the bot token.

```python
from slack_bolt import App
from slack_bolt.adapter.socket_mode import SocketModeHandler
import os

app = App(token=os.environ["SLACK_BOT_TOKEN"])

@app.event("app_mention")
def handle_mention(event, say):
    say(f"You mentioned me, <@{event['user']}>!")

if __name__ == "__main__":
    SocketModeHandler(app, os.environ["SLACK_APP_TOKEN"]).start()
```

Async: `AsyncApp` + `AsyncSocketModeHandler`, `await handler.start_async()` under `asyncio.run(main())`; handlers are `async def` and `await say(...)`.

If Socket Mode must run in production, wrap start in a reconnect loop with backoff (e.g. catch exception, log, `time.sleep(5)`, retry) and deduplicate deliveries across instances. Environment-select the transport, e.g. Socket Mode only when `ENVIRONMENT == "development"`, HTTP routes otherwise — that selection is an example, not a platform restriction.

## Slow work after ack

```python
import threading

@app.command("/slow-task")
def handle_slow_task(ack, command, respond):
    ack("Processing your request...")
    def do_work():
        respond(f"Done! Result: {call_slow_api(command['text'])}")
    threading.Thread(target=do_work).start()

@app.view("modal_submission")
def handle_modal(ack, body, view):
    ack(response_action="clear")  # or "update" with a new view
    # slow processing after ack
```

Bolt lazy listeners: `app.command("/slow-task")(ack=acknowledge, lazy=[process_slow_task])` where `acknowledge` only acks and the lazy function does the work — use a supported lazy-listener deployment/runner; it is not an unbounded job queue.
