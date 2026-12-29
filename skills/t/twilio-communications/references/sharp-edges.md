# Twilio Communications — Sharp Edges

Detailed failure modes and fixes, summarized in `detailed-guide.md`; this
file adds the diagnosis and the fix code. Examples are partial — storage
and business handlers are stubs, and names such as `app`, `session` and
`send_sms` are assumed from the patterns in `code-patterns.md`.

## Opted out — error 21610 (HIGH)

Sending fails with 21610 to a number that worked before. The recipient
replied STOP (or UNSUBSCRIBE, CANCEL, END, QUIT); Twilio automatically
honors opt-outs and blocks further messages from your account. This is
legally required for US messaging (TCPA, CTIA guidelines) and cannot be
overridden — the user must reply START (or SUBSCRIBE, YES, UNSTOP).

Track opt-out status yourself, check before sending, and update your record
when 21610 comes back (they may have opted out via the carrier). Add
"Reply STOP to unsubscribe" to marketing messages.

```python
@app.route("/webhooks/sms/incoming", methods=["POST"])
@require_twilio_signature
def incoming_sms():
    from_number = request.form.get("From")
    body = request.form.get("Body", "").strip().upper()
    if body in ["STOP", "UNSUBSCRIBE", "CANCEL", "END", "QUIT"]:
        mark_user_opted_out(from_number)
        return "", 200
    if body in ["START", "SUBSCRIBE", "YES", "UNSTOP"]:
        mark_user_opted_in(from_number)
        return "", 200
    # Process other messages...

def send_sms_safe(to: str, body: str):
    if is_user_opted_out(to):
        return {"success": False, "error": "User has opted out"}
    try:
        return send_sms(to, body)
    except TwilioRestException as e:
        if e.code == 21610:
            mark_user_opted_out(to)
        raise
```

## Phone unreachable but valid — error 30003 (MEDIUM)

30003 "Unreachable destination handset": the phone exists but cannot receive
right now — powered off, airplane mode, out of signal, carrier issues, or
storage full. Intermittent, and usually temporary, unlike 30006 (permanent
unreachable). Retry only transient candidates, with long backoff; never
retry opt-outs or filtering blindly. A fallback channel (e.g. email) needs
recipient/purpose authorization.

```python
TRANSIENT_ERRORS = [30003, 30008]  # candidates only

async def send_with_retry(to: str, body: str, max_retries: int = 3):
    for attempt in range(max_retries):
        result = await asyncio.to_thread(send_sms, to, body)
        if result["success"]:
            return result
        if result.get("error_code") not in TRANSIENT_ERRORS:
            return result  # permanent failure: do not retry
        delay = 300 * (3 ** attempt)  # 5min, 15min, 45min
        if attempt < max_retries - 1:
            await asyncio.sleep(delay)
    return {"success": False, "error": "Max retries exceeded"}

async def notify_user(user, message):
    result = await send_sms(user.phone, message)
    if result.get("error_code") == 30003:
        await send_email(user.email, message)  # only if authorized
        return {"channel": "email", "status": "sent"}
    return {"channel": "sms", "status": result["status"]}
```

## Carrier filtering (HIGH)

Messages show "sent" but never "delivered", with no Twilio error, often on
specific US carriers (Verizon, AT&T, T-Mobile) or content patterns. Carriers
filter aggressively for spam and silently drop messages without telling
Twilio why. Triggers: URLs (especially short URLs or unknown domains),
phishing-like wording (urgent, account, verify, click now), high volume
from one number, no registered A2P 10DLC, low sender reputation.

Fixes:

1. Register for A2P 10DLC (US): Twilio Console > Messaging > Trust Hub —
   register the business brand, create a messaging campaign describing the
   use case, wait for approval (can take days), associate phone numbers.
2. Content: full domain instead of URL shorteners, avoid spam-trigger
   words, keep it conversational. Bad: "URGENT: Verify your account now!
   Click: bit.ly/abc". Good: "Hi! Your order #1234 is ready. Questions?
   Reply here." Example sender-volume guidance (verify current limits):
   10DLC for <10K msg/day, toll-free up to 10K/day, short code 100K+/day.
3. Monitor delivery rate on a single bounded cohort of attempted messages;
   statuses are mutually exclusive, and no data is not 100% delivery.

```python
def track_delivery_rate():
    delivered = get_messages_with_status("delivered")
    attempted = get_attempted_messages_for_cohort()
    rate = len(delivered) / len(attempted) * 100 if attempted else None
    if rate is None:
        return  # no data
    if rate < 95:
        alert_team(f"Delivery rate dropped to {rate}%")
```

## Unvalidated webhook signatures (CRITICAL)

