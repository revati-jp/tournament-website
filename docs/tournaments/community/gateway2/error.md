# 404 ページ・エラーページの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、404 ページとエラーページ（`components/ErrorPage.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

- 2 つのページは同じデザインで、数字と文章だけが違う
- 背景は[Top セクション](./hero.md)と同じ `components/ui/KeyVisual.astro` を使い、大きな数字を重ねる
- キャラクターは、ここでは使用しない（`KeyVisual` の `character={false}`）
- 数字（`components/error/StatusCode.astro`）は、ロゴの「GATEWAY」と傾きや線の太さを揃えて描いた SVG。フォントは使わない。形があるのは 0・4・5 だけなので、ほかのステータスコードを増やすときは描き足す
- 数字が背景のライム色に溶け込まないよう、グラデーションは Top セクションより上からかける
