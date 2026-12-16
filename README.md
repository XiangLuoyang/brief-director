# brief-director

**An upstream, zero-visual Agent Skill for auditing messy source materials, co-sharpening a single narrative spine (or full Annual BP portfolio) with the presenter, and compiling weight-choreographed render prompts.**

**先审材料、定主轴、调权重，再出图。** 一个刻意“不写 HTML、不画图”的上游汇报导演 Skill，支持 **专题决策（Mode S）** 与 **年度 BP / 经营盘子（Mode P）** 双模式，专门解决 AI 做汇报看板时“样式丰富却抓不住重点、把汇报逻辑拆散、用精致排版替你跳过思考”或“大场景收敛过窄”的问题。

---

## Dual-Mode Design / 双模式分工（专题够锋利，BP 撑得开）

1. **`Mode S` — 专题决策模式 (Single-Thesis Memo)**  
   - **适用**：专题洞察、渠道突围、单一立项、项目复盘、一页简报。  
   - **做法**：漏斗收敛——立 1 个核心论断 + 狠心砍除无关噪音 + **`60%` 主视觉舞台 / `25%` 辅证 / `15%` 静默基座**。
2. **`Mode P` — 年度 BP / 经营盘子模式 (Portfolio & Resource Allocation)**  
   - **适用**：年度 BP、QBR/AOP、多区域 × 多业务线资源重配联审。  
   - **做法**：**三分法分仓**（主攻战役重展开 / 基盘压舱石留账压缩、不砍进黑名单 / 纯背景噪音砍除）+ 锁定默认排序口径（防模拟缺口劫持大标题）+ **空间经营矩阵 + 时间资源峰值**双核心舞台 + 长审计表折叠防塌陷。

---

## Four-Step Protocol / 四步工作流

0. **Step 0 — Mode Routing**: Select `Mode S` (专题收敛) or `Mode P` (全盘规划).
1. **Step 1 — Material Audit**: Read all raw sources end-to-end; separate load-bearing signals (and baseline ledgers in `Mode P`) from noise and missing inputs without fabricating filler.
2. **Step 2 — Interactive Sparring (Mandatory Pause)**: Stop and ask 2–4 sharp decision questions so the presenter—not the AI—locks the thesis, cuts noise, picks ranking priority, and confirms meeting approvals.
3. **Step 3 — Naked Spine & Weight Choreography**: Lock the plain-text spine in exact decision order with `60/25/15` weight allocation (avoiding both "3MB encyclopedia mazes" and "Word-report flattening").
4. **Step 4 — Compile Render Prompt**: Output a self-contained Render Prompt (`references/framework-audits.md`) for [Infograph](https://github.com/XiangLuoyang/Infograph) (`infograph-master`) or any downstream slide/report builder.

---

## Repository Layout

```text
brief-director/
├── SKILL.md                        # Dual-mode (Mode S / Mode P) 4-step director protocol
├── references/
│   └── framework-audits.md         # Framework hygiene rules & Mode S / Mode P Render Prompt templates
├── scripts/
│   ├── install-local.mjs           # Symlinks brief-director across local agent harnesses
│   └── verify.mjs                  # Skill discovery & metadata smoke test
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
