---
name: "self_hosted_app_delivery"
description: "self hosted app delivery"
---

# Self-Hosted and Deployed App Delivery

## Keep the approved version as the baseline

- Archive the last version the user approved, including its look, before starting a new build, and compare the new build against it so a rewrite does not quietly lose the design, colours or layout they already liked.

- Bump the version on every delivered package and state what changed from the previous one, so the user and you can tell which build is actually installed when something fails.

- Name the blockers that sit outside the package before the user installs, such as a domain, HTTPS, a payment account or a provider key, and say which features stay off until each one is in place.

## Make the installer carry its own prerequisites

- Assume nothing beyond the base operating system is present on the target. Check for every tool the install needs, such as an archive extractor, a language runtime, a database and a web server, and install the missing ones in the installer or stop early with one command that installs them all.

- Make the installer work from any current directory with absolute paths, run safely a second time, and tell a fresh install from an update so an update preserves existing data, uploads, settings and secrets instead of reseeding over them.

- Give install and update commands as one copyable line each, chained so they still work when a chat app collapses line breaks, and never rely on the user pasting several lines into a terminal in order.

- Print a short log and a clear success or failure line from the installer, with the address to open and the next step, so a half-finished install is visible instead of silent.

## Test the way the user will run it

- Run the exact package and the exact commands you will hand over in a clean, isolated environment that matches the target system, not only in the build folder where dependencies and data already exist.

- Smoke test the installed result end to end. Open the home page, sign in with the delivered credentials, confirm the session survives a redirect and a page reload, sign out, and run the main flows the user asked for.

- Test the update path over the previous version as well as the fresh install, and confirm accounts, data and settings survive it.

- Use the real runtime and the real service for the delivery test when one exists, such as a real local model server with a real downloaded model, a real account and login, a real conversation and a real file task checked on disk. Mock and simulated services are fine for unit tests, but they are not the test of record for delivery, and a user who asks for real testing gets a real run or a plain statement of what blocked it.

- Fit the real test to the resources available instead of skipping it. Use the smallest real model or dataset that exercises the path when the full one is too large for the test environment, and name what that leaves unproven, such as the large default model, download time on the user machine, or direct mouse and keyboard control. Note where a small model limits quality, such as recall, so a weak answer is not mistaken for a broken feature.

- Check heavy visuals such as canvas or WebGL scenes for size on screen and frame cost on a modest device. Cap pixel ratio and particle counts, and pause work off screen.

## Prove the deployed loop repeats on its own

- Verify a deployed page at its live address, through the navigation a visitor actually uses, and check for console and network errors there. A page that exists in the repository, or a route that only works when typed, is not a working page, and the user finding it broken or unreachable after a success report means the live check was skipped.

- Measure how the deployed site loads on a modest device before calling it done, and load heavy engines and scenes such as a 3D renderer only on the pages and actions that need them. A correct site that loads very slowly reads as broken, so report the load cost and what was deferred.

- Click every main navigation item on the deployed site at desktop and mobile widths and confirm its menu or page visibly opens. A menu rendered outside a sidebar that clips overflow, or a destination missing from the navigation table, leaves the button looking dead while the markup and tests look correct, and a navigation that worked in the first release can break this way in a later one.

- Treat a status reply, a loaded page or one completed cycle as a starting point, not proof. When the promise is an automatic repeating loop, watch one full cycle finish and the next one start by itself, with no manual button press and no browser tab held open, before reporting it working. Name plainly which part is still unproven, such as repetition, accepting incoming work, or surviving a rate limit cooldown.

- Say which instance owns the loop and keep exactly one owner running. A tab bound runner stops when the tab closes and must never be described as always on, and running it beside the server worker at the same time makes two actors compete for the same work.

- Turn on the platform logs and observability before the first real deploy, not after a failure. When a worker status endpoint returns a platform exception, report the worker as down rather than running, and use the logs to find the cause instead of redeploying the same code blindly. Deploying the identical code to a throwaway worker separates a code fault from stuck state, a bad secret or a broken named instance.

