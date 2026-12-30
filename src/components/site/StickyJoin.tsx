'use client';

import { useEffect, useRef } from 'react';
import { JoinLink } from './bits';

/** Phones: a Join free button at the bottom, between the top of the page and the closing band. */
export default function StickyJoin() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const top = document.querySelector('.hero .wbh');
    const end = document.getElementById('end');
    if (!top || !end || typeof IntersectionObserver === 'undefined') return;
    let past = false;
    let done = false;
    const show = () => bar.current?.classList.toggle('up', past && !done);
    const a = new IntersectionObserver(([e]) => {
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      show();
    });
    const b = new IntersectionObserver(([e]) => {
      done = e.isIntersecting || e.boundingClientRect.top < 0;
      show();
    });
    a.observe(top);
    b.observe(end);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);
  return (
    <div className="stick" ref={bar}>
      <JoinLink />
    </div>
  );
}
