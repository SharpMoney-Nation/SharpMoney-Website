'use client';

import { useRef, type ReactNode } from 'react';

/** The three cards on the front page. The Gold one tilts with the mouse. */
export default function Deck({ children }: { children: ReactNode }) {
  const deck = useRef<HTMLDivElement>(null);
  const tilt = (x: string, y: string) => {
    const card = deck.current?.querySelector<HTMLElement>('.tc.t1');
    card?.style.setProperty('--x', x);
    card?.style.setProperty('--y', y);
  };
  return (
    <div
      className="deck"
      ref={deck}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        tilt(`${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`, `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`);
      }}
      onPointerLeave={() => tilt('0deg', '0deg')}
    >
      {children}
    </div>
  );
}
