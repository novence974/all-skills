# AI Assistant Deployment Templates

Reference templates for `implementation-playbook.md`. Sizes, replica counts, and thresholds are example starting points; size them from measured load, model memory, and latency targets. Isolate caches and memory by tenant/user, access scope, model/version, and context, with retention and deletion controls.

## Container

Python 3.11 slim, dependencies first for layer caching, models loaded at build time, port 8080, health check every 30s, gunicorn with Uvicorn workers.

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN python -m app.model_loader
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD python -m app.health_check
CMD ["gunicorn", "--worker-class", "uvicorn.workers.UvicornWorker", \
     "--workers", "4", "--bind", "0.0.0.0:8080", "app.main:app"]
```

Loading models at build time bakes them into the image; if models update independently of code, load them at startup or from a versioned store instead and adjust the readiness probe to wait for loading. The `app.model_loader`, `app.health_check`, and `app.main:app` modules and the `/health` and `/ready` endpoints must exist in the application; pin the deployed image by version or digest rather than `latest` so rollbacks are exact.

## Kubernetes

Deployment (3 replicas, requests 2Gi/1000m, limits 4Gi/2000m, liveness `/health` every 10s, readiness `/ready` every 5s), LoadBalancer Service 80 → 8080, and a HorizontalPodAutoscaler from 3 to 10 replicas at 70% CPU / 80% memory.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ai-assistant
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ai-assistant
  template:
    metadata:
      labels:
        app: ai-assistant
    spec:
      containers:
      - name: assistant
        image: ai-assistant:latest
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "2Gi"
            cpu: "1000m"
          limits:
            memory: "4Gi"
            cpu: "2000m"
        env:
        - name: MODEL_CACHE_SIZE
          value: "1000"
        - name: MAX_CONCURRENT_SESSIONS
          value: "100"
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: ai-assistant-service
spec:
  selector:
    app: ai-assistant
  ports:
  - port: 80
    targetPort: 8080
  type: LoadBalancer
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ai-assistant-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ai-assistant
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

Session state must live outside the pod (shared context store) or requests must be sticky, or a scaled replica will not see earlier turns. `MAX_CONCURRENT_SESSIONS` and `MODEL_CACHE_SIZE` only help if the application actually enforces them, and the HPA needs a metrics source (for example metrics-server) reporting CPU and memory utilization.

## Caching

Three caches: response, model, context. Response cache key is message + context hash, entries expire by TTL (default 3600s), and the intent classifier, entity extractor, and response generator models are preloaded.

```python
class AssistantCache:
    def __init__(self):
        self.response_cache = ResponseCache()
        self.model_cache = ModelCache()
        self.context_cache = ContextCache()

    async def get_cached_response(self, message: str, context_hash: str):
        cache_key = self.generate_cache_key(message, context_hash)
        cached = await self.response_cache.get(cache_key)
        if cached and not self.is_expired(cached):
            return cached["response"]
        return None

    def cache_response(self, message: str, context_hash: str,
                       response: str, ttl: int = 3600):
        cache_key = self.generate_cache_key(message, context_hash)
        self.response_cache.set(cache_key, {
            "response": response, "timestamp": datetime.now(), "ttl": ttl})

    def preload_model_cache(self):
        for model_name in ["intent_classifier", "entity_extractor",
                           "response_generator"]:
            self.model_cache.store(model_name, load_model(model_name))
```

The context hash must capture everything the response depends on — user/tenant, access scope, model and prompt version, and relevant conversation state — or one user's cached answer can be served to another.
