# Refactoring Imperative Code to fp-ts - Detailed Guide

> Detailed procedure and reference extracted from `SKILL.md`; the root skill defines activation, examples, safety constraints, and limitations. Full before/after sketches are in the detail files listed at the end.

These are independent migration sketches for fp-ts 2.x; pin a version supporting the shown combinators and supply the omitted domain types/adapters. Preserve behavior with tests before changing error contracts. `Either`/`TaskEither` do not catch arbitrary throws in `map` callbacks: wrap throwing boundaries explicitly. Decode external JSON, bound parallel work, and preserve cancellation, authorization and idempotency around effects.

## 1. try-catch to Either / TaskEither

try-catch hides which functions throw, is easy to forget, makes control flow non-linear, and composes verbosely. Make failure part of the return type instead.

Steps: identify the error type; change `T` to `Either<E, T>` (sync) or `TaskEither<E, T>` (async); replace `throw` with `E.left`/`TE.left` and `return value` with `E.right`/`TE.right`; delete the try-catch; update callers to chain with `pipe` + `flatMap`, so errors propagate without nested handlers. Handle both cases at the edge with `E.match`.

```typescript
import * as E from 'fp-ts/Either';
import * as J from 'fp-ts/Json';
import * as TE from 'fp-ts/TaskEither';
import { pipe } from 'fp-ts/function';

const parseJSON = (input: string): E.Either<Error, unknown> =>
  pipe(J.parse(input), E.mapLeft((e) => new Error(`Invalid JSON: ${e}`)));

// validateUser returns E.left(...) per failed check, E.right(user) on success.
const processUserInput = (input: string): E.Either<Error, User> =>
  pipe(parseJSON(input), E.flatMap(validateUser));

const fetchUser = (id: string): TE.TaskEither<Error, User> =>
  pipe(
    TE.tryCatch(() => fetch(`/api/users/${id}`),
      (reason) => new Error(`Network error: ${reason}`)),
    TE.flatMap((r) => r.ok ? TE.right(r) : TE.left(new Error(`HTTP error: ${r.status}`))),
    TE.flatMap((r) => TE.tryCatch(() => r.json(),
      (reason) => new Error(`JSON parse error: ${reason}`))),
    TE.flatMap((data) => TE.fromEither(validateUser(data)))
  );

// Dependent steps: TE.Do / TE.bind; then run with ()() and E.match the result.
const getUserWithPosts = (id: string) =>
  pipe(TE.Do, TE.bind('user', () => fetchUser(id)),
       TE.bind('posts', ({ user }) => fetchUserPosts(user.id)));
```

Reusable boundary wrappers (normalize unknown thrown values; a factory so constructing the Task does not start the Promise):

```typescript
const tryCatchSync = <A>(f: () => A): E.Either<Error, A> =>
  E.tryCatch(f, (e) => (e instanceof Error ? e : new Error(String(e))));
const tryCatchAsync = <A>(f: () => Promise<A>): TE.TaskEither<Error, A> =>
  TE.tryCatch(f, (e) => (e instanceof Error ? e : new Error(String(e))));
```

## 2. null checks to Option

Null spreads through code, chained access needs verbose guards, "missing" vs "present but null" is unclear, and checks get forgotten.

Steps: find `T | null`, `T | undefined`, and optional properties; wrap with `O.fromNullable` at system boundaries; change returns to `Option<T>`; replace if-checks with `O.map`/`O.flatMap`/`O.filter`; unwrap only at non-fp boundaries with `O.getOrElse`, `O.match`, or `O.toNullable`.

```typescript
import * as A from 'fp-ts/Array';
import * as E from 'fp-ts/Either';
import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';

const findUserById = (users: User[], id: string): O.Option<User> =>
  A.findFirst<User>((u) => u.id === id)(users);

const getManagerEmail = (users: User[], employee: { managerId?: string }) =>
  pipe(O.fromNullable(employee.managerId),
       O.flatMap((managerId) => findUserById(users, managerId)),
       O.map((manager) => manager.email));

// Option -> Either: supply the error for None.
const getUser = (id: string): E.Either<Error, User> =>
  pipe(findUser(id), E.fromOption(() => new Error(`User ${id} not found`)));
```

Nested optional config follows the same shape: `fromNullable` each level, `filter` out empty strings, apply defaults inside `map` (e.g. port `?? 5432`), `getOrElse(() => '')` for an optional auth segment — and `encodeURIComponent` credentials before interpolating them into a URL. Full database-URL example: `examples-option-loops.md`.

## 3. Callbacks to Task / TaskEither

Callbacks nest, handle errors inconsistently, and sequence poorly. Wrap promise/callback APIs once at the boundary, then compose:

