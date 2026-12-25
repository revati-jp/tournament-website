import type { CastMember } from "../types";

import hoshimiImage from "../assets/cast/hoshimi.webp";
import koreniteItomaImage from "../assets/cast/korenite-itoma.webp";
import oyatsuImage from "../assets/cast/oyatsu.webp";
import tallemiEllaImage from "../assets/cast/tallemi-ella.webp";
import testImage from "../assets/cast/test.webp";

// TODO: 【リリース前に必須】`PLACEHOLDER_` の付いた値はすべて仮の内容。決まり次第、差し替える。
// 写真は `assets/cast/` に置いて import し、仮の写真（`assets/cast/test.webp`）は消す。
// タルレミ・エラさんの日程。本戦 DAY2・DAY3 の見込みだが、未定
const PLACEHOLDER_HOST_ROLE = "本戦（日程未定）";
const PLACEHOLDER_IMAGE = testImage;

/** hoshimi さんは、実況・解説とウォッチパーティーの両方に出演する。 */
const HOSHIMI = {
  name: "hoshimi",
  description:
    "元Overwatch日本代表であり、現在は公式大会のキャスターとしても活躍。元日本代表視点の鋭い分析と、初心者の方にも分かりやすい丁寧な解説が魅力。",
  image: hoshimiImage,
  twitterUrl: "https://x.com/tf2hoshimi",
  youtubeUrl: "https://www.youtube.com/channel/UCrthRmSTaigZPzz9KGYVF2g",
  twitchUrl: "https://www.twitch.tv/hoshimi0000",
} as const satisfies Omit<CastMember, "role">;

/** 実況・解説。 */
export const CASTERS: readonly CastMember[] = [
  { ...HOSHIMI, role: "解説 - 本戦 DAY1・DAY3" },
  {
    name: "Mimoza",
    role: "解説 - 本戦 DAY2",
    description:
      "元VARREL所属のプロ選手であり、現在はOWCS公式キャスターとして活躍。全ロールチャンピオン到達の実力と、元プロ選手ならではの視点を活かした解説が魅力。",
    image: PLACEHOLDER_IMAGE,
    twitterUrl: "https://x.com/mimoza_ow",
    youtubeUrl: "https://www.youtube.com/@Mimoza_ow",
    twitchUrl: "https://www.twitch.tv/mimoza_ow",
  },
  {
    name: "おやつ",
    role: "実況 - 本戦 DAY3",
    description:
      "OWCS公式キャスターとして、世界大会をはじめ数々の大会で実況を担当。ハースストーン日本代表、ポケモン世界大会出場の経歴を持ち、競技者の目線も活かした熱い実況が魅力。",
    image: oyatsuImage,
    twitterUrl: "https://x.com/oyaaa",
    twitchUrl: "https://www.twitch.tv/oyatsu",
  },
  {
    name: "是以いとま",
    role: "実況 - 本戦 DAY1・DAY2",
    description:
      "OWCS JAPAN初の女性公式キャスター。大会実況を担当しながら、ストリーマーとしても活動しており、「熱血系ギャル」として明るい声色やトークで人気を集める。",
    image: koreniteItomaImage,
    twitterUrl: "https://x.com/koretoma_",
    twitchUrl: "https://www.twitch.tv/kn_itoma",
  },
];

/** ウォッチパーティーの出演者。 */
export const WATCH_PARTY_HOSTS: readonly CastMember[] = [
  {
    name: "タルレミ・エラ",
    role: PLACEHOLDER_HOST_ROLE,
    description:
      "Overwatchの伝道師として多大な人気を誇るVtuber。影響力も非常に大きく、彼女の配信を通じて競技シーンに興味を持つファンも数多い。本大会では、若手プレイヤーたちの活躍を視聴者と一緒に見届けます！",
    image: tallemiEllaImage,
    twitterUrl: "https://x.com/Tallemi_Ella",
    youtubeUrl: "https://www.youtube.com/@Tallemi_Ella",
    twitchUrl: "https://www.twitch.tv/tallemi_ella",
  },
  // 実況・解説を担当しない日に、ウォッチパーティーを行う
  { ...HOSHIMI, role: "本戦 DAY2" },
];
