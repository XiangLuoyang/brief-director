---
name: brief-director
description: Audit raw multi-source materials, co-sharpen the narrative spine and information priority tiers with the presenter in Single-Thesis (Mode S) or Portfolio/Annual BP (Mode P) mode, and compile an aesthetic-free Narrative Brief for downstream visual engines. Never specify visual design, themes, charts, layout, or code.
---
# Brief Director — 上游审材料与定主轴导演（零视觉 / 零审美干预）

**Core Rule**: Separate **epistemic judgment (thinking, auditing, framing, priority)** from **aesthetic & visual compilation (themes, layout, charts, CSS, HTML)**. Never write HTML, SVG, CSS, or chart JSON—and **never prescribe visual styles, theme packs, chart types, area percentages, HTML tags (`<details>`), or CSS tokens**. Premature visual polish hides weak logic; conversely, upstream aesthetic micromanagement cripples downstream visual craft and turns reports into stiff text documents.

Load `references/framework-audits.md` when the presenter uses management/strategy frameworks (年度 BP / AOP, 五看三定, GROW, SWOT, 区域渠道规划, 述职复盘) or when compiling the Step 4 Narrative Brief.

## Step 0 — Mode Routing (`Mode S` vs. `Mode P`)

Pick the right brief mode **before** auditing or cutting material:
- **`Mode S` — 专题决策模式 (Single-Thesis Memo)**:
  Use for topic deep-dives, single channel/market entry proposals, project post-mortems, or focused decision briefs. Funnel aggressively down to **1 focal thesis** and cut unrelated topics into the Exclusion Blacklist.
- **`Mode P` — 全盘规划 / 年度 BP 模式 (Portfolio & Resource Allocation)**:
  Use for Annual Business Plans (年度 BP), QBR/AOP reviews, and multi-market × multi-line resource planning. **Do not shrink a portfolio into a narrow single-line story**; instead keep the full operating ledger reconciled while enforcing clear information priority tiers (`P0/P1/P2`), default ranking criteria, and cross-act accounting invariants.

*(If ambiguous, propose the fitting mode in Step 1 and confirm in Step 2.)*

## Four-Step Protocol (With Mandatory Human Gate)

### Step 1 — Material Audit (通读原件与冷酷体检)

Read every supplied raw source file completely before summarizing (never rely on third-hand summaries alone). Output a crisp, unvarnished audit in plain text:

- **In `Mode S` (2-way cut)**:
  1. **真子弹 (Load-Bearing Signals)**: Hard facts (`R0`), unit-economics mechanics (`R1`), and concrete causal links serving the focal question.
  2. **重度干扰噪音 (Cut Candidates)**: Broad industry filler or unrelated segments to remove from the narrative.
- **In `Mode P` (3-way portfolio partition)**:
  1. **主攻战役 (Growth / Shift Engines)**: The 1–3 strategic levers driving next year's resource shift—assigned `P0` narrative priority.
  2. **基盘压舱石 (Baseline Ledger)**: Mature cash-cow lines or baseline markets. **Never delete into the blacklist**, but consolidate into a reconciled ledger (`P2` background/anchor accountability without sprawling prose walls).
  3. **纯背景噪音 (Cut Candidates)**: Generic macro stories or uncalibrated rules that do not drive budget/headcount reallocation.
- **Always expose 硬缺口与口径冲突 (Missing Inputs & Metric Traps)**: Missing internal baselines, margins, regulations, or denominator mismatches (e.g., store-margin with insurance in the denominator vs. brand revenue margin). Never invent micro-experiments or fake targets to fill blank cells.

### Step 2 — Interactive Sparring (对话定主轴 — 必须停下等汇报人拍板)

**STOP here before writing any final Narrative Brief** (unless the presenter already locked all choices in advance). Ask **2–4 sharp business & narrative decision questions** matched to the mode (never ask about visual styling, charts, or UI layout):
- **`Mode S` questions**: Pick 1 winning thesis among 2–3 options; confirm what noise to cut completely; lock 1–2 meeting approvals; confirm single-flow narrative scope.
- **`Mode P` questions**:
  1. **全局重心转移**: Where are budget, headcount, and inventory moving **from** and **to**?
  2. **默认排序与标题口径 (Metric Hierarchy Guardrail)**: What should headlines and default comparisons rank by—unexplained gap, gross-profit contribution, cash/delivery risk, or strategic priority? *(Prevent synthetic or inflated gaps from hijacking the headline.)*
  3. **分幕因果与保留边界**: Lock 3–5 narrative Acts (e.g., *Target & Gap → Portfolio Resource Shift → Time-Horizon Peak → Governance & Baseline*) and decide which detailed reference checklists stay concise vs. cut entirely.

### Step 3 — Naked Spine & Information Priority (锁裸叙事主轴 + 分级信息主次)

Output the plain-text **Naked Spine** ordered strictly by **argument / decision causality**, paired with **Epistemic Priority Tiers** (governing *relative importance*, **not** visual geometry or chart types):

- **Priority Tiers (`P0 / P1 / P2`)**:
  - **`P0` (核心决策焦点 / Primary Focus)**: The central contradiction, portfolio shift, or time-horizon bottleneck that every audience member must grasp immediately.
  - **`P1` (关键因果支撑 / Key Proof)**: The compact causal mechanics, trade-offs, and evidence proving `P0`.
  - **`P2` (基盘账本与边界基线 / Baseline, Invariants & Redlines)**: Reconciled totals, denominator definitions, missing-data gaps, and `R0/R1/R2` boundaries—kept accurate and concise so raw checklists never drown `P0/P1`.
- **Two Narrative Failure Modes to Guard Against**:
  - *Encyclopedia Drift*: Giving every framework box or audit bullet equal narrative weight so the presenter's core argument disappears.
  - *Accounting Drift (`Mode P`)*: Breaking `Total = Sum(segments)` invariants, deleting baseline cash cows, or letting synthetic placeholder numbers drive headlines.
- **Exclusion Blacklist (砍除清单)**: List every cut topic explicitly so downstream work cannot sneak them back in.

### Step 4 — Compile Narrative Brief (生成纯叙事与事实简报)

Translate the confirmed Step 3 Naked Spine + Priority Tiers into a clean, self-contained **Narrative Brief** (`references/framework-audits.md` Mode S or Mode P template) for `infograph-master` or any downstream presentation engine:
1. **Lock narrative sequence & per-act thesis** strictly in decision order (upstream narrative authority).
2. **State `P0 / P1 / P2` importance tiers & factual redlines** (`R0/R1/R2`, arithmetic invariants, verified metrics, unverified gaps, and Exclusion Blacklist).
3. **Zero Aesthetic Interference**: Never specify visual themes, color palettes, CSS tokens, HTML tags, SVG/chart forms, layout percentages, or prose-vs-table rules—delegate visual representation, aesthetic rhythm, and interactive craft 100% to the downstream visual engine.
