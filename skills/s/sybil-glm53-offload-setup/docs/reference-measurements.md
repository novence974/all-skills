# glm-flash-lite: campaign measurements, reproduction pins and image smokes

Full measured tables behind the headline numbers in [reference.md](reference.md), the reproduction pin table and commands, and per-digest image-smoke records. Open when verifying a number, reproducing a run, or checking what a specific digest did. Current summary tables are in [results.md](results.md).

## Measured

Host: AMD EPYC 7443P (24 cores, SMT on), 8-channel DDR4 (503 GiB), 1x RTX 3090 24 GB on PCIe 4.0 x16, driver
610.57, Samsung 990 PRO NVMe. Stack: lmsysorg/sglang v0.5.20 (CUDA 13.0) + exllamav3 v1.5.1 built for sm_86.
Protocol (campaign `sweep.py --template glm --prefill 8192 32768 --conc 1 2 4 --reps 3 --dec-reps 2`): prefill =
median of 3 fresh random-token prompts, tokens / time-to-first-token; decode = greedy chat completions run to their
natural end, C simultaneous streams, aggregate = all completion tokens / wall time, median of 2 rounds.

**`fast` mode (G067)**: `-cs 131072 --max-batch-size 8 -chunk_size 8192 -ambs 4`; expert cache reserve 1.5 GB,
prefill staging 2 x 2.6 GB, elastic 10 GB; CPU tier on 22 threads (cpus 2-23); `GLM53_K_HCFUSE=1 GLM53_K_FTSPLIT=1
GLM53_K_OVL=1`.

| prefill size | prefill speed | decode speed | concurrency | kv cache | gpu count |
|---|---|---|---|---|---|
| 8,192 | 710 tok/s | 28.15 tok/s | 1 | 131,072 tokens | 1 |
| 32,768 | 951 tok/s | 26.89 tok/s (C1 at 32k context) | 1 | 131,072 tokens | 1 |
| - | - | 31.57 tok/s aggregate (15.78 per stream) | 2 | 131,072 tokens | 1 |
| - | - | 33.98 tok/s aggregate (8.62 per stream) | 4 | 131,072 tokens | 1 |

Raw sweep / panel JSONs for every table: `results/`. Earlier steps of the same configuration: C056 (staging 2.0 GB, no fused kernels) prefill 626 / 808, decode C1 27.20 /
C2 30.72 / C4 34.72 aggregate, C1 at 32k 26.15; C052c (C056 without `-ambs 4`, streams then decode one after
another) C1 27.32 / C2 27.06 / C4 27.45.

**`exact` mode (G066a)**: `-cs 131072 --max-batch-size 8 -chunk_size 8192`; reserve 1.0 GB, staging 2 x 2.6 GB,
elastic 10 GB; no CPU tier, no fused kernels.

| prefill size | prefill speed | decode speed | concurrency | kv cache | gpu count |
|---|---|---|---|---|---|
| 8,192 | 697 tok/s | 12.57 tok/s | 1 | 131,072 tokens | 1 |
| 32,768 | 945 tok/s | 11.86 tok/s (C1 at 32k context) | 1 | 131,072 tokens | 1 |
| - | - | 12.62 tok/s aggregate | 2 | 131,072 tokens | 1 |
| - | - | 12.64 tok/s aggregate | 4 | 131,072 tokens | 1 |

