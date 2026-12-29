# Twilio Communications — Code Patterns

Full Python/Flask examples for the patterns summarized in `detailed-guide.md`.
Each section is a separate snippet, not one concatenated module — names such
as `app`, `client` and `from_number` are redefined or assumed per snippet.
All examples are partial: persistence, opt-out, session and business handlers
are stubs or placeholders. Never deploy them as complete safety controls.
Credentials come from the environment or a secrets manager — never hardcode
them, never put them in client-side code, Docker images or logs. Validate the
Twilio signature before every webhook side effect (canonical decorator below),
deduplicate/redeliver safely, and tolerate out-of-order status callbacks.

## Canonical webhook signature validation

Use this one decorator for every form webhook (SMS, WhatsApp, voice,
recording, transcription). Validate against the exact externally configured
callback URL including query string. Configure proxy trust only for known
ingress hops; never construct the signed URL from arbitrary client-supplied
`X-Forwarded-*` headers. JSON webhooks have a distinct raw-body/hash
validation contract — use the matching current Twilio SDK guidance. A valid
signature authenticates provider origin, not customer authorization;
deduplicate before acting. Flask apps also need request size limits, a
verified external URL, deduplication and private storage.

```python
import os
from functools import wraps
from flask import request, abort
from twilio.request_validator import RequestValidator

def require_twilio_signature(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        validator = RequestValidator(os.environ["TWILIO_AUTH_TOKEN"])
        url = request.url                      # exact configured URL + query
        params = request.form                  # preserve MultiDict values
        signature = request.headers.get("X-Twilio-Signature", "")
        if not validator.validate(url, params, signature):
            abort(403)
        return f(*args, **kwargs)
    return wrapper
```

## SMS sending

```python
import os, re
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

class TwilioSMS:
    def __init__(self):
        self.client = Client(os.environ["TWILIO_ACCOUNT_SID"],
                             os.environ["TWILIO_AUTH_TOKEN"])
        self.from_number = os.environ["TWILIO_PHONE_NUMBER"]

    def validate_e164(self, phone: str) -> bool:
        return bool(re.match(r'^\+[1-9]\d{1,14}$', phone))

    def send_sms(self, to: str, body: str, status_callback: str = None) -> dict:
        if not self.validate_e164(to):
            return {"success": False,
                    "error": "Phone number must be in E.164 format (+1234567890)"}
        # Segment count: encoding-aware calculation/provider status, not len(body)/160.
        try:
            message = self.client.messages.create(
                to=to, from_=self.from_number, body=body,
                status_callback=status_callback)
            return {"success": True, "message_sid": message.sid,
                    "status": message.status}
        except TwilioRestException as e:
            return self._handle_error(e)

    def _handle_error(self, error: TwilioRestException) -> dict:
        handlers = {
            21610: "Recipient has opted out. They must reply START.",
            21614: "Invalid 'To' phone number format.",
            21211: "Invalid To phone number.",
            30003: "Phone is unreachable (off, airplane mode, no signal).",
            30005: "Unknown destination (invalid number or landline).",
            30006: "Landline or unreachable carrier.",
            30429: "Rate limit exceeded. Implement exponential backoff.",
        }
        return {"success": False, "error_code": error.code,
                "error": handlers.get(error.code, error.msg),
                "details": str(error)}

sms = TwilioSMS()
result = sms.send_sms(to="+14155551234",
                      body="Your order #1234 has shipped!",
                      status_callback="https://your-app.com/webhooks/twilio/status")
```

A successful create means accepted/queued, not delivered — delivery comes
from the status callback. Never automatically retry an uncertain accepted
send, and never fall back to another channel without recipient/purpose
authorization.

## Twilio Verify (2FA/OTP)

Create a Verify Service in the Twilio Console first; never store OTP codes.

