# REVATI Community CUP "GATEWAY" #2 仕様書

この大会のウェブサイトだけに当てはまる仕様をまとめる。
全大会で共通の仕様は[全体の仕様書](../../SPECIFICATION.md)を参照。

## 概要

- 名前: REVATI Community CUP "GATEWAY" #2
- コンセプト: 「まだ見ぬ希望に、輝きの場を。」
- URL: https://tournament.revati.jp/community/gateway2
- 大会フォルダ: `src/tournaments/community/gateway2/`

以下に出てくるファイルのパスは、大会フォルダからの相対パス。

## サイトマップ

`/community/gateway2` 配下のページ。

- `/` - **ホーム**: 1 ページ構成。上から Top / Concept / Rules / Schedule / Players / Contents / Cast / Sponsors の順にセクションを並べる（`components/sections/`）
- `/404` - **404 ページ**
- `/500` - **エラーページ**

## デザイン

Discord 上の資料を参照。

- 左にナビゲーションを固定
  - PC レイアウトでは、幅 224px のサイドバー（`components/navigation/Sidebar.astro`）を画面に固定し、右側のコンテンツだけをスクロールさせる
  - サイドバーの中身（ロゴ・項目・応募フォームへのボタン・SNS）は `components/navigation/NavigationMenu.astro` にまとめ、ドロワーメニューでも同じものを使う
    - サイドバーでは、デザインの寸法だとコンテンツに対して大きすぎるので、全体を約 0.8 倍にする。ドロワーメニューでは、指で押しやすいよう、デザインの寸法のままにする
  - 表示する項目やリンク先は `constants/navigation.ts` に書く
  - ホームのセクションを指す項目は、表示中のセクションに合わせて現在地として強調する（`components/navigation/NavList.astro`）
    - ページの先頭のセクションの id は `top` にする
- モバイルレイアウトでは、サイドバーの代わりにドロワーメニューを使う（`components/navigation/Drawer.astro`）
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
- 全ページの下端にフッター（`components/Footer.astro`）を表示
  - 項目と SNS は、ナビゲーションと同じ `constants/navigation.ts` のものを使う
  - サイドバーの有無で幅が変わるため、寸法とレイアウトの切り替えは、画面ではなくフッターの幅を基準にする（コンテナクエリ）
    - 1080px 以下: 縦に積み、リンクのタップ領域を広げる
    - 600px 以下: キャラクターを大きめに表示する
- Top セクション（ファーストビュー。`components/sections/Hero.astro`）は、画面の高さいっぱいに表示する
  - 後ろから順に、背景・キャラクター・クリスタル・グラデーション・文字を重ねる（素材は `assets/hero/`）。デザイン画像と違い、クリスタルにもグラデーションをかけるので、右下のクリスタルは見えなくなる
  - PC とスマートフォンのデザインは、画面の幅ではなく、表示領域の縦横比で切り替える（コンテナクエリ）。縦長（1:1 以下）ならスマートフォンのデザインにする
  - 素材の位置と文字の大きさは、デザイン（PC は 1640×1280、スマートフォンは 610×1048。サイドバーやブラウザの UI を除く）での px 値で書く。絵は領域を覆うように、文字は領域に収まるように、それぞれ拡大・縮小する
  - キャッチコピーは「まだ見ぬ希望に、輝きの場を」（前回大会の「まだ見ぬ才能に」とは異なる）
  - 大会日程は 1/16〜1/30（デザイン画像の日付とは異なるが、こちらが正しい）。`src/constants/tournaments.ts` の開始日と終了日から表示する。時刻は載せない
- Concept セクション（`components/sections/Concept.astro`）に、大会コンセプトの説明とティザー映像を置く。詳細は [Concept セクションの仕様](./gateway2/concept.md)を参照
- Rules セクションに、応募フォーム（Google Forms）へのボタンを置く（`components/sections/Rules.astro`。URL は `constants/links.ts`）
  - 応募期間は、チーム応募が 12/21〜1/14、個人応募が 12/21〜1/12（デザイン画像の日付とは異なるが、こちらが正しい）
  - 2 つのボタンは、幅が足りるときは横に並べ、足りないときは縦に積む
  - 「Overmatch WITH 協力」は個人応募だけの注記なので、個人応募のボタンの中に入れる（外に出すと、縦に積んだときに両方の注記に見える）
  - ナビゲーションの応募フォームのボタンは、2 つのボタンが並ぶ場所（`#entry`）を指す
