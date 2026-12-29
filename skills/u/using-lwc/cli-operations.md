# LWC — CLI operations detail

Detail for `README.md`. Open when running ingest, changesets, maintenance, checkpoints, or benchmarks. This is the CLI protocol the Agent executes; humans do not need these commands during normal use.

## Initialize a project Wiki

```bash
cd your-project
lwc init
printf '# Schema\nEvery page declares provenance; source-grounded claims cite sources.\n' | lwc schema set -
printf '# Purpose\nBuild a durable project Wiki.\n' | lwc purpose set -
```

Project initialization adds the project-relative `.lwc/` path to Git's local `info/exclude` file when needed, without changing the repository `.gitignore`. Use `lwc init --no-git-exclude` only when the Wiki is intentionally versioned.

## Add source material

```bash
lwc source add-dir docs/
```

Files without an explicit title use their source origin as a stable, human-readable fallback. Identical bytes are deduplicated by SHA-256. Project sources that resolve outside the active Wiki root require `--allow-external-source`. High-confidence credential markers are rejected unless the reviewed source is explicitly acknowledged with `--acknowledge-sensitive-source`.

Each successful add records the observed file path and its current immutable snapshot. Check only sources relevant to the task before relying on file-backed evidence:

```bash
lwc source status 7 12
```

This streams each live file through SHA-256 and reports path lineage (`current` or `superseded`) separately from filesystem state (`current`, `modified`, `missing`, `unreadable`, `oversized`, or `unstable`). It is read-only. Use `source status --all` only for explicit maintenance because its cost is proportional to the bytes in all tracked files. Inspect a modified path before updating knowledge:

```bash
lwc source diff 7
lwc source refs 7 --limit 1000
```

`source diff` compares the immutable source with its live file, or with another snapshot via `--to-source`. It returns a bounded unified diff: at most 8 MiB and 200,000 lines per side, 20,000 Unicode output characters by default, and 100,000 with `--max-chars`. If one source was observed at multiple paths, select an exact `--path`. A truncated diff is only a preview. `source refs` lists directly citing review candidates; it does not prove which pages are semantically affected. Re-run `source add` only after review when the same path contains a meaningful new revision. An A -> B -> A sequence remains three path observations even though content A reuses its original source ID. External live paths require `--allow-external-source` again; flagged live text also requires `--acknowledge-sensitive-source` after inspection.

Sources migrated from older stores remain explicitly untracked because LWC does not guess historical paths; re-add the intended file once to establish its first tracked revision. If a file or path head changes during the check, LWC returns `source_status_unstable`; retry instead of trusting a mixed-time result.

For a curated atomic import, paths in a JSON manifest resolve from the manifest's directory:

```json
{
  "sources": [
    {"path": "ARCHITECTURE.md", "title": "Architecture contract"},
    {"path": "src/store.rs", "title": "SQLite store"}
  ]
}
```

```bash
lwc source add-manifest lwc-sources.json
```

## Analyze and integrate one source

```bash
lwc ingest next --context-limit 50 --source-max-chars 100000
lwc ingest analyze 1 --file analysis.md
```

Use `lwc ingest claim 7` when a manifest or scheduler already selected an exact pending source ID. If `source_window.has_more` is true, continue from `source_window.next_offset_chars`: `lwc source show 1 --offset-chars 100000 --max-chars 100000`.

Create a cited source-summary page and integrate its contribution into at least one non-source page before completing the ingest task:

```bash
lwc page put source-1 \
  --title "Source 1 Summary" \
  --kind source \
  --summary "What this source contributes" \
  --file source-summary.md \
  --source 1

lwc page put durable-concept \
  --title "Durable Concept" \
  --kind concept \
  --summary "How this source changes shared knowledge" \
  --file concept.md \
  --source 1

lwc ingest complete 1
```

Both layers are required: the source page is a navigation and provenance aid; the non-source page makes knowledge compound. If a source genuinely changes no shared page, complete it with a specific audited explanation, e.g. `lwc ingest complete 1 --no-derived-pages-reason "Duplicate evidence; existing synthesis already covers every supported claim"`.

Source citations automatically expose `source-grounded` provenance. For durable knowledge from the user, an Agent observation, or an explicit hypothesis, repeat `--provenance` as needed instead of inventing a source, e.g. `lwc page put architecture-decision --title "Architecture decision" --kind query --summary "Accepted constraint and remaining uncertainty" --file decision.md --provenance user-provided --provenance hypothesis`.

`page put` replaces the complete citation and explicit-provenance sets. Read the existing page first, then repeat every still-valid `--source` and non-source `--provenance` value. Do not pass `source-grounded` explicitly; it is derived from citations. Provenance is returned by page reads, context, search, source references, and Markdown projection, but does not change search ranking.

## Query the accumulated Wiki

```bash
lwc context --limit 50
lwc search "question keywords" --limit 20
lwc search "question keywords" --limit 20 --explain
lwc search "concept only" --type page --kind concept
lwc search "exact evidence" --type source
lwc page show source-1
```

## Atomic multi-command changes

A single `source` or `page` command is transactional. Use a changeset when one logical update needs several commands and must not expose a partial Wiki:

