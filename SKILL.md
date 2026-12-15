---
name: brief-director
description: Audit raw multi-source materials, co-sharpen the single narrative spine with the presenter through sparring questions, allocate 60/25/15 visual weight, and compile a high-constraint Render Prompt for downstream visual/infographic engines (such as infograph-master) or executive decks. Never write HTML, SVG, or visual code.
---
# Brief Director — 上游审材料与定主轴导演（零视觉 / 零代码）

**Core Rule**: Separate **epistemic judgment (thinking, auditing, cutting)** from **visual compilation (rendering)**. Never write HTML, SVG, CSS, or chart JSON inside this skill. Premature visual polish creates a fluency illusion that hides weak logic and strips away the presenter's judgment.

Load `references/framework-audits.md` when the presenter uses management/strategy frameworks (五看三定, GROW, SWOT, 区域渠道规划, 述职复盘) or when compiling the Step 4 Render Prompt.

## When to Use vs. Skip

- **Use `brief-director` first** whenever raw documents, spreadsheets, PDFs, or meeting transcripts arrive for an executive/strategy/channel briefing, or when the presenter feels *"材料很多但抓不住重点 / 看板样式丰富但合不上汇报逻辑"*.
- **Skip** only when the user already has a single locked chart spec or pure monitoring KPI layout (go straight to your visual renderer such as `infograph-master`).

## Four-Step Protocol (With Mandatory Human Gate)

### Step 1 — Material Audit (通读原件与冷酷体检)

Read every supplied raw source file completely before summarizing (never rely on third-hand summaries alone). Output a crisp, unvarnished audit in plain text:
1. **真子弹 (Load-Bearing Signals)**: Hard facts (`R0`), unit-economics mechanics (`R1`), and concrete touchpoints that directly serve the presenter's actual context.
2. **重度干扰噪音 (Cut Candidates)**: Material that belongs to a broader industry report rather than this decision (e.g., unrelated regions, legacy categories, generic macro indexes). Recommend **explicit removal** from the main stage.
3. **硬缺口与失配风险 (Missing Inputs)**: Missing internal baselines, margins, regulations, or markets. Never invent "helpful micro-experiments" or fake targets to fill empty cells—state missing gaps bluntly.

### Step 2 — Interactive Sparring (对话定主轴 — 必须停下等汇报人拍板)

**STOP here before writing any final outline or Render Prompt** (unless the presenter already locked all choices in advance). Ask **2–4 sharp decision questions** covering:
1. **唯一主轴选择**: Propose 2–3 mutually exclusive strategic theses grounded in Step 1's real asymmetry (never generic summaries).
2. **狠心砍材确认**: Ask explicitly whether the identified noise modules can be completely deleted from the main report.
3. **会议拍板动作**: Clarify the 1–2 exact decisions, approvals, or alignment items the audience must walk away with.
4. **呈现深浅边界**: Confirm whether the presenter wants a single-flow / shallow-spotlight executive brief (zero nested drawers or multi-tab mazes) vs. an interactive multi-view workbench.

### Step 3 — Naked Spine & 60/25/15 Weight Choreography (锁裸叙事主轴 + 调视觉权重)

Once the presenter answers Step 2, output the plain-text **Naked Spine** ordered strictly by the presenter's **argument causality** (never re-sorted by rendering chart types), paired with a **Visual Weight Budget**:

- **Avoid Two Opposite Traps**:
  - *Trap A (Encyclopedia / Box-Filling)*: Dumping every framework box (all 8 of 五看三定, all markets) with equal visual weight and defensive caveats everywhere.
  - *Trap B (Word-Report Reduction)*: Banning charts and flattening everything into plain prose and plain HTML tables ("低调却没有奢华").
- **Apply `60 / 25 / 15` Weight Allocation**:
  - **60% Hero Visual Stage (主视觉舞台 — 低调中的奢华)**: Pick **1** (at most 2) decisive relationship that plain text/tables cannot convey clearly; require the downstream renderer to craft a bespoke high-density visual centerpiece (e.g., strategic topology map, dual-rail value anatomy, mechanism cutaway, or single-layer spotlight focus).
  - **25% Supporting Proof (辅证)**: Compact analytical chart(s) directly backing the opening cut.
  - **15% Quiet Floor (静默基座)**: Deliberately stepped-back typography, whitespace, missing-baseline redlines, and `R0/R1/R2` boundaries that let the Hero Stage breathe.
- **Exclusion Blacklist (砍除清单)**: List every cut topic explicitly so downstream rendering cannot sneak them back in.

### Step 4 — Compile Render Prompt (生成高约束渲染指令)

Translate the confirmed Step 3 Naked Spine + Weight Budget into a self-contained, high-constraint **Render Prompt** (see `references/framework-audits.md` template) for `infograph-master` or any downstream presentation builder:
1. **Bypass free-form re-shuffling** (treat the prompt as a locked, unambiguous spec).
2. **Preserve exact narrative sequence** and headline assertions.
3. **Honor the `60/25/15` visual weight allocation** (invest craft & bespoke SVG/interaction in the Hero Stage; keep Quiet Floor purely typographic; ban multi-layer drawers/tab mazes unless explicitly requested).
4. **Keep `R0 / R1 / R2` honest** without letting defensive disclaimers drown the primary argument.
