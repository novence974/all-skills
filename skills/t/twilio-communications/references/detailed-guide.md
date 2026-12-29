# Twilio Communications - Detailed Guide

Detailed procedure and reference for the `twilio-communications` skill; the
root `SKILL.md` defines activation, examples, safety constraints and
limitations. Full code lives in the detail files listed at the end.

## Pattern limitations

Examples contain unimplemented persistence, opt-out and business handlers.
Never deploy them as complete safety controls. Use an encoding-aware
[SMS segment calculation](https://www.twilio.com/docs/glossary/what-sms-character-limit),
[official webhook validation](https://www.twilio.com/docs/usage/security) and
the [Messages API contract](https://www.twilio.com/docs/messaging/api/message-resource).
Validate signatures before every webhook side effect, deduplicate/redeliver
safely and tolerate out-of-order status callbacks. Never automatically retry
an uncertain accepted send or fall back to another channel without the
recipient/purpose authorization. A successful create means accepted/queued,
not delivered.

Credentials (`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, sender numbers) come
from the environment or a secrets manager — never hardcoded, never in
client-side code, Docker images or logs. Prefer a scoped, revocable API Key
(`TWILIO_API_KEY_SID`/`TWILIO_API_KEY_SECRET` + account SID) over the Auth
Token, which has full account access.

## SMS

For notifications, transactional messages (order confirmations, shipping),
alerts and reminders.

- Phone numbers in E.164 format (`+1234567890`; validate with
  `^\+[1-9]\d{1,14}$`) before sending.
- Throughput depends on sender type, campaign, destination and account
  configuration; there is no universal 80 MPS limit.
- Segment count depends on encoding and concatenation overhead — use the
  official segment calculator before estimating cost, not `len(body)/160`.
- Carrier filtering can block messages, especially to US numbers (see
  Sharp edges).
- Send with `client.messages.create(to, from_, body, status_callback)`;
  track delivery through the status callback, and handle
  `TwilioRestException` by specific error code (table below), including
  opted-out 21610.

Anti-patterns: sending without E.164 validation, hardcoding credentials,
ignoring delivery status callbacks, not handling 21610.

## Twilio Verify (2FA/OTP)

For signup phone verification, 2FA, password-reset verification and
high-value transaction confirmation. Create a Verify Service in the Twilio
Console first (`TWILIO_VERIFY_SID`). Twilio manages code generation and
expiration — never store OTP codes yourself.

- Channels: `sms`, `call`, `email`, `whatsapp`, with a `locale`.
  `verify.v2.services(sid).verifications.create(to, channel, locale)` starts
  a verification (`pending`); `verification_checks.create(to, code)` returns
  `approved` or `pending`. Distinguish invalid/expired input from
  API/service failures.
- Fraud controls and supported channels are configurable; inspect the
  current service settings and
  [Verify limits](https://www.twilio.com/docs/verify/api/rate-limits-and-timeouts).
  Application rate limits and identity/session binding remain necessary;
  SMS OTP is vulnerable to phishing, SIM swaps and account-recovery abuse.
  No universal attack-blocking percentage is asserted here.
- A resend may reuse the same token during its validity window — do not
  assume every resend creates a new code. Offer an authorized fallback
  channel (the example retries by voice after 30 seconds, up to 3 attempts).
  Verify error codes are in the table below.

Anti-patterns: storing OTPs, no rate limiting on your verify endpoint,
assuming resend means a new code, no fallback channel.

## Voice and TwiML IVR

For phone menus, automated support, appointment reminders with confirmation
and voicemail. TwiML is XML telling Twilio what to do on a call: `<Say>`
(text-to-speech), `<Play>` (audio), `<Gather>` (keypad/speech input),
`<Dial>` (connect another number), `<Record>`, `<Redirect>`. Twilio POSTs
to your webhook, you return TwiML (`text/xml`), Twilio executes it. It is
stateless — carry state in URL params or sessions.

- `<Gather num_digits action method timeout>` collects a menu choice;
  handle timeout/no-input (the example redirects back to the menu) and
  invalid digits. Example menu: 1 dials sales, 2 dials support, 3 records
  voicemail (`max_length=120`, `transcribe=True`, transcription callback).
- Recording and transcription callbacks carry private URLs/text: never log
  them; store only in approved restricted storage.
- Outbound: `client.calls.create(to, from_, url, status_callback)` where
  `url` serves TwiML. Phone numbers come from config/environment, not
  hardcoded TwiML.
- Flask examples are partial: configure size limits, verified external URL,
  deduplication and private storage; `app.run(host="127.0.0.1", debug=False)`
  is development only, production ingress is configured separately.

Anti-patterns: not validating `X-Twilio-Signature`, returning non-XML,
ignoring timeout/no-input, hardcoding phone numbers.

## WhatsApp Business API

For customer support with rich media, order notifications with buttons,
marketing messages (templates) and interactive flows. Same Messages API as
SMS, addresses prefixed `whatsapp:+E164` on both sides
(`TWILIO_WHATSAPP_NUMBER`, prefix stripped if already present).

- Opt-in required; users must message first. Freeform replies only inside
  the 24-hour session window after their last message — track the window
  per user and refresh it on each incoming message.
- Outside the window, send a pre-approved template: create it in Twilio
  Console > Content Template Builder, then send `content_sid` with
  `content_variables` as JSON. Handle template rejection errors.
- Throughput varies with sender/account/channel setup and payload/template
  limits vary by content type; verify the current Messages/Content API
  contract. The example caps session message bodies at 1024 characters.
- Incoming webhook fields: `From`, `Body`, `MediaUrl0` for the first
  attachment. Validate the signature before any side effect.
- WhatsApp error codes (63016, 63018, 63025, 63038) are in the table below.
- A typing indicator is an unimplemented stub (requires Senders API
  setup); check current Twilio docs before promising it.

Anti-patterns: non-template messages outside the window, not tracking
session windows, exceeding the session body limit, ignoring template errors.

## Webhooks

Twilio POSTs webhooks for message status, incoming SMS/WhatsApp, call
events and recording/transcription readiness. Always validate
`X-Twilio-Signature` with `RequestValidator` before any side effect, using
the exact externally configured URL including query string and the form
params with MultiDict values preserved; return 403 on failure. Trust proxy
headers only from known ingress hops — never build the signed URL from
arbitrary `X-Forwarded-*`. JSON webhooks have a distinct raw-body/hash
contract; use the matching current SDK guidance. A valid signature proves
provider origin, not customer authorization. Respond fast; do slow work
asynchronously. The canonical decorator is in `code-patterns.md`.

- SMS status (`MessageSid`, `MessageStatus`, `ErrorCode`, `ErrorMessage`):
  queued → sending → sent → delivered, or undelivered/failed. Tolerate
  duplicates and out-of-order callbacks.
- Incoming SMS (`From`, `To`, `Body`, `NumMedia`, `MediaUrl{i}`): handle
  opt-out keywords STOP/UNSUBSCRIBE/CANCEL/END/QUIT and opt-in
  START/SUBSCRIBE/YES/UNSTOP before other processing, and check opt-out
  status before sending.
- Voice status (`CallSid`, `CallStatus`, `CallDuration`, `Direction`):
  initiated, ringing, in-progress, completed, busy, no-answer, canceled,
  failed.

Anti-patterns: no signature validation, webhook URLs exposed without
authentication, no STOP handling, blocking the webhook response.

## Rate limits and retries

For high-volume messaging, bulk campaigns and automated calling. Inspect
the actual sender/channel/account throughput and API concurrency limits —
message segments per second and REST request concurrency are different
quantities. Rate-limit error codes are in the table below.

Retry only rate-limit errors, with exponential backoff and jitter (example:
5 retries, 1s base doubling, 60s cap). Bulk sending needs pacing plus a
concurrency semaphore; local pacing alone does not enforce segment, account
or distributed limits. The example sender paces at a configured `mps`
(validated positive), caps concurrency at `min(mps, 10)`, runs the sync
client in an executor, and gathers results with `return_exceptions=True`.

Anti-patterns: retrying immediately without backoff, no jitter (thundering
herd), retrying non-rate-limit errors, exceeding the sender's MPS limit.

## Error codes

| Code | Meaning |
|---|---|
| 21211 / 21614 | Invalid `To` phone number / format |
| 21610 | Recipient opted out; they must reply START |
| 30003 | Unreachable handset (off, airplane mode, no signal) — usually temporary |
| 30005 | Unknown destination (invalid number or landline) |
| 30006 | Landline or unreachable carrier — permanent |
| 20429 / 30429 | Voice / Messaging API rate limit |
| 60200 / 60203 / 60205 / 60223 | Verify: invalid format / max send attempts / service not found / carrier rejected |
| 63016 / 63018 / 63025 / 63038 | WhatsApp: outside 24h window / template not approved / too many templates / rate limit |

## Sharp edges

Full diagnosis and fix code in `sharp-edges.md`.

- **Opted out (21610, HIGH).** The recipient replied STOP; Twilio blocks
  further messages. Legally required in the US (TCPA, CTIA) and cannot be
  overridden — only START opts back in. Track opt-outs in your database,
  check before sending, update on 21610, and add "Reply STOP to
  unsubscribe" to marketing messages.
- **Unreachable but valid (30003, MEDIUM).** Temporary handset problem,
  unlike permanent 30006. Retry only transient candidates (30003, 30008)
  with long backoff (example 5/15/45 minutes, 3 attempts); never retry
  opt-outs or filtering blindly. Channel fallback needs authorization.
- **Carrier filtering (HIGH).** "Sent" but never "delivered", silently
  dropped, especially US carriers. Triggers: short/unknown URLs,
  phishing-like wording, high volume, no A2P 10DLC registration, low
  sender reputation. Register brand + campaign in Trust Hub (approval can
  take days), use full domains and conversational copy, and monitor
  delivery rate on a bounded cohort (no data is not 100%; example alert
  below 95%).
- **Unvalidated webhooks (CRITICAL).** Forged delivery confirmations,
  spoofed incoming messages, fraudulent verification approvals. Validate
  every webhook as described above.
- **WhatsApp window (63016, HIGH).** Track the 24-hour session per user
  (example: Redis key with 24h expiry), refresh on incoming messages, and
  use approved templates outside it. Template approval example: 24–48
  hours; verify current timing.
- **Exposed credentials (CRITICAL).** SID + Auth Token mean full account
  access: paid messages, purchased numbers, recordings, config changes.
  Keep them out of source, client code, images and logs; prefer API Keys;
  if exposed, rotate via the current primary/secondary procedure (keeping
  webhook validation working), update deployments, review account activity.
- **Verify limit (60203, MEDIUM).** Built-in anti-pumping/brute-force limit
  (example: 5 attempts per number per service per 10 minutes — check
  current limits). Add a stricter app-level limiter (example 3 per 10
  minutes, HTTP 429 with wait time) and show remaining attempts, a
  countdown and an alternative channel.

## Validation checks

- ERROR — hardcoded Twilio credentials: "Hardcoded Twilio SID detected. Use
  environment variables."
- ERROR — auth token in source: "Hardcoded auth token. Use
  os.environ['TWILIO_AUTH_TOKEN']."
- ERROR — webhook without signature validation: "Webhook without signature
  validation. Add RequestValidator check."
- ERROR — credentials in client-side code: "Twilio credentials exposed
  client-side. Only use server-side."
- WARNING — no E.164 validation: "Sending to phone without E.164
  validation." Hardcoded phone numbers: "Use config or environment
  variable." No exception handling: "Twilio API call without error handling.
  Catch TwilioRestException." No opt-out handling: "Check for
  STOP/UNSUBSCRIBE keywords." Not checking opt-out before sending:
  "Consider checking opt-out status before sending."
- INFO — handle specific error codes (21610, 30003, etc.) rather than only
  generic failures.

## Collaboration

- AI voice assistant → voice-agents (Twilio provides telephony, voice-agents
  the AI conversation)
- Slack notifications → slack-bot-builder (SMS alerts with Slack)
- Full auth system → auth-specialist (Verify is one component)
- Workflow automation → workflow-automation (trigger SMS/calls from flows)
- High-volume messaging → devops (scale webhooks, monitor delivery rates)

## Detail Files

- `~/workspace/custom-skills/twilio-communications/references/code-patterns.md`
  — full Python/Flask code: canonical signature decorator, SMS, Verify with
  voice fallback, TwiML IVR, WhatsApp send/template/incoming, webhook
  handlers, rate-limit retry and bulk pacing. Open with `muse.read` when
  implementing any pattern.
- `~/workspace/custom-skills/twilio-communications/references/sharp-edges.md`
  — detailed failure diagnosis and fix code for
  21610, 30003, carrier filtering, webhook forgery, WhatsApp 63016,
  exposed credentials and Verify 60203. Open with `muse.read` when
  debugging delivery, opt-out, window, credential or verification failures.
