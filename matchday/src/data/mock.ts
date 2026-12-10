import type { StandingRow } from "../types";

export const standings: StandingRow[] = [
  {
    position: 1,
    team: {
      id: 86,
      name: "Real Madrid FC",
      shortName: "Real Madrid",
      tla: "RMA",
      crest: "https://crests.football-data.org/86.png",
    },
    playedGames: 34,
    form: "W,W,W,W,W",
    won: 25,
    draw: 6,
    lost: 3,
    points: 81,
    goalsFor: 73,
    goalsAgainst: 29,
    goalDifference: 44,
  },

  {
    position: 2,
    team: {
      id: 85,
      name: "Barcelona FC",
      shortName: "Barcelona",
      tla: "BAR",
      crest: "https://crests.football-data.org/86.png",
    },
    playedGames: 34,
    form: "W,W,W,W,D",
    won: 24,
    draw: 7,
    lost: 3,
    points: 79,
    goalsFor: 77,
    goalsAgainst: 23,
    goalDifference: 54,
  },

  {
    position: 3,
    team: {
      id: 87,
      name: "Atletico Madrid FC",
      shortName: "Atletico Madrid",
      tla: "AMA",
      crest: "https://crests.football-data.org/86.png",
    },
    playedGames: 34,
    form: "W,W,W,W,L",
    won: 24,
    draw: 6,
    lost: 4,
    points: 78,
    goalsFor: 70,
    goalsAgainst: 30,
    goalDifference: 40,
  },
];
