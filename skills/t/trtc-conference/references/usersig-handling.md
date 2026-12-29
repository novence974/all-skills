# Usersig Handling

Bundled reference for the **trtc-conference** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Build a TRTC Conference Web app step by step: capability overview, scenario matching, integration mode selection, screen sharing, in-meeting chat, feature extension and troubleshooting.

## Where this file is used

- 3. **UserSig 生成规则**：按 `usersig_source` 分支（见 `references/usersig-handling.md`）：`local-dev` → bundled signing lib + `getBasicInfo(userId)`（SecretKey 只写入 `src/config/basic-info-config.ts`，不进 session）；`console` → placeholder + 控制台粘贴；`backend` → 后端 API skeleton。任何路径均不得手写 `crypto-js`/`pako` 签名器，不得在浏览器端暴露 

## Guidance

Apply the trtc-conference workflow from `SKILL.md` to the **usersig handling** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Catalog scope and safety
- When to Use
- 前置说明
- Direct-Route Bootstrap
- 入口：读取 session 状态
- intent 路由
- A2-Qpre — 能力概览（Conference 专属，每次会话仅展示一次）
- 场景检测（A2-Q0 前置步骤）

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
