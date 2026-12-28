# 仕様書

全大会のウェブサイトでの共通の仕様をまとめている。
大会ごとに異なる仕様（ページ構成、デザイン、z-index など）は、[各大会の仕様書](#各大会の仕様書)に書く。

## 概要

- URL: https://tournament.revati.jp
- リポジトリ:
  - 開発 (Private): https://github.com/revati-jp/tournament-website-dev
  - ミラー (Public): https://github.com/revati-jp/tournament-website
- 対応言語: 日本語のみ

## サイトマップ

- `/licenses` - **ライセンス情報ページ**
- `/`: 最新の大会のホームにリダイレクト
  （ディレクトリ構造を再現してのリダイレクトは特に行わず、無効なページは404に）
- `/<大会種類>` - **大会種類ディレクトリ**: "community" のように大会種類を分ける
  （ルートのような感じで、その大会種類の最新の大会のホームにリダイレクト）
  - `/<大会>` - **各大会ウェブサイト**: "gateway" や "vol2" のような各大会のウェブサイト
    - `./` - **ホーム**: 大会の基本的な情報
    - `404` - **404 ページ**: 大会サイト内の存在しないパスで表示
    - `500` - **エラーページ**: サーバー内部でエラーが発生したときに表示

※どの大会にも、ホーム・404 ページ・エラーページの 3 つを用意する。それ以外のページは大会ごとに決め、[各大会の仕様書](#各大会の仕様書)に書く。

※大会サイト外のパスでは、最新の大会の 404 ページとエラーページを表示する。

- 本番環境: Worker（`worker/main.ts`）が、404 ページとエラーページの両方を振り分ける。
- 開発サーバー: ミドルウェア（`src/middleware.ts`）が、404 ページだけを振り分ける。
  ページの描画で例外が起きたときは Astro 標準のエラー画面になるため、エラーページの配信は `wrangler dev` で確認する。
- Worker を通さないパス（`/_astro/*` と `/images/*`）と `astro preview`: 最新の大会の 404 ページをルートの `404.html` としても出力し（`astro.config.mjs`）、それを表示する。

※古い大会のウェブページからの自動リダイレクトは行わない。[後述](#その他要件)の通り軽い誘導は行う。

## ディレクトリ構造（主要）

```
├── astro.config.mjs
├── docs
│   ├── SPECIFICATION.md — 全体の仕様書
│   └── tournaments — 各大会の仕様書
│       └── community
│           ├── gateway.md
│           ├── gateway2.md
│           └── gateway2 — gateway2.md から分けた、セクションごとの仕様
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── public — 静的ファイル
│   └── _headers — 静的ファイルに付けるレスポンスヘッダー（フォントのキャッシュ）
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
│   │   │   ├── gateway ― Community CUP の大会 "Gateway" のページ
│   │   │   └── gateway2 ― Community CUP の大会 "GATEWAY" #2 のページ
│   │   └── index.astro — 最新の大会ホームへリダイレクト
│   ├── styles — 全体共通の SCSS
│   ├── tournaments — 大会専用のファイル（ページ・favicon・仕様書以外）
│   │   └── community
│   │       ├── gateway
│   │       │   ├── assets
│   │       │   ├── components
│   │       │   ├── constants
│   │       │   │   └── tournament.ts — 大会の情報とルートパス（`BASE_PATH`）
│   │       │   ├── layouts
│   │       │   │   └── Layout.astro — 大会のレイアウト
│   │       │   ├── styles — 大会専用の SCSS（`_index.scss` を `@use` する）
│   │       │   ├── types
│   │       │   └── utils
│   │       └── gateway2 — 中の構成は gateway と同じ
│   ├── types
│   └── utils
├── worker
│   └── main.ts — Cloudflare Worker のエントリーポイント
├── vite.config.ts — Vite+ のツールチェーン設定（整形など）
├── vitest.config.ts — ユニットテストの設定
├── svelte.config.js
├── tsconfig.json
└── wrangler.jsonc
```

※ 各大会ウェブサイト専用のファイルは、次の 4 か所に置く。

- `src/tournaments/<大会種類>/<大会>/`: ページ・favicon・仕様書以外のすべて
- `src/pages/<大会種類>/<大会>/`: ページ
- `public/images/<大会種類>/<大会>/`: favicon
- `docs/tournaments/<大会種類>/<大会>.md`: 仕様書（長くなるときは、`docs/tournaments/<大会種類>/<大会>/` にセクションごとのファイルを置いて分ける）

`src/assets/` や `src/components/` などの直下には、全大会で共通のものだけを置く。

## 使用技術

- pnpm
- Astro v7
  - Svelte（インテグレーション）
  - SCSS
  - TypeScript

## デザイン

デザインは大会ごとに決め、[各大会の仕様書](#各大会の仕様書)に書く。全大会で共通なのは次の点だけ。

- カラーパレット: 全体共通の色は現時点で無し（追加するときは `src/styles/_color.scss` に定義する）
- フォント
  - 使う書体と太さは、どの大会のものも `astro.config.mjs` の `fonts` に登録する
  - `<Font>` での読み込みは各大会のレイアウトに、指定に使う mixin は各大会の `styles/_mixin.scss` に書く
- ブレイクポイント: 788px（従来通り。`src/styles/_mixin.scss` の `pc` mixin と `sp` mixin）

## 運用

- ブランチ
  - `main`: 開発
  - `<type>/*`: トピック（`<type>` は Conventional Commits の type。例: `feat/*`、`fix/*`、`refactor/*`）
  - `production`: プロダクション
    - `production` へのマージは本番環境への適用を意味する
- 整形等: Vite+（Oxfmt）+ ESLint
- ユニットテスト: Vite+（Vitest）
- デプロイ: Cloudflare Workers
- バージョニング: 無し

## その他要件

- 終了済みの大会のページでは、ページ上部の案内バーに「この大会は終了しました。」と表示する
  - 案内バー（`src/components/TournamentAnnouncementBar.astro`）は、各大会のレイアウトに配置する
  - 同じ大会種類により新しい大会があれば、開催前・開催中・終了後を問わず、その種類の最新の大会の特設サイトへ誘導する
    （案内文は最新の大会の開催状況に応じて「次回大会の特設サイトはこちら」「現在開催中の大会はこちら」「最新の大会の特設サイトはこちら」を出し分ける）
  - 大会は特設サイトの公開と同時に `src/constants/tournaments.ts` の `TOURNAMENTS` の先頭へ追加する（先頭の大会を最新として扱う。追加した時点で案内バーからリンクされる）
- 複数の大会のウェブサイトが、同じ時期に並行して現役になる（告知中や開催中の期間が重なる）ことはない（大会種類が同じかどうかを問わない）
  - 根拠: https://discord.com/channels/1001840634119852072/1026842311994376312/1569659664847732818

## z-index

大会専用のファイルで使う z-index の一覧は、[各大会の仕様書](#各大会の仕様書)に書く（大会どうしの値は競合しないため）。

全大会で共通のコンポーネント（`src/components/` など）で使う場合は、次の表に書く。
共通のコンポーネントは各大会のページの中に表示されるので、値を決めるときは次の表と各大会の一覧の両方を確認する。

| z-index | エンティティ | パス |
| ------: | ------------ | ---- |

## CSS 変数

| 変数名 | 説明 | 使用可能範囲 |
| -----: | ---- | ------------ |

## 各大会の仕様書

大会ごとに異なる仕様は、`docs/tournaments/<大会種類>/<大会>.md` に書く。

- [REVATI Community CUP "Gateway"](./tournaments/community/gateway.md)
- [REVATI Community CUP "GATEWAY" #2](./tournaments/community/gateway2.md)

各大会の仕様書には、次の内容を書く。

- 概要（名前と URL）
- サイトマップ（その大会のページ一覧）
- デザイン（カラーパレット、フォントの用途、大会専用のブレイクポイント）
- z-index の一覧

仕様書が長くなるときは、`docs/tournaments/<大会種類>/<大会>/` にセクションごとのファイルを置き、`<大会>.md` には概要・サイトマップ・各ファイルへのリンク・書く場所の決まりだけを残す（例: [GATEWAY #2](./tournaments/community/gateway2.md#仕様書の構成)）。
機能ごとのブランチが同じファイルの同じ場所を変更せずに済み、コンフリクトが起きにくくなる。
