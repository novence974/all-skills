# 01 Detect Project

Companion reference for the `trtc-chat` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Chat (IM) integration domain skill for Vue 3 Web: full/direct chat integration (Path A/B/C/D), customization and troubleshooting. Entered via the root trtc dispatcher after product=chat routing.

## What the skill says about this file

- READ `references/01-detect-project.md` + `references/08-state-config.md` → 找根 → 写 `project_state.project_root`

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
