# REVATI Community CUP "GATEWAY" #2 仕様書

この大会のウェブサイトだけに当てはまる仕様をまとめる。
全大会で共通の仕様は[全体の仕様書](../../SPECIFICATION.md)を参照。

## 概要

- 名前: REVATI Community CUP "GATEWAY" #2
- コンセプト: 「まだ見ぬ希望に、輝きの場を。」
- URL: https://tournament.revati.jp/community/gateway2
- 大会フォルダ: `src/tournaments/community/gateway2/`

## サイトマップ

`/community/gateway2` 配下のページ。

- `/` - **ホーム**: 1 ページ構成。上から Top / Concept / Regulations / Schedule / Players / Contents / Cast / Sponsors の順にセクションを並べる（`components/sections/`）
- `/404` - **404 ページ**
- `/500` - **エラーページ**

## 仕様書の構成

詳細は、このファイルではなく [`gateway2/`](./gateway2/) の各ファイルに書く。デザインは Discord 上の資料を参照。

| ファイル                                      | 内容                                                           |
| --------------------------------------------- | -------------------------------------------------------------- |
| [`design.md`](./gateway2/design.md)           | 共通部品・色・フォント・寸法・ブレイクポイント・アニメーション |
| [`navigation.md`](./gateway2/navigation.md)   | サイドバー・ドロワーメニュー・フッター                         |
| [`hero.md`](./gateway2/hero.md)               | Top セクション（ファーストビュー）                             |
| [`concept.md`](./gateway2/concept.md)         | Concept セクション                                             |
| [`regulations.md`](./gateway2/regulations.md) | Regulations セクション、大会ルールの概要のダイアログ           |
| [`schedule.md`](./gateway2/schedule.md)       | Schedule セクション（タイムテーブル）                          |
| [`players.md`](./gateway2/players.md)         | Players セクション                                             |
| [`contents.md`](./gateway2/contents.md)       | Contents セクション                                            |
| [`cast.md`](./gateway2/cast.md)               | Cast セクション                                                |
| [`sponsors.md`](./gateway2/sponsors.md)       | Sponsors セクション                                            |
| [`error.md`](./gateway2/error.md)             | 404 ページ・エラーページ                                       |

### 書く場所の決まり

機能ごとのブランチが同じ行を変更してコンフリクトしないよう、次のように分ける。

- あるセクションの仕様は、そのセクションのファイルだけに書く。このファイルと `design.md` には、複数のセクションに関わる内容だけを書く
- 差し替えが必要な仮の内容は、関係するファイルの「仮の内容」に書く（`TODO` コメントも各ソースファイルにある）
- z-index は、その要素を説明しているファイルの「z-index」に書く

一覧が必要なときは、検索する。

```sh
# 仮の内容（リリース前に必須のものは「リリース前に必須」で絞る）
grep -rn -- "- \[ \]" docs/tournaments/community/gateway2/
# z-index（表の行）
grep -rhE "^\| *-?[0-9]+ *\|" docs/tournaments/community/gateway2/ | sort -t "|" -k 2 -n -r
```

画面全体での重なりを決める z-index（100 以上）は、いまのところ `navigation.md` と `design.md` にある。新しく 100 以上の値を使うときは、上のコマンドで既存の値を確認する。
