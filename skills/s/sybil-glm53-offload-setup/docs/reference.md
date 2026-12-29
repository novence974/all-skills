# glm-flash-lite: reference

Serve **GLM-5.3-Flash** (EXL3 3.05 bpw, 125.3 GB, 288 routed experts x 42 MoE layers) from **one 24 GB RTX 3090**
plus host DDR4, with an OpenAI-compatible API. All routed experts live in pinned host RAM (or, in NVMe modes, a
packed NVMe store plus a RAM tier); the GPU keeps an elastic cache of hot experts, reads the rest over PCIe
(zero-copy), and an AVX2 CPU kernel computes the coldest cache misses during decode on the host cores.

A thin layer of monkeypatches over **stock exllamav3 1.5.1** (no source edits) plus small custom kernels — the
exact code/configuration of run G067 of the FreeToken-EXL3 campaign. Condensed previous README; start-here page:
README;
current tables [results.md](results.md), mechanisms [how-it-works.md](how-it-works.md), walkthrough [setup.md](setup.md).

Since the measurements below, the NVMe-mode image moved to
`ghcr.io/sybil-solutions/glm53-flash-offload@sha256:4732a063...` (v4.2-nvme, repo `3bdb502`; before it `99b8926e`,
repo `7f1ee89`, local-ai-registry lab acceptance PR #187). Commands here keep the digests they were measured with;
do not silently substitute a newer digest and keep the numbers.

## Modes

One switch, `GLM53_MODE`:

| mode | what runs | quality vs stock exllamav3 | host RAM |
|---|---|---|---|
| `fast` (default) | GPU expert cache + zero-copy misses + **AVX2 CPU tier** for cold decode misses, batched decode (`-ambs 4`), fused decode kernels | prefill exact; decode **not exact** | ~218 GiB (234 GB) |
| `exact` | GPU expert cache + zero-copy misses, nothing else | bit-exact (panel top-1 1.0000, KL 0) | ~111 GiB (119 GB) |
| `nvme` | routed experts from a packed **NVMe store** through a RAM tier sized to the container cap + GPU cache + AVX2 CPU lane, batched decode | prefill exact; decode **not exact** (KL 0.0047) | **55 GiB cap** + 117 GB NVMe store |
| `nvme-exact` | the NVMe tier without the CPU lane | bit-exact | 55 GiB cap + 117 GB NVMe store |

## Headline measurements

Host: EPYC 7443P 24C, 8ch DDR4 503 GiB, RTX 3090 PCIe 4.0 x16, driver 610.57, 990 PRO (NVMe: 4x 9100 PRO RAID0).
Stack: sglang v0.5.20 (CUDA 13.0) + exllamav3 v1.5.1 sm_86; KV 131,072 in every row. Protocol, configs, earlier
arms, raw paths: [reference-measurements.md](reference-measurements.md).

| mode (run) | prefill 8k / 32k | decode C1 | decode C2 / C4 aggregate | C1 at 32k context |
|---|---|---|---|---|
| `fast` (G067) | 710 / 951 tok/s | 28.15 tok/s | 31.57 / 33.98 tok/s | 26.89 tok/s |
| `exact` (G066a) | 697 / 945 tok/s | 12.57 tok/s | 12.62 / 12.64 tok/s | 11.86 tok/s |
| `nvme` (S3b2, 55 GiB cap) | 583 / 812 tok/s | 14.85 tok/s | 15.62 / 16.27 tok/s | 13.46 tok/s |
| `nvme-exact` (S2a, 55 GiB cap) | 564 / 806 tok/s | 8.28 tok/s | 8.23 / 8.28 (streams serial) | 7.74 tok/s |

Stock exllamav3 (overflow experts on its CPU worker): 7.5-8.4 tok/s same box. NVMe prefill is 81-85% of all-RAM.
Image smokes P001/P002b/P003 reproduced these within host noise: [reference-measurements.md](reference-measurements.md#image-smoke).

## Quality

Teacher-forced panel: 8 prompts, 2,154 positions, vs stock exllamav3 1.5.1; top-1 agreement and mean KL (top-20).

- **Prefill / teacher-forced path, all modes: top-1 1.0000, KL 0.** The cache, zero-copy reads, staging and NVMe
  tiers only change *where* bytes are read from; the arithmetic is exllamav3's own kernels, and the NVMe store is
  a sha256-verified byte copy of the checkpoint's expert tensors (`/nv_verify` re-checks sampled slots on demand;
  every run: 0 bad). The CPU tier/lane and side-stream shared expert are only active for decode batches
  (<= 4 / <= 8 tokens), so the panel does not exercise them.
- **`exact` and `nvme-exact` decode is bit-exact** (`nvme-exact` greedy answers to 5 prompts identical to `exact`).
- **`fast` decode is not exact.** Paired check (C052e, same process/sequence, CPU tier off vs on, 6 prompts, 1,288
  positions): mean KL 0.0053 (p99 0.086), top-1 0.977 (earlier C052d: 0.9837). The CPU kernel itself is ~1e-3
  relative RMS per expert vs fp64 (self-test EXACT 9.9e-4, AFFINE/I16 1.05e-3), the same class as exllamav3's
  fused GPU MoE kernel (1.1e-3), which alone predicts a much smaller KL; a decode-path bug (handoff / masking /
  combine) is suspected and being diagnosed. `GLM53_K_OVL=1` (shared expert on a side stream) is also not bitwise
  (~2e-3 relative per layer output, same as exllamav3's non-fused path); `GLM53_K_HCFUSE` and `GLM53_K_FTSPLIT`
  are bit-identical to the kernels they replace. A fixed CPU tier ships as a new image digest; until then use
  `GLM53_MODE=exact` when outputs must match exllamav3.
- **`nvme` decode is not exact** (CPU lane computes ~3.6 experts per layer call in fp32 on the host). Paired check
  (6 prompts, 1,088 positions, lane off vs on): mean KL 0.0047 (p99 0.082, max 0.26), top-1 0.986; control pass
  KL 0 / 1.0000. The lane applies exllamav3's SwiGLU clamp (`swiglu_limit` 10, `GLM53_NV_CLAMP=1`); without it
  KL 0.0063 / top-1 0.983. The `fast` CPU tier does not apply this clamp yet — a candidate part of its difference.
  Use `nvme-exact` when outputs must match.
- Triton autotune picks for the KDA (linear attention) prefill kernels change rounding (a different pick set:
  top-1 0.989 / KL 0.0034). The image pins the reference set (`data/triton_pin_exact.json`,
  `glm53/triton_pin.py`): a fresh container with an empty Triton cache compiles those configs, never benchmarks,
  and stays exact.

## Known issues

- **Streaming in digest `sha256:1159044a…` is delivered at half speed** (fixed in repo `fe97bcf`, shipped and
  verified in `sha256:bb633b0b…`, run P002b). The server generated at full rate (~29 tok/s) but every streaming
  endpoint awaited the client-disconnect check after each event, so clients received ~14.4 tok/s with the backlog
  in one end burst. Non-streaming responses and every measured number here are unaffected. Earlier blame on the
  elastic cache for a "slow first 30 s after a long prompt" was this defect. Fix: disconnect flag polled by a side
  task (`GLM53_DISCONNECT_CHECK_S`, default 0.1 s); G072 delivered 28.3-29.3 tok/s per 10-s bin from the first bin
  after 512 / 32k / 64k prompts. Check any server with `python3 bench/stream_rate.py --url http://HOST:30000`
  (PASS = even arrival, no end burst).
- `fast` keeps two copies of the experts in RAM (~235 GB); a single-copy fast mode (~170 GB) is in progress and
  will ship as a new digest / env setting. (`GLM53_CT_SWZ=0` already reads the single pinned copy, ~120 GiB total,
  ~40% slower per CPU expert in the kernel benchmark, not measured end to end.)
- `nvme-exact` (and `nvme` with `GLM53_MAX_RQ_TOKENS=0`) decodes concurrent requests serially (each job reserves KV
  for its whole remaining context). `nvme` sets 4096; in `nvme-exact` that enables concurrency, unmeasured.
- NVMe modes pin threads to fixed CPUs (defaults = measured 24-core / 48-thread EPYC, `--cpuset-cpus 2-39`); other
  layouts are derived by the entrypoint or set via `GLM53_NV_*CPU*` / `GLM53_MAIN_CPUS` (below), unmeasured.
  Decode speed with a single NVMe drive instead of the measured 4-drive array is not measured.

## Host requirements

| | requirement | measured on |
|---|---|---|
| GPU | 1x NVIDIA 24 GB, sm_86 (RTX 3090 / A5000 class). sm_86 binaries also run on sm_89 (RTX 4090), not measured. Blackwell (sm_120) needs a rebuild with `TORCH_CUDA_ARCH_LIST="8.6;12.0"`, not measured | RTX 3090, driver 610.57 |
| driver | CUDA 13.0 capable (base image CUDA 13.0.3) | 610.57 |
| PCIe | 4.0 x16 recommended; cache misses are read over the link (~25 GB/s) | 4.0 x16 |
| host RAM, `fast` | **~218 GiB (~234 GB)**: pinned home copy of all routed experts (42 x 288 x 9.44 MB = 114.2 GB) + CPU tier's block-contiguous second copy (114.2 GB). MemAvailable drop 213.2 GiB (G067) to 218.3 GiB (C056); RSS 216.9 GiB. 256 GiB total bare minimum, 320 GB+ recommended; with `--memory` allow at least 230g (campaign used 250g) | 503 GiB |
| host RAM, `exact` | **~111 GiB (~119 GB)**: pinned home copy only (measured drop 111.1 GiB, G066a); 128 GiB total minimum, 160 GB+ recommended — the low-RAM all-RAM option | |
| CPU, `fast` | x86-64 with **AVX2 + FMA + F16C**; ~24 physical cores; decode scales with cores x per-core throughput (~3.6 GB/s per core under all-core load) | EPYC 7443P 24C |
| memory bandwidth | 8-channel DDR4 (or better) recommended: CPU tier streams ~80 GB/s while PCIe reads ~25 GB/s from the same DRAM (measured 136 GB/s read at 22 threads) | 8ch DDR4 |
| disk | 117 GiB (125.3 GB) checkpoint, NVMe recommended (load 103-113 s from page cache) | 990 PRO |
| limits | `--ulimit memlock=-1` recommended (pinned host memory; the image also loaded without it, driver 610.57) | |

## Run (`fast` / `exact`)

```bash
# 1. the checkpoint (branch 3.05bpw), or leave the mounted directory empty and the container downloads it
hf download turboderp/GLM-5.3-Flash-exl3 --revision 3.05bpw --local-dir /data/GLM-5.3-Flash-exl3-3.05bpw

# 2. serve on GPU 0, port 30000 (OpenAI API at /v1)
docker run -d --name glm53 --gpus '"device=0"' --ulimit memlock=-1 --shm-size 16g -p 30000:30000 \
  -v /data/GLM-5.3-Flash-exl3-3.05bpw:/models \
  ghcr.io/0xsero/glm53-flash-offload@sha256:bb633b0bcb85573ad40b6c408af5e1036ae062c593e42479f4e4d2ab521e551d

docker logs -f glm53          # ready after ~2 min ("loaded in ... s")
curl -s localhost:30000/v1/chat/completions -H 'content-type: application/json' \
  -d '{"model":"glm-5.3-flash","messages":[{"role":"user","content":"Hello!"}],"max_tokens":512}'
```

Exact mode: add `-e GLM53_MODE=exact`. Extra arguments after the image name are appended to the server command
(last value wins), e.g. `... IMAGE -cs 65536` for a 64k KV cache (more expert-cache slots).

Endpoints: `/v1/chat/completions` (stream or not; `tools` -> `tool_calls` from GLM's `<tool_call>` format;
reasoning in `reasoning_content`; `"chat_template_kwargs": {"enable_thinking": false}` disables thinking),
`/v1/completions`, `/v1/models`, `/health`, `/stats` (cache hit rate, CPU counters), `/server_info`, SGLang-shaped `/generate` + `/tokenize`.
Text only (vision tower not loaded); `max_tokens` defaults to the remaining context.

Without Docker: exllamav3 1.5.1 built for your GPU, then `scripts/install.sh` (builds the extensions) and
`docker/entrypoint.sh` with `GLM53_ROOT=$PWD GLM53_MODEL_DIR=/path/to/model`.

## 55 GB NVMe mode

`GLM53_MODE=nvme` serves the same checkpoint on the same GPU with the container capped at **55 GiB of host RAM**.
Routed experts (114.2 GB) are not loaded from the checkpoint; they are read with `O_DIRECT` from a packed expert
store on NVMe (117.3 GB, built once from the checkpoint) into three exclusive tiers:

- **VRAM**: elastic CLOCK expert cache (1,312 slots = 12.4 GB with `nvme`'s 1.5 GB reserve, capped at 1,376 by
  `GLM53_EC_MAX_SLOTS`).
- **RAM**: pinned arena sized from the container cap (4,831 experts = 42.5 GiB at `--memory 55g`). VRAM evictions
  are written back into it, so VRAM + RAM hold ~6,100 distinct experts (51% of 12,096).
- **NVMe**: everything else, read on demand by a 16-thread pread pool, plus prefetch of predicted picks.

Per decode layer the GPU publishes its picks to a mapped ring (no host sync); a controller
(`kernels/nv2/nv2_host.cpp`) plans each lane — VRAM hit, RAM zero-copy, AVX2 CPU lane, or NVMe read — and the GPU
waits device-side, so an NVMe miss stalls that layer rather than being skipped. Prefill stages experts from RAM
plus a pinned FIFO ring filled layers ahead. Code: `glm53/nv2.py`, `glm53/nv_tier.py`, `kernels/nv2/`. S3b2
decode picks: 39% VRAM / 54% RAM (CPU lane 41% of all picks) / 7% NVMe; 20.2 TB read in 46 min (~7 GB/s), 0 errors.

Requirements beyond the table above (RAM rows excepted):

- **Store**: 117.3 GB `glm53_flash_exl3_3.05bpw_experts.bin` + 0.85 MB manifest on an `O_DIRECT` filesystem (xfs,
  ext4; tools probe it and stop with a one-line reason if unsupported), mounted read-only at `/nvx`. Checkpoint
  still needed at `/models` for non-expert weights (its expert bytes are never read). Measured: 4x Samsung 9100
  PRO RAID0 xfs; `verify-store` 6.1-10.9 GB/s. Single-drive decode **not measured**.
- **RAM cap**: `--memory 55g --memory-swap 55g` (Docker `g` = GiB, so 59.1 GB; swap must equal memory or swapped
  pages escape the cap). The RAM tier takes cap minus current use, minus 3 GiB margin, 1.7 GiB prefill ring,
  0.3 GiB, and the **`-rcs` reserve** (exllamav3's host recurrent-state cache, default 4 GB, grows while serving;
  passing `-rcs N` changes the reserve to match). Measured `memory.peak` 51.3 GiB of 55. Keep `--shm-size` small
  (1g; tmpfs counts against the cap) and `--ulimit memlock=-1` (RAM tier is `cudaHostRegister`ed).
- **GPU**: `-e GLM53_EC_MAX_SLOTS=1376` on a 24 GB card that also drives a desktop, capping the cache at the G067
  size so later display VRAM use does not OOM the CUDA graphs (arm S3b, 1.0 GB reserve with concurrent decode, hit
  CUDA OOM in `graph.cu` mid-sweep; S3b2 with 1.5 GB ran clean).
- **CPU**: AVX2 + FMA + F16C. Pinned: CPU lane 22 threads cpus 2-23, main thread 24, controller 25, 16 readers
  26-39; run `--cpuset-cpus 2-39` on a 24-core / 48-thread host. Otherwise the entrypoint derives the layout
  (`docker/preflight.py cpus`: main first, controller second, lane on the rest, readers last up to 14) and logs
  it; derived speed unmeasured. Set variables (`GLM53_NV_CPU_CPUS`, `GLM53_MAIN_CPUS`, `GLM53_NV_CTL_CPU`,
  `GLM53_NV_READER_CPUS`) are kept and must lie inside the cpuset.
- **Network**: measured with `--network host` (`-e PORT=...`), no docker-proxy in the path; bridge with `-p`
  should work but was not measured in this mode.

```bash
IMG=ghcr.io/0xsero/glm53-flash-offload@sha256:82eef823f95b89fcb14b8379d45315d3a632aaa054fb04e3418b62a3ec2ff1ff
# 1. once: pack the routed experts into the store (CPU only; pack + O_DIRECT sha256 re-read of every record +
#    byte compare of a sample against the checkpoint; ~1 min from page cache on the measured array)
docker run --rm -v /data/GLM-5.3-Flash-exl3-3.05bpw:/models:ro -v /mnt/nvx/glm53:/nvx "$IMG" pack-store
docker run --rm -v /data/GLM-5.3-Flash-exl3-3.05bpw:/models:ro -v /mnt/nvx/glm53:/nvx:ro "$IMG" verify-store   # re-check any time (~20 s)

# 2. serve on GPU 0, port 30000, inside 55 GiB of host RAM
docker run -d --name glm53-nvme --gpus '"device=0"' --memory 55g --memory-swap 55g --shm-size 1g --ulimit memlock=-1 \
  --cpuset-cpus 2-39 --network host -e PORT=30000 -e GLM53_MODE=nvme -e GLM53_EC_MAX_SLOTS=1376 \
  -v /data/GLM-5.3-Flash-exl3-3.05bpw:/models:ro -v /mnt/nvx/glm53:/nvx:ro "$IMG"
docker logs -f glm53-nvme     # ready after ~80 s ("loaded in ... s"; 76 s in P003)
```

Exact variant: `-e GLM53_MODE=nvme-exact`. `fast`/`exact` in this digest are the same code paths as `bb633b0b`
(new code only runs when `GLM53_NV` is set) but were not re-measured in it; the big-RAM default stays `bb633b0b`.
`GLM53_MODE=nvme1/nvme2/nvme3` are campaign names (N116 S1/S2/S3 without the shipped defaults).

## Configuration (key variables)

Full table (incl. experimental N136 switches, cost constants, NVMe pinning): [reference-configuration.md](reference-configuration.md).

| env | default (`fast` / `exact`) | meaning |
|---|---|---|
| `GLM53_MODE` | `fast` | `fast` = G067 defaults, `exact` = G066a defaults; also `nvme`, `nvme-exact` |
| `GLM53_MODEL_DIR` | `/models` | checkpoint directory; downloaded there if `config.json` is missing |
| `GLM53_CPU_TIER` | `1` / `0` | AVX2 CPU tier for cold decode misses |
| `GLM53_CT_CPUS` / `GLM53_CT_THREADS` | `auto` / #CPUs | CPU tier pool; `auto` = one logical CPU per physical core minus first 2 cores |
| `GLM53_CT_SWZ` | `1` | `1` = CPU tier's own block-contiguous expert copy (+114.2 GB); `0` = single pinned copy (see Known issues) |
| `GLM53_EC_RESERVE_GB` | `1.5` / `1.0` | VRAM left free after the expert cache takes the rest |
| `GLM53_EC_STAGE_GB` / `GLM53_EC_ELASTIC_GB` | `2.6` / `10` | prefill staging buffer (x2); cache handed back for prefill, re-taken for decode |
| `GLM53_K_HCFUSE`, `GLM53_K_FTSPLIT`, `GLM53_K_OVL` | `1` / `0` | fused hyper-connection sites; fast CPU-tier split; shared expert on side stream (not bitwise) |
| `GLM53_TRITON_PIN` | `data/triton_pin_exact.json` | fixed KDA autotune picks (empty = autotune, breaks exactness) |
| `GLM53_NV_STORE` / `GLM53_NV_RAM_GB` | `/nvx/glm53_flash_exl3_3.05bpw_experts.bin` / `auto` | NVMe store path; RAM tier size (`auto` = cap arithmetic above) |
| `GLM53_NV_CPU` | `1` (`nvme`) / `0` (`nvme-exact`) | AVX2 CPU lane (`GLM53_NV_CLAMP=1`: SwiGLU clamp) |
| `GLM53_MAX_RQ_TOKENS` | `4096` (`nvme`) / unset | page-allocation round per job; lets concurrent jobs decode together |
| `GLM53_EC_MAX_SLOTS` | unset | cap on GPU expert-cache slots (NVMe run sets 1376) |
| `PORT`, `SERVED_NAME`, `GLM53_ARGS` | `30000`, `glm-5.3-flash`, empty | server port, model id, extra args |

### Sizing and other GPUs

**CPU tier**: limited by per-core decode throughput, not DRAM (SMT, prefetch distance and 23-46 threads all
measured flat). One thread per physical core, leave 2 cores free; `auto` does that inside the cpuset (24 cores ->
cpus 2-23, 22 threads). The CPU/PCIe split uses `GLM53_CT_B` = ms per expert at your thread count (measured 0.104
at 22 threads), so for N threads set roughly `GLM53_CT_B = 0.104 x 22 / N` (16 cores -> 14 threads -> 0.16). Fewer
than ~12 cores: most misses go back over PCIe, decode approaches `exact` speed, and `exact` is the better choice.

**Other GPUs**: the expert cache sizes itself from free VRAM after load (minus `GLM53_EC_RESERVE_GB`), so a 32 GB
or 48 GB card gets more slots (higher hit rate, faster decode); keep the reserve at 1.5 GB unless long prefills
OOM. RTX 4090 (sm_89) runs the sm_86 build unchanged; Blackwell needs
`--build-arg TORCH_CUDA_ARCH_LIST="8.6;12.0"` and possibly a new Triton pin (`glm53/make_triton_pin.py`; check the
panel stays 1.0000). A slower PCIe link (3.0, or 4.0 x8) costs decode roughly in proportion to cache-miss traffic.

## Reproduce (pins)

Model `turboderp/GLM-5.3-Flash-exl3` branch `3.05bpw` revision `332ab457b709b7ba30dd9a448be5de03b80a7ac9`;
exllamav3 v1.5.1 commit `958ec933361b24eb8426ec7222e5b0062a679dcd` built `TORCH_CUDA_ARCH_LIST=8.6`; base
`lmsysorg/sglang` v0.5.20 (CUDA 13.0.3, torch 2.13.0+cu130, Triton 3.7.1). Images: `bb633b0b…` (v3, fast/exact,
repo `fe97bcf`) and `82eef823…` (v4-nvme, repo `9269860`), both built by 0xSero/local-ai-images with SLSA
provenance. Full digests, build runs, store format, host pin, quality/speed/decode-KL commands and raw `results/`
layout: [reference-measurements.md](reference-measurements.md#reproduce).

## Detail Files

- [reference-measurements.md](reference-measurements.md) — full campaign tables and configs (G067, G066a, S3b2,
  S2a, earlier arms), NVMe quality/raw paths, reproduction pins and commands, image smokes P001/P002b/P003. Open
  when verifying a number or reproducing a run.
- [reference-configuration.md](reference-configuration.md) — every environment variable, registry/recipe-kit
  links, mechanism summary, repository layout, image-update route, credits and license. Open when tuning beyond
  the key variables above or finding a code file.
- [results.md](results.md) — current measured tables. Open for the latest numbers, including modes newer than
  this page (e.g. 16 GiB NVMe, B70 tier).
- [how-it-works.md](how-it-works.md) — tier architecture, sizing derivations and every NVMe-mode setting in
  context. Open for mechanism questions.
- [setup.md](setup.md) — step-by-step setup walkthrough with pinned revisions. Open when bringing up a host.
- [troubleshooting.md](troubleshooting.md) — slow-decode and kernel-log checks. Open when a run misbehaves.
