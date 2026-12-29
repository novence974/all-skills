# 08 State Config

Companion reference for the `trtc-chat` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Chat (IM) integration domain skill for Vue 3 Web: full/direct chat integration (Path A/B/C/D), customization and troubleshooting. Entered via the root trtc dispatcher after product=chat routing.

## What the skill says about this file

- 3. **Session 写入后必须 READ 验证**（见 `08-state-config.md` §8.1.3）
- - KB 读取 → `python3 -m tools.kb resolve <path>` → Read 输出绝对路径（见 `08-state-config.md` §8.0；**禁止** `../knowledge-base`）。**仅**用于 knowledge-base 条目（`chat/` `slices/` `docs/` 等）；`references/` `flows/` 等 skill 自带文件直接 Read，**禁止**走 `kb resolve`
- READ `references/01-detect-project.md` + `references/08-state-config.md` → 找根 → 写 `project_state.project_root`

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
