// チームカード（`components/players/TeamCard.astro`）の背景に敷く文字を作る。
//
// 背景の文字は、半角（BBH Bogle）なら 4 文字でカードの幅いっぱいになる大きさで表示する。
// 全角（LINE Seed JP）は 1 文字が半角の 2 倍以上の幅になるので、文字数を減らす。
// 半角と全角が混ざると大きさを決められないので、先頭と同じ種類の文字だけを使う。

/** 背景の文字に使う文字数の上限。 */
const MAX_NARROW_LENGTH = 4;
const MAX_WIDE_LENGTH = 2;

/** 半角の文字（空白を除く ASCII）かどうか。 */
function isNarrow(character: string): boolean {
  return /^[\u0021-\u007e]$/.test(character);
}

/**
 * 全角の文字で始まるかどうか。全角で始まる背景の文字は、小さめに表示する。
 */
export function startsWithWide(text: string): boolean {
  const [first] = text;
  return first !== undefined && !isNarrow(first);
}

/**
 * チーム名から、背景の文字を作る。
 *
 * 空白を除いた先頭から、同じ種類（半角か全角か）の文字が続くところまでを取る。
 * 半角は 4 文字まで（大文字にする）、全角は 2 文字まで。
 *
 * @example
 * abbreviate("Grow Muscles"); // "GROW"
 * abbreviate("オムライス"); // "オム"
 */
export function abbreviate(teamName: string): string {
  // 絵文字などを途中で切らないよう、文字（コードポイント）単位で数える
  const characters = [...teamName.replaceAll(/\s/gu, "")];
  const [first] = characters;
  if (first === undefined) return "";

  const narrow = isNarrow(first);
  const end = characters.findIndex(
    (character) => isNarrow(character) !== narrow,
  );
  const run = end === -1 ? characters : characters.slice(0, end);

  return run
    .slice(0, narrow ? MAX_NARROW_LENGTH : MAX_WIDE_LENGTH)
    .join("")
    .toUpperCase();
}
