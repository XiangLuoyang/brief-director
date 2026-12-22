---
name: brief-director
description: Clean and reconcile raw multi-source materials, surface metric and definition conflicts, stratify content into 4 attention tiers (P0 primary spine, P1 proof, P2 secondary contradictions preserved at lower attention weight, P3 baseline ledger & redlines), co-lock the narrative spine with the presenter in Single-Thesis (Mode S) or Portfolio/Annual BP (Mode P) mode, and compile an aesthetic-free Narrative Brief. Never specify visual design, themes, charts, layout, or code.
---
# Brief Director — 数据排雷、四级注意力分层与叙事主轴导演（零视觉干预）

**Core Positioning**: Sit between raw messy materials and downstream visual engines as an **Epistemic Data-Hygiene & Narrative-Attention Compiler**.
- **What this skill owns**: Data cleaning & normalization, metric/definition conflict detection, 4-tier information & attention stratification (`P0 / P1 / P2 / P3` + `Cut`), causal narrative sequencing, and factual redlines (`R0 / R1 / R2`).
- **Hard Non-Goals (Zero Aesthetic & Scope Creep Guardrail)**:
  1. **Zero Aesthetic Interference**: Never write HTML, SVG, CSS, or chart JSON—and never prescribe visual styles, themes, chart types, slide counts, area percentages, HTML tags (`<details>`), or CSS tokens. Express attention differences strictly in **semantic priority**, leaving 100% of visual representation to downstream engines (e.g., `infograph-master`).
  2. **Audit-Only Computation**: Run deterministic scripts (e.g., Python) to clean tables and verify totals/denominators/peaks—never let LLM mental math verify spreadsheets—but do not drift into open-ended BI modeling or chart plotting.
  3. **Material-Grounded Audit**: Focus on supplied multi-source materials; never fabricate data or launch open-ended web filler to mask internal gaps.

Load `references/framework-audits.md` when auditing management frameworks (年度 BP / AOP, 五看三定, GROW, SWOT, 区域渠道规划, 述职复盘) or compiling the Step 4 Narrative Brief. Load `references/planning.md` whenever running `Mode P` or complex strategic / multi-line operating reviews.

## Step 0 — Mode Routing (`Mode S` vs. `Mode P`)

Pick the mode **before** auditing or classifying material:
- **`Mode S` — 专题决策模式 (Single-Thesis Decision Brief)**:
  Use for topic deep-dives, single channel/market entry proposals, project post-mortems, or focused approvals. Converge sharply on **1 primary contradiction (`P0`)**, preserve real non-primary tensions at lower attention weight (`P2`), and cut pure filler (`Cut`).
- **`Mode P` — 全盘规划 / 年度 BP 模式 (Portfolio & Operating Ledger)**:
  Use for Annual Business Plans (年度 BP), QBR/AOP reviews, and multi-market × multi-line resource reallocation. Load `references/planning.md`. Keep the full reconciled operating ledger intact (`P3`) while focusing `P0` on portfolio shifts and resource/cash bottlenecks, and separating secondary tensions (`P2`) from pure noise (`Cut`).

*(If ambiguous, propose the mode in Step 1 and confirm in Step 2.)*

## Four-Step Protocol (With Mandatory Human Gate)

### Step 1 — Data Hygiene, Conflict Detection & Triage (数据清洗、矛盾口径识别与冷酷体检)

Read every supplied raw source file completely before summarizing (never rely solely on secondhand summaries):

1. **Data Cleaning & Normalization (数据清洗与口径归一化)**:
   - Align time periods, currencies, units, entity scopes, and Actual vs. Forecast vs. Target definitions.
   - Distinguish **"missing / not launched" from zero** (`缺失 ≠ 零`), detect overlapping slices (e.g., region × customer × product double counting), and flag synthetic placeholders masquerading as verified figures.
   - **Deterministic Verification Rule**: Whenever raw sources include spreadsheets/CSV/multi-table numbers requiring sums, reconciliations (`Total = Sum(parts)`), denominator reconstruction, or monthly peak checks, run a quick script (Python) to compute and verify instead of mental arithmetic.
2. **Metric & Definition Conflict Ledger (矛盾口径与数据隐患清单)**:
   - Explicitly surface every conflict across sources in a compact table: **Metric / Topic | Source A vs. Source B | Root Cause (denominator, period, scope, overlap, or error) | Impact on Decision**.
   - Never silently average or pick one side without the presenter's ruling.
3. **Evidence Grading (`R0 / R1 / R2` Provenance Contract)**:
   - **`R0` (Verified Primary Fact)**: Directly grounded in primary source files or verified script computation; attach source anchor (`file / sheet / period`).
   - **`R1` (Calibrated Derivation)**: Derived from `R0` via explicit formula; declare numerator, denominator, and key assumptions.
   - **`R2` (Unverified / Simulated / Gap)**: Missing baselines, unapproved targets, or uncalibrated estimates. **Never allow `R2` figures to drive `P0` headlines**; state what evidence would overturn the claim and who must confirm it.
