# AI Assistant Code Patterns

Reference skeletons for `implementation-playbook.md`. These are scaffolding, not a runnable project: model loading, providers, stores, and helper methods (`preprocess`, `load_model`, `resolve_entity`, state machine, policy, template/personality loaders, and similar) are undefined and must be implemented or replaced for the chosen stack. Example constants are starting points to tune, not production values.

## Conversation context

```python
from typing import Dict, List, Optional, Any
from dataclasses import dataclass
from datetime import datetime
import asyncio
import json

@dataclass
class ConversationContext:
    user_id: str
    session_id: str
    messages: List[Dict[str, Any]]
    user_profile: Dict[str, Any]
    conversation_state: Dict[str, Any]
    metadata: Dict[str, Any]
```

## Intent classification

Multi-intent detection with a confidence threshold (default `0.65`), per-intent parameters, and a clarification flag when more than one intent passes.

```python
class IntentClassifier:
    def __init__(self, model_path: str, *, config: Optional[Dict[str, Any]] = None):
        self.model = self.load_model(model_path)
        self.intents = self.load_intent_schema()
        self.config = {"threshold": 0.65, **(config or {})}

    async def classify(self, text: str) -> Dict[str, Any]:
        processed = self.preprocess(text)
        predictions = await self.model.predict(processed)
        intents = sorted(
            ({"name": intent, "confidence": confidence,
              "parameters": self.extract_parameters(text, intent)}
             for intent, confidence in predictions
             if confidence > self.config["threshold"]),
            key=lambda item: item["confidence"], reverse=True)
        return {
            "intents": intents,
            "primary_intent": intents[0] if intents else None,
            "requires_clarification": len(intents) > 1,
        }
```

## Dialog manager

State machine plus policy: read state, select an action from state + NLU result + context, execute it, transition state.

```python
class DialogManager:
    def __init__(self):
        self.state_machine = ConversationStateMachine()
        self.policy_network = DialogPolicy()

    async def process_turn(self, context, nlu_result):
        current_state = self.state_machine.get_state(context)
        action = await self.policy_network.select_action(
            current_state, nlu_result, context)
        result = await self.execute_action(action, context)
        new_state = self.state_machine.transition(current_state, action, result)
        return {"action": action, "new_state": new_state, "response_data": result}

    async def execute_action(self, action: str, context):
        handlers = {
            "greet": self.handle_greeting,
            "provide_info": self.handle_information_request,
            "clarify": self.handle_clarification,
            "confirm": self.handle_confirmation,
            "execute_task": self.handle_task_execution,
            "end_conversation": self.handle_conversation_end,
        }
        return await handlers.get(action, self.handle_unknown)(context)
```

## NLP pipeline

Tokenize and embed once, then run intent, entities, sentiment, language, and spelling in parallel. Intent is hierarchical (primary + sub-intents, all scores kept); entities are linked/resolved with alternatives.

```python
class NLPPipeline:
    def __init__(self):
        self.tokenizer = self._initialize_tokenizer()
        self.embedder = self._initialize_embedder()
        self.models = self._load_models()

    async def process_message(self, message: str, context):
        tokens = self.tokenizer.tokenize(message)
        embeddings = await self.embedder.embed(tokens)
        intent, entities, sentiment, language, corrections = await asyncio.gather(
            self.detect_intent(embeddings),
            self.extract_entities(tokens, embeddings),
            self.analyze_sentiment(embeddings),
            self.detect_language(tokens),
            self.check_spelling(tokens),
        )
        return {"intent": intent, "entities": entities, "sentiment": sentiment,
                "language": language, "corrections": corrections,
                "original_message": message, "processed_tokens": tokens}

    async def detect_intent(self, embeddings):
        scores = await self.models["intent_classifier"].predict(embeddings)
        primary = self.get_primary_intent(scores)
        return {"primary": primary,
                "secondary": self.get_sub_intents(primary, embeddings),
                "confidence": max(scores.values(), default=0.0),
                "all_scores": scores}

    async def extract_entities(self, tokens, embeddings):
        resolved = []
        for entity in self.models["ner"].extract(tokens, embeddings):
            link = self.resolve_entity(entity)
            resolved.append({"text": entity["text"], "type": entity["type"],
                             "resolved_value": link["value"],
                             "confidence": link["confidence"],
                             "alternatives": link.get("alternatives", [])})
        return resolved

    def build_semantic_understanding(self, nlu_result, context):
        return {"user_goal": self.infer_user_goal(nlu_result, context),
                "required_information": self.identify_missing_info(nlu_result),
                "constraints": self.extract_constraints(nlu_result),
                "preferences": self.extract_preferences(nlu_result, context)}
```

