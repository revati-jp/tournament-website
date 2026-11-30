import { BASE_PATH } from "./tournament";
import {
  REVATI_TWITTER_URL,
  REVATI_WEBSITE_URL,
  REVATI_YOUTUBE_URL,
} from "@utils";

import twitterXIcon from "@assets/logos/x_logo_white.svg";
import youtubeIcon from "@assets/logos/yt_icon_mono_dark.webp";
import revatiIcon from "@assets/revati/icon_white.svg";

export const NAV_ITEMS = [
  { label: "ABOUT", href: `${BASE_PATH}#about` },
  { label: "SCHEDULE", href: `${BASE_PATH}#schedule` },
  { label: "REGULATIONS", href: `${BASE_PATH}#regulations` },
  { label: "CAST", href: `${BASE_PATH}#cast` },
  { label: "TEAMS", href: `${BASE_PATH}#teams` },
  { label: "WATCH PARTY", href: `${BASE_PATH}#watch-party` },
  { label: "SPONSORS", href: `${BASE_PATH}#sponsors` },
];

export const SOCIALS = [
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
