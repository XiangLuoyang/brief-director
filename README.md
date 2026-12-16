# brief-director

**An upstream, zero-visual Agent Skill for auditing messy source materials, co-sharpening a narrative spine and information priority tiers (`P0/P1/P2`) with the presenter, and compiling aesthetic-free Narrative Briefs without dictating themes, charts, or layout.**

**先审材料、定主轴、分主次，再交给下游做视觉审美。** 一个刻意“不写 HTML、不画图、也不干预视觉审美”的上游汇报导演 Skill，支持 **专题决策（Mode S）** 与 **年度 BP / 经营盘子（Mode P）** 双模式：把思考权和叙事主轴锁死在汇报人手里，同时把视觉世界、图表隐喻、版式节奏和工程实现 100% 还给下游视觉引擎（例如 `infograph-master`）。

---

## Dual-Mode Design / 双模式分工（管叙事与事实，不管审美与排版）

1. **`Mode S` — 专题决策模式 (Single-Thesis Memo)**  
   - **适用**：专题洞察、渠道突围、单一立项、项目复盘、决策简报。  
   - **做法**：漏斗收敛——立 1 个核心论断 + 狠心砍除无关噪音 + 明确 `P0 / P1 / P2` 信息主次与 `R0/R1/R2` 事实边界（不指定视觉主题、图表形式或面积比例）。
2. **`Mode P` — 年度 BP / 经营盘子模式 (Portfolio & Resource Allocation)**  
   - **适用**：年度 BP、QBR/AOP、多区域 × 多业务线资源重配联审。  
   - **做法**：**三分法分仓**（主攻战役设 `P0` / 基盘压舱石保账本设为 `P2` 浓缩口径、不砍进黑名单 / 纯背景噪音砍除）+ 锁定默认排序口径与跨幕勾稽不变式。

---

## Four-Step Protocol / 四步工作流

0. **Step 0 — Mode Routing**: Select `Mode S` (专题收敛) or `Mode P` (全盘规划).
1. **Step 1 — Material Audit**: Read all raw sources end-to-end; separate load-bearing signals (and baseline ledgers in `Mode P`) from noise and missing inputs without fabricating filler.
2. **Step 2 — Interactive Sparring (Mandatory Pause)**: Stop and ask 2–4 sharp business & decision questions so the presenter—not the AI—locks the thesis, cuts noise, picks ranking priority, and confirms meeting approvals.
3. **Step 3 — Naked Spine & Priority Tiers**: Lock the plain-text spine in exact decision causality with `P0 / P1 / P2` importance tiers and factual guardrails, free of visual or UI prescriptions.
4. **Step 4 — Compile Narrative Brief**: Output an aesthetic-free Narrative Brief (`references/framework-audits.md`) for [Infograph](https://github.com/XiangLuoyang/Infograph) (`infograph-master`) or any downstream visual/slide engine to render with full aesthetic autonomy.

---

## Repository Layout

```text
brief-director/
├── SKILL.md                        # Dual-mode (Mode S / Mode P) epistemic director protocol
├── references/
│   └── framework-audits.md         # Framework hygiene rules & Mode S / Mode P Narrative Brief templates
├── scripts/
│   ├── install-local.mjs           # Symlinks brief-director across local agent harnesses
│   └── verify.mjs                  # Skill discovery & boundary smoke test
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
