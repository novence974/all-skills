# AgentPhone — API Reference Detail

Base URL `https://api.agentphone.ai/v1`. Every request sends `Authorization: Bearer YOUR_API_KEY`; send the key only to `api.agentphone.ai`. Schemas, plan limits, and voice IDs are version-dependent — compare the current endpoint documentation at [docs.agentphone.ai](https://docs.agentphone.ai) before use. Example IDs in response shapes are illustrative.

## Account / usage

`GET /v1/usage` — call first to orient: returns `plan` (`name`, `numberLimit`), `numbers` (`used`, `limit`), and `stats` (`messagesLast30d`, `callsLast30d`, `minutesLast30d`).

- `GET /v1/usage/daily?days=7` — daily breakdown.
- `GET /v1/usage/monthly?months=3` — monthly breakdown.

## Agents

### Create — `POST /v1/agents`

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | string | Yes | Agent name |
| `description` | string | No | What the agent does |
| `voiceMode` | `"webhook"` \| `"hosted"` | No | Default `webhook` |
| `systemPrompt` | string | No | Required for `hosted` mode |
| `beginMessage` | string | No | Auto-greeting when a call connects |
| `voice` | string | No | Voice ID from the voices endpoint |

Response: `id` (e.g. `agent_abc123`), `name`, `description`, `voiceMode`, `systemPrompt`, `beginMessage`, `voice` (e.g. `11labs-Brian`, `alloy`), `phoneNumbers` (initially `[]`), `createdAt`.

### List / get / update / delete

- `GET /v1/agents?limit=20` — `limit` 1–100, default 20.
- `GET /v1/agents/AGENT_ID` — agent with its phone numbers and voice configuration.
- `PATCH /v1/agents/AGENT_ID` — only provided fields change; same fields as create, all optional.
- `DELETE /v1/agents/AGENT_ID` — cannot be undone; attached numbers are kept but unassigned. Response: `{success, message, unassignedNumbers: [numberIds]}`. Confirm with the user first.

### Numbers on an agent

- `POST /v1/agents/AGENT_ID/numbers` with `{"numberId": "pn_xyz789"}` (required; take the ID from listing phone numbers) attaches a number.
- `DELETE /v1/agents/AGENT_ID/numbers/NUMBER_ID` detaches it.

### Agent activity

- `GET /v1/agents/AGENT_ID/conversations?limit=20` — SMS conversations for the agent.
- `GET /v1/agents/AGENT_ID/calls?limit=20` — calls for the agent.

### Voices — `GET /v1/agents/voices`

Returns `data[]` with `voiceId`, `name`, `provider`, `gender`. Documented examples: `11labs-Brian` (Brian, elevenlabs, male), `alloy` (Alloy, openai, neutral), `nova` (Nova, openai, female). Use `voiceId` when creating/updating an agent; list voices before setting one.

## Phone numbers

### Buy — `POST /v1/numbers`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `country` | string | No | `"US"` | 2-letter ISO code, `US` or `CA` |
| `areaCode` | string | No | — | 3-digit area code (US/CA only) |
| `agentId` | string | No | — | Attach to an agent immediately |

Response: `id` (e.g. `pn_xyz789`), `phoneNumber` (E.164, e.g. `+14155551234`), `country`, `status` (`active`), `agentId`, `createdAt`. An attached agent can receive inbound calls immediately. Buying spends money — only with the user's explicit authorization for that purchase.

### List / release

- `GET /v1/numbers?limit=20` — `limit` 1–100, default 20. Response `data[]` (`id`, `phoneNumber`, `country`, `status`, `agentId`) plus `total`.
- `DELETE /v1/numbers/NUMBER_ID` — irreversible; the number returns to the carrier pool and cannot be recovered. Always confirm with the user first.

## Voice calls

### Create outbound — `POST /v1/calls`

| Field | Type | Required | Notes |
|---|---|---|---|
| `agentId` | string | Yes | Its first assigned phone number is the caller ID |
| `toNumber` | string | Yes | E.164, e.g. `+15559876543`; confirm destination, never silently prepend a country code |
| `initialGreeting` | string or null | No | Spoken when the recipient answers |
| `voice` | string | No | Default `"Polly.Amy"` |
| `systemPrompt` | string or null | No | When provided, a built-in LLM handles the conversation instead of your webhook |

Response includes `id`, `agentId`, `fromNumber`, `toNumber`, `direction` (`outbound`), `status` (`in-progress`), `startedAt`. The AI holds the conversation autonomously from the prompt; check the transcript after it ends.

### List / get / transcript

- `GET /v1/calls` — query: `limit` (default 20, max 100), `offset` (default 0), `status` (`completed`, `in-progress`, `failed`), `direction` (`inbound`, `outbound`, `web`), `search` (matches `fromNumber` or `toNumber`). Response `data[]` plus `hasMore` and `total`. Each call: `id`, `agentId`, `phoneNumberId`, `phoneNumber`, `fromNumber`, `toNumber`, `direction`, `status`, `startedAt`, `endedAt`, `durationSeconds`, `lastTranscriptSnippet`, `recordingUrl`, `recordingAvailable`.
- `GET /v1/calls/{call_id}` — call details including full `transcripts[]` (`id`, `transcript`, `confidence`, `response`, `createdAt`).
- `GET /v1/calls/CALL_ID/transcript` — `data[]` of transcript entries (`id`, `transcript`, `response` — null for the opening greeting, `confidence`, `createdAt`).
- `GET /v1/numbers/{number_id}/calls?limit=10` — calls for one number.

## Messages & conversations

- `GET /v1/numbers/NUMBER_ID/messages?limit=50` — `limit` 1–200, default 50. Response `data[]` (`id`, `from`, `to`, `body`, `direction`, `status`, `receivedAt`) plus `total`.
- `GET /v1/conversations?limit=20` — `limit` 1–100, default 20. Conversations are threaded SMS exchanges; each unique number pair is one conversation. Items: `id`, `phoneNumber`, `participant`, `messageCount`, `lastMessageAt`, `lastMessagePreview`; plus `total`.
- `GET /v1/conversations/CONVERSATION_ID?messageLimit=50` — conversation with message history; `messageLimit` 1–100, default 50.

## Webhooks — project level

Receives events for all agents unless an agent webhook overrides it.

- `POST /v1/webhooks` — body `url` (required, publicly accessible HTTPS) and `contextLimit` (optional, default 10, range 0–50: recent messages included in payloads). Response: `id`, `url`, `secret` (`whsec_...`), `status` (`active`), `contextLimit`. Save the `secret` in secure storage to verify signatures; never print it.
- `GET /v1/webhooks` — current project webhook.
- `DELETE /v1/webhooks` — removes it; agents with their own webhook are unaffected.
- `GET /v1/webhooks/deliveries/stats?hours=24` — delivery stats.
- `GET /v1/webhooks/deliveries?limit=10` — recent deliveries.
- `POST /v1/webhooks/test` — send a test event to verify the endpoint.

## Webhooks — per agent

When set, that agent's events go to its URL instead of the project webhook; deleting it falls back to the project webhook.

- `POST /v1/agents/AGENT_ID/webhook` — body `url`, `contextLimit` (e.g. 5).
- `GET /v1/agents/AGENT_ID/webhook`
- `DELETE /v1/agents/AGENT_ID/webhook`
- `POST /v1/agents/AGENT_ID/webhook/test`
