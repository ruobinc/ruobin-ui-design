# ruobin-ui-design

iPhoneで実際に動くUIを比べ、自分がどんな場面で何を好むのかを見つけるプロジェクトです。判断の根拠をPersonal Design Systemに残し、CodexやClaude Codeで再利用できるUI Design Agent Skillに育てます。

**営業レポートの6案を比較できます。** 売上、注文数、客単価、日別推移、商品別構成を同じ条件で確認できます。過去の課題と履歴は画面下部から開けます。[アプリのソース](apps/design-taste-lab/) ・ [操作手順](docs/taste-lab.md)

## 現在地

[ruobin-ui-design v0.12.0](skills/ruobin-ui-design/SKILL.md) を収録しました。新規制作では調査、構図の描画比較、実装後の批評を行います。[比較手順](evals/velo.md)と[評価の扱い](skills/ruobin-ui-design/references/comparison.md)も参照してください。[Vélo](apps/velo/index.html) は架空のシェアサイクルの利用状況を4画面で比較するデザイン検証用の作例です。ローカルで `python3 -m http.server 8000 --bind 127.0.0.1 --directory apps/velo` を実行し、ブラウザで http://127.0.0.1:8000 を開きます。

導入時は `skills/ruobin-ui-design` をフォルダごと対象環境のスキル置き場にコピーします。既存版がある場合は先に差分を確認してください。リポジトリ直下で `python3 skills/ruobin-ui-design/scripts/taste.py --check` を実行すると設定と参照を検査できます。個人用の参考画像は配布していません。

## 目的別の入口

- [調査5件の要点](research/README.md)と初回の比較候補を読む
- [ビジョン](docs/vision.md)で、発見したい好みと成功の基準を確認する
- [要件定義 初版](docs/requirements.md)で、確定した方針と検証案を区別する
- [構成と情報の流れ](docs/architecture.md)で、成果物の置き場所を確認する
- [意思決定記録](docs/decisions.md)で、判断の理由と保留事項を追う
- [ロードマップ](docs/roadmap.md)で、次の作業と完了条件を確認する

## 共同開発

GitHubを正本とします。CodexとClaude Codeは[共通作業ルール](AGENTS.md)を参照します。今回の要件整理と設計はChatGPT上のCodexが担当し、同じ会話で実装とテストまで引き継げます。Claude Codeとは実装とレビューを分担します。Geminiはリサーチに限定し、Antigravityは必要に応じて使います。
