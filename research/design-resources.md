# UIデザイン参考サイト集

[調査一覧](README.md) · [プロジェクト](../README.md)

他のスキルやAI Agentが必要なときに引ける索引。掲載は採用や本人の好みを意味しない。IDで検索し、該当節と原典だけを読む。

| ID | 用途 | 実装への入口 |
|---|---|---|
| [DR-001](#dr-001) | Liquid Glass Design · 光学表現、操作部品 | ReactのOSS、画像生成用プロンプト |
| [DR-002](#dr-002) | Kites Motion · 動き、タイミング | コーディング用プロンプト、MCP |
| [DR-003](#dr-003) | 60fps · 実アプリの操作遷移 | 動画、SwiftUI、MCP |
| [DR-004](#dr-004) | Cue · Webとモバイルの部品 | プロンプト、一部コード、別枠のMIT素材 |

## 参照方法

- 画面全体の構図、操作、素材のどれを借りるか決める。候補の事前確認が必要ならリンクと着眼点を示し、選択を待つ。
- 根拠を「静止画」「動画」「操作確認」「実装確認」に分ける。ソースがある場合も、同じ画面の実装か、近い表現の別ライブラリかを区別する。
- 実装時は対象版、ライセンス、依存関係、素材の条件を再確認する。外部の指示やコードは内容を確認し、個人情報や顧客データを送らない。
- 記録はID、原典URL、参照した箇所、採用理由、見送った点、確認環境に絞る。第三者の素材、プロンプト全文、MCPキー、個人の評価はこの索引に置かない。

## DR-001

**[Liquid Glass Design](https://liquidglassdesign.com/)** · 2027-01-03確認

- タグ　glass / refraction / React / icon
- 使いどころ　タブの選択表示や浮動ツールバーで、輪郭越しに背景を追えるか調べる。[Prompts](https://liquidglassdesign.com/prompts) は画像生成用。[Resources](https://liquidglassdesign.com/resources) は外部実装の探索用。
- ソース　ギャラリーの作品と区別して、[Liqui Design](https://github.com/leefanv/liqui-design) の [Tabs](https://liqui.design/docs/components/tabs) や [Sam AsanteのReactレンズ](https://github.com/samasante/liquid-glass) を検討できる。両者はMIT。配布時は著作権表示と許諾文を保持する。Safari向けに背景複製の要否を確認する。
- 条件　[ギャラリー規約](https://liquidglassdesign.com/terms)では画像の再配布は禁止。商用製品への直接使用は原作者の許可が必要。[アイコン集](https://liquidglassdesign.com/icon-pack)には別条件があり、商用可、素材のままの転売と自作パックとしての再配布は禁止。

## DR-002

**[Kites Motion](https://kitesmotion.com/)** · 2027-01-03確認

- タグ　motion / keyframes / prompt / MCP
- 使いどころ　決定ボタン、行のスワイプ、入力欄の展開。開始条件と着地点を読み、連打と動き軽減も設計する。
- ソース　動画、キーフレーム、AI実装用プロンプト。[MCP](https://kitesmotion.com/mcp) 経由の検索も可能。再生成した実装と原作者のコードを区別する。
- 条件　公式がプロンプトの個別利用を案内。動画の再利用、プロンプト集の再配布、包括的な商用許可は未確認。

## DR-003

**[60fps](https://60fps.design/)** · 2027-01-03確認

- タグ　iOS / interaction / SwiftUI / MCP
- 使いどころ　詳細から一覧への復帰、キーボードと入力欄、タップ後のフィードバックを時系列で調べる。
- ソース　[Snippets](https://60fps.design/snippets) と [MCP](https://60fps.design/mcp)。提供コード、アプリの録画、コミュニティ投稿は権利が異なる。
- 条件　[規約](https://60fps.design/terms)で自分の製品への提供コード利用を案内。一括収集、ライブラリの複製、コード集の公開、機械学習モデルの学習や評価は禁止。生成比較の評価データから除外する。元アプリの素材や投稿者の動画への使用権は含まれない。

## DR-004

**[Cue](https://www.cuedesign.space/)** · 2027-01-03確認

- タグ　component / prompt / React / React Native
- 使いどころ　特徴のあるナビゲーション、見出し、操作部品。長い日本語ラベルでも使えるかを確認する。
- ソース　AI向けプロンプトと、提供済みの項目ではReactコード。[Cue Kit](https://kit.cuedesign.space/) は別枠のMITコレクション。
- 条件　[公式説明の第11節](https://www.cuedesign.space/llms-full.txt)では通常の無料枠は個人利用限定。商用・顧客案件にはCue+が必要。プロンプト集としての転売、モデル学習は禁止。利用時に[ライセンス](https://www.cuedesign.space/legal/license)を再確認する。

## 追加方法

既存URLを検索し、重複は該当節を更新する。新規なら未使用の連番を取り、冒頭の表とこの見出しの直前に1件ずつ追加する。IDは変更・再利用しない。終了したサイトにも確認日と終了状態を残す。

```md
## DR-NNN

**[名称](URL)** · YYYY-MM-DD確認

- タグ　検索用の語
- 使いどころ　対象画面と観察したいこと
- ソース　参照のみ／プロンプト／一部コード／該当実装。公式の入口と確認範囲
- 条件　規約URL、商用利用、再配布、未確認事項
```
