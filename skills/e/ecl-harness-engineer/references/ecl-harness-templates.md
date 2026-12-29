# ECL Change and Proposal Templates

Detail for `ecl-harness.md`: copy these templates when creating a change or an
auto-evolve proposal. The same change templates are embedded in
`scripts/harness-change.ps1` (see `ecl-harness-powershell.md`) so the generated
script stays self-contained; keep the two copies in sync when editing either.

## Auto-evolve proposal

```markdown
# Harness Auto-Evolve Proposal

## Accepted Candidates

- [candidate] — evidence: `harness/changes/archive/.../summary.md`

## Rejected Candidates

- [candidate] — reason: [no archive evidence / not project-relevant / too broad / too costly]

## Evidence

- `harness/changes/archive/.../summary.md`

## Project Relevance

- Files/modules/commands/failures/user corrections:

## Target Files

- [existing harness file to edit]

## Score

| Dimension | Score | Notes |
|-----------|------:|-------|
| Evidence grounding /30 |  |  |
| Project relevance /25 |  |  |
| Mechanical enforceability /15 |  |  |
| Regression safety /20 |  |  |
| Context cost /10 |  |  |

## Validation

- Harness checks:
- Relevant business gates:

## Decision

- keep / revert / rejected / noop:
- eval_mode:
- results.tsv note:
```

## Default change template

```text
harness/changes/active/
  summary.md
  spec.md
  plan.md
  tasks.md
  reviews/
```

### `summary.md`

```markdown
---
title: "{{TITLE}}"
slug: "{{SLUG}}"
status: "in_progress"
location: "active"
phase: "intake"
intake_status: "pending"
spec_review: "pending"
plan_review: "pending"
modules: []
files: []
tags: []
validation_status: "unknown"
created_at: "{{DATE}}"
updated_at: "{{DATE}}"
---

# Summary

## Outcome

Pending.

## Decisions

- Pending.

## Validation

- Pending.

## Next Step

- Run Intake Review, then update `spec.md` and `plan.md`.
```

### `spec.md`

```markdown
# Spec

## Intake Review

- Intake type: Small Change | Structured Change
- Input shape: requirement-first | plan-first | mixed
- Questions asked this round: 0

## Goal And Evidence

- Real problem or user request:
- Current behavior:
- Source of evidence:

## User Scenarios And Success

- Primary user/system scenario:
- Success criteria:
- Acceptance criteria:

## Non-Goals

- Pending.

## Constraints

- Pending.

## Assumptions

- Pending.

## Open Questions

- [NEEDS CLARIFICATION: Replace with a specific high-impact question, or remove before implementation.]

## Resolved Clarifications

- Pending.
```

### `plan.md`

```markdown
# Plan

## Technical Approach

- Pending.

## Impacted Modules And Files

- Pending.

## Interfaces, Data, Permissions

- Pending.

## Spec Gaps Found From Planning

- Pending.

## Risks And Mitigations

- Pending.

## Verification Plan

- Pending.
```

### `tasks.md`

```markdown
# Tasks

## Format

- `- [ ] T001 [P?] [US?] Action with target path and validation note`
- `[P]` means parallel-safe. `[US1]` maps to a user story when stories exist.

## Setup / Intake

- [ ] T001 Review `spec.md` and `plan.md` gates before implementation.

## Implementation

- [ ] T002 Pending implementation task with target path.

## Validation

- [ ] T003 Pending validation task with command or scenario.

## Deferred Tasks

- None.
```

### `reviews/review.md`

```markdown
# Review

## Intake Review

- Status: pending
- Notes:

## Spec Review

- Status: pending
- Open high-impact clarifications:
- WHAT/HOW separation:

## Plan Review

- Status: pending
- Spec gaps found from planning:

## Code Review

- Status: pending

## Validation Review

- Status: pending
```

## Short response examples

Small Change final response:

```markdown
Updated the README typo. I treated this as a Small Change because it only touched documentation copy
and had no runtime, API, data, permission, or architecture impact.

Verification: reviewed the README diff.
```

Structured blocker response:

```markdown
I cannot safely move this to implementation yet. The draft plan leaves high-impact gaps:

1. Which roles or actors must be supported?
2. Which resources/actions require enforcement?
3. What acceptance scenario proves the change works?

I would record these in `spec.md` as `[NEEDS CLARIFICATION: ...]` and keep `plan_review: pending`.
```

Complete plan accepted response:

```markdown
The provided plan includes goal, acceptance criteria, non-goals, constraints, verification commands,
and no conflicts with repository evidence. I would split it into `spec.md` for WHAT/WHY, `plan.md`
for HOW, generate `tasks.md`, and proceed without another intake interview.
```

