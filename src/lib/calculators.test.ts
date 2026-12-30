import { describe, expect, it } from 'vitest';
import { CHART_ODDS, chartRow, defaults, getTool, PARSE, readForm, TOOLS, type RawForm } from './calculators';

const run = (slug: string, typed: RawForm = {}) => {
  const tool = getTool(slug)!;
  return readForm(tool, { ...defaults(tool), ...typed });
};
const head = (slug: string, typed?: RawForm) => run(slug, typed).result?.head[1];
const row = (slug: string, name: string, typed?: RawForm) => run(slug, typed).result?.rows.find((r) => r[0] === name)?.[1];

// Worked by hand from the formulas on each page.
describe('calculator answers', () => {
  it('EV: decimal x fair chance - 1', () => {
    expect(head('ev-calculator')).toBe('+8.70%');
    expect(head('ev-calculator', { o: '-110', p: '50%' })).toBe('−4.55%');
    expect(row('ev-calculator', 'Average profit on this bet', { o: '+100', p: '55%', m: '200' })).toBe('+$20.00');
  });
  it('no-vig: two sides and three sides', () => {
    expect(head('no-vig-calculator', { a: '-110', b: '-110' })).toMatch(/100 \/ .100/);
    expect(row('no-vig-calculator', 'Book’s hold')).toBe('3.36%');
    // 1/2 + 1/4 + 1/3 = 13/12, so the first side is 6/13.
    expect(row('no-vig-calculator', 'Side A fair chance', { a: '+100', b: '+300', d: '+200' })).toBe('46.15%');
  });
  it('hold: what the book keeps, not the extra over 100%', () => {
    expect(head('hold-calculator')).toBe('4.55%');
    expect(row('hold-calculator', 'Extra on top of 100%')).toBe('4.76%');
  });
  it('Kelly: EV / (decimal - 1), then the part you choose', () => {
    expect(head('kelly-calculator')).toBe('$14.49');
    expect(run('kelly-calculator').result?.table?.[1].at(-1)).toEqual(['Full', '5.80%', '$57.97']);
  });
  it('hedge, arbitrage, parlay, unit size', () => {
    expect(head('hedge-calculator')).toBe('$240.00');
    expect(row('hedge-calculator', 'If the other side wins')).toBe('+$60.00');
    expect(head('arbitrage-calculator')).toBe('+$3.73');
    expect(head('parlay-calculator')).toBe('$91.12');
    expect(head('unit-size-calculator')).toBe('$10.00');
  });
  it('odds converter reads every format', () => {
    for (const x of ['+150', '2.5', '3/2', '40%']) expect(row('odds-converter', 'Win chance', { x })).toBe('40.00%');
  });
  it('pick’em, closing line, Kalshi prices and boosts', () => {
    expect(head('pickem-payout-calculator', { e: '2-pick Power' })).toBe('57.7%'); // 1 / sqrt(3)
    expect(head('closing-line-value-calculator')).toBe('+2.9%');
    expect(head('prediction-market-odds-calculator')).toBe('−117');
    expect(head('profit-boost-calculator')).toBe('+260'); // +200 profit x 1.3
  });
  it('the bankroll simulator gives the same answer every time', () => {
    expect(run('bankroll-simulator').result).toEqual(run('bankroll-simulator').result);
  });
});

describe('what people type', () => {
  it('every calculator opens with an answer, never an error', () => {
    for (const t of TOOLS) if (t.calc) expect(run(t.slug), t.slug).toMatchObject({ bad: [], result: { head: expect.any(Array) } });
  });
  it('points at the box it cannot use', () => {
    expect(run('ev-calculator', { o: '50' }).bad).toEqual(['o']);
    expect(run('ev-calculator', { o: '', p: 'abc' }).bad).toEqual(['o', 'p']);
    expect(run('parlay-calculator', { l: ['-110', '', 'x'] }).bad).toContain('l.2');
  });
  it('never prints NaN or Infinity, even for odd input', () => {
    for (const t of TOOLS)
      for (const junk of ['0', '-0', '999999999', '-100', '100', '1e9', '99.9%', '.5', ' ']) {
        const form = Object.fromEntries(t.fields.map((f) => [f.id, f.type === 'sel' || f.type === 'range' ? f.value : Array.isArray(f.value) ? [junk, junk] : junk]));
        if (t.slow && junk !== '0') continue;
        expect(JSON.stringify(readForm(t, form).result), `${t.slug} ${junk}`).not.toMatch(/NaN|Infinity|undefined/);
      }
  });
  it('takes a real minus sign and commas', () => {
    expect(PARSE.odds('−110')).toBe(-110);
    expect(PARSE.money('$1,250')).toBe(1250);
  });
});

it('the odds chart runs from -1000 to +1000 with no repeats', () => {
  expect(CHART_ODDS[0]).toBe(-1000);
  expect(CHART_ODDS.at(-1)).toBe(1000);
  expect(new Set(CHART_ODDS).size).toBe(CHART_ODDS.length);
  expect(chartRow(150)).toMatchObject({ label: '+150', chance: '40.0%' });
});
