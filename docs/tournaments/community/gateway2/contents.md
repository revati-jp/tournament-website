# Contents セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Contents セクション（`components/sections/Contents.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

エキシビションマッチ “Rising Stars Challenge” の画像と説明文を置く。

- 画像の幅は最大 960px（60rem）にする。デザイン画像では約 1200px だが、ほかの部品と同じように小さくする
- 画像（`assets/contents/rising_stars_challenge.webp`）は 1920×1080 の素材をそのまま置き、ビルド時に幅 480〜1920px の 5 サイズを書き出す
- 画像の中の文字は、代替テキストにも書く。「※チームメンバーは後日発表」は、スマートフォンでは小さくて読めないので、代替テキストではなく見出しの下の文章で伝える

## 仮の内容

- [ ] 「※チームメンバーは後日発表」（`components/sections/Contents.astro`、`assets/contents/rising_stars_challenge.webp`）: メンバーが発表されたら、見出しの下の文章を消し、画像も注記のないものに差し替える
