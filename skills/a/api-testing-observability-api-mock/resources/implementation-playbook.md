# API Mocking Implementation Playbook

This file contains a complete pure fixture resolver, then summaries of architectural sketches held in the detail files at the end. The larger server classes in those sketches depend on unbundled route/state/scenario/validation helpers; they are design material, not a runnable mock framework. Do not claim they ran or that their missing helpers passed. Use an existing project-local mocking library or implement and test those dependencies before adapting them.

Before building: clarify the API contract, auth flows, error shapes, and latency expectations; define routes, scenarios, and state transitions before generating responses; prefer deterministic fixtures with optional, seeded randomness. Never reuse production secrets or real customer data in mocks, and label mock endpoints clearly so they are not used by accident.

## Complete local fixture example

This standard-library example resolves only declared scenarios, performs no network calls, and returns a copy so a test cannot contaminate another test's fixture. Real provider contract validation remains separate.

```python
from copy import deepcopy

FIXTURES = {
    ("GET", "/users/example", "success"): {"status": 200, "body": {"id": "example"}},
    ("GET", "/users/example", "unavailable"): {"status": 503, "body": {"error": "unavailable"}},
}

def resolve_fixture(method, path, scenario):
    key = (method.upper(), path, scenario)
    if key not in FIXTURES:
        raise KeyError("Undeclared fixture route/scenario")
    return deepcopy(FIXTURES[key])
```

Undeclared route/scenario raising, rather than falling back to a default success, is the point: a typo in a test fails loudly instead of silently passing against the wrong fixture.

## 1. Mock server setup

The sketch is a FastAPI app (`MockAPIServer`) with three middleware layers and one catch-all route:

- **Labelling:** every response gets `X-Mock-Server: true` and `X-Mock-Scenario: <current scenario>`.
- **Latency:** sleep `_calculate_latency(path) / 1000` seconds before handling.
- **Request tracking:** record method, path, timestamp, and header *names* only, excluding `authorization`, `cookie`, and `x-api-key`. Never record credential values.
- **Routing:** `/{path:path}` for GET/POST/PUT/DELETE/PATCH; no matching mock returns `404 {"error": "No mock found for this endpoint"}`. Conditional responses are checked in order before the default response; a response template defaults to status 200 with its headers/body, then optional transformations apply.

Undefined in the sketch: `StateManager`, `_load_mock_definitions`, `_find_matching_mock`, `_calculate_latency`, `_evaluate_condition`, `_process_response_body`, `_apply_transformations` (`ScenarioManager` is sketched in §4).

## 2. Request/response stubbing

A stub carries `id`, `method`, `path`, `matchers`, `response`, `priority` (default 0), `times` (default -1 = unlimited; 0 means exhausted/invalid), `delay` (default 0), and `scenario` (default `'default'`). Matchers cover `path_params`, `query_params`, `headers`, and `body` (`body_match_type` default `'exact'`). Matching checks method, path, every matcher, and remaining `times`; among candidates the highest priority wins.

For stateful behaviour, a dynamic stub pairs a response generator with a state modifier callback: the modifier updates state (e.g. incrementing `request_count`), the generator builds the response from request + state (e.g. name lookup by `user_id`). Its request record follows the same header rule as §1 and reads a JSON body only for POST/PUT. Trap: the sketched usage reads `req['path_params']['user_id']`, but `process_request` never populates `path_params`; add it before adapting.

## 3. Dynamic data generation

Schema-driven generation (`MockDataGenerator`, Faker-backed): `$ref` resolves to another schema, other `$`-keys are skipped, a list schema yields 1–10 items, a field may name a custom `generator` or an `enum` (random choice), and types dispatch over string/number/integer/boolean/array/object. String formats map to Faker: email, name, first/last name, phone, address, URL, UUID, date, datetime, password; a `pattern` is honoured, otherwise text of `minLength`–`maxLength` (defaults 5–20). Seed the RNG/Faker instance when a test must be reproducible — the sketch does not.

Reusable templates sketched: `user` (UUID id, username, email, profile with first/last name, avatar URL, bio ≤200 chars, `createdAt`, status enum `active`/`inactive`/`suspended`) and `product` (UUID, name, description ≤500, price 0.01–9999.99, category enum, `inStock`, rating 0–5). Relational generation creates primary entities first with ids `{entity}_{i}`, then links them so references stay valid: one-to-many attaches 1–5 target ids, many-to-one attaches one source id.

## 4. Mock scenarios

A scenario definition holds `name`, `description`, `initial_state`, `stubs`, `sequences`, and `conditions`; the manager starts on `'default'`. Three canned scenarios:

- **happy_path:** login returns 200 with a placeholder token and user; `GET /api/users/{id}` returns a test user whose id is the literal placeholder `'{id}'` — no substitution logic is sketched.
- **error_scenario:** a rate-limiting sequence returns 200 five times, then 429 `Rate limit exceeded` ten times; login with `locked_user` returns 423 `Account locked`.
- **degraded_performance:** `/api/*` delayed 5000 ms, still 200.

A sequence executor tracks step + count per sequence, advances after the step's `repeat` (default 1), and wraps modulo the step count — so sequences cycle forever unless the test resets state. Stateful scenarios (sketched as a shopping cart) declare `initial_state` plus handlers: `POST /api/cart/items` modifies state and returns 201, `GET /api/cart` reads state and returns items + total. Reset scenario state between tests or counts and carts leak across them.

