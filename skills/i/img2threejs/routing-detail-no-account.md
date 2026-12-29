# Routing detail: explicit no-account decider

Full legacy contract behind the summary in `grimoire/intake/routing.md` §5.1. Open this only when using or diagnosing `--no-jev-account` attestation. Default host routing needs none of it.

### 5.1 Explicit no-account routing decider

This legacy spelling is distinct from default host routing, which needs neither an account probe
nor an attestation. Never infer consent from missing credentials, login refusal, outages or uncertainty.
The legacy mode requires proof of account absence and a grant the user runs personally:

```bash
python3 forge/route.py attest-no-jev-account --workspace WS --run-id RUN --image ref.png \
  --model-id provider:model --token-budget 256000 --purpose routing --purpose build-strategy \
  --purpose quality-review --purpose repair --accept-image-disclosure
```

The command prints the disclosure, then requires the user to type the fixed phrase
`attest RUN MODEL` (run id and model id; a blind `ATTEST` is refused) on `/dev/tty`, which it opens
explicitly: a pipe or pty on stdin does not satisfy it, and with no terminal it refuses (exit 3,
`user-attestation-required`) rather than failing with a traceback. Revocation types `revoke RUN`. It prints exactly
which provider/model receives the reference images, upright images and derived crops via the host,
their original SHA256s, workspace, run, token budget and expiry. Model IDs use controller identifiers
(for example `provider:model`, not a slash-separated path). Authority is private mode-0600,
user-owned JSON in mode-0700 `$IMG2_HOME/config`, outside both workspace and skill checkout, using
no-follow reads, a file lock and atomic fsync/rename like Jev consent. Only user-run commands write
this store; workspace question/answer artifacts cannot enroll authority. Like Jev consent
(`consent authorize-decisions`), this is a user-consent boundary, not isolation from an agent or
other process running as the same OS user, which can read the same files or open the same terminal.
Two values are claims, not proofs: token usage in answers is reported by the host (core makes no
model call and cannot measure it), and the model id is what the user attested, not something core can
verify about the answering model.

V2 grants bind user/workspace/run/reference hashes/model/budget and explicitly selected purposes.
Repeat `--purpose` for routing, build-strategy, quality-review and repair as required; there is no
implicit scope. V1 grants require personal re-attestation, never automatic widening. Previous grant
bytes and journal entries are retained. Budget must be at least 64000; default expiry is 1800 seconds
(`--expires-in 1..3600`). A present credential refuses this mode with `jev-account-present`.
The check loads only auth bytes matching `jev_release_lock.json`, preferring the canonical per-user
Jev auth installation independently of mutable selected `IMG2_HOME`. Missing trusted auth bytes or
inconclusive credential storage is unknown (`credential-storage-error`), not proof of no account.
Restore pinned auth tooling/unlock storage before attesting. No provider send or key retrieval is
needed for this enrollment check; no second platform credential policy is invented.

```bash
python3 forge/route.py questions --workspace WS --run-id RUN --image ref.png \
  --objects objects.json --no-jev-account
python3 forge/route.py questions --workspace WS --run-id RUN --image ref.png \
  --objects objects.json --no-jev-account --model-answers answers.json
python3 forge/route.py --workspace WS --run-id RUN --image ref.png \
  --objects objects.json --no-jev-account --model-answers answers.json
python3 forge/route.py revoke-no-jev-account --workspace WS --run-id RUN
```

`questions` returns `questions-ready` (exit 0) with a content-addressed `questionsRef`. The host reads
that artifact and its bound images; it contains the sanitized `state`, `contextDigest`, exact
`route-questions-v3` Choice/Noul/Box questions and an `answerFormat` envelope. Copy the envelope,
replace `answers` with the model's typed answers, and supply actual input/output token counts.
The workspace-relative answer file is a closed envelope:

```json
{"kind":"img2.route-model-answers","version":1,"attestationId":"<grant id>","answers":[]}
```

Append each completed `img2.decision-advisory` to `answers`. Routing may reveal further localization/
crop-choice/selection questions. Its missing answers stop before reservation; child callbacks may
publish a fully released zero-debit reservation while returning questions, but never send to a model.
Answers cannot replace group, subject, context digest, model identity or admitted candidates.
The controller applies each group's typed schema and primary-decider thresholds. Every request
still requires a 64000-token reservation; an insufficient remaining budget refuses dispatch.

Decisions, consultation receipts and journal attempts record `decider: model:<id>`,
`presentedAsJev: false`, `decisionMode: no-account`, and `attestationId`; the command output adds
those fields (re-read from the live attestation) only once a model actually decided, and otherwise
reports `decisionMode: "no-jev-account-pending"` with no decider fields; no synthetic Jev outage
is recorded. The journal includes `no-account-attested`, `no-account-selected` and revocation.
Authority is re-read at consult, consume and verification: expiry, revocation, re-attestation,
changed reference bytes or newly present Jev enrollment invalidate it, including cached receipts.
Every deterministic eligibility/dependency/pin/output-kind veto and terminal gate still applies.
This is a user-attested primary decider, **not** the outage fallback in section 6. In this release
the attestation supports routing, not the integrated lifecycle. `forge/decision.py`,
`forge/terminal.py`, `forge/cs2_evidence.py` and `route.py --complete-child` refuse even when
the caller supplies the live grant, the attested image, answers and external policy/harness pins.
Standalone textured review uses [`attest-host-model`](docs/TEXTURED.md#host-model-review-default)
with `--purpose quality-review` and never probes Jev credentials. It cannot replace existing verdicts.
