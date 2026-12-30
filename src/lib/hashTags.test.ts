import { describe, expect, it } from 'vitest';
import { fillFreshFirstTouch, type FirstTouch } from './firstTouch';
import { HASH_TAGS_SCRIPT } from './hashTags';

/** Runs the exact script the page ships, on a pretend address. */
function land(href: string) {
  const u = new URL(href);
  let now = u.pathname + u.search + u.hash;
  const w = {
    location: { hash: u.hash, search: u.search, pathname: u.pathname },
    history: { state: null, replaceState: (_: unknown, __: string, to: string) => void (now = to) },
    __smHashTags: undefined as boolean | undefined,
  };
  new Function('window', HASH_TAGS_SCRIPT)(w);
  return { now, moved: !!w.__smHashTags };
}
const at = 'https://www.betsharpmoney.com';

describe('tags after the # (old links)', () => {
  it.each([
    ['/#pricing?utm_source=youtube&utm_medium=video', '/?utm_source=youtube&utm_medium=video#pricing', true],
    ['/?utm_source=x#pricing?utm_source=youtube', '/?utm_source=x#pricing', false],
    ['/?a=1#join?fbclid=abc', '/?a=1&fbclid=abc#join', true],
    ['/#pricing?evil=1', '/#pricing', false],
    ['/#pricing', '/#pricing', false],
    ['/?utm_source=x', '/?utm_source=x', false],
    ['/', '/', false],
  ])('%s -> %s', (from, to, moved) => {
    expect(land(at + from)).toEqual({ now: to, moved });
  });
});

describe('filling in the source of a cookie made by this page view', () => {
  const now = 1_800_000_000_000;
  const page = new URL(`${at}/?utm_source=youtube&utm_medium=video`);
  const fresh: FirstTouch = { lp: '/', ts: now / 1000 - 2 };
  it('fills a fresh cookie that has no source, and keeps its referrer', () => {
    expect(fillFreshFirstTouch(fresh, page, now)).toMatchObject({ src: 'youtube', med: 'video', lp: '/', ts: fresh.ts });
    expect(fillFreshFirstTouch({ ...fresh, ref: 'youtube.com' }, page, now)).toMatchObject({ src: 'youtube', ref: 'youtube.com' });
  });
  it.each([
    ['an earlier visit', { ...fresh, ts: now / 1000 - 3600 }],
    ['an earlier visit that only knows a referrer', { ...fresh, ref: 'google.com', ts: now / 1000 - 86400 }],
    ['a cookie that already has a source', { ...fresh, src: 'x' }],
    ['a cookie from an ad click', { ...fresh, clk: 'gclid' as const }],
    ['a cookie from another page', { ...fresh, lp: '/guides' }],
    ['no cookie', null],
  ])('leaves %s alone', (_, ft) => {
    expect(fillFreshFirstTouch(ft, page, now)).toBeNull();
  });
});
