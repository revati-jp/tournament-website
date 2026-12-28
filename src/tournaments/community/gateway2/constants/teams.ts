import type { Team } from "../types";
// import { SAMPLE_TEAMS } from "./sample-teams";

/**
 * Players セクション（`components/sections/Players.astro`）に表示する、本戦出場チーム。
 * 空のあいだは、発表前の案内が表示される。
 */
export const TEAMS: readonly Team[] = [
  // 確認用の架空のチーム。カードの見た目を確認するときだけ、次の行のコメントを外す（上の import も）。
  // ...SAMPLE_TEAMS,

  // TODO: 本戦出場チームが決まり次第（予選 DAY2 の終了後）、ここに書く。
  // 書き方は `./sample-teams.ts` を参照。選手のアイコンは `assets/players/` に置いて import する。
];
