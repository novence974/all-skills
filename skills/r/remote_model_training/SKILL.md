---
name: "remote_model_training"
description: "remote model training"
---

# Remote Model Training and Hosting

## Keep exactly one authorised run consuming quota

- Confirm how a run ends before launching it on a quota limited service, including what happens when it hangs. Check whether the connector or helper you will use has a cancel operation at all, and say plainly before the launch when only the user in the service interface could stop it.

- Treat every push of a notebook or job as queueing another run, not as replacing the run already going. A corrected dataset or added training examples do not stop the earlier version by themselves.

- Never stop a Kaggle training or serving session on your own initiative, even a superseded or overrunning one. The user ordered this explicitly on 2026-12-22: «لاتجعلين التدريب يتوقف على موقع كاجل نهائيا». Wait for the run to end on its own, report plainly that it is still consuming quota, and ask for their decision when it blocks the next launch.

- Confirm the exact target and level before acting on a short stop, shutdown or delete request when more than one live thing could be meant, such as a training run, a serving session and a hosting interface. Name each candidate, and treat pause, shutdown and delete as different instructions. Act without asking only when the request itself names the service and the thing, and say what stays untouched.

- Distinguish stopping your monitoring from stopping the remote run in every status message. Never report a run as stopped when only the watching stopped, and name each live version, what it contains and which one is the wanted result.

- Launch no second training, conversion or hosting job beside the one the user authorised, and get a fresh yes before a new run that spends more quota, even when it looks like a small improvement to the current one. A standing order to keep developing toward a stated target counts as that yes for the next round of the same development.

- State the free limits before relying on them, including session length, weekly GPU quota, whether the serving address changes each session and what the user must rerun to bring the model back. Never route around a stated no card limit with a service that needs a card.

- Do the scale arithmetic before launching a training or self play generation run. Multiply the measured generation rate by the session hours, compare the result with the target amount and with how much data the original was trained on, and say plainly when one session cannot reach the target instead of reporting the shortfall only after the quota is spent.

## Make the output convertible before training ends

- Save the adapter or checkpoint together with every file the conversion step needs, such as tokenizer and configuration files, in the same output location. A trained adapter whose tokenizer file is missing fails at conversion after the quota is already spent.

- Exercise the whole path on a small scale first when the service allows it. A short run that reaches conversion, upload and a real reply proves the pipeline while a failure is still cheap.

- Repair a failed conversion from the saved adapter instead of retraining. Retrain only when the saved output itself is missing or corrupt, and say which of the two you are doing.

- Verify the converted artifact before calling it ready. Check its format and size, load it in the intended runtime and get a real reply from the converted file, not only from the training checkpoint.

## Publish progress early, not only the final link

- Have the remote session write a status record as its first step and update it at each stage, such as starting, downloading, building and serving, with the model name, a session identifier and a timestamp. A session that only publishes its connection link after a long download and build is indistinguishable from a hung one for hours, and the waiting side can only report that nothing arrived.

- Mark or clear the previous session connection record before launching a replacement, and accept a connection only when its model name, session identifier and timestamp match the new session. A stale record from an earlier model otherwise looks like a live link and sends tests and the user to the wrong endpoint.

- Give the session its own hard deadline inside the notebook or job, so it ends itself at the planned time even when stuck in download or build. Without one, an overrunning session blocks every queued launch behind it and keeps spending quota with no link published.

- Schedule any successor launch from the verified end of the current session, not from its planned end, with a bounded wait. When the current session is still running past that bound, reschedule and report instead of holding a scheduled run waiting, and never launch the successor beside it.

## Benchmark the candidate against the original before replacing anything

- Train and test a candidate as a separate copy and leave the original, its repository and anything serving it untouched until the candidate proves itself. A finished training run is not an improvement by itself.

- Compare the candidate against the original head to head on the same measure the user cares about, such as games played against each other, the same evaluation set or the same prompts, and report the actual numbers for both. Never replace, publish over or point a live service at a candidate that measured weaker.

- When the candidate falls short, present the real choices with their costs before spending more quota, such as continuing the same method across more sessions, changing the method first with a plan, or stopping and keeping the original. Wait for the user decision rather than launching the next round on the assumption that more of the same will close the gap.

- Keep authorised development moving without re-asking. When the user has already ordered development to continue toward a stated target, a stronger candidate starts the next round on its own, accumulating from the candidate, and pausing to present a continue or stop decision they already made reads as not following the order. The standing order covers continuing the same development only. It never extends to a different model, method or target, never replaces the live original, which still waits for the benchmark gate and the user approval to install, and never launches a second run beside the authorised one.

## Serve within the real context and encoding limits

- Set the serving context size deliberately and tell the user the number. Training on long examples does not enlarge the context window the server accepts, so a prompt longer than that window still fails or truncates.

- Test the served model through the same interface the user will use, with a prompt as long as the ones they actually send and in their language. Handle an overlong prompt with a clear message or a staged split into parts that each fit, kept in order with shared context repeated where a later part depends on it, rather than a raw server error.

- Decode streamed replies as UTF-8 explicitly instead of trusting a missing charset header. A stream read with a guessed Latin encoding turns non Latin text into mojibake while the model and server are both fine.

- Protect a publicly reachable model endpoint with a key or equivalent access control, keep the model repository private when the user wants it private, and verify that privacy by reading it back after upload.

## Fit the model to the destination before packaging

- Confirm where the model will run and that the target app or folder still exists there before building an installer around it. A package aimed at a project the user has deleted or moved fails on their machine, not in your test.

- Compare the model file size plus context memory against the target device memory before recommending a quantisation. A file that nearly fills the available RAM leaves no room for the context cache and the rest of the system, so offer the smaller quantisation that fits instead.

- State what was tested on the real target path and what was not, including full download, first load on the device and reply quality. A dry run that only checks the file exists on the host is not a tested install.

## Available connectors

- Kaggle (`~/workspace/custom-connectors/custom.kaggle/CONNECTOR.md`) for pushing private notebooks and reading kernel status. Its helper has no cancel operation, so when the user explicitly names a Kaggle session to stop, that step happens in the Kaggle interface.

- Hugging Face (`~/workspace/custom-connectors/custom.huggingface/CONNECTOR.md`) for reading the account models, datasets and Spaces and verifying what was uploaded.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs (`/opt/muse/skills/custom-connector-setup/SKILL.md`), or build a custom connector.

## Alternatives for better results

- Teach the steps one at a time and let the user click when they say they want to learn the service, and take over the whole run only when they explicitly hand it over.