## Conversation flows

Flows are node lists. Greeting: triggers `hello`/`hi`/`greetings`, personalized greeting, then "How can I assist you today?" expecting `request_help`/`ask_question`, 30-second timeout falling back to offering suggestions. Task completion: understand (extract task type + parameters) → validate requirements → slot-fill missing info → confirm summary → execute, or clarify on denial.

```python
class ConversationFlowEngine:
    def __init__(self):
        self.flows = self._load_conversation_flows()
        self.state_tracker = StateTracker()

    async def execute_flow(self, flow_id: str, context):
        flow = self.flows[flow_id]
        current_node = flow["nodes"][0]
        while current_node:
            result = await self.execute_node(current_node, context)
            if result.get("user_input"):
                next_id = self.determine_next_node(
                    current_node, result["user_input"], context)
            else:
                next_id = current_node.get("next")
            current_node = self.get_node(flow, next_id)
            context.conversation_state.update(result.get("state_updates", {}))
        return context
```

Node types used: `response`, `question` (with `expected_intents`, `timeout`, `timeout_action`), `nlu_processing` (with `extract`), `validation` (with `on_success`/`on_missing`), `slot_filling` (slots + prompts), `confirmation` (with `on_confirm`/`on_deny`). `get_node` must return `None` for a missing or absent next id, which ends the loop; validate flow definitions at load time so a typo'd node id fails fast instead of ending the conversation silently.

## Response generation

Choose template, LLM, or hybrid per intent; then apply personality/tone and validate. Templates select a variant and substitute `{key}` slots, with a fallback response when no template exists. The LLM prompt carries personality description, the last 5 messages, intent, and data as JSON; example generation parameters are temperature by intent, `max_tokens: 150`, stop sequences `\n\n`, `User:`, `Human:`.

```python
class ResponseGenerator:
    def __init__(self, llm_client=None):
        self.llm = llm_client
        self.templates = self._load_response_templates()
        self.personality = self._load_personality_config()

    async def generate_response(self, intent, context, data):
        if self.should_use_template(intent):
            response = self.generate_from_template(intent, data)
        elif self.should_use_llm(intent, context):
            response = await self.generate_with_llm(intent, context, data)
        else:
            response = self.generate_hybrid_response(intent, context, data)
        response = self.apply_personality(response, context)
        return self.validate_response(response, context)

    async def generate_with_llm(self, intent, context, data):
        prompt = self.build_llm_prompt(intent, context, data)
        response = await self.llm.generate(
            prompt, temperature=self.get_temperature(intent),
            max_tokens=150, stop_sequences=["\n\n", "User:", "Human:"])
        return self.post_process_llm_response(response)

    def build_llm_prompt(self, intent, context, data):
        return f"""You are a helpful AI assistant with the following characteristics:
{self.personality.get('description', '')}

Conversation history:
{self.format_conversation_history(context.messages[-5:])}

User intent: {intent}
Relevant data: {json.dumps(data, indent=2)}

Generate a helpful, concise response that addresses the user's intent, uses
the provided data appropriately, maintains conversation continuity, and
follows the personality guidelines.

Response:"""

    def generate_from_template(self, intent, data):
        template = self.templates.get(intent)
        if not template:
            return self.get_fallback_response()
        response = self.select_template_variant(template, data)
        for key, value in data.items():
            response = response.replace(f"{{{key}}}", str(value))
        return response

    def apply_personality(self, response, context):
        if self.personality.get("friendly"):
            response = self.add_friendly_markers(response)
        if self.personality.get("professional"):
            response = self.ensure_professional_tone(response)
        if context.user_profile.get("prefers_brief"):
            response = self.make_concise(response)
        return response
```

