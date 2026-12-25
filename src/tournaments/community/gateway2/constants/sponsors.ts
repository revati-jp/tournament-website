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
      description:
        "REVATI Studioは、eスポーツチーム「REVATI」から生まれたクリエイティブスタジオです。映像、デザイン、イラスト、音楽、翻訳、Web開発まで、幅広い制作をまとめてお引き受けします。「GATEWAY」では、キービジュアルや映像、配信画面など、大会を彩るクリエイティブを手がけています。制作のご依頼・ご相談は、公式サイトから受け付けています。",
      websiteUrl: REVATI_STUDIO_WEBSITE_URL,
      twitterUrl: "https://x.com/revati_studio",
    },
  },
  {
    name: "REVATI",
    logo: revatiLogo,
    details: {
      description:
        "REVATIは、2022年に発足したeスポーツチームです。オーバーウォッチとレインボーシックス シージの競技部門を中心に、ストリーマーやクリエイターも所属しています。競技に挑むだけでなく、若手選手が活躍できる場づくりにも力を入れ、コミュニティ大会「GATEWAY」を主催しています。思うように勝てないときも、粘り強く、最後までやり遂げる。その姿勢で挑戦を続けています。",
      websiteUrl: REVATI_WEBSITE_URL,
      twitterUrl: REVATI_TWITTER_URL,
    },
  },
];
