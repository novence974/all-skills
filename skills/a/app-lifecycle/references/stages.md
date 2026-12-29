# The stages, one by one

Each stage: produces, done-when, doing it well, owner's part, and the skill holding the how. *Doing it well* is distilled from prompts that walked a live Q&A product through these stages; substitute your nouns for rooms, questions, upvotes, a moderator.

Learned stack: *identity provider* Clerk, *database* Supabase Postgres, *host* Netlify. Principle first; vendor mechanism in the detail files.

---

## 0 — Brief *(optional)*

**Produces:** the short product section of the agent instructions (every session reads it) with shape declared, the brief behind it (segments, value propositions, jobs, use cases), and an **open decision-log entry** for whatever the idea leaves open. No code, design or `.env`.

**Done when:** the product section and the brief describe the product in words the owner agrees with, the shape is declared, and every question the idea left open is an open entry in the decision log.

**Doing it well:** ask first, then write, stop, list open entries (accepted-proposal exception: detail file). Never guess the unsettled — record an open entry with options; a guess in the brief reads as a decision. Declare the shape (`product-shapes.md`): workspace model, billing, anonymous public, embedded agents, member home. Strategy stays a stub until owner-confirmed (`strategy.md`).

**Skip it** when the product section and the brief already exist, or a workshop hands you the product.

**Templates:** `product-section.md`, `brief.md`, `decisions.md`.

## 1 — Screen options *(optional)*

**Produces:** open product and UX options on screens in the `propose` artifact, with picks recorded in the decision log.

**Done when:** each covered decision has a pick in the log, and the product section and brief agree with the picks.

**Doing it well:** keep the options panel in the artifact (how picks come back: detail file). Show hidden behaviour: an actor-permissions panel where relevant, and for embedded agents which agent answers and which tool calls are allowed or refused. Screenshot and check under `ui-design` before the owner picks; record each pick, options, reason and reopen trigger, and update the product section and brief. Keep screens high fidelity in the same artifact, from kit CSS or tokens; the next stage builds the kit from the picks.

**Skip it** when the accepted proposal settled these options, or no open choice needs a screen.

**How:** the `propose` skill (the `product` pack) and the `ui-design` skill. Without the `product` pack, the page is one self-contained HTML file holding only the open options on screens and their decisions, each with a recommendation, drawn under `ui-design`'s method.

## 2 — Design

