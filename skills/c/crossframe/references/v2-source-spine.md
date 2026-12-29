# v2.0 源结构脊柱

本文件与文末 Detail Files 的逐节明细共同保存 `跨尺度结构诊断框架v2.0.docx` 的章节顺序、相邻关系和 CrossFrame 承接位置，由该文档的 Word 标题层级生成。它不是原文复制件，不得当作完整理论正文。

## 来源与使用边界

- 本包未附上游 Word 原文；文件名、源哈希、段落范围及抽取计数是上游记录，不能在本包独立复核。它们不是可加载的本地依赖，也不证明全文保真或现实有效性。本文件保留对应旧版本的章节记录，未对缺失的 Word 原件重新抽取或认证；逐节用途提醒不等于逐节完整内容摘要。
- 表中本地路径从 skill 根目录解析。当前运行规则以 skill 根目录的 `SKILL.md` 与本目录的 `read-routing-map.md` 为准；旧版五闸等术语只供历史比较，不能替代 v5 七闸。
- 摘要和表格预览可能截断、遗漏步骤或存在标题错位，只作导航，不是完整操作规程。
- 作者的系数、熵增、阶段及阈值属于概念或待验证启发式，不是物理定律、校准预测或临床诊断；不得据此自动评价、处分或治疗个人。
- 使用方法：先按 `read-routing-map.md` 确定任务路由，再用本文件与明细行表确认相邻章节和连续联读包。相邻关系即 ID 顺序：前一节为 ID 减一、后一节为 ID 加一（首尾无）。

## 源事实

- 来源：`跨尺度结构诊断框架v2.0.docx`；非空段落 1641；Word 标题节点 258（H1 20、H2 93、H3 145）。
- 稳定 ID：`V2-H001` 起按原文标题出现顺序编号，至 `V2-H258`；段落号从 P0001 递增至 P1623。
- 承接状态分布（标签原文如此，本文件不另加定义）：已联读约束 147、已协议化/已联读约束 56、已索引化/后台联读 34、已概念卡化/已联读约束 20、源结构节点 1。
- 联读包成员数（多包行按包分别计）：`diagnosis-mainline-pack` 106、`long-evolution-deep-pack` 74、`framework-use-discipline-pack` 41、`judgment-responsibility-pack` 32、`public-power-governance-pack` 27、`expression-article-pack` 15、`intimate-love-care-pack` 14、`source-structure-only` 1。

## 连续联读包图例

除 `source-structure-only` 外，每个包都不得只读单个概念卡，必须按该包的联读清单整包联读。一行源章节的 CrossFrame 承接文件，就是其所属包下表的文件集；多包行取各包文件集的并集，重复文件只读一次。

