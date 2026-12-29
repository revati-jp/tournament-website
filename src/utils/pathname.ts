/**
 * パスの末尾のスラッシュを 1 つ除いた、同じサイト内のリダイレクト先のパスを返す。
 *
 * `//example.com` のようにスラッシュが 2 つ以上で始まる `Location` は、ブラウザが別サイトの URL として扱う。
 * 外部サイトへ転送されないように、先頭のスラッシュは 1 つにまとめる。
 */
export function removeTrailingSlash(pathname: string): string {
  const path = pathname.replace(/^\/+/, "/");
  return path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;
}
