import type { Redirect } from 'next/dist/lib/load-custom-routes';
// Relative on purpose: next.config.ts loads this file, and the @/ alias does not work there.
import { APP_URL } from './app-url';

// ============================================================================
// Addresses people have from videos, emails and old pages, and where each one
// goes now. Next keeps the tracking tags. Exact paths only, so /join/complete
// (where a finished join lands) is never caught.
//
// Permanent only for addresses that had no page before: browsers remember them.
// ============================================================================

const PERMANENT: [string, string][] = [
  ['/pricing', '/plans'],
  ['/reviews', '/results'],
  ['/learn', '/course'],
  ['/product', '/features'],
  ['/blog', '/guides'],
  ['/faq', '/help'],
  ['/contact', '/help'],
  ['/free', '/'],
];

const TEMPORARY: [string, string][] = [
  ['/login', `${APP_URL}/api/oauth/init?next=%2Fev`],
  ['/discord', 'https://discord.gg/sharpmoney'],
  ['/privacy', 'https://assets-2-prod.whop.com/public/uploads/2025-08-19/user_3417000_f9761b71-e940-4eba-8b5b-ecfc092ed500.pdf'],
  ['/app', APP_URL],
  ...['/home', '/ev', '/odds', '/dfs', '/picks', '/signal', '/bet-tracking', '/promo-optimizer'].map((p): [string, string] => [p, APP_URL + p]),
  ['/survivor/:path*', `${APP_URL}/survivor/:path*`],
];

const rule = (source: string, destination: string, permanent = false, query: Record<string, string> = {}): Redirect => ({
  source,
  destination,
  permanent,
  ...(Object.keys(query).length ? { has: Object.entries(query).map(([key, value]) => ({ type: 'query' as const, key, value })) } : {}),
});

/** /join and /signup open Join free, or the plan they name. First match wins. */
const signUp = (source: string): Redirect[] => [
  ...['pro', 'alpha'].flatMap((plan) => [
    rule(source, `/plans?get=${plan}&yr=1`, false, { plan, period: 'annual' }),
    rule(source, `/plans?get=${plan}`, false, { plan }),
  ]),
  rule(source, '/#join'),
];

export const REDIRECTS: Redirect[] = [
  ...PERMANENT.map(([a, b]) => rule(a, b, true)),
  ...TEMPORARY.map(([a, b]) => rule(a, b)),
  ...signUp('/join'),
  ...signUp('/signup'),
];
