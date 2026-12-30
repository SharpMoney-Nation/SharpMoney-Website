'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CHART_ODDS, chartRow, defaults, getTool, PARSE, readForm, type Result, type Tool } from '@/lib/calculators';

/**
 * One form for every calculator (src/lib/calculators.ts has the math). The
 * page is built with the first answer in it, so it reads without script.
 */
export default function Calculator({ slug, first, heading }: { slug: string; first: Result | null; heading?: ReactNode }) {
  const tool = getTool(slug)!;
  const [raw, setRaw] = useState(() => defaults(tool));
  const [out, setOut] = useState<{ bad: string[]; result: Result | null }>({ bad: [], result: first });
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (id: string, value: string | string[]) => {
    const next = { ...raw, [id]: value };
    setRaw(next);
    clearTimeout(timer.current);
    // The simulator plays 10,000 seasons, so it waits for the typing to stop.
    if (tool.slow) timer.current = window.setTimeout(() => setOut(readForm(tool, next)), 300);
    else setOut(readForm(tool, next));
  };

  return (
    <div className="calc t1">
      <form className="in" onSubmit={(e) => e.preventDefault()}>
        {heading}
        {tool.fields.map((f) =>
          f.type === 'legs' ? (
            <Legs key={f.id} id={f.id} legs={raw[f.id] as string[]} bad={out.bad} change={(v) => change(f.id, v)} />
          ) : (
            <label key={f.id}>
              {f.label}
              {f.type === 'range' && (
                <span className="num">
                  {' '}
                  {raw[f.id]}
                  {f.suffix}
                </span>
              )}
              {f.type === 'sel' ? (
                <select value={raw[f.id]} onChange={(e) => change(f.id, e.target.value)}>
                  {f.options!.map(([value, name]) => (
                    <option key={value} value={value}>
                      {name}
                    </option>
                  ))}
                </select>
              ) : f.type === 'range' ? (
                <input type="range" min={f.min} max={f.max} value={raw[f.id]} onChange={(e) => change(f.id, e.target.value)} />
              ) : (
                <input value={raw[f.id]} inputMode="text" autoComplete="off" aria-invalid={out.bad.includes(f.id)} onChange={(e) => change(f.id, e.target.value)} />
              )}
            </label>
          ),
        )}
      </form>
      <Answer tool={tool} result={out.result} />
    </div>
  );
}

const MAX_LEGS = 15;
function Legs({ id, legs, bad, change }: { id: string; legs: string[]; bad: string[]; change: (v: string[]) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const added = useRef(false);
  useEffect(() => {
    if (!added.current) return;
    added.current = false;
    [...(box.current?.querySelectorAll('input') ?? [])].pop()?.focus();
  }, [legs.length]);
  return (
    <div style={{ display: 'grid', gap: 10 }} ref={box}>
      <b style={{ fontSize: 15 }}>Legs</b>
      {legs.map((x, i) => (
        <div className="leg" key={i}>
          <input
            value={x}
            aria-label={`Leg ${i + 1} odds`}
            inputMode="text"
            autoComplete="off"
            aria-invalid={bad.includes(`${id}.${i}`)}
            onChange={(e) => change(legs.map((y, j) => (j === i ? e.target.value : y)))}
          />
          {legs.length > 2 && (
            <button type="button" aria-label={`Remove leg ${i + 1}`} onClick={() => change(legs.filter((_, j) => j !== i))}>
              ✕
            </button>
          )}
        </div>
      ))}
      {legs.length < MAX_LEGS ? (
        <button
          type="button"
          className="add"
          onClick={() => {
            added.current = true;
            change([...legs, '']);
          }}
        >
          Add a leg
        </button>
      ) : (
        <p className="mute">{MAX_LEGS} legs is the most.</p>
      )}
    </div>
  );
}

function Answer({ tool, result: r }: { tool: Tool; result: Result | null }) {
  if (!r)
    return (
      <div className="res no" aria-live="polite">
        <div className="none">Check the box in red. Odds look like +150 or -110.</div>
      </div>
    );
  const [label, value, tone] = r.head;
  return (
    <div className={tone === 'bad' ? 'res lo' : 'res'} aria-live="polite">
      <div className="hl">{label}</div>
      <div className={`hv ${tone ?? ''}`}>{value}</div>
      {r.band && <SimChart r={r} />}
      <dl>
        {r.rows.map(([name, v, t]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd className={t || undefined}>{v}</dd>
          </div>
        ))}
      </dl>
      {r.table && (
        <table aria-label={tool.name}>
          <tbody>
            <tr>
              {r.table[0].map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
            {r.table[1].map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/** The bankroll simulator's picture: middle run, middle half, and 9 in 10. */
function SimChart({ r }: { r: Result }) {
  const [W, H, L] = [560, 260, 58];
  const band = r.band!;
  const most = Math.max(...band.map((b) => b[4])) * 1.04;
  const x = (i: number) => (L + ((W - L - 6) * i) / (band.length - 1)).toFixed(1);
  const y = (v: number) => (H - 26 - ((H - 40) * v) / most).toFixed(1);
  const area = (lo: number, hi: number) => [...band.map((q, i) => `${x(i)},${y(q[hi])}`), ...band.map((q, i) => `${x(i)},${y(q[lo])}`).reverse()].join(' ');
  return (
    <svg className="simc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bankroll over ${r.n} bets: middle, good and bad runs`}>
      <polygon points={area(0, 4)} fill="#19d3ec" opacity=".16" />
      <polygon points={area(1, 3)} fill="#19d3ec" opacity=".28" />
      <line x1={L} x2={W - 6} y1={y(r.b!)} y2={y(r.b!)} stroke="#8a99ad" strokeDasharray="4 5" />
      <polyline points={band.map((q, i) => `${x(i)},${y(q[2])}`).join(' ')} fill="none" stroke="#eef3f8" strokeWidth="3" />
      <g fill="#8a99ad" fontFamily="var(--mono)" fontSize="13">
        <text x={L - 8} y={+y(r.b!) + 4} textAnchor="end">
          Start
        </text>
        <text x={L} y={H - 6}>
          Bet 1
        </text>
        <text x={W - 6} y={H - 6} textAnchor="end">
          Bet {r.n!.toLocaleString('en-US')}
        </text>
      </g>
    </svg>
  );
}

/** Every price and the win chance it needs. Typing odds jumps to the nearest row. */
export function OddsChart() {
  const [typed, setTyped] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const odds: number | null = PARSE.odds(typed);
  const hit = odds === null ? null : CHART_ODDS.reduce((a, o) => (Math.abs(o - odds) < Math.abs(a - odds) ? o : a));
  useEffect(() => {
    if (hit !== null) list.current?.querySelector('.hit')?.scrollIntoView({ block: 'nearest' });
  }, [hit]);
  return (
    <div className="calc t1 one">
      <div className="in">
        <label>
          Find your odds
          <input inputMode="text" placeholder="-110" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
        </label>
        <div className="ch" ref={list}>
          {CHART_ODDS.map((o) => {
            const { label, chance } = chartRow(o);
            return (
              <div key={o} className={o === hit ? 'hit' : undefined}>
                <span>{label}</span>
                <b>{chance}</b>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
