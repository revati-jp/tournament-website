# Concept セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Concept セクション（`components/sections/Concept.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

大会コンセプトの説明とティザー映像を置く。

## 説明文

- キャッチコピーは「まだ見ぬ希望に、輝きの場を ━━━」。末尾の「━━━」は、文字ではなく線で描き、画面に入ると左から右へ伸ばす
- 説明文は `constants/concept.ts` に書く。デザイン画像どおりの位置で改行するのは、幅 1280px 以上のときだけ

## ティッカー

- 右端に、「REVATI COMMUNITY CUP GATEWAY」を下から上へ流す
- モバイル用のレイアウトでは、本文の幅が足りなくなるので表示しない

## ティザー映像

映像が用意できるまでは、代わりに「近日公開」の案内（`components/concept/TeaserComingSoon.astro`）を、映像と同じ大きさの枠で表示する。このあいだ、映像のファイルはビルド結果に含まれない。

以下は、映像を表示するとき（`components/concept/TeaserMovie.astro`）の仕様。素材は `assets/concept/` に置く。

- 画面に入ったときに初めて読み込み、音声なしで繰り返し再生する。画面から出ると止める
- 操作ボタンは表示しない。ただし、自動で再生しない次の場合は、再生できるように表示する
  - `prefers-reduced-motion: reduce` のとき
  - ブラウザが自動再生を拒否したとき
  - 読み込みに失敗したとき（次に画面に入ったときに、読み込み直す）
  - JavaScript が動かないとき
- 背景の映像は、2 本目の `<video>` ではなく、再生中のコマを小さな `<canvas>` に描いてぼかしたもの。通信もデコードも 1 本分で済み、手前の映像とずれない
- Cloudflare Workers の静的ファイルの配信は Range リクエストに対応しておらず、iOS の Safari ではそのまま再生できないため、全体を読み込んで Blob にしてから再生する

## 動画の圧縮

ティザー映像は、元の映像から次の 3 つのファイルを作り、`assets/concept/` に置く。

| ファイル             | 形式  | 用途                               | 現在の映像でのサイズ |
| -------------------- | ----- | ---------------------------------- | -------------------: |
| `teaser_av1.mp4`     | AV1   | 優先して使う                       |                1.8MB |
| `teaser_h264.mp4`    | H.264 | AV1 に対応していないブラウザで使う |                2.2MB |
| `teaser_poster.webp` | WebP  | 再生前に表示する画像（最初のコマ） |                 19KB |

```sh
# AV1
ffmpeg -i input.mp4 -an -map_metadata -1 -c:v libsvtav1 -preset 2 -crf 40 -g 240 -svtav1-params tune=0 -pix_fmt yuv420p -movflags +faststart teaser_av1.mp4
# H.264
ffmpeg -i input.mp4 -an -map_metadata -1 -c:v libx264 -preset veryslow -tune film -crf 27 -pix_fmt yuv420p -movflags +faststart teaser_h264.mp4
# 再生前の画像
ffmpeg -i input.mp4 -frames:v 1 -c:v libwebp -quality 80 -compression_level 6 teaser_poster.webp
```

- 現在の元の映像は 8.8MB（854×480、24fps、21.5 秒）。元の映像との近さ（VMAF。100 が最高）は、AV1 が 92.9、H.264 が 89.7
- 音声トラックは無音だったので、`-an` で削除している。音声のある映像でも、音を出さずに再生するので削除してよい
- 解像度やフレームレートの違う映像に差し替えるときは、`components/concept/TeaserMovie.astro` の `<video>` の `width` / `height` と、`<source>` の `type` の `codecs` も合わせる

## 仮の内容

- [ ] ティザー映像: 現在は「近日公開」と表示している。今回の大会の映像が用意できたら、次の手順で映像の表示に戻す
  1. `assets/concept/teaser_*`（現在は前回大会の映像）を、今回の大会の映像に差し替える（[動画の圧縮](#動画の圧縮)）
  2. `components/sections/Concept.astro` の `Teaser` の import 元を、`TeaserComingSoon.astro` から `TeaserMovie.astro` に変える
  3. `components/concept/TeaserComingSoon.astro` を削除する

## z-index

| z-index | エンティティ                           | パス                                                                                                                                          |
| ------: | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
|      -1 | ティザー映像の背景に流す、ぼかした映像 | [`components/concept/TeaserMovie.astro>style>.backdrop`](../../../../src/tournaments/community/gateway2/components/concept/TeaserMovie.astro) |
