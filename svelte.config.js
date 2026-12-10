// @ts-check
import { sveltePreprocess } from "svelte-preprocess";

/** @typedef {NonNullable<Parameters<typeof import("@astrojs/svelte").default>[0]>} SvelteConfig */

/**
 * すべての SCSS（`.astro` / `.scss` / `.svelte`）の先頭に挿入する共通の `@use`。
 * `astro.config.mjs` からも参照する。
 *
 * 大会専用の SCSS（`src/tournaments/<大会種類>/<大会>/styles/`）はここに追加せず、
 * 使うファイルごとに `@use` する。
 */
export const SCSS_PRELUDE = [
  '@use "src/styles/_color.scss" as *;',
  '@use "src/styles/_mixin.scss" as *;',
].join("\n");

/** @type {SvelteConfig} */
const config = {
  preprocess: sveltePreprocess({
    typescript: true,
    scss: {
      prependData: SCSS_PRELUDE,
    },
  }),
};

export default config;
