# Usersig Handling

Companion reference for the `trtc-conference` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Build a TRTC Conference Web app step by step: capability overview, scenario matching, integration mode selection, screen sharing, in-meeting chat, feature extension and troubleshooting.

## What the skill says about this file

- 3. **UserSig 生成规则**：按 `usersig_source` 分支（见 `references/usersig-handling.md`）：`local-dev` → bundled signing lib + `getBasicInfo(userId)`（SecretKey 只写入 `src/config/basic-info-config.ts`，不进 session）；`console` → placeholder + 控制台粘贴；`backend` → 后端 API skeleton。任何路径均不得手写 `crypto-js`/`pako` 签名器，不得在浏览器端暴露 

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
