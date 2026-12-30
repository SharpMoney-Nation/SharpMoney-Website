import { expect, it } from 'vitest';
import { ARTICLES } from '@/app/guides/articles';
import { TOOLS } from '@/lib/calculators';
import { COVER_DEFS, COVERS } from './covers';

it('has a clean drawing for every written guide and calculator', () => {
  const need = [...ARTICLES.filter((a) => !a.video).map((a) => a.slug), ...TOOLS.map((t) => t.slug)];
  for (const slug of need) {
    expect(COVERS[slug], slug).toBeTypeOf('function');
    const art = COVERS[slug]();
    expect(art, slug).toMatch(/^\s*</);
    expect(art, slug).not.toMatch(/undefined|NaN|\[object/);
    for (const [, id] of art.matchAll(/url\(#([\w-]+)\)/g)) expect(COVER_DEFS + art, `${slug} uses #${id}`).toContain(`id="${id}"`);
  }
});
