# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的 18 項提交前倫理申請清單、結構化參考風險等級與保障措施，以及 Markdown／SARIF 2.1.0 匯出。**

![dsh-irb 工具結果卡片](docs/assets/dsh-irb-tool-card-2026-12-13.png)

### 先試這一句

> 對 `ethics-draft.md` 執行 `irb_check`，針對人類問卷受試者以 `irb_risk` 評估研究風險，並列出所有缺漏的必填項目。

## 概述

`dsh-irb` 協助研究人員在提交倫理審查委員會前整理完整的倫理／IRB 申請材料。外掛以附帶字元定位的 18 項起步關鍵字清單檢查草稿，將 13 項結構化風險旗標映射為參考風險等級與具體保障措施，支援選用 REP v1 證據留痕並匯出 Markdown 與 SARIF 2.1.0 報告。

## 快速開始

在 DeepSeek Harness 設定檔中安裝 `dsh-research-core` 與 `dsh-irb`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

對倫理申請草稿（`.md`/`.txt`）執行 `irb_check`，使用 `irb_risk` 評估研究風險因子，並透過 `irb_export` 匯出 Markdown 與 SARIF 摘要。

## 核心能力

- **18 項倫理清單（`irb_check`）**：檢查方案標題、計畫主持人／聯絡方式、研究目的、研究設計、受試者／納入標準、招募方式、知情同意、未成年人同意、風險、受益、保密與資料保護、弱勢群體、補償、利益衝突、資料保存、成果公開、動物倫理（3Rs）及生物安全／人體樣本。
- **參考風險與保障措施映射（`irb_risk`）**：將 13 項結構化風險旗標（弱勢群體、未成年人、受刑人、懷孕、認知障礙、欺瞞、敏感議題、侵入性處置、生物樣本、基因資料、人體挑戰試驗、基因治療、自動化決策）對應至參考風險等級與必要保障措施。
- **Markdown、SARIF 2.1.0 與 REP v1 匯出（`irb_export`）**：整合清單表、風險摘要與保障建議；缺漏的選填項標記為 `skipped`（`not_applicable`），絕不虛標為 `pass`。

## 運作流程

![dsh-irb 清單與風險評估流程](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` 讀取內嵌文字或 `workspaceRoot` 內的本機檔案，並以字元偏移定位 18 項清單條目。
2. `irb_risk` 評估呼叫端提供的布林風險旗標並附加對應保障建議。
3. `irb_export` 輸出整合的 Markdown 與 SARIF 2.1.0 報告，並可選擇留存 REP v1 證據。

## 指令、工具與介面

| 工具 | 用途 |
| --- | --- |
| `irb_check` | 檢查 18 項倫理申請條目並提供字元定位與補齊建議 |
| `irb_risk` | 依據 13 項結構化風險旗標計算參考風險等級與保障措施 |
| `irb_export` | 將條目表、風險表與保障措施匯出為 Markdown 與 SARIF 2.1.0 |

## 設定

全部 13 項風險旗標對應保障措施、`persist` 隱私設定、字元上限與錯誤碼詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **個資提醒**：當 `persist: true`（預設）時，受檢申請文本會作為 REP 證據寫入 `root`；若草稿含敏感個人資料且不應留存，請設為 `persist: false`。
- **離線與唯讀**：絕不修改申請檔案、零網路請求，並將申請文本嚴格視為資料處理。
- **僅為起步清單**：不構成 IRB／IACUC 審查核准或法律意見；關鍵字存在不代表倫理充分性，DOCX／PDF 須先轉為 `.md`/`.txt`（或透過 `dsh-doc-anchor` 擷取）。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · 作業系統：Windows / macOS / Linux · 授權：Apache-2.0

## 擴充與進階用法

- **搭配 `dsh-dmp` 與 `dsh-dataset-card`**：在倫理申請書、資料管理計畫與資料集說明書之間對齊保密、保存與去識別化陳述。

## 常見問題

**`irb_risk` 會正式判定我的研究屬於免審或最低風險嗎？**
不會。風險等級僅供參考，須由所屬機構的 IRB／IACUC 委員會正式確認。

**為何缺漏的選填項會標記為 `skipped` 而非 `pass`？**
將未出現的選填項標記為 `skipped`（`not_applicable`）可維持稽核紀錄誠實，避免虛增通過數。

## 生態與互通

`dsh-irb` 可與 `dsh-research-core`、`dsh-dmp`、`dsh-dataset-card`、`dsh-grant-cn` 與 `dsh-academic-workbench` 搭配使用。完整外掛家族見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm build
```

採用 [Apache-2.0 License](LICENSE) 授權。社群外掛，與 DeepSeek 無官方隸屬關係。
