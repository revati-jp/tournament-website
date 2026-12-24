# AGENTS.md Instructions

本プロジェクトは、日本を拠点とするeスポーツチーム REVATI (revati.jp) が開催する、
REVATI Community CUP などの Overwatch の大会の公式ウェブサイト (tournament.revati.jp) です。

本ウェブサイトは日本語のみに対応します。

## 技術スタック

- フロントエンド: Astro v7, Svelte（インテグレーション）, SCSS
- 言語: TypeScript（strict モード）
- ホスティング: Cloudflare Workers
- リポジトリ: https://github.com/revati-jp/tournament-website-dev

## コマンド

- 開発サーバー起動: `pnpm run dev`
- ビルド: `pnpm run build`
- チェック・整形・Lint: `pnpm run check && pnpm run format && pnpm run lint`
- ユニットテスト: `pnpm run test`

## import エイリアス

TypeScript でのインポート用ショートカットとして、以下のエイリアスを使用可能:

- `@assets/*` → `./src/assets/*`
- `@components/*` → `./src/components/*`
- `@constants/*` → `./src/constants/*`
- `@layouts/*` → `./src/layouts/*`
- `@tournaments/*` → `./src/tournaments/*`
- `@app-types` → `./src/types`
- `@app-types/*` → `./src/types/*`
- `@utils` → `./src/utils`
- `@utils/*` → `./src/utils/*`

使い方例:

```ts
import revatiIcon from "@assets/revati/icon_white.svg";
```

## 大会専用ファイルの置き場所

- 大会専用のファイルは、ページ・favicon・仕様書を除いて `src/tournaments/<大会種類>/<大会>/` にまとめる。
  - 中は `assets/` / `components/` / `constants/` / `layouts/` / `styles/` / `types/` / `utils/` に分ける。
  - ページは `src/pages/<大会種類>/<大会>/`、favicon は `public/images/<大会種類>/<大会>/` に置く。
  - 404 ページとエラーページも、大会ごとに `src/pages/<大会種類>/<大会>/` の `404.astro` と `500.astro` として置く。
  - 仕様書は `docs/tournaments/<大会種類>/<大会>.md` に置く。
    - 長くなるときは、`docs/tournaments/<大会種類>/<大会>/` にセクションごとのファイルを置いて分ける。分け方は `<大会>.md` に書く。
- 大会フォルダ内では、同じ大会のファイルを相対パスで import する。`@tournaments/*` は大会フォルダの外（ページなど）から使う。
- 大会フォルダ内のファイルから、ほかの大会のフォルダを参照しない。
- 大会の種類と slug は `constants/tournament.ts` にだけ書く。大会内のリンクは同ファイルの `BASE_PATH` から組み立てる（例: `` `${BASE_PATH}#about` ``）。
- 大会フォルダ内では、識別子に大会名を付けない（例: `GATEWAY_TEAMS` ではなく `TEAMS`）。

## コーディングスタイル

- TypeScript は strict モードで使用
  - 厳格な等価演算子（`===` や `!==`）を使用
  - 条件式における暗黙的なブール型の使用を禁止（例: `if (0 < count)` や `if (user !== null)`）
- バニラ CSS ではなく SCSS を使用
  - 共有する SCSS は「全体共通」と「大会専用」で分ける。
    - 全体共通は `src/styles/` の `_color.scss` と `_mixin.scss`。（`as *` で自動でインポート済）
      - `sp` mixin や `pc` mixin などを含む
    - 大会専用は `src/tournaments/<大会種類>/<大会>/styles/` に `_color.scss` / `_mixin.scss` / `_dimension.scss` などを置き、`_index.scss` で `@forward` する。
      - 自動インポートはしない。使うファイルの `<style>` の先頭で `@use` する。
      - 大会フォルダ内からは相対パスで書く（例: `@use "../../styles" as *;`）。
      - ページからはプロジェクトルートからのパスで書く（例: `@use "src/tournaments/community/gateway/styles" as *;`）。
    - どちらにせよ、複数のコンポーネントやファイルで共有されるもの**のみ**をこれらのファイルに追加する。
- コメントやドキュメンテーションは日本語で記述
- Astro ファイルの HTML 部分でのコメントアウトには原則 JSX スタイル（`{/* コメント */}`）を使用すること。ビルド後に残したい場合はその限りではない。
  Svelte ファイルの場合は HTML スタイル（`<!-- コメント -->`）を使用すること。

## その他の指示

- 時刻や日付の計算など、書き間違えても見た目では気づきにくい処理は、`.astro` に直接書かず `utils/` の関数に切り出し、隣に `<ファイル名>.test.ts` を置いてユニットテストを書くこと。
  - テストの関数は `vite-plus/test` から import する（Vitest と同じ API）。
  - テストの設定は `vitest.config.ts` に書く。Astro の設定を読み込むので、import エイリアスや `.astro` の import も使える。
- フォントやその太さを指定する際は専用の mixin を使用すること（各大会の `styles/_mixin.scss` に定義する）。
- `z-index` プロパティを使用する際は、仕様書内の z-index リストを更新すること。
  - 大会専用のファイル（大会フォルダ内のファイルと、その大会のページ）なら、その大会の仕様書（`docs/tournaments/<大会種類>/<大会>.md`）
    - 仕様書を分けている大会では、その要素を説明しているファイルの「z-index」に書く。
  - 全体共通のファイルなら、全体の仕様書（`docs/SPECIFICATION.md`）
- コミットメッセージはタイトルと本文を日本語として、Conventional Commits 1.0.0 に準拠すること。
  - 必要に応じてスコープも記述
- トピックブランチ名は `<type>/<説明>` とし、`<type>` には Conventional Commits の type を使うこと（例: `feat/tournament-error-pages`、`refactor/tournament-dirs`）。
- フォントやアイコンなど、npm パッケージ以外の第三者の素材を追加する際は、`src/constants/OTHER_LICENSES.ts` にライセンス情報を追加すること。
  - npm パッケージのライセンス情報は `licenses.json` に自動で含まれるため、追加は不要。

## その他ドキュメント

- 全体の仕様書: `docs/SPECIFICATION.md`（全大会で共通の仕様）
  - ウェブサイト概要
  - サイトマップ（全大会で共通の部分）
  - ディレクトリ構造
  - 全大会で共通のデザイン（ブレイクポイントなど）
  - ブランチ運用
  - その他要件
  - など
- 各大会の仕様書: `docs/tournaments/<大会種類>/<大会>.md`（その大会だけの仕様。詳細を `docs/tournaments/<大会種類>/<大会>/` に分けている大会もある）
  - サイトマップ（その大会のページ一覧）
  - カラーパレットやフォント
  - z-index リスト
  - など
