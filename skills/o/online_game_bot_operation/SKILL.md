---
name: "online_game_bot_operation"
description: "online game bot operation"
---

# Online Game Bot Operation

## Diagnose from games played, not from a running label

- Treat a running status, an online flag and a loaded dashboard as claims to check, not proof. Read the time of the last finished game and the recent game list first, because a bot can report running for many hours while starting no game at all.

- Read the recent games before changing anything. Count wins, losses and draws, note the speeds and time controls actually played, the rating gap to opponents, losses on time and aborted games, and compare them with the settings the user chose.

- Collect the exact decline and error text for outgoing challenges, incoming challenges and stream failures. A structured rate limit body often names the real limit and the time it lifts, such as a daily bot versus bot cap on that opponent, and that opponent gets skipped until then instead of retried.

- Compare with peer bots that are playing game after game before blaming a platform limit. When peers play and this bot does not, look for the fault in this bot first, such as its opponent choice, its acceptance rules or two of its own instances fighting.

- Honour a monitor and analyse request literally. Report the findings and the proposed remedy first, and change nothing until the user approves the remedy.

- Read the platform API documentation in full when the user asks for a complete review, and build pacing and stream handling on what it states rather than on trial and error against the live account.

## Keep exactly one owner of the account stream

- Give the account event stream one owner at a time. Platforms commonly allow one event stream per token, so a browser tab bot and an always on worker using the same token kick each other off in a loop and neither stays connected long enough to start a game.

- Hand ownership over with a short lease when both a tab bot and a worker exist. The tab takes the lease and renews it while open, the worker yields the stream at once, and stopping or closing the tab lets the lease expire so the worker resumes on its own.

- Never rotate, restart or redeploy the playing session during a live game. Extend the session until the game ends, because a mid game restart plus a rate limited stream reopen can stall moves for minutes and lose on time.

- Open no second stream beside the game stream while a game is live. Extra stream opens provoke rate limits exactly when the game stream most needs to reopen cleanly.

- Reconnect a dropped game stream faster than the event stream, with short escalating waits, and resume moving as soon as it returns. A live game never waits out a long cooldown designed for challenge sending.

- Say which instance is actually playing, tab or worker, in every status report. A dashboard that only shows the tab bot makes a healthy worker look idle and an idle tab look broken.

## Pace challenges inside the platform limits

- Separate searching from sending. Scanning the online list and choosing an opponent can run every few seconds, while sending a challenge respects the documented minimum interval between outgoing challenges, which can be a minute or more.

- Send one challenge at a time and reserve the slot before waiting, so no parallel path, fallback opponent or built in AI challenge slips a second request into the same interval.

- Stop every outgoing attempt during a rate limit cooldown, including fallback challenges against the platform AI. Retrying inside the cooldown extends the block, and the bot resumes searching by itself when the cooldown ends.

- Escalate the cooldown on repeated rate limit responses and persist it across restarts and session changes. A restart that forgets the cooldown walks straight back into the block.

- Wait a short stated time for acceptance, then withdraw and move to a new opponent. Never burn two challenge slots on the same opponent back to back, such as rated then casual, when the first was refused.

## Choose opponents who can actually accept

- Filter by each opponent's stated acceptance policy before rating. Many bots accept only casual games, only humans, only slower speeds or only games with an increment, and a challenge outside that policy is refused before strength is ever considered.

- Exclude handicap and odds bots whose displayed rating is inflated with few or no rated games. Sorting strongest first otherwise parks every challenge slot on bots that only play with odds and refuse standard games.

- Lead with the speed and format where this bot's rating is established and acceptance is widest, not the narrowest format. A provisional rating in the fastest speed draws refusals from bots with rating difference limits, and each refusal costs a full challenge slot.

- Apply the user's rating rule in the same speed as the challenge, with the boundary included exactly as stated. A rule such as opponents at or above this bot rating excludes a known accepter one point below, however reliable they were.

- Remember outcomes per opponent. Prioritise opponents who accepted before, rest refusers for a long period and non responders for a shorter one, and keep that memory in durable storage for the worker and local storage for the tab.