- Rules セクションの「詳しいルールはこちら」で、大会ルールの全文を、画面全体を覆うモーダルダイアログに表示する（`components/rules/RulesDialog.astro`）
  - スクロールするのは本文だけで、見出しの「Rules」と閉じるボタンは画面に固定する
  - PC レイアウトでは左から見出し・本文・閉じるボタンの順に並べ、モバイルレイアウトでは見出しと閉じるボタンの下に本文を置く
  - 閉じるボタンの真下、画面の下端に、続きがあることを示す矢印を置く（ボタンではない）。少しでも下にスクロールするとフェードアウトし、上に戻っても再表示しない。全文が画面に収まるときと、JavaScript が無効のときは表示しない
  - 全文は Markdown（`constants/full-rules.md`）に書く
- Schedule セクション（`components/sections/Schedule.astro`）に、予選と本戦のタイムテーブルを置く（`components/schedule/Timetable.astro`。内容は `constants/schedule.ts`）
  - 30 分を 1 行、1 日を 1 列として、枠を時刻の位置に置く。時刻はすべて 30 分単位で書く
  - 位置の計算と内容の検査は `utils/timetable.ts` で行う（ユニットテストは `utils/timetable.test.ts`）。表が崩れる内容があると、ビルドが止まる
    - 30 分単位でない時刻、表示する時間帯の外の時刻
    - 長さが 0 以下の時間帯や枠（終了が開始と同じか、開始より前）
    - 形式が正しくない時刻や、存在しない日付
  - 寸法と文字の大きさは、モックアップ（`tmp/mockup`）の値と、ほかの部品と同じように一回り小さくした値の中間にする（小さくしすぎると、表の中の余白が足りなくなる）。文字も 1024px 以上では `fluid()` で指定する
  - 最終日の右には、1 日目の左（時刻の目盛りとのあいだ）と同じ幅の余白を取り、罫線をそこまで伸ばす。どの画面の幅でも左右が同じになる
  - スマートフォンでも同じ表を縮めて表示する。文字が枠に収まらないときは、あふれさせずに行を伸ばす
    - モバイル用のレイアウトでは、時刻の列の幅と余白を、画面ではなく表の幅に合わせて変える（コンテナクエリの単位）。表の幅が 480px 以下では詰め、そこから 680px にかけて広げる。表が狭いうちに余白を広げると、枠の文字が折り返すため
    - 3 日以上を並べる表は、狭い画面で 1 列が時刻（「16:00 - 18:00」）の幅を下回るので、表の幅が狭いあいだは時刻の列と枠の余白をさらに詰め、試合の枠の時刻を 10〜12px に縮める
  - HTML では、1 日ごとに見出しと枠のリストをまとめ、枠は「時刻 → 内容」の順に書く（試合の枠で内容を上に置くのは、見た目だけ）。左端の時刻の目盛りと罫線は読み上げない
  - 日の見出しには、日の名前（「予選 DAY1」など）の横に日付と曜日を並べる。幅が足りないときは、日付を下の行に送る。モバイル用のレイアウトでは、いつも下の行に置く
  - 進行が未定の日は、`events` を空にする。時間帯の全体を覆う枠に「詳細は後日公開」と表示し、時刻は書かない
- Players セクション（`components/sections/Players.astro`）に、本戦に出場するチームのカードを並べる（`components/players/TeamCard.astro`。内容は `constants/teams.ts`）
  - カードの中の寸法は、サイドバーの有無で幅が大きく変わるため、画面ではなくカードの幅を基準にする。モックアップの寸法は大きすぎるので、カードの幅と文字に上限を設ける
  - スマートフォンでは、1 行に並べると名前がほとんど折り返すので、人数によらず 3 人ずつに分ける
  - チームが決まるまでは案内を表示する。確認用の架空のチーム（`constants/sample-teams.ts`）は、本番に出す前に `constants/teams.ts` でコメントアウトする
- Contents セクション（`components/sections/Contents.astro`）に、エキシビションマッチ “Rising Stars Challenge” の画像と説明文を置く
  - 画像の幅は最大 960px（60rem）にする。デザイン画像では約 1200px だが、ほかの部品と同じように小さくする
  - 画像（`assets/contents/rising_stars_challenge.webp`）は 1920×1080 の素材をそのまま置き、ビルド時に幅 480〜1920px の 5 サイズを書き出す
  - 画像の中の文字は、代替テキストにも書く。「※チームメンバーは後日発表」は、スマートフォンでは小さくて読めないので、代替テキストではなく見出しの下の文章で伝える
