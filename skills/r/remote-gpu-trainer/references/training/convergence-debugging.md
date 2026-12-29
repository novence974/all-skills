# Convergence & optimization debugging — it runs, doesn't crash, but won't learn (or learns badly)

This file owns the quiet failure: the job runs cleanly but the **loss is flat,
falls too slowly, or the model underfits**, and the bug is in the optimization
wiring, not the hardware. Crashes → `oom-memory.md`; NaNs / loss spikes /
LR-too-**HIGH** → `precision-stability.md` (P8–P18); hangs →
`distributed-launch.md`; slow → `throughput-profiling.md`. This is the
LR-too-**LOW** / won't-move / mis-wired side.

**Always start with O1 (overfit one batch)** — it separates "the loop is
broken" from "the model/data is weak" in five minutes. Whether a converged
result is *real* (collapse, leakage, metric validity, train-vs-val, seeds) is
owned by **verifying-dl-experiments** (**REQUIRED** at every such fork); this
file owns the *mechanism* of why a correct-looking loop doesn't converge.

To jump: `grep -in '<keyword>' references/training/convergence-debugging.md`
(e.g. `overfit`, `requires_grad`, `no_grad`, `optimizer`, `weight decay`,
`adamw`, `lr finder`, `scheduler`, `accum`, `cross entropy`, `bcewithlogits`,
`nllloss`, `freeze`, `batchnorm`, `discriminative`, `lora`, `update ratio`,
`dead relu`). Probe code, nuances and sources: `convergence-debugging-detail.md`.

## It isn't learning at all — the first-hour triage

### O1 — Overfit one batch before tuning anything
Loop forward/backward/step on **one fixed mini-batch** (2 examples is enough)
for hundreds of iters, with augmentation, shuffling, dropout and weight decay
off. A correct loop drives train loss → ~0; also verify the loss at init
(softmax CE should start near `-log(1/n_classes)`). If it will not reach ~0,
the loop is broken — debug O2–O5 (or a label/shape bug) before touching
hyperparameters.

### O2 — Weights byte-identical after `step()` → params aren't in the optimizer
Loss flat from step 0, a snapshotted param unchanged after `optimizer.step()`,
grad-norm possibly nonzero, no error. The optimizer updates a different set of
tensors than the model forwards through: `requires_grad=False` (`.grad` stays
`None`, skipped); a submodule/head never passed in; the optimizer built from
`model.parameters()` **before** `model.to(device)` (stale CPU tensors);
freeze/unfreeze left the wrong set in. Build the optimizer after
`.to(device)`, assert its param ids cover every trainable param, and log the
trainable count at startup (probe in detail file).

### O3 — `backward()` no-op / "does not require grad" → loss detached from the graph
Every `p.grad is None`, or `loss.backward()` raises *"element 0 of tensors
does not require grad and does not have a grad_fn"*. The loss was severed from
autograd: train forward+loss inside leftover `torch.no_grad()` /
`@torch.inference_mode()`; `.item()` / `.detach()` / `.cpu().numpy()` /
`float(loss)` on the loss path (e.g. back-propping an accumulated
`total_loss += loss.item()`); a tensor rebuilt from numpy mid-network; the
metric, not the differentiable loss, passed to `backward()`. Before backward,
`assert loss.requires_grad and loss.grad_fn is not None`; log `loss.item()`
but back-prop the raw tensor; reserve `no_grad` for eval; after backward,
assert at least one `p.grad is not None`.

### O4 — Wrong `zero_grad` / `backward` / `step` order, or a missing `step()`
Gradients accumulate into `.grad` by default; `backward` deposits, `step`
reads. Failures: `step()` omitted (weights never update); `zero_grad()` after
`backward()` (wipes fresh grads); `step()` before `backward()` (stale/zero
grads); `zero_grad` never called (grads sum across iters, effective LR
explodes). Canonical order: `optimizer.zero_grad(set_to_none=True)` → forward
→ `loss=loss_fn(out,y)` → `loss.backward()` → `optimizer.step()` (AMP:
`scaler.scale(loss).backward()` → `scaler.step(optimizer)` →
`scaler.update()`). Accumulation is the one exception (O9).

