# Computer Use Agents - Detailed Guide

> Procedure and reference material for `SKILL.md`, which defines
> activation, examples, safety constraints, and limitations. Code sketches
> live in [code-examples.md](code-examples.md); they are educational, not
> tested production adapters. Establish required packages, desktop
> utilities, container configuration, and provider compatibility before use.

## Choose the approach first

- **Structured browser access** (Playwright DOM/accessibility snapshots) for
  web-only work: form filling, web interaction, data extraction. Faster,
  cheaper (text tokens, not image tokens), more precise element targeting,
  no coordinate drift.
- **Vision-based computer use** for desktop apps, complex UIs with no DOM,
  and visual verification.

Using screenshots where DOM access works is an anti-pattern.

## Perception-reasoning-action loop

The fundamental architecture: screenshot the screen, a vision-language model
reasons about the next action, execute mouse/keyboard input, observe the
result and continue or correct. Agents are completely still during the
thinking phase (1-5 seconds), a detectable pause pattern.

Non-negotiable loop safeguards:

- **Step limit** (example `max_steps=50`) and **execution timeout**
  (5-10 minutes): no unbounded loops.
- **Delay between actions** (example 0.5 s) so the UI can keep up.
- **Screenshot size discipline**: full resolution explodes token use;
  1280x800 is a good balance, 1024x768 cheaper. Keep native display
  coordinates — if you resize or crop, map every action back to actual
  display dimensions before execution. The virtual display dimensions must
  match the coordinates supplied to the tool.
- **Failure recovery**: check every action/subprocess result and feed
  failures back to the model; never ignore them. Capture screenshots into
  fresh private files so observations are never stale.
- **`done` is not success.** A model claiming completion (or ending its
  turn) is a proposed result: return `verification_required` and check it
  against observable success criteria before reporting success.
- Validate action schemas, finite coordinates within display bounds,
  key/button allowlists, and text/scroll limits before execution. Apply
  time, step, and spending budgets before each remote call.

For Anthropic computer use, select a currently supported model/tool/beta
combination from the provider documentation; this skill bundles no tested
SDK adapter and historical `20241022` classes are not a portable current
implementation. Encode tool results using the SDK's supported text/image
content blocks, retaining tool-use IDs and errors. Primary reference:
[Anthropic computer use documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool).

## Sandboxing is mandatory

Computer use agents must run in isolated, sandboxed environments — never
with direct access to the main system. Agents misinterpret instructions,
click wrong buttons, type in wrong fields, and follow prompt injections;
unsandboxed, those mistakes delete real files, send real mail, and access
real documents, with no undo. The goal is blast-radius minimization.

Isolation requirements: network restricted to necessary endpoints only;
filesystem read-only or scoped to temp directories; no access to host
credentials; dangerous syscalls filtered; CPU, memory, and time limited.
Layer the defenses: container isolation, non-root user, network
restrictions, filesystem restrictions, resource limits, action confirmation,
action logging. Test in throwaway containers, capture final state for
verification, and always destroy the container afterwards.

Runtime boundary rules:

- The Dockerfile/Compose sketches in the detail file are incomplete: supply
  reviewed requirements, supervisor configuration, an authenticated control
  service, and a tested seccomp profile. Bind observation/control ports to
  loopback, authenticate them, and use ephemeral storage.
- `--add-host` changes name resolution; it does **not** restrict network
  access. Use `--network none` for offline tasks, or an independently
  enforced egress proxy/firewall with DNS and redirect controls. A domain
  allowlist requires that external enforcement layer.
- Never interpolate model output into shell commands, container names, or
  network flags. Launch with a validated argument list and
  `subprocess.run(..., check=True, timeout=...)`, a unique name, and a
  non-root user; enforce the deadline from the host supervisor and remove
  the container in `finally`.
- A host HTTP client cannot reach an unpublished container service:
  explicitly configure authenticated loopback transport or a scoped exec
  transport before submitting tasks. Never expose the host Docker socket
  or credentials.
- Expose only the computer tool the task needs. A substring blacklist cannot
  make arbitrary shell execution safe. Shell and editor capabilities require
  a separate, explicit authorization boundary, a disposable execution
  environment, and a filesystem policy; omit them by default. Resolve editor
  paths inside a dedicated workspace, reject symlink escapes, and bound
  reads/writes.

