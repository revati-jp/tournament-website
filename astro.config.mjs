// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import svelte from "@astrojs/svelte";
import license from "rollup-plugin-license";

import { SCSS_PRELUDE } from "./svelte.config.js";

const ALLOWED_LICENSES = ["MIT", "ISC"];

/** @type {string[]} */
const VERIFIED_UNLICENSED_PACKAGES = [];

// https://astro.build/config
export default defineConfig({
  trailingSlash: "never",
  fonts: [
    {
      name: "Noto Sans JP",
      cssVariable: "--font-noto-sans-jp",
      provider: fontProviders.fontsource(),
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

  integrations: [svelte()],
});
