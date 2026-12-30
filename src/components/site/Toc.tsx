'use client';

import { useEffect, useState } from 'react';

/** "On this page". Marks the section you are reading. */
export default function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [now, setNow] = useState('');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const see = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-90px 0px -70% 0px' });
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) see.observe(el);
    });
    return () => see.disconnect();
  }, [items]);
  return (
    <div className="toc">
      <h4>On this page</h4>
      <nav aria-label="On this page">
        {items.map(({ id, title }) => (
          <a key={id} href={`#${id}`} className={now === id ? 'on' : undefined}>
            {title}
          </a>
        ))}
      </nav>
    </div>
  );
}
