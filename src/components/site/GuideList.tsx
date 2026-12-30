'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';

export interface GuideItem {
  slug: string;
  category: string;
  video: boolean;
  /** Already shown under "Read these first", so left out here until someone filters. */
  start: boolean;
  /** Title, description, sections: enough for most searches before the full text arrives. */
  text: string;
  card: ReactNode;
}

const FILTERS = [
  ['', 'All'],
  ['beginner', 'Beginner'],
  ['strategy', 'Strategy'],
  ['tools', 'Using SharpMoney'],
];

export default function GuideList({ items }: { items: GuideItem[] }) {
  const [category, setCategory] = useState('');
  const [typed, setTyped] = useState('');
  const [full, setFull] = useState<Record<string, string>>({});
  const asked = useRef(false);

  // The words inside the guides are only fetched when someone searches.
  const loadFull = () => {
    if (asked.current) return;
    asked.current = true;
    fetch('/guides/search.json')
      .then((r) => (r.ok ? r.json() : {}))
      .then(setFull)
      .catch(() => {
        asked.current = false;
      });
  };

  const { read, watch } = useMemo(() => {
    const q = typed.trim().toLowerCase();
    const any = !!(category || q);
    const hit = items.filter((g) => (!category || g.category === category) && (!q || `${g.text} ${full[g.slug] ?? ''}`.includes(q)));
    return { read: hit.filter((g) => !g.video && (any || !g.start)), watch: hit.filter((g) => g.video) };
  }, [items, category, typed, full]);

  return (
    <>
      <div className="bar2">
        <div className="chips" role="group" aria-label="Kind of guide">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" className={category === id ? 'on' : undefined} aria-pressed={category === id} onClick={() => setCategory(id)}>
              {label}
            </button>
          ))}
        </div>
        <input
          className="find"
          type="search"
          placeholder="Search guides"
          aria-label="Search guides"
          value={typed}
          onFocus={loadFull}
          onChange={(e) => {
            loadFull();
            setTyped(e.target.value);
          }}
        />
      </div>
      <div id="all" aria-live="polite">
        {read.length > 0 && (
          <>
            <h3 className="gh3">Read</h3>
            <div className="g3">{read.map((g) => g.card)}</div>
          </>
        )}
        {watch.length > 0 && (
          <>
            <h3 className="gh3">Watch</h3>
            <div className="g3 vids swipe">{watch.map((g) => g.card)}</div>
          </>
        )}
        {!read.length && !watch.length && <p className="mute">No guide for that yet.</p>}
      </div>
    </>
  );
}
