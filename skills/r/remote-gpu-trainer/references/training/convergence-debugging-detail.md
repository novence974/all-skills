# Convergence debugging — detail: probes, nuances, citations

Overflow for `convergence-debugging.md` (O1–O26). Open this when the main
file's fix is not enough: exact probe code, the corrected nuances behind
O6/O10–O13/O17/O24, and the source for each entry. Entry numbers match the
main file; facts stated there are not repeated here.

## Probe code

**O2 — optimizer sees every trainable param, and a step moves weights**

```python
opt_ids = {id(p) for g in optimizer.param_groups for p in g['params']}
assert all(id(p) in opt_ids for p in model.parameters() if p.requires_grad)
print(sum(p.requires_grad for p in model.parameters()))  # log at startup
w0 = next(model.parameters()).clone()
# ... one zero_grad/forward/backward/step ...
assert not torch.equal(w0, next(model.parameters()))
```

**O3 — loss still attached, grads landed**

```python
assert loss.requires_grad and loss.grad_fn is not None  # before backward
loss.backward()
assert any(p.grad is not None for p in model.parameters())
```

**O14 — CE targets in range; remap ids**

```python
assert targets.min() >= 0 and targets.max() < C
remap = {orig: i for i, orig in enumerate(sorted(set(labels)))}  # ids -> 0..C-1
```

Subtract 1 instead if labels are simply 1-indexed.

**O15 — masked token loss**

```python
loss = (per_tok * mask).sum() / mask.sum().clamp(min=1)  # valid tokens, not mask.numel()
```

`ignore_index` nuance: pytorch#63004.

**O18 — freeze BatchNorm stats (re-apply every epoch)**

```python
model.train()
for m in backbone.modules():
    if isinstance(m, (nn.BatchNorm1d, nn.BatchNorm2d, nn.BatchNorm3d)):
        m.eval()
```

**O20 — drop the incompatible head before a non-strict load**

```python
sd = {k: v for k, v in ckpt.items() if not k.startswith('fc.')}
missing, unexpected = model.load_state_dict(sd, strict=False)
# inspect: only the head should be missing
```

**O21 — see real module names before choosing `target_modules`**

```python
[n for n, _ in model.named_modules()]
model.print_trainable_parameters()
```

**O22 — update:weight ratio, per tensor**

```python
w0 = {n: p.detach().clone() for n, p in model.named_parameters()}  # before step()
# after step(), per name:
ratio = (p.detach() - w0[n]).norm() / (w0[n].norm() + 1e-12)
```

**O25 — dead/saturated fraction per activation (forward hook)**

```python
(out == 0).float().mean()          # ReLU
(out.abs() > 0.99).float().mean()   # tanh/sigmoid saturation
```

**O26 — histograms**

`SummaryWriter.add_histogram(tag, values, global_step)` — histograms are not
free, hence every few hundred steps, not every step.

## Nuances the short form compresses

- **O6**: excluding 1-D params from decay is a common recipe choice, not a
  universal theorem — validate it for the model. AdamW's decay is decoupled
  from the adaptive preconditioner, but the per-step decay still depends on lr.
- **O10**: most visible with fp16 optimizer states or foreach/8-bit paths
  computing `sqrt(v)+eps` in reduced precision. `eps=1e-7` was proposed in
  pytorch#26218 for fp16.
  Related: `betas=(0.9, 0.999)` averages `v` over ~1000 steps — too slow for
  short fine-tunes; `0.95` is the common LLM-scale second-moment choice.
