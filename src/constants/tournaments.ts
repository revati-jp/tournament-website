import type { Tournament, TournamentType } from "@app-types";

// より新しい大会が前に来るようにすること。
export const TOURNAMENTS = [
  {
    label: 'REVATI Community CUP "Gateway"',
    slug: "gateway",
    type: "community",
    startDate: "2026-05-02",
    endDate: "2026-05-06",
  },
] as const satisfies Tournament[];

export function getLatestTournament(): Tournament {
  const latest = TOURNAMENTS[0];
  if (latest === undefined) throw new Error("Tournament not found");
  return latest;
}

export function getLatestTournamentByType(type: TournamentType): Tournament {
  const latest = TOURNAMENTS.find((t) => t.type === type);
  if (latest === undefined)
    throw new Error(`Tournament not found for type: ${type}`);
  return latest;
}

type GetTournamentsByType<T extends TournamentType> = Extract<
  (typeof TOURNAMENTS)[number],
  { type: T }
>;

export function getTournament<T extends TournamentType>(
  type: T,
  slug: GetTournamentsByType<T>["slug"],
): Tournament {
  const tournament = TOURNAMENTS.find(
    (t) => t.type === type && t.slug === slug,
  );
  if (tournament === undefined)
    throw new Error(`Tournament not found for slug: ${slug}`);
  return tournament;
}

export function getPathToTournament(tournament: Tournament) {
  return `/${tournament.type}/${tournament.slug}`;
}

/** パス（例: `/community/gateway/schedules`）が属する大会を返す。 */
export function getTournamentFromPath(
  pathname: string,
): Tournament | undefined {
  const [type, slug] = pathname.split("/").filter((segment) => segment !== "");
  if (type === undefined || slug === undefined) return undefined;

  return TOURNAMENTS.find(
    (tournament) => tournament.type === type && tournament.slug === slug,
  );
}

/**
 * 大会のエラーページ（`src/pages/<大会種類>/<大会>/<ステータスコード>.astro`）のパスを返す。
 */
export function getPathToErrorPage(
  tournament: Tournament,
  statusCode: 404 | 500,
) {
  return `${getPathToTournament(tournament)}/${statusCode}`;
}

export function getCurrentDateInJapan(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (year === undefined || month === undefined || day === undefined) {
    throw new Error("Failed to format current date");
  }

  return `${year}-${month}-${day}`;
}

export function isTournamentOngoing(
  tournament: Tournament,
  currentDate: string,
): boolean {
  return (
    tournament.startDate <= currentDate && currentDate <= tournament.endDate
  );
}

export function isTournamentEnded(
  tournament: Tournament,
  currentDate: string,
): boolean {
  return tournament.endDate < currentDate;
}

export function getOngoingTournamentsByType(
  type: TournamentType,
  currentDate: string,
): Tournament[] {
  return TOURNAMENTS.filter(
    (tournament) =>
      tournament.type === type && isTournamentOngoing(tournament, currentDate),
  );
}
