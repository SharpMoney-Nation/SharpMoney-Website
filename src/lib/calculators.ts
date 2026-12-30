// ============================================================================
// The free calculators on /tools: every formula, default and answer in one
// place. No browser code here, so the pages can print the first answer in
// their HTML and src/lib/calculators.test.ts can check the math.
//
// Odds are American unless a name says otherwise. dec = decimal odds,
// imp = the win chance a price needs, amer = a win chance back to American.
// ============================================================================

export type Tone = '' | 'g' | 'bad';
export interface Result {
  /** Label, big answer, good or bad. */
  head: [string, string, Tone?];
  rows: [string, string | number, Tone?][];
  table?: [string[], (string | number)[][]];
  /** Bankroll simulator only: the 5/25/50/75/95% lines, number of bets, starting bankroll. */
  band?: number[][];
  n?: number;
  b?: number;
}
export type FieldType = 'odds' | 'money' | 'pct' | 'num' | 'fair' | 'any' | 'cents' | 'fee' | 'legs' | 'sel' | 'range';
export interface Field {
  id: string;
  label: string;
  type: FieldType;
  value: string | string[];
  options?: string[][];
  optional?: boolean;
  min?: number;
  max?: number;
  suffix?: string;
}
export type ToolGroup = 'bet' | 'money' | 'math' | 'dfs' | 'learn';
export interface Tool {
  slug: string;
  name: string;
  group: ToolGroup;
  isNew?: boolean;
  blurb: string;
  answer: string;
  chart?: boolean;
  slow?: boolean;
  fields: Field[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the parsed form; its shape differs per calculator
  calc?: (v: any) => Result | null;
  how: string[];
  example: string;
  faq: string[][];
}

const dec = (o: number) => (o > 0 ? 1 + o / 100 : 1 + 100 / -o);
const imp = (o: number) => 1 / dec(o);
const amer = (p: number) => (p > 0.5 ? (-100 * p) / (1 - p) : (100 * (1 - p)) / p);

// Printing. Minus signs are the real minus character.
const fo = (odds: number) => {
  const n = Math.round(odds);
  return n > 0 ? '+' + n : '−' + Math.abs(n);
};
const pc = (x: number, d = 1) => (x * 100).toFixed(d).replace('-', '−') + '%';
const sp = (x: number, d = 1) => (x > 0 ? '+' : '') + pc(x, d);
const usd = (n: number, d = 2) =>
  (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const su = (n: number) => (n > 0 ? '+' : '') + usd(n);
const tone = (x: number): Tone => (x > 0 ? 'g' : x < 0 ? 'bad' : '');

/** Nearest plain fraction: the smallest bottom number within 0.1% of the odds. */
const frac = (x: number): [number, number] => {
  for (let k = 1; k <= 1000; k++) {
    const t = Math.round(x * k);
    if (t > 0 && Math.abs(t / k - x) <= x * 0.001) return [t, k];
  }
  return [1, Math.round(1 / x)];
};

// Reading what a person typed. null = we cannot use it.
const cl = (s: unknown) =>
  String(s ?? '')
    .trim()
    .replace(/[−–]/g, '-')
    .replace(/[$,\s]/g, '');
const odds = (s: unknown) => {
  const n = +cl(s).replace(/^\+/, '');
  return cl(s) && Math.abs(n) >= 100 ? n : null;
};
const positive = (s: unknown) => {
  const n = +cl(s);
  return cl(s) && n > 0 ? n : null;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
export const PARSE: Record<FieldType, (s: any) => any> = {
  odds,
  money: positive,
  num: positive,
  pct: (s) => {
    const n = +cl(s).replace('%', '');
    return cl(s) && isFinite(n) ? n / 100 : null;
  },
  /** Fair odds (+130) or a win chance (43.5% or 43.5). */
  fair: (s) => {
    if (/%/.test(s)) {
      const n = parseFloat(cl(s));
      return n > 0 && n < 100 ? n / 100 : null;
    }
    const n = +cl(s);
    if (/^[\d.]+$/.test(cl(s)) && n > 0 && n < 100) return n < 1 ? n : n / 100;
    const o = odds(s);
    return o === null ? null : imp(o);
  },
  /** Any odds format, returned as decimal: +150, 2.5, 3/2 or 40%. */
  any: (s) => {
    const c = cl(s).replace(/^\+/, '');
    if (!c) return null;
    const m = c.match(/^([\d.]+)\/([\d.]+)$/);
    if (m) return +m[2] > 0 && +m[1] > 0 ? 1 + +m[1] / +m[2] : null;
    if (/%$/.test(c)) {
      const n = parseFloat(c);
      return n > 0 && n < 100 ? 100 / n : null;
    }
    const n = +c;
    if (!isFinite(n)) return null;
    return Math.abs(n) >= 100 ? dec(n) : n > 1 ? n : null;
  },
  cents: (s) => {
    const n = +cl(s).replace(/[¢c]/g, '');
    return cl(s) && n > 0 && n < 100 ? n / 100 : null;
  },
  fee: (s) => {
    const n = +cl(s).replace(/[¢c]/g, '');
    return cl(s) && n >= 0 && n < 50 ? n / 100 : null;
  },
  legs: (a: string[]) => a.map(odds),
  sel: (s) => s,
  range: (s) => +s,
};
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Finds x where f crosses zero (f falls from lo to hi). */
const bis = (f: (x: number) => number, lo: number, hi: number) => {
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};

// Ways to take the book's cut out. Each gets every side's raw win chance and returns the fair ones.
type Devig = (...q: number[]) => number[];
const sum = (q: number[]) => q.reduce((a, b) => a + b);
const BASE: [string, string, Devig][] = [
  ['mult', 'Multiplicative', (...q) => q.map((x) => x / sum(q))],
  ['add', 'Additive', (...q) => q.map((x) => x - (sum(q) - 1) / q.length)],
  [
    'power',
    'Power',
    (...q) => {
      const k = bis((k) => q.reduce((s, x) => s + x ** k, 0) - 1, 0.01, 100);
      return q.map((x) => x ** k);
    },
  ],
  [
    'shin',
    'Shin',
    (...q) => {
      const S = sum(q);
      const p = (x: number, z: number) => (Math.sqrt(z * z + (4 * (1 - z) * x * x) / S) - z) / (2 * (1 - z));
      const z = S > 1 ? bis((z) => q.reduce((s, x) => s + p(x, z), 0) - 1, 0, 0.999) : 0;
      return q.map((x) => p(x, z));
    },
  ],
];
const four = (q: number[]) => BASE.map(([, , f]) => f(...q));
const DEVIG: [string, string, Devig][] = [
  ...BASE,
  ['worst', 'Worst case', (...q) => q.map((_, i) => Math.min(...four(q).map((x) => x[i])))],
  ['avg', 'Average', (...q) => q.map((_, i) => four(q).reduce((s, x) => s + x[i], 0) / 4)],
];

// PrizePicks base payouts, checked by us Dec 21 2026 (same table as our DFS guide). [picks, {hits: pays}]
type Entry = [number, Record<number, number>];
const PP: Record<string, Entry> = {
  '2-pick Power': [2, { 2: 3 }],
  '3-pick Power': [3, { 3: 6 }],
  '4-pick Power': [4, { 4: 10 }],
  '5-pick Power': [5, { 5: 20 }],
  '6-pick Power': [6, { 6: 37.5 }],
  '2-pick Flex': [2, { 2: 2, 1: 0.5 }],
  '3-pick Flex': [3, { 3: 3, 2: 1 }],
  '4-pick Flex': [4, { 4: 6, 3: 1.5 }],
  '5-pick Flex': [5, { 5: 10, 4: 2, 3: 0.4 }],
  '6-pick Flex': [6, { 6: 25, 5: 2, 4: 0.4 }],
};
const choose = (n: number, k: number) => {
  let r = 1;
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
  return r;
};
/** What $1 on an entry pays back on average when each pick hits with chance p. */
const back = ([n, t]: Entry, p: number) =>
  Object.entries(t).reduce((s, [k, x]) => s + choose(n, +k) * p ** +k * (1 - p) ** (n - +k) * x, 0);
/** The hit rate that breaks even. */
const even = (e: Entry) => 1 - bis((q) => back(e, 1 - q) - 1, 0, 1);

const F = (id: string, label: string, type: FieldType, value: string | string[], x: Partial<Field> = {}): Field => ({
  id,
  label,
  type,
  value,
  ...x,
});
export const TOOLS: Tool[] = [
  {
    slug: 'ev-calculator',
    name: 'EV Calculator',
    group: 'bet',
    blurb: 'See if a price pays more than it should.',
    answer: 'EV is what a bet makes or loses on average. If it is above zero, the price is better than fair.',
    fields: [
      F('o', 'Your odds', 'odds', '+150'),
      F('p', 'Fair odds or win chance', 'fair', '+130'),
      F('m', 'Bet', 'money', '$100'),
    ],
    calc: (v): Result | null => {
      const d = dec(v.o),
        ev = d * v.p - 1;
      return {
        head: ['Expected value', sp(ev, 2), tone(ev)],
        rows: [
          ['Average profit on this bet', su(ev * v.m), tone(ev)],
          ['Profit if it wins', usd((d - 1) * v.m)],
          ['Fair win chance', pc(v.p)],
          ['Win chance you need', pc(1 / d)],
        ],
      };
    },
    how: ['EV = (win chance × profit) − (lose chance × bet)'],
    example:
      'You get +150 on a bet that should be +130. The fair chance is 43.5%. A $100 bet wins $150 or loses $100, so it makes $8.70 on average. That is +8.70% EV.',
    faq: [
      ['Where do I get the fair odds?', 'Take a sharp book’s two prices and run them through the no-vig calculator.'],
      ['Does +EV mean I will win?', 'No. It means the price is good. Any one bet can lose.'],
    ],
  },
  {
    slug: 'no-vig-calculator',
    name: 'No-Vig (Devig) Calculator',
    group: 'bet',
    blurb: 'Take the book’s cut out. See the fair odds.',
    answer: 'A no-vig price is what a bet would cost if the book took no cut. People also call this a devig calculator.',
    fields: [
      F('a', 'Side A odds', 'odds', '-150'),
      F('b', 'Side B odds', 'odds', '+130'),
      F('d', 'Draw odds (soccer)', 'odds', '', { optional: true }),
      F('k', 'Method', 'sel', 'mult', { options: DEVIG.map(([k, name]) => [k, name]) }),
    ],
    calc: (v): Result | null => {
      const q: number[] = [v.a, v.b, v.d].filter((x) => x != null).map(imp);
      const N = ['Side A', 'Side B', 'Draw'];
      const x = (DEVIG.find(([k]) => k === v.k) ?? DEVIG[0])[2](...q);
      const good = (p: number) => p > 0 && p < 1;
      if (!x.every(good)) return null;
      return {
        head: ['Fair odds', x.map((p) => fo(amer(p))).join(' / ')],
        rows: [...x.map((p, i): Result['rows'][number] => [N[i] + ' fair chance', pc(p, 2)]), ['Book’s hold', pc(1 - 1 / q.reduce((a, b) => a + b), 2)]],
        table: [
          ['Method', ...N.slice(0, q.length)],
          DEVIG.map(([, n, f]) => [n, ...f(...q).map((p) => (good(p) ? fo(amer(p)) : '–'))]),
        ],
      };
    },
    how: [
      'Win chance for minus odds = odds ÷ (odds + 100)',
      'Win chance for plus odds = 100 ÷ (odds + 100)',
      'Fair chance = that side ÷ both sides added up',
    ],
    example: 'At −150 and +130 the two sides add up to 103.5%. Take out the extra and side A is 58.0%, or −138 fair.',
    faq: [
      [
        'Which method should I use?',
        'Multiplicative is the most common. Power and Shin are often used when one side is a big favorite.',
      ],
      ['Is devig the same as no-vig?', 'Yes. Both mean taking out the book’s cut.'],
      ['Does it work on three-way bets?', 'Yes. Add the draw price for soccer.'],
      [
        'Is one book’s fair price the real price?',
        'It is that book’s best guess. A sharp book’s guess is usually better, and checking two or more is better still.',
      ],
    ],
  },
  {
    slug: 'odds-converter',
    name: 'Odds Converter',
    group: 'learn',
    blurb: 'American, decimal, fraction and win chance.',
    answer: 'Type odds any way you see them. We show the other three.',
    fields: [F('x', 'Odds: +150, 2.5, 3/2 or 40%', 'any', '+150'), F('m', 'Bet', 'money', '$100')],
    calc: (v): Result | null => {
      const d = v.x,
        p = 1 / d,
        [top, den] = frac(d - 1);
      return {
        head: ['American', fo(amer(p))],
        rows: [
          ['Decimal', d.toFixed(2)],
          ['Fraction', top + '/' + den],
          ['Win chance', pc(p, 2)],
          ['Profit if it wins', usd((d - 1) * v.m)],
        ],
      };
    },
    how: ['Decimal = 1 + profit on a $1 bet', 'Win chance = 1 ÷ decimal'],
    example: '+150 is 2.50 in decimal, 3/2 as a fraction, and a 40% win chance.',
    faq: [
      ['What does +150 mean?', 'A $100 bet wins $150.'],
      ['What does −150 mean?', 'You bet $150 to win $100.'],
    ],
  },
  {
    slug: 'kelly-calculator',
    name: 'Kelly Calculator',
    group: 'money',
    blurb: 'How much to bet, based on your edge.',
    answer: 'The Kelly formula bets more when your edge is bigger. Most bettors use a quarter or half of it.',
    fields: [
      F('o', 'Your odds', 'odds', '+150'),
      F('p', 'Fair odds or win chance', 'fair', '+130'),
      F('b', 'Bankroll', 'money', '$1,000'),
      F('k', 'How much Kelly', 'sel', '.25', {
        options: [
          ['.25', 'Quarter'],
          ['.3333333', 'Third'],
          ['.5', 'Half'],
          ['1', 'Full'],
        ],
      }),
    ],
    calc: (v): Result | null => {
      const d = dec(v.o),
        ev = d * v.p - 1,
        k = Math.max(0, ev / (d - 1));
      return {
        head: ['Bet', k ? usd(k * v.k * v.b) : 'Skip it', k ? 'g' : 'bad'],
        rows: [
          ['Part of your bankroll', pc(k * v.k, 2)],
          ['Expected value', sp(ev, 2), tone(ev)],
        ],
        table: [
          ['Kelly', 'Bankroll', 'Bet'],
          (
            [
              ['Quarter', 0.25],
              ['Third', 1 / 3],
              ['Half', 0.5],
              ['Full', 1],
            ] as [string, number][]
          ).map(([n, x]) => [n, pc(k * x, 2), usd(k * x * v.b)]),
        ],
      };
    },
    how: ['Kelly = EV ÷ (decimal odds − 1)'],
    example:
      '+150 with fair odds of +130 is +8.70% EV. Full Kelly is 5.80% of your bankroll. A quarter of that on $1,000 is $14.49.',
    faq: [
      ['Why not bet full Kelly?', 'Your fair odds are a guess. Full Kelly swings hard when the guess is off.'],
      ['What if it says Skip it?', 'The price is not better than fair.'],
    ],
  },
  {
    slug: 'unit-size-calculator',
    name: 'Unit Size Calculator',
    group: 'money',
    blurb: 'Turn your bankroll into a bet size.',
    answer: 'A unit is one normal bet for you. Most bettors use about 1% of their bankroll.',
    fields: [
      F('b', 'Bankroll', 'money', '$1,000'),
      F('u', 'One unit is', 'sel', '1', {
        options: [
          ['.5', '0.5%'],
          ['1', '1%'],
          ['2', '2%'],
          ['3', '3%'],
          ['5', '5%'],
        ],
      }),
    ],
    calc: (v): Result | null => {
      const u = (v.b * v.u) / 100;
      return {
        head: ['One unit', usd(u)],
        rows: [['Units in your bankroll', (100 / v.u).toFixed(0)]],
        table: [['Units', 'Bet'], [0.25, 0.5, 1, 1.5, 2, 3].map((x) => [x + 'u', usd(u * x)])],
      };
    },
    how: ['One unit = bankroll × unit %'],
    example: 'With $1,000 and 1% units, one unit is $10. You have 100 units.',
    faq: [
      ['Should I change my unit after a loss?', 'Not after every bet. Check it once a month or after a big change.'],
      ['Is 5% too much?', 'For most bettors, yes. A normal losing streak would eat most of the bankroll.'],
    ],
  },
  {
    slug: 'bankroll-simulator',
    name: 'Bankroll Simulator',
    group: 'money',
    blurb: 'See how rough the ride can get.',
    answer:
      'We play your season 10,000 times. You see the good runs and the bad ones. Some people call this a variance calculator.',
    slow: true,
    fields: [
      F('b', 'Bankroll', 'money', '$1,000'),
      F('e', 'Average EV', 'pct', '3%'),
      F('o', 'Average odds', 'odds', '-110'),
      F('n', 'Bets', 'sel', '1000', {
        options: [
          ['250', '250'],
          ['500', '500'],
          ['1000', '1,000'],
          ['2500', '2,500'],
          ['5000', '5,000'],
        ],
      }),
      F('k', 'Bet size', 'sel', 'flat1', {
        options: [
          ['flat1', '1% every time'],
          ['flat2', '2% every time'],
          ['.25', 'Quarter Kelly'],
          ['.5', 'Half Kelly'],
          ['1', 'Full Kelly'],
        ],
      }),
    ],
    calc: (v): Result | null => simulate(v),
    how: ['Win chance = (1 + EV) ÷ decimal odds'],
    example:
      'With a real 3% edge at −110, about 38% of 100-bet runs still end down. After 1,000 bets it is about 15%. That is why one bad month does not tell you much.',
    faq: [
      ['Can a +EV bettor still lose?', 'Yes. Run it with 250 bets and look at how often the season ends down.'],
      ['Is this a promise?', 'No. It assumes your EV is right on every bet.'],
    ],
  },
  {
    slug: 'hedge-calculator',
    name: 'Hedge Calculator',
    group: 'math',
    blurb: 'Bet the other side and lock in a result.',
    answer: 'A hedge is a bet on the other side of a bet you already have.',
    fields: [
      F('t', 'Your first bet was', 'sel', 'cash', {
        options: [
          ['cash', 'Cash'],
          ['bonus', 'A bonus bet'],
        ],
      }),
      F('o', 'Your first bet’s odds', 'odds', '+300'),
      F('m', 'Your first bet', 'money', '$100'),
      F('h', 'Other side’s odds', 'odds', '-150'),
      F('x', 'Hedge size', 'range', '100', { min: 0, max: 200, suffix: '%' }),
    ],
    calc: (v): Result | null => {
      const B = v.t === 'bonus',
        cost = B ? 0 : v.m,
        pay = v.m * (dec(v.o) - (B ? 1 : 0)),
        st = ((pay / dec(v.h)) * v.x) / 100,
        a = pay - cost - st,
        b = st * dec(v.h) - cost - st,
        w = Math.min(a, b);
      return {
        head: ['Bet on the other side', usd(st)],
        rows: [
          ['If your first bet wins', su(a), tone(a)],
          ['If the other side wins', su(b), tone(b)],
          ['Least you can make', su(w), tone(w)],
          ...(B ? ([['Share of the bonus you keep', pc(w / v.m)]] as Result['rows']) : []),
        ],
      };
    },
    how: [
      'Even hedge = (first bet × its decimal odds) ÷ other side’s decimal odds',
      'Bonus bet: use the profit only, because you do not get the stake back',
    ],
    example:
      'You bet $100 at +300. The other side is −150. Bet $240 on it and you make $60 either way. For a $100 bonus bet at +300 with −400 on the other side, bet $240 and you keep $60 either way.',
    faq: [
      ['Should I hedge?', 'It costs value most of the time. It makes sense when the money matters more to you than the edge.'],
      [
        'How do I turn a bonus bet into cash?',
        'Pick “A bonus bet,” use it on a longer shot, and bet the other side with cash at another book.',
      ],
      [
        'How do I hedge a parlay?',
        'Wait until one leg is left. Put in the whole parlay’s odds, then the other side of that last leg.',
      ],
      ['What does 100% mean?', 'You make the same amount no matter who wins.'],
    ],
  },
  {
    slug: 'arbitrage-calculator',
    name: 'Arbitrage Calculator',
    group: 'math',
    blurb: 'Two books, both sides, one bet split.',
    answer: 'An arb is when two books disagree so much that you can bet every side and come out ahead.',
    fields: [
      F('a', 'Side A odds', 'odds', '+110'),
      F('b', 'Side B odds', 'odds', '+105'),
      F('d', 'Draw odds (soccer)', 'odds', '', { optional: true }),
      F('m', 'Total to bet', 'money', '$100'),
    ],
    calc: (v): Result | null => {
      const L = [
          ['Side A', v.a],
          ['Side B', v.b],
          ['Draw', v.d],
        ].filter((x) => x[1] !== null),
        S = L.reduce((s, x) => s + imp(x[1]), 0),
        r = 1 / S - 1;
      return {
        head: [r > 0 ? 'You make' : 'No arb here', r > 0 ? su(r * v.m) : sp(r, 2), tone(r)],
        rows: [['Return', sp(r, 2), tone(r)]],
        table: [['Side', 'Odds', 'Bet'], L.map(([n, o]) => [n, fo(o), usd((v.m * imp(o)) / S)])],
      };
    },
    how: ['Add up the win chance of every side. Under 100% is an arb.'],
    example: '+110 and +105 add up to 96.4%. Bet $49.40 and $50.60 and you make $3.73 on $100.',
    faq: [
      ['Is it really risk-free?', 'No. A price can move before your second bet, and a book can limit or void a bet.'],
      ['Does SharpMoney find arbs for me?', 'No. We rank bets that pay more than they should.'],
    ],
  },
  {
    slug: 'parlay-calculator',
    name: 'Parlay Calculator',
    group: 'math',
    blurb: 'Add your legs. See what it pays.',
    answer: 'A parlay multiplies the odds of every leg. All of them must win.',
    fields: [F('l', 'Leg', 'legs', ['-110', '-110', '+150']), F('m', 'Bet', 'money', '$10')],
    calc: (v): Result | null => {
      const L = (v.l as (number | null)[]).filter((x) => x !== null);
      if (L.length < 2) return null;
      const d = L.reduce((s, o) => s * dec(o), 1);
      return {
        head: ['Pays', usd(d * v.m)],
        rows: [
          ['Profit', usd((d - 1) * v.m)],
          ['Parlay odds', fo(amer(1 / d))],
          ['Win chance you need', pc(1 / d, 2)],
          ['Legs', L.length],
        ],
      };
    },
    how: ['Parlay odds = every leg’s decimal odds multiplied together'],
    example: '−110, −110 and +150 is +811. A $10 bet pays $91.12.',
    faq: [
      ['Are parlays bad?', 'The book’s cut stacks on every leg. A parlay is only good when the legs are good.'],
      [
        'What about same-game parlays?',
        'Those legs are linked, so the book sets its own price. This tool is for separate games.',
      ],
    ],
  },
  {
    slug: 'hold-calculator',
    name: 'Hold Calculator',
    group: 'learn',
    blurb: 'See the book’s cut on any line.',
    answer: 'Hold is the share of every dollar the book keeps when it has even money on each side.',
    fields: [
      F('a', 'Side A odds', 'odds', '-110'),
      F('b', 'Side B odds', 'odds', '-110'),
      F('d', 'Draw odds (soccer)', 'odds', '', { optional: true }),
    ],
    calc: (v): Result | null => {
      const L = [v.a, v.b, v.d].filter((x) => x !== null),
        S = L.reduce((s, o) => s + imp(o), 0),
        h = 1 - 1 / S;
      return {
        head: ['Hold', pc(h, 2), h > 0.05 ? 'bad' : h < 0.03 ? 'g' : ''],
        rows: [
          ['All sides add up to', pc(S, 2)],
          ['Extra on top of 100%', pc(S - 1, 2)],
          ...L.map((o, i): Result['rows'][number] => [['Side A', 'Side B', 'Draw'][i] + ' fair chance', pc(imp(o) / S)]),
        ],
      };
    },
    how: ['Hold = 1 − (1 ÷ all win chances added up)'],
    example: '−110 on both sides adds up to 104.76%. The book keeps 4.55% of the money bet.',
    faq: [
      ['Why do some sites say 4.76%?', 'That is the extra on top of 100%. The share the book keeps is 4.55%. We show both.'],
      ['What is a good hold?', 'Lower is better for you. A game line near 4.5% is common. Props are often higher.'],
      ['Can hold be below zero?', 'Yes, when you compare two books. That is an arb.'],
    ],
  },
  {
    slug: 'odds-probability-chart',
    name: 'Odds to Probability Chart',
    group: 'learn',
    blurb: 'Every price and the win chance it needs.',
    answer: 'Find your odds. The number next to it is how often you must win to break even.',
    chart: true,
    fields: [],
    how: ['Plus odds: 100 ÷ (odds + 100)', 'Minus odds: odds ÷ (odds + 100)'],
    example: 'At −110 you must win 52.4% of the time to break even.',
    faq: [
      ['Is this the real chance to win?', 'No. It has the book’s cut inside it. Use the no-vig calculator to take that out.'],
    ],
  },
  {
    slug: 'pickem-payout-calculator',
    name: 'Pick’em Payout Calculator',
    group: 'dfs',
    isNew: true,
    blurb: 'PrizePicks entries: which one is easiest to beat.',
    answer: 'Every entry type needs a different hit rate. This shows the one you need.',
    fields: [
      F('e', 'PrizePicks entry', 'sel', '5-pick Flex', { options: Object.keys(PP).map((k) => [k, k]) }),
      F('p', 'Your hit rate per pick', 'pct', '56%'),
      F('m', 'Entry', 'money', '$10'),
    ],
    calc: (v): Result | null => {
      if (!(v.p > 0 && v.p < 1)) return null;
      const e = PP[v.e],
        r = back(e, v.p) - 1,
        b = even(e);
      return {
        head: ['Hit rate you need', pc(b)],
        rows: [
          ['Same as odds of', fo(amer(b))],
          ['Expected value at your hit rate', sp(r), tone(r)],
          ['Average profit', su(r * v.m), tone(r)],
        ],
        table: [
          ['Entry', 'You need', 'Pays'],
          Object.entries(PP).map(([k, x]) => [
            k,
            pc(even(x)),
            Object.entries(x[1])
              .reverse()
              .map(([h, m]) => `${h} of ${x[0]}: ${m}x`)
              .join(', '),
          ]),
        ],
      };
    },
    how: ['Add up every way the entry can pay, times what it pays'],
    example: 'A 2-pick Flex needs 61.8% on each pick. A 6-pick Flex needs 54.2%.',
    faq: [
      [
        'Are these payouts current?',
        'They are the base rates on the PrizePicks payout page, checked December 21, 2026. Demons, goblins and picks from the same game change your payout.',
      ],
      [
        'What is a Power Play and a Flex Play?',
        'A Power Play needs every pick to hit. A Flex Play pays less but can still pay when you miss one.',
      ],
      ['What about Underdog?', 'Not yet. We need to check its payouts in the app first.'],
    ],
  },
  {
    slug: 'closing-line-value-calculator',
    name: 'CLV Calculator',
    group: 'bet',
    isNew: true,
    blurb: 'Did you beat the final price?',
    answer: 'Closing line value compares your price with the last price before the game, with the book’s cut taken out.',
    fields: [
      F('o', 'Your odds', 'odds', '+120'),
      F('a', 'Closing odds, your side', 'odds', '+105'),
      F('b', 'Closing odds, other side', 'odds', '-125'),
    ],
    calc: (v): Result | null => {
      const a = imp(v.a),
        b = imp(v.b),
        p = a / (a + b),
        x = dec(v.o) * p - 1;
      return {
        head: ['Your CLV', sp(x), tone(x)],
        rows: [
          ['Fair closing odds', fo(amer(p))],
          ['Fair closing chance', pc(p)],
          ['Against the posted close', sp(dec(v.o) / dec(v.a) - 1), tone(dec(v.o) - dec(v.a))],
        ],
      };
    },
    how: ['CLV = your decimal odds × fair closing chance − 1'],
    example: 'You bet +120. It closes +105 and −125. The fair close is +114, so your CLV is +2.9%.',
    faq: [
      [
        'How much CLV is enough?',
        'Any plus number after the cut is taken out is a good price. One bet tells you little, so look at the average over many.',
      ],
      [
        'Is any plus number good?',
        'Yes, as long as the cut is taken out first. Beating only the posted close is often not enough.',
      ],
      ['Does good CLV mean I will win?', 'No. It is a good sign over many bets, not a promise.'],
    ],
  },
  {
    slug: 'prediction-market-odds-calculator',
    name: 'Prediction Market Odds Calculator',
    group: 'dfs',
    isNew: true,
    blurb: 'Is 54¢ on Kalshi better than −115 at your book?',
    answer: 'Kalshi and Polymarket show prices in cents. This turns cents into betting odds, with the fee added in.',
    fields: [
      F('c', 'Price in cents', 'cents', '54'),
      F('e', 'Fee for each contract, in cents', 'fee', '', { optional: true }),
      F('o', 'Your sportsbook’s odds', 'odds', '-115'),
      F('m', 'Money to spend', 'money', '$100'),
    ],
    calc: (v): Result | null => {
      const k = v.c + (v.e || 0);
      if (k >= 1) return null;
      const b = imp(v.o),
        d = Math.round(k * 1e6) - Math.round(b * 1e6);
      return {
        head: ['Same as odds of', fo(amer(k))],
        rows: [
          ['Better price', Math.abs(d) < 50 ? 'Same' : d < 0 ? 'Prediction market' : 'Sportsbook', 'g'],
          ['Win chance you need there', pc(k)],
          ['Win chance you need at the book', pc(b)],
          ['Profit there if you win', usd(v.m * (1 / k - 1))],
          ['Profit at the book if you win', usd(v.m * (dec(v.o) - 1))],
        ],
      };
    },
    how: ['Win chance you need = price + fee', 'Each contract pays $1 if you win'],
    example: '54¢ is the same as −117. If your book has −115, the book is a little better, even before a fee.',
    faq: [
      ['What is the fee?', 'It changes by app, by price and over time. Look at your order before you buy and type it in.'],
      ['Is Kalshi cheaper than a sportsbook?', 'Sometimes. It depends on the bet and the day, so check both.'],
      ['What if I sell early?', 'Then you may pay a second fee. This tool is for holding until the end.'],
    ],
  },
  {
    slug: 'profit-boost-calculator',
    name: 'Profit Boost Calculator',
    group: 'dfs',
    isNew: true,
    blurb: 'What a boost is really worth.',
    answer: 'A boost adds to your profit, not your whole payout. This shows the new odds and if the bet is worth it.',
    fields: [
      F('o', 'Odds before the boost', 'odds', '+200'),
      F('x', 'Boost', 'pct', '30%'),
      F('p', 'Fair odds or win chance', 'fair', '+230'),
      F('m', 'Bet', 'money', '$25'),
    ],
    calc: (v): Result | null => {
      if (v.x <= 0) return null;
      const d = 1 + (dec(v.o) - 1) * (1 + v.x),
        ev = d * v.p - 1;
      return {
        head: ['Odds after the boost', fo(amer(1 / d))],
        rows: [
          ['Expected value', sp(ev, 2), tone(ev)],
          ['Average profit', su(ev * v.m), tone(ev)],
          ['Profit if it wins', usd((d - 1) * v.m)],
          ['Without the boost', sp(dec(v.o) * v.p - 1, 2), tone(dec(v.o) * v.p - 1)],
        ],
      };
    },
    how: ['Boosted profit = profit × (1 + boost)'],
    example: '+200 with a 30% boost is +260. If fair is +230, that is +9.09% EV.',
    faq: [
      ['Is an odds boost worth it?', 'Only if the boosted price beats the fair price. Some boosts still pay less than fair.'],
      ['Which bet should I boost?', 'A longer shot with a fair price gets more out of a boost. Check the fair odds first.'],
      ['Is this the same as a bonus bet?', 'No. A bonus bet does not give your stake back.'],
    ],
  },
];
/**
 * Plays the season N times with a fixed random seed, so the same form always gives the same answer.
 * band = the bankroll at 61 points for the 5/25/50/75/95% runs.
 */
function simulate(v: { b: number; e: number; o: number; n: string; k: string }, N = 10000): Result {
  const d = dec(v.o),
    p = Math.min(1, (1 + v.e) / d),
    b = d - 1,
    flat = v.k.startsWith('flat'),
    k = flat ? +v.k.slice(4) / 100 : Math.max(0, v.e / b) * +v.k,
    n = +v.n,
    K = 60,
    cut = Math.floor(p * 4294967296);
  let s = 20261229;
  const pts = Array.from({ length: K + 1 }, () => new Float64Array(N));
  let bust = 0;
  for (let i = 0; i < N; i++) {
    let r = v.b,
      q = 0;
    pts[0][i] = r;
    for (let j = 1; j <= n; j++) {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      const st = flat ? Math.min(v.b * k, r) : r * k;
      r += s >>> 0 < cut ? st * b : -st;
      if (j >= ((q + 1) * n) / K) {
        q++;
        pts[q][i] = r;
      }
    }
    if (r < v.b * 0.01) bust++;
  }
  const at = pts.map((a) => {
      a.sort();
      return [0.05, 0.25, 0.5, 0.75, 0.95].map((x) => a[Math.floor(x * (N - 1))]);
    }),
    e = pts[K];
  let lost = 0;
  while (lost < N && e[lost] < v.b) lost++;
  const z = at[K];
  return {
    head: ['Middle result', usd(z[2], 0), tone(z[2] - v.b)],
    rows: [
      ['Seasons that ended down', pc(lost / N)],
      ['Went broke', pc(bust / N)],
      ['Bad run (1 in 20)', usd(z[0], 0), tone(z[0] - v.b)],
      ['Good run (1 in 20)', usd(z[4], 0), tone(z[4] - v.b)],
    ],
    band: at,
    n,
    b: v.b,
  };
}

// ----------------------------------------------------------------------------
// Used by the form (src/components/site/Calculator.tsx) and by the pages.
// ----------------------------------------------------------------------------

export type RawForm = Record<string, string | string[]>;

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);

export const defaults = (t: Tool): RawForm =>
  Object.fromEntries(t.fields.map((f) => [f.id, Array.isArray(f.value) ? [...f.value] : f.value]));

/** Reads the form. `bad` lists the fields we cannot use ("l.2" = the third parlay leg). */
export function readForm(t: Tool, raw: RawForm): { bad: string[]; result: Result | null } {
  const values: Record<string, unknown> = {};
  const bad: string[] = [];
  for (const f of t.fields) {
    const typed = raw[f.id];
    const v = PARSE[f.type](typed);
    values[f.id] = v;
    if (Array.isArray(typed)) {
      const legs = v as (number | null)[];
      const few = legs.filter((x) => x !== null).length < 2;
      legs.forEach((x, i) => {
        if (x === null && (few || typed[i].trim())) bad.push(`${f.id}.${i}`);
      });
    } else if (v === null && !(f.optional && !typed.trim())) bad.push(f.id);
  }
  return { bad, result: bad.length ? null : (t.calc?.(values) ?? null) };
}

/** Every American price on the odds chart, best to worst. */
export const CHART_ODDS: number[] = [
  ...Array.from({ length: 13 }, (_, i) => -1000 + i * 50),
  ...Array.from({ length: 29 }, (_, i) => -390 + i * 10),
  100,
  ...Array.from({ length: 29 }, (_, i) => 110 + i * 10),
  ...Array.from({ length: 12 }, (_, i) => 400 + i * 50),
  1000,
].filter((x, i, all) => all.indexOf(x) === i && Math.abs(x) >= 100 && x !== -100);

export const chartRow = (o: number) => ({ odds: o, label: fo(o), chance: pc(imp(o)) });