Published-image smokes (README command on the measured host): see [Image smoke](#image-smoke).

### Measured (NVMe mode)

Same host and protocol as [Measured](#measured) (`sweep.py --template glm --prefill 8192 32768 --conc 1 2 4 --reps 3
--dec-reps 2`, natural completions), container under `--memory 55g --memory-swap 55g`, run as in [reference.md](reference.md#55-gb-nvme-mode).

**`nvme` (S3b2, the shipped defaults)**: `-cs 131072 --max-batch-size 8 -chunk_size 8192 -ambs 4`; expert cache
1,312 slots (12.4 GB; reserve 1.5 GB, cap 1,376), staging 2 x 295 experts; RAM tier 4,831 experts (42.5 GiB); CPU
lane 22 threads (cpus 2-23); `GLM53_MAX_RQ_TOKENS=4096`, `GLM53_NV_PREFETCH=1`, `GLM53_NV_VRING=24`, `GLM53_K_OVL=0`.

| prefill size | prefill speed | decode speed | concurrency | kv cache | gpu count |
|---|---|---|---|---|---|
| 8,192 | 583 tok/s | 14.85 tok/s | 1 | 131,072 tokens | 1 |
| 8,192 | - | 15.62 tok/s aggregate (7.87 per stream) | 2 | 131,072 tokens | 1 |
| 8,192 | - | 16.27 tok/s aggregate (4.63 per stream) | 4 | 131,072 tokens | 1 |
| 32,768 | 812 tok/s | 13.46 tok/s | 1 | 131,072 tokens | 1 |
| 32,768 | - | not run | 2 | 131,072 tokens | 1 |

Where the decode picks were served over the S3b2 run: 39 % VRAM, 54 % RAM (of which the CPU lane computed 41 % of all
picks), 7 % NVMe. Container memory: `memory.current` 48.1 GiB at ready, `memory.peak` 51.3 GiB at the end (cap 55 GiB);
host MemAvailable fell by 48.5 GiB at load. NVMe reads over the 46-minute run: 20.2 TB (~7 GB/s average, demand +
prefetch + prefill staging); 0 read errors, 0 device-side reply timeouts. The published image under the README command
measured 5-8 % lower on a busier host (see [Image smoke](#image-smoke), run P003: same-conditions A/B shows the image
at or above the campaign build).

Without `GLM53_MAX_RQ_TOKENS` (arm S3a: reserve 1.0 GB, otherwise the same) every job reserves KV pages for its whole
remaining context, so a second request does not start until the first finishes: C1 15.30, "C2" 14.68 and "C4" 14.59
tok/s aggregate with up to 455 s to first token, C1 at 32k 13.77, prefill 576 / 814. S3b2 trades 3 % of C1 for real
concurrency (C4 time to first token <= 9.5 s).

**`nvme-exact` (S2a)**: the same without the CPU lane, reserve 1.0 GB, `GLM53_MAX_RQ_TOKENS` unset (streams decode one
after another; `-e GLM53_MAX_RQ_TOKENS=4096` enables concurrent decode, not measured in this mode).

| prefill size | prefill speed | decode speed | concurrency | kv cache | gpu count |
|---|---|---|---|---|---|
| 8,192 | 564 tok/s | 8.28 tok/s | 1 | 131,072 tokens | 1 |
| 8,192 | - | 8.23 tok/s aggregate (streams ran one at a time) | 2 | 131,072 tokens | 1 |
| 8,192 | - | 8.28 tok/s aggregate (streams ran one at a time) | 4 | 131,072 tokens | 1 |
| 32,768 | 806 tok/s | 7.74 tok/s | 1 | 131,072 tokens | 1 |
| 32,768 | - | not run | 2 | 131,072 tokens | 1 |

For comparison, all experts in RAM: `exact` 12.6 tok/s, `fast` 28.2 tok/s at C1. Prefill is 81-85 % of the all-RAM
modes (697-710 / 945-951).

### Quality (NVMe mode)

Panel and paired decode-KL results are summarised in [reference.md](reference.md#quality). Run-level detail: the
exact panel (top-1 1.0000, KL 0) held in S2a, S3a, S3b2 and image smoke P003; the server byte-compares sampled VRAM
and RAM slots against fresh store reads at start (`/nv_verify` repeats it on demand; every run here: 0 bad). The
paired `decode-kl` check used the S3a settings, whose CPU lane is the same as S3b2's.

Raw files: `results/P003-nvme-image-smoke/` (published image), `results/N119-S2a-55g/` (`nvme-exact`),
`results/N119-S3b2-55g/` (`nvme`), `results/N119-S3a-55g/`, `results/N119-S3-decode-kl/decode_kl.json`; each arm has `cmd.txt` (the exact `docker run`), `sweep.json`, `score.json`,
`greedy.json`, `server_info.json`, memcg / MemAvailable / VRAM at start, ready and end, the kernel-log guard before and
after, and tier stats.

## Reproduce

Everything the numbers depend on, pinned. These are the measured digests; a newer NVMe image (v4.2-nvme) is noted in [reference.md](reference.md) and is not what these tables measured:

| piece | pin |
|---|---|
| model | `turboderp/GLM-5.3-Flash-exl3`, branch `3.05bpw`, revision `332ab457b709b7ba30dd9a448be5de03b80a7ac9` (125.3 GB) |
| image | `ghcr.io/0xsero/glm53-flash-offload@sha256:bb633b0bcb85573ad40b6c408af5e1036ae062c593e42479f4e4d2ab521e551d` (tag v3, built from local-ai-images `main` by run 36868783920, SLSA provenance attested from `refs/heads/main`; previous digest `1159044a…` = repo `c4b9160`, half-speed streaming), built by 0xSero/local-ai-images `glm53-flash-offload/Dockerfile` |
| base | `lmsysorg/sglang@sha256:06e4f2ed21afde4ff513cda65070124e727ba23ccaeff7712b8c40e1097d611f` (v0.5.20, SGLang commit 94602c9; CUDA 13.0.3, torch 2.13.0+cu130, Triton 3.7.1, transformers 5.12.1) |
| image, NVMe modes | `ghcr.io/0xsero/glm53-flash-offload@sha256:82eef823f95b89fcb14b8379d45315d3a632aaa054fb04e3418b62a3ec2ff1ff` (tag v4-nvme, built from local-ai-images `main` `8f60eec` by run 37592054786, SLSA provenance attested from `refs/heads/main`); this repo at `92698604575f789ecc7a2340480413567e6d05c6` (merge of PR #2). Same base and exllamav3 |
| NVMe store | `scripts/pack_glm53_store.py` (`IMAGE pack-store`): 43 layers (42 MoE + MTP) x 288 records of 9,474,048 B = 117,326,610,432 B, layer-major, 4096-aligned, sha256 per record in the manifest |
| exllamav3 | v1.5.1 = commit `958ec933361b24eb8426ec7222e5b0062a679dcd`, built with `TORCH_CUDA_ARCH_LIST=8.6` |
| this repo | `fe97bcf846347d035859a0610cebbb707fa36caa` for that digest (the image's `GLM53_COMMIT`, also in `/opt/glm53/COMMIT`); later commits here are docs/results only unless a new digest is listed |
| Triton picks | `data/triton_pin_exact.json` (7 FLA/KDA kernels) |
| host | AMD EPYC 7443P 24 cores (AVX2, no AVX-512), 8-channel DDR4 503 GiB (136-140 GB/s measured read), RTX 3090 24 GB PCIe 4.0 x16 (~25 GB/s host-to-device), Samsung 990 PRO 4 TB NVMe, NVIDIA driver 610.57.04, Linux 7.2 |

Run the server as in [reference.md](reference.md#run-fast--exact), then from a clone of this repo (Python 3, standard library only):

```bash
# quality: teacher-forced panel vs the exllamav3 reference (expect top-1 1.0000, KL 0 in both modes)
python3 bench/score_ref_panel.py --url http://127.0.0.1:30000 --panel reference/glm-5.3-flash-exl3-ref-panel.json --out score.json
# speed: the protocol behind every table here (P2)
python3 bench/sweep.py --url http://127.0.0.1:30000 --card rtx-3090-24gb/glm-5.3-flash-offload --template glm \
  --config "<digest> fast" --prefill 8192 32768 --conc 1 2 4 --reps 3 --dec-reps 2 --no-early-exit --out sweep.json
# NVMe mode: the same two commands against the NVMe-mode server; its paired CPU-lane decode check is
#   docker run --rm <the NVMe run flags> -v $PWD:/out IMAGE decode-kl --kl-out /out/decode_kl.json   (bench/decode_kl_nv.py)
# decode quality of the CPU tier: paired tier-off / tier-on decode in one process (stop the server first; ~20 min)
docker run --rm --gpus '"device=0"' --ulimit memlock=-1 --shm-size 16g -v <model dir>:/models -v $PWD:/out \
  ghcr.io/0xsero/glm53-flash-offload@sha256:bb633b0bcb85573ad40b6c408af5e1036ae062c593e42479f4e4d2ab521e551d decode-kl --kl-out /out/decode_kl.json
```

`results/` holds the raw outputs of the campaign runs behind the tables: `G067/` (shipped `fast` defaults), `C056/`
(previous fast config), `G066a/` (`exact` mode) with `sweep.json`, `score.json`, `server_info.json`, the launch
(`launch.txt`: argv + env; `/w` was this repo mounted in the campaign container) and MemAvailable / VRAM at start and
ready; `C052e/decode_kl.json` is the paired decode check. The reference panel (`reference/`) was produced by stock
exllamav3 1.5.1 on the same checkpoint (8 prompts, top-20 logprobs at every position).

## Image smoke

The published image is tested on the measured host exactly as in [reference.md](reference.md#run-fast--exact) (clean pull by digest, bridge
network, model mounted at `/models`; NVMe mode: as in [reference.md](reference.md#55-gb-nvme-mode), host network, store at
`/nvx`): health, chat, tool call, the teacher-forced panel and the P2 sweep. Results are recorded here per digest.

| digest | panel top-1 / KL | prefill 8k / 32k | decode C1 / C2 / C4 (aggregate) | C1 at 32k | ready after |
|---|---|---|---|---|---|
| `82eef823` (repo `9269860`, **`nvme` mode**, `--memory 55g`) | 1.0000 / 0 (2,154 positions) | 545.3 / 767.4 tok/s | 13.70 / 14.38 / 15.24 tok/s | 12.40 tok/s | 76 s |
| `bb633b0b` (repo `fe97bcf`, fast mode) | 1.0000 / 0 (2,154 positions) | 700.2 / 958.0 tok/s | 28.88 / 31.27 / 35.00 tok/s | 27.56 tok/s | 201 s |
| `1159044a` (repo `c4b9160`, fast mode) | 1.0000 / 0 (2,154 positions) | 707 / 953 tok/s | 29.03 / 31.38 / 34.88 tok/s | 27.85 tok/s | 141 s |

Run P003, 2026-10-07, digest `82eef823` (tag v4-nvme, `GLM53_MODE=nvme`). Anonymous `docker pull` of the digest
(`/opt/glm53/COMMIT` = `9269860`), `verify-store` (12,384 records, 117.3 GB `O_DIRECT` re-read + sha256 in 11 s, 0
bad), then the [NVMe run](reference.md#55-gb-nvme-mode) command: `--memory 55g --memory-swap 55g --cpuset-cpus 2-39`, host
network, store at `/nvx` read-only. Ready after 76 s (loaded in 65.5 s). Chat, no-thinking chat and an OpenAI tool
call (`get_weather` with `{"city": "Paris"}`) answered correctly. `bench/stream_rate.py` passed on both endpoints
(half-share 0.51 / 0.53, last-second share 0.6 %). Panel 1.0000 / KL 0. `/nv_verify` byte checks after the panel and
after the sweep: 0 bad. Container memory: `memory.peak` 51.1 GiB of the 55 GiB cap; `memory.swap.max` 0. Kernel-log
guard (no Completion-Wait timeouts, Link Down, Card not present, reboot-needed or non-corrected hardware errors, no
D-state khugepaged/kcompactd) clean before, mid-run and after.

The sweep measured 5-8 % below the campaign arm S3b2 (583 / 812, 14.85 / 15.62 / 16.27, 13.46). The host was busier:
a Sunshine desktop stream was encoding on the same GPU (35 % of a core, 218 MiB more VRAM in use before start, so the
cache got 1,280 slots instead of 1,312), and another agent started a B70 job at 12:05, during the last 32k round. To
separate the image from the host, the same 8k C1 + 32k C1 sweep then ran twice back to back under the same
conditions: the published image (`A`) and the campaign S3b2 setup (`B`: `bb633b0b` with the S3b2 code snapshot and
extensions mounted, S3b2 env). Both arms got 1,280 slots and both ran while the B70 job was active.

| run (same host state, back to back) | prefill 8k | decode C1 | C1 at 32k |
|---|---|---|---|
| A: published `82eef823`, README command | 529.0 tok/s | 13.11 tok/s | 12.44 tok/s |
| B: campaign S3b2 setup | 529.8 tok/s | 12.16 tok/s | 11.62 tok/s |

The image is at or above the campaign build on the same host state, so the gap to S3b2 comes from the host
conditions, not the image. The S3b2 table above stays the measured reference. A re-measure with the desktop
stream and the other slots idle is pending. Raw files, including both scripts:
`results/P003-nvme-image-smoke/` (`ab/` for the A/B).

Run P002b, 2026-10-01, digest `bb633b0b` (streaming fix), README command on a bridge network. The host had one RTX 3090
left, device 0, which also drives the display (~1 GB less free VRAM than P001's headless GPU 1); every number is within
2 % of P001. Streaming delivery (client-side arrival time of every SSE event, one full greedy answer each, 10-s bins):

| endpoint | prompt | answer | delivered | 10-s bins (tok/s) | last 1 s |
|---|---|---|---|---|---|
| `/generate` | 507 | 2,518 tok | 28.98 tok/s | 29.0 29.5 28.7 29.1 29.4 28.6 28.7 28.9 28.9 | 1.2 % |
| chat | 515 | 3,007 tok | 28.65 tok/s | 30.0 29.9 28.3 28.4 28.5 28.6 26.8 28.1 28.1 29.9 28.4 | 0.9 % |
| `/generate` | 32,314 | 2,605 tok | 28.71 tok/s | 28.6 29.6 29.2 28.7 29.0 28.3 28.4 28.6 28.0 28.4 | 1.1 % |
| chat | 32,224 | 2,525 tok | 28.76 tok/s | 30.2 29.4 30.4 26.9 26.4 28.0 29.6 29.7 28.3 | 1.4 % |

Delivery equals the generation rate from the first bin, with no end-of-answer burst (digest `1159044a`: ~14.4 tok/s
delivered, ~50 % of the text in the final flush). The local-ai-registry lab gates on the registry launch form all pass,
including speed: load, chat, reasoning, tools, context (93,437-token prompt), speed 28.8 tok/s over the first 30 s right
after the context gate; 330 s. Raw files and the bin script: `results/P002b-stream-fix-smoke/`.

Run P001, 2026-10-01, RTX 3090 (GPU 1 of the measured host), anonymous `docker pull` of the digest, then the README
command on a bridge network; every number within 5 % of the campaign's G067 (710 / 951, 28.15 / 31.57 / 33.98,
26.89). Chat, no-thinking chat, streaming and an OpenAI tool call answered correctly. MemAvailable fell by 221.4 GiB
(237.7 GB) at its lowest; VRAM at ready 22.7 GiB. A second start **without** `--ulimit memlock=-1` (the registry
launch form) also loaded and served, so the flag is recommended but not required with this driver. The
local-ai-registry lab gates on that start: load, chat, reasoning, tools and context (93,437-token prompt, needle
found) pass; the speed gate measured 14.4 tok/s over its first 30 s window: that was the half-speed streaming defect of
this digest (see [Known issues](reference.md#known-issues)), not cache re-warm. Raw files:
`results/P001-image-smoke/`.
