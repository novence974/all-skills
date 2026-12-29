# AgentPhone — Webhook Handler Examples

All examples are partial and unsafe to expose as-is. Before use: authenticate the raw webhook body using the provider's current signature contract before JSON parsing, validate the expected project/agent/event schema, cap body/history sizes, and deduplicate deliveries before any side effect. Bind tool access to verified customer identity and resources; a transcript or caller-ID value is not authentication. Apply deadlines, cancellation/disconnect handling, and bounded output; an interim chunk does not extend every provider deadline. Put a configured authenticated/TLS ingress in front of any local listener. The streaming examples read the model name from environment configuration; the tool-calling examples name a specific model — verify or replace model IDs with the provider before use.

The shared pattern: stream an interim acknowledgement immediately → run the LLM/tools → stream the final answer. Without the interim chunk the caller hears dead silence while tools run. Include both `recentHistory` and the current transcript (`data.transcript`) in the model context.

## Streaming handler — Python / FastAPI

```python
from fastapi.responses import StreamingResponse
import json, os
from openai import AsyncOpenAI
from fastapi import FastAPI, Response

app = FastAPI()
client = AsyncOpenAI()

@app.post('/webhook')
async def handle_voice(payload: dict):
    if payload['channel'] != 'voice':
        return Response(status_code=200)

    history = payload.get('recentHistory', [])
    context = "\n".join([
        f"{'Customer' if h['direction'] == 'inbound' else 'Agent'}: {h['content']}"
        for h in history
    ])

    async def generate():
        yield json.dumps({"text": "One moment, let me check.", "interim": True}) + "\n"
        stream = await client.chat.completions.create(
            model=os.environ["OPENAI_MODEL"],
            stream=True,
            messages=[
                {"role": "system", "content": "You are a helpful phone agent."},
                {"role": "user", "content": f"Conversation:\n{context}\nCurrent caller: {payload.get('data', {}).get('transcript', '')}\nRespond."}
            ]
        )
        full = ""
        async for chunk in stream:
            full += chunk.choices[0].delta.content or ""
        yield json.dumps({"text": full}) + "\n"

    return StreamingResponse(generate(), media_type="application/x-ndjson")
```

## Streaming handler — Node.js / Express

```javascript
const OpenAI = require('openai');
const openai = new OpenAI();

app.post('/webhook', express.json(), async (req, res) => {
  if (req.body.channel !== 'voice') return res.status(200).send('OK');

  const history = req.body.recentHistory || [];
  const context = history
    .map(h => `${h.direction === 'inbound' ? 'Customer' : 'Agent'}: ${h.content}`)
    .join('\n');

  res.setHeader('Content-Type', 'application/x-ndjson');
  res.write(JSON.stringify({ text: 'One moment, let me check.', interim: true }) + '\n');

  const stream = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL,
    stream: true,
    messages: [
      { role: 'system', content: 'You are a helpful phone agent.' },
      { role: 'user', content: `Conversation:\n${context}\nCurrent caller: ${req.body.data?.transcript || ''}\nRespond.` }
    ]
  });

  let full = '';
  for await (const chunk of stream) {
    full += chunk.choices[0]?.delta?.content || '';
  }
  res.write(JSON.stringify({ text: full }) + '\n');
  res.end();
});
```

## Tool-calling handler — Python / Flask

Tools are placeholders (`fetch_calendar_events`, `search_order_db`); validate schema, authenticated tenant/resource authorization, and total deadline before dispatching any handler.

