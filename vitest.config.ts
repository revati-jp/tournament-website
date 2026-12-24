import { getViteConfig } from "astro/config";

// ユニットテスト（`vp test`）の設定。テストは、対象のファイルの隣に `*.test.ts` として置く。
//
// Astro の設定（`astro.config.mjs`）を読み込むので、import エイリアスや `.astro` の import が、
// Astro の実行時と同じように解決される。
// https://docs.astro.build/en/guides/testing/#vitest
//
// `vite.config.ts` の `test` に書かないのは、Astro の読み込みに 1 秒以上かかり、
// 整形やコミットのたびに読み込まれると遅くなるため。
export default getViteConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
