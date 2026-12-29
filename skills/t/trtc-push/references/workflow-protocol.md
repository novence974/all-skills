# Workflow Protocol

Companion reference for the `trtc-push` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Integrate and troubleshoot TIMPush (Tencent Cloud IM Push) on Android, iOS, Flutter, uni-app, HarmonyOS and server APIs: vendor channels, APNs, badges, console limits and 800006 errors.

## What the skill says about this file

- - 启动字段、7 种 step status、`run_id` 跨进程恢复、`abandon_workflow`、**受控 fallback**（此时再按需读 `references/hard-rules.md` 与 `references/code-templates.md`）及**知识穷尽查网**规则，统一见 `references/workflow-protocol.md`。

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
