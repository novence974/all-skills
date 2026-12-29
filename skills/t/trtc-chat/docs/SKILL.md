# Skill

Companion reference for the `trtc-chat` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Chat (IM) integration domain skill for Vue 3 Web: full/direct chat integration (Path A/B/C/D), customization and troubleshooting. Entered via the root trtc dispatcher after product=chat routing.

## What the skill says about this file

- 1 | 本轮已由 `trtc/SKILL.md` 路由至本文件（正常路径）
- 2 | `.trtc-session.yaml` 存在且 `product=chat` 或 `active_domain_skill=trtc-chat`，且本轮 Agent 已先 Read `../trtc/SKILL.md` 并完成其 §-1
- 2. 先 Read `../trtc/SKILL.md`，从 §-1 重新走 session guard → 分类 → 路由
- **IM 纯咨询（Path D）**：由 Root 路由至 `docs/SKILL.md`，**不要**在本文件 Step 0 偷跑 Path D。
- 命中 → **STOP 本集成流**；应由 Root 已路由至 `docs/SKILL.md`。若尚未路由，Read `../trtc/SKILL.md` §A 后进入 `docs/SKILL.md`。
- ❗ 路由至 `docs/SKILL.md` 后 **不要**再 Read `path-d-signals.yaml`（门禁已完成；后续见 `docs/SKILL.md` → `05-path-d-script.md` D.1）。

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
