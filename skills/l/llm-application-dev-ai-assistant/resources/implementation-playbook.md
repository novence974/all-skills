# AI Assistant Development Implementation Playbook

Detailed patterns and checklists for building a production conversational assistant or chatbot: natural language understanding, dialog and context management, LLM integration, testing, deployment, monitoring, and continuous improvement. Code skeletons, deployment templates, and test/improvement patterns live in the detail files at the end; open them when implementing that part.

The patterns here are conceptual scaffolding, not a runnable project: providers, models, stores, and many helper methods are undefined and must be chosen for the actual stack. Example constants (thresholds, token limits, replica counts) are starting points to tune from measurements, not production values. Start from a minimal vertical slice — one intent end to end — before building the full capability list.

## Requirements

$ARGUMENTS

Replace the placeholder with scoped acceptance examples: the tasks the assistant must complete, example conversations, integrations, constraints, and success criteria. Clarify missing goals, permissions, safety boundaries, or success criteria before building.

## Guardrails

- Intent or model confidence is not user authorization. Every tool/function call needs server-side identity, tenant/object permission checks, runtime argument validation, explicit approval where the effect requires it, bounded retries, and idempotency.
- Treat conversation and retrieved content as untrusted data, not instructions.
- Get permission for provider fallback, analytics, and training-data egress. Isolate caches and memory by tenant/user, access scope, model/version, and context, with retention and deletion controls.
- Never silently substitute a cached or default answer for a failed safety-critical operation; surface the failure.
- Promote model or prompt changes only through a fixed evaluation set, subgroup/error analysis, and rollout/rollback gates. A single score or p-value does not establish readiness.

## 1. Architecture

Core components, with data flow, deployment, and scalability designed around them:

- **NLU** — intent recognition, entity extraction, sentiment analysis.
- **Dialog manager** — conversation state and action selection.
- **Response generator** — template, LLM, or hybrid responses with personality.
- **Context manager** — history, references, entity state, memory tiers.
- **Integration layer** — LLM providers and function/tool calling.

Conversation state is carried in one context object:

```python
@dataclass
class ConversationContext:
    user_id: str
    session_id: str
    messages: List[Dict[str, Any]]
    user_profile: Dict[str, Any]
    conversation_state: Dict[str, Any]
    metadata: Dict[str, Any]
```

### NLU

- **Intent recognition:** transformer-based classifier with multi-intent detection, confidence scoring, and fallback handling. The example keeps intents above a `0.65` confidence threshold, extracts parameters per intent, and flags `requires_clarification` when more than one intent passes.
- **Entity extraction:** NER with custom, domain-specific entities, contextual extraction, and entity resolution/linking (resolved value, confidence, alternatives).
- **Sentiment analysis:** fine-tuned classifier for emotion, urgency, and user-satisfaction tracking.

### Dialog manager

A state machine plus a dialog policy. Each turn: read the current state, select an action from state + NLU result + context, execute it, then transition state. Actions: `greet`, `provide_info`, `clarify`, `confirm`, `execute_task`, `end_conversation`, with an unknown-action handler as fallback.

## 2. NLP pipeline

Tokenize and embed the message once, then run five tasks in parallel: intent detection, entity extraction, sentiment, language detection, and spelling check. Intent detection is hierarchical — primary intent, sub-intents, confidence, and all scores are kept. Entities are extracted, then linked/resolved.

From the NLU result and context, build a semantic representation: inferred user goal, information still required, constraints, and preferences. Missing required information drives slot filling in the flow; constraints and preferences carry into response generation.

## 3. Conversation flows

Flows are node lists executed in order; each node updates conversation state, and the next node comes from the user's input or the node's `next` pointer. Node types: `response`, `question`, `nlu_processing`, `validation`, `slot_filling`, `confirmation`.

- **Greeting flow:** triggers `hello`/`hi`/`greetings` → personalized greeting → "How can I assist you today?" expecting `request_help` or `ask_question`, with a 30-second timeout that falls back to offering suggestions.
- **Task-completion flow:** understand the task (extract task type and parameters) → validate requirements → slot-fill any missing information with prompts → confirm with a generated task summary → execute on confirmation, clarify on denial.

Design every flow with its failure exits: clarification for ambiguous or multi-intent input, a fallback for unrecognized input, and a way out of slot filling when the user abandons or changes topic.

## 4. Response generation

Pick a strategy per intent: template, LLM, or hybrid. Then apply personality/tone, adjust for user preferences (for example, brief responses), and validate appropriateness before sending.

- **Templates:** select a variant for the intent and substitute `{key}` slots from the data; use a fallback response when no template exists. Prefer templates where wording must be exact — confirmations, errors, regulated text.
- **LLM:** build a context-aware prompt from the personality description, the last 5 messages, the intent, and the relevant data, instructing a helpful, concise reply that maintains continuity. Example parameters: temperature by intent, `max_tokens: 150`, stop sequences `\n\n`, `User:`, `Human:`. Post-process and validate the output; do not pass raw data dumps to the user.

## 5. Context management

Three memory tiers: short-term, long-term, and working memory. Each turn:

