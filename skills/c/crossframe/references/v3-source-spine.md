# v3.0 源结构脊柱

本文件与文末 Detail Files 的逐节明细共同保存 `跨尺度结构诊断框架v3.0.docx` 的章节顺序、相邻关系和 CrossFrame 承接位置，由该文档的 Word 标题层级生成。它不是原文复制件，不得当作完整理论正文。

## 来源与使用边界

- 本包未附上游 Word 原文；文件名、源哈希、段落范围及抽取计数是上游记录，不能在本包独立复核。它们不是可加载的本地依赖，也不证明全文保真或现实有效性。本文件保留对应旧版本的章节记录，未对缺失的 Word 原件重新抽取或认证；逐节用途提醒不等于逐节完整内容摘要。
- 表中本地路径从 skill 根目录解析。当前运行规则以 skill 根目录的 `SKILL.md` 与本目录的 `read-routing-map.md` 为准；旧版五闸等术语只供历史比较，不能替代 v5 七闸。
- 摘要和表格预览可能截断、遗漏步骤或存在标题错位，只作导航，不是完整操作规程。
- 作者的系数、熵增、阶段及阈值属于概念或待验证启发式，不是物理定律、校准预测或临床诊断；不得据此自动评价、处分或治疗个人。
- 使用方法：先按 `read-routing-map.md` 确定任务路由，再用本文件与明细行表确认相邻章节和连续联读包。相邻关系即 ID 顺序：前一节为 ID 减一、后一节为 ID 加一（首尾无）。

## 源事实

- 来源：`跨尺度结构诊断框架v3.0.docx`；非空段落 2106；Word 标题节点 324（H1 46、H2 133、H3 145）。
- 稳定 ID：`V3-H001` 起按原文标题出现顺序编号，至 `V3-H324`；标题段落号从 P0001 递增至 P2107。
- 承接状态分布（标签原文如此，本文件不另加定义）：已联读约束 193、已协议化/已联读约束 70、已概念卡化/已联读约束 40、已索引化/后台联读 20、源结构节点 1。
- 联读包成员数（多包行按包分别计）：`framework-use-discipline-pack` 17、`judgment-responsibility-pack` 25、`diagnosis-mainline-pack` 175、`intimate-love-care-pack` 11、`public-power-governance-pack` 25、`long-evolution-deep-pack` 53、`expression-article-pack` 17、`v3-framework-governance-falsification-pack` 10、`v3-procedural-judgment-pack` 5、`v3-evidence-visibility-pack` 9、`v3-power-capture-malicious-compliance-pack` 4、`v3-no-institution-middle-path-pack` 3、`v3-trapped-trauma-baseline-pack` 3、`v3-love-generative-action-pack` 5、`v3-concept-migration-metaphor-pack` 7、`v3-toolization-accessibility-pack` 6、`v3-observation-entropy-contraction-pack` 9、`source-structure-only` 1。

## 连续联读包图例

除 `source-structure-only` 外，每个包都不得只读单个概念卡，必须按该包的联读清单整包联读。一行源章节的 CrossFrame 承接文件，就是其所属包下表的文件集；多包行取各包文件集的并集，重复文件只读一次。