```python
import os, asyncio
from enum import Enum
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

class VerifyChannel(Enum):
    SMS = "sms"; CALL = "call"; EMAIL = "email"; WHATSAPP = "whatsapp"

class TwilioVerify:
    def __init__(self, verify_service_sid: str = None):
        self.client = Client(os.environ["TWILIO_ACCOUNT_SID"],
                             os.environ["TWILIO_AUTH_TOKEN"])
        self.service_sid = verify_service_sid or os.environ["TWILIO_VERIFY_SID"]

    def send_verification(self, to: str,
                          channel: VerifyChannel = VerifyChannel.SMS,
                          locale: str = "en") -> dict:
        try:
            v = (self.client.verify.v2.services(self.service_sid)
                 .verifications.create(to=to, channel=channel.value, locale=locale))
            return {"success": True, "status": v.status,  # "pending"
                    "channel": channel.value, "valid": v.valid}
        except TwilioRestException as e:
            handlers = {60200: "Invalid phone number format",
                        60203: "Max send attempts reached for this number",
                        60205: "Service not found - check VERIFY_SID",
                        60223: "Failed to create verification - carrier rejected"}
            return {"success": False, "error_code": e.code,
                    "error": handlers.get(e.code, e.msg)}

    def check_verification(self, to: str, code: str) -> dict:
        try:
            check = (self.client.verify.v2.services(self.service_sid)
                     .verification_checks.create(to=to, code=code))
            return {"success": True, "valid": check.status == "approved",
                    "status": check.status}  # "approved" or "pending"
        except TwilioRestException as e:
            # Distinguish invalid/expired input from API/service failures.
            return {"success": False, "valid": False, "error": str(e)}

verify = TwilioVerify()
result = verify.send_verification("+14155551234", VerifyChannel.SMS)
code = "123456"  # from user input
check = verify.check_verification("+14155551234", code)

async def verify_with_fallback(phone: str, max_attempts: int = 3):
    """Voice fallback if SMS fails — only on an authorized channel."""
    for attempt in range(max_attempts):
        channel = VerifyChannel.SMS if attempt == 0 else VerifyChannel.CALL
        result = await asyncio.to_thread(verify.send_verification, phone, channel)
        if result["success"]:
            return result
        if channel == VerifyChannel.SMS:
            await asyncio.sleep(30)
    return {"success": False, "error": "All verification attempts failed"}
```

## TwiML IVR

```python
import os
from flask import Flask, request, Response
from twilio.twiml.voice_response import VoiceResponse, Gather
# require_twilio_signature: canonical decorator above.

app = Flask(__name__)

@app.route("/voice/incoming", methods=["POST"])
@require_twilio_signature
def incoming_call():
    response = VoiceResponse()
    gather = Gather(num_digits=1, action="/voice/menu-selection",
                    method="POST", timeout=5)
    gather.say("Welcome to Acme Corp. Press 1 for sales. "
               "Press 2 for support. Press 3 to leave a message.")
    response.append(gather)
    response.redirect("/voice/incoming")  # no input: repeat
    return Response(str(response), mimetype="text/xml")

@app.route("/voice/menu-selection", methods=["POST"])
@require_twilio_signature
def menu_selection():
    response = VoiceResponse()
    digit = request.form.get("Digits", "")
    if digit == "1":
        response.say("Connecting you to sales.")
        response.dial(os.environ["SALES_PHONE"])
    elif digit == "2":
        response.say("Connecting you to support.")
        response.dial(os.environ["SUPPORT_PHONE"])
    elif digit == "3":
        response.say("Please leave a message after the beep.")
        response.record(action="/voice/voicemail-saved", max_length=120,
                        transcribe=True,
                        transcribe_callback="/voice/transcription")
    else:
        response.say("Invalid selection.")
        response.redirect("/voice/incoming")
    return Response(str(response), mimetype="text/xml")

@app.route("/voice/voicemail-saved", methods=["POST"])
@require_twilio_signature
def voicemail_saved():
    recording_url = request.form.get("RecordingUrl")   # private: never log
    recording_sid = request.form.get("RecordingSid")
    # Save to approved restricted storage, notify team, etc. (stub)
    response = VoiceResponse()
    response.say("Thank you. Goodbye.")
    response.hangup()
    return Response(str(response), mimetype="text/xml")

@app.route("/voice/transcription", methods=["POST"])
@require_twilio_signature
def transcription_callback():
    transcription = request.form.get("TranscriptionText")  # restricted storage only
    recording_sid = request.form.get("RecordingSid")
    return "", 200

def make_outbound_call(to: str):
    from twilio.rest import Client
    client = Client(os.environ["TWILIO_ACCOUNT_SID"],
                    os.environ["TWILIO_AUTH_TOKEN"])
    call = client.calls.create(
        to=to, from_=os.environ["TWILIO_PHONE_NUMBER"],
        url="https://your-app.com/voice/outbound-message",  # TwiML endpoint/Bin
        status_callback="https://your-app.com/voice/status")
    return call.sid

if __name__ == "__main__":
    app.run(host="127.0.0.1", debug=False)  # development only; production ingress separately
```