## 5. Contract testing

Load an OpenAPI/AsyncAPI YAML contract keyed by `info.title`, parse endpoints and schemas, and generate one mock per path/method with a response per declared status code; a `requestBody` becomes a request validator. Validation of an actual response: the status must be declared (or a `default` response exist) or it is an `unexpected_status` error; then headers are checked, then the JSON body against its schema (jsonschema `validate`, errors carrying type, JSON path, and message). Valid means zero errors. The sketch omits the `yaml`/`validate`/`ValidationError` imports and all parsing helpers. A mock passing its own contract check is not provider contract validation — keep that separate, as with the fixture example.

## 6. Performance simulation

A performance profile defaults to latency 10–100 ms, throughput 1000 rps, `error_rate` 0.01, and response size 100–10000 (unit unspecified in the sketch). Simulation sleeps a uniform-random latency, fails with probability `error_rate`, returns a payload of random size in range, and records latency/size/timestamp metrics. Canned load shapes: gradual (100→500→1000→100 rps), spike (100→5000 for 10 s→100), stress (stepping to 10000 rps). Throttling is a sliding one-second window: over `max_rps`, return 429 with `Retry-After: 1`. These simulate a dependency's behaviour for client testing; they measure nothing about the real service.

## 7. Mock data management

An in-memory store of collections, each `{data, schema, counter}` with a default index on `id`. Insert validates against the schema if present, auto-assigns a string counter id when none is given, stores, and updates indexes. Query returns all values with no filters, uses an index when filters allow, else full-scans. Relationships are declared source→target with type and foreign key; related data can be populated recursively to a given depth, and deleting a target can cascade to dependents. `get`/`delete`/index helpers are used but not defined in the sketch.

## 8. Testing framework integration

Both integrations assume a `MockServer` with start/stop/reset/load/set-scenario/add-stub/get-requests — none of which is bundled.

- **Jest:** start on port 3001 before all tests, load `./mocks/*.json`, set scenario `'test'`, reset before each test, stop after all. Helpers `setupMock(stub)` and `verifyRequests(matcher)`; the example stubs `GET /api/users/123`, fetches it, and asserts the mock was called once.
- **pytest:** session-scoped server on port 3001, an autouse fixture resetting mocks and afterwards asserting zero unmatched requests (a strong guard against tests calling undeclared routes), and a `MockBuilder` fluent API — `when(method, path).with_body(...).then_return(status, body, headers)`, then `setup()`. The sketched session `event_loop` fixture is a deprecated pattern in modern pytest-asyncio; use the plugin's current fixture style instead.

## 9. Deployment

Docker Compose sketch: `mock-api` bound to `127.0.0.1:3001` and `mock-admin` to `127.0.0.1:3002` — loopback only, keep it that way — with `MOCK_SCENARIO`/`MOCK_DATA_PATH` environment (the sketch sets `MOCK_SCENARIO=production` — rename it so a mock is never mistaken for production), mocks/scenarios volumes, and a `curl -f http://localhost:3001/health` healthcheck (30 s interval, 10 s timeout, 3 retries). The Compose `version: "3.8"` field is obsolete. Kubernetes sketch: 2 replicas, container port 3001, scenario from a ConfigMap, definitions mounted from a ConfigMap volume; pin the image instead of the sketched `mock-server:latest`.

## 10. Mock documentation

Generate Markdown from the running mock: overview, endpoints (method/path, description, request and response JSON examples, per-endpoint scenarios), scenarios, data models, usage examples, configuration. The interactive variant is a Swagger UI page loading `/api/mock/openapi.json` with try-it-out enabled and a request interceptor that sets `X-Mock-Scenario` from a selector (default/error/slow — names that do not match §4's `error_scenario`/`degraded_performance`, so align them). The sketch loads swagger-ui-dist unpinned from unpkg; pin a version (and mind offline use) before copying.

## Output format

Deliver, as the task requires: (1) mock server setup, (2) stubbing configuration, (3) data generation, (4) scenario definitions, (5) contract testing, (6) performance simulation, (7) data management, (8) testing integration, (9) deployment guide, (10) documentation — plus how to run the server and switch scenarios. State plainly which parts are implemented and tested versus sketched.

## Detail Files

- `resources/mock-server-and-stubbing.md` — §1–2 sketches: FastAPI mock server, middleware, stubbing engine, dynamic stub. Open when adapting server/stub code.
- `resources/mock-data-and-scenarios.md` — §3–4 sketches: Faker data generator, user/product templates, relational data, scenario manager, sequences, stateful cart. Open when adapting data/scenario code.
- `resources/mock-contract-and-performance.md` — §5–6 sketches: contract mock server/validator, performance profiles, load shapes, throttling middleware. Open when adapting contract/performance code.
- `resources/mock-store-integration-deployment.md` — §7–10 sketches: data store, relationships, Jest/pytest integration, Compose/Kubernetes manifests, documentation generator and Swagger page. Open when adapting store, test-harness, deployment, or docs code.

Paths above are relative to `~/workspace/custom-skills/api-testing-observability-api-mock/`; open each with `muse.read` on its full path.