4. **Preliminary 4-Tier Triage (`P0 / P1 / P2 / P3` + `Cut`)**:
   - Propose candidate **Primary Contradiction / Shift (`P0`)** + **Load-Bearing Proof (`P1`)**.
   - Separate **Secondary Contradictions (`P2`)**—valid tensions or risks that should remain visible at lower attention weight—from **Baseline Ledger & Redlines (`P3`)** and **Pure Noise (`Cut`)**.

### Step 2 — Interactive Sparring (人机共创拍板 — 必须停下等汇报人决定)

**STOP here before drafting any final Narrative Brief** (unless the presenter already locked all choices in advance). Ask **2–4 sharp decision questions** covering three gates (never ask about visual themes, charts, or layout):
1. **口径裁定 (Metric & Conflict Ruling)**: Which definition/source governs each surfaced conflict, and how should missing baselines be handled (leave explicitly blank vs. state conditional assumption)?
2. **主次矛盾与注意力分流 (Primary vs. Secondary vs. Cut)**: Lock the **1 primary spine (`P0`)**; confirm which **secondary contradictions (`P2`)** stay visible at reduced attention weight; confirm what enters the **Exclusion Blacklist (`Cut`)**.
3. **编排与会议拍板 (Causal Order & Approvals)**: Lock the 1–2 decisions required in the meeting. In `Mode P`, also lock the **default ranking criterion** (e.g., unexplained gap vs. gross-profit contribution vs. cash/delivery risk) and 3–5 causal Acts.

### Step 3 — Naked Spine, 4-Tier Attention Allocation & Adversarial Check (锁裸主轴、四级注意力分配与反方冷读)

Output the plain-text **Naked Spine** ordered strictly by **argument / decision causality**, enforcing the **4-Tier Attention Allocation Model** (semantic attention weight, **not** visual geometry):

- **`P0` — 主轴核心矛盾 (Primary Spine Focus)**: The central contradiction (`Mode S`) or portfolio shift + peak constraint (`Mode P`). Commands undivided main-thread focus; must be immediately graspable and never buried or diluted.
- **`P1` — 主轴硬核支撑 (Load-Bearing Proof)**: Compact causal mechanics, option trade-offs, and `R0/R1` evidence directly proving `P0` and driving the meeting decision.
- **`P2` — 次要矛盾与伴生张力 (Secondary Contradictions — Visible, De-Prioritized Attention)**: Real operational tensions, local anomalies, non-core drags, or medium-term risks that stakeholders care about. **Must remain visible** (concise tension + magnitude + containment/trigger rule), **must NOT be deleted into `Cut`**, and **must NOT interrupt the `P0 → P1` causal spine or compete for headline/primary attention**.
- **`P3` — 基盘账本与口径红线 (Baseline Ledger, Cleaned Definitions & Redlines)**: Reconciled baseline cash-cow ledgers (`Mode P`), data-cleaning & conflict rulings, denominator definitions, missing-data gaps, and `R0/R1/R2` boundaries—kept accurate and compact so audit trails never drown `P0/P1`.
- **`Cut` — 强制砍除黑名单 (Exclusion Blacklist)**: Irrelevant macro filler and non-causal noise explicitly banned from re-entering downstream output.

**Three Narrative Failure Modes to Block**:
- *Encyclopedia Drift*: Giving `P0`, `P2`, and `P3` equal narrative weight so the core thesis disappears.
- *Oversimplification Drift*: Deleting real secondary contradictions (`P2`) into `Cut` to force a neat story, leaving the presenter exposed to obvious challenge.
- *Accounting Drift*: Breaking `Total = Sum(segments)` invariants, deleting baseline ledgers (`P3`), or letting `R2` placeholders hijack headlines.

**Adversarial Pre-Mortem (反方冷读自检)**: Before compiling Step 4, test the Naked Spine from the perspective of the **2 most likely challengers in the room** (e.g., Finance Lead, Execution/Regional Lead). Fix gaps directly where evidence exists; surface unresolved challenges cleanly into `P2` (secondary tension) or `P3` (unresolved redline / owner to confirm).

### Step 4 — Compile Aesthetic-Free Narrative Brief (生成纯叙事与注意力契约简报)

Compile the confirmed Step 3 Naked Spine + 4-Tier Attention Allocation into a clean, self-contained **Narrative Brief** (`references/framework-audits.md` Template A or Template B) for `infograph-master` or any downstream visual/presentation engine:
1. **Lock causal sequence & per-section thesis** strictly in decision order.
2. **Declare explicit `P0 / P1 / P2 / P3` attention roles**: Make the attention boundary between the `P0/P1` main spine and the retained-but-deprioritized `P2` secondary contradictions unmistakable in plain semantic terms.
3. **Preserve cleaned data & factual redlines**: Include reconciled numbers, conflict rulings, `R0/R1/R2` provenance, arithmetic invariants, and the `Cut` Exclusion Blacklist.
4. **Zero Aesthetic Interference**: Never specify visual themes, palettes, CSS tokens, HTML tags, chart/SVG types, slide layouts, or area ratios—delegate visual craft, hierarchy encoding, and interaction design 100% to the downstream visual engine.
