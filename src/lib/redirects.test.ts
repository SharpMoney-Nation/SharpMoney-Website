import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { PRIVACY_PDF, DISCORD } from '@/components/site/links';
import { REDIRECTS } from './redirects';
import { LOGIN_URL } from './whop';

const to = (source: string) => REDIRECTS.filter((r) => r.source === source).map((r) => r.destination);
const page = (path: string) => existsSync(fileURLToPath(new URL(`../app${path}/page.tsx`, import.meta.url)));

describe('old links', () => {
  it('never catches the page where a finished join lands, or a page of ours', () => {
    for (const { source } of REDIRECTS) {
      expect(source).not.toContain('complete');
      expect(source === '/survivor/:path*' || /^\/[a-z-]+$/.test(source), source).toBe(true);
      expect(page(source), source).toBe(false);
    }
  });
  it('sends every address inside our site to a page that exists', () => {
    for (const { destination } of REDIRECTS.filter((r) => r.destination.startsWith('/'))) {
      const path = destination.split(/[?#]/)[0];
      expect(page(path === '/' ? '' : path), destination).toBe(true);
    }
  });
  it('is permanent only for the old names of our own pages', () => {
    for (const r of REDIRECTS) if ('permanent' in r && r.permanent) expect(r.destination).toMatch(/^\/[a-z]*$/);
    expect(REDIRECTS.find((r) => r.source === '/login')).toMatchObject({ permanent: false });
  });
  it('opens the plan a sign-up link names, yearly first, then Join free', () => {
    const want = ['/plans?get=pro&yr=1', '/plans?get=pro', '/plans?get=alpha&yr=1', '/plans?get=alpha', '/#join'];
    expect(to('/signup')).toEqual(want);
    expect(to('/join')).toEqual(want);
    expect(REDIRECTS.filter((r) => r.source === '/signup').at(-1)?.has).toBeUndefined();
  });
  it('uses the same log-in, Discord and privacy links as the rest of the site', () => {
    expect(to('/login')).toEqual([LOGIN_URL]);
    expect(to('/discord')).toEqual([DISCORD]);
    expect(to('/privacy')).toEqual([PRIVACY_PDF]);
  });
});