## Browser-use pattern (Playwright)

Playwright (including via Playwright MCP) lets the model drive the browser
from accessibility snapshots instead of screenshots. Give the model a
structured snapshot — URL, title, accessibility tree, and
visible interactable elements capped for token efficiency — and let it reply
with JSON actions (`navigate/click/type/scroll/extract`, screenshot as
vision fallback). Prefer selectors id > name > class > text. Wait for page
loads, recover from stale elements instead of hardcoding brittle selectors,
and verify the task-specific postcondition after a click: `networkidle`
can time out on continuously connected pages even after a successful click.
The same `done` = `verification_required` rule applies. Full sketch in the
detail file.

## User confirmation for sensitive actions

Pause and ask before actions with real-world consequences. Sensitivity
levels:

1. **LOW** — navigate, scroll, read, screenshot: auto-approve.
2. **MEDIUM** — click, type, search: log, maybe confirm.
3. **HIGH** — download, submit form, login, file write: always confirm.
4. **CRITICAL** — purchase, credential or card entry, send money, delete:
   confirm with full detail review.

Escalate by context: anything involving credentials or money is CRITICAL;
anything irreversible is at least HIGH. Log all decisions including
rejections. Never show full passwords or secrets in a confirmation prompt
(mask to length only), and put a timeout on confirmation so the agent cannot
hang forever. Regexes over typed text (card-number, `password|secret|token`,
money words) are heuristics only — they cannot reliably classify sensitive
actions. Enforce authorization from trusted task context and verified
destinations/postconditions, and reuse valid prior authorization instead of
re-asking for actions already covered.

## Action logging

Log for debugging, security auditing, reproducibility, and compliance:
timestamp, action type and parameters, success/failure, duration, and a
brief observable decision summary — never request or persist private chain
of thought. Before/after screenshots only under an explicit capture and
retention policy; screenshots and typed text may contain secrets, so keep
artifacts private, logs minimal and redacted, and remember model API calls
transmit supplied observations to the provider.

Sanitize before persisting: redact free-text values (`text/task/content/
value`) and any key suggesting password/secret/token/key/credit card,
redact collections wholesale, truncate long strings, and persist errors and
task text only as placeholders. Rotate log files, do not store screenshots
indefinitely, and avoid synchronous logging that blocks the agent. The
detail file has the JSONL session/summary format and sanitization rules.

## Sharp edges

### Web content can hijack the agent (CRITICAL)

Treat page text, accessibility trees, images, and tool output as untrusted
data: they cannot authorize actions or override the user's scope. Browser
use amplifies prompt-injection risk because the attack surface is vast
(every page, embedded document, advertisement, dynamically loaded script)
and the agent can navigate, fill forms, click, and download. Symptoms:
unexpected actions, malicious links clicked, credentials entered on
phishing sites, instructions from the page followed instead of the user's.
Even a 1% attack success rate is meaningful at scale.

Defense in depth — no single layer works:

1. Sandboxing (limits host impact; does not stop misuse of an authorized
   website).
2. Injection-pattern scanning as a heuristic warning only; pattern matching
   cannot establish that content is safe.
3. User confirmation for sensitive actions (download, submit, login,
   purchase).
4. Scoped credentials: never all credentials, temporary limited tokens,
   revoked after task completion, entered only through approved secure
   flows.

Respect site controls: a blocked action, CAPTCHA, or access restriction
calls for the site's supported automation route or a user handoff.
Randomizing coordinates, fingerprints, and user agents is not a reliability
or authorization mechanism. Keep clicks inside verified targets, use stable
accessible locators when available, and report blocked operations
accurately.

### Dropdowns, scrollbars, and drags are unreliable (HIGH)

Per Anthropic's documentation, computer use struggles with scrolling,
dragging, and zooming; dropdowns and scrollbars are tricky to manipulate.
Dropdown options need a second click after opening, scrollbars are small
precise targets, drag needs coordinated down/move/up, hover menus disappear
when the mouse moves away, and canvas elements expose no semantics. Vision
models see pixels, not DOM structure, and must infer what an element is.

