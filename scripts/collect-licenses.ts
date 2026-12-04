import * as fs from "node:fs/promises";
import { getDependencies, getLicenseText } from "@quantco/pnpm-licenses";
import type { Dependency } from "@app-types";

/**
 * 本番用の依存パッケージのライセンス情報を集めて、`.astro/licenses.json` に書き出す。
 *
 * `astro.config.mjs` のインテグレーションから、Astro のコマンドを実行するたびに呼ばれる。
 * `pnpm run licenses` で単体でも実行できる。
 */
export async function collectLicenses(): Promise<void> {
  const dependencies = await getDependencies(
    { prod: true },
    {
      stdin: false,
      stdout: false,
      inputFile: undefined,
      outputFile: "",
    },
  );

  const output: Dependency[] = [];
  for (const dependency of dependencies) {
    const { licenseText } = await getLicenseText(dependency);
    if (dependency.homepage && !isSafeHomepageURL(dependency.homepage)) {
      throw new Error(
        `Unsafe homepage URL found: "${dependency.homepage}" (${dependency.name}@${dependency.version})`,
      );
    }

    output.push({
      name: dependency.name,
      version: dependency.version,
      license: dependency.license,
      homepage: dependency.homepage,
      licenseText,
    });
  }

  output.sort((a, b) => a.version.localeCompare(b.version));
  output.sort((a, b) => a.name.localeCompare(b.name));

  await fs.mkdir(".astro", { recursive: true });
  await fs.writeFile(".astro/licenses.json", JSON.stringify(output, null, 2));
}

function isSafeHomepageURL(inputURL: string): boolean {
  const url = new URL(inputURL);
  return ["http:", "https:"].includes(url.protocol);
}

// `pnpm run licenses` などで直接実行されたときだけ、その場で生成する。
if (import.meta.main === true) {
  await collectLicenses();
  console.log("Successfully generated licenses.json!");
}
