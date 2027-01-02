# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**18-item pre-submission ethics checklist, structured advisory risk levels with safeguards, and Markdown/SARIF 2.1.0 export for DeepSeek Harness.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)]()

![dsh-irb real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-irb-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**2,934**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-irb)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run `irb_check` on `ethics-draft.md`, evaluate study risks with `irb_risk` for human survey participants, and list any missing required items.

## Overview

`dsh-irb` helps researchers assemble complete ethics/IRB application packages before committee submission. It screens draft text against an 18-item starter keyword checklist with character locators, evaluates 13 structured risk flags into an advisory risk level with concrete safeguards, records optional REP v1 evidence, and exports Markdown and SARIF 2.1.0 checklists.

## Quick Start

Install `dsh-research-core` and `dsh-irb` into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

Run `irb_check` on your ethics application (`.md`/`.txt`), evaluate study risk factors with `irb_risk`, and export a submission-ready Markdown + SARIF summary with `irb_export`.

**First-run chat prompt:** *"Run `irb_check` on `ethics-draft.md`, evaluate study risks with `irb_risk` for human survey participants, and list any missing required items."*

## Core Capabilities

- **18-Item Ethics Checklist (`irb_check`)**: Checks protocol title, PI/contact, purpose, design, participants/eligibility, recruitment, informed consent, assent for minors, risks, benefits, confidentiality/data protection, vulnerable groups, compensation, conflicts of interest, data retention, dissemination, animal ethics (3Rs), and biosafety/human samples.
- **Advisory Risk & Safeguard Mapping (`irb_risk`)**: Maps 13 structured flags (vulnerable groups, minors, prisoners, pregnancy, cognitive impairment, deception, sensitive topics, invasive procedures, biological samples, genetic data, human challenge, gene therapy, automated decisions) to an advisory risk level and required safeguards.
- **Markdown, SARIF 2.1.0 & REP v1 Export (`irb_export`)**: Combines item tables, advisory risk summaries, and safeguards into Markdown and SARIF 2.1.0; missing optional items are marked `skipped` (`not_applicable`), never `pass`.

## How It Works

![dsh-irb checklist and risk workflow](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` reads inline text or a local workspace file inside `workspaceRoot` and locates each of the 18 checklist items with character offsets.
2. `irb_risk` evaluates caller-supplied boolean risk flags and attaches specific safeguard recommendations.
3. `irb_export` renders the combined Markdown and SARIF 2.1.0 report, with optional REP v1 persistence.

## Commands, Tools & UI

| Tool | Purpose |
| --- | --- |
| `irb_check` | Checks 18 ethics-application items with character locators and gap advice |
| `irb_risk` | Computes an advisory risk level and concrete safeguards from 13 structured risk flags |
| `irb_export` | Exports item tables, risk tables, and safeguards as Markdown and SARIF 2.1.0 |

## Configuration

All 13 risk-flag safeguard mappings, `persist` privacy settings, character caps, and error codes are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Personal data notice**: With `persist: true` (default), checked application text is stored under `root` as REP evidence; set `persist: false` if your draft contains sensitive personal data that must not be stored.
- **Offline & read-only**: Never modifies application files, makes zero network requests, and treats application text strictly as data.
- **Starter checklist only**: Not an IRB/IACUC approval or legal advice; keyword presence does not judge ethical adequacy, and DOCX/PDF files should be converted to `.md`/`.txt` first (or extracted via `dsh-doc-anchor`).

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- /automd:compat -->

## Extensions & Advanced Usage

- **Pair with `dsh-dmp` and `dsh-dataset-card`**: Align confidentiality, retention, and de-identification statements across your ethics application, Data Management Plan, and Datasheet.

## FAQ

**Does `irb_risk` classify my study as exempt or minimal risk officially?**
No. The risk level is strictly advisory and must be confirmed by your institutional IRB/IACUC committee.

**Why are missing optional items marked `skipped` instead of `pass`?**
Marking absent optional items as `skipped` (`not_applicable`) keeps the audit trail honest rather than inflating pass counts.

## Ecosystem & Interoperability

`dsh-irb` integrates with `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn`, and `dsh-academic-workbench`. See all 99 plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
<!-- /automd:footer -->
