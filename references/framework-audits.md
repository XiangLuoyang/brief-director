# Management Framework Audits, Weight Choreography & Handoff Template

Load this reference during Step 1–4 of `brief-director` to prevent framework box-filling and compile the downstream Render Prompt.

## 1. Framework Hygiene Rules (Anti-Box-Filling)

| Framework | Common AI Failure Mode | Required `brief-director` Correction |
|---|---|---|
| **五看三定** | Turning "五看 + 三定" into 7–8 equal-sized interactive tabs filled with generic macro tables and "待录入" placeholders. | Treat 五看三定 as a **convergent funnel**, not 8 equal boxes. Merge weak background "看" into 1 concise calibration block; expose missing "看自己" as a compact baseline redline; spend visual weight on the 1–2 decisive "看→定" leaps. |
| **GROW** | Listing equal bullets under G / R / O / W with no tension between Goal and Reality. | Anchor visual weight on the **Goal–Reality gap** and the **trade-off among Options**; compress Will into 1 crisp decision bar. |
| **SWOT** | Four symmetric 2×2 boxes with 4 generic bullets each and no strategic synthesis. | Never stop at a 4-box inventory. Force the presenter to pick the **1–2 active intersections (SO / ST / WO / WT)** driving action; demote inactive factors to footnote or cut. |
| **渠道 / 区域规划** | Giving every country/region an identical card and inventing plausible-sounding pilot ideas for markets lacking data. | Group markets by **channel role / strategic tier** (e.g., Tier 1 Beachhead / Tier 2 Single-Lever / Tier 3 Control). Leave data-less markets explicitly blank (`暂留白`). |
| **项目复盘 / 述职** | Chronological activity log ("did A, did B, did C") disguised as insight. | Re-order around **Hypothesis vs. Actual Delta → Root Constraint → Next Resource Reallocation**. |

## 2. Weight Choreography Checklist ("低调奢华" vs. "Word 报告" vs. "百科迷宫")

Before locking Step 3, run this 3-point check on the visual budget:
1. **Hero Stage Test**: Is there ONE clear `60%` visual centerpiece that Word/PPT tables cannot easily express (e.g., spatial tier topology with policy rings, dual-rail GMV-vs-GP anatomy, mechanism flow)? If every section is plain text + simple HTML table, upgrade the core decision section into the Hero Stage.
2. **Noise Silence Test**: Are supporting caveats, missing-data checklists, and `R0/R1/R2` boundaries pushed to the `15%` Quiet Floor so they never compete visually with the Hero Stage?
3. **Single-Layer Restraint**: If interaction is used (segmented toggles, sliders, entity spotlight), does every essential conclusion remain 100% readable **before clicking anything**, with zero nested slide-out drawers or multi-page tab mazes?

## 3. High-Constraint Render Prompt Template (For `infograph-master` or Downstream Builders)

Output this structure cleanly in Step 4 so the user (or next agent turn) can pass it verbatim downstream:

```text
请根据以下【已锁死叙事主轴与 60/25/15 视觉权重预算】生成单文件离线 HTML 汇报（跳过 Phase 0 自由拆解重排，不要按渲染模态打散顺序，不要恢复多级 Tab 或滑出式抽屉）。

【汇报定位与审美基调】
- 受众与场景：<例如：向区域业务与渠道管理层作决策汇报，一滑到底可投影讲解>
- 视觉世界与克制准则：选用 `<tufte-unigrid | ft-editorial | braun-instrument 等>` 出版物级克制风格；全页遵循 **60% 主视觉舞台 + 25% 辅证 + 15% 静默基座** 的视觉权重配比——绝不做“满屏均等卡片”，也不退化成“只有文字与普通表格的 Word 排版”。
- 交互原则：首屏与全页核心结论必须静态可读；仅允许单层 Spotlight 聚焦或轻量 R2 参数试算，严禁隐藏核心内容或嵌套多层下钻。

【页眉总论断（Verdict-First）】
- 标题：<一句话主标题 + 副标题>
- 核心论断：<1–2 句结论>
- 会议拍板摘要条：<最多 2–3 条本次会议要批准的事项>

【章节结构与视觉权重分配】
1. [25% 辅证] <板块 01 标题与核心断言>
   - 核心文字要点（严控字数）：<...>
   - 视觉形式：<紧凑精确图表，如非零基线斜率图 / 双轨价值解剖图 + R2 试算（如适用）>
   - 边界标注：<例如剥离声明>

2. [60% 主视觉舞台 — 低调中的奢华] <板块 02/03 核心决策舞台标题>
   - 核心主张：<为什么这一幕需要高工艺信息图而非普通表格>
   - 定制信息图规格：<明确空间坐标轴/梯队分区/图形语义/警示编码（如政策红圈）/单层 Spotlight 对齐清单>
   - 要求：全部文字与图形必须在桌面端与移动端零遮挡、零溢出，通过严格对比度与视觉巡检。

3. [15% 静默基座] <板块 04 标题（如缺口红线 / 执行前提）>
   - 视觉形式：纯排版极简多栏清单 + 页脚 `R0 / R1 / R2` 口径声明（刻意退后，衬托主舞台）。

【强制砍除黑名单（严禁写入正文、附注或抽屉）】
- ❌ <明确列出 Step 3 确认删掉的噪音项 1>
- ❌ <噪音项 2>
- ❌ <禁止 AI 脑补无依据的国家/象限试点动作>
```
