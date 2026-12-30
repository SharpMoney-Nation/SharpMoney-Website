// ============================================================================
// Links already out in the world put the tracking tags after the #, like
// /#pricing?utm_source=youtube. Browsers never send that part to a server and
// GA never reads it. This script moves the tags in front of the # before any
// counter runs (layout.tsx: right after the tracking gate). It moves only the
// tags below, never replaces one that is already in front, and leaves the
// address alone when there is nothing to move. The page then scrolls to the
// section itself (src/components/site/HashLand.tsx).
//
// Plain JS string so the exact shipped code is what the tests run.
// ============================================================================
export const HASH_TAGS_SCRIPT = `
(function (w) {
  try {
    var h = String(w.location.hash || ''), i = h.indexOf('?');
    if (i < 1) return;
    var keep = /^(utm_[a-z_]+|fbclid|gclid|twclid|ttclid|msclkid|get|yr)$/;
    var q = new URLSearchParams(w.location.search), moved = false;
    new URLSearchParams(h.slice(i + 1)).forEach(function (v, k) {
      if (keep.test(k) && !q.has(k)) { q.set(k, v); moved = true; }
    });
    var s = q.toString();
    w.history.replaceState(w.history.state, '', w.location.pathname + (s ? '?' + s : '') + h.slice(0, i));
    if (moved) w.__smHashTags = true;
  } catch (e) {}
})(window);
`;
