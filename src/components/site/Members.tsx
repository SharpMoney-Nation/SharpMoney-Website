'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { MemberResult } from '@/data/members';

// Member results as our own cards. The line is the real one from each member's
// Pikkit picture (src/data/members.ts). On Results, a tap shows that picture.

const COLORS = ['#fcd34d', '#e3e7ee', '#f1b886'];
const REST = '#22d3ee';
const period = (m: MemberResult) => `${m.year}${m.through ? `, to ${m.through}` : ''}`;

function Line({ m, w, h, color }: { m: MemberResult; w: number; h: number; color: string }) {
  const pts = m.line.map((v, i) => [((i / (m.line.length - 1)) * (w - 10)).toFixed(1), (h - 8 - (v / 100) * (h - 16)).toFixed(1)]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  const [ex, ey] = pts[pts.length - 1];
  const id = `mg-${m.file.replace(/\W/g, '')}-${w}`;
  return (
    <svg className="mch" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".42" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d}L${ex} ${h}L0 ${h}Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r="5" fill="#fff" stroke={color} strokeWidth="3" />
    </svg>
  );
}

/** A big card. With `href` it is a link; else a button that shows the picture. */
export function MemberCard({ m, place, href, onOpen }: { m: MemberResult; place: number; href?: string; onOpen?: () => void }) {
  const cls = `mc ${place < 4 ? `t${place}` : 'tc4'}`;
  const inner: ReactNode = (
    <span className="mi">
      <span className="mh">
        <i>{place}</i>
        <b>{m.name}</b>
        <small>{period(m)}</small>
      </span>
      <Line m={m} w={300} h={120} color={COLORS[place - 1] ?? REST} />
      <span className="mp foil">+${m.profit}</span>
      <span className="mo">+{m.roi}% ROI</span>
    </span>
  );
  const label = `${place}. ${m.name}, up $${m.profit}`;
  return href ? (
    <a className={cls} href={href} aria-label={label}>
      {inner}
    </a>
  ) : (
    <button type="button" className={cls} aria-label={`${label}. See the Pikkit chart`} onClick={onOpen}>
      {inner}
    </button>
  );
}

const FIRST = 10;

export function MemberBoard({ members }: { members: MemberResult[] }) {
  const [all, setAll] = useState(false);
  const [shown, setShown] = useState<MemberResult | null>(null);
  const from = useRef<HTMLElement | null>(null);
  const open = (m: MemberResult) => () => {
    from.current = document.activeElement as HTMLElement | null;
    document.documentElement.dataset.popped = window.location.pathname;
    setShown(m);
  };
  const shut = () => {
    setShown(null);
    from.current?.focus({ preventScroll: true });
  };
  return (
    <>
      <div className="rs">
        <div className="m3">
          {members.slice(0, 3).map((m, i) => (
            <MemberCard key={m.file} m={m} place={i + 1} onOpen={open(m)} />
          ))}
        </div>
        <div className="mlb">
          {members.slice(3).map((m, i) => (
            <button key={m.file} type="button" className="mw" hidden={!all && i + 3 >= FIRST} aria-label={`${i + 4}. ${m.name}, up $${m.profit}. See the Pikkit chart`} onClick={open(m)}>
              <i>{i + 4}</i>
              <span className="mn">
                <b>{m.name}</b>
                <small>{period(m)}</small>
              </span>
              <Line m={m} w={170} h={46} color={REST} />
              <span className="mr">
                +{m.roi}%<small> ROI</small>
              </span>
              <span className="mv">+${m.profit}</span>
            </button>
          ))}
        </div>
      </div>
      {!all && (
        <p style={{ marginTop: 18 }}>
          <button type="button" className="btn line" onClick={() => setAll(true)}>
            Show all {members.length}
          </button>
        </p>
      )}
      {shown && <Picture m={shown} shut={shut} />}
    </>
  );
}

function Picture({ m, shut }: { m: MemberResult; shut: () => void }) {
  const x = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    x.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === 'Escape' && shut();
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening
  }, []);
  return (
    <div
      className="pop"
      role="dialog"
      aria-modal="true"
      aria-label={`${m.name}’s Pikkit chart`}
      onClick={(e) => e.target === e.currentTarget && shut()}
      onKeyDown={(e) => {
        // One button in here, so Tab stays on it.
        if (e.key === 'Tab') e.preventDefault();
      }}
    >
      <div className="px">
        <button type="button" className="pxx" aria-label="Close" ref={x} onClick={shut}>
          <svg width="14" height="14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>
        <img src={`/results/${m.file}`} alt={`${m.name}’s Pikkit chart: up $${m.profit}, ${m.roi}% ROI, ${period(m)}`} />
      </div>
    </div>
  );
}
