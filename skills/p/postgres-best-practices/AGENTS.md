# Postgres Best Practices

**Version 1.0.0** · Supabase · January 2026

Rules prioritised by performance impact, for AI agents and LLMs. This file is the digest: each rule in brief, with its caveats. The incorrect-vs-correct SQL for each rule lives in its file under `rules/` (see Detail Files) — open that file before writing the actual SQL.

## Scope and execution limits

Examples are independent teaching snippets, not a migration to run as a whole. Performance multipliers and sample plans are illustrative and unmeasured here. Review schema, Postgres/pooler versions and workload first. Use staging/backups and explicit approval for DDL, grants, RLS, ALTER SYSTEM, deletes, retention and statistics resets. EXPLAIN ANALYZE executes statements; use plain EXPLAIN first and never assume rollback undoes external side effects.

## 1. Query Performance — CRITICAL

Slow queries, missing indexes, inefficient plans: the most common source of Postgres performance issues.

- **1.1 Index WHERE and JOIN columns.** Filtering or joining on an unindexed column means a sequential scan whose work grows with table size. For joins, index the foreign-key (referencing) side: `create index orders_customer_id_idx on orders (customer_id);`
- **1.2 Match index type to the operators.** B-tree (default): `=`, `<`, `>`, BETWEEN, IN, IS NULL. GIN: arrays, JSONB, full-text search (`@>`, `?`, `?&`, `?|`). BRIN: large time-series tables, far smaller than B-tree. Hash: equality only, slightly faster than B-tree for `=`. A B-tree cannot serve JSONB containment.
- **1.3 Composite indexes for multi-column filters**, instead of separate single-column indexes the planner must combine. Column order matters: equality columns first, range column last — `(status, created_at)` serves `status = 'pending'`, and that plus `created_at > ...`. A filter on the trailing column alone may scan much of the index; verify the plan.
- **1.4 Covering indexes.** `INCLUDE` columns you SELECT but don't filter on — `create index users_email_idx on users (email) include (name, created_at);` — to enable index-only scans. Those still need heap visibility checks unless the pages are all-visible.
- **1.5 Partial indexes** when queries consistently carry the same filter: index only `where deleted_at is null`, only `where status = 'pending'`, or only `where sku is not null`. Smaller index, faster writes and queries; the query's filter must match for the index to be usable.

## 2. Connection Management — CRITICAL

- **2.1 Idle timeouts.** Idle-in-transaction sessions hold locks and slots. Example settings: `idle_in_transaction_session_timeout = '30s'`, `idle_session_timeout = '10min'`, then `select pg_reload_conf();`. With a pooler, set it there too (PgBouncer example: `server_idle_timeout = 60`, `client_idle_timeout = 300`). Inspect offenders in `pg_stat_activity` where `state = 'idle in transaction'`.
- **2.2 Connection limits from measured resources, not formulas.** There is no universal RAM-per-connection figure: benchmark peak query memory, including shared buffers, maintenance, parallel workers and OS headroom. Example numbers in the rule file are illustrative, not capacity recommendations, and `max_connections` changes require a server restart. `work_mem` applies per sort/hash operation and parallel worker, not per connection, so total memory can greatly exceed `work_mem × connections`. Monitor with `select count(*), state from pg_stat_activity group by state;`.
- **2.3 Always pool.** Postgres connections are expensive; a connection per request exhausts them under load. Put PgBouncer (or equivalent) between app and database so many clients share a small pool — `(CPU cores × 2) + spindle_count` (e.g. 10 for 4 cores) is only a starting heuristic. Transaction mode (connection returned after each transaction) suits most apps; session mode (held for the whole session) is needed for prepared statements and temp tables.
- **2.4 Prepared statements under pooling.** Named prepared statements are tied to one connection and break under transaction-mode pooling ("prepared statement does not exist" on the next request). Use unnamed statements (the driver controls Parse/Bind/Execute — verify driver and pooler compatibility), keep a SQL `PREPARE`/`EXECUTE`/`DEALLOCATE` lifecycle inside one explicit transaction, or use session mode (Supabase: port 5432 vs 6543 for transaction mode). Check driver defaults: Node `pg` — omit the query `name`; JDBC — `prepareThreshold=0` disables.

## 3. Security & RLS — CRITICAL

- **3.1 Least privilege.** Never run application queries as superuser or grant ALL. Create NOLOGIN roles (`app_readonly`, `app_writer`), grant schema USAGE plus only the needed verbs on named tables (and USAGE on sequences the writer inserts through; the example writer gets no DELETE), then a LOGIN role that inherits them. Provision credentials separately through a secure channel. Revoke the defaults: `revoke all on schema public from public;` and likewise on all tables.
- **3.2 Row Level Security for multi-tenant data** — database-enforced isolation instead of trusting application filters. `alter table orders enable row level security;` plus `force row level security` so owners are bound too, and a policy such as `using (user_id = current_setting('app.current_user_id')::bigint)` with the setting applied via `set local` inside each transaction. The Supabase form — policy `to authenticated using (user_id = auth.uid())` — is an alternative schema, not a second policy to combine with the bigint example.
  - **RLS boundary:** a caller able to execute arbitrary SQL can set a custom `app.*` setting; it is not authenticated identity. Only a trusted backend may set it, from verified identity, inside each transaction. Test tenant isolation with a non-owner, non-superuser role without BYPASSRLS.
