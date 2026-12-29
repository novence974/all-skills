# Code Templates

Bundled template for the **trtc-push** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Integrate and troubleshoot TIMPush (Tencent Cloud IM Push) on Android, iOS, Flutter, uni-app, HarmonyOS and server APIs: vendor channels, APNs, badges, console limits and 800006 errors.

## Where this file is used

- - 启动字段、7 种 step status、`run_id` 跨进程恢复、`abandon_workflow`、**受控 fallback**（此时再按需读 `references/hard-rules.md` 与 `references/code-templates.md`）及**知识穷尽查网**规则，统一见 `references/workflow-protocol.md`。

## Template

Replace every `{{placeholder}}` with the project's real values before use. Delete sections that do not apply instead of leaving them empty.

```text
Title: {{title}}
Owner: {{owner}}
Goal: {{goal}}
Inputs: {{inputs}}
Steps: {{steps}}
Output: {{output}}
Verification: {{how the result is checked}}
```

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
