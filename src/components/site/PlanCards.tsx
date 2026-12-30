'use client';

import { useState } from 'react';
import { PLANS, TABLE, type Cell, type Period, type Plan, type TableRow } from '@/data/plans';
import { JoinLink, Logos, Medals, PlanLink } from './bits';

function Go({ plan, period, line = true }: { plan: Plan; period: Period; line?: boolean }) {
  if (plan.id === 'core') return <JoinLink className={line ? 'btn line' : 'btn'} />;
  return (
    <PlanLink plan={plan.id} period={period} className={plan.id === 'alpha' ? 'btn gold' : 'btn'}>
      Get {plan.name}
    </PlanLink>
  );
}

const each = (p: Plan, period: Period, month: string, year: string) => (p.id === 'core' ? 'forever' : period === 'annual' ? year : month);
const cost = (p: Plan, period: Period) => (period === 'annual' ? p.year : p.month);

/** The three plans on the front page. */
export function PlansShort() {
  return (
    <div className="pl4 swipe">
      {PLANS.map((p) => (
        <article key={p.id} className="card p" style={{ '--k': p.color } as React.CSSProperties}>
          <h3>{p.name}</h3>
          <div className="pr">
            {p.month} <small>{each(p, 'monthly', '/ month', '')}</small>
          </div>
          {p.id !== 'core' && (
            <div className="pls">
              <Medals />
            </div>
          )}
          <ul>
            {p.short.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <Go plan={p} period="monthly" />
        </article>
      ))}
    </div>
  );
}

const Tick = () => (
  <span className="yes">
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 7.5l3 3 6-7" />
    </svg>
    <span className="sr">Yes</span>
  </span>
);
function Mark({ v }: { v: Cell }) {
  if (v === true) return <Tick />;
  if (v === false)
    return (
      <>
        <span className="no" />
        <span className="sr">No</span>
      </>
    );
  return <span className={typeof v === 'number' ? 'amt' : 'd3'}>{v}</span>;
}
const Extra = ({ row }: { row: TableRow }) => (
  <>
    {row.extra && <em>{row.extra === 'medals' ? <Medals /> : <Logos ids={row.extra} />}</em>}
    {row.note && <small>{row.note}</small>}
  </>
);

/** Plans page: Monthly/Yearly, the cards, and the side-by-side table. */
export function PlansFull() {
  const [period, setPeriod] = useState<Period>('monthly');
  const yearly = period === 'annual';
  return (
    <>
      <div className="tog" role="group" aria-label="Billing">
        <button type="button" className={yearly ? undefined : 'on'} aria-pressed={!yearly} onClick={() => setPeriod('monthly')}>
          Monthly
        </button>
        <button type="button" className={yearly ? 'on' : undefined} aria-pressed={yearly} onClick={() => setPeriod('annual')}>
          Yearly
        </button>
      </div>
      {/* The id is what pricing_view watches (SiteEvents.tsx). */}
      <div className="pl swipe" id="pricing">
        {PLANS.map((p) => (
          <article key={p.id} className={p.id === 'pro' ? 'card p mid' : 'card p'} style={{ '--k': p.color } as React.CSSProperties}>
            <h2>{p.name}</h2>
            <div>
              <div className="pr">
                {cost(p, period)} <small>{each(p, period, '/ month', '/ year')}</small>
              </div>
              <div className="sv" style={{ marginTop: 10 }}>
                {p.id === 'core' ? 'No card' : yearly ? p.save : '3-day free trial for new members'}
              </div>
            </div>
            {p.id !== 'core' && (
              <div className="pls">
                <Medals />
              </div>
            )}
            <ul>
              {p.short.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Go plan={p} period={period} />
          </article>
        ))}
      </div>
      <h2 style={{ marginBottom: 22 }}>
        Side by <span className="c">side</span>
      </h2>
      <table className="vs" id="side">
        <colgroup>
          <col />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>
              <span className="sr">Feature</span>
            </th>
            {PLANS.map((p, i) => (
              <th key={p.id} scope="col" className={`p${i + 1}`}>
                <div>
                  <b>{p.name}</b>
                  <small>
                    {cost(p, period)} <i>{each(p, period, 'a month', 'a year')}</i>
                  </small>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {TABLE.map(({ group, icon, rows }) => (
          <tbody key={group}>
            <tr className="gh">
              <th scope="rowgroup">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={icon} />
                  </svg>
                  {group}
                </span>
              </th>
              <td className="p1" />
              <td className="p2" />
              <td className="p3" />
            </tr>
            {rows.map((row) => (
              <tr className="r" key={row.name}>
                <th scope="row">
                  <div className="fx">
                    <span>{row.name}</span>
                    <Extra row={row} />
                  </div>
                </th>
                {row.cells.map((v, i) => (
                  <td key={i} className={`p${i + 1}`}>
                    <Mark v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot>
          <tr>
            <th />
            {PLANS.map((p, i) => (
              <td key={p.id} className={`p${i + 1}`}>
                <Go plan={p} period={period} line={false} />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </>
  );
}