- **3.3 RLS performance.** Wrap stable functions so they evaluate once, not per row: `using ((select auth.uid()) = user_id)`. Always index columns used in policies. For complex checks, a `security definer` helper (example: `is_team_member(team_id)`) must pin `set search_path = ''`, schema-qualify every object, have a controlled owner, and restricted EXECUTE — revoke PUBLIC execution, grant only the intended caller role, and verify it returns only authorised information. A correlated check like `is_team_member(team_id)` remains row-dependent; index and benchmark it.

## 4. Schema Design — HIGH

- **4.1 Data types.** `bigint generated always as identity` for IDs (int overflows at 2.1 billion); `text` over `varchar(n)` unless a length constraint is real; `timestamptz` over `timestamp`; `boolean` over string flags; `numeric(10,2)` for money — exact decimal, never float or varchar. Enums: text with a check constraint, or an enum type.
- **4.2 Index foreign keys.** Postgres does not do this automatically; a missing FK index makes JOINs and `ON DELETE CASCADE` scan the referencing table. The rule file has a query listing FK columns with no index.
- **4.3 Partition large tables** when they pass roughly 100M rows, are time-series with date-based queries, or need old data dropped efficiently. Range-partition by month, queries prune to relevant partitions, and retiring data is `drop table events_2023_01;` instead of a long DELETE. (Ordinary VACUUM normally permits concurrent reads and writes; partitioning is about pruning and retention, not vacuum locks.)
- **4.4 Primary keys.** Single database: `bigint` identity (sequential, 8 bytes, SQL-standard). Distributed or exposed IDs: time-ordered UUIDv7 (needs the `pg_uuidv7` extension) or ULID. `serial` works but identity is preferred for new work. Avoid random UUIDv4 primary keys on large tables — scattered inserts fragment the index; UUIDv7 improves locality but does not eliminate fragmentation. A time-prefixed text ID is the no-extension alternative.
- **4.5 Lowercase snake_case identifiers.** Postgres folds unquoted identifiers to lowercase; quoted mixed-case (`"Users"`, `"userId"`) must be quoted forever and breaks tools, ORMs and AI assistants. Configure ORMs/GUI tools that generate quoted camelCase to emit snake_case; if stuck with mixed case, put a lowercase view in front as a compatibility layer.

## 5. Concurrency & Locking — MEDIUM-HIGH

- **5.1 Short transactions.** Never hold a row lock across an external call (e.g. a payment API). Validate and call out first, then one conditional update — `update orders set status = 'paid', payment_id = $1 where id = $2 and status = 'pending' returning *;` — so the lock lasts milliseconds. Bound runaways with `statement_timeout` (example 30s; per-transaction via `set local` inside BEGIN/COMMIT, example 5s).
- **5.2 Deadlocks: consistent lock order.** Lock rows in ID order before updating: `select * from accounts where id in (1, 2) order by id for update;`, then update in any order. A single atomic multi-row UPDATE does not guarantee row lock order, so deadlocks remain possible. Diagnose via `pg_stat_database` (`deadlocks > 0`), `log_lock_waits = on`, `deadlock_timeout = '1s'`.
- **5.3 Advisory locks** for application-level coordination instead of dummy lock rows: `pg_advisory_lock(hashtext('report_generator'))` / `pg_advisory_unlock(...)` for session scope, `pg_advisory_xact_lock(...)` released at commit/rollback, `pg_try_advisory_lock(...)` to fail fast instead of waiting.
- **5.4 SKIP LOCKED queues.** Workers claim different rows without blocking: `select ... where status = 'pending' order by created_at limit 1 for update skip locked;`, or claim-and-update atomically in one UPDATE whose WHERE subquery uses SKIP LOCKED, with RETURNING.

## 6. Data Access Patterns — MEDIUM

- **6.1 Batch inserts.** Multi-row `insert ... values (...), (...), ...` up to ~1000 rows per statement instead of a round trip per row. COPY (CSV file or stdin) is fastest for bulk loading.
- **6.2 Kill N+1.** Collect IDs and query once — `where user_id = any($1::bigint[])` — or JOIN, instead of one query per item in a loop.
- **6.3 Keyset (cursor) pagination over OFFSET.** OFFSET scans every skipped row, so deep pages degrade. Page from the last seen key: `where id > $last order by id limit 20`. The cursor must include all sort columns — tuple comparison `(created_at, id) > ('2024-01-15 10:00:00', 12345)` with matching ORDER BY. With a suitable index this avoids scanning skipped rows; cost is not strictly O(1).
- **6.4 UPSERT, not check-then-insert.** `insert ... on conflict (user_id, key) do update set value = excluded.value, updated_at = now() returning *;` is atomic and race-free. `on conflict ... do nothing` is the insert-or-ignore form.