| 联读包 ID | 中文名 | 作用 | 必须联读 | CrossFrame 承接文件 |
| --- | --- | --- | --- | --- |
| `framework-use-discipline-pack` | 框架使用纪律包 | 约束 CrossFrame 如何使用：防概念武器化、防教条化、防万能化、防 AI 文本替代证据 | 使用准则、输出禁忌、本体保护、AI 输出分离和适用性分级 | `references/guardrails.md`；`references/framework-ontology-protection.md`；`protocols/framework-boundary-protocol.md` |
| `judgment-responsibility-pack` | 判断责任包 | 约束开放断言、强判断、命题验证和高责任处置，防止可撤回判断被当成终局裁决 | 证据成本、判断档位、命题验证、申诉/反证入口、弱信号保护和反俘获 | `protocols/open-assertion-protocol.md`；`protocols/proposition-verification-protocol.md`；`protocols/anti-capture-protocol.md` |
| `diagnosis-mainline-pack` | 诊断主线包 | 保持对象、事实、尺度、机制候选、五闸、工具箱和诊断维度的连续主线 | 有限干预、观测登记、诊断档位、主流程、五闸、机制候选和诊断维度 | `protocols/diagnosis-protocol.md`；`worksheets/five-gates-worksheet.md`；`references/diagnostic-dimensions.md`；`references/diagnostic-toolbox-index.md` |
| `intimate-love-care-pack` | 亲密关系/爱/照护包 | 处理关系、照护、爱、解释劳动和疗愈时，先保护痛苦、安全和边界 | 亲密关系轻量入口、爱诊断红线、开放行动、修复副产品、责任链和疗愈/转移 | `protocols/intimate-relationship-protocol.md`；`protocols/healing-transfer-protocol.md`；`references/concept-cards/love-open-action.md` |
| `public-power-governance-pack` | 公共制度与权力包 | 处理平台、制度、公共承诺、程序有效性、权力封闭和低权力主体保护 | 反俘获、程序有效性、弱信号安全、退出转移、公共承诺、偿付和多中心治理 | `protocols/public-institution-protocol.md`；`protocols/anti-capture-protocol.md`；`protocols/governance-continuity-protocol.md` |
| `long-evolution-deep-pack` | 长期演化深水区包 | 处理根假设、生命周期、递进、势场、自主解离、治理连续性和文明尺度压力测试 | 根假设/核心推论、生命周期、递进、势场、解离、调节预警偿付、多中心治理和超大规模压力测试 | `references/theory-backend-index.md`；`protocols/lifecycle-diagnosis-protocol.md`；`protocols/progression-protocol.md`；`protocols/field-dissociation-protocol.md` |
| `expression-article-pack` | 表达与文章输出包 | 把后台概念翻译成人话、管理/制度/技术语境或文章输出，避免术语墙 | 对外表达翻译、用户语言闸、推理提纲和文章底稿/正文规则 | `protocols/expression-translation-protocol.md`；`templates/user-facing-language.md`；`../crossframe-essay/SKILL.md` |
| `v3-framework-governance-falsification-pack` | 框架治理与证伪包 | 处理框架自诊、版本治理、根假设暂停、案例库偏差、框架良性消亡和替代框架接口 | 自诊对象、版本治理、反例登记、暂停使用、案例库失败样本、良性消亡和替代接口 | `references/v3-term-fidelity.md`；`references/v3-change-rationale-from-patch.md`；`references/framework-ontology-protection.md` |
| `v3-procedural-judgment-pack` | 程序与判断责任包 | 处理共识程序、概念有效性分级、强判断升级和开放断言被权力捕获后的退场 | 共识七环节、E0-E4 概念有效性、判断责任、开放断言退场和修复/补偿入口 | `protocols/proposition-verification-protocol.md`；`references/concept-cards/procedural-judgment-responsibility.md` |
| `v3-evidence-visibility-pack` | 证据可见性包 | 处理可见性偏误、缺席信号、正当/压制性不透明、弱信号保护和 AI 现实验证边界 | 缺席信号类别、不透明三分、弱信号六件套、AI 缺失材料清单和证据降档 | `references/concept-cards/visibility-opacity-weak-signals.md`；`references/concept-cards/malicious-compliance-ai-validation.md` |
| `v3-power-capture-malicious-compliance-pack` | 权力捕获与恶意合规包 | 处理选择性证据、表演性合规、AI 合规幻觉和结构语言被用来洗白不作为 | 恶意合规信号、证据选择性、申诉是否改变结果、复核独立性和责任转嫁检查 | `protocols/anti-capture-protocol.md`；`references/concept-cards/malicious-compliance-ai-validation.md` |
| `v3-no-institution-middle-path-pack` | 无制度基础设施包 | 处理家庭、小团队、亲密关系、临时项目和非正式社群中没有正式复核但风险持续的场景 | 中间路径原则、保护性开放断言、低暴露记录、外部视角和升级/撤回条件 | `protocols/low-condition-action-protocol.md`；`protocols/intimate-relationship-protocol.md`；`references/concept-cards/no-institution-middle-path.md` |
| `v3-trapped-trauma-baseline-pack` | 无法退出与复杂创伤包 | 处理无法退出主体、复杂创伤、无健康基准、初建型修复和创伤建材型结构 | 安全优先、代理保护、最小自主、低暴露记录、替代出口和首次建立健康基准 | `protocols/healing-transfer-protocol.md`；`references/concept-cards/trapped-subject-trauma-baseline.md` |
| `v3-love-generative-action-pack` | 爱与开放行动生成包 | 把爱定位为不能由既有结构充分推出、但出现后可被追踪的生成事件，而不是解释失败的剩余 | 结构解释线、生成事件线、真实成本、新通道、新记忆、新责任分配和新承接者 | `references/concept-cards/love-open-action.md`；`references/concept-cards/love-generative-action.md`；`references/love-as-open-action.md` |
| `v3-concept-migration-metaphor-pack` | 概念迁移与隐喻控制包 | 处理跨尺度迁移前概念闸、隐喻漂移、规范性前提声明和知识谱系透明 | 六个白话前概念问题、隐喻身份标注、规范性前提公开和来源透明 | `references/scale-transfer-gate.md`；`references/concept-cards/metaphor-source-transparency.md`；`references/v3-term-fidelity.md` |
| `v3-toolization-accessibility-pack` | 工具化与可及性包 | 处理使用门槛债、可及性审计、商业化工具化风险、认证垄断和分支分裂协议 | 学习债、翻译债、证据债、复核债、退出债、身份债、工具化红线和分裂说明 | `references/concept-cards/accessibility-toolization-split.md`；`references/framework-ontology-protection.md` |
| `v3-observation-entropy-contraction-pack` | 观测收束与熵增边界包 | 处理阶段 6、熵增操作边界、观测递归扩张条件和必须收束的元规则 | 发现滞后、修复滞后、复发率、修复副产品、负荷分布、观测扩张/收束条件 | `protocols/high-reflexivity-protocol.md`；`protocols/lifecycle-diagnosis-protocol.md`；`references/concept-cards/observation-entropy-contraction.md` |
| `source-structure-only` | 源结构节点 | 目录或结构占位，只保持原文顺序；不得作为诊断依据 | — | `references/v3-source-spine.md` |

