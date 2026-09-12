export interface Tournament {
  label: string;
  slug: string;
  type: TournamentType;
  startDate: string;
  endDate: string;
}

export type TournamentType = "community" | "tmp-cup";