```python
from flask import Flask, request, Response
import json, anthropic, os

app = Flask(__name__)
client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

TOOLS = [
    {"name": "get_todays_calendar",
     "description": "Get the user's calendar events for today.",
     "input_schema": {"type": "object", "properties": {}, "required": []}},
    {"name": "search_orders",
     "description": "Look up a customer's recent orders.",
     "input_schema": {"type": "object",
                      "properties": {"query": {"type": "string"}},
                      "required": ["query"]}},
]

TOOL_HANDLERS = {
    "get_todays_calendar": lambda args: fetch_calendar_events(),
    "search_orders": lambda args: search_order_db(args["query"]),
}

def run_tool_call(user_message: str, history: list) -> str:
    messages = [{"role": "user", "content": user_message}]
    for _ in range(5):  # max tool-call iterations
        response = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=256,
            system="You are a helpful phone assistant. Keep responses to 2-3 sentences.",
            tools=TOOLS,
            messages=messages,
        )
        if response.stop_reason == "tool_use":
            messages.append({"role": "assistant", "content": response.content})
            tool_results = []
            for block in response.content:
                if block.type == "tool_use":
                    handler = TOOL_HANDLERS.get(block.name)
                    result = handler(block.input) if handler else "Unknown tool"
                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": result,
                    })
            messages.append({"role": "user", "content": tool_results})
        else:
            return " ".join(b.text for b in response.content if hasattr(b, "text"))
    return "Sorry, I'm having trouble processing that."

@app.post("/webhook")
def webhook():
    payload = request.json
    if payload.get("channel") != "voice":
        return "OK", 200
    transcript = payload["data"].get("transcript", "")
    history = payload.get("recentHistory", [])

    def generate():
        yield json.dumps({"text": "Let me check on that.", "interim": True}) + "\n"
        try:
            answer = run_tool_call(transcript, history)
        except Exception:
            answer = "Sorry, I ran into a problem. Could you try again?"
        yield json.dumps({"text": answer}) + "\n"

    return Response(generate(), content_type="application/x-ndjson")
```

## Tool-calling handler — Node.js / Express

```javascript
const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");

const app = express();
app.use(express.json());
const client = new Anthropic();

const tools = [
  { name: "get_todays_calendar",
    description: "Get the user's calendar events for today.",
    input_schema: { type: "object", properties: {}, required: [] } },
  { name: "search_orders",
    description: "Look up a customer's recent orders.",
    input_schema: { type: "object",
                    properties: { query: { type: "string" } },
                    required: ["query"] } },
];

const toolHandlers = {
  get_todays_calendar: (args) => fetchCalendarEvents(),
  search_orders: (args) => searchOrderDb(args.query),
};

async function runToolCall(userMessage) {
  const messages = [{ role: "user", content: userMessage }];
  for (let i = 0; i < 5; i++) {
    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 256,
      system: "You are a helpful phone assistant. Keep responses to 2-3 sentences.",
      tools,
      messages,
    });
    if (response.stop_reason === "tool_use") {
      messages.push({ role: "assistant", content: response.content });
      const toolResults = [];
      for (const block of response.content) {
        if (block.type === "tool_use") {
          // Validate schema and authenticated tenant/resource authorization first.
          const handler = toolHandlers[block.name];
          const result = handler ? await handler(block.input) : "Unknown tool";
          toolResults.push({ type: "tool_result", tool_use_id: block.id, content: result });
        }
      }
      messages.push({ role: "user", content: toolResults });
    } else {
      return response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join(" ");
    }
  }
  return "Sorry, I'm having trouble processing that.";
}

app.post("/webhook", async (req, res) => {
  if (req.body.channel !== "voice") return res.status(200).send("OK");
  const transcript = req.body.data?.transcript || "";

  res.setHeader("Content-Type", "application/x-ndjson");
  res.write(JSON.stringify({ text: "Let me check on that.", interim: true }) + "\n");
  try {
    const answer = await runToolCall(transcript);
    res.write(JSON.stringify({ text: answer }) + "\n");
  } catch (err) {
    res.write(JSON.stringify({ text: "Sorry, I ran into a problem." }) + "\n");
  }
  res.end();
});

app.listen(3000, '127.0.0.1'); // put a configured authenticated/TLS ingress in front
```
