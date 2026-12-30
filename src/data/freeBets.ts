import type { BookId } from "./books";

// Real +EV plays from Dec 28, 2026, about 2:09 PM ET. Frozen examples: /free-ev-bets shows the date.
export const FREE_BETS_DATE = "Dec 28, 2026";

export interface FreeBet {
  title: string;
  league: string;
  market: string;
  book: BookId;
  odds: string | number;
  ev: number;
  away: { name: string; logo?: string | null; abbr: string };
  home: { name: string; logo?: string | null; abbr: string };
}

export const FREE_BETS: FreeBet[] = [
  {
    title: "Under 45",
    league: "NFL",
    market: "Total",
    book: "bovada",
    odds: "−110",
    ev: 6.5,
    away: {
      name: "Houston Texans",
      logo: "/img/teams/football-93.webp",
      abbr: "HOU",
    },
    home: {
      name: "Green Bay Packers",
      logo: "/img/teams/football-92.webp",
      abbr: "GB",
    },
  },
  {
    title: "Miami Dolphins +7.5",
    league: "NFL",
    market: "Spread",
    book: "betmgm",
    odds: "+275",
    ev: 4.8,
    away: {
      name: "Buffalo Bills",
      logo: "/img/teams/football-84.webp",
      abbr: "BUF",
    },
    home: {
      name: "Miami Dolphins",
      logo: "/img/teams/football-100.webp",
      abbr: "MIA",
    },
  },
  {
    title: "Philadelphia Eagles +10.5",
    league: "NFL",
    market: "Spread",
    book: "bet365",
    odds: "+225",
    ev: 4.7,
    away: {
      name: "Philadelphia Eagles",
      logo: "/img/teams/football-106.webp",
      abbr: "PHI",
    },
    home: {
      name: "San Francisco 49ers",
      logo: "/img/teams/football-108.webp",
      abbr: "SF",
    },
  },
  {
    title: "Cleveland Cavaliers to win",
    league: "NBA",
    market: "Moneyline",
    book: "bally_bet",
    odds: "+340",
    ev: 4.5,
    away: {
      name: "Cleveland Cavaliers",
      logo: "/img/teams/basketball-14353.webp",
      abbr: "CLE",
    },
    home: {
      name: "Boston Celtics",
      logo: "/img/teams/basketball-14349.webp",
      abbr: "BOS",
    },
  },
  {
    title: "Memphis −10",
    league: "NCAAF",
    market: "Spread",
    book: "bovada",
    odds: "+110",
    ev: 4.1,
    away: {
      name: "Memphis",
      logo: "/img/teams/football-229.webp",
      abbr: "MEM",
    },
    home: {
      name: "Louisiana Tech",
      logo: "/img/teams/football-220.webp",
      abbr: "LT",
    },
  },
  {
    title: "Over 50.5",
    league: "NFL",
    market: "Total",
    book: "courtside",
    odds: "+220",
    ev: 4,
    away: {
      name: "Kansas City Chiefs",
      logo: "/img/teams/football-96.webp",
      abbr: "KC",
    },
    home: {
      name: "Los Angeles Chargers",
      logo: "/img/teams/football-98.webp",
      abbr: "LAC",
    },
  },
];
