// @ts-check
import { sveltePreprocess } from "svelte-preprocess";

/** @typedef {NonNullable<Parameters<typeof import("@astrojs/svelte").default>[0]>} SvelteConfig */

/** @type {SvelteConfig} */
const config = {
  preprocess: sveltePreprocess({
    typescript: true,
    scss: {
      prependData: [
        '@use "src/styles/_color.scss" as *;',
        '@use "src/styles/_mixin.scss" as *;',
        '@use "src/styles/community/gateway/_index.scss" as commGateway;',
      ].join("\n"),
    },
  }),
};

export default config;
