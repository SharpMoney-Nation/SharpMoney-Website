import type { BookId } from './books';

// Real ranked plays, read Dec 28, 2026, 2:21 PM ET. Frozen examples for the front page and Features.
export type Tier = 1 | 2 | 3;
export const TIER_NAME: Record<Tier, string> = { 1: 'Gold', 2: 'Silver', 3: 'Bronze' };

export interface Play {
  tier: Tier;
  pick: string;
  game: string;
  odds: string;
  book: BookId;
  image: string;
  /** A player photo (cropped to a circle), not a team mark. */
  player?: boolean;
}

export const PLAYS = {
  cavs: { tier: 1, pick: 'Cavaliers to win', game: 'at Celtics', odds: '+340', book: 'betrivers', image: '/img/teams/basketball-14353.webp' },
  lions: { tier: 1, pick: 'Lions −8.5', game: 'vs Giants', odds: '+126', book: 'fanduel', image: '/img/teams/football-91.webp' },
  jones: {
    tier: 1,
    pick: 'Seth Jones under 0.5 points',
    game: 'Predators at Panthers',
    odds: '+115',
    book: 'hard_rock',
    image: '/img/teams/hockey-14053.webp',
  },
  suns: { tier: 2, pick: 'Over 109.5, first half', game: 'Warriors at Suns', odds: '+128', book: 'fanduel', image: '/img/teams/basketball-14357.webp' },
  wsu: { tier: 2, pick: 'Washington State +20.5', game: 'at LSU', odds: '−120', book: 'thescore', image: '/img/teams/basketball-15315.webp' },
  mitch: {
    tier: 3,
    pick: 'Donovan Mitchell under 23.5 points',
    game: 'Cavaliers at Celtics',
    odds: '−120',
    book: 'betmgm',
    image: '/img/players/598615.webp',
    player: true,
  },
  ovi: {
    tier: 3,
    pick: 'Alex Ovechkin under 2.5 shots',
    game: 'Oilers at Capitals',
    odds: '−170',
    book: 'hard_rock',
    image: '/img/players/591539.webp',
    player: true,
  },
  mob: {
    tier: 3,
    pick: 'Evan Mobley under 1.5 threes',
    game: 'Cavaliers at Celtics',
    odds: '−130',
    book: 'thescore',
    image: '/img/players/598634.webp',
    player: true,
  },
} satisfies Record<string, Play>;
export type PlayId = keyof typeof PLAYS;

/** How often each rank beat the fair price right before the game. NOT a win rate: always show the note with it. */
export const BEAT_THE_CLOSE: [Tier, number][] = [
  [1, 73.5],
  [2, 65.5],
  [3, 58.1],
];
export const BEAT_THE_CLOSE_NOTE =
  'The share of plays with a better price than the final fair price right before the game. This is not a win rate. Backtest: game lines Aug 12 to Dec 14, 2026, player props Aug 12 to Dec 1, 2026.';
