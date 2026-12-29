# Universal gotchas — diagnostic detail

Expanded procedures for entries in `gotchas_universal.md`. The main catalog states each rule;
open this file when diagnosing a vanished/frozen run, a monitor that never returns, GPU health,
or an empty live panel. Platform paths, ports and billing verbs stay in `profiles/<platform>.md`.

## U2 — Recovering a queue that re-executed a block

Bash reads a running script by byte offset, so overwriting it mid-run can land execution
mid-command in the new file: a finished ablation restarts from epoch 1, a second tracker run
appears, and the queue never advances. A child invocation (`bash run_one.sh`) is re-read fresh
for the next item only if no process is parked mid-script.

Recovery: kill the detach session, copy the finished `best.pth` to durable storage, restart
`run_queue.sh queue.txt <start_index>` to skip completed items, and delete any duplicate tracker
run (verifying-dl-experiments **REQUIRED**). Prevention is in the main catalog: never overwrite
an executing script, version hot changes, append queue lines only.

## U3/U41 — Vanished-process ladder

A log that stops after `Starting training`, with no traceback and no process, is not
automatically an OOM. The four causes are machine reboot, OOM-kill, SSH HUP on a foreground
launch, and an earlier over-broad manual kill. Diagnose cheap to conclusive before changing
the experiment:

```bash
dmesg 2>/dev/null | grep -iE 'killed process|out of memory' | tail
nvidia-smi --query-gpu=memory.used,memory.free --format=csv,noheader
cat /sys/fs/cgroup/memory.max | numfmt --to=iec
cat /sys/fs/cgroup/memory.current
grep oom_kill /sys/fs/cgroup/memory.events
uptime
```

- Low `uptime` supports a recent reboot — the most-missed cause, since nothing in the log hints at it.
- Empty `dmesg` does not exclude OOM (permissions, log rotation), and current free memory does
  not exclude an earlier OOM. Check cgroup counters, scheduler state and provider events.
- An idle GPU alone does not distinguish hung, waiting or dead.
- On a shared box, `uptime`/`top`/`free -m`/`vmstat` describe the physical host, not your
  cgroup. Host load can reach ~400–490 from a neighbour while your container is near-idle and
  its checkpoint `mtime` keeps advancing (your processes in `R`/`S`, none stuck in
  uninterruptible `D`). Judge your container by `memory.current` vs
  `memory.max`, the `oom_kill` counter, and `/sys/fs/cgroup/cpu.stat` / `cpu.pressure`.
  An `oom_kill` delta supports attribution within that cgroup's lifetime; no delta does not
  exclude a parent-cgroup/host OOM, a recreated cgroup, or a wrong path.
- High host load with a roomy cgroup and `oom_kill 0` is a noisy neighbour: do not shrink the
  batch or blame the code. Genuine shared-card starvation is U21/U23 territory or a re-rent.
