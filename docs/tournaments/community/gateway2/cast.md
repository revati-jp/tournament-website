# Cast セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Cast セクション（`components/sections/Cast.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

実況・解説とウォッチパーティーの出演者を、カードで並べる（`components/cast/CastCard.astro`。内容は `constants/cast.ts`）。

- 実況・解説は 4 列、ウォッチパーティーは 3 列。狭い幅では、どちらも 2 列にする。サイドバーの有無で使える幅が大きく変わるため、列数は画面ではなく、カードを並べる領域の幅で切り替える（コンテナクエリ）
- 紹介文は省略せずに全文を表示する。長さが違っても、横に並ぶカードどうしで各行の位置を揃える（`subgrid`）

## 仮の内容

- [ ] **【リリース前に必須】** キャスト（`constants/cast.ts` の `PLACEHOLDER_` の付いた値、`assets/cast/test.webp`）: 次の内容が仮。決まり次第差し替え、仮の写真は消す
  - タルレミ・エラさんがウォッチパーティーを行う DAY（本戦 DAY2・DAY3 の見込み）
  - Mimoza さんの写真