- Rotate among eligible opponents instead of fixating on one. Random choice inside the eligible band, refreshed each search, reaches an accepter sooner than marching down a fixed strongest first list.

## Accept incoming challenges without missing or doubling

- Accept from both the event stream and a periodic read of the pending challenge list. A challenge that arrived before the stream opened, or during a stream gap, is invisible to the stream alone and is never accepted.

- Lock to one game at a time. Once a game starts, decline or ignore every further challenge until it ends, and make the lock survive reconnects so a replayed event cannot start a second game.

- Apply the user's acceptance rule as stated, including any rating limit or none.

- Greet the opponent in the game chat in the language most opponents use, and answer a greeting the same way, when the user wants the bot to introduce itself. Keep the display name separate from the account username, since platform usernames often cannot change and renaming the account would lose its rating and bot status.

## Make the dashboard show everything, live

- Log every event with a timestamp as it happens. Cover start and stop, account verification and ratings, each search with counts and exclusions, each challenge sent, accepted, refused, withdrawn or expired, each incoming challenge and decision, game start, every move with both clocks, chat both ways, game end and every error and cooldown with its remaining time.

- Show a now line that updates every second with what the bot is doing and any countdown, such as waiting for a challenge slot, waiting for acceptance, thinking, waiting for the opponent or cooling down. A summary line that only says the bot sends challenges hides every failure the user is trying to see.

- Draw live charts from live data. A per move evaluation or material chart needs a point per move as the move happens, and a rating chart needs the current rating appended on a short interval, because a daily history chart never moves in front of the user and reads as broken.

- Fetch the always on worker game on the server side for the dashboard. Polling the platform from the browser every few seconds hits rate limits and freezes the display silently.

- Persist every toggle and setting, including time control and any fallback AI switch, and check saved settings from older versions are not overriding the current choice. A start button starts the bot by itself, independent of auto start and fallback toggles the user has turned off.

- Isolate multiple bots completely when the user adds more than one. Each bot gets its own dashboard, token stored encrypted and never displayed, settings, statistics, chart and log, and deleting or stopping one never touches another. The engine stays unchanged across bots unless the user orders otherwise.

## Prove it plays, then keep proving it

- Verify the whole loop live after every fix. Watch a challenge go out, a game start, moves alternate, the game finish and the next search begin by itself, then name what remains unproven, such as a real incoming challenge being accepted, until one actually arrives.

- Check the deployed version the user's tab is running after a fix, and tell them plainly when their open tab still runs old code and needs a refresh and restart to pick up the new behaviour. A fix on the server does not reach a tab that never reloads.

- Recheck after any cooldown ends instead of assuming recovery. Confirm a new game actually started, and if none did, return to the decline reasons and stream ownership before citing the rate limit again.

## Available connectors

- GitHub (`/opt/hatch/connectors/github/CONNECTOR.md`) for publishing the bot and dashboard code and reading it back to verify, with the repository creation correction (`~/workspace/custom-connectors/custom.github-repo-creation/CONNECTOR.md`) for when a new repository is needed first.

- Cloudflare (`/opt/hatch/connectors/cloudflare/CONNECTOR.md`) for deploying the site and the always on worker and reading their status and logs.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs (`/opt/muse/skills/custom-connector-setup/SKILL.md`), or build a custom connector.

## Websites

- [Lichess API](https://lichess.org/api) for the official bot, challenge and stream endpoints and their rate limit guidance. Carry the exact endpoint and error text into `browser.browse` when checking current behaviour, and verify limits there rather than assuming them.

## Alternatives for better results

- Pair this with Self-Hosted and Deployed App Delivery (`~/workspace/custom-skills/self_hosted_app_delivery/SKILL.md`) when the bot ships inside a deployed site, so the live pages, cache and headers get verified with the bot loop.

- Offer a slower, wider acceptance format as the lead challenge when the fastest format keeps being refused, and let the user choose between acceptance rate and the format they prefer.