### O5 — Forgot `model.train()` / left `model.eval()` on
Trained under `eval()`: BatchNorm uses frozen running stats and never updates
them, Dropout is off → underfits. Evaluated under `train()`: BN uses noisy
per-batch stats, Dropout fires → val loss flickers and looks worse than train.
`train()`/`eval()` (`eval()` == `train(False)`) only affect modules like
Dropout/BatchNorm; a fresh module defaults to `train()`, but a prior `.eval()`
persists on a reused object. Bracket
phases: `model.train()` atop each train epoch, `model.eval()` +
`torch.no_grad()` for val/test, `model.train()` before resuming;
`assert model.training` before the train loop. (Frozen-backbone BN → O18;
tiny-batch BN → by-domain V7.)

## Optimizer / learning-rate / weight-decay / schedule

### O6 — Weight decay "does nothing" → coupled `Adam(weight_decay=)`; use AdamW, don't decay 1-D
`Adam`'s `weight_decay` is classic L2 added into the gradient, so it passes
through Adam's `1/(sqrt(v)+eps)` preconditioner — params with large historical
grads get *less* decay. **AdamW** decays decoupled, directly on the weight
(`θ ← θ − lr·wd·θ`); the two are not interchangeable at the same `wd`.
Decaying 1-D params (biases, LayerNorm/BN weight & bias) shrinks Norm gains
toward 0 and can destabilize. Use `torch.optim.AdamW` with two param groups:
decay `p.dim()>=2` (matmul/embedding), `weight_decay=0.0` on `p.dim()<2`
(nanoGPT rule; HF/timm exclude by name `bias`, `LayerNorm.weight`).

### O7 — Loss crawls, no NaN → LR too **LOW**; run an LR range test
Grads finite and healthy but under-applied (not vanishing), loss glacial or
plateaued high — often an LR copied from a different batch/optimizer recipe
or a tiny "safe" default; the usable band is narrow and architecture-dependent,
so a guessed LR is often 1–2 orders of magnitude too small. Run an **LR range
test** (Smith): multiply LR
geometrically each batch over ~100–1000 steps, plot loss vs LR, pick ~1 decade
below where loss starts to diverge (`pytorch-lr-finder`
`LRFinder(...).range_test(loader, end_lr=1, num_iter=100)`, fast.ai
`learn.lr_find()`, Lightning `Tuner(trainer).lr_find()`). Re-run whenever
batch size / optimizer / architecture changes, then confirm the LR survives
warmup without the too-high spike (P12).

### O8 — `lr_scheduler.step()` before `optimizer.step()`; per-step vs per-epoch cadence
Since PyTorch 1.1, stepping the scheduler first skips the first LR value
(PyTorch warns
*"Detected call of `lr_scheduler.step()` before `optimizer.step()`"*). A
scheduler advances one tick per `.step()`: schedules sized in **optimizer**
steps (`total_steps`/`num_training_steps` — OneCycleLR, HF
`get_cosine_schedule_with_warmup`, Lightning `interval='step'`) stepped
per-epoch barely move, and per-batch under accumulation decay to ~0 in an
epoch. Order `optimizer.step(); scheduler.step()`, at the granularity
`total_steps` was computed in — inside the `if (i+1)%accum==0` boundary, not
every micro-batch. HF `Trainer` steps it automatically; don't also step it.

### O9 — Gradient accumulation gives effective N×LR → divide by `accum_steps`, normalize per token
Each micro-batch loss is `reduction='mean'` and `backward` **adds** grads, so
N micro-batches accumulate N× the full-batch mean grad ≈ N× LR. Divide before
backward: `loss = loss_fn(out,y) / accum_steps`, with `step()`/`zero_grad()`
only on the boundary. For token losses with unequal valid-token counts,
mean-of-means still mis-weights: normalize by the **total** non-pad tokens
across the window (accumulate `reduction='sum'`, divide by total tokens).
Under DDP, wrap non-boundary micro-steps in `model.no_sync()` (perf only).
(DeepSpeed accum double-count → D18; world-size×batch → D11.)

