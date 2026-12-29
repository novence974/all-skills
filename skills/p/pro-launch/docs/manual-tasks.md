# Manual Tasks

Bundled reference for the **pro-launch** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Build an app or product from 0 to 1, taste-first, with phase gates: references, naming, style frames, UI loop, launch video, GTM and shipping. Use for 做产品, 起名, 找参考, UI 太丑, launch plans.

## Where this file is used

- 只问四类：**口味、花钱、对外发布、账号登录付款**。其余一律自己查、自己定、做完告诉他（放哪、下载不下载、先做哪个、要不要初始化 git）。缺材料先翻项目文件夹、`docs/`、记忆、`~/.claude/ai-history/`，找不到再自己调研。需要他本人做的事进 `docs/manual-tasks.md` 一次列全。

## Guidance

Apply the pro-launch workflow from `SKILL.md` to the **manual tasks** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use This Skill
- 他最在意的 8 件事（全文：`references/user-repeated-demands.md`，带 ★ 的会被 phase_gate 检查）
- 开工三步（每次，不问用户小事）
- 阶段流程：必须产物 → 通过门槛
- 不问小事（硬规则）
- 铁律（违反就会被用户打回）
- 脚本（`scripts/`，都能直接跑）
- Runtime prerequisite

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