- A dropped poll connection is not the training dying. Re-ssh and check `pgrep -af train`,
  the log tail and `best.pth` mtime before concluding the run died (principle #3).
- Do not shrink batch size to fix a phantom OOM; that masks the variable under test.

## U4 — Avoiding self-matching kill/poll patterns

Killing a session-tied process drops the SSH, so a relaunch later in the same command never
runs: kill in one ssh call, relaunch (with no kill) in the next. To stop a pattern matching
the matcher's own command line, split the literal so the contiguous string never appears in
the command running `pgrep`:

```bash
A=base; B=lines.; pgrep -f "${A}${B}"
```

## U9/U10/U11 — Which memory ran out

- **Cgroup RAM (U9):** bare `Killed`, exit 137, no Python traceback, and the same config
  survives `num_workers=0`. Workers may duplicate dataset memory depending on start method
  and representation: fork starts copy-on-write but Python object access dirties pages, spawn
  serializes the dataset, and a module-level singleton is not automatically shared. A
  16384² float32 matrix is ~1 GB, so `num_workers=W` can approach `(W+1)×` that footprint
  against `memory.max`. Size workers against `memory.max` and per-worker resident set, not
  CPU count; share one copy (read-only memmap or explicit shared-memory tensor) or generate
  the object on the fly. Shrinking a matrix dimension shrinks footprint quadratically
  (dim 1024 ≈ 4 MB, 256× less than 16384).
- **VRAM (U10):** `torch.OutOfMemoryError: CUDA out of memory`, typically a second job beside
  a running one or a large model alone. Check
  `nvidia-smi --query-gpu=memory.free --format=csv,noheader`, size the batch to fit alongside
  any concurrent job, and set `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True` against
  fragmentation. Run heavy DL on the box; do static/shape checks locally
  (verifying-dl-experiments **REQUIRED**).
- **Unattributed VRAM (U11):** `nvidia-smi` lists no process and shows free memory, yet a
  fresh job OOMs — common after a crashed DDP run or killed container. Namespace visibility,
  graphics/services, driver state and other live processes can make attribution incomplete;
  a true defunct zombie has exited and does not itself retain a live CUDA context. Inspect
  holders with `fuser -v /dev/nvidia*` or `lsof /dev/nvidia*`, then verify owner, command,
  start time and workload. Absence from compute-apps or low utilization does not establish a
  safe kill target. `scripts/reap_vram_zombies.sh` is advisory only; never kill all listed
  PIDs, reset a shared GPU, or restart a container without verifying ownership and affected work.

## U16/U17/U18 — Monitors, waiters and self-completion

Stale waiters accumulate when every kill-and-restart arms a new
`until ssh grep MARKER; do sleep; done` loop without stopping the old one, whose marker in a
superseded log never appears. Panels have shown 8+ waiters at 500–740 min elapsed polling
every ~20 s while the GPU sat idle. A `run_in_background` waiter is not time-capped (a 781 s
task ran to completion and notified; the ~600 s cap is on foreground Bash). The silent
failure mode is a waiter that never exits.

The classic never-exits bug is an unquoted `|` in grep:
`grep -hE noise-sweep|snr=|wrote log` splits into three piped commands, the first with no
filename reads stdin and blocks forever, so the pipeline, ssh and local background process
never return and no completion notification fires (background tasks notify on exit only).

Robust remote-poll template:

- Quote every regex and give grep a filename: `grep -hE 'noise-sweep|snr=|wrote' log`.
- Bound the ssh: `ssh -o ConnectTimeout=15 -o ServerAliveInterval=10 -o ServerAliveCountMax=3 …`
  so a blip self-kills in ~30 s instead of half-open hanging.
- Poll with short connections (ssh in, check, disconnect) in a locally bounded loop, not one
  long-held ssh.
- Verify by artifact, not notification: read the local output and run a fresh
  `ssh 'grep DONE log; tmux ls; nvidia-smi'` (verifying-dl-experiments **REQUIRED**).

Lifetime rules: one waiter per live run; superseding a run, stop its waiter first (`TaskStop`;
cross-session IDs are not stoppable from a resumed session — dismiss those from the UI).
Multi-hour waits use a persistent Monitor (no 10-min cap) plus a stall-detector emit. A persistent Monitor
dies on session resume, so after any resume check remote ground truth directly
(`tmux ls`, `grep DONE log`, `nvidia-smi`); never trust a monitor that may be gone.

Two-leg pattern for multi-hour runs (full architecture: `references/monitoring_patterns.md`):

- **Remote self-completion** survives session/SSH death, not host failure: chain
  `train → eval → touch marker` under one `nohup ... </dev/null >log 2>&1 &`. Detect done by
  a log marker (`grep -q 'QUEUE DONE' master.log`), never by `pgrep` — the waiter's own
  command line contains the pattern and matches itself forever. This sequences stages but
  gives no reporting cadence; nothing re-invokes the assistant on a timer.
- **Live progress** is best-effort and session-bound (e.g. `/loop 30m`, cron `3,33 * * * *`)
  polling with the local key. It dies when the session closes; the remote still finishes and
  the user re-pings to pull results.
- A cloud scheduler does not automatically inherit local SSH credentials or network access;
  verify the actual runner and authorized secret mechanism before promising polling. Local
  automation can have a different execution environment. Do not promise autonomous
  cross-session polling that cannot be delivered.
- `tmux` is often absent on a fresh box and `apt-get install` can fail offline;
  `nohup ... </dev/null >log 2>&1 &` is zero-dependency and survives SSH drop. Verify with
  `pgrep -af <script>`.

## U21/U22/U23 — GPU health readings

`GPU-Util` means at least one kernel ran in the sampling window, not that useful work filled
it; a trickle of tiny kernels reads as 100%. Correlate util with SM clock
(`clocks.current.sm`), memory-bandwidth util and power draw over several seconds, never one
snapshot:

```bash
nvidia-smi dmon -s pucvmet -d 1
dmesg | grep -i xid
nvidia-smi -q -d PERFORMANCE
```

Low SM clock or low power at "100% util" means the GPU is underfed (U24/U40). Thermal/power
throttling silently steals 25–40% of throughput with no error: an H100 throttles around 83 °C (target <75 °C),
detected by SM clock falling below base while hot or a throttle reason in the performance
query. A tenant cannot fix cooling or power headroom on a shared rental — flag it and
re-rent rather than reading the slowdown as a model/data regression.

Xid codes report driver/GPU errors: Xid 48 is a double-bit ECC error, Xid 79 is a GPU fallen
off the bus; neither alone proves permanent hardware death. Consult current NVIDIA Xid
guidance and provider diagnostics, preserve results, report the exact fault to the provider,
and propose an approved replacement only after diagnosing recovery options. Include the Xid
check in the U3 ladder when the GPU goes idle unexpectedly. `scripts/gpu_health.sh` is the
portable pre-flight probe for U21–U23.

## U39/U43 — Empty panel or frozen log, healthy run

A blank/`INACTIVE` TensorBoard panel or silent watcher has three platform-shaped causes,
none a training failure: (1) path mismatch — the panel reads a fixed logdir/port and the
logger wrote elsewhere (AutoDL pins `tensorboard --logdir /root/tf-logs`; a
`SummaryWriter(log_dir="runs/<exp>")` is invisible to it); (2) the TB server or watcher ran
in the foreground or under the session and was killed at the foreground cap or on
session/SSH drop; (3) the port was never tunnelled or declared.

Fixes (rule universal, value per profile): align the logger with the pinned dir or symlink
it (`ln -sfn <your-runs>/<exp> <pinned>/<exp>`) — no retrain, the running writer keeps
appending and the panel reloads; the pinned path lives in the profile (AutoDL `/root/tf-logs`,
AD7; elsewhere the durable mount). Run TB and the watcher under the detach primitive
(tmux/nohup/profile `DETACH`), never foreground (`references/monitoring_patterns.md` §1,
cross-host background §7). Expose the port the platform's way: CN built-in tiles declare it
at rent time (`china.md`), RunPod via its HTTP proxy (100 s Cloudflare cap, fine for a TB UI,
`runpod.md`), Lambda/Paperspace/bare-SSH via `ssh -L 6006:localhost:6006`
(`generic-ssh.md`, `lambda.md`). Before blaming the panel, verify the event file is
non-empty (`ls -la <logdir>; du -sh <logdir>`) and TB answers locally
(`curl -s localhost:<port>/ | head`). Curves that must survive teardown belong in a hosted
tracker (U20), not a box-local panel.

A detached log frozen for minutes is usually block-buffered stdout: Python and libc stdio
line-buffer on a TTY but block-buffer (~4–8 KB) to a pipe or file. Run `python -u` or
`PYTHONUNBUFFERED=1` (`scripts/run_one.sh.template` already exports it); `stdbuf -oL` for
shell pipelines. Judge liveness by checkpoint `mtime`, tracker scalars and `nvidia-smi`, not
stdout cadence (`references/monitoring_patterns.md` §0 corollary; deeper hang diagnosis is
py-spy, throughput-profiling T21). A frozen log is the most common false "dead run".
