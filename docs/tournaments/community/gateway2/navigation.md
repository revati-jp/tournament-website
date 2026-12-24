# ナビゲーションとフッターの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、全ページに共通するレイアウト（サイドバー・ドロワーメニュー・フッター）をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

デザインは Discord 上の資料を参照。

## ナビゲーションの中身

- サイドバーの中身（ロゴ・項目・応募フォームへのボタン・SNS）は `components/navigation/NavigationMenu.astro` にまとめ、ドロワーメニューでも同じものを使う
  - サイドバーでは、デザインの寸法だとコンテンツに対して大きすぎるので、全体を約 0.8 倍にする。ドロワーメニューでは、指で押しやすいよう、デザインの寸法のままにする
- 表示する項目やリンク先は `constants/navigation.ts` に書く
- ホームのセクションを指す項目は、表示中のセクションに合わせて現在地として強調する（`components/navigation/NavList.astro`）
  - ページの先頭のセクションの id は `top` にする

## サイドバー（PC レイアウト）

- 幅 224px のサイドバー（`components/navigation/Sidebar.astro`）を画面の左に固定し、右側のコンテンツだけをスクロールさせる

## ドロワーメニュー（モバイルレイアウト）

サイドバーの代わりにドロワーメニューを使う（`components/navigation/Drawer.astro`）。

- 画面の右上にハンバーガーボタンを固定する
  - ページの先頭でお知らせバーが表示されているあいだは、バーの閉じるボタンに重ならないよう、バーの下に置く（`position: sticky`）
- ハンバーガーボタンを押すと、画面全体を覆うドロワーメニューがフェードインする。中身はサイドバーと同じ `NavigationMenu.astro`
- ドロワーメニューは modal な `<dialog>` で、次の動作はブラウザに任せる
  - 開いているあいだ、フォーカスを中に閉じ込め、後ろのページを操作できなくする
  - Escape（スマートフォンでは「戻る」操作）で閉じる
  - 閉じたら、フォーカスをハンバーガーボタンに戻す
- 開いているあいだは `<dialog>` の外のボタンを操作できないため、同じ位置に閉じるボタンを `<dialog>` の中にも置き、1 つのボタンが三本線から × へ変形したように見せる
- 閉じるボタンと Escape ではフェードアウトしてから閉じる。項目を選んだときは、移動先のセクションからキーボード操作を続けられるよう、すぐに閉じる
- 開いているあいだ、後ろのページはスクロールさせない（`html` を `overflow: hidden` にする）
- 強制カラーモード（Windows のハイコントラストなど）でも、ボタンの線が見えるようにする
- 開いたまま PC レイアウトの幅になったときは、閉じるまでドロワーメニューを表示したままにする

## フッター

全ページの下端にフッター（`components/Footer.astro`）を表示する。

- 項目と SNS は、ナビゲーションと同じ `constants/navigation.ts` のものを使う
- サイドバーの有無で幅が変わるため、寸法とレイアウトの切り替えは、画面ではなくフッターの幅を基準にする（コンテナクエリ）
  - 1080px 以下: 縦に積み、リンクのタップ領域を広げる
  - 600px 以下: キャラクターを大きめに表示する

## 仮の内容

- [ ] ナビゲーションの応募フォームのボタンのデザイン（`constants/navigation.ts` の `ENTRY_BUTTON`）

## z-index

ドロワーメニューは `<dialog>` を modal で開くので、z-index に関係なく最前面に表示される。

| z-index | エンティティ                   | パス                                                                                                                                           |
| ------: | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
|     102 | コンテンツへ進むボタン         | [`layouts/Layout.astro>style>.skip-link`](../../../../src/tournaments/community/gateway2/layouts/Layout.astro)                                 |
|     100 | 画面の右上のハンバーガーボタン | [`components/navigation/Drawer.astro>style>.fixed-buttons`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro) |
|       1 | ドロワーメニューの閉じるボタン | [`components/navigation/Drawer.astro>style>.close-button`](../../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro)  |
