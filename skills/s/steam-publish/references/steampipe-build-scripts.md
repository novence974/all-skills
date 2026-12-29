# Steampipe Build Scripts

Bundled reference for the **steam-publish** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

Publishes or updates a game on Steam with Steamworks and SteamPipe: depots, app_build .vdf scripts, steamcmd uploads, beta branches, SetLive, store review and Coming Soon.

## Where this file is used

- build-script, CI and troubleshooting detail lives in `references/steampipe-build-scripts.md`.

## Guidance

Apply the steam-publish workflow from `SKILL.md` to the **steampipe build scripts** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- Limitations
- When to use
- One-time setup (the user does these)
- Continue the workflow

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
