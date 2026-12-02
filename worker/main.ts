import {
  getCurrentDateInJapan,
  getLatestTournament,
  getLatestTournamentByType,
  getOngoingTournamentsByType,
  getPathToErrorPage,
  getPathToTournament,
  getTournamentFromPath,
  isTournamentEnded,
  TOURNAMENTS,
} from "@constants/tournaments";
import type { Tournament, TournamentType } from "@app-types";

const latest = getPathToTournament(getLatestTournament());

interface Env {
  ASSETS: Fetcher;
}

function redirect(location: string) {
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

function isTournamentType(type: string): type is TournamentType {
  return TOURNAMENTS.some((t) => t.type === type);
}

/**
 * 大会のエラーページを、指定のステータスコードで返す。
 * エラーページを取得できなければ `undefined` を返す。
 */
async function fetchErrorPage(
  env: Env,
  url: URL,
  tournament: Tournament,
  statusCode: 404 | 500,
): Promise<Response | undefined> {
  try {
    const page = await env.ASSETS.fetch(
      new URL(getPathToErrorPage(tournament, statusCode), url),
    );
    if (page.status !== 200) return undefined;

    return new Response(page.body, {
      status: statusCode,
      headers: page.headers,
    });
  } catch {
    return undefined;
  }
}

function rewriteTournamentPage(
  response: Response,
  tournament: Tournament,
): Response {
  const currentDate = getCurrentDateInJapan();
  const isEnded = isTournamentEnded(tournament, currentDate);
  const ongoingTournamentKeys = new Set(
    getOngoingTournamentsByType(tournament.type, currentDate).map(
      ({ type, slug }) => `${type}/${slug}`,
    ),
  );

  const rewriter = new HTMLRewriter()
    .on("[data-tournament-announcement]", {
      element(element) {
        if (isEnded) {
          element.removeAttribute("hidden");
        } else {
          element.setAttribute("hidden", "");
        }
      },
    })
    .on("[data-ongoing-tournaments]", {
      element(element) {
        if (0 < ongoingTournamentKeys.size) {
          element.removeAttribute("hidden");
        } else {
          element.setAttribute("hidden", "");
        }
      },
    })
    .on("[data-ongoing-tournament-link]", {
      element(element) {
        const tournamentKey = element.getAttribute("data-tournament-key");

        if (
          tournamentKey !== null &&
          ongoingTournamentKeys.has(tournamentKey)
        ) {
          element.removeAttribute("hidden");
        } else {
          element.setAttribute("hidden", "");
        }
      },
    });

  const headers = new Headers(response.headers);
  // 本文を書き換えるため、元の静的ファイルの長さと検証子は引き継がない。
  headers.delete("Content-Length");
  headers.delete("ETag");
  headers.set("Cache-Control", "no-store");

  return rewriter.transform(
    new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    }),
  );
}

async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  // `/` は最新の大会へリダイレクト
  if (url.pathname === "/") {
    return redirect(latest);
  }

  const segments = url.pathname.split("/").filter(Boolean);

  // `/<tournament-type>/` はそのtypeの最新の大会へリダイレクト
  if (segments.length === 1) {
    const tournamentType = segments[0];

    if (isTournamentType(tournamentType)) {
      const tournament = getLatestTournamentByType(tournamentType);
      return redirect(getPathToTournament(tournament));
    }
  }

  // 末尾スラッシュ付きURLは、ルート以外を末尾スラッシュなしへ統一
  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    return redirect(`${url.pathname.slice(0, -1)}${url.search}`);
  }

  let response = await env.ASSETS.fetch(request);
  let tournament = getTournamentFromPath(url.pathname);
  const latestTournament = getLatestTournament();

  // 静的アセットの配信は、例外を投げずに 5xx を返して失敗することがある。
  // 本文を 500 ページに差し替え、ステータスと Retry-After は元の応答のまま返す。
  if (500 <= response.status) {
    const errorPage = await fetchErrorPage(
      env,
      url,
      tournament ?? latestTournament,
      500,
    );
    if (errorPage === undefined) return response;

    const headers = new Headers(errorPage.headers);
    const retryAfter = response.headers.get("Retry-After");
    if (retryAfter !== null) headers.set("Retry-After", retryAfter);

    return new Response(errorPage.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  // ページがない場合、この時点の応答はルートの `404.html`、
  // つまり最新の大会の 404 ページ（`astro.config.mjs` を参照）。
  // 最新ではない大会のサイト内でだけ、その大会の 404 ページに差し替える。
  if (response.status === 404) {
    const errorPage =
      tournament !== undefined && tournament !== latestTournament
        ? await fetchErrorPage(env, url, tournament, 404)
        : undefined;

    if (errorPage === undefined) {
      tournament = latestTournament;
    } else {
      response = errorPage;
    }
  }

  const contentType = response.headers.get("Content-Type");

  if (
    tournament !== undefined &&
    contentType !== null &&
    contentType.includes("text/html")
  ) {
    return rewriteTournamentPage(response, tournament);
  }

  // 大会ページ以外はAstroの静的ファイルをそのまま返す
  return response;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return await handleRequest(request, env);
    } catch (error) {
      console.error(error);

      // 404 と同じく、大会サイト外のパスでは最新の大会の 500 ページを使う。
      const url = new URL(request.url);
      const tournament =
        getTournamentFromPath(url.pathname) ?? getLatestTournament();
      const errorPage = await fetchErrorPage(env, url, tournament, 500);
      return (
        errorPage ??
        new Response("サーバー内部でエラーが発生しました。", { status: 500 })
      );
    }
  },
};