- Cast セクション（`components/sections/Cast.astro`）に、実況・解説とウォッチパーティーの出演者を、カードで並べる（`components/cast/CastCard.astro`。内容は `constants/cast.ts`）
  - 実況・解説は 4 列、ウォッチパーティーは 3 列。狭い幅では、どちらも 2 列にする。サイドバーの有無で使える幅が大きく変わるため、列数は画面ではなく、カードを並べる領域の幅で切り替える（コンテナクエリ）
  - 紹介文は省略せずに全文を表示する。長さが違っても、横に並ぶカードどうしで各行の位置を揃える（`subgrid`）

---

- 共通部品（`components/ui/`）
  - `SectionTitle`: セクションの見出し（英語と日本語の 2 段）
  - `SubHeading`: 小セクションの見出し（例: 「・出場資格」）
  - `Panel`: 小セクションをまとめる、グランジを重ねた暗い背景
  - `PillButton`: 両端が丸いボタン。リンク（`href`）か、ダイアログを開くボタン（`dialogId`）として使う。リンク先が未定（`undefined`）のあいだは押せない
  - `InfoTable`: 項目名と内容を並べた表

---

- カラーパレット（`styles/_color.scss`）
  - アクセント: `#e4ff00`（`$color-accent`）
  - 背景: `#002584`（`$color-background`）
  - 淡背景（サイドバー・ボタン）: `#113dae`（`$color-pale-background`）
  - 小セクションの背景: `#001447`（`$color-panel`）
  - 濃い背景（タイムテーブル）: `#000c2b`（`$color-deep-background`）
  - タイムテーブルの枠: `#1b44ad`（`$color-block`）
  - 文字: `#ffffff`（`$color-text`）

- フォント（`styles/_mixin.scss` の mixin を使用して指定）
  - LINE Seed JP（日本語）
    - 太さ: Regular 400, Bold 700, ExtraBold 800（800 は、チームカードの背景の文字に使う文字だけを読み込む。全部読み込むと、全ページの HTML が約 95KB 増えるため）
  - Funnel Display（英数字）
    - 太さ: Regular 400, Bold 700
  - BBH Bogle（チームカードの背景の文字の英数字だけ）
    - 太さ: Regular 400
  - 基本は和欧混植（`font-mixed-700` / `font-mixed-400`）。英数字を Funnel Display、日本語を LINE Seed JP で表示する
    - デザイン画像では文章中の英数字も LINE Seed JP だが、Funnel Display が正しい

- 寸法（`styles/_dimension.scss`）
  - 本文・表・ボタンは、ブレイクポイントで段階的に切り替える（`mobile` / 指定なし / `wide`）。本文は 14px / 16px / 18px
  - 見出しと、セクションの余白は、1024px 以上では `fluid()`（画面の幅に合わせてなめらかに変わる長さ）で、それより狭い幅では固定の値で指定する
  - デザイン画像の寸法は実際の画面では大きすぎるため、そのまま使わず、一回り以上小さくする
  - 文字との位置関係を保つもの（見出しの星や吹き出しなど）は em で指定する

- ブレイクポイント
  - 788px（全体共通の `pc` mixin と `sp` mixin）: 大会ルールの全文のダイアログのレイアウト（画面全体を使い、サイドバーの幅に左右されないため）
  - 1024px（`styles/_mixin.scss` の `desktop` mixin と `mobile` mixin）: サイドバーの有無と、コンテンツのレイアウト
    - 788〜1023px には、縦向きのタブレットのほか、開いた折りたたみスマートフォンや横向きの大型スマートフォンが入る。サイドバーを出すとコンテンツが狭くなり、画面の高さも足りなくなるため、ドロワーメニューにする
  - 1600px（`styles/_mixin.scss` の `wide` mixin）: これ以上の幅では、本文・表・ボタンを一回り大きくする

- アニメーション
  - セクションの見出しは、画面に入ると下から浮かび上がり、続いて星が回りながら現れる（`components/ui/SectionTitle.astro`）。Rules セクションで動かすのは、この見出しと、大会ルールの全文のダイアログだけ
  - 画面に入ったことの判定には、`utils/reveal.ts` を使う
  - 動かす要素には `overflow-anchor: none` を付ける。付けないと、ブラウザがその要素をスクロール位置の基準に選び、画面が勝手に動くことがある（Firefox で確認）
  - `prefers-reduced-motion: reduce` のときと、JavaScript が動かないときは、最初から表示しておく
  - 大会ルールの全文のダイアログは、低解像度のピクセル風のワイプで開閉する（`components/rules/RulesDialog.astro`。マスク画像は `utils/pixel-wipe.ts` で作る）
    - 開くときは右上（閉じるボタンのあたり）から左下へ斜めに現れ、閉じるときは左下から右上へ消える
    - CSS だけで動かす。対応していないブラウザと、`prefers-reduced-motion: reduce` のときは、動きなしで切り替わる

