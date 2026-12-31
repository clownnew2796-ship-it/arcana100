# ARCANA 100 移行準備版

2026-12-31 JST。Sites v21 / `c8c2eff3b1412bbb5b849ef6a2a18a6bdf114983` を取得。
元サイトのファイル・公開設定・セーブデータを変更していません。GitHubへの送信、公開、課金は行っていません。

## 起動

Python 3 がある環境でリポジトリ直下から `python3 -m http.server 8000 --directory dist` を実行し、http://localhost:8000 を開く。
ゲームの実行にはNode.js、npm、ビルド、データベースは不要。Node.jsはテスト・データ抽出のみに使用。

- `dist/`：元ソースそのまま。名称はdistだが、実体は編集可能なHTML/CSS/JS。
- `tests/`：既存テスト17本。
- `data/`：最終スクリプト読込後のカード・人物・イベント等のJSON。参照用。現在ゲームはこのJSONを読み込まずJS内データを使う。
- `scripts/`：テストとデータ抽出。`node scripts/test.cjs` / `node scripts/export-data.cjs`。
- `docs/migration/`：移行調査、ルール、保存構造、素材分類、履歴、検証結果。
- `.openai/hosting.json`：元Sitesとの対応記録。GitHub Pagesの設定ではない。
- `AGENTS.md`：Codex向け作業規則。

Git履歴を含む復元方法は同梱のHANDOFF.md参照。自動デプロイ設定は含めていません。