- Respect the external service rate limits inside the loop design. Searching for work on a short interval is not permission to send a request on that same interval, and after a too many requests response the loop stops outbound attempts, backs off for a stated cooldown and keeps only the paths the service still allows, such as accepting incoming work.

- Check whether the user closed or parked a site themselves before alerting that it is down, and stop its watch when they say they closed it. A down alert for a site the user deliberately shut down is noise, not monitoring.

## Match the approved design on the live site, headers and cache included

- Show preview images and get the design direction approved before building when the user asks to see and edit the design first. Build only the direction they chose and drop the rejected ones instead of blending them back in.

- Clone the exact colours the user supplies or the approved reference shows, and measure the computed styles on the rendered pages against those values. Approximating a palette, inventing an accent colour they never chose, or describing the colours back instead of applying them all read as not following the design.

- Sweep the palette and layout across every surface, including login, admin, privacy, error pages and the mobile shell. A leftover colour from the previous theme on one page means the sweep was partial, however correct the home page looks.

- Screenshot the deployed site itself at desktop, tablet and mobile widths and inspect the images yourself for overlap, clipping, cut off sidebars and horizontal scrolling before reporting the design done. A build report, passing tests and screenshots of the local build are not proof of the live pages, and a user screenshot showing overlap outranks all three.

- Test with the production response headers applied, not only a local server without them. When a content security policy allows inline script or style by hash, recompute every hash whenever that inline block changes and add a regression test that fails when a hash in the headers no longer matches, because a stale hash silently blocks the pre paint or theme script in the live browser and collapses the layout while every local test still passes. Treat any console policy violation on the live pages as a failure.

- Bump the service worker cache version on every deploy that fixes layout or behaviour, register it so updates are picked up immediately, and verify the live version marker or asset actually changed. A fixed cache name serves the old build to returning visitors, and telling the user to hard refresh is not verification that the fix reached them.

- Lay interactive surfaces such as a board or canvas out in normal flow or a grid, never under an absolutely positioned overlay column. An overlay reserves no space, overlaps its neighbours especially in right to left layouts, and swallows the clicks meant for the surface beneath it, so test a real click or move on the deployed page and not only that the surface renders.

- Keep one editor at a time on the same site, or merge each change over the latest main and recheck the pages after merging. Parallel edits to the same pages overwrite each other and produce a live site nobody actually reviewed.

## Separate login failures from session failures

- Treat a repeated wrong password report as a defect to reproduce, not a typing mistake. Check whether the seed or update overwrote the stored hash, whether the reset command actually changes the credential the login reads, and whether the delivered password matches the one the installer set.

- Check the session separately from the password when sign in appears to succeed but the user lands back at the login page. Look at the Secure cookie flag over plain HTTP or a bare IP address, the cookie domain and SameSite setting, and proxy headers behind a reverse proxy.

- Ship a tested password reset command with every package that has accounts, as one copyable line in the delivery message, rather than inventing it after the user is locked out.

- Ask for diagnostics through one command that prints service status and recent logs with secrets redacted. Never ask the user to paste an environment file, a password or a key into chat to debug an install.

- Keep an owner only login page plain. Label it only as sign in, with no copy revealing that it is the owner or admin page, whose email it expects or what code to enter, no sign up option, and access enforced on the server for every visitor and ordinary account. Hints on that page tell an attacker exactly what to target.

- Screenshot the login and sign up forms at desktop and mobile widths as part of the design check. Labels must fit their fields, buttons must sit clear of the password field, and the form stays where the user asked, such as centred, instead of drifting with the layout.

- Say plainly where the owner credential is set and how the user changes it, through the platform secret store or their own settings, and test that exact credential path before delivery. A login page whose password nobody can locate is a lockout, and the password itself never travels through chat.

## Build security in before delivery