- **O11**: fused is still the experimental path; its version-specific bugs
  (pytorch#140514,
  Lightning#21435)
  come from the `found_inf` plumbing / FSDP interaction — upgrading past the
  fixed issue is the alternative to `fused=False`. Speed order when correct:
  fused fastest, `foreach` next, for-loop slowest but lowest peak.
- **O12**: `log_softmax` before `CrossEntropyLoss` is mathematically
  redundant (log_softmax is idempotent), not the probability double-softmax
  bug. Prefer raw logits, or log-probs with `NLLLoss` (O16).
- **O13**: PyTorch `BCELoss` clamps log outputs, so it does not necessarily
  return `log(0) = -inf`; the fused `BCEWithLogitsLoss` formulation is still
  more robust, especially under AMP. `pos_weight > 1` raises recall, `< 1`
  raises precision.
- **O17**: a stale pre-freeze `.grad` can remain a zero or nonzero tensor;
  newly frozen params with `.grad is None` are skipped.
- **O24**: GradScaler parameter names — `init_scale=65536`,
  `backoff_factor=0.5`, `growth_factor=2.0`, `growth_interval=2000`.

## Sources by entry

- O1: [Karpathy, "A Recipe for Training Neural Networks"](https://karpathy.github.io/2019/04/25/recipe/)
- O2–O4: [autograd notes](https://docs.pytorch.org/docs/stable/notes/autograd.html),
  stale-optimizer-after-.to bug,
  [torch.optim](https://docs.pytorch.org/docs/stable/optim.html),
  [optimization tutorial](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html)
- O5, O20: [nn.Module train/eval, load_state_dict](https://docs.pytorch.org/docs/stable/generated/torch.nn.Module.html)
- O6: [AdamW doc](https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW.html),
  [Loshchilov & Hutter 2017](https://arxiv.org/abs/1711.05101),
  nanoGPT configure_optimizers
- O7: [Smith 2015](https://arxiv.org/abs/1506.01186),
  [Smith 2018](https://arxiv.org/abs/1803.09820),
  pytorch-lr-finder
- O8: [torch.optim scheduler order](https://docs.pytorch.org/docs/stable/optim.html),
  [OneCycleLR](https://docs.pytorch.org/docs/stable/generated/torch.optim.lr_scheduler.OneCycleLR.html)
- O9: [HF "Fixing Gradient Accumulation"](https://huggingface.co/blog/gradient_accumulation)
  (HF found and fixed the token mean-of-means bug in `transformers` in 2024),
  [DDP no_sync](https://docs.pytorch.org/docs/stable/notes/ddp.html)
- O12, O14, O15: [CrossEntropyLoss doc](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
- O13: [BCEWithLogitsLoss doc](https://docs.pytorch.org/docs/stable/generated/torch.nn.BCEWithLogitsLoss.html),
  [numerical-stability thread](https://discuss.pytorch.org/t/numerical-stability-of-bcewithlogitsloss/8246)
- O16: [NLLLoss doc](https://docs.pytorch.org/docs/stable/generated/torch.nn.NLLLoss.html)
- O17: [forum: WD/momentum on zero grad](https://discuss.pytorch.org/t/parameters-with-requires-grad-false-are-updated-during-training/90096),
  pytorch#679
- O18: [BatchNorm2d doc](https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm2d.html)
- O19: [Howard & Ruder 2018, ULMFiT](https://arxiv.org/abs/1801.06146)
- O20: [forum: strict=False ≠ shape](https://discuss.pytorch.org/t/when-load-state-dict-strict-false-do-not-work/82301)
- O21: [PEFT troubleshooting](https://huggingface.co/docs/peft/developer_guides/troubleshooting)
- O22: [CS231n "Neural Networks 3"](https://cs231n.github.io/neural-networks-3/)
- O23: lr_scheduler source — get_last_lr
- O24: [torch.amp GradScaler](https://docs.pytorch.org/docs/stable/amp.html)
- O25: [CS231n "Neural Networks 1" — dying ReLU](https://cs231n.github.io/neural-networks-1/)
- O26: [SummaryWriter.add_histogram](https://docs.pytorch.org/docs/stable/tensorboard.html),
  [Karpathy recipe — visualize weights/activations](https://karpathy.github.io/2019/04/25/recipe/)
