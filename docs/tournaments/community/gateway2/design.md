# 共通のデザインの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、複数のセクションで共有するもの（共通部品・色・フォント・寸法・ブレイクポイント・アニメーション）をまとめる。
1 つのセクションだけに関わる内容は、そのセクションのファイルに書く。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

## 共通部品

`components/ui/` に置く。

- `SectionTitle`: セクションの見出し（英語と日本語の 2 段）
- `SubHeading`: 小セクションの見出し（例: 「・出場資格」）
- `Panel`: 小セクションをまとめる、グランジを重ねた暗い背景
- `PillButton`: 両端が丸いボタン。リンク（`href`）か、ダイアログを開くボタン（`dialogId`）として使う。リンク先を `undefined` にすると（未定のときや、受付を終えたとき）、薄く表示され、押せなくなる
- `InfoTable`: 項目名と内容を並べた表
- `FadeIn`: 表や文章を包む入れ物。画面に入ると、中身がフェードインする（[アニメーション](#アニメーション)）
- `KeyVisual`: 画面の高さいっぱいのキービジュアル。[Top セクション](./hero.md)と[エラーページ](./error.md)で使う
- `FullScreenDialog`: [全画面のダイアログ](#全画面のダイアログ)

## 全画面のダイアログ

画面全体を覆うモーダルダイアログ（`components/ui/FullScreenDialog.astro`）。大会ルールの概要と、スポンサーなどの詳細に使う。

- スクロールするのは本文だけで、見出しと閉じるボタンは画面に固定する。閉じるボタンのほか、Esc キーでも閉じる
- PC レイアウトでは左から見出し・本文・閉じるボタンの順に並べ、モバイルレイアウトでは見出しと閉じるボタンの下に本文を置く
  - このレイアウトは 788px（全体共通の `pc` mixin と `sp` mixin）で切り替える。画面全体を使い、サイドバーの幅に左右されないため
- 見出しは英語で書く。`Cast` くらいの短い語なら `large`、`Regulations` や `Organizer` など長めの語なら `medium` にする。文字を拡大して入りきらないときは、閉じるボタンが画面の外に出ないように、単語の途中でも折り返す
- 閉じるボタンの真下、画面の下端に、続きがあることを示す矢印を置く（ボタンではない）。少しでも下にスクロールするとフェードアウトし、上に戻っても再表示しない。本文が画面に収まるときと、JavaScript が無効のときは表示しない
- 低解像度のピクセル風のワイプで開閉する（マスク画像は `utils/pixel-wipe.ts` で作る）
  - 開くときは右上（閉じるボタンのあたり）から左下へ斜めに現れ、閉じるときは左下から右上へ消える
  - ワイプの途中は、まだ見えないリンクを誤って押さないように、本文を押せないようにする
  - CSS だけで動かす。対応していないブラウザと、`prefers-reduced-motion: reduce` のときは、動きなしで切り替わる
- `Panel` の外に置く。`Panel` は重なりの範囲を区切るので、中に置くと、閉じるワイプの途中でほかの要素の下に隠れるブラウザがある

## カラーパレット

`styles/_color.scss` に定義する。

- アクセント: `#e4ff00`（`$color-accent`）
- 背景: `#002584`（`$color-background`）
- 淡背景（サイドバー・ボタン）: `#113dae`（`$color-pale-background`）
- 小セクションの背景: `#001447`（`$color-panel`）
- 濃い背景（タイムテーブル）: `#000c2b`（`$color-deep-background`）
- タイムテーブルの枠: `#1b44ad`（`$color-block`）
- 文字: `#ffffff`（`$color-text`）

## フォント

`styles/_mixin.scss` の mixin を使用して指定する。

- LINE Seed JP（日本語）
  - 太さ: Regular 400, Bold 700, ExtraBold 800（800 は、チームカードの背景の文字に使う文字だけを読み込む。全部読み込むと、全ページの HTML が約 95KB 増えるため）
- Funnel Display（英数字）
  - 太さ: Regular 400, Bold 700
- BBH Bogle（チームカードの背景の文字の英数字だけ）
  - 太さ: Regular 400
- 基本は和欧混植（`font-mixed-700` / `font-mixed-400`）。英数字を Funnel Display、日本語を LINE Seed JP で表示する
  - デザイン画像では文章中の英数字も LINE Seed JP だが、Funnel Display が正しい

## 寸法

`styles/_dimension.scss` に定義する。

- 本文・表・ボタンは、ブレイクポイントで段階的に切り替える（`mobile` / 指定なし / `wide`）。本文は 14px / 16px / 18px
- 見出しと、セクションの余白は、1024px 以上では `fluid()`（画面の幅に合わせてなめらかに変わる長さ）で、それより狭い幅では固定の値で指定する
- デザイン画像の寸法は実際の画面では大きすぎるため、そのまま使わず、一回り以上小さくする
- 文字との位置関係を保つもの（見出しの星や吹き出しなど）は em で指定する

## ブレイクポイント

- 788px（全体共通の `pc` mixin と `sp` mixin）: [全画面のダイアログ](#全画面のダイアログ)のレイアウトだけに使う
- 1024px（`styles/_mixin.scss` の `desktop` mixin と `mobile` mixin）: サイドバーの有無と、コンテンツのレイアウト
  - 788〜1023px には、縦向きのタブレットのほか、開いた折りたたみスマートフォンや横向きの大型スマートフォンが入る。サイドバーを出すとコンテンツが狭くなり、画面の高さも足りなくなるため、ドロワーメニューにする
- 1600px（`styles/_mixin.scss` の `wide` mixin）: これ以上の幅では、本文・表・ボタンを一回り大きくする

## アニメーション

- セクションの見出しは、画面に入ると下から浮かび上がり、続いて星が回りながら現れる（`components/ui/SectionTitle.astro`）
- 表と文章（Concept の本文、Regulations の表、Schedule のタイムテーブル、Players の案内、Contents の説明文）は、画面に入るとその場でフェードインする。読むものなので、位置は動かさない（`components/ui/FadeIn.astro`）
- 画面に入ったことの判定には、`utils/reveal.ts` を使う
- 位置を動かす要素には `overflow-anchor: none` を付ける（フェードインだけの要素には不要）。付けないと、ブラウザがその要素をスクロール位置の基準に選び、画面が勝手に動くことがある（Firefox で確認）
- `prefers-reduced-motion: reduce` のとき、JavaScript が動かないとき、印刷するときは、最初から表示しておく

## z-index

| z-index | エンティティ                                                                   | パス                                                                                                                                       |
| ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
|     101 | 全画面のダイアログ（閉じるワイプの途中で最前面の扱いでなくなるブラウザのため） | [`components/ui/FullScreenDialog.astro>style>dialog`](../../../../src/tournaments/community/gateway2/components/ui/FullScreenDialog.astro) |
|      -1 | 小セクションの背景のグランジ                                                   | [`components/ui/Panel.astro>style>.panel::before`](../../../../src/tournaments/community/gateway2/components/ui/Panel.astro)               |
