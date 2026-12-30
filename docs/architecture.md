# 構成と情報の流れ

ここでは成果物の責務を定義する。試作では下記の最小構成を使う。長期運用の構成は未決定。

## 想定する流れ

1. research/ の知見と design-system/inspirations/ の参考例から比較する要素を選ぶ。
2. apps/design-taste-lab/ で比較し、本人の回答と解釈を分ける。
3. design-system/preferences/ に好みの仮説と確認済みの判断を区別して整理する。
4. 確認済みの判断を、必要に応じて tokens/ の値、components/ の振る舞い、motion/ の動きの指針に反映する。いずれも design-system/ 配下に置く。
5. skills/design-taste-discovery/ は比較設計と評価の整理、skills/ruobin-ui-design/ は指針の適用を担う想定。evals/ で再現性を検証し、不一致を次の比較に戻す。

## 情報の管理

調査の公開用要約は [research](../research/README.md)、採否と理由は[意思決定記録](decisions.md)で管理する。D-005に従い、調査原文と共有URL、個人の評価履歴は公開しない。試作の保存先は端末内に限る。

## 操作版の構成

[初回の操作版](../apps/design-taste-lab/)はビルド不要のHTML、CSS、JavaScriptで動作する。下書きと完了履歴は同じブラウザのlocalStorageに保存する。外部同期やバックアップはない。以下は今後の比較候補。

## 技術候補

[初回比較案](taste-lab.md)は指で押したときに見える動きが対象。触覚の調整が必要になったら実行環境を見直す。

| 選択肢 | 利点 | 確認すること |
|---|---|---|
| Safari向け静的Web（TypeScript、CSS、Vite） | iPhoneでURLを開き比較。初回の動きと回答を小さく試せる | 連打時の動き、保存の継続性、動きを減らす設定 |
| SwiftUI | 触覚と動きを組み合わせる課題に向く | リモートビルド、署名、端末への配布方法 |

**提案**　先にWebで条件を確認する。Vercelはプレビュー候補。動作確認には使い捨てのデータを使い、評価を積み重ねるときは同じ専用URLを使う。ブラウザの保存領域はオリジンごとに分かれるため、ホスト名が変わると以前の記録を直接読めない。デプロイと公開範囲の変更は未実施。

## 評価の保存案

本人のiPhoneで使うことを優先し、履歴の増加時にIndexedDBを検討する。非公開同期は複数端末での利用や復旧の必要性が高まったら再検討する。

| 記録 | 保存内容 |
|---|---|
| 比較の条件 | 実験ID、版、日時、場面、提示順、A・Bと実際の設定の対応、動きの軽減設定 |
| 操作 | 案、試行順、押していた時間、途中の反転・取り消し |
| 本人の回答 | 場面ごとの選択、操作しづらさ、任意メモ、中断・完了の区別 |
| 振り返り | 次に試す候補、関連する評価ID。後から加える仮説は回答と別に記録 |

- 回答は外部送信せず、URL、アクセス解析、公開GitHub、AIへの入力に含めない。本人が共有する範囲は個別に選ぶ。
- 下書きは場面ごとに保存し、保存失敗時は画面の回答を保ったまま再試行できるようにする。版が変わったら前の下書きと混ぜない。
- 1件削除と全件削除は確認後に関連する操作記録も消す。サイトデータ消去などで端末内の記録は失われ得る。長期利用前に手動の書き出しと復元を検討する。初回版ではバックアップを保証しない。

### 仕様の参照先

[IndexedDBと同一オリジン](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) ・ [ブラウザの保存と消去](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) ・ [VercelのデプロイURL](https://vercel.com/docs/deployments/generated-urls) ・ [動きの軽減設定](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)
