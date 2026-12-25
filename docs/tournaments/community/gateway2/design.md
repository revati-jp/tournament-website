# 共通のデザインの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、複数のセクションで共有するもの（共通部品・色・フォント・寸法・ブレイクポイント・アニメーション）をまとめる。
1 つのセクションだけに関わる内容は、そのセクションのファイルに書く。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

## 共通部品

`components/ui/` に置く。

- `SectionTitle`: セクションの見出し（英語と日本語の 2 段）
- `SubHeading`: 小セクションの見出し（例: 「・出場資格」）
- `Panel`: 小セクションをまとめる、グランジを重ねた暗い背景
- `PillButton`: 両端が丸いボタン。リンク（`href`）か、ダイアログを開くボタン（`dialogId`）として使う。リンク先が未定（`undefined`）のあいだは押せない
- `InfoTable`: 項目名と内容を並べた表
- `KeyVisual`: 画面の高さいっぱいのキービジュアル。[Top セクション](./hero.md)と[エラーページ](./error.md)で使う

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

- 788px（全体共通の `pc` mixin と `sp` mixin）: [大会ルールの全文のダイアログ](./rules.md#大会ルールの全文のダイアログ)のレイアウトだけに使う
- 1024px（`styles/_mixin.scss` の `desktop` mixin と `mobile` mixin）: サイドバーの有無と、コンテンツのレイアウト
  - 788〜1023px には、縦向きのタブレットのほか、開いた折りたたみスマートフォンや横向きの大型スマートフォンが入る。サイドバーを出すとコンテンツが狭くなり、画面の高さも足りなくなるため、ドロワーメニューにする
- 1600px（`styles/_mixin.scss` の `wide` mixin）: これ以上の幅では、本文・表・ボタンを一回り大きくする

## アニメーション

- セクションの見出しは、画面に入ると下から浮かび上がり、続いて星が回りながら現れる（`components/ui/SectionTitle.astro`）
- 画面に入ったことの判定には、`utils/reveal.ts` を使う
- 動かす要素には `overflow-anchor: none` を付ける。付けないと、ブラウザがその要素をスクロール位置の基準に選び、画面が勝手に動くことがある（Firefox で確認）
- `prefers-reduced-motion: reduce` のときと、JavaScript が動かないときは、最初から表示しておく

## z-index

| z-index | エンティティ                 | パス                                                                                                                         |
| ------: | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
|      -1 | 小セクションの背景のグランジ | [`components/ui/Panel.astro>style>.panel::before`](../../../../src/tournaments/community/gateway2/components/ui/Panel.astro) |
