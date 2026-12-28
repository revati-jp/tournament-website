# Rules セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Rules セクション（`components/sections/Rules.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

## 応募フォームへのボタン

応募フォーム（Google Forms）へのボタンを置く（URL は `constants/links.ts`）。

- 応募期間は、チーム応募が 12/21〜1/14、個人応募が 12/21〜1/12（デザイン画像の日付とは異なるが、こちらが正しい）
- 2 つのボタンは、幅が足りるときは横に並べ、足りないときは縦に積む
- 「Overmatch WITH 協力」は個人応募だけの注記なので、個人応募のボタンの中に入れる（外に出すと、縦に積んだときに両方の注記に見える）
- ナビゲーションの応募フォームのボタンは、応募の前に出場資格が目に入るよう、2 つのボタンの位置ではなく、Rules セクションの先頭（`#rules`）を指す

## 大会ルールの全文のダイアログ

「詳しいルールはこちら」で、大会ルールの全文を、[全画面のダイアログ](./design.md#全画面のダイアログ)に表示する（`components/rules/RulesDialog.astro`）。

- 全文は Markdown（`constants/full-rules.md`）に書く

## z-index

| z-index | エンティティ                                     | パス                                                                                                                               |
| ------: | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
|       1 | 「個人でもチームでも応募が可能です！」の吹き出し | [`components/sections/Rules.astro>style>.callout`](../../../../src/tournaments/community/gateway2/components/sections/Rules.astro) |
