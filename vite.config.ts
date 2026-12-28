import { defineConfig } from "vite-plus";

// Astro 本体の Vite 設定は `astro.config.mjs` の `vite` に記述する。
// このファイルは Vite+ のツールチェーン（`vp fmt` / `vp staged` など）の設定のみを持つ。
// ユニットテスト（`vp test`）の設定は、Astro の設定を読み込むため `vitest.config.ts` に分けている。
export default defineConfig({
  // コミット時（`.vite-hooks/pre-commit`）にステージ済みファイルを整形する。
  // Lint は ESLint のままなので、ここでは `vp check` ではなく整形のみを行う。
  staged: {
    "*": "vp fmt --no-error-on-unmatched-pattern",
  },
  fmt: {
    printWidth: 80,
    astro: true,
    svelte: true,
    ignorePatterns: ["pnpm-lock.yaml", ".vscode/"],
    overrides: [
      {
        files: ["*.svelte"],
        options: {
          useTabs: true,
          singleQuote: true,
          trailingComma: "none",
          printWidth: 100,
        },
      },
    ],
  },
});
