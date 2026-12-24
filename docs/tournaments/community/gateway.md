# REVATI Community CUP "Gateway" 仕様書

この大会のウェブサイトだけに当てはまる仕様をまとめる。
全大会で共通の仕様は[全体の仕様書](../../SPECIFICATION.md)を参照。

## 概要

- 名前: REVATI Community CUP "Gateway"
- コンセプト: 「まだ見ぬ才能に、輝きの場を」
- URL: https://tournament.revati.jp/community/gateway
- 大会フォルダ: `src/tournaments/community/gateway/`

以下に出てくるファイルのパスは、大会フォルダからの相対パス。

## サイトマップ

`/community/gateway` 配下のページ。

- `./` - **ホーム**: 大会の概要とエントリーフォームへの誘導、日程、ルールの要点、実況・解説、本戦に出場するチームの紹介（チーム名・選手の情報など）、ウォッチパーティー、スポンサー
- `schedules` - **大会スケジュールページ**: 大会のタイムスケジュール
- `regulations` - **大会ルールページ**: 大会ルールの詳細の紹介
- `watch-party` - **ウォッチパーティーページ**: ウォッチパーティーの紹介
- `sponsors` - **スポンサーページ**: スポンサー企業の紹介
- `404` - **404 ページ**
- `500` - **エラーページ**

## デザイン

Discord 上の資料を参照。

- カラーパレット（`styles/_color.scss`）
  - 青: `#1b44ad`（`$color-secondary`）
  - 黄: `#e4ff00`（`$color-primary`）
  - 背景: `#030305`（`$color-background`）
  - 文字: `#ffffff`（`$color-text`）
- フォント（`styles/_mixin.scss` の mixin を使用して指定）
  - Noto Sans JP (日本語メインフォント)
    - 太さ: デフォルト (400)
  - Zalando Sans Expanded (ヘッダー・フッターのナビゲーション用)
    - 太さ: 500
  - Sofia Sans Extra Condensed (その他見出し等で使用)
    - 太さ: 800, 900
- ブレイクポイント
  - 788px: PC とスマートフォンのレイアウトの切り替え（全大会共通）
  - 1490px: ヘッダーのナビゲーションとハンバーガーボタンの切り替え（`styles/_mixin.scss` の `hb` mixin と `not-hb` mixin。`utils/variables.ts` の `BREAKPOINT_HB` と連動しているので、変えるときは両方を直す）

## z-index

| z-index | エンティティ           | パス                                                                                                                                              |
| ------: | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
|     257 | コンテンツへ進むボタン | [`layouts/Layout.astro>style>.skip-link`](../../../src/tournaments/community/gateway/layouts/Layout.astro)                                        |
|     256 | ドロワーメニュー       | [`components/header/MobileDrawer.svelte>style>.drawer-overlay`](../../../src/tournaments/community/gateway/components/header/MobileDrawer.svelte) |
|     255 | ヘッダー               | [`components/header/Header.astro>style>header`](../../../src/tournaments/community/gateway/components/header/Header.astro)                        |
|       1 | メインビジュアル       | [`components/MainVisual.svelte>style>.overlay`](../../../src/tournaments/community/gateway/components/MainVisual.svelte)                          |