## H1 骨架

46 个 H1 节点即全文骨架；标题中的编号跳跃（二→七、六→十等）是原文如此，不要重编号。各 H1 之下的 H2/H3 见明细行表。

| ID | 段落 | 标题 | 联读包 |
| --- | ---: | --- | --- |
| `V3-H001` | P0001 | 目录 | `source-structure-only` |
| `V3-H002` | P0326 | 第一部分：极简导读 | `framework-use-discipline-pack` |
| `V3-H013` | P0365 | 第二部分：操作手册 | `diagnosis-mainline-pack` |
| `V3-H014` | P0366 | 一、框架定位 | `framework-use-discipline-pack` |
| `V3-H017` | P0388 | 二、使用准则 | `framework-use-discipline-pack` |
| `V3-H052` | P0646 | 七、诊断与预判框架 | `diagnosis-mainline-pack` |
| `V3-H115` | P0844 | 八、操作层通则 | `diagnosis-mainline-pack` |
| `V3-H148` | P0974 | 九、疗愈方案 | `intimate-love-care-pack` |
| `V3-H152` | P1031 | 第三部分：理论框架 | `long-evolution-deep-pack` |
| `V3-H153` | P1032 | 三、盲区声明 | `framework-use-discipline-pack` |
| `V3-H155` | P1061 | 四、核心概念 | `diagnosis-mainline-pack` |
| `V3-H182` | P1501 | 五、核心根假设 | `long-evolution-deep-pack` |
| `V3-H205` | P1573 | 六、全周期演化过程 | `long-evolution-deep-pack` |
| `V3-H215` | P1656 | 十、递进模式 | `long-evolution-deep-pack` |
| `V3-H220` | P1684 | 十一、双向势场管理 | `long-evolution-deep-pack` |
| `V3-H228` | P1712 | 十二、自主解离 | `long-evolution-deep-pack` |
| `V3-H236` | P1734 | 十三、调节、预警与偿付约束 | `diagnosis-mainline-pack`, `public-power-governance-pack` |
| `V3-H242` | P1750 | 十四、多中心治理与承接者生成 | `public-power-governance-pack` |
| `V3-H247` | P1765 | 第四部分：应用与附录 | `diagnosis-mainline-pack` |
| `V3-H248` | P1766 | 十五、社会制度、高权力密度与公共承诺结构专项 | `public-power-governance-pack` |
| `V3-H259` | P1849 | 第五部分：框架治理、证伪与现实保护协议 | `judgment-responsibility-pack`, `public-power-governance-pack` |
| `V3-H260` | P1850 | 十六、框架自诊与版本治理协议 | `public-power-governance-pack`, `v3-framework-governance-falsification-pack` |
| `V3-H264` | P1867 | 十七、共识程序具体化规则 | `v3-procedural-judgment-pack` |
| `V3-H267` | P1879 | 十八、根假设证伪与暂停使用协议 | `judgment-responsibility-pack`, `long-evolution-deep-pack`, `v3-framework-governance-falsification-pack` |
| `V3-H271` | P1891 | 十九、案例库与幸存者偏差登记 | `v3-framework-governance-falsification-pack` |
| `V3-H273` | P1899 | 二十、跨尺度迁移的前概念闸 | `v3-concept-migration-metaphor-pack` |
| `V3-H276` | P1911 | 二十一、概念有效性分级 | `v3-procedural-judgment-pack` |
| `V3-H277` | P1915 | 二十二、可见性偏误与缺席信号检查 | `v3-evidence-visibility-pack` |
| `V3-H280` | P1926 | 二十三、正当不透明与压制性不透明区分 | `v3-evidence-visibility-pack` |
| `V3-H282` | P1931 | 二十四、阶段6与熵增的操作边界 | `long-evolution-deep-pack`, `v3-observation-entropy-contraction-pack` |
| `V3-H284` | P1936 | 二十五、观测递归扩张与收束元规则 | `v3-observation-entropy-contraction-pack` |
| `V3-H287` | P1950 | 二十六、恶意合规与选择性证据审计 | `public-power-governance-pack`, `v3-power-capture-malicious-compliance-pack` |
| `V3-H289` | P1964 | 二十七、AI 诊断的现实验证边界 | `diagnosis-mainline-pack`, `v3-evidence-visibility-pack` |
| `V3-H292` | P1976 | 二十八、弱信号保护机制 | `v3-evidence-visibility-pack` |
| `V3-H294` | P1986 | 二十九、无制度基础设施场景的中间路径 | `public-power-governance-pack`, `v3-no-institution-middle-path-pack` |
| `V3-H298` | P1998 | 三十、无法退出主体保护协议 | `v3-trapped-trauma-baseline-pack` |
| `V3-H300` | P2008 | 三十一、复杂创伤与无健康基准场景 | `v3-trapped-trauma-baseline-pack` |
| `V3-H303` | P2023 | 三十二、爱与开放性承担行动的解释位置 | `intimate-love-care-pack`, `v3-love-generative-action-pack` |
| `V3-H306` | P2032 | 三十三、规范性前提声明 | `v3-concept-migration-metaphor-pack` |
| `V3-H308` | P2037 | 三十四、隐喻漂移控制规则 | `v3-concept-migration-metaphor-pack` |
| `V3-H310` | P2045 | 三十五、知识谱系与来源透明规则 | `v3-concept-migration-metaphor-pack` |
| `V3-H312` | P2053 | 三十六、使用门槛债与可及性审计 | `v3-toolization-accessibility-pack` |
| `V3-H315` | P2068 | 三十七、框架工具化、商业化与分裂风险协议 | `v3-toolization-accessibility-pack` |
| `V3-H318` | P2080 | 三十八、开放断言被权力捕获后的退场规则 | `judgment-responsibility-pack`, `public-power-governance-pack`, `v3-procedural-judgment-pack`, `v3-power-capture-malicious-compliance-pack` |
| `V3-H321` | P2096 | 三十九、框架良性消亡与替代框架接口 | `v3-framework-governance-falsification-pack` |
| `V3-H324` | P2107 | 四十、总原则 | `diagnosis-mainline-pack` |

## Detail Files

- `references/v3-source-spine-rows.md` — 324 个源标题节点的逐行表（ID、段落、层级、标题、联读包、承接状态）。需要定位某个 `V3-H` 节点、查其相邻章节或所属联读包时，用 `muse.read` 打开；承接文件按本文件图例由联读包推出。
