# Codex 開発手順 (V23)
- 対象リポジトリ: clownnew2796-ship-it/arcana100。安定版 main。AGENTS.md を先に読む。
- Codex Cloud の環境作成画面で対象リポジトリを指定。Node.js 22または既存基準24、Python 3。アプリ実行にnpm installやビルドは不要。
- セットアップは原則追加不要。秘密情報・APIキーは登録しない。
- テスト: node scripts/test.cjs
- 静的サーバー: python3 -m http.server 8000 --directory dist
- ブラウザ検査を行う場合: python3 -m pip install playwright==1.57.0 ; python3 -m playwright install chromium ; python3 scripts/browser-smoke.py
- データ再抽出: node scripts/export-data.cjs（生成初期状態は合成・ランダム。意図しない差分を戻す）。
- 各変更は独立したブランチ・PR。既存機能維持、テスト結果、未解決事項を明記し、mainへの反映・公開は本人判断。新規素材はオリジナルまたは明示許諾済みのみ。
- Codex Cloudの環境そのものはGitHub連携から作成できないため、Codex画面で一度選択する。
