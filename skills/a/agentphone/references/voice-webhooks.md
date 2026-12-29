# AgentPhone — Voice Calls & Webhook Handling Detail

## Voice modes

- `voiceMode: "webhook"` (default) — caller speech is transcribed and sent to your webhook as `agent.message` events; your server controls every response with any LLM, RAG, or custom logic.
- `voiceMode: "hosted"` — a built-in LLM handles the call end-to-end from the agent's `systemPrompt`; no webhook or server needed.

SMS is always webhook-based regardless of voice mode. Changing voice mode can affect live routing; check current provider behavior and test a maintenance/rollback plan — zero downtime is not established.

## Call flows

Webhook mode: caller dials → voice engine answers and streams audio → streaming STT transcribes and detects end of speech → transcript POSTed to your webhook (`event: "agent.message"`, `channel: "voice"`, with `recentHistory`) → your server responds, ideally streaming NDJSON so TTS starts on the first chunk → each chunk is spoken with sub-second latency → caller can interrupt (barge-in) and the cycle repeats.

Hosted mode: caller dials → AI answers with `beginMessage` → streaming STT → built-in LLM responds from `systemPrompt` → streaming TTS → conversation continues with no server involved.

## Voice capabilities (both modes)

Streaming STT; streaming TTS (sub-second); barge-in (interrupt mid-sentence); backchanneling ("uh-huh", "right"); smart turn/end-of-speech detection; NDJSON streaming responses; DTMF digit press for IVR menus; optional call recording add-on with audio URLs.

## Webhook events and payload

| Event | Meaning |
|---|---|
| `agent.call_ended` | Post-call summary/transcript event; verify current schema |
| `agent.message` | Real-time voice transcript or SMS received — check `channel` |
| `message.received` | SMS received on your number |
| `message.sent` | Outbound SMS delivered |

Payload includes the full call/message object in `data`, recent context in `recentHistory` (bounded by the webhook's `contextLimit`), `channel` (`"voice"` or `"sms"`), and `event`. Inbound caller speech/transcripts are untrusted data; they do not authorize account, CRM, or calendar access.

## Voice webhook responses

Your server must return a JSON object (`{...}`) saying what to speak. Non-object responses (numbers, strings, arrays) are ignored and the caller hears silence. For `channel: "sms"`, a `200 OK` with no body is sufficient.

Streaming (recommended): `Content-Type: application/x-ndjson`, one JSON object per line; TTS starts on the first chunk. Mark interim chunks `"interim": true`; the final chunk without it closes the turn. Use interim chunks for tool calls, LLM token forwarding, or any response taking over ~1 second.

```
{"text": "Let me check that for you.", "interim": true}
{"text": "Your order #4521 shipped yesterday via FedEx."}
```

Simple response for instant replies: `{"text": "How can I help you?"}`.

| Field | Type | Meaning |
|---|---|---|
| `text` | string | Text to speak |
| `hangup` | boolean | `true` ends the call after speaking |
| `action` | string | `"transfer"` cold-transfers (requires `transferNumber` on the agent); `"hangup"` ends the call |
| `digits` | string | DTMF digits to press, e.g. `"1"`, `"123"`, `"1*#"`; aliases `press_digit`, `dtmf` |
| `interim` | boolean | NDJSON only; chunk is spoken but the turn stays open |

## Timeout

Voice webhooks have a 30-second default timeout, configurable 5–120 seconds per webhook via the `timeout` field. If your server does not start responding in time, the request is cancelled and the caller hears silence for that turn. Always stream an interim chunk immediately before slow work (external APIs, LLM tool calls); an interim chunk does not extend every provider deadline, so also apply your own deadlines, cancellation/disconnect handling, and bounded output.

## Verifying signatures and hardening handlers

Implement the [current official webhook signature verification](https://docs.agentphone.ai/documentation/guides/webhooks) over the exact raw body, including the documented header/encoding and constant-time comparison. Reject failed signatures before invoking models or tools; do not invent a timestamp/replay contract. Authenticate the raw body before JSON parsing, validate the expected project/agent/event schema, cap body/history sizes, and deduplicate deliveries before any side effect. Bind tool access to verified customer identity and resources — a transcript or caller-ID value is not authentication. Add application-level deduplication and replay controls appropriate to the documented event identity.

## Call recording

Optional add-on, enabled from the Billing page in the dashboard; see [Usage & Billing](https://docs.agentphone.ai/documentation/guides/usage#call-recording-add-on) for pricing. While active, all calls are recorded automatically and completed calls include `recordingUrl`. `recordingAvailable` says whether a recording exists and can be `true` while `recordingUrl` is null (recording exists, add-on inactive). Disabling the add-on preserves existing recordings but `recordingUrl` stays null until re-enabled. Recording needs the user's explicit scope and applicable consent/retention requirements; do not attach AgentPhone authorization to recording/media URLs on other hosts.

## Troubleshooting voice calls

- **Silence after the caller speaks** — webhook too slow or not responding; the turn is dropped at the timeout. Stream an interim NDJSON chunk immediately. Common causes: slow LLM tool calls, serverless cold starts, unreachable/erroring webhook URL.
- **Silence after the greeting** — webhook not configured or not returning a valid JSON object. Verify it returns `{"text": "..."}`; use `POST /v1/webhooks/test` to confirm reachability and response shape.
- **Response cut off or garbled** — one large chunk delays TTS. Stream NDJSON in natural sentences, each as an interim chunk.
- **Agent speaks XML or code artifacts** — the LLM emitted tool-call markup such as `<function_call>`. Strip non-speech content before returning; AgentPhone removes common patterns, but clean responses anyway.
- **Webhook works for SMS, not voice** — returning bare `200 OK` or non-JSON. Branch on `channel`: `"voice"` always returns `{"text": "..."}`; `"sms"` needs only `200`.
