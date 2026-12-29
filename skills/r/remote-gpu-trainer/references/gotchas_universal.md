# Universal & mixed gotcha catalog — every metered remote-GPU rental

For any metered, isolated, rented GPU: **Symptom → cause → fix**. Concrete paths/proxies/billing
verbs and platform-only gotchas live in `profiles/<platform>.md` (TOP GOTCHAS); "mixed" entries
state the rule here, the value there. Jump: `grep -in '<keyword>'` this file (`inode`, `egress`,
`xid`, `crlf`, `stdin`, `zombie`). `U1…` numbering is stable; additions continue the series.
Platform-only examples (AutoDL's TB-pin, the wandb-key classifier, the `network_turbo` proxy
literal) stay in profiles.

Spot/preemption → `references/spot-resilience.md`; multi-node/NCCL → `references/multinode.md`.

## Process & SSH

**U1 — SSH disconnects on `pkill -9` (exit 255).** A broad `pkill -f` can match the remote shell's
own command line or unrelated processes, severing SSH; exit 255 is a transport failure, not proof
the stop succeeded. Verify the exact owned PID/job (command, owner, start time), terminate
gracefully first, escalate only for that run, reconnect and verify before relaunching. Never
broad-kill routinely.

**U2 — Editing a running script re-executes blocks.** Bash reads a script by byte offset; tmux does
not cache it. Overwriting mid-run lands bash mid-command in the new file, duplicating runs or
stalling the queue (principle #6). Never overwrite an executing script — check `pgrep -af <script>`,
version hot changes (`run_one_v2.sh`) for new launches only. Appending queue lines is safe;
restructuring is not. Hot-swap by restarting the detach session. A non-exported `VAR=x` does not
cross into `tmux`/`nohup`; `export` it or inline `VAR=$VAR`. Recovery: diagnostics detail file.

**U3 — A vanished process is not necessarily OOM.** Four causes: reboot (low `uptime`, clean
`dmesg`, idle GPU — most-missed), OOM-kill, SSH HUP on a foreground launch, earlier over-broad kill.
Diagnose before fixing (ladder in diagnostics file); empty `dmesg`/current free memory do not
exclude an earlier OOM. Do not shrink batch size for a phantom OOM. A dropped poll is not the
training dying: re-ssh and check process, log tail and `best.pth` mtime (principle #3).

**U4 — Kill drops SSH before a relaunch in the same command.** `ssh host 'pkill -f X; relaunch X'`
kills X, drops the connection (U1), and never relaunches. Split: kill in one ssh call, relaunch with
no kill in the next. Split-literal trick to avoid self-matching patterns: diagnostics file.

**U5 — Hook-safe launch: keep env activation visible.** An env-guard scans the command string,
cannot see inside an scp'd script, and assumes a bare `bash job.sh` runs in base. Write heavy
scripts via Write/`scp`; put visible activation in the launch (`source …/conda.sh; conda activate
<env>; nohup bash /root/job.sh …`). Never `--no-verify`/bypass; where base is the env, explain the
verified image contract and resolve via documented configuration with authorization.

## Disk & storage

**U6 — Disk-full crashes `torch.save`.** `iostream error` / `unexpected pos N vs M`, a leftover
`latest.pth.tmp`, `df` at 100%. `torch.save` is not atomic by itself; the caller needs temp-file,
fsync, atomic replace and directory fsync. Budget current, temporary, full-state latest, best and
tracker cache across concurrent runs. Copy to verified durable storage before pruning redundant
periodic checkpoints; preserve full-state latest (best alone may not resume optimizer/scheduler).
Never blindly delete `*.tmp` files or the latest checkpoint.

**U7 — Storage fails on inodes, or on a hidden mount.** `No space left` with `df -h` ~34% means `df
-i` is 100% — usually per-sample eval output (`files_per_sample × N × conditions` tiny files); the
byte-hog may hide in a symlinked cache (`~/.cache/huggingface`). Monitor `df -i` in Phase 0 and
every check; audit the real mount with `du`. Clean by value (keep tiny metric/eval JSONs, drop
reproducible scratch); cap per-sample visualization (verifying-dl-experiments **REQUIRED**). Inode
caps are profile facts (~200K on some, none on GB-quota'd); general fix is sharding (U25). Confirm
`rm -rf` targets with the user; offer clean vs expand (principle #9).

**U8 — Stage hot data to local NVMe.** Reading from network/shared/HDD storage starves the GPU
(HDD-vs-NVMe random-read gaps reach ~35×). Copy the working dataset to instance-local NVMe at job
start, train against the local copy, write checkpoints back to durable storage. The NVMe path is a
profile fact (`local_nvme`); the discipline is universal. Pairs with U24/U25.

## Memory & OOM

**U9 — `num_workers` × big in-RAM tensor → cgroup OOM.** Bare `Killed`, exit 137, no traceback;
lowering workers makes it vanish. Workers may duplicate dataset memory (fork COW dirtied by Python
access, spawn serialization; singletons are not auto-shared), so a ~1 GB object (16384² float32)
approaches `(W+1)×` against `memory.max`. Size workers against `memory.max`/per-worker RSS, not CPU
count; share via memmap/shared tensor or generate on the fly. Confirm via `dmesg` and
`num_workers=0`.

**U10 — VRAM OOM is distinct from cgroup-RAM OOM.** `torch.OutOfMemoryError: CUDA out of memory`
from a second concurrent job or a large model alone: allocations plus fragmentation exceed the card.
Check free VRAM first, size the batch to fit alongside any concurrent job, and set
`PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True` against fragmentation. Heavy DL runs on the box;
static/shape checks run locally (verifying-dl-experiments **REQUIRED**).

**U11 — OOM on an "empty" GPU (unattributed VRAM).** `nvidia-smi` lists no process and shows free
memory, yet a fresh job OOMs, commonly after a crashed DDP run or killed container. Namespace
visibility, services, driver state and other processes make attribution incomplete; a true defunct
zombie retains no live CUDA context. Inspect `fuser -v /dev/nvidia*`/`lsof`, verify
owner/command/start/workload first. `reap_vram_zombies.sh` is advisory only; never kill all listed
PIDs or reset a shared GPU unverified.

**U41 — Host metrics describe the shared host, not your container.** `uptime`/`top`/`free -m` can
show load ~400+ from a neighbour while your checkpoint keeps advancing. Judge by cgroup:
`memory.current` vs `memory.max`, `oom_kill` in `memory.events`, `cpu.stat`/`cpu.pressure`. A delta
supports attribution; none does not exclude parent/host OOM or a recreated cgroup. Roomy cgroup +
`oom_kill 0` = noisy neighbour; genuine shared-card starvation is U21/U23 or a re-rent. Sharpens U3.

## Transfer & download

**U12 — Large `scp -r` resets and does not resume.** A blip 30–60 min in loses the whole
single-connection transfer. Loop per-dir in separate sessions so re-runs skip completed dirs
(`scripts/download_loop.sh`); prefer `rsync -avz --partial --append-verify`; wrap in a `timeout … &&
break` retry loop. Validate speed tests on the real route (principle #7).

**U13 — `scp` into a directory a sibling was to create.** Parallel ordering assumptions fail with
`dest open …: Failure` when the `mkdir` ran later or was blocked. Make each transfer self-sufficient
inside its own retry loop: `ssh host 'mkdir -p /root/x' && scp … || retry`.

**U14 — Egress and cross-zone traffic cost real money.** No universal surcharge/free-egress rule
exists; rates vary by provider, offer, route, region, tier and direction (Vast can meter both).
Check current rates, estimate bytes × rate before transfer, co-locate where the tariff favors it,
fetch reusable data once, count storage.

**U15 — Compress before the wire.** zstd/gzip checkpoints and datasets, benchmarking on
representative data (already-compressed data may not shrink). Never quantize a resumable checkpoint
or change scientific precision just to transfer faster. Compounds with U14/U12; tar shards (U25)
compress as one stream.

## Monitoring

**U16 — Stale waiters pile up.** Each restart arming a new waiter without stopping the old leaves
one polling for a marker that never appears. Background waiters are not time-capped (~600 s cap is
foreground Bash); failure is never exiting (U17). One waiter per live run; stop it when superseding
(`TaskStop`; cross-session IDs dismissed from UI). Multi-hour: persistent Monitor (no 10-min cap) +
stall-detector; Monitors die on resume, so then check ground truth (`tmux ls`, `grep DONE`,
`nvidia-smi`).

**U17 — A monitor that never returns: unquoted `|` in grep.** `grep -hE a|b|c log` splits into
pipes; the first, filename-less, blocks on stdin forever. Quote regexes, give grep a filename, bound
ssh (`ConnectTimeout=15`, `ServerAliveInterval=10`, `ServerAliveCountMax=3`), poll short and
bounded, verify by artifact + fresh ssh, not notification (verifying-dl-experiments **REQUIRED**).

**U18 — "I'll check periodically" needs an armed trigger.** Between turns the assistant does not
run, and cloud schedulers do not inherit local SSH credentials/network — verify runner and secret
mechanism before promising polling. Two legs: remote self-completion (`train → eval → marker` under
`nohup`, done by log marker, never self-matching `pgrep`) survives session/SSH death, not host
failure, with no reporting cadence; live progress is a session-bound poll that dies on close while
the remote finishes. Never promise undeliverable cross-session polling. `tmux` may be
absent/`apt-get` offline; `nohup` is zero-dependency. See `references/monitoring_patterns.md`.

**U19 — Tracker deletion lags.** `run.delete()` returns while listings and exports still serve the
deleted runs for minutes, resurrecting `<run>__history.csv`. Re-verify on a later tick, not a tight
loop; do not repeat destructive deletion or delete artifacts unless those exact resources were
authorized. Delete in the cloud before local exports, then remove resurrected files
(verifying-dl-experiments **REQUIRED**).

**U20 — Local logs die with the instance.** TensorBoard files on an ephemeral box vanish at
`terminate`/`destroy` (principle #4). With approval for the transfer and visibility, log to a hosted
tracker (`trackio.init(space_id=...)` or `wandb` online, through the platform proxy if needed) and
poll its structured alerts instead of ssh-tail. huggingface-skills:huggingface-trackio **REQUIRED**
for the mechanics.

**U39 — Live panel empty, training fine.** Causes: path mismatch (panel reads fixed logdir/port;
AutoDL pins `/root/tf-logs`, AD7), TB/watcher died with foreground/session, or port never
tunnelled/declared. Align logger or symlink pinned dir (no retrain), detach TB/watcher, expose port
the platform's way (values in profiles). Verify non-empty event file and TB on localhost first.
Teardown-proof curves need a hosted tracker (U20). Detail: diagnostics file.

**U43 — Frozen log, healthy run: block-buffered stdout.** Python/libc line-buffer on a TTY but
block-buffer (~4–8 KB) to a pipe or file, exactly the detached case, so a healthy run looks silent
for minutes. Run `python -u` or `PYTHONUNBUFFERED=1` (`scripts/run_one.sh.template` exports it);
`stdbuf -oL` for shell pipelines. Judge liveness by checkpoint `mtime`, tracker scalars and
`nvidia-smi`, not stdout cadence. The most common false "dead run".

## GPU health

**U21 — `nvidia-smi` GPU-Util % is a liar.** Util means ≥1 kernel ran in the window, not that work
filled it. Correlate SM clock (`clocks.current.sm`), memory-bandwidth util and power (`nvidia-smi
dmon -s pucvmet -d 1`) over several seconds. Low clock/power at "100%" = underfed (U24/U40).
Inverse: U38.

**U22 — Xid 48/79 needs hardware/driver investigation.** Xid 48 is a double-bit ECC error, Xid 79 a
GPU fallen off the bus; neither alone proves permanent death. Consult current NVIDIA Xid guidance
and provider diagnostics; on a rental the card cannot be reseated, so preserve results, report the
exact fault, and propose an approved replacement only after diagnosing recovery options. Do not
debug code for a hardware fault. Check `dmesg | grep -i xid` in the U3 ladder.

**U23 — Thermal/power throttling silently steals 25–40% of throughput.** Same code slower, no error:
the GPU throttles (H100 around 83 °C; target <75 °C) and shared cooling/power is outside tenant
control. Detect via SM clock below base while hot or `nvidia-smi -q -d PERFORMANCE` throttle
reasons. Flag it and re-rent a healthier box; do not read it as a model/data regression. Pairs with
U21.

## Dataloader & IO

**U24 — GPU starves waiting on the dataloader.** Util 10–70% (nonzero, distinct from U38's 0%), time
in data fetch. Tune in order: benchmark a `num_workers` sweep within cgroup CPU/memory budgets (U9);
`persistent_workers`/`prefetch_factor` only when `num_workers > 0`; benchmark `pin_memory`.
Pathological cases exceed 100× from these alone. Heavy per-sample transforms belong on the GPU
(verifying-dl-experiments **REQUIRED**). Pairs with U8/U25.

**U25 — Many small files → shard into tar.** Per-file open/stat/close overhead and inode cost scale
with file count on network/object storage; per-sample eval output also triggers U7/U37. Pack into
sharded tar (WebDataset), a few hundred MB per shard, for 3–10× faster sequential I/O and sane S3
streaming. Cap and shard rather than emitting a file per sample. Pairs with U8/U15.

**U40 — Intra-op threads sized to the host starve a vCPU slice.** On e.g. 12 vCPUs of a 64-core
host, torch/OpenMP pools default to ~64 threads and thrash idles the GPU (`sm%` ~5–15%). Cap to the
slice (`OMP_NUM_THREADS`/`MKL_NUM_THREADS`, `torch.set_num_threads`), verify
`torch.get_num_threads()`, read quota from `/sys/fs/cgroup/cpu.max` (`nproc` reports host cores),
bake into the launch wrapper. Distinct from U9/U24; throughput-profiling T3 catches it.

## Env & container

**U26 — CRLF breaks `.sh` on Linux.** Windows `core.autocrlf` or `git archive` EOL leaves `\r` in
every token (`cd: /path\r: No such file`, `do\r` syntax errors); `.py` is unaffected. Add
`.gitattributes` with `*.sh text eol=lf`; immediate unblock `sed -i 's/\r$//' scripts/*.sh`.

**U27 — Dotted-key overrides explode on null parents; freeze overlay config files.** `-o
a.b.enable=true` crashes when the base YAML parent is `null`, and CLI-string-only protocols are
unreproducible. Define variants as overlay files (`configs/eval_overlays/<protocol>.yaml` with
`_base_:`) passed via `-c`: reviewable, diffable, and a stable config retries reuse byte-for-byte
(principle #7). Reconstruct historical protocols from `*_manifest.json`.

**U28 — CUDA toolkit ↔ host driver ↔ torch build triangle.** Driver is host-global/tenant-immutable,
toolkit per-env, torch must match both; toolkit ≤ driver support, and `torch<2.9`-style pins can
remove the only sm_120 kernels. Check the official compatibility matrix/arch support; prefer a known
image. Never silently filter torch from a lockfile — resolve explicitly, smoke-test, disclose
changes. `nvidia-smi` CUDA is driver capability, not toolkit version.

**U29 — Install from a lockfile, not top-level pins.** Hand-edited `requirements.txt` lets
transitive deps drift, so "the same version" behaves differently. Install from a lock file (`uv
lock` / `pip-tools` / `conda-lock`) pinning the full graph. Pairs with U28.

**U30 — Pin the base image by digest.** Moving tags (`:latest`) resolve differently over time; use
`FROM image@sha256:<digest>`, and also lock dependencies and build inputs — a digest alone is not
bit-reproducibility. `pin_image_by_sha256` is a per-platform expectation.

**U31 — Container runs but no GPU attached.** Without `--gpus all` or with a missing/old NVIDIA
Container Toolkit, CUDA silently falls back to CPU and training is ~100× slower with normal loss.
Use `--gpus all`, toolkit ≥1.14, and validate `nvidia-smi` inside the container before training.

**U42 — A committed fix may not be on the box.** Rentals usually have no git remote; the
`scp`/`rsync`/tar tree advances only on re-sync, so local commits change nothing there. Verify on
the box (grep new symbol / compare `sha256sum`) before result-dependent runs and at the Phase-5
teardown gate (principle #3). Pairs U29/U30.

## Cost, teardown, secrets & trackers

**U32 — Blanket `--epochs` overrides per-task defaults.** Task families converge at different epochs
in their YAML; one CLI value silently undertrains a subset. Support a per-line epoch field in the
queue and audit `grep -rE '^\s*epochs:' configs/ | sort -u` before deploying. A config-drift smoke
target (verifying-dl-experiments **REQUIRED**).

**U33 — Silent sync failure.** A wrapper that copies with errors suppressed then echoes "synced"
unconditionally reports success even when inode exhaustion (U7) made the copy fail (principle #3).
Gate the success line on the actual result — temp file, `cmp` verify, atomic move, explicit failure
line (`scripts/run_one.sh.template` carries the checked version; code in operations detail file).
Until a download is verified locally, trust the data-disk copy.

**U34 — Move credentials without the secret entering a command.** Keys in commands leak into
history/transcripts/hook logs; a whole `~/.netrc` carries other machines' credentials. Use an
authorized dedicated least-privilege credential, mode-0600 or supported secret mechanism, streamed
via stdin to a verified host (`umask 077`). Never extract netrc by fixed `grep -A` counts or
overwrite it losing entries. Verify by capability, never print it. Shared mounts/logs are not secret
stores; host operators may read credentials.

**U35 — `WANDB_MODE=offline` still dies without a key in wrapper stacks.** Bare-SDK offline needs no
key, but wrappers probing `wandb.login()`/`Api()` first disable logging entirely. Repair the
wrapper; do not add credentials/telemetry to bypass it. Authorized online: provision privately
pre-launch, verify `Syncing run <name>` + URL. Backfill finished runs from logs; preserve in-flight
runs absent verified checkpoint + approved restart (U20).

## Delegated — cross-link only, do not restate

**U36 — cuDNN nondeterminism.** Same config and seed, slightly different metrics
(`cudnn.benchmark=True` picks kernels by first-batch timing). Owned by verifying-dl-experiments
(determinism) **REQUIRED**.

**U37 — matplotlib 2^16-per-axis limit.** A one-row-per-sample grid on a large test set crashes
(`Image size … must be less than 2^16`), often aborting the summary save. Owned by
verifying-dl-experiments (eval-artifact sizing) **REQUIRED**; prevent with U25 cap-and-shard.

**U38 — GPU at 0% util but training is running.** A heavy per-sample CPU transform with
`num_workers=0` serializes data prep and starves the GPU; the step log still advances. Owned by
verifying-dl-experiments (0%-util diagnosis) **REQUIRED**; knobs are U24, move-to-GPU remedy lives
there.

## Pointers

- **Spot/preemption** — grace windows 2 min → ~0 s, Young/Daly cadence, atomic-write resume,
  managed-spot process restart → `references/spot-resilience.md`.
- **Multi-node/NCCL** — fabric-manager hang, wrong NIC, NCCL timeout, jumbo-frame MTU mismatch,
  torchrun/Horovod elastic restore → `references/multinode.md`. Single-box users skip.

## Detail Files

- `references/gotchas_universal_diagnostics.md` — U2 recovery, U3/U41 ladder, U4, U9–U11, U16–U18
  templates, U21–U23, U39/U43. Open with `muse.read` when a run vanished/froze or a monitor/panel
  shows nothing.
- `references/gotchas_universal_operations.md` — U5, U6/U7/U33, U8/U12–U15, U19/U20/U35,
  U24/U25/U40, U26–U32/U42, U34. Open with `muse.read` when launching, transferring, syncing,
  configuring or provisioning a box.
