# dsh-irb

**面向科研伦理申请的 18 项提交前关键词清单、结构化参考风险等级与保障措施映射，以及 Markdown / SARIF 2.1.0 导出工具。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[English](README-en.md)

![dsh-irb 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-irb-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**2,934**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-irb)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-irb` 帮助研究者在提交伦理委员会（IRB/IACUC）审查前完成申请材料自查。它按 18 项起步关键词清单扫描申请草稿并标注字符位置，根据 13 类结构化风险因子给出参考风险等级与对应保障措施，支持写入 REP v1 证据库并导出 Markdown 与 SARIF 2.1.0 清单。

## 快速上手

在 DeepSeek Harness 配置中安装核心协议与本插件：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

对伦理申请文本（`.md`/`.txt`）调用 `irb_check` 检查核心陈述覆盖情况，使用 `irb_risk` 评估研究风险因子与保障建议，最后用 `irb_export` 导出 Markdown 与 SARIF 2.1.0 报告。

**首跑对话示例**：*「用 `irb_check` 检查 `ethics-draft.md` 的 18 项伦理清单，并用 `irb_risk` 评估人类问卷研究的风险等级与保障建议，列出缺失的必填项。」*

## 核心能力

- **18 项伦理申请清单（`irb_check`）**：核查方案标题、PI/联系方式、研究目的、设计、受试者/纳入标准、招募、知情同意、未成年人同意、风险、受益、保密与数据保护、弱势群体、补偿、利益冲突、数据保存、成果传播、动物伦理（3Rs）与生物安全/人类样本。
- **参考风险等级与保障措施（`irb_risk`）**：覆盖弱势群体、未成年人、在押人员、孕妇/胎儿、认知障碍、隐瞒/欺骗设计、敏感议题、侵入性操作、生物样本、遗传数据、人体挑战试验、基因治疗与自动化决策共 13 项因子，输出参考风险等级及对应保障措施。
- **Markdown、SARIF 2.1.0 与 REP v1 导出（`irb_export`）**：整合条目表、风险表与保障措施；缺失的可选项明确记为 `skipped`（`not_applicable`），绝不伪装为 `pass`。

## 工作原理

![dsh-irb 伦理清单与风险评估流程图](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` 在 `workspaceRoot` 安全边界内读取文本，按 18 项清单定位已有陈述并列出缺失核心项的补充建议。
2. `irb_risk` 根据调用方提供的结构化风险标记生成参考风险等级与保障清单。
3. `irb_export` 汇总输出 Markdown 与 SARIF 2.1.0 报告，并按配置留存 REP v1 证据。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `irb_check` | 核查 18 项伦理申请清单条目，输出字符位置与缺项建议 |
| `irb_risk` | 根据 13 项结构化风险因子输出参考风险等级与对应保障措施 |
| `irb_export` | 导出含条目表、风险表与保障措施的 Markdown 与 SARIF 2.1.0 报告 |

## 配置

13 项风险因子保障映射表、`persist` 隐私开关、字符上限与错误码详情，请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **个人数据留痕提示**：默认 `persist: true` 会将已检文本作为 REP 证据存入 `root`；若申请书含敏感个人数据且不应落盘，请显式设置 `persist: false`。
- **纯离线只读**：不修改原文件、不发起网络请求，且将申请文本严格视为数据而非可执行指令。
- **起步清单边界**：不替代伦理委员会正式审批或法律意见；关键词命中不代表论证充分；DOCX/PDF 请先转为 `.md`/`.txt`（PDF 可用 `dsh-doc-anchor` 提取）。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **联动 `dsh-dmp` 与 `dsh-dataset-card`**：确保伦理申请中的隐私保密、数据保存期限与脱敏承诺和数据管理计划（DMP）、数据集卡片完全一致。

## FAQ

**`irb_risk` 的结果能否直接作为机构伦理豁免或最小风险认定？**
不能。工具输出的仅为参考性风险等级，最终分级须由所在机构伦理委员会确认。

**为什么缺失的可选条目被标为 `skipped` 而不是 `pass`？**
将不适用或缺失的可选项记为 `skipped`（`not_applicable`）可以避免虚增通过率，保持审计记录真实透明。

## 生态与互操作

`dsh-irb` 与 `dsh-research-core`、`dsh-dmp`、`dsh-dataset-card`、`dsh-grant-cn` 及 `dsh-academic-workbench` 协同使用。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