## WhatsApp Business API

```python
import os, json
from typing import Optional
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

class TwilioWhatsApp:
    def __init__(self):
        self.client = Client(os.environ["TWILIO_ACCOUNT_SID"],
                             os.environ["TWILIO_AUTH_TOKEN"])
        self.from_number = os.environ["TWILIO_WHATSAPP_NUMBER"].removeprefix("whatsapp:")

    def send_message(self, to: str, body: str,
                     media_url: Optional[str] = None) -> dict:
        """Freeform message, only inside the 24-hour session window."""
        params = {"to": f"whatsapp:{to}",
                  "from_": f"whatsapp:{self.from_number}", "body": body}
        if media_url:
            params["media_url"] = [media_url]
        try:
            m = self.client.messages.create(**params)
            return {"success": True, "message_sid": m.sid, "status": m.status}
        except TwilioRestException as e:
            return self._handle_error(e)

    def send_template_message(self, to: str, content_sid: str,
                              content_variables: dict) -> dict:
        """Pre-approved template (Console > Content Template Builder),
        required outside the 24-hour window."""
        try:
            m = self.client.messages.create(
                to=f"whatsapp:{to}", from_=f"whatsapp:{self.from_number}",
                content_sid=content_sid,
                content_variables=json.dumps(content_variables))
            return {"success": True, "message_sid": m.sid, "template": True}
        except TwilioRestException as e:
            return self._handle_error(e)

    def _handle_error(self, error: TwilioRestException) -> dict:
        handlers = {63016: "Outside 24-hour window. Use template message.",
                    63018: "Template not approved or doesn't exist.",
                    63025: "Too many template messages sent to this user.",
                    63038: "Rate limit exceeded for WhatsApp."}
        return {"success": False, "error_code": error.code,
                "error": handlers.get(error.code, error.msg)}
```

Incoming WhatsApp webhook (validate first; session tracking is a stub here —
see `sharp-edges.md` for the Redis session pattern):

```python
from datetime import datetime, timedelta
from flask import Flask, request
app = Flask(__name__)

@app.route("/webhooks/whatsapp", methods=["POST"])
@require_twilio_signature
def whatsapp_webhook():
    from_number = request.form.get("From", "").replace("whatsapp:", "")
    body = request.form.get("Body", "")
    media_url = request.form.get("MediaUrl0")
    session_expires = datetime.now() + timedelta(hours=24)
    # Persist per-user session expiry (stub); then process and reply in-window.
    response = process_whatsapp_message(from_number, body, media_url)
    TwilioWhatsApp().send_message(from_number, response)
    return "", 200

def process_whatsapp_message(phone: str, text: str, media: str) -> str:
    text_lower = text.lower()
    if "order status" in text_lower:
        return "Your order #1234 is out for delivery!"
    if "support" in text_lower:
        return "A support agent will contact you shortly."
    return "Thanks for your message! Reply with 'order status' or 'support'."
```

A typing-indicator helper is only a stub (`pass`, requires Senders API
setup) — not implemented; check current Twilio docs before promising it.

## Webhook handlers (status, incoming, voice)

Respond fast; do slow work asynchronously. Helper functions are stubs.

