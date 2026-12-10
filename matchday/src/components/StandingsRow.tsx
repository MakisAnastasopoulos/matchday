import type { StandingRow } from "../types";

type StandingsRowProps = {
  row: StandingRow;
};

export function StandingsRow({ row }: StandingsRowProps) {
  return (
    <li>
      {row.position}. {row.team.shortName} {row.points}
    </li>
  );
}