### O10 — `AdamW(eps=1e-8)` underflows in fp16 → unbounded updates where `v` is tiny
The update is `θ -= lr·m̂/(sqrt(v̂)+eps)`; `eps=1e-8` rounds to **0** in fp16,
so params with `v̂≈0` get an unbounded step once optimizer math is half
precision. Bfloat16 has ~fp32 exponent range and represents `1e-8` — it does
not share this underflow. Raise eps for fp16 optimizer math (`1e-7`, or a
tested larger value), or keep optimizer states / master weights in fp32 (FSDP
`MixedPrecision`, DeepSpeed bf16). GradScaler protects activations/grads, not
this denominator. (`betas` nuance in detail file.)

### O11 — `fused=True` AdamW breaks under AMP/FSDP; `foreach` inflates peak memory
Fused AdamW does unscale + step + inf/NaN check in one kernel via `found_inf`
and has version-specific failures under GradScaler / bf16-mixed / FSDP. The
default CUDA `foreach` path allocates intermediates across **all** params at
once, so the optimizer step can OOM on a model that fit forward/backward. On
a fused error or suspicious step, fall back to `fused=False` and confirm a
parity loss curve before trusting fused. If the **step** OOMs, `foreach=False`
is the slower low-peak path (see `oom-memory.md`).

## Loss-function footguns

### O12 — `softmax` before `nn.CrossEntropyLoss` → double-softmax, diluted gradient
`CrossEntropyLoss` is `LogSoftmax + NLLLoss` and expects **raw logits**
`(N,C)`. Feeding softmaxed values applies softmax twice; `softmax(softmax(z))`
flattens toward uniform, so the gradient is small and ill-conditioned — it
still trains, just with a near-vanishing signal. Remove
`nn.Softmax`/`F.log_softmax`/`nn.LogSoftmax` from the head; softmax only at
inference, argmax for the class.

### O13 — `sigmoid` + `nn.BCELoss` → use `nn.BCEWithLogitsLoss` (+`pos_weight`)
Explicit sigmoid before `BCELoss` saturates toward 0/1 with spiky/NaN loss,
and plain BCE under imbalance collapses to always predicting the majority
class. Feed **raw logits** to `nn.BCEWithLogitsLoss` (fused sigmoid+BCE via
log-sum-exp, more robust especially under AMP); sigmoid only at inference.
For imbalance, `pos_weight = #neg/#pos` per class. Target must be float, same
shape as the logits. (Imbalance *strategy* → by-domain V6.)

### O14 — `CrossEntropyLoss` target form: long `(N,)` in `[0,C)` vs float `(N,C)` soft
Errors: `0D or 1D target tensor expected` (one-hot), `expected scalar type
Long but found Float`, `Target N is out of bounds` / CUDA device-side assert
(label `== C`, labels `1..C`, arbitrary ids — async, may surface at an
unrelated line). Class-index form: shape `(N,)`, dtype `long`, values in
`[0,C)`. Class-probability form: float `(N,C,...)` summing to 1; an integer
`(N,C)` target is invalid. Hard labels → `targets.long()`, remap ids to
contiguous `0..C-1`, assert range; don't one-hot the standard path. Debug the
CUDA assert with `CUDA_LAUNCH_BLOCKING=1` or on CPU. Pad → `ignore_index`
(O15), not an out-of-range sentinel.

### O15 — Padded-token loss: `reduction='mean'` averages over PAD
Default mean divides by total elements **including** padding, so reported
loss and the gradient on real tokens shrink by the pad ratio and change with
batch size / max length; unmasked pad targets also teach predicting padding.
Use `nn.CrossEntropyLoss(ignore_index=PAD_ID)` (averages over non-ignored
targets), or `reduction='none'` × 0/1 mask divided by `mask.sum()` (valid
tokens), not `mask.numel()`. Reshape logits→`(N*T,C)`, targets→`(N*T,)`.
(Input/attention masking → by-domain L1/L2; this owns the denominator.)