## 仮の内容

情報が届き次第差し替える（各ファイルに `TODO` コメントあり）。

- [ ] **【リリース前に必須】** ティザー映像（`assets/concept/teaser_*`）: 現在は前回大会の映像。今回の大会の映像に差し替える（手順は[動画の圧縮](./gateway2/concept.md#動画の圧縮)）
- [ ] ナビゲーションの応募フォームのボタンのデザイン（`constants/navigation.ts` の `ENTRY_BUTTON`）
- [ ] Schedule セクションのデザイン（`components/sections/Schedule.astro`、`components/schedule/Timetable.astro`）: 元のデザインが仮置きのため、現在の見た目も仮。デザインが確定したら合わせて直す（日付の見せ方、3 日以上を並べる表の狭い画面での見せ方を含む）
- [ ] 本戦のスケジュール（`constants/schedule.ts` の `FINALS_TIMETABLE`）: 現在は全日「詳細は後日公開」で、時間帯（16:00〜20:00）も仮。進行が決まり次第、時間帯を直し、予選と同じように各日の枠を埋める
- [ ] タイムテーブルの各日の日付（`constants/schedule.ts` の `date`）: 仮。大会の初日（1/16）と最終日（1/30）以外は、土日に開催すると仮定して置いたもの。日付が決まり次第、差し替える
- [ ] **【リリース前に必須】** 本戦出場チーム（`constants/teams.ts`）: 現在は確認用の架空のチームだけ。本番に出す前に外す。予選 DAY2 の終了後、決まり次第書く
- [ ] Contents セクションの「※チームメンバーは後日発表」（`components/sections/Contents.astro`、`assets/contents/rising_stars_challenge.webp`）: メンバーが発表されたら、見出しの下の文章を消し、画像も注記のないものに差し替える
- [ ] **【リリース前に必須】** キャスト（`constants/cast.ts`、`assets/cast/test.webp`）: すべて仮。出演者が決まり次第差し替え、仮の写真は消す
- [ ] Sponsors セクションの中身（`components/sections/Sponsors.astro`）: 現在は見出しだけ。実装するときに、仮の高さを付ける `placeholder` クラスを外す

## z-index

ドロワーメニューは `<dialog>` を modal で開くので、z-index に関係なく最前面に表示される。

| z-index | エンティティ                                                                             | パス                                                                                                                                        |
| ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
|     102 | コンテンツへ進むボタン                                                                   | [`layouts/Layout.astro>style>.skip-link`](../../../src/tournaments/community/gateway2/layouts/Layout.astro)                                 |
|     101 | 大会ルールの全文のダイアログ（閉じるワイプの途中で最前面の扱いでなくなるブラウザのため） | [`components/rules/RulesDialog.astro>style>dialog`](../../../src/tournaments/community/gateway2/components/rules/RulesDialog.astro)         |
|     100 | 画面の右上のハンバーガーボタン                                                           | [`components/navigation/Drawer.astro>style>.fixed-buttons`](../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro) |
|       1 | ドロワーメニューの閉じるボタン                                                           | [`components/navigation/Drawer.astro>style>.close-button`](../../../src/tournaments/community/gateway2/components/navigation/Drawer.astro)  |
|       1 | 「個人でもチームでも応募が可能です！」の吹き出し                                         | [`components/sections/Rules.astro>style>.callout`](../../../src/tournaments/community/gateway2/components/sections/Rules.astro)             |
|      -1 | 小セクションの背景のグランジ                                                             | [`components/ui/Panel.astro>style>.panel::before`](../../../src/tournaments/community/gateway2/components/ui/Panel.astro)                   |
|      -1 | ティザー映像の背景に流す、ぼかした映像                                                   | [`components/concept/TeaserMovie.astro>style>.backdrop`](../../../src/tournaments/community/gateway2/components/concept/TeaserMovie.astro)  |
|      -1 | チームカードの背景の文字                                                                 | [`components/players/TeamCard.astro>style>.watermark`](../../../src/tournaments/community/gateway2/components/players/TeamCard.astro)       |
