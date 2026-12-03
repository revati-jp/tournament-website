import { defineMiddleware } from "astro:middleware";
import {
  getLatestTournament,
  getPathToErrorPage,
  getTournamentFromPath,
} from "@constants/tournaments";

// 開発サーバーで、存在しないパスにその大会の 404 ページを表示する。
// 本番環境では Worker（`worker/main.ts`）が同じ振り分けを行う。
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!import.meta.env.DEV || response.status !== 404) return response;

  const tournament =
    getTournamentFromPath(context.url.pathname) ?? getLatestTournament();
  const errorPagePath = getPathToErrorPage(tournament, 404);
  // 大会に 404 ページがない場合に、rewrite を繰り返さないようにする。
  if (context.url.pathname === errorPagePath) return response;

  const errorPage = await context.rewrite(errorPagePath);
  return new Response(errorPage.body, {
    status: 404,
    headers: errorPage.headers,
  });
});
