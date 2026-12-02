# 仕様書

## 概要

- 名前:
  - `/community`: REVATI Community CUP
- URL: https://tournament.revati.jp
- リポジトリ:
  - 開発 (Private): https://github.com/revati-jp/tournament-website-dev
  - ミラー (Public): https://github.com/revati-jp/tournament-website
- 対応言語: 日本語のみ

## サイトマップ

- `licenses` - **ライセンス情報ページ**
- `/`: 最新の大会のホームにリダイレクト
  （ディレクトリ構造を再現してのリダイレクトは特に行わず、無効なページは404に）
- `/<tournament-type>` - **大会種類ディレクトリ**: "community" のように大会種類を分ける
  （ルートのような感じで、その大会種類の最新の大会のホームにリダイレクト）
  - `/<tournament>` - **各大会ウェブサイト**: "gateway" や "vol2" のような各大会のウェブサイト
    - `./` - **ホーム**: 大会の基本的な情報（名前、日程、ルール、開催地、お問い合わせ、チケット URL への誘導など）
    - `schedules` - **大会スケジュールページ**: 大会のタイムスケジュール
    - `regulations` - **大会ルールページ**: 大会ルールの詳細の紹介
    - `teams` - **チーム紹介ページ**: 予選を突破したチームの紹介（チーム名・選手の情報など）
    - `sponsors` - **スポンサーページ**: スポンサー企業の紹介
    - `404` - **404 ページ**: 大会サイト内の存在しないパスで表示
    - `500` - **エラーページ**: サーバー内部でエラーが発生したときに表示

※404 ページとエラーページは大会ごとに用意する。大会サイト外のパスでは、最新の大会のものを表示する。

- 本番環境: Worker（`worker/main.ts`）が、404 ページとエラーページの両方を振り分ける。
- 開発サーバー: ミドルウェア（`src/middleware.ts`）が、404 ページだけを振り分ける。
  ページの描画で例外が起きたときは Astro 標準のエラー画面になるため、エラーページの配信は `wrangler dev` で確認する。
- Worker を通さないパス（`/_astro/*` と `/images/*`）と `astro preview`: ビルド時に最新の大会の 404 ページをルートの `404.html` として複製し（`astro.config.mjs`）、それを表示する。

※古い大会のウェブページからの自動リダイレクトは行わない。[後述](#その他要件)の通り軽い誘導は行う。

## ディレクトリ構造（主要）

```
├── astro.config.mjs
├── docs
│   └── SPECIFICATION.md
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── public — 静的ファイル
├── scripts — ビルドやデプロイ用のスクリプト
├── src
│   ├── assets
│   ├── components — 再利用可能な汎用コンポーネント
│   │   └── icons — アイコンコンポーネント
│   ├── constants
│   │   └── tournaments.ts — 大会の情報や関連するユーティリティを定義
│   ├── layouts
│   │   └── BaseLayout.astro — 全大会サイト共通のレイアウト
│   ├── middleware.ts — 開発サーバーで大会ごとの 404 ページを表示
│   ├── pages
│   │   ├── community ― 大会種類 "Community CUP" のディレクトリ
│   │   │   └── gateway ― Community CUP の大会 "Gateway" のページ
│   │   └── index.astro — 最新の大会ホームへリダイレクト
│   ├── styles — 全体共通の SCSS
│   ├── tournaments — 大会専用のファイル（ページと favicon 以外）
│   │   └── community
│   │       └── gateway
│   │           ├── assets
│   │           ├── components
│   │           ├── constants
│   │           │   └── tournament.ts — 大会の情報とルートパス（`BASE_PATH`）
│   │           ├── layouts
│   │           │   └── Layout.astro — 大会のレイアウト
│   │           ├── styles — 大会専用の SCSS（`_index.scss` を `@use` する）
│   │           ├── types
│   │           └── utils
│   ├── types
│   └── utils
├── worker
│   └── main.ts — Cloudflare Worker のエントリーポイント
├── vite.config.ts — Vite+ のツールチェーン設定（整形など）
├── svelte.config.js
├── tsconfig.json
└── wrangler.jsonc
```

※ 各大会ウェブサイト専用のファイルは、次の 3 か所に置く。

- `src/tournaments/<tournament-type>/<tournament>/`: ページと favicon 以外のすべて
- `src/pages/<tournament-type>/<tournament>/`: ページ
- `public/images/<tournament-type>/<tournament>/`: favicon

`src/assets/` や `src/components/` などの直下には、全大会で共通のものだけを置く。

## 使用技術

- pnpm
- Astro v6
  - Svelte（インテグレーション）
  - SCSS
  - TypeScript

## デザイン

Discord 上の資料を参照。

- カラーパレット
  - 青: `#1b44ad`
  - 黄: `#e4ff00`
- フォント（mixin を使用して指定）
  - Noto Sans JP (日本語メインフォント)
    - 太さ: デフォルト (400)
  - Zalando Sans Expanded (ヘッダー・フッターのナビゲーション用)
    - 太さ: 500
  - Sofia Sans Extra Condensed (その他見出し等で使用)
    - 太さ: 800, 900
- ブレイクポイント: 788px（従来通り）

## 運用

- ブランチ
  - `main`: 開発
  - `feat/*`, `fix/*`: トピック
  - `production`: プロダクション
- 整形等: Vite+（Oxfmt）+ ESLint
- デプロイ: Cloudflare Workers
- バージョニング: 無し

## その他要件

- 古い大会のページを開いている時は、ページ上部あたりに「最新の大会の特設サイトはこちら」的なことが出るように

## z-index

| z-index | エンティティ           | パス                                                                                                                                                                          |
| ------: | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     257 | コンテンツへ進むボタン | [`src/tournaments/community/gateway/layouts/Layout.astro>style>.skip-link`](../src/tournaments/community/gateway/layouts/Layout.astro)                                        |
|     256 | ドロワーメニュー       | [`src/tournaments/community/gateway/components/header/MobileDrawer.svelte>style>.drawer-overlay`](../src/tournaments/community/gateway/components/header/MobileDrawer.svelte) |
|     255 | ヘッダー               | [`src/tournaments/community/gateway/components/header/Header.astro>style>header`](../src/tournaments/community/gateway/components/header/Header.astro)                        |
|       1 | メインビジュアル       | [`src/tournaments/community/gateway/components/MainVisual.svelte>style>.overlay`](../src/tournaments/community/gateway/components/MainVisual.svelte)                          |

## CSS 変数

|        変数名 | 説明                                              | 使用可能範囲                                                                                                                          |
| ------------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `--max-vh001` | アドレスバー等を考慮した最大ビューポート高さの 1% | [`src/tournaments/community/gateway/components/MainVisual.svelte`](../src/tournaments/community/gateway/components/MainVisual.svelte) |
