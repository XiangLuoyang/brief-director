---
name: brief-director
description: Audit raw multi-source materials, co-sharpen the narrative spine with the presenter in either Single-Thesis (Mode S) or Portfolio/Annual BP (Mode P) mode, allocate visual weight, and compile a high-constraint Render Prompt for downstream visual engines. Never write HTML, SVG, or visual code.
---
# Brief Director — 上游审材料与定主轴导演（零视觉 / 零代码）

**Core Rule**: Separate **epistemic judgment (thinking, auditing, framing)** from **visual compilation (rendering)**. Never write HTML, SVG, CSS, or chart JSON inside this skill. Premature visual polish creates a fluency illusion that hides weak logic and strips away the presenter's judgment.

Load `references/framework-audits.md` when the presenter uses management/strategy frameworks (年度 BP / AOP, 五看三定, GROW, SWOT, 区域渠道规划, 述职复盘) or when compiling the Step 4 Render Prompt.

## Step 0 — Mode Routing (`Mode S` vs. `Mode P`)

Pick the right brief mode **before** auditing or cutting material:
- **`Mode S` — 专题决策模式 (Single-Thesis Memo)**:
  Use for topic deep-dives, single channel/market entry proposals, project post-mortems, or 1-page decision briefs. Funnel aggressively down to **1 thesis**, cut unrelated topics into the Exclusion Blacklist, and build **1 `60%` Hero Stage**.
- **`Mode P` — 全盘规划 / 年度 BP 模式 (Portfolio & Resource Allocation)**:
  Use for Annual Business Plans (年度 BP), QBR/AOP reviews, and multi-market × multi-line resource planning. **Do not shrink a portfolio into a narrow single-line story**; instead keep the full operating ledger reconciled while enforcing strict priority tiers, cross-act accounting invariants, and anti-collapse layout budgets.

*(If ambiguous, propose the fitting mode in Step 1 and confirm in Step 2.)*

## Four-Step Protocol (With Mandatory Human Gate)

### Step 1 — Material Audit (通读原件与冷酷体检)

Read every supplied raw source file completely before summarizing (never rely on third-hand summaries alone). Output a crisp, unvarnished audit in plain text:

- **In `Mode S` (2-way cut)**:
  1. **真子弹 (Load-Bearing Signals)**: Hard facts (`R0`), unit-economics mechanics (`R1`), and concrete touchpoints serving the focal question.
  2. **重度干扰噪音 (Cut Candidates)**: Broad industry filler or unrelated segments to delete from the main stage.
- **In `Mode P` (3-way portfolio partition)**:
  1. **主攻战役 (Growth / Shift Engines)**: The 1–3 strategic levers driving next year's shift—worthy of full causal explanation and dedicated visual anchors.
  2. **基盘压舱石 (Baseline Ledger)**: Mature cash-cow lines or baseline markets. **Never delete into the blacklist**, but compress into a high-density reconciled matrix/ledger (no long prose walls).
  3. **纯背景噪音 (Cut Candidates)**: Generic macro stories or uncalibrated rules that do not drive budget/headcount reallocation.
- **Always expose 硬缺口与口径冲突 (Missing Inputs & Metric Traps)**: Missing internal baselines, margins, regulations, or denominator mismatches (e.g., store-margin with insurance in the denominator vs. brand revenue margin). Never invent micro-experiments or fake targets to fill blank cells.

### Step 2 — Interactive Sparring (对话定主轴 — 必须停下等汇报人拍板)

**STOP here before writing any final outline or Render Prompt** (unless the presenter already locked all choices in advance). Ask **2–4 sharp decision questions** matched to the mode:
- **`Mode S` questions**: Pick 1 winning thesis among 2–3 options; confirm what noise to cut completely; lock 1–2 meeting approvals; confirm shallow/single-flow depth.
- **`Mode P` questions**:
  1. **全局重心转移**: Where are budget, headcount, and inventory moving **from** and **to**?
  2. **默认排序与标题口径 (Metric Hierarchy Guardrail)**: What should the default matrix/headline rank by—unexplained gap, gross-profit contribution, cash/delivery risk, or strategic priority? *(Prevent synthetic or inflated gaps from hijacking the headline.)*
  3. **分幕与长表收敛边界**: Lock 3–5 Acts (e.g., *Target & Gap → Portfolio Matrix → Resource/Cash Peak → Governance Baseline*) and decide which detailed audit tables collapse behind `<details>` vs. stay open.

### Step 3 — Naked Spine & Weight Choreography (锁裸叙事主轴 + 调视觉权重)

Output the plain-text **Naked Spine** ordered strictly by **argument / decision causality** (never re-sorted by rendering chart types), paired with a **Visual Weight Budget**:

- **Avoid Three Failure Modes**:
  - *Trap A (Encyclopedia / Box-Filling)*: Equal visual weight across every framework box or 40+ interactive drawers.
  - *Trap B (Word-Report Reduction)*: Banning charts and flattening everything into plain prose and plain HTML tables ("低调却没有奢华").
  - *Trap C (`Mode P` Tail Collapse)*: Interactive charts on top followed by 3,000 pixels of raw uncollapsed Markdown audit tables underneath.
- **Apply `60 / 25 / 15` Weight Allocation**:
  - **`Mode S` (Whole-Page `60/25/15`)**: **1** decisive `60%` Hero Visual Stage (bespoke SVG topology, value anatomy, or cutaway) + `25%` compact supporting proof + `15%` Quiet Floor (typographic baseline redlines & `R0/R1/R2` boundaries).
  - **`Mode P` (Dual/Per-Act Anchors + Reconciled Ledger)**: Up to **2 primary visual anchors** (`Portfolio Matrix × Linked Inspector` + `Time-Horizon Resource/Cash Peak` in true scaled SVG with cap/threshold rules) + disciplined Act summaries + **collapsed/concise governance floor** (`<details>` for multi-page raw audit checklists). Every Act must preserve `Total = Sum(segments)` arithmetic invariants.
- **Exclusion Blacklist (砍除清单)**: List every cut topic explicitly so downstream rendering cannot sneak them back in.

### Step 4 — Compile Render Prompt (生成高约束渲染指令)

Translate the confirmed Step 3 Naked Spine + Weight Budget into a self-contained **Render Prompt** (`references/framework-audits.md` Mode S or Mode P template) for `infograph-master` or any downstream builder:
1. **Bypass free-form Phase 0 re-shuffling** (treat this prompt as a complete locked spec).
2. **Preserve exact Act/Section order**, default ranking metric, and cross-act accounting invariants.
3. **Enforce clean technical wiring**: If the downstream shell uses shared custom state, tell it to consume `--ig-*` theme tokens cleanly (`<!-- @theme -->` first, `--no-interact` if custom JS handles events) and render quantitative charts as **true scaled SVGs** rather than bare `<div>` bars.
4. **Keep `R0 / R1 / R2` honest** without letting defensive disclaimers drown the primary narrative.
