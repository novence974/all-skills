# LWC — Search, graph, conversion, viewer, and CodeGraph detail

Detail for `README.md`. Open when using span search, the document graph, retrieval weights, document conversion, strong tags, the viewer, or CodeGraph.

## Hierarchical recall

Every current Source and Wiki page is deterministically indexed as passages and sentences. SQLite remains authoritative; span FTS and an optional external document graph are rebuilt indexes. Existing search stays document-only unless a granularity is requested:

```bash
lwc search "projection consistency" --granularity sentence --type page
lwc search "projection consistency" --granularity passage
lwc search "projection consistency" --granularity all --group-by document
lwc span get <SPAN_ID>
lwc span expand <SPAN_ID> --before 1 --after 1 --children 20
```

Span locators contain the document fingerprint and segmentation version. A locator from a replaced body fails with `stale_span` and reports prior/current metadata; LWC never silently remaps it to similar text.

## Knowledge graph

Bounded, typed graph API for exploration without requiring keywords:

```bash
lwc graph explore                         # representative macro view
lwc graph node page:projection-policy
lwc graph neighbors page:projection-policy --direction outgoing
lwc graph path page:implementation page:policy --max-depth 6
lwc graph impact page:policy --max-depth 4
lwc graph overview
lwc graph status
lwc graph verify
```

Automatic edges are limited to structural/evidential facts. Semantic claims must be explicit and auditable:

```bash
lwc graph relation set page:implementation DEPENDS_ON page:policy \
  --provenance source-grounded --source 12 \
  --reason "Source 12 states the required policy" --confidence 0.95
lwc graph relation list --from page:implementation
lwc graph relation retract page:implementation DEPENDS_ON page:policy \
  --reason "The dependency was superseded"
```

Relation reasons are durable content: never put credentials, secrets, or raw chain-of-thought in them.

Graph storage is disabled by default; enable exactly one external engine when traversal is needed. Configuration is layered from built-in defaults through global and project files:

```bash
lwc config show
lwc config set --graph grafeo
lwc config set --graph surrealdb
lwc config set --graph disabled
lwc config unset --graph
```

Grafeo and embedded SurrealDB use disposable sidecars under `.lwc/`. Each `graph-project` Work commits one current Source/Page and its owned links, citations, and explicit relations before starting the next document. Updates and deletions enqueue only touched documents; rebuild and resume use the same document units. Historical source revisions remain immutable and are never re-tokenized or projected. Use `work list`, `work status`, or `work watch` to observe progress and `work resume` after interruption. `graph status` reports the selected engine and projected document count; `graph verify` compares its current document keys with SQLite.

## Document conversion

Markdown conversion is a separate opt-in operation. `lwc init` reports the same machine-readable setup guidance, but never installs or enables a converter. Install one adapter, select it explicitly, convert to a new local Markdown file, review it, and only then ingest it:

```bash
# Choose one adapter; both are disabled unless configured.
npm install --global @firecrawl/anydoc
lwc config set --trans anydoc

# Or:
python3 -m pip install 'markitdown[all]'
lwc config set --trans markitdown

lwc trans INPUT --output OUTPUT.md
lwc source add OUTPUT.md
```

Configuration accepts `--trans-timeout 1..900` and repeated `--trans-arg=<value>` options for the selected adapter. LWC invokes the fixed adapter executable directly, never falls back to the other adapter, accepts local files only, caps input and output at 64 MiB, and never overwrites an existing output. Keep credentials in the adapter's environment rather than in LWC configuration. See the official Anydoc (firecrawl/anydoc) and MarkItDown (microsoft/markitdown) documentation for supported formats and optional flags. Source conversion may invoke an adapter that uses network services, models or credentials; verify the selected adapter/version and data path before sending sensitive files.

## Search and CJK

Search is lexical and deterministic.

