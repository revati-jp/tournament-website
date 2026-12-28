# Players セクションの仕様

[REVATI Community CUP "GATEWAY" #2 仕様書](../gateway2.md)のうち、Players セクション（`components/sections/Players.astro`）の詳細をまとめる。

以下に出てくるファイルのパスは、大会フォルダ（`src/tournaments/community/gateway2/`）からの相対パス。

本戦に出場するチームのカードを並べる（`components/players/TeamCard.astro`。内容は `constants/teams.ts`）。

- カードの中の寸法は、サイドバーの有無で幅が大きく変わるため、画面ではなくカードの幅を基準にする。モックアップの寸法は大きすぎるので、カードの幅と文字に上限を設ける
- スマートフォンでは、1 行に並べると名前がほとんど折り返すので、人数によらず 3 人ずつに分ける
- チームが決まるまでは、「本戦出場チームは後日発表」の案内を表示する。カードの見た目を確認するときだけ、`constants/teams.ts` のコメントを外して、確認用の架空のチーム（`constants/sample-teams.ts`）を表示する
- カードの背景の文字だけに使うフォントは、[フォント](./design.md#フォント)を参照

## 仮の内容

- [ ] 本戦出場チーム（`constants/teams.ts`）: 現在は「本戦出場チームは後日発表」と表示している。予選 DAY2 の終了後、決まり次第書く

## z-index

| z-index | エンティティ             | パス                                                                                                                                     |
| ------: | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
|      -1 | チームカードの背景の文字 | [`components/players/TeamCard.astro>style>.watermark`](../../../../src/tournaments/community/gateway2/components/players/TeamCard.astro) |
