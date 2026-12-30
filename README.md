# ruobin-ui-design

iPhoneで実際に動くUIを比べ、自分がどんな場面で何を好むのかを見つけるプロジェクトです。判断の根拠をPersonal Design Systemに残し、CodexやClaude Codeで再利用できるUI Design Agent Skillに育てます。

**操作版で5つの画面を比較できます。** 売上、タスク、AIチャット、記事、通知設定をそれぞれ3案で試します。画面下部のリンクからボタン比較と以前の履歴も開けます。[アプリのソース](apps/design-taste-lab/) ・ [操作手順](docs/taste-lab.md)

## 目的別の入口

- [調査5件の要点](research/README.md)と初回の比較候補を読む
- [ビジョン](docs/vision.md)で、発見したい好みと成功の基準を確認する
- [要件定義 初版](docs/requirements.md)で、確定した方針と検証案を区別する
- [構成と情報の流れ](docs/architecture.md)で、成果物の置き場所を確認する
- [意思決定記録](docs/decisions.md)で、判断の理由と保留事項を追う
- [ロードマップ](docs/roadmap.md)で、次の作業と完了条件を確認する

## 共同開発

GitHubを正本とします。CodexとClaude Codeは[共通作業ルール](AGENTS.md)を参照します。今回の要件整理と設計はChatGPT上のCodexが担当し、同じ会話で実装とテストまで引き継げます。Claude Codeとは実装とレビューを分担します。Geminiはリサーチに限定し、Antigravityは必要に応じて使います。
