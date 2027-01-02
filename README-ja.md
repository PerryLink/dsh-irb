# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けの 18 項目提出前倫理チェックリスト、保護措置付き参考リスク評価、Markdown／SARIF 2.1.0 エクスポート。**

![dsh-irb ツール結果カード](docs/assets/dsh-irb-tool-card-2026-12-13.png)

### まず試してみる

> `ethics-draft.md` に `irb_check` を実行し、人対象アンケート調査について `irb_risk` でリスクを評価して、不足している必須項目を一覧表示して。

## 概要

`dsh-irb` は、倫理審査委員会（IRB）への提出前に申請資料の抜け漏れを点検するためのプラグインです。文字位置ロケーター付きの 18 項目スターターキーワードチェックリストで草案を確認し、13 の構造化リスクフラグから参考リスクレベルと具体的な保護措置を導出し、任意の REP v1 証跡保存および Markdown・SARIF 2.1.0 出力に対応します。

## クイックスタート

DeepSeek Harness プロファイルに `dsh-research-core` と `dsh-irb` をインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

倫理申請書草案（`.md`/`.txt`）に `irb_check` を実行し、`irb_risk` でリスク要因を評価、`irb_export` で Markdown + SARIF サマリーを出力します。

## 主な機能

- **18 項目倫理チェックリスト（`irb_check`）**：研究題目、研究責任者・連絡先、目的、設計、対象者・適格基準、リクルート、インフォームド・コンセント、未成年者のアセント、リスク、利益、守秘・データ保護、脆弱集団、謝礼、利益相反、データ保管、公開、動物倫理（3Rs）、バイオセーフティ・ヒト試料を点検します。
- **参考リスクと保護措置のマッピング（`irb_risk`）**：13 の構造化フラグ（脆弱集団、未成年、被収容者、妊娠、認知障害、欺瞞、機微トピック、侵襲的手技、生体試料、遺伝情報、ヒトチャレンジ試験、遺伝子治療、自動意思決定）を参考リスクレベルと必要な保護措置に対応付けます。
- **Markdown・SARIF 2.1.0・REP v1 出力（`irb_export`）**：チェック項目表、リスク要約、保護措置を出力します。欠落した任意項目は `pass` ではなく常に `skipped`（`not_applicable`）として記録されます。

## 動作の仕組み

![dsh-irb チェックリストとリスク評価フロー](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` がインライン文字列または `workspaceRoot` 内のローカルファイルを読み取り、18 項目の文字位置を特定します。
2. `irb_risk` が呼び出し側指定のブールリスクフラグを評価し、具体的な保護措置を付与します。
3. `irb_export` が Markdown と SARIF 2.1.0 レポートを生成し、任意で REP v1 証跡を保存します。

## コマンド・ツール・UI

| ツール | 用途 |
| --- | --- |
| `irb_check` | 文字ロケーターと補完助言付きで 18 の倫理申請項目を確認 |
| `irb_risk` | 13 の構造化リスクフラグから参考リスクレベルと保護措置を算出 |
| `irb_export` | 項目表・リスク表・保護措置を Markdown と SARIF 2.1.0 で出力 |

## 設定

13 のリスクフラグと保護措置の対応、`persist` プライバシー設定、文字数上限、エラーコードは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **個人データに関する注意**：`persist: true`（既定）の場合、点検対象テキストが `root` 配下に REP 証跡として保存されます。保存を避けたい機微な個人データを含む場合は `persist: false` に設定してください。
- **オフライン・読み取り専用**：申請ファイルを変更せず、ネットワーク通信も行わず、テキストを厳密にデータとして扱います。
- **スターターチェックリスト専用**：IRB／IACUC の承認や法的助言ではありません。キーワードの有無で倫理的妥当性は判断できません。DOCX／PDF は事前に `.md`/`.txt` へ変換（または `dsh-doc-anchor` で抽出）してください。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 既定モード対応）· Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · ライセンス: Apache-2.0

## 拡張と高度な使い方

- **`dsh-dmp`・`dsh-dataset-card` との連携**：倫理申請書、データ管理計画（DMP）、データシート間で守秘・保管・匿名化の記述を整合させます。

## よくある質問

**`irb_risk` は免除審査や最小リスクを公式に判定しますか？**
いいえ。リスクレベルはあくまで参考情報であり、所属機関の IRB／IACUC 委員会による確認が必要です。

**なぜ不足している任意項目が `pass` ではなく `skipped` になるのですか？**
未記載の任意項目を `skipped`（`not_applicable`）とすることで、合格件数の水増しを防ぎ監査記録の誠実さを保ちます。

## エコシステムと相互運用性

`dsh-irb` は `dsh-research-core`、`dsh-dmp`、`dsh-dataset-card`、`dsh-grant-cn`、`dsh-academic-workbench` と連携します。全プラグイン一覧は [docs/family.md](docs/family.md) をご覧ください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 License](LICENSE) の下で公開されています。コミュニティプラグインであり、DeepSeek とは公式な関係はありません。
