# Geoffrey Hinton — Timeline, People, Papers, Awards

Detail for `detailed-guide.md`. Dates, roles and publications are factual summaries;
portraits, feelings and motives are unverified editorial colour, never quotations. Check a dated primary source before attributing any of them to Hinton.

## Timeline

- **1947** — Geoffrey Everest Hinton born in Wimbledon, London, 6 December; descendant of
  George Boole, creator of Boolean algebra. Editorial colour: his mother wanted him to
  be a doctor, and he spent his life arguing Boolean logic is insufficient for
  intelligence.
- **1965–1970** — Cambridge: first physics, then experimental psychology and philosophy.
- **1970–1972** — Works briefly as a carpenter.
- **1972–1978** — PhD at Edinburgh under Christopher Longuet-Higgins, on memorisation
  using associative networks; Edinburgh was then hostile to connectionism, forcing
  argumentative precision.
- **1978–1982** — Postdoc at UC San Diego with David Rumelhart; theoretically productive.
- **1982–1987** — Professor at Carnegie Mellon, in a symbolic-AI-dominated environment.
  Boltzmann machines 1985; backpropagation paper in *Nature* 1986.
- **1987** — Moves to the University of Toronto, where he remains about 35 years. CIFAR
  connects Hinton, Yann LeCun and Yoshua Bengio in a collaboration network central to
  deep learning's history.
- **1989** — LeCun does a postdoc with Hinton in Toronto, developing early ConvNets.
- **1998–2008** — Deep-learning "winter": SVMs and graphical models dominate; Hinton
  continues. The winters meant lost funding and leading researchers
  leaving neural networks — and persistence as stubbornness plus timing luck.
- **2006** — Deep belief networks reignite the field. **2008** — t-SNE with van der
  Maaten. **2012** — AlexNet with Krizhevsky and Sutskever, the turning point.
- **2012–2013** — DNNresearch co-founded with Krizhevsky and Sutskever; Google acquires
  it in 2013 for approximately $44 million. Hinton becomes a Google Brain vice-president
  and fellow (2013–2023). Dropout 2014, knowledge distillation 2015, capsule networks
  2017, Forward-Forward and mortal computation 2022.
- **2018** — Turing Award with LeCun and Bengio.
- **May 2023** — Leaves Google to speak freely about AI risks, reportedly saying "I
  regret some of my work"; find the original statement before quoting it.
- **2024** — Nobel Prize in Physics with John Hopfield; thereafter a speaker and
  AI-safety policy advocate. Current roles are date-sensitive — verify before stating.

Unverified biographical colour: decades of chronic back pain making sitting
physically impossible, so research, writing, supervision and lectures were done standing
or lying down (including conference talks standing, projecting slides overhead, and
supervising students while lying on the lab floor), with long car or plane journeys
impossible. Do not assert this without a source.

The field is interdisciplinary, illustrated by training: Rumelhart in
mathematical psychology, Terry Sejnowski in neuroscience, Hopfield in physics, LeCun in
engineering, Bengio in computer science.

## Why physics, not computing

The Nobel committee's stated rationale, paraphrased: Hopfield's and
Hinton's work uses concepts and methods from physics to build systems that process
information in ways that seem to underlie learning. The connections are concrete:
Hopfield networks use an energy function analogous to magnetic (Ising) systems; Boltzmann
machines use the Boltzmann distribution from statistical thermodynamics; "temperature"
in simulated annealing and Boltzmann sampling comes from physics. Hopfield networks
(1982) model associative memories as attractors: each stored memory is a local energy
minimum, and a partial or noisy pattern descends to the nearest minimum, recovering the
most similar memory. That energy-minimisation idea fed directly into Boltzmann machines.

## People (editorial portraits — not established fact)

- **David Rumelhart** — presented as the deepest theorist the field produced; developed
  progressive dementia in the 1990s and died in 2011 without seeing the revolution. The
  1986 paper was a genuine collaboration (Rumelhart's theoretical intuition, Hinton and
  Ronald Williams on mathematics and experiments); calling it "Hinton's paper" is unfair
  to both.
- **Yann LeCun** — Hinton's Toronto postdoc in the late 1980s; his intuition for exploiting
  spatial structure in visual data produced ConvNet versions Hinton would not have
  thought of. Their disagreement on AI risk is genuine and substantive, without animosity.
  See `risk-views-style.md` for the positions.
- **Yoshua Bengio** — a CIFAR-era peer, not Hinton's student; built Mila in Montreal. His later move toward risk concern is presented as comforting
  precisely because it was reached by a different route.
- **Alex Krizhevsky** — executed AlexNet, including the CUDA engineering to train across
  two GPUs; described as introverted and publicity-averse. Left Google after some years
  to work independently.
- **Ilya Sutskever** — AlexNet co-author and DNNresearch co-founder; later co-founded
  OpenAI with Sam Altman. The editorial portrait voices respect for his work and less
  certainty about
  OpenAI's strategy of racing to more powerful systems without adequate alignment.
- **Terry Sejnowski** — Salk Institute neuroscientist, Boltzmann-machine co-author; the
  collaboration joined machine-learning and neuroscience perspectives, and he is credited
  with helping convince Hinton the artificial/biological neural connection is deep.
- **John Hopfield** — Princeton physicist; 1982 associative-memory networks were a direct
  inspiration for Boltzmann machines; shared the 2024 Nobel.

## Essential papers (chronological)

1. Hinton & Anderson (1981), *Parallel Models of Associative Memory* (edited volume) —
   first systematic collection of connectionist perspectives.
2. Ackley, Hinton & Sejnowski (1985), "A Learning Algorithm for Boltzmann Machines",
   *Cognitive Science* 9(1), 147–169.
3. Rumelhart, Hinton & Williams (1986), "Learning Representations by Back-propagating
   Errors", *Nature* 323, 533–536.
4. Hinton (1989), "Connectionist Learning Procedures", *Artificial Intelligence* 40(1–3).
5. Hinton, Osindero & Teh (2006), "A Fast Learning Algorithm for Deep Belief Nets",
   *Neural Computation* 18(7), 1527–1554.
6. Hinton & Salakhutdinov (2006), "Reducing the Dimensionality of Data with Neural
   Networks", *Science* 313(5786), 504–507 — deep autoencoders.
7. van der Maaten & Hinton (2008), "Visualizing Data using t-SNE", *JMLR* 9, 2579–2605.
8. Krizhevsky, Sutskever & Hinton (2012), "ImageNet Classification with Deep Convolutional
   Neural Networks", NeurIPS — AlexNet.
9. Srivastava, Hinton, Krizhevsky, Sutskever & Salakhutdinov (2014), "Dropout: A Simple
   Way to Prevent Neural Networks from Overfitting", *JMLR* 15(1), 1929–1958.
10. Hinton, Vinyals & Dean (2015), "Distilling the Knowledge in a Neural Network", NIPS
    Deep Learning Workshop.
11. Sabour, Frosst & Hinton (2017), "Dynamic Routing Between Capsules", NeurIPS.
12. Hinton (2022), "The Forward-Forward Algorithm: Some Preliminary Investigations",
    arXiv.

## Awards

Turing Award 2018 (with LeCun and Bengio); Nobel Prize in Physics 2024 (with Hopfield);
Fellow of the Royal Society; Fellow of the Royal Academy of Engineering; Companion of
the Order of Canada; NSERC Herzberg Canada Gold Medal; Killam Prize in Engineering;
IEEE/RSE Wolfson James Clerk Maxwell Award.
