# REVATI Community CUP "GATEWAY" #2 仕様書

この大会のウェブサイトだけに当てはまる仕様をまとめる。
全大会で共通の仕様は[全体の仕様書](../../SPECIFICATION.md)を参照。

## 概要

- 名前: REVATI Community CUP "GATEWAY" #2
- URL: https://tournament.revati.jp/community/gateway2
- 大会フォルダ: `src/tournaments/community/gateway2/`

以下に出てくるファイルのパスは、大会フォルダからの相対パス。

## サイトマップ

`/community/gateway2` 配下のページ。

- `/` - **ホーム**
- `/404` - **404 ページ**
- `/500` - **エラーページ**

## デザイン

Discord 上の資料を参照。

- 左にナビゲーションを固定
  - PC レイアウトでは、幅 280px のサイドバー（`components/navigation/Sidebar.astro`）を画面に固定し、右側のコンテンツだけをスクロールさせる
  - サイドバーの中身（ロゴ・項目・応募フォームへのボタン・SNS）は `components/navigation/NavigationMenu.astro` にまとめ、ドロワーメニューでも同じものを使う
  - 表示する項目やリンク先は `constants/navigation.ts` に書く
  - ホームのセクションを指す項目は、表示中のセクションに合わせて現在地として強調する（`components/navigation/NavList.astro`）
    - ページの先頭のセクションの id は `top` にする
- モバイルレイアウトでは、サイドバーの代わりにドロワーメニューを使う（`components/navigation/Drawer.astro`）
  - 画面の右上にハンバーガーボタンを、その下に応募フォームへのボタン（縦書きの「エントリー」）を固定する
  - ハンバーガーボタンを押すと、画面全体を覆うドロワーメニューがフェードインする。中身はサイドバーと同じ `NavigationMenu.astro`
  - ドロワーメニューは modal な `<dialog>` で、次の動作はブラウザに任せる
    - 開いているあいだ、フォーカスを中に閉じ込め、後ろのページを操作できなくする
    - Escape（スマートフォンでは「戻る」操作）で閉じる
    - 閉じたら、フォーカスをハンバーガーボタンに戻す
  - 開いているあいだは `<dialog>` の外のボタンを操作できないため、同じ位置に閉じるボタンを `<dialog>` の中にも置き、1 つのボタンが三本線から × へ変形したように見せる
  - 閉じるボタンと Escape ではフェードアウトしてから閉じる。項目を選んだときは、移動先のセクションからキーボード操作を続けられるよう、すぐに閉じる
  - 開いているあいだ、後ろのページはスクロールさせない（`overscroll-behavior`。`html` や `body` の `overflow` は変えない）
  - 開いたまま PC レイアウトの幅になったときは、閉じるまでドロワーメニューを表示したままにする
- 全ページの下端にフッター（`components/Footer.astro`）を表示
  - 項目と SNS は、ナビゲーションと同じ `constants/navigation.ts` のものを使う
  - サイドバーの有無で幅が変わるため、寸法とレイアウトの切り替えは、画面ではなくフッターの幅を基準にする（コンテナクエリ）
    - 1080px 以下: 縦に積み、リンクのタップ領域を広げる
    - 600px 以下: キャラクターを大きめに表示する

---

- カラーパレット（`styles/_color.scss`）
  - アクセント: `#deff00`（`$color-accent`）
  - 背景: `#002584`（`$color-background`）
  - 淡背景: `#113dae`（`$color-pale-background`）
  - 文字: `#ffffff`（`$color-text`）

- フォント（`styles/_mixin.scss` の mixin を使用して指定）
  - LINE Seed JP（日本語。基本のフォント）
    - 太さ: Regular 400（注記など、小さめの文章）, Bold 700
  - Funnel Display（英語）
    - 太さ: Bold 700

<!-- - ブレイクポイント
  - 788px: PC とスマートフォンのレイアウトの切り替え（全大会共通）
  - 1490px: ヘッダーのナビゲーションとハンバーガーボタンの切り替え（`styles/_mixin.scss` の `hb` mixin と `not-hb` mixin。`utils/variables.ts` の `BREAKPOINT_HB` と連動しているので、変えるときは両方を直す） -->

## z-index

ドロワーメニューは `<dialog>` を modal で開くので、z-index に関係なく最前面に表示される。

| z-index | エンティティ                                         | パス                                                                                                                                                  |
| ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
|     100 | ハンバーガーボタン（開く・閉じる）、エントリーボタン | [`components/navigation/Drawer.astro>style>.menu-button, .entry-tab`](../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro) |
