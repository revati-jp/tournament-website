import type { ImageMetadata } from "astro";
import {
  REVATI_COMMUNITY_CUP_TWITTER_URL,
  REVATI_STUDIO_WEBSITE_URL,
  REVATI_WEBSITE_URL,
} from "@utils";
import { BASE_PATH } from "./tournament";

import twitterXLogo from "@assets/logos/x_logo_white.svg";
import revatiIcon from "@assets/revati/icon_white.svg";
import revatiStudioLogo from "@assets/revati/studio_logo_white.svg";

// ナビゲーションメニュー（`components/navigation/NavigationMenu.astro`）に表示する内容。
// PC のサイドバーとスマートフォンのドロワーメニューで同じ内容を使う。
// 項目（`NAV_ITEMS`）と SNS（`SOCIAL_LINKS`）は、フッター（`components/Footer.astro`）でも使う。

interface NavItem {
  label: string;
  href: string;
}

interface SocialLink {
  label: string;
  href: string;
  icon: ImageMetadata;
  /** 表示するときの高さ（px）。幅は画像の縦横比から決まる。 */
  height: number;
}

/**
 * ナビゲーションの項目。
 *
 * ホームのセクションを指す項目は `${BASE_PATH}#<セクションの id>` と書き、ページ内の並び順どおりに並べる。
 * 表示中のセクションに対応する項目は、自動で現在地として強調される
 * （`components/navigation/NavList.astro` を参照）。
 * ページの先頭のセクションの id は `top` にする。
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Top", href: `${BASE_PATH}#top` },
  { label: "Concept", href: `${BASE_PATH}#concept` },
  { label: "Regulations", href: `${BASE_PATH}#regulations` },
  { label: "Schedule", href: `${BASE_PATH}#schedule` },
  { label: "Players", href: `${BASE_PATH}#players` },
  { label: "Contents", href: `${BASE_PATH}#contents` },
  { label: "Cast", href: `${BASE_PATH}#cast` },
  // セクションの見出しは "Sponsors & Partners"。ナビゲーションでは略して表示する。
  { label: "Sponsors", href: `${BASE_PATH}#sponsors` },
];

/**
 * 応募フォームへのボタン。
 *
 * 応募フォームはチーム用と個人用の 2 つがあるので、両方のボタンがある Regulations セクションを指す。
 * 応募の前に出場資格が目に入るよう、ボタンの位置ではなくセクションの先頭にする。
 */
export const ENTRY_BUTTON = {
  label: "大会に応募する",
  href: `${BASE_PATH}#regulations`,
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "REVATI Studio",
    href: REVATI_STUDIO_WEBSITE_URL,
    icon: revatiStudioLogo,
    height: 30,
  },
  {
    label: "REVATI",
    href: REVATI_WEBSITE_URL,
    icon: revatiIcon,
    height: 40,
  },
  {
    label: "X",
    href: REVATI_COMMUNITY_CUP_TWITTER_URL,
    icon: twitterXLogo,
    height: 31,
  },
];
