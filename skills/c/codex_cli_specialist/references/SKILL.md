# Skill

Companion reference for the `codex_cli_specialist` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

>

## What the skill says about this file

- The agent converts Claude Code skills to Codex-compatible format, validates cross-platform compatibility, and builds skill registry manifests. It generates `agents/openai.yaml` configurations from SKILL.md frontmatter, runs up to 21 compatibility checks across both platforms, and produces `skills-in
- - **Skill conversion** — turn a Claude Code SKILL.md into a Codex-compatible skill by generating `agents/openai.yaml` and copying scripts/references/assets.
- - **Source path:** the SKILL.md or skill directory to operate on (the input the scripts read).
- python3 scripts/codex_skill_converter.py assets/sample_skill/SKILL.md --output-dir out
- [FAIL] agents/openai.yaml not found - required for Codex CLI. Fix: python3 scripts/codex_skill_converter.py <skill>/SKILL.md
- `codex_skill_converter.py` | Generate `agents/openai.yaml` from SKILL.md frontmatter and copy scripts/references/assets | `--output-dir DIR`, `--format text\|json`

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
