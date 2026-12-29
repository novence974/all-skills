# Universal gotchas — operational detail

Expanded procedures for entries in `gotchas_universal.md`. The main catalog states each rule;
open this file when launching, transferring, syncing, configuring or provisioning a rented box.
Platform paths, proxies and billing verbs stay in `profiles/<platform>.md`.

## U5 — Hook-safe launch

An env-guard hook (e.g. "no DL in conda base") scans the command string; it cannot see inside
an scp'd script, so a bare `bash job.sh` launch with no visible activation is assumed to be
base, and heredocs inlining `python -m <pkg>.train` misfire. Write the heavy script via
Write/`scp` so the training command lives in the file, and put visible activation in the
launch command; the script re-activating is harmless:

```bash
ssh <host> 'source /path/to/conda.sh; conda activate <env>; nohup bash /root/job.sh ...'
```

Never `--no-verify` or bypass the guard. On a single-tenant rental whose base is the env,
explain the verified image contract and resolve the guard through its documented
configuration with appropriate authorization.

A related detach trap (U2): a non-exported `VAR=x` set before `tmux new-session`/`nohup` is
not in the detached job's environment, so a launcher interpolating it silently writes to the
wrong path or mis-reports "died". `export VAR` first, or inline it:
`tmux new-session -d "VAR=$VAR bash run.sh"`.

## U6/U7/U33 — Disk, inodes and checked sync

Disk-full during `torch.save` shows as `RuntimeError: basic_ios::clear: iostream error` and
`unexpected pos N vs M` inside `torch.serialization`, with a leftover `latest.pth.tmp` and
`df` at 100%. `torch.save` is not atomic by itself; the caller must implement temp-file,
fsync, atomic replace and directory fsync. Budget current checkpoint, temporary replacement,
full-state latest, best and tracker cache across concurrent runs. Copy to verified durable
storage before pruning only redundant periodic checkpoints, and preserve a full-state latest
resume checkpoint — best weights alone may not resume optimizer/scheduler progress. Recover
space from identified redundant files, never by blindly deleting every `*.tmp` or the latest
checkpoint.

