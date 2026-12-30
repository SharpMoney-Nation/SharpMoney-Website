import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sitemap, { TOOL_SLUGS } from './sitemap';
import { ARTICLES } from './guides/articles';

const urls = sitemap().map((e) => e.url);

describe('sitemap', () => {
  it('lists every guide article', () => {
    for (const a of ARTICLES) expect(urls).toContain(`https://www.betsharpmoney.com/guides/${a.slug}`);
  });

  it('lists every tool page', () => {
    for (const slug of TOOL_SLUGS) expect(urls).toContain(`https://www.betsharpmoney.com/tools/${slug}`);
  });

  it('has no duplicates and no internal pages', () => {
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.some((u) => u.includes('/internal'))).toBe(false);
  });

  it('dates only the guides, with the day each one changed', () => {
    for (const e of sitemap()) expect(!!e.lastModified, e.url).toBe(/\/guides\/./.test(e.url));
  });

  it('never lists the join completion hop (noindex; src/app/join/complete)', () => {
    expect(urls.some((u) => u.includes('/join'))).toBe(false);
  });
});

// Every page, component and data file. Tests and comments may name the old forms.
const SRC = fileURLToPath(new URL('../', import.meta.url));
const files = (readdirSync(SRC, { recursive: true }) as string[]).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f));
const all = files.map((f) => [f, readFileSync(join(SRC, f), 'utf8')] as const);

describe('links on our own pages', () => {
  it('never tags internal links with utm_ (that overwrites the real source in GA)', () => {
    const tagged = all.flatMap(([f, s]) =>
      [...s.matchAll(/href=\{?["'`]([^"'`]+)["'`]/g)]
        .map((m) => m[1])
        .filter((h) => (h.startsWith('/') || /^https?:\/\/(www\.)?betsharpmoney\.com/.test(h)) && /utm_/i.test(h))
        .map((h) => `${f}: ${h}`),
    );
    expect(tagged).toEqual([]);
  });

  it('has guides that link to the plans', () => {
    const guides = readFileSync(join(SRC, 'app/guides/articles.ts'), 'utf8');
    expect(guides).toMatch(/href="\/plans"/);
  });
});

describe('claims we took off the site stay off', () => {
  const OFF = [/historical data/i, /historical odds/i, /\b5K\+/i, /5,000\+ members/i, /0% fees/i, /guaranteed win/i, /risk[- ]free profit/i];
  it.each(OFF.map((r) => [r]))('%s', (claim) => {
    expect(all.filter(([, s]) => claim.test(s)).map(([f]) => f)).toEqual([]);
  });
});
