'use client';

import { useEffect } from 'react';

/** /#product and /#survivor are old names for spots on the front page. */
const OLD_NAME: Record<string, string> = { product: 'switch', survivor: 'top' };

/**
 * Lands on the section named after the #. The browser does this by itself for
 * plain links, but not after hashTags.ts moves tracking tags out of the way,
 * and late pictures can push the page down. Stops as soon as the person moves.
 */
export default function HashLand() {
  useEffect(() => {
    let timers: number[] = [];
    let moved = false;
    const stop = () => {
      moved = true;
    };
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    events.forEach((e) => addEventListener(e, stop, { passive: true }));
    const land = () => {
      timers.forEach(clearTimeout);
      moved = false;
      const id = window.location.hash.slice(1);
      if (!/^[\w-]+$/.test(id) || id === 'join') return;
      const aim = () => {
        if (!moved) document.getElementById(OLD_NAME[id] ?? id)?.scrollIntoView({ behavior: 'instant' });
      };
      aim();
      timers = [80, 300, 800].map((t) => window.setTimeout(aim, t));
    };
    land();
    addEventListener('hashchange', land);
    return () => {
      timers.forEach(clearTimeout);
      removeEventListener('hashchange', land);
      events.forEach((e) => removeEventListener(e, stop));
    };
  }, []);
  return null;
}