Storage also fails on inodes before bytes: `cp`/`mkdir` reports `No space left on device`
while `df -h` shows ~34% used and `df -i` reads 100%. The classic trigger is per-sample eval
output, on the order of `files_per_sample × N_samples × N_conditions` tiny files. The real
byte-hog often hides in a symlinked cache (`~/.cache/huggingface` mapped onto the data disk)
that outweighs everything the run created. Monitor `df -i`, not just `df -h`, in Phase 0 and
every space check, and audit the real mount with `du`
(`du -sh ~/.cache/huggingface/hub/models--* | sort -rh`). Clean by value: keep tiny
irreplaceable evidence (metric/eval JSONs), drop large reproducible scratch (periodic
checkpoints, unused caches). Cap per-sample eval visualization (verifying-dl-experiments
**REQUIRED** for sizing policy). The inode-cap number is a profile fact (some platforms
enforce a hard ~200K cap; GB-quota'd platforms have none). Get explicit user confirmation
naming `rm -rf` targets, and offer "clean vs expand the disk" (principle #9).

Silent sync failure: a wrapper that runs `mkdir -p "$DST"; cp -f ... 2>/dev/null` then echoes
"synced" unconditionally reports success even when inode exhaustion made `mkdir` fail, so
monitoring looks green while nothing landed (principle #3). Gate the success line on the
actual copy result (`scripts/run_one.sh.template` carries the checked version):

```bash
TMP="$DST/.best.pth.$$.tmp"
if mkdir -p "$DST" && cp "$CKPT_DIR/best.pth" "$TMP" && cmp -s "$CKPT_DIR/best.pth" "$TMP" && mv -f "$TMP" "$DST/best.pth"; then
    echo "[$(date +%H:%M:%S)] auto-synced $NAME to durable storage"
else
    echo "[$(date +%H:%M:%S)] !! SYNC FAILED for $NAME (check df -i) — data disk is still source-of-truth"
fi
```

Until a download is verified locally, trust the data-disk copy, not the "synced" log line.

## U8/U12/U13/U14/U15 — Staging and transfer

Stage hot data to instance-local NVMe before training: a remote/networked filesystem or
spinning data disk has far lower random-read throughput (HDD-vs-NVMe gaps reach ~35×), so
copy the working dataset to local scratch at job start, train against the local copy, and
write checkpoints back to durable storage. The local-NVMe path is a profile fact
(`local_nvme` frontmatter). Pairs with U24/U25.

A single `scp -r` of a large directory (e.g. 130 GB) resets 30–60 min in and does not resume;
one SSH connection carries the whole transfer, so any blip kills all of it. Loop per-dir,
each its own SSH session, so one failure does not lose the others and re-running skips
completed dirs (`scripts/download_loop.sh`). Prefer `rsync -avz --partial --append-verify`,
which resumes a half-file. Wrap bulk pulls in a `timeout … && break` retry loop: a stall is
not permanent failure, and resumable transfers accumulate progress across kills. Validate any
speed test on the same route the real transfer uses (principle #7).

Make every transfer self-sufficient: a background `scp big.tar host:/root/x/` fails instantly
with `dest open "/root/x/": Failure` if the sibling command that would `mkdir` ran later or
was blocked. Put creation inside the transfer's own retry loop:
`ssh host 'mkdir -p /root/x' && scp … || retry`.

Egress and cross-zone traffic can add material cost, but there is no universal surcharge or
free-egress GPU-cloud rule: rates vary by provider, offer, route, region, tier and direction,
and Vast offers in particular can meter both directions. Inspect current official/offer
rates and estimate bytes × rate before an approved transfer; co-locate compatible storage and
compute where the actual tariff favors it, fetch reusable datasets once, and account for
storage costs too.

Compress before the wire (zstd/gzip), benchmarking on representative data since
already-compressed data may not shrink. Do not quantize a resumable checkpoint or change
scientific precision merely to transfer it faster. Compression compounds with egress cost and
resumability, and tar shards (U25) compress and transfer as one stream.

## U19/U20/U35 — Trackers

Tracker deletion is asynchronous: `run.delete()` returns while an immediate `api.runs()` still
lists the deleted runs, and a batch history export minutes later re-downloads
`<run>__history.csv` for them. Delete, then re-verify on a later monitoring tick rather than a
tight loop; do not repeat destructive deletion or delete associated artifacts unless those
exact resources were explicitly authorized. Do cloud deletions before local exports, then
re-check the export dir for resurrected files and remove them (verifying-dl-experiments
**REQUIRED** for tracker forensics).

Local logs die with the instance: TensorBoard event files on an ephemeral box vanish on
`terminate`/`destroy` (principle #4). With approval for the data transfer and visibility, log
to a hosted tracker — `trackio.init(space_id=...)` or `wandb` online (through the platform's
proxy if behind a firewall) — and poll its structured alerts instead of brittle ssh-tail.
huggingface-skills:huggingface-trackio **REQUIRED** for `init/log/finish/alert` mechanics and
`space_id` sync.

`WANDB_MODE=offline` can still produce zero curves: bare-SDK offline mode needs no key, but
project logger wrappers often probe the API (`wandb.login()` / `wandb.Api()`) before `init`
and treat key-absence as fatal, flipping to fully disabled (`Disabled WandB due to
initialization error: No API key configured`) with no offline run dirs. Diagnose the wrapper
and repair its offline path when offline logging is intended; do not add credentials or
enable online telemetry just to bypass a wrapper bug. For explicitly authorized online
logging, provision the dedicated credential privately before launch and verify the first log
lines show `Syncing run <name>` plus a run URL — absence of that line is a failure. If a run
already finished without a tracker, backfill from the train log (regex per-epoch summaries →
`init(..., tags=["backfilled"])`, `run.log(..., step=epoch)`). If it is still in flight,
preserve the healthy run unless a verified checkpoint and an explicitly approved restart
justify interruption; lost work depends on checkpoint cadence.

## U24/U25/U40 — Feeding the GPU

Partial dataloader starvation (util 10–70%, nonzero, step log slow, time in data fetch) is
distinct from U38's 0% CPU-transform case. Tune in order: benchmark a small `num_workers`
sweep within cgroup CPU and memory budgets (sized against per-worker footprint, U9); use
`persistent_workers` and `prefetch_factor` only when `num_workers > 0`; benchmark
`pin_memory` for device transfer. Pathological cases show >100× gaps from these alone. A
heavy per-sample transform belongs on the GPU (verifying-dl-experiments **REQUIRED**, U38).

Millions of small files on network/object storage die on per-file open/stat/close overhead
and inode/metadata cost scaling with file count, not bytes; eval output of tens of thousands
of per-sample files exhausts inodes (U7) or a visualization grid (U37). Pack into sharded tar
(WebDataset), a few hundred MB per shard, for 3–10× faster sequential I/O and sane streaming
from S3. Cap and shard rather than emitting a file per sample.

A vCPU-sliced rental can starve its own GPU: renting e.g. 12 vCPUs of a 64-core host, torch
and OpenMP size intra-op thread pools to the physical core count
(`torch.get_num_threads()` / `OMP_NUM_THREADS` ~64), so ~57 runnable threads thrash the
slice on context-switching and the CPU side that launches kernels cannot keep up (GPU `sm%`
~5–15%, no OOM, no error, dataloader not the bottleneck). Cap pools to the slice before
launch and confirm torch honoured it:

```bash
export OMP_NUM_THREADS=4 MKL_NUM_THREADS=4   # and/or torch.set_num_threads(4)
python -c "import torch; print(torch.get_num_threads())"   # expect 4, not 64
cat /sys/fs/cgroup/cpu.max   # quota period; vCPUs ≈ quota/period (nproc reports host cores)
```

Bake the cap into the launch wrapper so every queue cell inherits it. Distinct from U9
(workers × RAM) and U24 (dataloader starvation); throughput-profiling T3 catches it.

## U26–U32, U42 — Environment, config and code drift

- **CRLF (U26):** Windows `core.autocrlf=true` or `git archive` working-tree EOL writes `.sh`
  with CRLF; bash treats trailing `\r` as part of each token (`set: -: invalid option`,
  `cd: /path\r: No such file or directory`, `syntax error near unexpected token $'do\r'`),
  while `.py` is unaffected by universal newlines. Add `.gitattributes` with
  `*.sh text eol=lf`; immediate unblock: `sed -i 's/\r$//' scripts/*.sh`.
- **Overlay configs (U27):** `-o evaluation.sps_augmentation.enable=true` crashes with
  `KeyError: Override path '...' is not a mapping` when the base YAML parent is `null`, and
  CLI-string-only protocols are unreproducible months later. Define each variant as a small
  overlay (`configs/eval_overlays/<protocol>.yaml` with `_base_:` pointing at the canonical
  leaf) passed via `-c`: reviewable, diffable, immune to null-parent traversal, and a stable
  config a retry reuses byte-for-byte (principle #7). Reconstruct historical protocols from
  the artifact manifest (`*_manifest.json` records resolved overrides verbatim).
- **CUDA triangle (U28):** host driver (host-global, usually tenant-immutable), per-env CUDA
  toolkit and torch build must agree; the toolkit must be ≤ what the driver supports, and a
  pin like `torch<2.9` can downgrade the only build with kernels for a new-arch card (e.g.
  sm_120), surfacing as version-mismatch or `no kernel image is available`. Compare driver
  and framework build against the official compatibility matrix and GPU architecture support;
  prefer a known working image. Do not silently filter torch requirements out of a lockfile
  or override project constraints: resolve and record an explicit compatible environment, run
  project smoke tests, disclose any version change with results. The CUDA version in
  `nvidia-smi` is driver capability, not the installed toolkit.
- **Lockfile (U29):** hand-edited `requirements.txt` pins only top-level packages, so
  transitive deps drift and "the same version" gives different results. Install from a lock
  file (`uv lock` / `pip-tools` / `conda-lock`) pinning the full resolved graph. Pairs with
  U28: resolve the complete compatible environment, then lock it.
- **Image digest (U30):** `FROM image:latest` (or any moving tag) resolves differently over
  time. Pin `FROM image@sha256:<digest>` for the base layers, and also lock dependencies and
  build inputs — a base digest alone does not make the whole build bit-reproducible.
  `pin_image_by_sha256` is a per-platform expectation where the image is the env contract.
- **GPU attachment (U31):** a container without `--gpus all`, or with a missing/too-old NVIDIA
  Container Toolkit, silently falls back to CPU and trains ~100× slower with normal-looking
  loss. Use `docker run --gpus all …`, toolkit ≥1.14, and validate `nvidia-smi` inside the
  container before training.
- **Per-task epochs (U32):** a blanket CLI `--epochs N` silently overrides per-task YAML
  defaults (some families, e.g. detection vs recon/seg, need more epochs), so a subset
  consistently underperforms. Support a per-line epoch field in the queue (e.g. recon/seg
  `20`, det `50`) and audit declarations before deploying:
  `grep -rE '^\s*epochs:' configs/ | sort -u`. A config-drift smoke target
  (verifying-dl-experiments **REQUIRED**).
- **Code drift (U42):** most rentals have no git remote; the box holds a tree pushed by
  `scp`/`rsync`/tar-over-ssh, so a local commit changes nothing there and an interrupted or
  wrong-path sync leaves it pre-fix. Verify the change is on the box before relying on it —
  `ssh "$HOST" "grep -n '<new symbol / changed line>' /root/<proj>/path/file.py"` or compare
  `sha256sum` — as a pre-flight for any result-dependent run and part of the Phase-5 teardown
  gate, treating deploy like the checked sync (U33): verify, do not assume. A verdict from
  stale code is not the verdict intended (principle #3). Pairs with
  U29/U30: code and environment must both be the believed version.

## U34 — Secrets without a command-string leak

A key pasted into an ssh/scp command leaks into shell history, transcripts and hook logs, and
security hooks rightly block scp-ing a whole `~/.netrc` (it carries other machines'
credentials). Use an explicitly authorized, dedicated, least-privilege service credential in
a private mode-0600 file or supported secret mechanism. Stream only that dedicated file
through stdin to a verified host with `umask 077`. Do not extract arbitrary netrc blocks with
fixed `grep -A` line counts (netrc has no fixed line layout) and do not overwrite an existing
netrc without preserving unrelated entries. Verify by capability without printing the
credential. Shared mounts and logs are not secret stores, and a provider host operator may
still read workload credentials.
