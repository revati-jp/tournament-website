import {
  REVATI_TWITTER_URL,
  REVATI_WEBSITE_URL,
  REVATI_YOUTUBE_URL,
} from "@utils";

import twitterXIcon from "@assets/logos/x_logo_white.svg";
import youtubeIcon from "@assets/logos/yt_icon_mono_dark.webp";
import revatiIcon from "@assets/revati/icon_white.svg";

export const GATEWAY_NAV_ITEMS = [
  { label: "ABOUT", href: "/community/gateway#about" },
  { label: "SCHEDULE", href: "/community/gateway#schedule" },
  { label: "REGULATIONS", href: "/community/gateway#regulations" },
  { label: "CAST", href: "/community/gateway#cast" },
  { label: "TEAMS", href: "/community/gateway#teams" },
  { label: "WATCH PARTY", href: "/community/gateway#watch-party" },
  { label: "SPONSORS", href: "/community/gateway#sponsors" },
];

export const GATEWAY_SOCIALS = [
  {
    label: "X.com",
    href: REVATI_TWITTER_URL,
    size: 28,
    iconImg: twitterXIcon,
  },
  {
    label: "YouTube",
    href: REVATI_YOUTUBE_URL,
    size: 34,
    iconImg: youtubeIcon,
  },
  {
    label: "REVATI",
    href: REVATI_WEBSITE_URL,
    size: 38,
    iconImg: revatiIcon,
  },
];
