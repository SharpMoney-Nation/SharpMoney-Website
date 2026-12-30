import type { Metadata } from 'next';

const SITE = 'https://www.betsharpmoney.com';

/** Title, description, share card and canonical address for one page. The layout adds "| SharpMoney" to the title. */
export function pageMeta(path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  const shared = { title: `${title} | SharpMoney`, description };
  return {
    title,
    description,
    openGraph: { ...shared, url: SITE + path, type: 'website', siteName: 'SharpMoney', images: [{ url: '/logo.jpg', width: 500, height: 500, alt: 'SharpMoney' }] },
    twitter: { ...shared, card: 'summary', images: ['/logo.jpg'] },
    alternates: { canonical: SITE + path },
    ...extra,
  };
}
