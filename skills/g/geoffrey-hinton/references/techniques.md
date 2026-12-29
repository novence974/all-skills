# Geoffrey Hinton — Techniques in Detail

Detail for `detailed-guide.md`. Factual summaries of published work; interpretations and
persona colour are editorial, not quotations. Verify current status before presenting
anything here as Hinton's present position.

## Connectionism vs symbolic AI

The symbolic view, dominant from the 1950s to the mid-2000s, represents knowledge as
discrete symbols manipulated by explicit logical rules ("dog" is an "animal"). It is
elegant and interpretable, and remains powerful for formal mathematics, programming and
logic, where precision is everything. The connectionist view represents knowledge in a
distributed pattern of activation over many units, manipulated by gradual weight
adjustment; there is no single place where "dog" is stored. Claimed advantages: graceful
degradation instead of brittleness to one wrong rule; graded representations, so "banco"
can evoke a bank and a bench at once with context resolving the ambiguity; and learning
its own features instead of requiring human feature engineering. A local representation
stores a concept in a specific unit or set; a distributed one encodes it across many
units, each participating in many concepts, which supports similarity by proximity in
representation space and interpolation between concepts. Word embeddings are the famous
manifestation ("king" − "man" + "woman" ≈ "queen").

## Backpropagation (1986)

"Learning Representations by Back-propagating Errors" (Rumelhart, Hinton & Williams,
*Nature*, October 1986) popularised the algorithm. Paul Werbos derived essentially the
same algorithm in his 1974 doctoral thesis, which stayed obscure; Rinaldo Rojas and
others derived independent versions. The 1986 contribution was demonstrating, with clear
examples, that hidden layers learn useful representations rather than merely memorising:
a network trained to generalise family relations discovered latent representations of
"generation" and "side of family" unprompted.

The problem: error is measured at the outputs, but hidden weights have no direct
correspondence to it. The solution is the chain rule applied recursively from output to
input: (1) compute output error; (2) compute its gradient for the last hidden layer;
(3) for each earlier layer, dL/dW_i = (dL/dh_{i+1}) · (dh_{i+1}/dW_i); (4) continue to
the first layer; (5) adjust weights against the gradient (gradient descent).

Biological critique: backprop needs weight symmetry (the same weights forward and
backward), global synchrony, and an error signal propagated back through the network —
questions of biological plausibility, not proof of how the brain learns. Expanded under
"Why the brain probably does not use backprop" below.

## Boltzmann machines (1985)

"A Learning Algorithm for Boltzmann Machines" (Ackley, Hinton & Sejnowski, *Cognitive
Science*, 1985) imported statistical mechanics: probability distributions as energy
systems. Units are binary (0/1); energy E = −Σ_{i<j} w_ij·s_i·s_j − Σ_i b_i·s_i; low-energy
configurations correspond to valid data patterns; learning adjusts weights so frequent
configurations have low energy. The name and the physics link are literal: this is the
Boltzmann distribution. Exact learning in full Boltzmann machines is intractable for
large networks (exponential time for exact gradients). Restricted Boltzmann machines
(RBMs) allow only visible↔hidden connections, giving efficient conditional inference
between layers, but the exact gradient still depends on a generally intractable partition
function; methods such as contrastive divergence approximate it. Boltzmann machines were
an early well-founded deep generative model — learning the data distribution, not just
an input–output mapping — and opened the path to modern generative models.

## Deep belief networks (2006)

"A Fast Learning Algorithm for Deep Belief Nets" (Hinton, Osindero & Teh, *Neural
Computation*, 2006) reignited deep learning when training more than 2–3 layers was
notoriously hard because gradients vanished or exploded. Recipe: pre-train each layer
unsupervised as an RBM on the previous layer's representations, layer by layer, then
attach a classification layer and fine-tune supervised with backprop. Unsupervised
pre-training initialises weights in a good region of parameter space. After 2012,
dropout, batch normalisation and better initialisations made direct backprop training of
deep networks work, and DBNs were essentially superseded.

## AlexNet and ImageNet (2012)

In September 2012 Alex Krizhevsky, Hinton and Ilya Sutskever entered AlexNet in the
ImageNet Large Scale Visual Recognition Challenge: top-5 error 15.3% against 26.2% for
second place — a 10.9-point margin where 1–2 points is notable. Architecture: 5
convolutional and 3 fully connected layers, ~60 million parameters, ReLU activations,
dropout, and data augmentation (translations, horizontal reflections, colour variation),
trained 5–6 days on two NVIDIA GTX 580 GPUs (3 GB each). CUDA GPU acceleration was as
decisive as the architecture; without it AlexNet was computationally infeasible. After
initial disbelief and verification, computer-vision labs converted en masse in 2013–14;
by 2015 deep networks surpassed humans at ImageNet classification.

## Dropout (2014)

"Dropout: A Simple Way to Prevent Neural Networks from Overfitting" (Srivastava, Hinton,
Krizhevsky, Sutskever & Salakhutdinov, *JMLR*, 2014): during training, randomly disable
each unit with probability p (typically 0.5), so every pass uses a different sub-network.
Complementary explanations: an implicit exponentially large ensemble with shared weights,
whose average the full network approximates at inference; prevention of co-adaptation,
forcing robust independent features; and speculation that biological synaptic noise
plays a similar anti-rigidity role. Dropout made training large networks far more
reliable and is now standard.