```typescript
import * as fs from 'fs/promises';
import * as A from 'fp-ts/Array';
import * as TE from 'fp-ts/TaskEither';
import { pipe } from 'fp-ts/function';

const readFile = (path: string): TE.TaskEither<Error, string> =>
  TE.tryCatch(() => fs.readFile(path, 'utf-8'),
    (e) => (e instanceof Error ? e : new Error(String(e))));

const processFile = (inputPath: string, outputPath: string) =>
  pipe(readFile(inputPath), TE.map((d) => d.toUpperCase()),
       TE.flatMap((processed) => writeFile(outputPath, processed)));

// writeFile is the same TE.tryCatch wrapper around fs.writeFile.
// Many files: A.traverse(TE.ApplicativePar) parallel, TE.ApplicativeSeq sequential.
```

For a legacy Node-style callback API, write one `fromCallback` adapter: it must catch a synchronous throw from the callee, map the error argument to `Left`, and treat a null result with no error as `Left(new Error('Missing callback result'))` rather than a successful null. Note `node:fs` (callback) vs `fs/promises` imports are different modules. Full adapter: `examples-errors-async.md`.

## 4. Class-based DI to Reader

Constructor-injected service classes couple code to dependencies, force mocking whole hierarchies, and often need a DI container. Instead describe dependencies as an environment interface and read them with `ReaderTaskEither`:

```typescript
import * as RTE from 'fp-ts/ReaderTaskEither';
import * as TE from 'fp-ts/TaskEither';
import { pipe } from 'fp-ts/function';

interface AppEnv {
  logger: { log: (m: string) => void; error: (m: string) => void };
  userRepo: {
    findById: (id: string) => TE.TaskEither<Error, User | null>;
    save: (user: User) => TE.TaskEither<Error, void>;
  };
  emailService: { send: (to: string, subject: string, body: string) => TE.TaskEither<Error, void> };
}
const ask = RTE.ask<AppEnv, Error>();
const findUser = (id: string) =>
  pipe(ask, RTE.flatMapTaskEither((env) => env.userRepo.findById(id)));
```

Compose the use case from such helpers (`logInfo`, `saveUser`, `sendEmail`, …): log, `findUser`, on null log + `RTE.left(new Error(...not found))`, otherwise save an immutable updated copy `{ ...user, email: newEmail }`, email the *old* address, log completion. Build the real environment in one `createAppEnv` (logger, Postgres repo, SMTP service, each effect wrapped in `TE.tryCatch`); run with `updateEmail(id, email)(env)()` and `E.match` the result. Test by passing a mock environment that captures logs/saves/emails and returns `TE.right(...)` — no class mocking.

Adapters in the full example (`examples-reader-di.md`) assume node-postgres `QueryResult.rows` and void effect adapters; save-then-email is not atomic, so use an outbox/idempotency key if the flow can retry.

## 5. Imperative loops to functional operations

- Accumulate/filter/collect: `A.filter` once (e.g. in-stock products), then `A.map` + `A.reduce(0, …)` for totals, `A.reduce` building a `Record` for category counts, `A.filter` + `A.map` for names over a threshold.
- Single-pass alternative: `A.foldMap(productStatsMonoid)` combining total/counts/names. It still allocates and concatenates records and arrays — not an efficiency guarantee, and can become quadratic on large collections.
- Nested loops flattening: `A.flatMap((order) => order.items)`, `A.map((item) => item.productId)`, then `A.uniq(Str.Eq)` — or `new Set(ids)` for large datasets.
- `while` pagination: recurse inside `TE.flatMap` with `(cursor, accumulated)`, ending on `nextCursor === null`; `RA.unfold` generates sequences. Production pagination also needs a page/item limit, repeated-cursor detection, deadlines, and cancellation; repeatedly copying the accumulated array grows with total pages.

## 6. Promise chains to TaskEither

`.then` steps become `TE.map`/`TE.flatMap` in a `pipe`; a throwing condition becomes `TE.filterOrElse(predicate, () => new Error(...))`; `.catch` recovery becomes `TE.orElse`, with logging lifted via `TE.fromIO` before mapping to a failure result. Fetch/parse/validate chains reuse §1's `tryCatch` + `fromEither` shape.

Collections:

- `Promise.all` → `A.traverse(TE.ApplicativePar)(fetchUser)`; sequential → `TE.ApplicativeSeq`. Parallel traversal starts every task, a `Left` does not cancel siblings, and the combined result waits for all of them — bound large inputs.
- Per-item fallback (success or `null`): traverse with `T.ApplicativePar` over `TE.match(() => null, (user) => user)`, giving a plain `Task`.
- Keep failures: `TE.bimap` each item to `{ id, error }` / user, traverse, then `A.separate` into `{ successes, failures }`.
- Race: `Promise.race(tasks.map((te) => te()))` with a nonempty tuple type; losers keep running unless each operation gets explicit cancellation. `TE.orElse` fallback is sequential — unlike `Promise.any`, the fallback starts only after the primary fails; chain `orElse` (e.g. via `reduce`) for several fallbacks.

## 7. Common pitfalls

