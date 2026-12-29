# Sse

Bundled reference for the **sse-reconnect-replay-testing** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Test Server-Sent Events (SSE) reconnect, Last-Event-ID replay, duplicate/gap/order defects, cursor expiry, HTTP 204 termination, and frame edge cases locally.

## Where this file is used

- - `neon-functions` (references/sse.md) builds Hono/`ReadableStream` SSE endpoints and Postgres `LISTEN/NOTIFY` fan-out, noting that replay must be implemented separately without providing a reconnect/replay test harness.

## Guidance

Apply the sse-reconnect-replay-testing workflow from `SKILL.md` to the **sse** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Overview
- When to Use
- Prerequisites
- How It Works
- Examples
- Limitations
- Safety and Side Effects
- Sources and related skills

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
