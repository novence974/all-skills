# CrossFrame v5 Source Spine

本文件是 `跨尺度结构诊断框架v5.0.docx` 的源结构主干索引：386 个标题节点（`V5-H001`–`V5-H386`）的层级、段落范围、标题与默认连读包逐行保存在五个明细文件里，58 张表（`V5-T001`–`V5-T058`）的抽取预览逐行保存在两个表格明细文件里，明细文件见文末 Detail Files；本文件保存来源与使用边界、原文结构、明细读法和连读包代码对照。用途是恢复 v5 原文顺序、段落范围、相邻关系与默认连读包，不要把本文件或明细当正文替代品。

## 来源与使用边界

- 上游报告的源文件：`E:\crossframe\跨尺度结构诊断框架v5.0.docx`；上游报告的 SHA256（原件未随包提供）：`c73ffaf4248b2fc5badde0ca7fd8bb6126f5766e79040503729efee5957e1ce0`。本包未附上游 Word 原文；文件名、源哈希、段落范围及抽取计数是上游记录，不能在本包独立复核。它们不是可加载的本地依赖，也不证明全文保真或现实有效性。
- 表中本地路径从 skill 根目录解析。当前运行规则以 `../SKILL.md` 与 `read-routing-map.md` 为准；旧版五闸等术语只供历史比较，不能替代 v5 七闸。
- 摘要和表格预览可能截断、遗漏步骤或存在标题错位，只作导航，不是完整操作规程。作者的系数、熵增、阶段及阈值属于概念或待验证启发式，不是物理定律、校准预测或临床诊断；不得据此自动评价、处分或治疗个人。
- 抽取规则：从样式化 `第一部分：极简导读` 开始，读取 Word `Heading*` 与中文 `标题*` 样式；目录区重复标题不计入正文节点。标题节点 386 个（层级 1 共 7 个、层级 2 共 203 个、层级 3 共 176 个），表格 58 张。

## 原文结构

节号顺序即 v5.0 原文顺序，段落范围随节号单调递增且首尾相接（段落 405–2376，无空缺、无重叠）。

| 范围 | 节数 | 段落 | 部分 |
| --- | ---: | --- | --- |
| `V5-H001`–`V5-H017` | 17 | 405–476 | 第一部分：极简导读 |
| `V5-H018`–`V5-H062` | 45 | 477–787 | 第二部分：供给层：使用准则、边界与盲区 |
| `V5-H063`–`V5-H166` | 104 | 788–1504 | 第三部分：传导层：核心概念、根假设与状态坐标 |
| `V5-H167`–`V5-H246` | 80 | 1505–1724 | 第四部分：诊断层：流程、工具箱、维度与输出 |
| `V5-H247`–`V5-H295` | 49 | 1725–1951 | 第五部分：闭环层：操作通则、疗愈与转移协议 |
| `V5-H296`–`V5-H310` | 15 | 1952–2075 | 第六部分：应用与专项 |
| `V5-H311`–`V5-H386` | 76 | 2076–2376 | 第七部分：框架治理、证伪与现实保护协议 |

## 逐节明细的读法

明细每行是 `ID | 层级 | 段落范围 | 标题 | 默认连读包代码`，代码按原顺序连写（如 `ZG` 是两个包），对照下表。以下规则对全部节点成立，不再逐行重复：

- 所属部分由上表 ID 范围决定；相邻节点即 ID 前后各一节（`V5-H001` 无前节，`V5-H386` 无后节）。
- 同名标题是不同节点，不得合并：`非线性路径库`（`V5-H131`、`V5-H133`）、`T4 撤离、转移与演化记忆保存`（`V5-H286`、`V5-H295`）、`T0 安全与信任载体建立`（`V5-H290`、`V5-H294`）各出现两次，靠 ID 与段落范围区分。

表格明细每行是 `ID | 抽取预览`，预览原文照录上游抽取结果，截断与错位风险见上文边界。

## 默认连读包代码

26 个包与 `references/continuity-bundles/v5/` 下同名的 `.md` 文件一一对应。节数按所属关系计，一节属多个包时在每个包各计一次。

