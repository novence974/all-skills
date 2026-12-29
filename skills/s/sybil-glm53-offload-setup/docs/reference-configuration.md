# glm-flash-lite: full configuration, layout and credits

Every environment variable, registry/kit links, mechanism summary, repository layout, image-update route and credits for the recipe in [reference.md](reference.md) (which lists only the key variables). Open when tuning beyond those, finding a code file, or updating the image pin. NVMe-mode settings in context are also in [how-it-works.md](how-it-works.md).

## Configuration

| env | default (`fast` / `exact`) | meaning |
|---|---|---|
| `GLM53_MODE` | `fast` | `fast` = G067 defaults, `exact` = G066a defaults; also `nvme`, `nvme-exact` |
| `GLM53_MODEL_DIR` | `/models` | checkpoint directory; downloaded there if `config.json` is missing |
| `GLM53_MODEL_REPO` / `GLM53_MODEL_REVISION` | `turboderp/GLM-5.3-Flash-exl3` / `332ab457...` (branch 3.05bpw) | download source |
| `GLM53_CPU_TIER` | `1` / `0` | AVX2 CPU tier for cold decode misses |
| `GLM53_CT_CPUS` | `auto` | CPUs for the CPU tier pool; `auto` = one logical CPU per physical core, minus the first 2 cores (left to the Python thread that drives the GPU and the OS); explicit list like `2-23` |
| `GLM53_CT_THREADS` | number of `GLM53_CT_CPUS` | CPU tier threads (one per listed CPU) |
| `GLM53_CT_SWZ` | `1` | `1` = the CPU tier reads its own block-contiguous copy of the experts (+114.2 GB RAM, the measured setup); `0` = it reads the pinned home copy in the native layout (single copy, ~120 GiB total, but ~40 % slower per CPU expert in the kernel benchmark; not measured end to end) |
| `GLM53_CT_A`, `GLM53_CT_B`, `GLM53_CT_TZC` | `0.11`, `0.104`, `0.40` (ms) | cost model: CPU job = A + B x experts; one zero-copy miss = TZC on the GPU |
| `GLM53_EC_RESERVE_GB` | `1.5` / `1.0` | VRAM left free after the expert cache takes the rest |
| `GLM53_EC_STAGE_GB` | `2.6` | prefill staging buffer size (2 buffers, overlap copy with compute) |
| `GLM53_K_HCFUSE`, `GLM53_K_FTSPLIT`, `GLM53_K_OVL` | `1` / `0` | fused hyper-connection decode sites; fast CPU-tier split kernel; shared expert on a side stream |
| `GLM53_EC_ELASTIC_GB` | `10` | cache memory handed back for prefill activations and staging, re-taken for decode |
| `GLM53_TRITON_PIN` | `data/triton_pin_exact.json` | fixed KDA autotune picks (empty = autotune) |
| `GLM53_NV_STORE` | `/nvx/glm53_flash_exl3_3.05bpw_experts.bin` | NVMe modes: the packed store (`.json` manifest next to it) |
| `GLM53_NV_RAM_GB` | `auto` | NVMe modes: RAM tier size; `auto` = container `memory.max` - current - `GLM53_NV_MARGIN_GB` (3) - prefill ring - `-rcs` reserve - 0.3 GiB |
| `GLM53_NV_CPU` | `1` (`nvme`) / `0` (`nvme-exact`) | AVX2 CPU lane on RAM-resident cold decode picks (`GLM53_NV_CLAMP=1`: SwiGLU clamp) |
| `GLM53_NV_CPU_CPUS`, `GLM53_MAIN_CPUS`, `GLM53_NV_CTL_CPU`, `GLM53_NV_READER_CPUS`, `GLM53_NV_THREADS` | `2-23`, `24`, `25`, `26-39`, `16` | NVMe modes: CPU lane threads, GPU-feeding main thread, controller thread, NVMe reader threads |
| `GLM53_NV_PREFETCH`, `GLM53_NV_VRING`, `GLM53_NV_PF_RING` | `1`, `24`, `192` (`nvme`) | layer-ahead NVMe prefetch of predicted picks; VRAM victim ring; prefill NVMe FIFO ring (slots) |
| `GLM53_LA`, `GLM53_LA_BTTRIM` | unset (experimental, N136) | `GLM53_LA=1`: C1 decode lookahead. The next decode forward is enqueued on the device token before the host reads it, and the embedding is looked up on the GPU from a host-mapped table. Runtime switch: `GET /la?on=0\|1`. Bit-exact; greedy equality checked in `nvme-exact`. `GLM53_LA_BTTRIM=1` (needs LA): block-table width = needed pages while the padded width is 16, so the empty flash-decoding splits are skipped |
| `GLM53_NV_PUBFAST`, `GLM53_NV_PFSIDE` | unset (experimental, N136) | NVMe modes: `nv_pub` with warp-ballot compaction (same request bytes); layer-ahead prefetch guess on a side stream, concurrent with the router (hint only; single-row decode only, since exllamav3's multi-row routing projection shares static workspaces) |
| `GLM53_MAX_RQ_TOKENS` | `4096` (`nvme`) / unset | exllamav3 `max_rq_tokens`: page-allocation round per job (not an output cap); lets concurrent jobs decode together |
| `GLM53_EC_MAX_SLOTS` | unset | cap on GPU expert-cache slots; the NVMe Run command sets 1376 (GPU shared with a desktop) |
| `PORT`, `SERVED_NAME`, `GLM53_ARGS` | `30000`, `glm-5.3-flash`, empty | server port, model id, extra args |

CPU-tier sizing and other-GPU guidance: see [reference.md](reference.md#sizing-and-other-gpus).

## Registry and kit

- local-ai-registry recipe: `rtx-3090-24gb/glm-5.3-flash.exllamav3.128k`
  (launch `registry/launches/exllamav3-glm-5.3-flash-exl3-3.05bpw-offload-128k-rtx-3090-24gb.json`; candidate until
  the CPU-tier decode fix lands)
- local-ai-recipe-kit target: `targets/glm-5.3-flash-offload.md`
  (submit your own measurements of this setup there; PR local-ai-recipe-kit#3)

## How it works

- **Zero-copy home** (`glm53/exl3_tiers.py`): at load, every routed expert's trellis goes into one exact-size
  pinned host arena per layer (`cudaHostRegister`), and exllamav3's per-expert pointer tables point at its UVA alias.
  Its MoE kernels can read any expert over PCIe with no copy and no host sync.
- **Elastic CLOCK expert cache** (`glm53/expert_cache.py`): one VRAM slot arena (all free VRAM minus a reserve,
  1,376 slots = 13.0 GB in `fast` mode) shared by all MoE layers. Per layer and decode step a one-block kernel
  dedups the router picks, marks hits, picks CLOCK victims for misses and repoints the tables; a gather kernel
  copies the admitted experts. exllamav3's kernels run unchanged against the live tables, so results are bit-exact.
  Warm-started from routing statistics (`data/stats_own_dec.json`).
- **Prefill staging**: for chunks of >= 8,192 picks per layer, each layer's non-cached experts are copied to a VRAM
  staging buffer on a copy stream one layer ahead, overlapping the previous layer's compute. Elastic mode hands
  10 GB of cache slots back to torch for prefill activations and staging, and re-takes them for decode.
- **CPU tier** (`glm53/cpu_tier.py`, `kernels/cpu_avx2/`): in decode (<= 4 tokens), after routing, a GPU kernel
  splits the misses by a cost model: the warmest go zero-copy and are admitted to the cache, the coldest (~4 per
  layer at C1, more when batched) are published through pinned mapped memory to a C++ worker that computes them with an AVX2 MUL1/K=3 trellis
  kernel (fp32/int16 activations, no int8 quantisation) from a block-contiguous host copy; the GPU removes those
  picks from its own MoE and adds the CPU's fp32 partial back after its experts (device-side flag wait, no host sync).
- **Batched decode**: `-ambs 4` gives the recurrent (KDA) cache 4 slots so up to 4 streams decode in one step and
  share the per-layer expert union.
- **Decode kernels** (`fast` mode): the 4 launches of each mHC hyper-connection site fused into 2 (`k_hcfuse.py`,
  bit-exact), a faster CPU-tier split kernel (`kernels/k110/`, bit-identical), and the shared expert moved out of the
  fused MoE kernel onto a side stream so it overlaps the PCIe miss gather and the CPU wait (`k_overlap.py`).

## Layout

```
glm53/serve.py          OpenAI-compatible server over exllamav3 AsyncGenerator
glm53/exl3_tiers.py     pinned zero-copy home copy of all routed experts
glm53/expert_cache.py   elastic CLOCK GPU expert cache + prefill staging (CUDA source inline)
glm53/cpu_tier.py       CPU tier wiring, cost-model policy, self-test, auto CPU sizing
glm53/triton_pin.py     Triton autotune pinning for the KDA kernels (+ make_triton_pin.py)
glm53/k_hcfuse.py       fused hyper-connection decode sites (CUDA source inline)
glm53/k_ftsplit.py      fast CPU-tier split kernel loader (kernels/k110/ft_split_fast.cu)
glm53/k_overlap.py      shared expert on a side stream in decode
glm53/nv_tier.py        NVMe modes: loader that skips the expert bytes, store manifest, O_DIRECT reader (N116 S1 engine)
glm53/nv2.py            NVMe modes: RAM tier, device-side-stall engine, prefetch, CPU lane, verify (N119)
kernels/nv2/            nv2_host.cpp (controller, readers, CPU lane), nv2_dev.cu (publish / step / copy kernels), ft_core.h
kernels/cpu_avx2/       ft_core.h (AVX2 kernels, pool), ft_tier_ext.cpp (host worker), ft_tier_cu.cu (GPU split/combine)
data/                   routing stats, exllamav3 MoE tune cache, Triton autotune pins
docker/                 Dockerfile (local build), entrypoint.sh
scripts/install.sh      pre-build the extensions
scripts/pack_glm53_store.py  build / verify / byte-compare the NVMe expert store (IMAGE pack-store / verify-store)
bench/                  sweep.py (speed protocol), score_ref_panel.py (quality), decode_kl.py (paired CPU-tier decode check),
                        decode_kl_nv.py (the same for the NVMe CPU lane), stream_rate.py (streaming delivery)
reference/              exllamav3 reference panel for GLM-5.3-Flash 3.05bpw
results/                raw JSONs of the measured runs (G067, C056, G066a, C052e, N119-*) and of the image smokes (P001, P002b, P003)
```

Updating the image: a fix here is a new commit; the image build in
0xSero/local-ai-images (directory `glm53-flash-offload/`, the image name) pins this repo by
commit, so bumping that pin produces a new attested digest. To try a checkout without rebuilding, mount it over
`/opt/glm53` (the extensions rebuild on first start; nvcc and ninja are in the image).

## Credits

- exllamav3 and the EXL3 format by turboderp (MIT): all model code,
  kernels and the quantised checkpoint [turboderp/GLM-5.3-Flash-exl3](https://huggingface.co/turboderp/GLM-5.3-Flash-exl3);
  the CPU kernel reproduces exllamav3's MUL1 codebook decode.
- FreeToken (FlashML): the idea of serving cold MoE experts from host memory with a GPU-side hot cache and a CPU
  compute tier.
- SGLang (`lmsysorg/sglang` v0.5.20) as the CUDA/torch/Triton base image;
  the server endpoints follow SGLang's `/generate` shape.
- GLM-5.3-Flash by Z.ai.

License: MIT (this repository). The model weights carry their own license.
