# brief-director

从原始材料到高管汇报的纯文本设计。审查证据、检验战略假设，与汇报人确认关键判断，再把叙事骨架和视觉要求交给制作工具。

## 选择工作方式

按本次会议需要共同决定的事项选择。可直接用自然语言说明任务。

| 示例请求 | 工作方式 | 重点 |
|---|---|---|
| 从年度 BP 中只抽出渠道预算申请，准备专题汇报 | 专题决策 | 单主轴，默认全篇 60/25/15 |
| 比较几个市场的进入顺序和产品组合 | 战略规划 | 并行选择、依赖关系、资源取舍 |
| 用五分钟讲清年度 BP，供董事会整体审批 | 综合经营 | 核对目标、收益、资源与执行，摘要保留关键冲突 |

## 从材料到交付

1. 通读原件，区分事实、推导和假设。复杂任务先检查问题覆盖和反证，再区分主讲、必要支撑、备查与删除。
2. 与汇报人确认会改变决策的判断。专题围绕一个问题，复杂汇报保留多个相互关联的命题。
3. 编排标题和证据，从决策者视角复核。复杂任务在交接前确认章节或逐页骨架。若要求直接出稿，保留未决条件。
4. 按需生成 Render Prompt，交给 [Infograph](https://github.com/XiangLuoyang/Infograph) 或演示文稿制作工具。复杂汇报按章节需要分配篇幅，60/25/15 可用于局部。

详见 [主流程](SKILL.md)、[规划与经营审计](references/planning.md) 和 [框架审计与交接](references/framework-audits.md)。

## Install Locally / 本地安装

```bash
git clone https://github.com/XiangLuoyang/brief-director.git
cd brief-director
npm test
npm run install:local
```

`npm run install:local` links `brief-director` into `~/.agents/skills`, `~/.claude/skills`, `~/.codex/skills`, and `~/.gemini/config/skills` (and detects local Antigravity T3 config directories if present).

---

## License

Licensed under the [GNU General Public License v3.0](LICENSE) (`GPL-3.0-only`).
