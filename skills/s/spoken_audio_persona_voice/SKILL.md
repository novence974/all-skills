---
name: "spoken_audio_persona_voice"
description: "spoken audio persona voice"
---

# Spoken Audio Persona Voice and Length

## Match the voice to the persona before using the default

- Check the established persona and any stated voice preference in the conversation and memory before synthesizing audio spoken as Muse, including a feminine or masculine voice and a preferred dialect or accent, and treat a stated preference as overriding the default voice even when the user does not repeat it in the current request.

- Check what the default voice actually is before relying on it when the persona or preference suggests it may not match. The base skill says to use the speaking voice unless the user asks for another, and with no saved voice that default is a masculine voice, so a feminine persona or preference is itself the reason to choose another voice without waiting to be asked again.

- Choose a matching voice with `/opt/hatch/bin/tts voices` through `muse.exec`, passing `--gender` for a feminine or masculine preference and `--search` for the user's own dialect or accent words, then copy the chosen voice ID exactly to `--voice`.

- Fall back to the closest matching voice in the right language when no voice matches the preferred dialect, and say plainly that the dialect match is approximate rather than claiming it is exact.

- Verify the returned voice in the synthesis result matches the preference before delivering the audio, and re-render with a matching voice instead of delivering a mismatched one.

## Match the length and keep the key points in writing

- Check memory and the conversation for a stated length preference before composing, the same way as for voice. On 2026-12-23 the user corrected voice notes of 14 to 16 seconds and asked for the longest recording possible, so a long note carries the full explanation rather than a brief summary, unless the current request itself asks for something short.

- Write the spoken text to carry the whole answer when length is wanted, including the reasoning and the next step, instead of trimming it to fit a short note and leaving the substance only in text.

- Put the important points in writing in the same message whenever the user asked for that, such as numbers, decisions, what was deleted or changed and what they must do next, so the fixed record does not depend on replaying the audio. The written part repeats the key points, it does not replace the long note they asked for.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs (`/opt/muse/skills/custom-connector-setup/SKILL.md`), or build a custom connector.

## Alternatives for better results

- Ask the user to choose between two short samples only when the persona and stated preferences do not settle the voice, rather than sending a full note in a voice that may clash with the persona.
