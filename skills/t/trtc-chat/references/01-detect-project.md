# 01 Detect Project

Bundled reference for the **trtc-chat** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Chat (IM) integration domain skill for Vue 3 Web: full/direct chat integration (Path A/B/C/D), customization and troubleshooting. Entered via the root trtc dispatcher after product=chat routing.

## Where this file is used

- READ `references/01-detect-project.md` + `references/08-state-config.md` → 找根 → 写 `project_state.project_root`

## Guidance

Apply the trtc-chat workflow from `SKILL.md` to the **01 detect project** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Catalog scope and safety
- When to Use
- 前置说明
- §0 Cross-IDE 执行契约（最高优先级）
- §1 Phase 状态机
- 入口：读取 session 状态
- Step 0 — Path D 预检
- Step 1 — 项目探测

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
