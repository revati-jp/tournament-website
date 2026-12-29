import { describe, expect, test } from "vite-plus/test";
import { removeTrailingSlash } from "./pathname";

describe("removeTrailingSlash", () => {
  test.each([
    ["/community/gateway/", "/community/gateway"],
    ["/community/gateway", "/community/gateway"],
    ["/", "/"],
    // 外部サイトの URL として扱われるパスを返さない
    ["//example.com/", "/example.com"],
    ["///example.com/", "/example.com"],
    ["//example.com//", "/example.com/"],
    ["//", "/"],
    ["///", "/"],
  ])("%j は %j", (pathname, expected) => {
    expect(removeTrailingSlash(pathname)).toBe(expected);
  });

  test.each([
    "https://tournament.revati.jp//example.com/",
    "https://tournament.revati.jp/\\example.com/",
    "https://tournament.revati.jp/.//example.com/",
    "https://tournament.revati.jp/\t/example.com/",
    "https://tournament.revati.jp/%2Fexample.com/",
  ])("%j の転送先は同じサイト内", (href) => {
    const url = new URL(href);
    const location = new URL(removeTrailingSlash(url.pathname), url);
    expect(location.origin).toBe(url.origin);
  });
});
