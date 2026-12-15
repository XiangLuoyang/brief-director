# brief-director

**An upstream, zero-visual Agent Skill for auditing messy source materials, co-sharpening a single narrative spine with the presenter, and compiling `60/25/15` weight-choreographed render prompts.**

**先审材料、定主轴、调权重，再出图。** 一个刻意“不写 HTML、不画图”的上游汇报导演 Skill，专门解决 AI 做汇报看板时“样式丰富却抓不住重点、把汇报逻辑拆散、用精致排版替你跳过思考”的通病。

---

## Why `brief-director` Exists / 为什么要把“定主轴”独立出来？

When you hand raw spreadsheets, PDFs, and meeting notes straight to a visual/dashboard generator, two failure modes happen:

1. **Premature Visual Synthesis (过早视觉化反噬判断)**  
   AI turns every mismatched report and empty framework cell (五看三定, SWOT, GROW, 9-country matrices) into sleek interactive cards and caveats. The dashboard looks complete, yet the presenter loses the core decision thread.
2. **The Subtraction Trap vs. Weight Choreography (纯减法 ≠ 克制，调权重才是“低调奢华”)**  
   Merely banning charts turns a presentation into a plain Word document ("低调却没有奢华"). True executive craft comes from **allocating visual weight (`60% / 25% / 15%`)**: silence background caveats and baseline checklists on a quiet floor so the downstream visual engine (such as [Infograph](https://github.com/XiangLuoyang/Infograph)) can pour 60% of its craft into one unmistakable **Hero Visual Stage**.

---

## Four-Step Protocol / 四步工作流

1. **Step 1 — Material Audit (通读原件体检)**  
   Reads all raw sources end-to-end and splits material into **Load-Bearing Signals (真子弹)**, **Cut Candidates (重度噪音)**, and **Missing Inputs (硬缺口)** without fabricating filler.
2. **Step 2 — Interactive Sparring (对话定主轴 — 强制暂停门禁)**  
   Stops before writing any final brief and asks **2–4 sharp decision questions** so the presenter—not the AI—chooses the single thesis, confirms what to cut, and locks 1–2 meeting decisions.
3. **Step 3 — Naked Spine & `60/25/15` Weight Choreography (锁裸叙事 + 调视觉权重)**  
   - **60% Hero Visual Stage**: One decisive relationship worthy of bespoke infographic craft / spatial topology / single-layer spotlight.
   - **25% Supporting Proof**: Compact analytical chart(s) backing the opening thesis.
   - **15% Quiet Floor**: Restrained typographic redlines, missing-data checklists, and `R0/R1/R2` boundaries.
   - **Exclusion Blacklist**: Explicit list of cut topics banned from sneaking back into drawers or footnotes.
4. **Step 4 — Compile Render Prompt (生成高约束渲染指令)**  
   Outputs a copy-pasteable Render Prompt for `infograph-master` or any downstream slide/report engine (`references/framework-audits.md`).

---

## Repository Layout

```text
brief-director/
├── SKILL.md                        # Core 4-step zero-visual director protocol
├── references/
│   └── framework-audits.md         # Anti-box-filling rules (五看三定 / GROW / SWOT) & Render Prompt template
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

`npm run install:local` links `brief-director` into `~/.agents/skills`, `~/.claude/skills`, `~/.codex/skills`, and `~/.gemini/config/skills` (and detects local Antigravity T3 config directories if present).

---

## Pair with Downstream Visual Engines

- **With [Infograph](https://github.com/XiangLuoyang/Infograph)**: Run `brief-director` first to audit materials and lock your Render Prompt, then hand that prompt to `infograph-master` (which skips Phase 0 M1–M5 re-shuffling when given a locked `brief-director` spec).
- **With Slides / Docs**: Paste Step 3 (Naked Spine + Exclusion Blacklist) directly into your deck outline before designing any slide.

---

## License

Licensed under the [GNU General Public License v3.0](LICENSE) (`GPL-3.0-only`).
