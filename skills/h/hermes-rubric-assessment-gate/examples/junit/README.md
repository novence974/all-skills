# Readme

Companion reference for the `hermes-rubric-assessment-gate` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Gate saved Hermes Rubric 1.2.3 assessments offline on evidence coverage and a caller-defined score threshold, with JUnit output for CI.

## What the skill says about this file

- tags: [agent-evaluation, evidence-coverage, junit, ci]
- Use an existing Hermes Rubric 1.2.3 assessment JSON to decide whether a CI check should pass, fail on score, hold for wider inspection, or report an input error. The [synthetic partial assessment](https://github.com/hermes-labs-ai/hermes-rubric/blob/87254a798a7fe7737b2094952509cfe7ad1cc716/examples/
- Use Python 3.10 or later and a reviewed copy of the [pinned source](https://github.com/hermes-labs-ai/hermes-rubric/tree/87254a798a7fe7737b2094952509cfe7ad1cc716/examples/junit) in a temporary directory. Obtain approval before downloading if you need a copy. The replay uses only Python's standard li
- **Replay the public controls.** From `examples/junit` in the pinned source, run the following with a POSIX shell. The `missing` case points to a file absent from the pinned source.
- if python3 export_junit.py --minimum-score 8 \
- report-path: ${{ runner.temp }}/assessment-junit.xml

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
