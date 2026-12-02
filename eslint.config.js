// @ts-check
import { defineConfig } from "eslint/config";
import eslint from "@eslint/js";
import tsEslint from "typescript-eslint";
import globals from "globals";

import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginSvelte from "eslint-plugin-svelte";

import svelteConfig from "./svelte.config.js";

export default defineConfig([
  eslint.configs.recommended,
  ...tsEslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  ...eslintPluginAstro.configs["jsx-a11y-recommended"],
  ...eslintPluginSvelte.configs.recommended,
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        // `<script lang="ts">` を TypeScript として解析する
        parser: tsEslint.parser,
        svelteConfig,
      },
    },
  },
  {
    // Node.js で実行するスクリプトと、ルートの設定ファイル
    files: ["scripts/**/*.ts", "scripts/**/*.js", "*.config.{js,mjs,ts}"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    rules: {
      eqeqeq: ["error", "always"],
      // "@typescript-eslint/strict-boolean-expressions": "error",
    },
  },
  {
    ignores: ["src/layouts/BaseLayout.astro"],
  },
]);
