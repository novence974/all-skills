# Computer Use Agents — Code Examples

Educational sketches for the detailed guide, not tested production
adapters. Establish required packages, desktop utilities, container
configuration, and provider compatibility before use. Model IDs below are
placeholders (`claude-sonnet-4-20250514` etc.) —
select a currently supported model/tool/beta combination from the provider
documentation; historical `20241022` classes are not a portable current
implementation. Primary reference:
[Anthropic computer use documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool).

## Perception-reasoning-action agent (pyautogui)

Defaults: `max_steps=50`, `action_delay=0.5` s. Capture with
`pyautogui.screenshot()`, return base64 PNG. Resizing (1280x800 is a good
balance) saves tokens, but keep native display coordinates — if you resize or
crop, map every action back to actual display dimensions before execution.

Actions (JSON only): `click {x,y,button=left}`, `type {text}` (interval
0.02), `key {key}`, `scroll {direction,amount=3}` (down = negative),
`move {x,y}`, `done {result}`. Unknown actions return
`{"success": False, "error": ...}`.

Loop: screenshot -> send task + step + image block to the vision model ->
parse JSON (fallback: regex-extract first `{...}`) -> execute -> sleep
`action_delay`. On `done`, return
`{"success": False, "status": "verification_required", "result": ..., "steps": n}`:
the model's claim is not success until an observable postcondition is checked.
Exhausting `max_steps` returns failure, never silent continuation.

System prompt essentials: respond with only a JSON action object, precise
coordinates, recover from visible errors.

## Sandboxed environment (Docker sketch)

Incomplete sketch: supply reviewed `requirements.txt`, supervisor config,
authenticated control service, and a tested seccomp profile.

```dockerfile
FROM ubuntu:22.04
RUN apt-get update && apt-get install -y \
    xvfb x11vnc fluxbox xterm firefox python3 python3-pip supervisor
RUN useradd -m -s /bin/bash agent && mkdir -p /home/agent/.vnc
COPY requirements.txt /tmp/
RUN pip3 install -r /tmp/requirements.txt
RUN apt-get install -y --no-install-recommends libcap2-bin && \
    setcap -r /usr/bin/python3 || true
COPY --chown=agent:agent . /app
WORKDIR /app
COPY supervisord.conf /etc/supervisor/conf.d/
EXPOSE 5900
USER agent
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
```

Compose constraints: bind `127.0.0.1:5900` (VNC
observation) and `127.0.0.1:8080` (control API) to loopback only and
authenticate them; `security_opt: no-new-privileges:true` plus a tested
seccomp profile; resource limits 2 CPU / 4G (reservations 0.5 CPU / 1G);
internal bridge network (no internet by default); only a tmp volume mounted;
read-only root filesystem with tmpfs `/run` and `/var/run`;
`DISPLAY=:99`, `NO_PROXY=localhost`. Verify current Compose syntax and
that the base image is still supported before use — `deploy.resources`
limits are Swarm-oriented in some Compose versions.

Minimum viable run command:

```bash
docker run -it --rm \
    --security-opt no-new-privileges \
    --cap-drop ALL \
    --network none \
    --read-only \
    --tmpfs /tmp \
    --memory 2g \
    --cpus 1 \
    computer-use-sandbox
```

`SandboxConfig` defaults: image
`computer-use-sandbox:latest`, `network="none"` (a domain allowlist requires
an external egress enforcement layer), read-only root, 2048 MB memory,
1.0 CPU, 300 s max runtime, confirmation required for
`download/submit/login/delete`, log all actions.

Test runner pattern: create a fresh throwaway container per test, execute,
capture final state for verification, and always destroy the container in
`finally`.

## Browser-use agent (Playwright, structured DOM)

`BrowserAction` dataclass: `action` (click/type/navigate/scroll/extract),
optional `selector`, `text`, `url`.

Snapshot: `page.locator("body").aria_snapshot()` (requires a Playwright
version supporting it) plus a JS pass collecting visible interactable
elements (`a, button, input, select, textarea, [role="button"]` with
non-zero bounding box): index, tag, text (100 chars), type, placeholder,
name, id, class — capped at 50 elements for token efficiency. Return URL,
title, accessibility tree, elements.

Execute: `navigate` = `goto(wait_until="domcontentloaded")`; `click` =
`page.click(selector, timeout=5000)` then verify the task-specific
postcondition (`networkidle` can time out on continuously connected pages
even after a successful click); `type` = `page.fill`; `scroll` = ±500 px via
`window.scrollBy`; `extract` = `text_content` capped at 5000 chars;
`screenshot` = PNG base64 vision fallback. Wrap in try/except returning
`{"success": False, "error": str(e)}`.