```bash
lwc --scope project changeset begin architecture-refresh
lwc --scope project --changeset architecture-refresh source add-manifest sources.json
lwc --scope project --changeset architecture-refresh ingest claim 1
# Analyze, write cited pages, and complete ingest with the same selector.
lwc --scope project --changeset architecture-refresh lint
lwc --scope project --changeset architecture-refresh search "expected answer" --limit 5
lwc --scope project changeset show architecture-refresh
lwc --scope project changeset commit architecture-refresh
```

Draft reads see staged writes, while live SQLite and Markdown stay unchanged. The draft database starts as a small sparse overlay; it does not copy or checkpoint the live Wiki. `changeset show` reports staged operations, revisions, and readiness without running lint. Commit validates and applies only touched entities, so unrelated live writes survive; a same-entity revision conflict fails without overwriting either side. Commit rejects empty drafts and lint issues; there is no force or automatic merge. Use `--allow-lint-issues --reason "reviewed pre-existing debt"` only for audited debt that the changeset did not introduce. After commit, rerun the same fixed retrieval checks against live state. Commit freezes the reviewed draft before publication; `changeset_frozen` blocks any later staged write. Retry the same commit for recovery, or discard after a reported conflict — never add more work to a frozen draft.

```bash
lwc --scope project changeset discard architecture-refresh
lwc --scope project changeset rollback <CHANGESET_ID>
```

Discard touches only an uncommitted draft. Commit writes a checksummed inverse patch containing only touched entities and returns the exact rollback ID; rollback restores only those entities and refuses if one changed again. Project and global changesets are separate, `--scope all` is invalid, and `init`, `maintenance`, `checkpoint`, and nested changeset commands reject `--changeset`. Drafts never create a second Markdown projection. If a structured error reports `committed=true` with cleanup or materialization work remaining, do not repeat the knowledge changes; run the returned recovery action.

Sparse commit currently has exact patches for Source add/ingest, Page put/remove, schema, purpose, and recorded search operations. Retrieval-weight and explicit semantic-relation mutations fail before checkpointing or taking a live write lock with `changeset_sparse_unsupported`; apply those as direct single-entity transactions until their sparse inverse patches are available.

For a multi-source ingest or broad page replacement, prefer a changeset over a manual checkpoint: successful commit writes a sparse inverse patch, publishes only touched canonical entities in one transaction, and incrementally materializes changed Markdown. Commit attempts a WAL truncate after publication; `wal_checkpointed=false` means an active reader prevented it and does not mean the canonical commit failed.

## Maintenance and projection

```bash
lwc lint
lwc maintenance reindex
lwc maintenance materialize
lwc maintenance compact
lwc work list
lwc work status <WORK_ID>
lwc work watch <WORK_ID>
lwc work cancel <WORK_ID>
lwc work resume <WORK_ID>
lwc checkpoint create before-large-update
lwc checkpoint list
lwc log --limit 20
```

- Maintenance commands return a durable `work` immediately. Read progress with `work status`, or use `work watch` and inspect `work.result` after success. Schema v10 to v11 migration uses the same mechanism automatically, so normal commands never perform that migration inline.
- `lint` is read-only by default. Add `--record` only when the lint pass belongs in durable operation history.
- `maintenance reindex` rebuilds derived search artifacts from SQLite.
- `maintenance materialize` rebuilds the projected Markdown tree from SQLite.
- `maintenance compact` only attempts a WAL truncate checkpoint; it does not hide a full FTS optimization. Run it while the Wiki is idle and inspect `busy` plus `after_bytes`. A busy reader returns promptly without changing canonical content.
- Search queries are private by default; add `--record` only when you want the query wording stored in the durable operation log.

`lwc checkpoint create <NAME>` uses SQLite's online backup API. Restore with `lwc checkpoint restore <NAME>`; LWC first creates a `pre-restore-*` safety checkpoint and then rebuilds the projection. Use `source remove <ID>` and `page remove <SLUG>` for guarded deletion: sources with citations and pages with inbound links are refused. Removing the current source for a tracked path stops tracking that path instead of silently exposing an older revision as current.

For an external filesystem backup, stop active `lwc` commands and copy the complete `.lwc/` directory. Do not copy only `wiki.db` while a writer may still be using its WAL files.

## Benchmark suite

The opt-in benchmark imports a local UTF-8 corpus into a temporary Wiki and reports import time, search P50/P95, Recall@5/10, MRR, and storage before/after compaction. Ground truth is a JSONL file of queries and expected corpus-relative paths:

```bash
cargo build --release
LWC_BENCH_CORPUS=/path/to/sanitized-corpus \
LWC_BENCH_QUERY_SET=/path/to/query-set.jsonl \
LWC_BENCH_BINARY="$PWD/target/release/lwc" \
cargo test --test search_benchmark -- --ignored --nocapture
```

Normal `cargo test --all-targets` covers page-first search, type/kind filters, UTF-8 source windows, ingest completion gates, graph precision, migrations, lint, and WAL compaction. See `benchmarks/README.md` upstream for the workload contract and fair before/after comparison rules. A top-five retrieval test is a useful acceptance sample, not proof of all-corpus truth or recall.
