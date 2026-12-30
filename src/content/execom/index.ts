import { team2026 } from "./2026";
import type { Committee } from "./types";

// Only register publicly announced committees. Never infer this from the date.
export const currentYear = 2026;
export const committees: Committee[] = [team2026];
export const currentTeam = committees.find(
  (team) => team.year === currentYear,
)!;

export function findTeam(year: string) {
  return committees.find((team) => String(team.year) === year);
}
