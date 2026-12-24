// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import svelte from "@astrojs/svelte";
import license from "rollup-plugin-license";

import {
  getLatestTournament,
  getPathToErrorPage,
} from "./src/constants/tournaments.ts";
import { TEAMS } from "./src/tournaments/community/gateway2/constants/teams.ts";
import { collectWideCharacters } from "./src/tournaments/community/gateway2/utils/watermark.ts";
import { collectLicenses } from "./scripts/collect-licenses.ts";
import { SCSS_PRELUDE } from "./svelte.config.js";

const ALLOWED_LICENSES = ["MIT", "ISC"];

/** @type {string[]} */
const VERIFIED_UNLICENSED_PACKAGES = [];

/**
 * 最新の大会の 404 ページを、ルートの `/404`（ビルド後は `404.html`）としても出力する。
 *
 * Worker を通さないパス（`wrangler.jsonc` の `run_worker_first` を参照）や
 * `astro preview` では、ルートの `404.html` が 404 ページとして使われる。
 *
 * @returns {import("astro").AstroIntegration}
 */
function rootNotFoundPage() {
  return {
    name: "root-not-found-page",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        const path = getPathToErrorPage(getLatestTournament(), 404);
        injectRoute({
          pattern: "/404",
          entrypoint: `./src/pages${path}.astro`,
        });
      },
    },
  };
}

/**
 * `/licenses` ページが読み込む `.astro/licenses.json` を生成する。
 *
 * `astro dev` / `astro build` / `astro sync` などのどのコマンドでも最初に実行されるので、
 * 事前に `pnpm run licenses` を実行する必要はない。
 *
 * @returns {import("astro").AstroIntegration}
 */
function licensesJson() {
  return {
    name: "licenses-json",
    hooks: {
      "astro:config:setup": async ({ logger }) => {
        await collectLicenses();
        logger.info("licenses.json を生成しました。");
      },
    },
  };
}

/** gateway2 のチームカードの背景の文字に使う、全角の文字。 */
const watermarkCharacters = collectWideCharacters(TEAMS);

/**
 * LINE Seed JP の太さ 800。背景の文字に使う文字だけを読み込む。
 *
 * 日本語のフォントは 100 個以上のファイルに分かれていて、太さを 1 つ足すと、
 * その数だけの `@font-face` が全ページの HTML に入る（約 95KB）。数文字のために足すには大きすぎる。
 *
 * 使う文字がないあいだ（表示するチームが空のとき）も、設定は外さず、仮の 1 文字を渡す。
 * 設定の有無で `<Font>` の型やスタイルを切り替えずに済ませるため。読み込まれるのは `@font-face` 1 個だけ。
 */
const LINE_SEED_JP_800_GLYPHS =
  0 < watermarkCharacters.length ? watermarkCharacters.join("") : "あ";

// https://astro.build/config
export default defineConfig({
  trailingSlash: "never",
  fonts: [
    {
      name: "Noto Sans JP",
      cssVariable: "--font-noto-sans-jp",
      provider: fontProviders.google(),
      subsets: ["japanese", "latin"],
    },
    {
      name: "Zalando Sans Expanded",
      cssVariable: "--font-zalando-sans-expanded",
      provider: fontProviders.fontsource(),
      weights: [500],
    },
    {
      name: "Sofia Sans Extra Condensed",
      cssVariable: "--font-sofia-sans-extra-condensed",
      provider: fontProviders.fontsource(),
      weights: [800, 900],
    },
    {
      name: "LINE Seed JP",
      cssVariable: "--font-line-seed-jp",
      provider: fontProviders.google(),
      subsets: ["japanese", "latin"],
      weights: [400, 700],
    },
    {
      name: "LINE Seed JP",
      cssVariable: "--font-line-seed-jp-800",
      provider: fontProviders.google(),
      weights: [800],
      options: { experimental: { glyphs: [LINE_SEED_JP_800_GLYPHS] } },
      // 載っていない文字を、後ろに続けたふつうの LINE Seed JP で表示できるようにする
      fallbacks: [],
    },
    {
      name: "Funnel Display",
      cssVariable: "--font-funnel-display",
      provider: fontProviders.fontsource(),
      weights: [400, 700],
      // 和欧混植で、後ろに日本語のフォントを続けられるようにする。
      // 既定の `sans-serif` があると、日本語がそこで表示されてしまう。
      fallbacks: [],
    },
    {
      name: "BBH Bogle",
      cssVariable: "--font-bbh-bogle",
      provider: fontProviders.google(),
      subsets: ["latin"],
      weights: [400],
      // Funnel Display と同じく、後ろに日本語のフォントを続けられるようにする。
      fallbacks: [],
    },
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: SCSS_PRELUDE,
          // `SCSS_PRELUDE` 内のパスをプロジェクトルートから解決する
          loadPaths: [import.meta.dirname],
        },
      },
    },
    plugins: [
      license({
        thirdParty: {
          allow: {
            test: ({ name, license }) => {
              if (license === undefined || license === null || license === "")
                return (
                  name !== null && VERIFIED_UNLICENSED_PACKAGES.includes(name)
                );
              return ALLOWED_LICENSES.some(
                (allowed) => license === allowed || license === `(${allowed})`,
              );
            },
            failOnUnlicensed: true,
            failOnViolation: true,
          },
          output: () => {},
        },
      }),
    ],
  },

  integrations: [svelte(), rootNotFoundPage(), licensesJson()],
});
