# New website design (approved Dec 30, 2026)

This folder is the clickable design for the new betsharpmoney.com. It is not the live site. Next.js does not build or serve it, so merging it does not change betsharpmoney.com.

## Run it

```
node design/new-site/server.mjs
```

Then open http://localhost:4600. `/map` lists every page. It needs no install.

## What is in it

- `/` front page with the Gold Card, "One switch", plans and member results.
- Join free, Get Pro and Get Alpha pop-ups: `public/whop.js`, `public/whop.css`. The Whop box inside them is a drawing. Nothing is sent and no card is charged.
- `/plans` with the side-by-side table: `public/plans.html`, `public/plans-data.js`.
- Tools, guides, results, features, course, partner offers, about, help and terms: `public/pages.js`, `public/pages.css`.
- Drawn covers for guides and calculators: `public/covers.js`.
- Calculator math: `public/tools-data.js`. It matches `src/components/Tools`, except Hold, which shows both 4.55% and 4.76%.
- `/welcome` and `/app` are stand-ins so the sign-up path can be clicked. The real app does not change.
- Plays and prices are frozen from Dec 28, 2026.
- `LINKS.md`: every address people already have, and where it goes on the new site.

## Rules for the real build

- Keep Whop's own box and today's log-in for launch. One-click log-in comes later, behind an off switch.
- Keep the affiliate codes, the checkout and sign-up tracking, and every address in `LINKS.md`.
- Pages must be real server-rendered pages. The design draws them in the browser, which is not enough for search.
- 73.5 / 65.5 / 58.1 are "beat the close" numbers. They are not win rates. Keep the note under them.
- The Terms text is a placeholder. Launch needs the real terms.
- Player photos, team logos and sportsbook logos need a legal answer before launch.

## Checks

The checks need `playwright-core` and Chrome. Start the server first, then:

```
node check-site.cjs 1/3   # pages, links, calculators (also 2/3 and 3/3)
node check-look.cjs 1/3   # seven screen sizes (also 2/3 and 3/3)
PART=1 node check-launch.cjs   # Join free pop-up. PART=2 is Get Pro and Get Alpha
node check-links.cjs      # every outside address
node check-flow.cjs       # the whole sign-up path
node --experimental-strip-types check-tools.cjs   # calculator math
```