## Context management and entity state

Short-term, long-term, and working memory. Each turn: append the timestamped user message, resolve pronoun and temporal references against context, update working memory, detect and handle topic shifts, update entity state, prune past `max_context_length`.

```python
class ContextManager:
    def __init__(self, config):
        self.config = config
        self.short_term_memory = ShortTermMemory()
        self.long_term_memory = LongTermMemory()
        self.working_memory = WorkingMemory()

    async def manage_context(self, new_input, current_context):
        current_context.messages.append({
            "role": "user", "content": new_input["message"],
            "timestamp": datetime.now(),
            "metadata": new_input.get("metadata", {})})
        resolved = await self.resolve_references(new_input, current_context)
        self.working_memory.update(resolved, current_context)
        topic_shift = self.detect_topic_shift(resolved, current_context)
        if topic_shift:
            current_context = self.handle_topic_shift(topic_shift, current_context)
        current_context = self.update_entity_state(resolved, current_context)
        if len(current_context.messages) > self.config["max_context_length"]:
            current_context = self.prune_context(current_context)
        return current_context
```

`resolve_references` rewrites the message in place as `resolved_message`: each pronoun is replaced by its referent from context, each temporal reference by its resolved time.

```python
class EntityStateTracker:
    def __init__(self):
        self.entities = {}

    def update_entity(self, entity_id: str, updates):
        entity = self.entities.setdefault(
            entity_id, {"id": entity_id, "type": updates.get("type"),
                        "attributes": {}, "history": []})
        entity["history"].append({"timestamp": datetime.now(), "updates": updates})
        entity["attributes"].update(updates)

    def get_entity_state(self, entity_id: str):
        return self.entities.get(entity_id)

    def query_entities(self, entity_type=None, **filters):
        return [e for e in self.entities.values()
                if (entity_type is None or e["type"] == entity_type)
                and all(e["attributes"].get(k) == v for k, v in filters.items())]
```

## LLM integration and function calling

Providers: OpenAI, Anthropic, local. Setup returns provider, capabilities, and rate limits. A rate-limit error switches to a fallback provider; an invalid response goes to invalid-response handling; other errors fall back to a cached or default response (never silently for a safety-critical operation — see the playbook guardrails).

```python
class LLMIntegrationLayer:
    def __init__(self):
        self.providers = {"openai": OpenAIProvider(),
                          "anthropic": AnthropicProvider(),
                          "local": LocalLLMProvider()}
        self.current_provider = None

    async def setup_llm_integration(self, provider: str, config):
        self.current_provider = self.providers[provider]
        await self.current_provider.initialize(config)
        return {"provider": provider,
                "capabilities": self.current_provider.get_capabilities(),
                "rate_limits": self.current_provider.get_rate_limits()}

    async def generate_completion(self, prompt, system_prompt=None, **kwargs):
        try:
            response = await self.current_provider.complete(
                prompt=prompt, system_prompt=system_prompt, **kwargs)
            if self.is_valid_response(response):
                return response
            return await self.handle_invalid_response(prompt, response)
        except RateLimitError:
            return await self.use_fallback_provider(prompt, system_prompt, **kwargs)
        except Exception:
            # Log the error with provider and request context here;
            # a silent fallback hides outages and programming errors.
            return self.get_cached_response(prompt) or self.get_default_response()
```

Function calling: register name, handler, description, and parameter schema; reject unknown functions, validate arguments before execution, and return the result with the function name for the LLM to continue. Registered handlers must be async and authorized; intent confidence is not authorization.

```python
class FunctionCallingInterface:
    def __init__(self):
        self.functions = {}

    def register_function(self, name, func, description, parameters):
        self.functions[name] = {"function": func, "description": description,
                                "parameters": parameters}

    async def process_function_call(self, llm_response):
        if "function_call" not in llm_response:
            return llm_response
        name = llm_response["function_call"]["name"]
        if name not in self.functions:
            return {"error": f"Unknown function: {name}"}
        validated_args = self.validate_arguments(
            name, llm_response["function_call"]["arguments"])
        result = await self.functions[name]["function"](**validated_args)
        return {"function_result": result, "function_name": name}
```