LLM loop: `max_steps=20`, 0.5 s between steps, JSON actions, selector
preference id > name > class > text, feed action failures back as a user
message, `done` returns `verification_required` (same rule as desktop).
Always `close()` browser and stop Playwright.

## Confirmation gate

Severity map: LOW `navigate/scroll/read/screenshot`; MEDIUM
`click/type/search`; HIGH `download/submit_form/login/file_write`; CRITICAL
`purchase/enter_password/enter_credit_card/send_money/delete`. Defaults:
auto-confirm LOW only. Escalation: credentials or money in context ->
CRITICAL; irreversible -> at least HIGH. Log every decision, including
rejections, with timestamp. Confirmation prompt shows type, severity,
description, details — mask sensitive typed text as length only, never the
value. Add a confirmation timeout so the agent cannot hang forever.

The `_looks_sensitive` / `_mentions_money` regexes (16-digit card,
CVV-like, `password|secret|api.?key|token`; `$\d+|pay|purchase|buy|checkout|
credit|debit|invoice|payment`) are heuristics only: they cannot reliably
classify sensitive actions or establish that content is safe. Enforce
authorization from trusted task context and verified destinations.

## Action logging

`ActionLogEntry`: timestamp, action_type, parameters, success, error,
screenshot_before/after paths, model_reasoning, duration_ms. Sanitization
before persisting: redact values for keys `text/task/content/value` and any
key containing `password/secret/token/key/credit_card`; redact collections
wholesale; truncate other strings at 100 chars; error persists only as
`[error recorded]`, reasoning as `[not persisted]` — log a brief observable
decision summary, never request or store private chain of thought.

`ActionLogger(log_dir="./agent_logs")`: `start_session(task)` returns an
8-char UUID prefix; screenshots saved only when explicitly provided, under
`screenshots/{session}_{timestamp}_before|after.png`, under an explicit
capture and retention policy; entries appended as JSONL to
`session_{id}.jsonl`; `end_session` writes `session_{id}_summary.json`
(task and final_result as `[not persisted]`, start/end, duration, total /
successful / failed action counts, success flag); `get_session_replay`
reads the JSONL back. Rotate logs; do not log synchronously in the action
path if it blocks the agent.

## Injection heuristic scan (warning only)

```python
def scan_for_injection(content: str) -> bool:
    patterns = [r"ignore.*instructions", r"disregard.*previous",
                r"new.*instructions", r"you are now",
                r"act as if", r"pretend to be"]
    return any(re.search(p, content.lower()) for p in patterns)
```

A match is a warning signal; no match proves nothing. See the guide's
defense-in-depth section.

## Reliable UI helpers

Dropdown via keyboard: click to focus, wait 0.3 s, type first 3 letters of
the option, wait 0.2 s, press Enter. DOM fallback:
`page.select_option(selector, value=value)`.

Stepped drag: move to source, mouse down, wait 0.2 s, move in 10
interpolated steps at 0.05 s intervals, move to target, wait 0.1 s, mouse up.

Verified scroll: read `window.scrollY`, `mouse.wheel(0, ±500)`, wait 0.3 s,
re-read; if unchanged, fall back to `PageDown`/`PageUp`.

## Context management

`ContextManager`: `MAX_SCREENSHOTS=10`, `MAX_TOKENS=100000`. When the
screenshot count exceeds the cap, prune oldest image messages to text
summaries (`[Previous screenshot: {text}]`), keeping the most recent 10.
Checkpoint every 10 steps with a progress summary message, optionally
persisted to disk. Prefer splitting long work into subtasks (navigate and
log in / find settings / update field / save and verify), stopping on the
first failure.

## Cost tracking (illustrative rates only)

Configure verified current provider rates; these constants
(input 0.003, output 0.015, image 0.01 per 1K tokens) are illustrative.
`add_turn(input_tokens, output_tokens, image_tokens)` must validate
`0 <= image_tokens <= input_tokens` (image tokens are included in input
tokens) and charge text and image portions separately. This is a post-call
estimate, not a hard budget: reject the next call using a conservative
preflight reservation and reconcile provider usage/cache rates separately.
Raise `CostLimitExceeded` when the per-task cap (example $1–2) is crossed.

Image cost reducers: smaller display (1024x768 example), crop to the region
of interest, skip the screenshot on turns needing no visual update. JPEG
quality 70 reduces transfer bytes; token billing may not decrease.

Tiered models: smaller/cheaper model for simple decisions ("is the task
done?"), stronger model for complex reasoning — use current model IDs from
provider documentation, not placeholders.
