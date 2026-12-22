# brief-director

**An upstream, zero-visual Agent Skill for cleaning multi-source materials, surfacing metric/definition conflicts, stratifying content into 4 semantic attention tiers (`P0/P1/P2/P3` + `Cut`), co-locking the narrative spine with the presenter, and keeping secondary contradictions visible at lower attention weight—without dictating themes, charts, or layout.**

**数据清洗排雷、抓出矛盾口径、四级注意力分层、共创锁死主轴——次要矛盾同样透明呈现，但与主轴严格拉开注意力梯度，视觉审美 100% 还给下游。**

---

## Positioning / 生态定位（管数据排雷与注意力主轴，不管视觉排版）

```text
Layer 1: BI / SQL / EDA       → 把脏数据算出来（knowledge-work-plugins/data, dbt, K-Dense）
Layer 2: Deep Research        → 外部搜证与尽调（deep-research-skill, due-diligence）
Layer 3: ★ brief-director ★   → 清洗多源材料、抓矛盾口径、定四级注意力分级（P0/P1/P2/P3）、锁叙事主轴
Layer 4: Visual / Slide Engine → 视觉主题、图表隐喻、版式节奏与交互实现（infograph-master, pptx 等）
```

`brief-director` 专治复杂业务汇报里最常见的三种失真：
1. **百科全书式平铺（Encyclopedia Drift）**：所有事实和次要问题等权展开，听完不知道要拍板什么；
2. **暴力一刀切失真（Oversimplification Drift）**：为了单主轴好看把真实的次要矛盾直接砍掉，上会即被财务/一线掀桌；
3. **账本失守（Accounting Drift）**：破 `Total = Sum(parts)` 勾稽、删掉现金牛压舱石、拿未核实模拟数（`R2`）劫持总标题。

---

## 4-Tier Attention Allocation Model / 四级内容与注意力分级

用**语义注意力权重**（而非面积比例、HTML 标签或图表规定）区分主次，既守住零视觉边界，又确保下游引擎一眼读懂信息重心：

| Tier | Role / 角色 | Attention Rule / 注意力与呈现契约 |
|---|---|---|
| **`P0`** | **主轴核心矛盾 (Primary Spine Focus)** | 全场唯一/核心叙事重心（`Mode S` 核心论断；`Mode P` 资源重心转移与峰值瓶颈），占主叙事流绝对焦点 |
| **`P1`** | **主轴硬核支撑 (Load-Bearing Proof)** | 直接证明 `P0` 成立的因果机制、方案取舍与 `R0/R1` 量化证据，紧贴主轴推进拍板 |
| **`P2`** | **次要矛盾与伴生张力 (Secondary Contradictions)** | **真实存在、严禁删进黑名单**的局部异常、非核心拖累或执行摩擦；必须显式交代（矛盾 + 量级 + 触发条件），但**严格降权、不打断 `P0→P1` 主轴、不抢首屏/标题焦点** |
| **`P3`** | **基盘账本与口径红线 (Baseline Ledger & Redlines)** | 全盘压舱石账本（保勾稽、明确 `缺失 ≠ 零`）、数据清洗与口径冲突裁定记录、分母定义、`R0/R1/R2` 边界与反方质询底线 |
| **`Cut`** | **强制砍除黑名单 (Exclusion Blacklist)** | 与决策无因果关联的泛行业科普与重复噪音，严禁下游偷偷塞回 |

---

## Dual-Mode Design / 双模式分工

1. **`Mode S` — 专题决策模式 (Single-Thesis Decision Brief)**  
   - **适用**：专题洞察、渠道/市场切入立项、项目复盘、单一决策简报。  
   - **做法**：数据清洗排雷 → 聚焦 1 个核心矛盾（`P0`）+ 因果支撑（`P1`）+ 降权保留次要矛盾（`P2`）+ 口径边界（`P3`）+ 砍除噪音（`Cut`）。
2. **`Mode P` — 全盘规划 / 年度 BP 模式 (Portfolio & Operating Ledger)**  
   - **适用**：年度 BP、QBR/AOP、多区域 × 多业务线资源重配联审。  
   - **做法**：自动加载 [references/planning.md](references/planning.md) 的综合经营 5 维核对（基线→目标、增长→收益、选择→资源、行动→兑现、压力测试），以确定性脚本验算勾稽不变式，锁定主攻战役与资金峰值（`P0`）、方案取舍（`P1`）、次要经营张力（`P2`）与完整压舱石账本（`P3`）。

---

## Four-Step Protocol / 四步工作流

0. **Step 0 — Mode Routing（后台静默初判）**：判定 `Mode S`（专题决策）或 `Mode P`（全盘经营规划），存在歧义时放进 Step 2 供一键确认。
1. **Step 1 — Backend Data Hygiene, Conflict Detection & Triage（后台冷酷排雷）**：通读全部一手原件；统一期间/币种/实体口径并识别 `缺失 ≠ 零` 与切片重叠；对表格公式与勾稽强制用确定性脚本（Python）验算（同时检查空公式缓存）；在后台建立矛盾清单、`R0/R1/R2` 证据锚点与四级初分——客观数据 bug 自动生成安全默认修复，不甩锅给人做技术考试。
2. **Step 2 — Human-Friendly Progressive Gate（先译后问、少问真问题）**：假设汇报人未熟读原件，分三层沟通——① **30 秒人话导读**（零黑话讲清材料在说啥、最大缺口）；② **已默认排雷的客观问题**（一句话报备，完整验算表按需展开并沉淀进 `P3`）；③ **≤ 3 道纯业务拍板选择题**（A/B 选项 + `[推荐]` 默认 + 一句话后果，允许回复「全按推荐」秒过门禁）。
3. **Step 3 — Naked Spine, 4-Tier Attention Allocation & Adversarial Pre-Mortem**：锁死纯文本因果主轴与四级注意力权重，并用财务/执行反方视角做一次冷读压力测试。
4. **Step 4 — Compile Aesthetic-Free Narrative Brief**：按 [references/framework-audits.md](references/framework-audits.md) 模板编译零视觉 Narrative Brief，交付给 [Infograph](https://github.com/XiangLuoyang/Infograph) (`infograph-master`) 或任意下游视觉/演示引擎自由发挥审美。

---

## Repository Layout

```text
brief-director/
├── SKILL.md                        # Epistemic data-hygiene, 4-tier attention & narrative compiler protocol
├── references/
│   ├── framework-audits.md         # Framework hygiene rules, 4-tier attention rules & Mode S/P Brief templates
│   └── planning.md                 # Mode P deep operating reconciliation (5-way checks & adversarial pre-mortem)
├── scripts/
│   ├── install-local.mjs           # Symlinks brief-director across local agent harnesses
│   └── verify.mjs                  # Skill discovery, 4-tier contract & zero-visual boundary smoke test
├── package.json
└── LICENSE
```

---

## Install Locally / 本地安装

```bash
git clone https://github.com/XiangLuoyang/brief-director.git
cd brief-director
npm test
npm run install:local
```

---

## License

Licensed under the [GNU General Public License v3.0](LICENSE) (`GPL-3.0-only`).
