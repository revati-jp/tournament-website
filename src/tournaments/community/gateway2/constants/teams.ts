import type { Team } from "../types";
import { SAMPLE_TEAMS } from "./sample-teams";

// TODO: 本戦出場チームが決まり次第（予選 DAY2 の終了後）、ここに書く。
// 書き方は `./sample-teams.ts` を参照。選手のアイコンは `assets/players/` に置いて import する。
/** 本戦出場チーム。決まるまでは空にする。 */
const FINALISTS: readonly Team[] = [];

/**
 * Players セクション（`components/sections/Players.astro`）に表示するチーム。
 *
 * 本戦出場チームが空のあいだ、本番では発表前の案内が表示される。
 * 開発サーバーでは、カードの見た目を確認できるよう、代わりに確認用のチームを表示する。
 * 発表前の案内は、ビルドしたもの（`pnpm run build && pnpm run preview`）で確認する。
 */
export const TEAMS: readonly Team[] =
  FINALISTS.length === 0 && import.meta.env.DEV ? SAMPLE_TEAMS : FINALISTS;
