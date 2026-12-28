import { getPathToTournament, getTournament } from "@constants/tournaments";

// 大会の種類と slug を書くのはこのファイルだけにする。
// 大会フォルダ内の他のファイルは、ここから大会の情報やパスを参照する。

/** この大会の情報。 */
export const TOURNAMENT = getTournament("community", "gateway2");

/** この大会サイトのルートパス（例: `/community/gateway2`）。 */
export const BASE_PATH = getPathToTournament(TOURNAMENT);