## 7. Monitoring & Diagnostics — LOW-MEDIUM

- **7.1 pg_stat_statements** for visibility into which queries cost what: `create extension if not exists pg_stat_statements;`, then rank by `total_exec_time`, `mean_exec_time` (over ~100ms are optimisation candidates) and `calls`. Resetting statistics falls under the approval limit above.
- **7.2 VACUUM/ANALYZE and statistics.** VACUUM reclaims dead-tuple space; ANALYZE refreshes the statistics the planner chooses plans from, and stale stats make it choose badly. `analyze orders;` after large data changes, optionally naming the filtered columns. Check `pg_stat_user_tables` for last vacuum/analyze times; for high-churn tables, tighten autovacuum per table (example scale factors: vacuum 0.05 vs 0.20 default, analyze 0.02 vs 0.10) and watch `pg_stat_progress_vacuum`.
- **7.3 EXPLAIN ANALYZE** — `explain (analyze, buffers, format text) ...` — subject to the execution warning above. Read: a sequential scan may be optimal for low-selectivity queries, so compare estimates and timings rather than assuming; high Rows Removed by Filter means poor selectivity or a missing index; Buffers read ≫ hit means data is not cached; Nested Loop with high loops suggests a different join strategy; external merge sort means `work_mem` is too low.

## 8. Advanced Features — LOW

- **8.1 JSONB indexing.** GIN for containment (`attributes @> '{"color": "red"}'`); an expression index on `(attributes->>'brand')` for equality on one key. Operator class: `jsonb_ops` (default) supports all operators with a larger index; `jsonb_path_ops` supports `@>`, `@?` and `@@` — benchmark size and selectivity.
- **8.2 Full-text search with tsvector**, not `LIKE '%term%'` (unindexable, and `lower(...)` makes it worse). Add a generated-stored tsvector column over coalesced title/content, GIN-index it, query with `@@ to_tsquery('english', ...)` and rank with `ts_rank`. tsquery syntax: `&` AND, `|` OR, `:*` prefix.

## References

- https://www.postgresql.org/docs/current/
- https://supabase.com/docs
- https://wiki.postgresql.org/wiki/Performance_Optimization
- https://supabase.com/docs/guides/database/overview
- https://supabase.com/docs/guides/auth/row-level-security

Each rule file also carries its own specific reference (Postgres docs section or Supabase guide).

## Detail Files

Open with `muse.read` when you need that rule's incorrect-vs-correct SQL, sample plans, or reference link. Paths below are relative to `~/workspace/custom-skills/postgres-best-practices/`; prepend that prefix.

- Query: `rules/query-missing-indexes.md` (1.1), `rules/query-index-types.md` (1.2), `rules/query-composite-indexes.md` (1.3), `rules/query-covering-indexes.md` (1.4), `rules/query-partial-indexes.md` (1.5)
- Connections: `rules/conn-idle-timeout.md` (2.1), `rules/conn-limits.md` (2.2), `rules/conn-pooling.md` (2.3), `rules/conn-prepared-statements.md` (2.4)
- Security: `rules/security-privileges.md` (3.1), `rules/security-rls-basics.md` (3.2), `rules/security-rls-performance.md` (3.3)
- Schema: `rules/schema-data-types.md` (4.1), `rules/schema-foreign-key-indexes.md` (4.2, incl. missing-FK-index diagnostic query), `rules/schema-partitioning.md` (4.3), `rules/schema-primary-keys.md` (4.4), `rules/schema-lowercase-identifiers.md` (4.5)
- Concurrency: `rules/lock-short-transactions.md` (5.1), `rules/lock-deadlock-prevention.md` (5.2), `rules/lock-advisory.md` (5.3), `rules/lock-skip-locked.md` (5.4)
- Data access: `rules/data-batch-inserts.md` (6.1), `rules/data-n-plus-one.md` (6.2), `rules/data-pagination.md` (6.3), `rules/data-upsert.md` (6.4)
- Monitoring: `rules/monitor-pg-stat-statements.md` (7.1), `rules/monitor-vacuum-analyze.md` (7.2), `rules/monitor-explain-analyze.md` (7.3)
- Advanced: `rules/advanced-jsonb-indexing.md` (8.1), `rules/advanced-full-text-search.md` (8.2)
- Authoring only, not needed to apply the rules: `rules/_sections.md` (category definitions), `rules/_template.md` and `rules/_contributing.md` (how to write a new rule file)