- Search terms are plain text, not raw FTS syntax.
- `--type auto` is the default: compiled pages rank first, paired raw sources are hidden, and raw sources provide fallback recall.
- Use `--type page`, `--type source`, or `--type all` to select a layer. Repeat `--kind` to restrict page results, such as `--kind concept --kind synthesis`.
- Multi-character CJK query terms use adjacent bigrams; the index also retains non-stopword unigrams so one-character queries remain searchable.
- Latin text is tokenized into lowercased alphanumeric terms.
- Ranking keeps title, source filename, path/slug, summary, and body evidence distinct. Exact/partial title and path matches receive bounded boosts.
- README/index/overview documents and explicit navigation hubs are query-conditionally downweighted in favor of specific feature documents; asking for the README or overview disables that penalty.
- Page candidates may receive a bounded direct-link or shared-source graph boost. Common-neighbor-only relationships cannot change search order, and a broad navigation hub receives a bounded graph penalty.
- `--explain` returns the exact score arithmetic, including lexical, generic, graph, manual-weight, and query-feedback signals. It does not record the query; `--record` remains the only search-history opt-in.
- Fixed coefficients and lower-is-better ranks keep project and global results comparable under `--scope all`.

This is intentionally dictionary-free: stable behavior for product names, code names, mixed-language terms, and emerging vocabulary without depending on a word-segmentation dictionary.

### Explicit retrieval weights and feedback

Use a document weight for a durable, query-independent judgment about a page or source. Use feedback for one exact ordered-token query fingerprint:

```bash
lwc weight set page payment-rules \
  --value 2 \
  --reason "Canonical payment rules specification" \
  --provenance agent-observed
lwc weight list page payment-rules

lwc weight feedback page payment-rules \
  --query "payment reconciliation rules" \
  --signal relevant \
  --reason "Verified against the expected answer" \
  --provenance agent-observed

lwc weight feedback-clear page payment-rules \
  --query "payment reconciliation rules" \
  --provenance agent-observed
lwc weight clear page payment-rules --provenance agent-observed
```

Document values are `-2`, `-1`, `1`, or `2`; use `clear` for zero. Both mechanisms only rerank lexical candidates and cannot make a nonmatching document appear. A `user-provided` row takes precedence over an `agent-observed` row while both remain auditable. Feedback stores the SHA-256 fingerprint, not the raw query, and does not transfer to paraphrases with different tokens. Reasons and operation records are durable, so never copy a sensitive query into `--reason`. Mutations require an explicit `project` or `global` scope; `--scope all` is rejected.

## Strong tags

Strong tags provide bounded full-page loading for core rules and runbooks:

```bash
lwc tag set "operations" incident-response --priority 100 --reason "primary runbook"
lwc load tag "operations" --limit 3
lwc tag autoload "operations" --enable --priority 100 --limit 3 \
  --max-chars 50000 --reason "required at session boundaries"
```

This is an explicit strong-load mechanism, not token-derived search: limits and character budgets are applied before complete pages enter Agent context.

## Read-only viewer

`lwc view` starts a foreground, loopback-only project inspector and opens the browser. It serves one embedded TS + Lit application — no CDN and no Node runtime at use time — and exposes GET/HEAD APIs only. Pages, sources, Markdown, the knowledge graph, and the optional code graph are read from the current project without migration, refresh, or graph construction:

```bash
lwc view
lwc view --port 4173 --no-open
```

The viewer starts in English. Use the `中文` / `EN` control to switch languages; the browser remembers the selection while Wiki content remains in its authored language. Graphs use a single Obsidian-inspired 3D relationship view with small nodes, persistent labels, thin links, rotation, and zoom.

## CodeGraph

Code indexing is project-only and disabled until explicitly initialized. The pinned LWC CodeGraph fork is downloaded once from its GitHub Release, verified with SHA-256, and cached under `~/.lwc/runtime/codegraph/<PIN>/<TARGET>/`; each project keeps only its index under `.lwc/codegraph`. Telemetry is always off and no `.codegraph` state is used.

```bash
lwc cg status
lwc cg init                 # download once, then index one complete file at a time
lwc cg sync
lwc cg query UserService
lwc cg node UserService
lwc cg callers UserService
lwc cg callees UserService
lwc cg impact UserService
lwc cg files
```

All CodeGraph query capabilities are forwarded by `lwc cg`. Global lifecycle commands (`install`, `uninstall`, `upgrade`, `telemetry`, `daemon`, `daemons`) are blocked. The exact `lwc cg serve --mcp` bridge remains for legacy manual compatibility; new Agent integrations use `lwc serve --mcp`, which fuses bounded Wiki and CodeGraph exploration behind one read-only tool. LWC owns the runtime and enforces the project boundary. Initial, incremental, full, update, delete, reference-resolution, and recovery writes commit one owner file completely before the next; the current graph remains readable and historical document revisions are never refreshed.