1. **Forgetting to run**: `fetchData()` is still a Task; execute with `await fetchData()()`.
2. **Breaking out with async/await**: checking `E.isLeft` and throwing the Left abandons composition; stay in `pipe` with `TE.fromEither` + `TE.flatMap`.
3. **`map` where `flatMap` is needed**: mapping a function that returns `Either` nests it — `Either<E, Either<E, User>>`.
4. **Losing error information**: `() => new Error('Failed')` in `tryCatch` discards the cause. Preserve the reason, or better use a typed union such as `{ _tag: 'NetworkError' | 'ParseError', cause: unknown } | { _tag: 'ValidationError', message: string }`.
5. **Overusing `fromNullable`**: a one-off `user?.name ?? 'Unknown'` is clearer; use Option when chaining several optional steps.
6. **Not handling Left**: never cast to `E.Right` and read `.right`; use `E.getOrElse` (log + default) or `E.match`.

## 8. Gradual adoption

1. **Start at boundaries** — API handlers, DB results, file I/O, input validation. Wrap external calls in `TaskEither` first; internal code can stay imperative, branching on `E.isRight` and throwing only at the edge.
2. **Bridge functions** for mixed code: `unsafeUnwrap` (Either → value or throw), the §1 `tryCatchSync`/`tryCatchAsync` wrappers, and `toPromise` (`te().then(E.getOrElseW((e) => { throw e; }))`, throws on Left).
3. **Module by module**: pick a module with clear boundaries, add fp-ts types internally, keep the external API unchanged, test thoroughly, then update the public API once internals are stable.
4. **Type-driven**: change the signature first (`Promise<User | null>` → `TaskEither<UserError, User>`); the compiler lists every call site to update.
5. **Tests as documentation**: assert `Right` with the expected value on success and `Left` with the expected `_tag` (e.g. `'NotFound'`) on failure.

## 9. When NOT to refactor

- Simple synchronous code (`formatName`) — `pipe` adds complexity without benefit.
- Performance-critical hot loops over millions of items, where intermediate arrays hurt — but `A.reduce` itself creates no intermediate mapped/filtered array, so benchmark the actual pipeline instead of assuming fp-ts is slower.
- Third-party interfaces (e.g. Express middleware): keep the handler imperative, run the `TaskEither` inside, map `Left` to the HTTP response.
- Code maintained by a team unfamiliar with fp-ts: forced adoption hurts productivity more than async/await familiarity costs.
- Trivial one-off null checks: `user?.name ?? 'Anonymous'`.
- Cases where the error type does not matter because you will log and rethrow anyway.
- Test code: optimize for readability, not functional style.

## Quick reference

| Imperative pattern | fp-ts equivalent |
|---|---|
| `try { } catch { }` | `E.tryCatch()`, `TE.tryCatch()` |
| `throw new Error()` | `E.left()`, `TE.left()` |
| `return value` | `E.right()`, `TE.right()` |
| `if (x === null)` | `O.fromNullable()`, `O.isNone()` |
| `x ?? defaultValue` | `O.getOrElse()` |
| `x?.property` | `O.map()`, `O.flatMap()` |
| `array.map()` / `filter()` / `find()` / `flatMap()` | `A.map()` / `A.filter()` / `A.findFirst()` / `A.flatMap()` |
| `array.reduce()` | `A.reduce()`, `A.foldMap()` |
| `Promise.then()` | `TE.map()`, `TE.flatMap()` |
| `Promise.catch()` | `TE.orElse()`, `TE.mapLeft()` |
| `Promise.all()` | `A.traverse(TE.ApplicativePar)` |
| `async/await` | `TE.flatMap()` chain |
| `new Class(deps)` | `R.asks()`, `RTE.ask()` |
| `for...of` | `A.map()`, `A.reduce()` |
| `while` | Recursion, `unfold()` |

## Summary

Start small (individual functions, not whole codebases), be pragmatic, let types drive the migration, test each conversion, document team patterns, and check the added complexity earns its keep. The goal is maintainable, type-safe code — not functional programming for its own sake.

## Detail Files

- `~/workspace/custom-skills/fp-refactor/references/examples-errors-async.md` — full before/after for try-catch→Either/TaskEither (§1), callbacks→Task incl. `fromCallback` (§3), and Promise chains/traverse/race (§6). Open when writing one of those conversions.
- `~/workspace/custom-skills/fp-refactor/references/examples-option-loops.md` — full Option examples (database URL, user/manager lookup, Option→Either) and loop conversions (products, nested orders, pagination/unfold). Open for §2/§5 code.
- `~/workspace/custom-skills/fp-refactor/references/examples-reader-di.md` — full class-DI→Reader example: `AppEnv`, helpers, `updateEmail`, real adapters, mock-environment test. Open for §4 code.
- `~/workspace/custom-skills/fp-refactor/references/pitfalls-adoption.md` — full wrong/right code for the six pitfalls, five adoption strategies, and when-not-to-refactor cases. Open when reviewing a conversion or planning migration order.
