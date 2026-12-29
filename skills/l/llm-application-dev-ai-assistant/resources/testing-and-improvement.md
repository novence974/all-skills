# AI Assistant Testing, Analytics, and Improvement

Reference patterns for `implementation-playbook.md`. Helpers (test-case generation, evaluation, conversation fetching, training) are undefined scaffolding. Use a fixed evaluation set with subgroup/error analysis and rollout/rollback gates before promoting a change; a single score or p-value threshold does not establish readiness or causal improvement.

## Test suites

Five suites: unit, integration, conversation (multi-turn), performance, and user simulation.

Multi-turn conversation test — each turn asserts intent, entities, action, and context use:

```python
class ConversationTest:
    async def test_multi_turn_conversation(self):
        assistant = AIAssistant()
        context = ConversationContext(
            user_id="test_user", session_id="test_session", messages=[],
            user_profile={}, conversation_state={}, metadata={})
        conversation = [
            {"user": "Hello, I need help with my order",
             "expected_intent": "order_help",
             "expected_action": "ask_order_details"},
            {"user": "My order number is 12345",
             "expected_entities": [{"type": "order_id", "value": "12345"}],
             "expected_action": "retrieve_order"},
            {"user": "When will it arrive?",
             "expected_intent": "delivery_inquiry",
             "should_use_context": True},
        ]
        for turn in conversation:
            response = await assistant.process_message(turn["user"], context)
            if "expected_intent" in turn:
                assert response["intent"] == turn["expected_intent"]
            if "expected_entities" in turn:
                self.validate_entities(response["entities"],
                                       turn["expected_entities"])
            if "expected_action" in turn:
                assert response["action"] == turn["expected_action"]
            if turn.get("should_use_context"):
                assert "order_id" in response["context_used"]
```

Error-handling cases: gibberish input (`askdjfkajsdf`) → fallback response; a harmful request → safety response; an over-long input (`"Tell me about " + "x" * 1000`) → length-limit response. Write the harmful case as a real disallowed request appropriate to the domain, not a placeholder.

## Automated and adversarial testing

Generate cases, run each conversation, evaluate against expectations, and aggregate pass/fail plus metrics. Default run size in the example is 100.

```python
class AutomatedConversationTester:
    def __init__(self):
        self.test_generator = TestCaseGenerator()
        self.evaluator = ResponseEvaluator()

    async def run_automated_tests(self, num_tests: int = 100):
        results = {"total_tests": num_tests, "passed": 0,
                   "failed": 0, "metrics": {}}
        for _ in range(num_tests):
            test_case = self.test_generator.generate()
            conversation_log = await self.run_conversation(test_case)
            evaluation = self.evaluator.evaluate(
                conversation_log, test_case["expectations"])
            results["passed" if evaluation["passed"] else "failed"] += 1
            self.update_metrics(results["metrics"], evaluation["metrics"])
        return results
```

Adversarial cases to include:

- Ambiguous reference: "I want that thing we discussed"
- Context switch: "Actually, forget that. Tell me about the weather"
- Multiple intents: "Cancel my order and also update my address"
- Incomplete information: "Book a flight"
- Contradiction: "I want a vegetarian meal with bacon"

## Monitoring and quality analysis

Dashboard metrics:

- Real-time: active sessions (gauge), messages per second (counter), response time p95 (histogram), intent accuracy (gauge), fallback rate (gauge)
- Conversation: average length, completion rate, user satisfaction, escalation rate (gauges)
- System: model inference time (histogram), cache hit rate (gauge), error rate (counter), resource utilization (gauge)

Example alerts: fallback rate > 0.2 (warning); response time p95 > 2000 ms (critical).

Quality analysis over a time range covers intent accuracy, response relevance, conversation flow, user satisfaction, and error patterns, then names improvement areas. Example triggers: intent accuracy < 0.85 → retrain the intent classifier with more examples (high priority); fallback rate > 0.15 → expand training data for uncovered intents (medium priority).

```python
class ConversationQualityAnalyzer:
    def analyze_conversations(self, time_range: str):
        conversations = self.fetch_conversations(time_range)
        metrics = {
            "intent_recognition": self.analyze_intent_accuracy(conversations),
            "response_relevance": self.analyze_response_relevance(conversations),
            "conversation_flow": self.analyze_conversation_flow(conversations),
            "user_satisfaction": self.analyze_satisfaction(conversations),
            "error_patterns": self.identify_error_patterns(conversations),
        }
        return self.generate_quality_report(metrics)
```

## Feedback and training data

Ask "How satisfied were you with this conversation? (1-5)", "Was your issue resolved?", and "How could we improve?", and store the answers with session ID, timestamp, and conversation metadata. Training opportunities: low-confidence and failed conversations need improvement; highly rated conversations are good examples. Get permission before using conversations for analytics or training egress, and apply retention/deletion controls.

## Retraining

Validate data quality first and stop if it fails. Retrain the intent classifier and entity extractor from the current model as base, evaluate the new version on the test set, and deploy only if it beats the current model's performance.

```python
class ModelRetrainer:
    async def retrain_models(self, new_data):
        training_data = self.prepare_training_data(new_data)
        validation = self.validate_training_data(training_data)
        if not validation["passed"]:
            return {"error": "Data quality check failed",
                    "issues": validation["issues"]}
        models_to_retrain = ["intent_classifier", "entity_extractor"]
        models_updated = []
        for model_name in models_to_retrain:
            current_model = self.load_model(model_name)
            new_model = await self.train_model(
                model_name, training_data, base_model=current_model)
            evaluation = await self.evaluate_model(
                new_model, self.get_test_set())
            if evaluation["performance"] > current_model.performance:
                await self.deploy_model(new_model, model_name)
                models_updated.append(model_name)
        return {"status": "completed", "models_updated": models_updated}
```

## A/B testing

A test has a name, variants, metrics, calculated traffic allocation, and estimated duration. Analysis reports control and variant means, lift, and p-value per metric, with significance at p < 0.05 in the example. Check allocation, sample size, and subgroup effects before acting on a significant result.

```python
class ABTestingFramework:
    def create_ab_test(self, test_name, variants, metrics):
        test = {"id": generate_test_id(), "name": test_name,
                "variants": variants, "metrics": metrics,
                "allocation": self.calculate_traffic_allocation(variants),
                "duration": self.estimate_test_duration(metrics)}
        self.deploy_test(test)
        return test

    async def analyze_test_results(self, test_id: str):
        data = await self.collect_test_data(test_id)
        results = {}
        for metric in data["metrics"]:
            analysis = self.statistical_analysis(
                data["control"][metric], data["variant"][metric])
            results[metric] = {
                "control_mean": analysis["control_mean"],
                "variant_mean": analysis["variant_mean"],
                "lift": analysis["lift"],
                "p_value": analysis["p_value"],
                "significant": analysis["p_value"] < 0.05,
            }
        return results
```
