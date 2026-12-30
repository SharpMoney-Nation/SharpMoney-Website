import type { BookId } from './books';

// What each plan has. Checked against the app's own rules (tierAccess, tiers, sportsbooks) on Dec 28, 2026.
export type PlanId = 'core' | 'pro' | 'alpha';
export type PaidPlan = Exclude<PlanId, 'core'>;
export type Period = 'monthly' | 'annual';

export interface Plan {
  id: PlanId;
  name: string;
  color: string;
  month: string;
  year: string;
  /** What a year saves against twelve months. */
  save?: string;
  short: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'core',
    name: 'Core',
    color: 'var(--win)',
    month: '$0',
    year: '$0',
    short: ['+EV bets on game lines', 'Odds Screen, 17 sportsbooks', 'Promo Optimizer', 'My Bets tracker', '3 days of Pro to start'],
  },
  {
    id: 'pro',
    name: 'Pro',
    color: 'var(--cyan)',
    month: '$79.99',
    year: '$879',
    save: 'Save $80.88 a year',
    short: [
      'SharpMoney Rankings',
      'Everything in Core',
      'Player props',
      'DFS, 6 apps',
      'Pinnacle, Circa and 4 more books',
      'Novig, ProphetX, Kalshi, Polymarket, SX Bet',
      'Alerts and line charts',
    ],
  },
  {
    id: 'alpha',
    name: 'Alpha',
    color: 'var(--gold)',
    month: '$199.99',
    year: '$2,199',
    save: 'Save $200.88 a year',
    short: ['SharpMoney Rankings', 'Everything in Pro', 'Signal, our own model', 'Picks from our handicappers', 'Signal and Picks alerts'],
  },
];

/** What Whop charges, with its fee. Sales tax is extra in some states. */
export const CHECKOUT_PRICE: Record<PaidPlan, Record<Period, string>> = {
  pro: { monthly: '$83.99', annual: '$922.95' },
  alpha: { monthly: '$209.99', annual: '$2,199' },
};

const DFS: BookId[] = ['prizepicks', 'underdog', 'sleeper', 'dabble', 'pick6', 'betr'];
const EXCHANGES: BookId[] = ['novig', 'prophet_x', 'kalshi', 'polymarket', 'sx_bet'];

/** A line in a pop-up: the feature, then Gold/Silver/Bronze tags or logos. */
export interface PopRow {
  text: string;
  extra?: 'medals' | BookId[];
  /** Short enough to sit on the same line on a phone. */
  inline?: boolean;
}
export const POPUP_ROWS: Record<PaidPlan, PopRow[]> = {
  pro: [
    { text: 'SharpMoney Rankings', extra: 'medals' },
    { text: 'Player props' },
    { text: 'DFS, 6 apps', extra: DFS },
    { text: '23 sportsbooks', extra: ['pinnacle', 'circa'], inline: true },
    { text: '5 exchanges', extra: EXCHANGES },
    { text: 'Alerts and line charts' },
    { text: 'Everything in Core' },
  ],
  alpha: [
    { text: 'Signal, our own model' },
    { text: 'Picks from our handicappers' },
    { text: 'Signal and Picks alerts' },
    { text: 'SharpMoney Rankings', extra: 'medals' },
    { text: 'Player props' },
    { text: 'DFS, 6 apps', extra: DFS },
    { text: 'Everything in Pro' },
  ],
};

/** true = included, false = not, a number = how many, text = only for that long. */
export type Cell = boolean | number | string;
export interface TableRow {
  name: string;
  cells: [Cell, Cell, Cell];
  extra?: 'medals' | BookId[];
  note?: string;
}
const TRIAL = '3 days';
export const TABLE: { group: string; icon: string; rows: TableRow[] }[] = [
  {
    group: 'Know what is best',
    icon: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z',
    rows: [
      { name: 'SharpMoney Rankings', cells: [TRIAL, true, true], extra: 'medals' },
      { name: 'Fair price and bet size', cells: [true, true, true] },
      { name: 'Odds Screen', cells: [true, true, true] },
      { name: 'Live odds during games', cells: [TRIAL, true, true] },
      { name: 'Line movement charts', cells: [TRIAL, true, true] },
      { name: 'Pinnacle limits', cells: [TRIAL, true, true] },
      { name: 'Quick indicators', cells: [TRIAL, true, true] },
      { name: 'Custom Devig', cells: [false, true, true] },
    ],
  },
  {
    group: 'Find bets',
    icon: 'M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0zM15.5 15.5L21 21',
    rows: [
      { name: '+EV bets', cells: [true, true, true], note: 'Spreads, totals, moneylines' },
      { name: '+EV player props', cells: [TRIAL, true, true] },
      { name: '+EV halves and quarters', cells: [TRIAL, true, true] },
      { name: 'DFS, 6 apps', cells: [TRIAL, true, true], extra: DFS },
      { name: 'Signal, our own model', cells: [false, false, true], note: 'NBA, WNBA, NFL, NHL, MLB' },
      { name: 'Picks from our handicappers', cells: [false, false, true] },
    ],
  },
  {
    group: 'Books',
    icon: 'M4 20V9l8-5 8 5v11M4 20h16M9 20v-7M15 20v-7',
    rows: [
      { name: 'Sportsbooks', cells: [17, 23, 23], extra: ['fanduel', 'draftkings', 'betmgm', 'pinnacle', 'circa'] },
      { name: 'Exchanges and prediction markets', cells: [TRIAL, 5, 5], extra: EXCHANGES },
    ],
  },
  {
    group: 'Bet and track',
    icon: 'M4 19V5M4 19h16M8 15l4-5 3 3 5-7',
    rows: [
      { name: 'One-tap bet links', cells: [true, true, true] },
      { name: 'Promo Optimizer', cells: [true, true, true] },
      { name: 'Custom promo slip', cells: [false, true, true] },
      { name: 'My Bets tracker', cells: [true, true, true] },
    ],
  },
  {
    group: 'Alerts',
    icon: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4',
    rows: [
      { name: '+EV, Gold Card and indicator alerts', cells: [false, true, true], note: 'Telegram and Discord' },
      { name: 'Signal alerts', cells: [false, false, true] },
      { name: 'Picks alerts', cells: [false, false, true] },
    ],
  },
];