- Audit the package before handing it over, not only when the user asks. Cover authentication and authorization on every route, CSRF protection, output escaping, parameterised queries, upload validation, rate limiting on login and forms, and security headers.

- Keep real secrets, sample credentials that look real and private data out of the package, its logs and its screenshots. Sample content that must be replaced before launch is labelled as such in the delivery message.

- Report the audit scope and its limits plainly. Say what was checked and what was not, and never claim a build is free of vulnerabilities.

## Prove execution instead of describing it

- Verify any claim that a worker, agent or background job really runs by sending one real task through the installed system and watching it reach a finished result. An echo of the input, a queued row nobody picks up or a reply with no artifact is a failure, not a demonstration.

- Label mock, simulated and queued behaviour as such in the delivery message, and say exactly which key, account or connection turns the real path on. Include one sensitive request in the real test to confirm it stops for approval with nothing executed.

- Show live status from a real source, such as a worker heartbeat, queue state and per task progress, so the user can see work happening rather than trusting a label. Surface a stalled or idle worker as an error state instead of leaving tasks waiting silently.

## Rename a project completely when asked

- Sweep every surface when the user asks for a full rename, not only the visible title. Cover site pages and navigation, documentation and reports, package folder and archive name, model and tier names, environment variables, internal module and file names, client and extension names, and the session cookie name.

- Keep silent backward compatibility where a rename would otherwise break a working install, such as reading the old environment variables and reusing an already downloaded model under its old name without a new download. Name the remaining old name mentions and why each stays, such as that compatibility shim or the user account name, which is not the product name.

- Verify the rename in the running app, opening the main pages and confirming the new name in titles and no old name on any page, and warn the user if a changed cookie name means signing in once more while their data stays intact. Remove old named files from any repository copy as well as adding the new ones.

## Publish to the user repository without exposing it

- Verify the repository is private and selected for access immediately before pushing code the user wants kept private, and never push first and make it private after. If it is still public or not yet selected, stop and give the one step that fixes that.

- Check what the push route actually carries before claiming the repository copy is complete. A text only snapshot push drops binary assets such as fonts and icons, so say plainly that the repository version runs with fallbacks while the delivered archive is complete, and exclude caches, virtual environments, quarantined old versions and any secret bearing files after scanning for real keys.

- Read the repository back after pushing and confirm the version marker, the main documentation and the new commit are present, rather than trusting the push result alone.

## Deliver and repair

- Deliver the explanation, the finished package and the commands together, in the presentation form the user asked for, with what was verified and what remains untested stated separately.

- Take a size, tier or model name the user states literally. When they name a size, give the option that matches that size and state its exact tier name and size, and never relabel a different tier as the size they asked for. When they correct the tier, switch to the corrected one without reoffering the rejected one.

- When the user asks only for the file or only for the run command, send just that, with the address to open after it starts. A repeated short ask means the longer delivery message did not land as the thing they wanted.

- When the user reports a failure, reproduce it from their redacted logs, fix the package, add a regression check for that failure and redeliver. Do not send the same package back with only new instructions to retry.

## Available connectors

- GitHub (`/opt/hatch/connectors/github/CONNECTOR.md`) for publishing the package to the user repository and reading it back to verify, with the repository creation correction (`~/workspace/custom-connectors/custom.github-repo-creation/CONNECTOR.md`) for when a new repository is needed first.

- Cloudflare (`/opt/hatch/connectors/cloudflare/CONNECTOR.md`) for deploying sites and workers and reading their status and logs when the always on loop lives there.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs (`/opt/muse/skills/custom-connector-setup/SKILL.md`), or build a custom connector.

## Alternatives for better results

- Offer a managed or hosted route only as an alternative when the user is stuck on server access, and keep building the route they asked for rather than substituting the offer for the work.

- Ask which target system and install route the user will use when that choice changes the package, and otherwise pick the route they used last time and state it in the delivery message.
