'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LOGIN_URL } from '@/lib/whop';
import { JoinLink } from './bits';
import { NAV } from './links';

export default function SiteHeader({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);

  // The phone menu closes on Escape, a tap outside, or a choice.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const tap = (e: MouseEvent) => !bar.current?.contains(e.target as Node) && setOpen(false);
    addEventListener('keydown', key);
    document.addEventListener('click', tap);
    return () => {
      removeEventListener('keydown', key);
      document.removeEventListener('click', tap);
    };
  }, [open]);

  return (
    <header className={open ? 'nav open' : 'nav'} ref={bar}>
      <div className="wrap">
        <Link className="mk" href="/">
          <img src="/img/brand/sm-logo.png" alt="SharpMoney" width={70} height={44} />
        </Link>
        <nav aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={current === label ? 'on' : undefined} aria-current={current === label ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="in" href={LOGIN_URL}>
          Log in
        </a>
        <JoinLink className="btn sm" />
        <button className="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="18" height="14" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M0 1h18M0 7h18M0 13h18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