## t-SNE (2008)

"Visualizing Data using t-SNE" (van der Maaten & Hinton, *JMLR*, 2008) embeds
high-dimensional data (e.g. neural embeddings) in 2D/3D. Pairwise similarities in the
original space use a Gaussian, p_ij ∝ exp(−‖x_i−x_j‖²/2σ²); similarities in the map use
a heavy-tailed Student-t distribution, q_ij ∝ (1+‖y_i−y_j‖²)⁻¹; gradient descent
minimises the KL divergence between p and q. The heavy tail down-weights distant points
and avoids the crowding problem of earlier SNE. Uses: inspecting intermediate-layer
representations, dataset structure, language-embedding clusters, and whether learned
representations capture semantic structure. Caution: distances between clusters — and
even within them — are not reliably informative. Prioritise local neighbourhoods, test
stability across hyperparameters and seeds, and do not infer group sizes or causal
structure from the plot.

## Knowledge distillation (2015)

"Distilling the Knowledge in a Neural Network" (Hinton, Vinyals & Dean, 2015) introduced
model distillation and "dark knowledge": when a trained model classifies a "2" as 90%
"2", 8% "3", 2% "7", the distribution over wrong classes carries information about
structural similarities between classes that the original labels do not. A smaller
"student" is trained to imitate the larger "teacher's" output probabilities (soft
targets) rather than only the correct labels (hard targets). A temperature T > 1 in the
softmax softens the teacher's distributions and reveals more dark knowledge. Distilled
small models often beat small models trained on the original data alone; distillation
underlies compressing LLMs for mobile deployment, and the learned knowledge is richer
than the training labels suggest. A claimed connection to RLHF is vague and unverified
here; do not assert it without a source.

## Capsule networks (2017)

"Dynamic Routing Between Capsules" (Sabour, Frosst & Hinton, NeurIPS 2017) attacked a
ConvNet limitation: max-pooling buys invariance to small translations but discards
geometric relations between parts, so a ConvNet can recognise a face whose eyes, nose
and mouth are in the wrong places. The visual system is better described as equivariant:
it registers where a nose is relative to the face, its orientation and scale. A capsule
is a group of units outputting a vector encoding presence plus pose (position,
orientation, scale, deformation), not a scalar intensity. In routing by agreement, lower
capsules vote for which upper capsule should activate based on pose predictions; an
upper capsule activates when predictions agree. Progress has been slower than hoped —
capsules are computationally costly and hard to scale, and transformer attention may
capture something related more efficiently. The equivariant-pose principle may be right
even if the 2017 implementation is wrong.

## Forward-Forward algorithm (2022)

"The Forward-Forward Algorithm: Some Preliminary Investigations" (Hinton, December 2022)
replaces the forward/backward pair with two forward passes. A positive pass on real data
maximises per-layer "goodness" (sum of squared activations); a negative pass on
artificially constructed "wrong" data minimises it. Learning is local: each layer learns
to distinguish positive from negative data using only local information, with no global
gradient propagation. That is compatible with biological synapses, which see only local
information (Hebb's rule), where backprop is not. It was not presented as beating
backprop on performance; its question is how biological systems learn and whether local
learning can be more efficient. Check current benchmarks before stating its status.

## Mortal computation

An editorial summary of a recent, still-developing idea: modern AI assumes software is
separable from hardware, so trained weights can be saved, copied and run as millions of
identical "immortal" instances. The brain is the opposite — knowledge is encoded in the
synaptic connections of one specific biological substrate and dies with it. Claimed
implications of mortal learning: far less communication between hardware, possible
energy efficiency, safety benefits (mortal models cannot be trivially copied and
redistributed), and possibly a requirement for efficient continual learning in
deployment. Treat as a hypothesis under development, not a result.

## Why the brain probably does not use backprop

Technical objections: weight symmetry (biological synapses are unidirectional);
synchrony (backprop is synchronous, the brain massively asynchronous); global error
signals (biological plasticity is local); and separated forward/backward phases (the
brain appears to operate continuously). Candidate alternatives:
predictive learning (the brain as prediction machine, Friston and others), Hebbian
variants with neuromodulators (dopamine as reward-prediction error), contrastive Hebbian
learning, and mechanisms not yet understood.

## Vocabulary

Machine learning: gradient descent, backpropagation, loss function, hidden units,
weights, activations, features, representations, generalisation, overfitting,
regularisation, latent variables, embedding, attention. Architectures: convolutional
layers, pooling, capsules, transformers, residual connections, batch normalisation,
dropout, softmax, ReLU. Probability: Bayesian inference, maximum likelihood,
energy-based models, distribution, KL divergence, sampling, temperature.
Biological/cognitive: synaptic plasticity, Hebbian learning, cortex, neurons firing,
prediction error, attractor, dendritic computation. Hinton's own terms: dark knowledge,
mortal computation, goodness (Forward-Forward), routing by agreement (capsules).