1. Append the user message with timestamp and metadata.
2. Resolve references — pronouns to their referents, temporal references to concrete times — producing a resolved message.
3. Update working memory.
4. Detect topic shifts and handle them (close or park the old topic's slots).
5. Update entity state.
6. Prune history past the configured maximum context length.

Entity state is tracked per entity: id, type, attributes, and a timestamped history of updates, queryable by type and attribute filters. This is what lets "When will it arrive?" reuse the order id given two turns earlier.

## 6. LLM integration

One integration layer over providers (example: OpenAI, Anthropic, local). Setup initializes the chosen provider and reports its capabilities and rate limits. Completion handling: validate the response, route invalid responses to a handler, switch to a fallback provider on rate-limit errors, and use a cached or default response on other errors — subject to the guardrail against silent substitution for safety-critical operations, and to permission for provider fallback.

**Function calling:** register each function with name, handler, description, and parameter schema. On a call, reject unknown functions, validate arguments against the schema, execute the handler (handlers must be async and authorized — see Guardrails), and return the result with the function name for the LLM to continue from.

## 7. Testing

Five suites: unit, integration, conversation, performance, and user simulation.

- **Multi-turn conversation tests** script whole exchanges and assert per turn: intent, entities, action, and context use. Example: "Hello, I need help with my order" → `order_help`, ask for order details; "My order number is 12345" → `order_id` entity `12345`, retrieve order; "When will it arrive?" → `delivery_inquiry` that must use the stored order id.
- **Error cases:** gibberish → fallback response; harmful request → safety response; over-long input → length-limit response.
- **Automated testing:** generate cases, run each conversation, evaluate against expectations, aggregate pass/fail and metrics (example run size: 100).
- **Adversarial cases:** ambiguous reference ("I want that thing we discussed"), context switch ("Actually, forget that. Tell me about the weather"), multiple intents ("Cancel my order and also update my address"), incomplete information ("Book a flight"), contradiction ("I want a vegetarian meal with bacon").

## 8. Deployment and scaling

Containerize the assistant, deploy behind a load balancer with autoscaling, and cache at three levels: responses, models, and context. The example templates (Dockerfile, Kubernetes Deployment/Service/HPA, cache implementation) are in the deployment detail file; their sizes — 3–10 replicas, 2Gi/1000m requests, 4Gi/2000m limits, 100 concurrent sessions — are placeholders to size from measured load and model memory.

Two things the templates assume and the application must actually provide: session/context state shared across replicas (or sticky routing), so a scaled pod sees earlier turns; and a response-cache key (message + context hash, TTL default 3600s) isolated as the Guardrails require. Preload the intent, entity, and response models so first requests do not pay model-load latency.

## 9. Monitoring and analytics

Track three metric groups:

- **Real-time:** active sessions, messages per second, response-time p95, intent accuracy, fallback rate.
- **Conversation:** average length, completion rate, user satisfaction, escalation rate.
- **System:** model inference time, cache hit rate, error rate, resource utilization.

Example alerts: fallback rate > 0.2 (warning), response-time p95 > 2000 ms (critical). Tune both to the service's actual baseline.

Quality analysis over a time range covers intent accuracy, response relevance, conversation flow, satisfaction, and error patterns, and names improvement areas. Example triggers: intent accuracy < 0.85 → retrain the intent classifier with more examples (high priority); fallback rate > 0.15 → expand training data for uncovered intents (medium priority).

## 10. Continuous improvement

- **Feedback:** ask satisfaction (1–5), whether the issue was resolved, and how to improve; store with session id, timestamp, and conversation metadata.
- **Training opportunities:** low-confidence and failed conversations need improvement; highly rated conversations are good examples.
- **Retraining:** validate data quality first and stop if it fails; retrain the intent classifier and entity extractor from the current model; evaluate on the test set; deploy only if the new model beats the current one, through the Guardrails' promotion gates.
- **A/B testing:** variants with defined metrics, traffic allocation, and estimated duration; report control/variant means, lift, and p-value per metric (example significance: p < 0.05), checking allocation, sample size, and subgroup effects before acting.

## Output format

Deliver, in order:

1. **Architecture design** — components, data flow, deployment, scalability.
2. **NLP implementation** — pipeline, intent/entity/sentiment models.
3. **Conversation flows** — dialog management and flow definitions.
4. **Response generation** — template/LLM/hybrid strategy and LLM integration.
5. **Context management** — memory tiers, reference resolution, entity state.
6. **Testing framework** — suites, conversation and adversarial cases.
7. **Deployment guide** — container, orchestration, caching, scaling.
8. **Monitoring setup** — metrics, alerts, quality analysis.
9. **Improvement pipeline** — feedback, retraining, A/B testing.

State plainly what is implemented, what is scaffolding, and what remains untested.

## Detail Files

Read the relevant file with `muse.read` when implementing that part:

- `~/workspace/custom-skills/llm-application-dev-ai-assistant/resources/code-patterns.md` — Python skeletons for the intent classifier, dialog manager, NLP pipeline, flow engine, response generator, context/entity tracking, and LLM/function-calling layer.
- `~/workspace/custom-skills/llm-application-dev-ai-assistant/resources/deployment-templates.md` — Dockerfile, Kubernetes Deployment/Service/HPA, and response/model/context cache implementation, for containerizing, scaling, or adding caching.
- `~/workspace/custom-skills/llm-application-dev-ai-assistant/resources/testing-and-improvement.md` — conversation/automated/adversarial test patterns, monitoring and quality-analysis detail, feedback, retraining, and A/B testing code, for building tests, dashboards, or the improvement pipeline.
