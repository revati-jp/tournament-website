import { describe, expect, test } from "vite-plus/test";
import {
  abbreviate,
  collectWideCharacters,
  getWatermark,
  startsWithWide,
} from "./watermark";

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

describe("getWatermark", () => {
  test("指定がなければ、チーム名から作る", () => {
    expect(getWatermark({ name: "Grow Muscles", players: [] })).toBe("GROW");
  });

  test("指定があれば、それを使う", () => {
    expect(
      getWatermark({ name: "NEXT GATE", watermark: "NXGT", players: [] }),
    ).toBe("NXGT");
  });
});

describe("collectWideCharacters", () => {
  test("全角の文字だけを、重複なしで集める", () => {
    expect(
      collectWideCharacters([
        { name: "Grow Muscles", players: [] },
        { name: "オムライス", players: [] },
        { name: "オムレツ", players: [] },
        { name: "NEXT GATE", watermark: "夜N", players: [] },
      ]),
    ).toEqual(["オ", "ム", "夜"]);
  });

  test("全角の文字がなければ空", () => {
    expect(collectWideCharacters([])).toEqual([]);
    expect(collectWideCharacters([{ name: "Grow", players: [] }])).toEqual([]);
  });
});
