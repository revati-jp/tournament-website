import type { CastMember } from "../types";

import testImage from "../assets/cast/test.webp";

// TODO: 【リリース前に必須】すべて仮の内容。出演者が決まり次第、差し替える。
// 写真は `assets/cast/` に置いて import し、仮の写真（`assets/cast/test.webp`）は消す。
const PLACEHOLDER_MEMBER = {
  name: "田中 太郎",
  description:
    "吾輩は猫である。名前はまだ無い。どこで生れたか頓と見当がつかぬ。何でも薄暗いじめじめした所でニャーニャー泣いて居た事丈は記憶して居る。吾輩はこゝで始めて人間といふものを見た。",
  image: testImage,
  twitterUrl: "https://x.com/revati_jp",
  twitchUrl: "https://www.twitch.tv/",
} as const satisfies Omit<CastMember, "role">;

/** 実況・解説。 */
export const CASTERS: readonly CastMember[] = [
  { ...PLACEHOLDER_MEMBER, role: "実況 - DAY1・DAY2" },
  { ...PLACEHOLDER_MEMBER, role: "実況 - DAY3" },
  { ...PLACEHOLDER_MEMBER, role: "解説 - DAY1・DAY3" },
  { ...PLACEHOLDER_MEMBER, role: "解説 - DAY2" },
];

/** ウォッチパーティーの出演者。 */
export const WATCH_PARTY_HOSTS: readonly CastMember[] = Array.from(
  { length: 3 },
  () => ({
    ...PLACEHOLDER_MEMBER,
    role: "DAY ?",
    youtubeUrl: "https://www.youtube.com/",
  }),
);