### O16 — `nn.NLLLoss` fed raw logits (no `log_softmax`) → silently wrong loss
`NLLLoss` computes no softmax; it expects **log-probabilities** and gathers
`-input[target]`. Raw logits negate an arbitrary-scale value; plain softmax
probabilities negate a value in `[0,1]` — either way not cross-entropy, but
shapes are valid so nothing errors. Put `F.log_softmax(logits, dim=1)` before
`NLLLoss`, or simpler, use `CrossEntropyLoss` on raw logits (O12). Never pair
NLLLoss with a plain (non-log) Softmax.

## Fine-tuning / transfer

### O17 — A "frozen" layer keeps changing → `requires_grad=False` but still in the optimizer
Whether an optimizer touches a param is decided by `param.grad is None`, not
`requires_grad`. A frozen param left in the optimizer can carry a stale zero
or nonzero `.grad`, and weight decay plus momentum/Adam buffers move it even
on a zero gradient. Exclude frozen params at construction
(`[p for p in model.parameters() if p.requires_grad]`, or per-module groups);
if you froze after building the optimizer, rebuild it or set
`param.grad=None` each step. Frozen = `requires_grad=False` **and** not in
any optimizer group (and for Norm layers, O18).

### O18 — Frozen backbone left in `.train()` → BatchNorm running stats drift
BatchNorm's `running_mean`/`running_var` buffers update in the forward pass
whenever the module is in training mode (default `momentum=0.1`), independent
of `requires_grad` and the optimizer. A "frozen" backbone in `.train()`
overwrites pretrained BN stats with your (often tiny, domain-shifted) batch
stats; val goes unstable and train/eval inference disagree. After
`model.train()`, set the backbone's BatchNorm modules to `.eval()` — re-apply
every epoch, since `model.train()` flips children back. Don't use
`track_running_stats=False` for this (batch stats even in eval). (General
mode bug → O5; tiny-batch BN → by-domain V7.)

### O19 — One global LR wrecks pretrained features → discriminative LR + gradual unfreezing
The backbone starts near a good optimum, the new head is random; its large
initial gradients under one high LR overwrite pretrained layers (catastrophic
forgetting, below a frozen-feature baseline), while an LR low enough to
preserve them can't move the head. Use per-group LRs decaying toward the input
(e.g. `AdamW([{'params':head,'lr':1e-3},{'params':backbone,'lr':1e-5}])`),
**gradual unfreezing** (head first with backbone frozen, then unfreeze
deeper→shallower), and LR warmup so the head settles first. (Too-high spike →
P12.)

### O20 — `load_state_dict(strict=False)` still errors on the replaced head
`strict=False` relaxes only presence (`missing_keys`/`unexpected_keys`), not
shape: a same-named head `fc.weight` with a different `num_classes` still
raises a size mismatch. Drop the incompatible head entries before loading
(`{k:v for k,v in ckpt.items() if not k.startswith('fc.')}`), load
non-strict, and inspect missing/unexpected to confirm only the head is
missing — or give the new head a different attribute name. (Matching-arch
save/resume → `checkpoint-resume.md` C1–C18.)

### O21 — LoRA/PEFT "barely trains" or reloads random
(a) LoRA wraps only modules matching `target_modules`, and names are
architecture-specific (`q_proj`/`v_proj` Llama, `query`/`value` BERT,
`convolution` resnet); a wrong name injects no adapter, PEFT warns "no modules
matched", `print_trainable_parameters()` shows ~0%, and nothing trains.
Enumerate `[n for n,_ in model.named_modules()]`, set `target_modules`
accordingly (or `'all-linear'`), and confirm `lora.Linear` layers exist.
(b) A new task head (`score`/`classifier`) or base BatchNorm running stats
are not saved unless in `modules_to_save` — reload then restores a random
head / original stats. Add them (e.g.
`modules_to_save=['classifier','normalization']`) or pass the right
`task_type` so PEFT auto-adds the standard head.

## Training-dynamics dashboard — instrument it so the failure is visible

