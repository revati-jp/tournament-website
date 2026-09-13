import {
  getCurrentDateInJapan,
  getLatestTournament,
  getLatestTournamentByType,
  getOngoingTournamentsByType,
  getPathToTournament,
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

function getTournamentFromPath(segments: string[]): Tournament | undefined {
  const [type, slug] = segments;
  if (type === undefined || slug === undefined) return undefined;

  return TOURNAMENTS.find(
    (tournament) => tournament.type === type && tournament.slug === slug,
  );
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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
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

    const response = await env.ASSETS.fetch(request);
    const tournament = getTournamentFromPath(segments);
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
  },
};