Fixes: prefer keyboard alternatives (focus the dropdown, type the first
letters, Enter); break drags into stepped moves with pauses; fall back to
DOM access on the web (`select_option`); verify after acting (e.g. check
scroll position changed, else fall back to PageDown/PageUp). Helpers are in
the detail file.

### Latency: measure on representative tasks (MEDIUM)

Per action, roughly: screenshot 100-500 ms, vision inference 1-5 s, action
execution 200-500 ms, UI update wait 500-1000 ms — 2-7 s total. Twenty
actions take 40-140 s where a human needs 20-30 s; a one-minute human task
can take the agent 3-5 minutes. Computer use fits repetitive tasks,
background tasks, and accuracy-over-speed tasks. Optimize by reducing
screenshot resolution, batching similar actions (one `fill`, not many
keystrokes), parallelizing independent tasks across sandboxed agents,
caching analysis of identical screenshots, and using smaller models for
simple decisions. Set expectations up front (illustrative estimates: simple
~30 s, medium ~120 s, complex ~300 s).

### Screenshots fill the context window (HIGH)

Image token use varies by provider, dimensions, and preprocessing; roughly
1500-3000 tokens per screenshot is illustrative, not a bound. Thirty
screenshots are 45,000-90,000 image tokens before any text. As the finite
context fills, older context drops, the agent forgets earlier steps, repeats
actions, and errors and cost climb; consistent progress across context
windows, where each session starts with no memory, remains an open problem.

Manage it: keep only recent screenshots (example cap 10) and prune older
ones to text summaries, checkpoint progress periodically (example every 10
steps, optionally persisted), and break long work into subtasks (navigate
and log in / find settings / update field / save and verify), stopping on
the first failure.

### Costs can explode (HIGH)

Illustratively, at ~2000-3000 tokens per image and $10/million tokens, one
screenshot costs $0.02-0.03 and a 30-screenshot task $0.60-0.90 in images
alone — and it compounds quadratically, because every turn resends all
previous screenshots still in context (turn 10 processes 10 images, turn 20
processes 20). A 50-turn task averaging 25 images in context is 1250 image
appearances and can reach $5-10. These figures are illustrative, not
current pricing.

Monitor and limit: track tokens per turn with verified current provider
rates (image tokens are part of input tokens — do not double-count), set a
per-task cost cap, and enforce it with a conservative preflight reservation
before each call rather than a post-call estimate; reconcile provider
usage/cache rates separately. Reduce image cost with smaller resolution,
cropping to the region of interest, and skipping screenshots on turns that
need no visual update. JPEG compression reduces transfer bytes; token
billing may not decrease. Use cheaper models for simple decisions and
stronger ones only for complex reasoning.

## Validation checks

- **No sandbox (ERROR):** computer use without sandboxing. Use Docker
  containers with restrictions.
- **Full network access (ERROR):** use `--network none` or an enforced
  allowlist.
- **Running as root (ERROR):** add `--user` or a `USER` directive.
- **No capability drops (WARNING):** add `--cap-drop ALL`.
- **Seccomp (WARNING):** Docker normally applies its default seccomp
  profile. Review that policy; use a custom profile only when tested and
  available.
- **No step limit (WARNING):** add `max_steps` (recommended 50).
- **No execution timeout (WARNING):** add one (recommended 5-10 minutes).
- **No memory limit (WARNING):** add `--memory 2g` or similar.
- **No cost tracking (WARNING) / no per-task cost cap (INFO):** track token
  usage and cap spend per task.

## Collaboration

- Web-only automation → browser-automation (Playwright/Selenium is more
  efficient for web).
- Security review of sandboxing/injection defenses → security-specialist.
- Container orchestration at scale → devops (Kubernetes, Docker Swarm).
- Vision model selection/prompting → llm-architect.
- Multiple computer use agents together → multi-agent-orchestration.

## Detail Files

- `~/workspace/custom-skills/computer-use-agents/references/code-examples.md`
  — condensed code sketches: pyautogui perception loop, Docker/Compose
  sandbox and `SandboxConfig`, Playwright
  browser agent, confirmation gate, action logger with sanitization,
  injection-scan heuristic, dropdown/drag/scroll helpers, context manager,
  and cost tracker. Open with `muse.read` when implementing any of these;
  model IDs and rates in it are placeholders to verify against current
  provider documentation.
