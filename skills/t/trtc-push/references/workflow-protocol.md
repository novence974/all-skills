# Workflow Protocol

Bundled reference for the **trtc-push** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Integrate and troubleshoot TIMPush (Tencent Cloud IM Push) on Android, iOS, Flutter, uni-app, HarmonyOS and server APIs: vendor channels, APNs, badges, console limits and 800006 errors.

## Where this file is used

- - 启动字段、7 种 step status、`run_id` 跨进程恢复、`abandon_workflow`、**受控 fallback**（此时再按需读 `references/hard-rules.md` 与 `references/code-templates.md`）及**知识穷尽查网**规则，统一见 `references/workflow-protocol.md`。

## Guidance

Apply the trtc-push workflow from `SKILL.md` to the **workflow protocol** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Catalog scope and safety
- When to Use
- 核心铁律
- 产品工作流 MCP（不是 Skill 体验数据上报）
- 每轮执行顺序
- MCP 不可用（硬停止：提醒用户开启，禁止静默兜底）
- 异常恢复与查网参考
- Runtime requirements

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