### O22 — Update-to-weight L2 ratio ≈ 1e-3 (highest-signal LR dial)
What matters is the actual update relative to the param's magnitude,
`||lr·update|| / ||W||` per tensor **after** `step()` (folds in lr, momentum,
Adam preconditioning, weight decay). Heuristic ~`1e-3`: `≪1e-3` → raise that
group's LR; `1e-2..1e-1` → lower LR / lengthen warmup. Per-tensor ratios
expose individually mis-scaled layers (an embedding moving 100× faster than
the trunk) that a global grad-norm hides. Log every K steps, per param group
(snapshot code in detail file). (Complements P12/P18.)

### O23 — Log the **actual** per-step LR, not the config value
`cfg.lr` is constant and hides warmup, decay, restarts and a frozen scheduler.
The effective LR lives in `optimizer.param_groups[i]['lr']`, rewritten by
`scheduler.step()` per group. Log `scheduler.get_last_lr()` (a list — all
groups, if differential LRs) or `param_groups[0]['lr']` every step; don't log
`get_lr()`, which reads one step ahead. A logged LR that plateaus when it
should ramp/decay means the scheduler isn't stepped, or at the wrong cadence
(O8).

### O24 — GradScaler scale drifting toward 0 = silent persistent fp16 overflow
An fp16-AMP run can look healthy while the loss scale craters and most steps
are skipped. GradScaler halves the scale and skips `step()` on any inf/NaN
grad, doubles it after 2000 clean steps (init 65536); a few early backoffs
are normal calibration, healthy is a high plateau (`2^13..2^16`). A scale
monotonically decaying toward ~1 means the forward keeps exceeding fp16's
65504 → weights frozen while loss looks plausible. Log `scaler.get_scale()`
and a skipped-step counter (step count vs iteration count). Lever: switch
**fp16 → bf16** (no scaler, highest leverage), or keep logits/attention in
fp32 (`autocast(enabled=False)`), plus z-loss / qk-norm (P15/P16). Don't
lower `init_scale`. (Mechanism → P5/P10.)

### O25 — Rising dead-ReLU / zero-activation fraction → part of the net is permanently off
A ReLU driven negative for ~all inputs (too-high LR, large negative bias)
outputs 0 with zero local gradient — no signal reaches its incoming weights,
so the unit is stuck off and width doesn't help; sigmoid/tanh saturation is
the same shape. Instrument the zero/saturation fraction per activation with a
forward hook, logged every K steps: a stable modest fraction is healthy
(ReLU is sparse by design); climbing, or a layer near ~100% dead, is not.
Levers in order: lower LR; LeakyReLU/GELU/SiLU; fix init / negative biases.
(Constant *output* → verifying-dl-experiments; this is the internal mechanism.)

### O26 — No weight/grad/activation histograms → scalar norms hide the shape
A healthy spread and a bimodal / all-saturated / all-zero distribution can
share the same L2 norm; the signal is the change in shape over training.
Every few hundred steps, log `SummaryWriter.add_histogram` for each layer's
weights, gradients (after `backward`, before `zero_grad`) and key activations
(forward hook). Weights collapsing to a spike at 0 = a layer dying (O25);
gradients collapsing to ~0 = vanishing (residual/norm/init, P17); fat tails =
clip + lower LR (P13/P12); activations into a saturating tail = init/norm fix
(P17).

## Pointers — adjacent mechanics catalogued elsewhere

- **NaN / spike / LR-too-HIGH / grad explosion / z-loss / qk-norm / init &
  norm placement / determinism** → `precision-stability.md` (P8–P19).
- **OOM at the optimizer step / activation checkpointing / LoRA-QLoRA memory**
  → `oom-memory.md` (M5, M12–M13).
- **N-GPU effective batch × LR, DeepSpeed accum double-count,
  find_unused_parameters** → `distributed-launch.md` (D11, D18, D8).
- **Dataloader correctness (worker RNG, collate, labels, shuffle) mimicking
  "won't learn"** → `data-pipeline.md`.
- **Is the converged number real** → **verifying-dl-experiments** (REQUIRED).

## Detail Files

- `references/training/convergence-debugging-detail.md` — probe/assert code
  for O2/O3/O14/O15/O18/O20/O21/O22/O25/O26, the nuances behind
  O6/O10/O11/O12/O13/O17/O24, and per-entry sources. Open with `muse.read`
  when a main-file fix needs its exact code or citation.
