import { describe, expect, test } from "vite-plus/test";
import { abbreviate, startsWithWide } from "./watermark";

describe("abbreviate", () => {
  test.each([
    // 半角は 4 文字まで。大文字にする
    ["Grow Muscles", "GROW"],
    ["POMERANIANS", "POME"],
    ["lazuli youth", "LAZU"],
    // 空白は数えない
    ["Go To Gate", "GOTO"],
    ["  Grow　Muscles", "GROW"],
    // 全角は 2 文字まで
    ["オムライス", "オム"],
    ["ぐれーぷはりけーん", "ぐれ"],
    ["夜更かしクラブ", "夜更"],
    // 文字の種類が変わるところで止める
    ["T1ぐれーぷ", "T1"],
    ["ばTTVファンクラブ", "ば"],
    ["A", "A"],
    // 記号と数字も半角として数える
    ["#1 Team", "#1TE"],
    // サロゲートペアを途中で切らない
    ["𠮷野家ファン", "𠮷野"],
    ["", ""],
    ["   ", ""],
  ])("%j は %j", (teamName, expected) => {
    expect(abbreviate(teamName)).toBe(expected);
  });
});

describe("startsWithWide", () => {
  test.each([
    ["GROW", false],
    ["#1TE", false],
    ["オム", true],
    ["夜更", true],
    ["𠮷野", true],
    ["", false],
  ])("%j は %j", (text, expected) => {
    expect(startsWithWide(text)).toBe(expected);
  });
});
