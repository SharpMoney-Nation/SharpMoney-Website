import { articleText } from '@/lib/articleHtml';
import { ARTICLES } from '../articles';

// The words of every guide, for the search box on /guides. Built once, with the site.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(Object.fromEntries(ARTICLES.map((a) => [a.slug, articleText(a.content)])), { headers: { 'X-Robots-Tag': 'noindex' } });
}
