import {
  REVATI_STUDIO_WEBSITE_URL,
  REVATI_TWITTER_URL,
  REVATI_WEBSITE_URL,
} from "@utils";
import type { Sponsor } from "../types";

import ekatsuLogo from "../assets/sponsors/ekatsu.webp";
import revatiLogo from "../assets/sponsors/revati.webp";
import revatiStudioLogo from "../assets/sponsors/revati-studio.webp";
import withLogo from "../assets/sponsors/with.webp";

// ロゴは `assets/sponsors/` に置く。画像の作り方（大きさと圧縮のコマンド）は、
// 仕様書（`docs/tournaments/community/gateway2/sponsors.md` の「ロゴの画像の作り方」）を参照。

// TODO: スポンサーがこれですべてかは未確定。増えたら足す。
/** スポンサー。 */
export const SPONSORS: readonly Sponsor[] = [
  {
    name: "e活",
    logo: ekatsuLogo,
    details: {
      description:
        "e活は、コミュニティ大会への協賛を主軸にした応援プロジェクトです。協賛とあわせて、ストリーマーによるミラー配信で大会の現場を支えています。また、地方の企業とも連携し、コミュニティ同士がつながるきっかけを作っています。一つ一つは小さなコミュニティでも、お互いを知れば、シーン全体がもっと盛り上がる。",
      websiteUrl: "https://ekatsu-web.pages.dev",
      twitterUrl: "https://x.com/e_ekatsu",
    },
  },
];

/** パートナー。 */
export const PARTNERS: readonly Sponsor[] = [
  {
    name: "Overmatch WITH",
    logo: withLogo,
    details: {
      description:
        "Overmatch WITHは、オーバーウォッチのコミュニティ大会向けチームマッチングサービスです。1人で応募すると、一緒に出場するチームメイトをお探しします。東京メトロカップやX-STAGE SAKURA CUPなど、さまざまな大会と連携してきました。「出てみたいけれど、メンバーが足りない」。そんな方の、大会への第一歩を支えます。",
    },
  },
];

/** 運営。 */
export const ORGANIZERS: readonly Sponsor[] = [
  {
    name: "REVATI Studio",
    logo: revatiStudioLogo,
    details: {
      websiteUrl: REVATI_STUDIO_WEBSITE_URL,
      twitterUrl: "https://x.com/revati_studio",
    },
  },
  {
    name: "REVATI",
    logo: revatiLogo,
    details: {
      websiteUrl: REVATI_WEBSITE_URL,
      twitterUrl: REVATI_TWITTER_URL,
    },
  },
];
