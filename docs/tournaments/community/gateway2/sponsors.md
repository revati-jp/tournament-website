# Sponsors セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Sponsors セクション（`components/sections/Sponsors.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

スポンサー・パートナー・運営のロゴを並べる（内容は `constants/sponsors.ts`）。

- 上の行にスポンサーを 2 列、下の行にパートナー（1 枠）と運営（2 枠）を並べる。下の行の 3 枠は同じ幅にする
- 狭い幅では縦に並べる。スポンサーは、パートナーや運営より大きく見えるように 1 列にする。サイドバーの有無で使える幅が大きく変わるため、並べ方は画面ではなく、ロゴを並べる領域の幅で切り替える（コンテナクエリ）
- 全体の幅の上限は、Cast のカードと同じ 68rem にする。デザイン画像の幅（約 1530px）は大きすぎるため
- スポンサーが 1 社のあいだは、左の列だけに置く

## 詳細のダイアログ

ロゴを押すと、名前・説明文・ウェブサイトと X へのリンクを、[全画面のダイアログ](./design.md#全画面のダイアログ)に表示する（`components/sponsors/SponsorDialog.astro`）。

- ダイアログの見出しは `Sponsor`・`Partner`・`Organizer` のどれかにし、名前はロゴの下に置く
- `constants/sponsors.ts` に `details` を書いたものだけが対象。書いていないものは、押せないロゴにする
- 説明文とリンクは、あるものだけを表示する

## ロゴの画像の作り方

ロゴを追加するときは、ImageMagick で次のように変換して `assets/sponsors/` に置き、`constants/sponsors.ts` に書く。

### 大きさ

白い背景と余白も含めた画像にする。

| 枠                     | 大きさ                                    |
| ---------------------- | ----------------------------------------- |
| スポンサー（大きい枠） | 1280×1080（元の画像が小さければ 640×540） |
| パートナー・運営       | 960×800（元の画像が小さければ 480×400）   |

いまのパートナーと運営の画像は、元の画像に合わせて 480×400。

### 白黒のロゴ

16 階調のグレースケールに減らして、可逆圧縮の WebP にする。

```sh
# 背景が透明で、余白がない画像（例: e活）
# -resize はロゴの幅（枠の幅の 6 割ほど）、-extent は余白も含めた画像の大きさ
magick input.png -background white -alpha remove -colorspace Gray \
  -resize 800x -gravity center -extent 1280x1080 \
  -level 4%,96% +dither -posterize 16 \
  -define webp:lossless=true -define webp:method=6 output.webp

# 背景と余白が付いている画像（例: REVATI、REVATI Studio）
magick input.jpg -background white -alpha remove -colorspace Gray \
  -level 4%,96% +dither -posterize 16 \
  -define webp:lossless=true -define webp:method=6 output.webp
```

- `-level` は、白と黒の近くにある JPEG のノイズを、真っ白と真っ黒に寄せて消す。消さずに色数だけを減らすと、あまり軽くならない
- 非可逆の WebP（品質 80）より小さく、輪郭もにじまない
- 4 階調まで減らすと、さらに 0.6〜1.1KB 小さくなるが、斜めの輪郭がギザギザになる

### 色の付いたロゴ

色数は減らさず、非可逆の WebP にする。Overmatch WITH で試したところ、色数を減らすと、劣化が目立つか、かえって重くなった。

```sh
magick input.jpg -quality 90 -define webp:method=6 output.webp
```

余白がない画像では、白黒のロゴと同じ `-background white -alpha remove -resize … -gravity center -extent …` を、`-quality` の前に足す。

### 変換後の大きさ

| 画像                 | 変換前      | 変換後 |
| -------------------- | ----------- | -----: |
| `ekatsu.webp`        | PNG 29.4KB  |  9.0KB |
| `revati.webp`        | JPEG 9.6KB  |  1.6KB |
| `revati-studio.webp` | JPEG 13.2KB |  2.7KB |
| `with.webp`          | JPEG 17.8KB |  8.9KB |

### 表示

`<Image>` は使わず、`<img>` でそのまま配信する（`components/sponsors/SponsorLogo.astro`）。`<Image>` を通すと、ビルド時に非可逆で圧縮し直され、白黒のロゴがかえって重くなるため。

## 仮の内容

- [ ] スポンサー（`constants/sponsors.ts` の `SPONSORS`）: いまは e活 だけ。これですべてかは未確定なので、増えたら足す