| 联读包 ID | 中文名 | 作用 | 必须联读 | CrossFrame 承接文件 |
| --- | --- | --- | --- | --- |
| `framework-use-discipline-pack` | 框架使用纪律包 | 约束 CrossFrame 如何使用：防概念武器化、防教条化、防万能化、防 AI 文本替代证据 | 使用准则、输出禁忌、本体保护、AI 输出分离、适用性分级 | `references/guardrails.md`；`references/framework-ontology-protection.md`；`protocols/framework-boundary-protocol.md` |
| `judgment-responsibility-pack` | 判断责任包 | 约束开放断言、强判断、命题验证和高责任处置，防止把可撤回判断当终局裁决 | 证据成本、判断档位、命题验证、申诉/反证入口、弱信号保护、反俘获 | `protocols/open-assertion-protocol.md`；`protocols/proposition-verification-protocol.md`；`protocols/anti-capture-protocol.md` |
| `diagnosis-mainline-pack` | 诊断主线包 | 保持对象、事实、尺度、机制候选、五闸、工具箱和诊断维度的连续主线 | 有限干预、观测登记、诊断档位、主流程、五闸十三步、诊断工具箱、维度 | `protocols/diagnosis-protocol.md`；`worksheets/five-gates-worksheet.md`；`references/diagnostic-dimensions.md`；`references/diagnostic-toolbox-index.md` |
| `intimate-love-care-pack` | 亲密关系/爱/照护包 | 处理关系、照护、爱、解释劳动和疗愈时，先保护痛苦、安全和边界 | 亲密关系轻量入口、爱诊断红线、开放行动、修复副产品、责任链、疗愈/转移 | `protocols/intimate-relationship-protocol.md`；`protocols/healing-transfer-protocol.md`；`references/concept-cards/love-open-action.md` |
| `public-power-governance-pack` | 公共制度与权力包 | 处理平台、制度、公共承诺、程序有效性、权力封闭和低权力主体保护 | 反俘获、程序有效性、弱信号安全、退出转移、公共承诺、偿付、多中心治理 | `protocols/public-institution-protocol.md`；`protocols/anti-capture-protocol.md`；`protocols/governance-continuity-protocol.md` |
| `long-evolution-deep-pack` | 长期演化深水区包 | 处理根假设、生命周期、递进、势场、自主解离、治理连续性和文明尺度压力测试 | 根假设/核心推论、生命周期、递进、势场、解离、调节预警偿付、多中心治理、超大规模压力测试 | `references/theory-backend-index.md`；`protocols/lifecycle-diagnosis-protocol.md`；`protocols/progression-protocol.md`；`protocols/field-dissociation-protocol.md` |
| `expression-article-pack` | 表达与文章输出包 | 把后台概念翻译成人话、管理/制度/技术语境或文章输出，避免术语墙 | 对外表达翻译、AI 通俗模板、用户语言闸、文章底稿/正文规则 | `protocols/expression-translation-protocol.md`；`templates/user-facing-language.md`；`../crossframe-essay/SKILL.md` |
| `source-structure-only` | 源结构节点 | 目录或结构占位，只保持原文顺序；不得作为诊断依据 | — | `references/v2-source-spine.md` |

## H1 骨架

20 个 H1 节点即全文骨架；标题中的编号跳跃（二→七、六→十等）是原文如此，不要重编号。各 H1 之下的 H2/H3 见明细行表。

| ID | 段落 | 标题 | 联读包 |
| --- | ---: | --- | --- |
| `V2-H001` | P0001 | 目录 | `source-structure-only` |
| `V2-H002` | P0120 | 第一部分：极简导读 | `framework-use-discipline-pack` |
| `V2-H013` | P0159 | 第二部分：操作手册 | `diagnosis-mainline-pack` |
| `V2-H014` | P0160 | 一、框架定位 | `framework-use-discipline-pack` |
| `V2-H017` | P0182 | 二、使用准则 | `framework-use-discipline-pack` |
| `V2-H052` | P0440 | 七、诊断与预判框架 | `diagnosis-mainline-pack` |
| `V2-H115` | P0638 | 八、操作层通则 | `framework-use-discipline-pack` |
| `V2-H148` | P0768 | 九、疗愈方案 | `intimate-love-care-pack` |
| `V2-H152` | P0825 | 第三部分：理论框架 | `long-evolution-deep-pack` |
| `V2-H153` | P0826 | 三、盲区声明 | `framework-use-discipline-pack` |
| `V2-H155` | P0855 | 四、核心概念 | `long-evolution-deep-pack` |
| `V2-H182` | P1295 | 五、核心根假设 | `long-evolution-deep-pack` |
| `V2-H205` | P1367 | 六、全周期演化过程 | `long-evolution-deep-pack` |
| `V2-H215` | P1450 | 十、递进模式 | `long-evolution-deep-pack` |
| `V2-H220` | P1478 | 十一、双向势场管理 | `long-evolution-deep-pack` |
| `V2-H228` | P1506 | 十二、自主解离 | `long-evolution-deep-pack` |
| `V2-H236` | P1528 | 十三、调节、预警与偿付约束 | `public-power-governance-pack` |
| `V2-H242` | P1544 | 十四、多中心治理与承接者生成 | `public-power-governance-pack` |
| `V2-H247` | P1559 | 第四部分：应用与附录 | `diagnosis-mainline-pack` |
| `V2-H248` | P1560 | 十五、社会制度、高权力密度与公共承诺结构专项 | `public-power-governance-pack` |

## Detail Files

- `references/v2-source-spine-rows.md` — 258 个源标题节点的逐行表（ID、段落、层级、标题、联读包、承接状态）。需要定位某个 `V2-H` 节点、查其相邻章节或所属联读包时，用 `muse.read` 打开；承接文件按本文件图例由联读包推出。
