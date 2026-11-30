// @ts-check
import { sveltePreprocess } from "svelte-preprocess";

/** @typedef {NonNullable<Parameters<typeof import("@astrojs/svelte").default>[0]>} SvelteConfig */

/**
 * すべての SCSS（`.astro` / `.scss` / `.svelte`）の先頭に挿入する共通の `@use`。
 * `astro.config.mjs` からも参照する。
 */
export const SCSS_PRELUDE = [
  '@use "src/styles/_color.scss" as *;',
  '@use "src/styles/_mixin.scss" as *;',
  '@use "src/styles/community/gateway/_index.scss" as commGateway;',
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
