---
name: "free_provider_routing"
description: "free provider routing"
---

# Free Provider Routing Setup

## Separate the three layers before touching anything

- Name which layer each instruction belongs to, the hosted aggregator account, the local router on the user machine, or the client app that talks to the router. Similar product names get confused constantly, so confirm which one the user means when a short name could be either, and never set up the hosted account when they asked for the local router or the reverse.

- State the free limits plainly at the start. Free providers carry small quotas and rate limits, there is no truly unlimited free route, and automatic switching only helps across providers that are actually connected and tested. Filter out anything that needs a payment card when the user will not use one.

- Give the exact command for the exact screen the user is on, one step at a time when they are doing the clicking, and verify each step from their output or screenshot before the next. A guessed menu path or command variant wastes several rounds, so check the tool help or its documentation for the installed version first.

## Read the provider catalog as it actually is

- Export the full catalog and inspect its real fields before filtering. A free filter in the web interface is not necessarily a category the command line accepts, and the free flag on each provider record is the field to trust. Reconcile any count difference between the interface and the export out loud and never invent the missing providers.

- Strip banner and environment log lines the tool prints around its JSON, send diagnostics to stderr or filter to the JSON body, and validate the file parses and its count matches before asking the user to send it. A small file that fails to parse usually holds a warning instead of the catalog.

- Sort providers by how they connect, no account, OAuth sign in, API key, or web cookie session, and by what they serve, chat, embeddings only, or media. Connect the no account ones first, and mark embeddings only and media providers as not part of chat switching so they do not inflate the working count.

## Batch the keys without handling the secrets

- Never register accounts in the user name or accept their password in chat, even when they give a general green light. Prepare the ordered sign up list instead, grouped in small batches, and let them register and create each key themselves. Skip providers that demand a work email, block their region, have sign ups disabled or require a card, and record them as skipped with the reason.

- Build the batch import file with only the rows whose keys are filled in. Empty key rows fail the whole import with a missing key error, so the template the user fills must export filled rows only, and they paste keys into the local tool or local page only, never into chat.

- When the user already holds a file of existing keys, extract and sort it without printing any key, exclude providers they have rejected, and report how many are import ready, how many failed or are unusable, and that the file should be deleted or the keys rotated after a local import. Preparing an import file is not importing it, so name that step as still theirs to run.

- Restrict a hosted aggregator to free models on the server side, not by habit. Set the workspace allowlist to free models only, cap the price at zero, point the default at the free router or a free only preset, and read the settings back to confirm. One unrestricted default model can spend credit the user never agreed to spend.

## Prove the switch, not the label

- Test the client against the router with a real request on the automatic model and observe which provider answered. A provider shown as connected, a key accepted on import, or a model listed in a menu is not proof it answers.

- When the client provider list shows only providers the user rejects and no custom option, use its configuration file with a custom endpoint pointing at the local router, including the version path the router expects, and verify the exact keys from that client documentation instead of guessing field names.

- Report the state in counts that reconcile, catalog total, free total, connected, tested answering, skipped with reasons, and still waiting on the user. Say plainly which part is unconfirmed, such as an import not yet run or a fallback switch not yet observed under a real quota failure.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs (`/opt/muse/skills/custom-connector-setup/SKILL.md`), or build a custom connector.

## Websites

- [OpenRouter](https://openrouter.ai/) for the hosted aggregator account, its free model list and workspace restrictions. Carry in which workspace and which restriction to set, and verify the saved settings by reading them back.

## Alternatives for better results

- Connect a smaller set of reliable free providers deeply rather than every catalog entry shallowly when the goal is switching that survives a quota running out. Ten tested providers beat a hundred untested ones.

- Keep the hosted aggregator free route as the fallback while the local router is being built, so the client keeps working during the batch sign ups.