| 代码 | 默认连读包 | 节数 |
| --- | --- | ---: |
| `A` | `v5-action-healing-transfer-pack` | 118 |
| `B` | `v5-ai-process-artifact-boundary-pack` | 37 |
| `C` | `v5-anchor-dynamics-structure-process-pack` | 138 |
| `D` | `v5-concept-weaponization-dogma-pack` | 41 |
| `E` | `v5-core-concept-integrity-pack` | 152 |
| `F` | `v5-cross-scale-context-translation-pack` | 52 |
| `G` | `v5-diagnosis-admission-downgrade-exit-pack` | 59 |
| `H` | `v5-domain-translation-normative-source-pack` | 30 |
| `I` | `v5-evidence-downgrade-action-ceiling-pack` | 42 |
| `J` | `v5-framework-self-diagnosis-falsification-pack` | 55 |
| `K` | `v5-governance-continuity-multicenter-pack` | 27 |
| `L` | `v5-long-evolution-progression-field-pack` | 52 |
| `M` | `v5-love-trapped-trauma-pack` | 22 |
| `N` | `v5-low-power-protection-pack` | 92 |
| `O` | `v5-media-platform-crisis-pack` | 27 |
| `P` | `v5-observation-reflexivity-release-pack` | 47 |
| `Q` | `v5-open-assertion-proposition-pack` | 43 |
| `R` | `v5-public-power-institution-pack` | 55 |
| `S` | `v5-responsibility-intervention-separation-pack` | 83 |
| `T` | `v5-root-assumptions-meta-rules-pack` | 56 |
| `U` | `v5-seven-gates-diagnosis-pack` | 54 |
| `V` | `v5-source-evidence-separation-pack` | 179 |
| `W` | `v5-state-coordinate-lifecycle-pack` | 77 |
| `X` | `v5-strong-judgment-eight-pack` | 73 |
| `Y` | `v5-toolization-accessibility-release-pack` | 38 |
| `Z` | `v5-use-boundary-governance-pack` | 43 |

## Detail Files

- `references/v5-source-spine-rows-1.md` — `V5-H001`–`V5-H080` 逐节层级、段落范围、标题与连读包代码（极简导读、供给层使用准则与盲区、传导层核心概念前段）；查这些节时用 `muse.read` 打开。
- `references/v5-source-spine-rows-2.md` — `V5-H081`–`V5-H160` 逐节明细（动力/结构/过程组、核心根假设与推论、状态坐标与阶段、递进与势场、自主解离、调节预警与偿付）；查这些节时用 `muse.read` 打开。
- `references/v5-source-spine-rows-3.md` — `V5-H161`–`V5-H240` 逐节明细（多中心治理尾段，诊断层：七闸流程、工具箱、维度1–16）；查这些节时用 `muse.read` 打开。
- `references/v5-source-spine-rows-4.md` — `V5-H241`–`V5-H320` 逐节明细（诊断层尾段：维度17、输出格式、证伪与压力测试；闭环层操作通则、责任链、强判断八件套、爱诊断红线、疗愈 T0–T4；应用与专项；框架治理前段：自诊、共识程序）；查这些节时用 `muse.read` 打开。
- `references/v5-source-spine-rows-5.md` — `V5-H321`–`V5-H386` 逐节明细（框架治理、证伪与现实保护协议后段：根假设暂停、弱信号、无法退出、创伤、爱、工具化、退场与总原则）；查这些节时用 `muse.read` 打开。
- `references/v5-source-spine-tables-1.md` — `V5-T001`–`V5-T029` 表格抽取预览逐行照录（入口概念、输出模板、反身性、翻译表、适用/输出分级、试探行动、退出转移、强判断、模块成本、核心概念、路径与沉积、七闸、断言与命题表等）；查这些表时用 `muse.read` 打开。
- `references/v5-source-spine-tables-2.md` — `V5-T030`–`V5-T058` 表格抽取预览逐行照录（基本盘、工具触发、试探与干预、爱红线、高权力与公共承诺、根假设状态与反例、概念有效性、缺席信号、不透明、阶段6指标）；查这些表时用 `muse.read` 打开。