```python
import logging
from flask import Flask, request
app = Flask(__name__)
logger = logging.getLogger(__name__)

@app.route("/webhooks/twilio/sms/status", methods=["POST"])
@require_twilio_signature
def sms_status_callback():
    # queued → sending → sent → delivered, or → undelivered/failed.
    # Tolerate out-of-order and duplicate callbacks.
    message_sid = request.form.get("MessageSid")
    status = request.form.get("MessageStatus")
    error_code = request.form.get("ErrorCode")
    error_message = request.form.get("ErrorMessage")
    logger.info(f"SMS {message_sid}: {status}")
    if status == "delivered":
        update_message_status(message_sid, "delivered")
    elif status in ("undelivered", "failed"):
        logger.error(f"SMS {status}: {error_code} - {error_message}")
        handle_failed_message(message_sid, error_code, error_message)
    return "", 200

@app.route("/webhooks/twilio/sms/incoming", methods=["POST"])
@require_twilio_signature
def incoming_sms():
    from_number = request.form.get("From")
    body = request.form.get("Body", "")
    num_media = int(request.form.get("NumMedia", 0))
    media_urls = [request.form.get(f"MediaUrl{i}") for i in range(num_media)]
    keyword = body.strip().upper()
    if keyword in ["STOP", "UNSUBSCRIBE", "CANCEL", "END", "QUIT"]:
        handle_opt_out(from_number)      # must respect this
        return "", 200
    if keyword in ["START", "SUBSCRIBE", "YES", "UNSTOP"]:
        handle_opt_in(from_number)
        return "", 200
    process_incoming_sms(from_number, body, media_urls)
    return "", 200

@app.route("/webhooks/twilio/voice/status", methods=["POST"])
@require_twilio_signature
def voice_status_callback():
    # initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed
    call_sid = request.form.get("CallSid")
    status = request.form.get("CallStatus")
    duration = request.form.get("CallDuration")
    direction = request.form.get("Direction")
    logger.info(f"Call {call_sid}: {status} ({duration}s)")
    if status == "completed":
        log_call_completion(call_sid, duration)
    elif status in ["busy", "no-answer", "canceled", "failed"]:
        handle_failed_call(call_sid, status)
    return "", 200

# Stubs to implement against real storage:
def update_message_status(message_sid, status): pass
def handle_failed_message(message_sid, error_code, error_msg): pass
def handle_opt_out(phone): pass
def handle_opt_in(phone): pass
def process_incoming_sms(from_phone, body, media): pass
def log_call_completion(call_sid, duration): pass
def handle_failed_call(call_sid, status): pass
```

## Rate-limit retry and bulk pacing

Retry only rate-limit codes (20429 voice, 30429 messaging), with exponential
backoff and jitter. Local pacing does not enforce segment, account or
distributed limits — enforce those separately.

```python
import time, random, logging
from functools import wraps
from twilio.base.exceptions import TwilioRestException
logger = logging.getLogger(__name__)

def exponential_backoff_retry(max_retries=5, base_delay=1.0, max_delay=60.0,
                              rate_limit_codes=(20429, 30429)):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_retries + 1):
                try:
                    return func(*args, **kwargs)
                except TwilioRestException as e:
                    last_exception = e
                    if e.code not in rate_limit_codes:
                        raise
                    if attempt == max_retries:
                        logger.error(f"Max retries exceeded: {e}")
                        raise
                    delay = min(base_delay * (2 ** attempt) + random.uniform(0, 1),
                                max_delay)
                    logger.warning(f"Rate limited (attempt {attempt + 1}/{max_retries}). "
                                   f"Retrying in {delay:.1f}s")
                    time.sleep(delay)
            raise last_exception
        return wrapper
    return decorator

# Usage
@exponential_backoff_retry(max_retries=5)
def send_sms(to: str, body: str):
    return client.messages.create(to=to, from_=from_number, body=body)
```

```python
import asyncio
from asyncio import Semaphore
from twilio.base.exceptions import TwilioRestException

class RateLimitedSender:
    """Locally paces requests; segment/account/distributed limits need
    separate enforcement."""
    def __init__(self, client, from_number: str, mps: int = 50):
        if mps <= 0:
            raise ValueError("mps must be positive")
        self.client, self.from_number, self.mps = client, from_number, mps
        self.semaphore = Semaphore(min(mps, 10))
        self.pacing_lock = asyncio.Lock()
        self.next_send = 0.0

    async def send_bulk(self, messages: list[dict]) -> list[dict]:
        tasks = [self._send_with_limit(m["to"], m["body"]) for m in messages]
        return await asyncio.gather(*tasks, return_exceptions=True)

    async def _send_with_limit(self, to: str, body: str):
        async with self.semaphore:
            async with self.pacing_lock:
                loop = asyncio.get_running_loop()
                await asyncio.sleep(max(0, self.next_send - loop.time()))
                self.next_send = loop.time() + 1 / self.mps
            try:
                loop = asyncio.get_running_loop()
                result = await loop.run_in_executor(
                    None, lambda: self.client.messages.create(
                        to=to, from_=self.from_number, body=body))
                return {"success": True, "sid": result.sid, "to": to}
            except TwilioRestException as e:
                return {"success": False, "error": str(e), "to": to}

async def send_campaign():
    sender = RateLimitedSender(client, from_number, mps=50)
    messages = [{"to": "+14155551234", "body": "Hello!"},
                {"to": "+14155555678", "body": "Hello!"}]  # ... thousands more
    results = await sender.send_bulk(messages)
    successful = sum(1 for r in results if isinstance(r, dict) and r.get("success"))
    print(f"Sent {successful}/{len(messages)} messages")
```
