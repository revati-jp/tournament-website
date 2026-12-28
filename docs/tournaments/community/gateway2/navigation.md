# ナビゲーションとフッターの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、全ページに共通するレイアウト（サイドバー・ドロワーメニュー・フッター）をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

デザインは Discord 上の資料を参照。

## ナビゲーションの中身

- サイドバーの中身（ロゴ・項目・応募フォームへのボタン・SNS）は `components/navigation/NavigationMenu.astro` にまとめ、ドロワーメニューでも同じものを使う
  - サイドバーでは、デザインの寸法だとコンテンツに対して大きすぎるので、全体を約 0.8 倍にする。ドロワーメニューでは、指で押しやすいよう、デザインの寸法のままにする
- 表示する項目やリンク先は `constants/navigation.ts` に書く
- 応募フォームへのボタンは、メニューの中で一番目立つよう、アクセント色で塗る。締め切りはチームと個人で異なるので、ボタンには書かない
- ホームのセクションを指す項目は、表示中のセクションに合わせて現在地として強調する（`components/navigation/NavList.astro`）
  - ページの先頭のセクションの id は `top` にする
- ページ内のセクションを指すリンクでは、URL にクエリ（`?utm_source=…` など）が付いていても、ページを再読み込みせず、クエリを残したまま移動する（`layouts/Layout.astro`。ドロワーメニューの項目は `components/navigation/Drawer.astro`）

## サイドバー（PC レイアウト）

- 幅 224px のサイドバー（`components/navigation/Sidebar.astro`）を画面の左に固定し、右側のコンテンツだけをスクロールさせる

## ドロワーメニュー（モバイルレイアウト）

サイドバーの代わりにドロワーメニューを使う（`components/navigation/Drawer.astro`）。

- 画面の右上にハンバーガーボタンを固定する
  - ページの先頭でお知らせバーが表示されているあいだは、バーの閉じるボタンに重ならないよう、バーの下に置く（`position: sticky`）
  - アクセント色の台形で、右の辺が画面の端に接する
  - JavaScript が無効のときは、押しても開けないので表示しない（フッターに同じ項目がある）
- ハンバーガーボタンを押すと、後ろのページが斜め（6°）の線で上下に割れ、奥から画面全体を覆うドロワーメニューが現れる。中身はサイドバーと同じ `NavigationMenu.astro`
  - 割れ目に沿って、アクセント色の線を表示する。線は、開き始めにだんだん太くなり、閉じ終わりにだんだん細くなって消える
  - メニューの中身は動かさない。はじめから表示されていて、割れ目が広がるにつれて見えてくる
  - ページを割る動きには View Transitions API を使う。対応していないブラウザと、`prefers-reduced-motion: reduce` のときは、ページを割らずに開閉する
  - 割れる動きのあいだ（0.6 秒）は、クリックやタップを受け付けない。キーボードでは操作できるが、閉じ始めたあとは項目を選べない
- ドロワーメニューは modal な `<dialog>` で、次の動作はブラウザに任せる
  - 開いているあいだ、フォーカスを中に閉じ込め、後ろのページを操作できなくする
  - Escape（スマートフォンでは「戻る」操作）で閉じる
  - 閉じたら、フォーカスをハンバーガーボタンに戻す
- 開いているあいだは `<dialog>` の外のボタンを操作できないため、同じ位置に閉じるボタンを `<dialog>` の中にも置き、1 つのボタンが三本線から × へ変形したように見せる
- 閉じるボタンと Escape では、割れたページが閉じ合わさる
  - 項目を選んだときは、メニューの後ろでページを移動先のセクションまで一気に動かしておき、閉じ合わさったときには移動が済んでいるように見せる
  - ほかのページや新しいタブで開くリンクでは、割れる動きを付けずにすぐ閉じる
- タップやクリックで開いたときは、閉じるボタンにフォーカスの枠を表示しない。キーボードで開いたときと、Tab キーを押したあとは表示する
- 開いているあいだ、後ろのページはスクロールさせない（`html` を `overflow: hidden` にする）
- 強制カラーモード（Windows のハイコントラストなど）でも、ボタンの線と割れ目の線が見えるようにする（ボタンは、後ろの画像に埋もれないよう、背景も塗る）
- 開いたまま PC レイアウトの幅になったときは、閉じるまでドロワーメニューを表示したままにする

## フッター

全ページの下端にフッター（`components/Footer.astro`）を表示する。

- 項目と SNS は、ナビゲーションと同じ `constants/navigation.ts` のものを使う
- サイドバーの有無で幅が変わるため、寸法とレイアウトの切り替えは、画面ではなくフッターの幅を基準にする（コンテナクエリ）
  - 1080px 以下: 縦に積み、リンクのタップ領域を広げる
  - 600px 以下: キャラクターを大きめに表示する

## z-index

ドロワーメニューは `<dialog>` を modal で開くので、z-index に関係なく最前面に表示される。
「割れる動き」の z-index は、動いているあいだの疑似要素（`::view-transition-group()`）どうしの重なりだけを決める。

| z-index | エンティティ                   | パス                                                                                                                                                                   |
| ------: | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     102 | コンテンツへ進むボタン         | [`layouts/Layout.astro>style>.skip-link`](../../../../src/tournaments/community/gateway2/layouts/Layout.astro)                                                         |
|     100 | 画面の右上のハンバーガーボタン | [`components/navigation/Drawer.astro>style>.fixed-buttons`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro)                         |
|       3 | 割れる動き: ボタン             | [`components/navigation/Drawer.astro>style>::view-transition-group(drawer-button)`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro) |
|       2 | 割れる動き: 割れたページ       | [`components/navigation/Drawer.astro>style>::view-transition-group(root)`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro)          |
|       1 | ドロワーメニューの閉じるボタン | [`components/navigation/Drawer.astro>style>.close-button`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro)                          |
|       1 | 割れる動き: 割れ目の線         | [`components/navigation/Drawer.astro>style>::view-transition-group(drawer-line-*)`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro) |