**Produces:** the jobs map (`ui-design`: job in the user's words, screen, its one question, primary action); the kit (tokens, primitives, README) and artboards for the first screens, in the repository; two directions or an adopted design. No code, database or `.env`.

**Done when:** the owner picked or adopted a direction; kit, README and artboards are in the repository; every screen-building agent loads `ui-design` from installed `app-stack` (Codex: `codex plugin list` shows it enabled), no copy in the repository; **every raw value lives in the tokens, none in the kit's stylesheet**, kit floor held by a token-name test before any app screen.

**Doing it well:** start from the jobs map, the proposal's when there is one — the artboards draw the screens it names, and a screen with no job is cut; when the product replaces a tool the owner knows, start from that tool's structure. **Only the owner can approve skipping or deferring the design stage**; by default a plan that runs setup first keeps design and its artboards before any app screen, and any exception and its return trigger go in the plan. Two genuinely different directions or an adopted existing design, theming decided with the direction, and what happens after the pick: detail file.

**How:** `ui-design` — its method is what the kit must satisfy; it says which design skill leads here.

## 3 — Screens on sample data

**Produces:** the approved design running — first screens, realistic content and empty states, built from the kit, sample data behind the real seams. Member's main screen at its own **member home** route, never `/`. No database or sign-in.

**Done when:** the `ui-design` walkthrough, rendered pass, screenshot critique and audit pass with P0/P1 fixed, the owner approved the look and clicked every state at phone and desktop width, the kit tests pass, and nothing asks anyone to sign in (full list: detail file).

**Doing it well**

- **The screens call the data and action functions the first real slice will make real, never the fixtures directly**, so the swap changes what is behind the seam and not the screens. **Invent no storage in the meantime.** The plan that later introduces the database names the workspace table, the authorization functions and the first migration; screens built before it read fixtures, never invented persistence.
- **The front door's screens come with the first screens**: landing at `/` (same for every visitor), marked sample pricing where it bills, and a placeholder behind each legal link saying the text comes before launch, holding no policy sentence. Stage 8 writes the legal pages from the code and takes sample prices down (C) or replaces them from the billing file (B) before any stranger sees them.
- **The sample data fills every screen**, every tab included, so the click-through never meets an empty one; the empty states are shown on purpose, beside it.
- Kit tests, scaffolding with Cache Components off, phone-sized viewports, phase checks before preview, and inviting owner adjustments while screens are cheapest to change: detail file.
- Compose every screen from the kit; extend a primitive rather than invent one. Public screens are phone-first.

**How:** the `ui-design` skill; the `test-harness` skill for the kit tests and viewports.

## 4 — Setup

**Produces:** the identity application on its development instance (organizations on in the organization shape; test mode, owner's verification code, first test account), its own **development database project** (production's at go-live; a development branch of production instead is the owner's choice), the CLI reaching development by connection string, and keys in `.env`.

**Done when:** `.env` placeholder-free, CLI and any diagnostic MCP name development, development database empty, app boots on development keys, test mode/code/first account ready for stage 5. A development branch of production has no MCP connection.

**The owner's part** — dashboard clicks the agent cannot make, in the detail file: the identity application on its development instance, test mode with their own verification code and a first test account, organizations on with membership required in the organization shape (off in the individual shape), and the development database project and its connection string saved outside chat. **The keys go into `.env` and nowhere else — never into the chat.** A key that touched the chat is rotated in its dashboard.

**Doing it well:** unlinked CLI, each environment by its own connection string; a stand-alone development project may use a read-only, gitignored MCP connection for logs or advisors. Verify, don't assume: CLI names development and answers, any agent connection answers about the same target, nothing linked, development database empty, `.env` placeholder-free.

**How:** the `clerk-production`, `supabase-production` and `environments` skills.

## 5 — The first real slice

**Produces:** sign-in landing on the member home (signed-out sent to sign-in and back), workspaces, the first migration, the member's resources, the public surface if any — screen down to table — the signed-in browser suite, and the core docs. The long stage.

**Done when** a person can:

- sign in as two members of different workspaces and **not see each other's data**;
- take the public action from a phone without an account, where there is an anonymous public;
- take the product's **once-only action and be refused it a second time** (for a live Q&A product: join a room, ask, upvote, and be refused a second upvote);
- submit `<script>alert(1)</script>` and **see it as text**;

— and each journey has a committed end-to-end spec (signed in through the provider's own component, an account per role), the signed-in suite **passes twice in a row** as separate invocations, the public suite passes with no identity variable, the core docs and coverage map describe the slice, and the coordinator's tests pass (full list: detail file). Nothing is deployed yet, so the release checklist is not owed.

**Doing it well**

- **Stop if the setup does not point only at development.** Verify the CLI's connection string names development and nothing is linked, the optional read-only MCP answers about the same standalone project, the development database has no tables, and `.env` is filled. If development is a branch of production, ensure no MCP connection was configured for it.
- **Plan in one page; wait only for unresolved owner decisions.** The plan names the workspace table (keyed to the organization, or in the individual shape to the user), the authorization functions and the first migration.
- The first migration is applied by the CLI with the target spelled out, named after the version the migration ledger records.
- **The screens keep their shape;** what changes is where their data comes from and how people authenticate. Use the identity provider's own components, dressed to the design, never rebuilt.
- Example data for integration-fed products, implementing each journey once and rerunning it through the gate, the organization-shape harness, checking by hand without inboxes, an agent-instructions pass, and keeping going after the first summary: detail file.
- End with one summary: what exists, what the tests cover, what was left out, and how the owner checks it by hand.

**How:** the `saas-authorization` skill (workspaces, the three functions, invariants as constraints, the threat model), `supabase-production`, `clerk-production`, `test-harness`.

## 6 — Browser proof

**Produces:** the permission matrix proven in the browser, by extending stage 5's suite: who may do what, what is refused, and what is not built yet.

**Done when:** every row of the matrix is exercised by a real member of its role; every page renders, refuses or sends to sign-in as its row says, for each role, a member of another workspace and a signed-out visitor; the coordinator's touched and new tests pass; the test docs and the coverage map describe the proof; and the permissions document holds a matrix the owner has read and a "not implemented yet" section the owner believes. Its dashboard part moved to stage 4.

**Doing it well:** read the permission document against intent — the part to slow down for (detail file). Unresolved permission-policy choices go to the owner as decisions; while the owner's read is pending, this done-when stays open without holding the next stage.

**How:** the `test-harness` skill (the authenticated mile), `saas-authorization` (the matrix), `shipping-artifacts` (the permissions document).

## 7 — Publish

**Produces:** repository on the code host, first deploy with its environment, and `/health` — still development identity and database, no custom domain. **Share the URL with nobody yet:** sign-up is open, legal pages are placeholders until the front door.

**Done when:** full gate (both suites) and phase reviews passed before the deploying push, deploy green, deployed `/health` reports the database, owner can sign in from a phone that never saw their laptop. What holds stage 8: `SKILL.md` § Find the stage you are in.

**Doing it well**

- History starts at one commit holding the starting point; first push only to the owner's product repository, never a clone/fork source (detail file).
- **Name the product branch at the first push**, in the release procedure, with the production branch's name (`<name>-prod`) for later.
- **Keep the host's build configuration in the repository**, and add nothing to it that the dashboard could drift from.
- **`/health` answers only when the configuration parsed and the database replied**, so one request says which half is wrong. Open it before anything else.
- Host environment: the boot-required set, secrets marked secret, public bundle keys **at build time**, and **`APP_URL`** (base for share card, `robots.txt`, sitemap); no test variables (detail file).
- **The completed phase gets its review series before the first deploying push** (the `independent-review` skill's subject rules cover the whole phase), because the host builds what you push; push the commit that round cleared.
- **No uptime monitor yet**: a development deploy nobody uses has nothing to watch. It is proposed once go-live's done-when holds (stage 9).
- **A worker deployed against the development database is scoped away from the test accounts' workspaces, or the suites move to a database of their own, before it starts** (`test-harness`).
- Build fails: read the log from the top — it may mean **the branch is not pushed.** Committing is not publishing; every push is a deploy and gets a review round first (detail file).

**The owner's part:** the product's repository on the code host, private unless the owner wants the code public; the host's site and its environment, or a token the agent sets them with; and nothing for monitoring yet (detail file).

**How:** `release-gate` § Deploying pushes and production promotions, `environments` (branches, variables), `independent-review` (the round).

## 8 — The front door, roles and plans

**Produces:** three blocks, selected by the shape:

| Block | Applies when |
|---|---|
| **A. Organizations and the second role** | the workspace model is *organization* |
| **B. Billing** — paid limits and the pricing page | billing is the provider's billing, in the organization shape; skipped with *none* |
| **C. The public front door** — landing and legal | always |

**Block C never moves behind the product's further feature phases** (`SKILL.md` § Order the work by what the owner will see). Its stage-3 screens become true here: the landing, and the legal pages written from the code (`legal-pages`) and approved. **Sample prices never reach a page a stranger can open**; a plan may split the blocks (C first, B before go-live, A when worth it), with the pricing display taken down until block B (detail file).

**Done when**, block by block: *(A)* organization boundaries and both roles enforced server-side, the second role working on every surface; *(B)* plan limits enforced under concurrency, capacities from the plan module, signed-out pricing readable from the billing file; *(C)* finished landing and legal pages for signed-out visitors **on a phone**, no price or plan card before block B, a preview card on a pasted link, nothing unguessable-id indexable, coordinator's tests passing (full list: detail file).

**The owner's part, first:** blocks A/B need **dashboard settings the agent cannot create, each silently changing what code may do** — do them before the build (detail file).

**Doing it well**

- **Gate on features, never on plan names and never on roles.** A caller holding no paid feature is on Free, and a missing or renamed feature fails towards Free. Limits are enforced inside the transaction, under concurrency (the `saas-authorization` skill). **Roles decide who may act; features decide how much.**
- The provider's pricing table as checkout, legal pages, selling only what runs, legal copy matching the code, search and sharing, and test modes only — never a real charge: detail file.
- **The landing is the same for every visitor and reads no session** (`default-choices.md`). Focus on members who will run it: who for, core benefit, jobs and pains, before/after, practical objections (no installation, any browser, free plan only with billing). Research comparables; name none on the page.
- **Every public page is phone-first; assert the layout, not just the DOM**: one column at a phone width, no sideways scroll. **The public pages share one navigation**: a visitor who looks at the price, once there is one, must not lose the way in.
- **Check by hand the things a test cannot see** — the paid tier really granting more, the front door on a real phone, and a pasted link's preview card — then read the permission document again, as in stage 6 (detail file).

**How:** `clerk-production` (organizations, roles, billing), `saas-authorization` (roles versus entitlements, quotas), `ui-design` (what a screen may claim), `test-harness` (layout assertions, raw-response cards), and `default-choices.md` for the front door, pricing, legal and share-card defaults.

## 9 — Go live

**Produces:** production resources separate from development — identity production instance (own keys, email DNS, legal consent), real payment account and billing file applied if it bills, production database migrated via the unlinked CLI, host production environment with **secrets generated afresh, never copied from development**, the production branch and custom domain (full list: detail file). Each dashboard change gets its screenshot.

**Enter it** when the owner says the product is ready for a real audience, after the front door and its legal pages are live.

**Done when:** production serves the reviewed commit on production keys, `/health` answers ok, a stranger can sign up on a phone with legal consent and is read back in production, tokens are scoped, recorded and time-boxed ones revoked, setup secret keys are deleted or rotated, nothing sold is unbuilt, legal pages match the code and are owner-approved, and the environment record holds the verified production mapping with its date (full list: detail file; the same list is `release-gate`'s go-live).

**Doing it well:** the first release's review covers the whole product and runs **before** the production branch exists; on the owner's **go**, creating the production branch from the cleared commit *is* the promotion, and from then on the product branch never builds with production's values. Once the done-when holds, propose the uptime monitor. Promotion order, hosted CI, and the monitor's terms: detail file.

**The owner's part** — the clicks that commit the account, and the go each production step waits for: detail file.

**How:** the `release-gate` skill (go live), `environments`, `supabase-production`, `clerk-production`.

## 10 — Every release after

**Produces:** the release checklist with evidence, the independent review over the whole unreleased range, the audits proposed on the release's changes, the owner's **go**, the promotion, and the checks after it. At each release the agent instructions get their pass (the `agent-instructions` skill), the plan's status is brought current, the previous release's narrative moves to the history, and finished stage briefs move with it.

**Done when:** the post-promotion checks pass.

**How:** the `release-gate` skill; `independent-review` for the review loop.

## 11 — What comes next

**Produces:** a proposal, not a build: the capability whose trigger fired (`capabilities.md`); owner says go, next phases enter the plan with their own done-whens. No default stage or example prompt, on purpose.

## Detail Files

- `references/stages-0-3-detail.md` — stages 0–3 extended guidance; open with `muse.read` when running them.
- `references/stages-4-6-detail.md` — setup dashboard work, first-slice and permission-matrix guidance; open with `muse.read` when running stages 4–6.
- `references/stages-7-8-detail.md` — publish rules, front-door dashboard settings and hand checks; open with `muse.read` when running stages 7–8.
- `references/stages-9-detail.md` — go-live promotion, monitor and owner's clicks; open with `muse.read` when running stage 9.
