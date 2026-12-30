# 構成と情報の流れ

ここでは成果物の責務を定義する。実行環境やデータ形式は未定。

## 想定する流れ

1. research/ の知見と design-system/inspirations/ の参考例から比較する要素を選ぶ。
2. apps/design-taste-lab/ で比較し、本人の回答と解釈を分ける。
3. design-system/preferences/ に好みの仮説と確認済みの判断を区別して整理する。
4. 確認済みの判断を、必要に応じて tokens/ の値、components/ の振る舞い、motion/ の動きの指針に反映する。いずれも design-system/ 配下に置く。
5. skills/design-taste-discovery/ は比較設計と評価の整理、skills/ruobin-ui-design/ は指針の適用を担う想定。evals/ で再現性を検証し、不一致を次の比較に戻す。

## 情報の管理

調査原文は [research](../research/README.md)、採否と理由は[意思決定記録](decisions.md)で管理する。評価の保存先は未定。公開可能な情報と本人だけが扱う記録の境界を実装前に決める。
