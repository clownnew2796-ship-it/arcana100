# ARCANA 100 — 百の遺物と星の塔

2026-12-31 JST。Sites v21 / `c8c2eff3b1412bbb5b849ef6a2a18a6bdf114983` を取得。
元Sitesは変更せず、V22でGitHubへの移行を完了。V23では開発基盤と検証を整備する。ゲームの公開・デプロイは未実施。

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

開発手順: docs/CODEX-SETUP.md。監査: docs/V23-AUDIT.md。自動デプロイ設定は含めていません。
