'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PLAYS, type PlayId } from '@/data/plays';
import { PlayRow } from './bits';

const MIXED: PlayId[] = ['ovi', 'suns', 'mob', 'jones', 'wsu', 'cavs', 'mitch', 'lions'];
const BEST_FIRST: PlayId[] = ['cavs', 'jones', 'lions', 'suns', 'wsu', 'mitch', 'ovi', 'mob'];

/** The Rankings switch. It turns itself on once when it comes into view, then it is the visitor's. */
export default function RankSwitch() {
  const [on, setOn] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const tops = useRef(new Map<string, number>());
  const rows = () => [...(list.current?.querySelectorAll<HTMLElement>('.ro') ?? [])];

  const flip = useCallback((next: boolean) => {
    tops.current = new Map(rows().map((r) => [r.dataset.k!, r.getBoundingClientRect().top]));
    setOn(next);
  }, []);

  // Slide each row from where it was to where it is now.
  useLayoutEffect(() => {
    if (!tops.current.size || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const r of rows()) {
      const by = (tops.current.get(r.dataset.k!) ?? 0) - r.getBoundingClientRect().top;
      if (by) r.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  }, [on]);

  const auto = useRef<{ see?: IntersectionObserver; timer?: number }>({});
  const stopAuto = () => {
    auto.current.see?.disconnect();
    clearTimeout(auto.current.timer);
  };
  useEffect(() => {
    if (!list.current || typeof IntersectionObserver === 'undefined') return;
    const a = auto.current;
    a.see = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        a.see?.disconnect();
        a.timer = window.setTimeout(() => flip(true), 1200);
      },
      { threshold: 0.4 },
    );
    a.see.observe(list.current);
    return () => {
      a.see?.disconnect();
      clearTimeout(a.timer);
    };
  }, [flip]);

  return (
    <div>
      <button
        className="sw"
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => {
          stopAuto();
          flip(!on);
        }}
      >
        SharpMoney Rankings
        <i />
      </button>
      <div className={on ? 'li on' : 'li'} ref={list}>
        {(on ? BEST_FIRST : MIXED).map((id) => (
          <PlayRow key={id} id={id} play={PLAYS[id]} />
        ))}
      </div>
    </div>
  );
}