Without `X-Twilio-Signature` validation, anyone who knows the webhook URL
can forge requests: fake delivery confirmations, spoofed incoming messages,
fraudulent verification approvals. Use the canonical
`require_twilio_signature` decorator in `code-patterns.md` on every webhook,
before any side effect. Gotchas: validate the exact externally configured
URL including query string; trust proxy headers only from known ingress
hops, never build the signed URL from arbitrary `X-Forwarded-*`; JSON
webhooks use a distinct raw-body/hash contract per current SDK guidance.
Signature proves provider origin, not customer authorization — deduplicate
first.

## WhatsApp outside the 24-hour window — error 63016 (HIGH)

Freeform messages fail with 63016 while templates work. Users must message
first; you may reply freeform only within 24 hours of their last message,
then only with pre-approved templates. Track the session per user, refresh
it on every incoming message, and fall back to a template or fail cleanly.

```python
from datetime import datetime, timedelta

class WhatsAppSession:
    def __init__(self, redis_client):
        self.redis = redis_client
        self.window_hours = 24

    def start_session(self, phone: str):
        expires = datetime.now() + timedelta(hours=self.window_hours)
        self.redis.set(f"wa_session:{phone}", expires.isoformat(),
                       ex=self.window_hours * 3600)

    def can_send_freeform(self, phone: str) -> bool:
        expires_str = self.redis.get(f"wa_session:{phone}")
        if not expires_str:
            return False
        return datetime.now() < datetime.fromisoformat(expires_str)

    def send_message(self, phone: str, body: str, template_sid: str = None):
        if self.can_send_freeform(phone):
            return send_whatsapp_message(phone, body)
        if template_sid:
            return send_whatsapp_template(phone, template_sid)
        return {"success": False,
                "error": "Outside session window, template required"}

@app.route("/webhooks/whatsapp", methods=["POST"])
@require_twilio_signature
def whatsapp_incoming():
    from_phone = request.form.get("From").replace("whatsapp:", "")
    session.start_session(from_phone)
    # Process message...
```

Create templates ahead of need: Twilio Console > Content Template Builder,
`{{1}}` placeholders, submit for WhatsApp approval (example: 24–48 hours;
verify current timing), then send by `content_sid`.

## Exposed Account SID or Auth Token (CRITICAL)

SID + Auth Token give full account access: send messages at your expense,
buy numbers, read call recordings, change configuration. Exposure points:
hardcoded source pushed to GitHub, client-side JavaScript, Docker images,
logs. Symptoms: unauthorized charges, messages you did not send, numbers
purchased without authorization.

- Never hardcode: environment variables, or a secrets manager (for example
  `creds = get_secret("twilio-credentials")`, then
  `Client(creds["sid"], creds["token"])`).
- Prefer a scoped, revocable API Key over the Auth Token:

```python
client = Client(os.environ["TWILIO_API_KEY_SID"],
                os.environ["TWILIO_API_KEY_SECRET"],
                os.environ["TWILIO_ACCOUNT_SID"])
# If compromised, revoke just that key.
```

- If exposed, rotate immediately: Twilio Console > Account > API
  credentials, following the current primary/secondary token rotation
  procedure so verified webhook validation keeps working during rollout;
  update all deployments; review account activity for unauthorized use.

## Verify rate limit — error 60203 (MEDIUM)

"Max send attempts reached for this phone number." Verify has built-in
limits against SMS pumping fraud and brute force (example: 5 attempts per
phone number per service per 10 minutes — check the current
[Verify limits](https://www.twilio.com/docs/verify/api/rate-limits-and-timeouts)).
Legitimate users hitting it usually signals a UX problem. Add a stricter
application-level limiter (example: 3 per 10 minutes), return the wait time
with HTTP 429, and give clear feedback: remaining attempts, countdown, and
an alternative channel (voice call, email).

```python
class VerifyRateLimiter:
    def __init__(self, redis_client):
        self.redis = redis_client
        self.max_attempts = 3
        self.window_minutes = 10

    def can_request(self, phone: str) -> bool:
        attempts = self.redis.get(f"verify_rate:{phone}")
        return not (attempts and int(attempts) >= self.max_attempts)

    def record_attempt(self, phone: str):
        pipe = self.redis.pipeline()
        pipe.incr(f"verify_rate:{phone}")
        pipe.expire(f"verify_rate:{phone}", self.window_minutes * 60)
        pipe.execute()

    def get_wait_time(self, phone: str) -> int:
        return max(0, self.redis.ttl(f"verify_rate:{phone}"))

@app.route("/verify/send", methods=["POST"])
def send_verification():
    phone = request.json["phone"]
    if not limiter.can_request(phone):
        wait = limiter.get_wait_time(phone)
        return {"error": f"Too many attempts. Try again in {wait} seconds."}, 429
    result = twilio_verify.send_verification(phone)
    if result["success"]:
        limiter.record_attempt(phone)
    return result
```
