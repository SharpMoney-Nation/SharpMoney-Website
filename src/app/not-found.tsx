import type { Metadata } from 'next';
import Link from 'next/link';
import { Top } from '@/components/site/bits';
import SitePage from '@/components/site/SitePage';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top
          title={
            <>
              No page <span className="c">here</span>
            </>
          }
          lead="That link is old or has a typo."
        />
        <div className="chips">
          <Link href="/">Home</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/tools">Calculators</Link>
          <Link href="/plans">Plans</Link>
          <Link href="/help">Help</Link>
        </div>
      </div>
    </SitePage>
  );
}
