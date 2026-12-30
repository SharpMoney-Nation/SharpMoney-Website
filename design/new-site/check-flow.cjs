// Signs up like a real person, on computer and phone sizes. node ~/dev/site-mock/check-flow.cjs
const { chromium } = require('./art-page.cjs');
const B = 'http://localhost:4600'; let bad = 0, n = 0;
const ok = (t, c, x = '') => { n++; if (!c) { bad++; console.log('FAIL', t, x); } };
const onboard = async (p, T, state) => {
  await p.getByRole('button', { name: 'Get started' }).click(); const next = p.locator('[data-need]'); ok(T + ' answers are required', await next.isDisabled());
  for (const x of ['Beginner', 'None yet', 'Short videos']) await p.locator(`[data-o="${x}"]`).click(); await next.click(); await p.goBack(); ok(T + ' back keeps answers', await p.locator('[data-o="None yet"].on').count() === 1); await next.click();
  for (const x of ['YouTube', 'Steady profit']) await p.locator(`[data-o="${x}"]`).click(); await next.click(); ok(T + ' state is required', await next.isDisabled()); await p.locator('#st').selectOption(state); await next.click();
  ok(T + ' a book is required', await next.isDisabled()); await p.locator('[data-b=fanduel]').click(); await p.locator('[data-b=betrivers]').click(); await next.click(); ok(T + ' never asks for email again', await p.locator('input[type=email]').count() === 0);
  await p.getByRole('button', { name: 'Start the tour' }).click(); await p.waitForURL('**/app**'); };
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const parts = {
    async free(p, T) {
      await p.goto(B + '/'); ok(T + ' cards are on top', await p.locator('#hero .deck').count() === 1);
      await p.locator('#hero [data-terms]').click(); const tr = await p.locator('#terms>.card').boundingBox(), vp = p.viewportSize(); ok(T + ' terms open and fit', tr.x >= 0 && tr.y >= 0 && tr.x + tr.width <= vp.width && tr.y + tr.height <= vp.height); await p.locator('[data-shut]').click(); ok(T + ' terms close', await p.locator('#terms').count() === 0);
      ok(T + ' privacy link is real', /^https:/.test(await p.locator('#hero .agree a').getAttribute('href')));
      await p.locator('#hero .join .btn').click(); ok(T + ' needs an email', !/app/.test(p.url()));
      const pages = []; p.on('framenavigated', x => x === p.mainFrame() && pages.push(process.env.ART ? '/' + x.url().split('#')[1] : new URL(x.url()).pathname));
      await p.locator('#hero .join input').fill('new@bettor.co'); await p.locator('#hero .join .btn').click(); await p.waitForURL('**/welcome'); await p.getByText('3 days of free Pro left').waitFor();
      ok(T + ' one click, no page in between', pages.every(x => x === '/welcome'), pages.join()); await onboard(p, T, 'Ohio');
      const heads = []; for (let i = 0; i < 14; i++) { const h = p.locator('.tip h3'); if (!await h.isVisible().catch(() => false)) break; heads.push(await h.innerText()); const r = await p.locator('.tip').boundingBox(); ok(`${T} tour ${i + 1} fits`, r.x >= 0 && r.y >= 0 && r.x + r.width <= vp.width && r.y + r.height <= vp.height); const hl = await p.locator('.hole').boundingBox(); ok(`${T} tour ${i + 1} points at something`, hl.width > 20 && hl.x < vp.width && hl.y < vp.height); await p.locator('[data-next]').click(); await p.waitForTimeout(120); }
      ok(T + ' tour has 11 stops', heads.length === 11, heads.join()); ok(T + ' tour ends', await p.getByText('Tour done').isVisible()); await p.locator('[data-first]').click(); await p.locator('.list .pill').first().waitFor();
      ok(T + ' Gold is first', await p.locator('.list .pill').first().innerText() === 'Gold'); ok(T + ' free Pro bar', await p.getByText('3 days left').isVisible());
      ok(T + ' page is not pushed sideways', await p.evaluate(() => document.querySelector('#main').scrollLeft === 0));
      await p.locator('.list [data-bet]').first().click(); { const r = await p.locator('.pop>.card').boundingBox(); ok(T + ' bet box fits', r.x >= 0 && r.x + r.width <= vp.width && await p.locator('.pop>.card').evaluate(e => e.scrollWidth <= e.clientWidth)); }
      ok(T + ' $10 at +340 wins $34', await p.locator('#win').innerText() === '$34.00'); await p.locator('#amt').fill('25'); await p.locator('[data-place]').click(); await p.locator('.play.mine').waitFor(); ok(T + ' bet is saved', /\$25\.00/.test(await p.locator('.play.mine').innerText()));
      await p.goto(B + '/app#home'); await p.reload(); ok(T + ' Home shows set-up done', /4 OF 4/i.test(await p.locator('main').innerText()));
      await p.goto(B + '/app#settings'); await p.reload(); ok(T + ' settings show the email', await p.getByText('new@bettor.co').isVisible()); ok(T + ' settings show the state and books', await p.getByText('Ohio').isVisible() && await p.locator('.bks2 .on').count() === 2);
      await p.goto(B + '/app?plan=core&ended=1'); ok(T + ' end of free days', await p.getByText('Your free Pro has ended').isVisible()); await p.locator('.pop a.btn').click(); await p.waitForURL('**/plans**');
      ok(T + ' plans know I am on Core', await p.locator('.p').getByRole('link', { name: 'Your plan' }).count() === 1 && await p.locator('.vs').getByRole('link', { name: 'Your plan' }).count() === 1); await p.locator('.p').nth(1).locator('.btn').click(); await p.waitForURL('**/join**');
      ok(T + ' member pays today', await p.locator('.tot b').innerText() === '$0'); ok(T + ' member is not asked for email', await p.locator('input[type=email]').count() === 0); await p.locator('form .btn').click(); await p.waitForURL('**/app**'); ok(T + ' now on Pro', await p.locator('.pop h2').innerText().then(t => /on pro/i.test(t)));
      await p.goto(B + '/app#bets'); await p.reload(); await p.locator('[data-bt=mine]').click(); ok(T + ' bet is still there after upgrade', await p.locator('.play.mine').count() === 1);
      await p.goto(B + '/'); ok(T + ' site shows Open app', await p.locator('.nav a.btn', { hasText: 'Open app' }).count() === 1 && await p.locator('.stick', { hasText: 'Start free' }).count() === 0); await p.goto(B + '/app?plan=pro#settings'); await p.locator('[data-logout]').click(); await p.locator('#hero .deck').waitFor(); ok(T + ' log out works', await p.getByRole('link', { name: 'Open app' }).count() === 0);
      await p.goto(B + '/join?login=1'); await p.locator('form .btn').click(); await p.waitForURL('**/app**'); ok(T + ' log back in, no onboarding', await p.locator('.list .pill').first().isVisible()); await p.goto(B + '/app?plan=pro#settings'); await p.locator('[data-logout]').click();
      await p.locator('#hero .join input').fill('again@bettor.co'); await p.locator('#hero .join .btn').click(); await p.waitForURL('**/welcome'); ok(T + ' after log out, sign-up can be tried again', await p.getByText('3 days of free Pro left').isVisible());
    },
    async paid(p, T) {
      for (const [i, pl, yr, due] of [[1, 'Pro', 0, '$0'], [2, 'Alpha', 1, '$2,199']]) {
        await p.goto(B + '/plans'); await p.evaluate(() => localStorage.clear()); await p.reload(); if (yr) await p.locator('[data-y="1"]').click(); await p.locator('.p').nth(i).locator('.btn').click(); await p.waitForURL('**/join**');
        ok(`${T} ${pl} due today`, await p.locator('.tot b').innerText() === due); await p.locator('input[type=email]').fill('pay@bettor.co'); await p.locator('form .btn').click(); await p.waitForURL('**/welcome'); ok(`${T} ${pl} one page, then onboarding`, await p.getByText(pl + ' member').isVisible()); await onboard(p, T + ' ' + pl, 'Texas'); await p.locator('[data-skip]').click();
        await p.evaluate(a => location.hash = a + 'signal', process.env.ART ? 'app-' : ''); await p.waitForTimeout(100); ok(`${T} ${pl} Signal ${yr ? 'open' : 'locked'}`, (await p.locator('.lock').count() === 0) === !!yr);
      }
      await p.goto(B + '/join?login=1'); ok(T + ' log in knows the email', await p.locator('input[type=email]').inputValue() === 'pay@bettor.co'); await p.locator('input[type=email]').fill('x@bettor.co'); await p.locator('form .btn').click(); await p.getByText(/no plan on this email/i).waitFor(); ok(T + ' unknown email is caught', /no plan on this email/i.test(await p.locator('h1').innerText())); await p.locator('a.quiet').click(); await p.locator('form .btn').click(); await p.waitForURL('**/app**'); ok(T + ' log in goes straight in', await p.evaluate(() => JSON.parse(localStorage.getItem('smmock.plan')) === 'alpha' && !document.querySelector('.lock')));
      await p.evaluate(() => localStorage.clear()); await p.goto(B + '/join'); await p.locator('input[type=email]').fill('nav@bettor.co'); await p.locator('form .btn').click(); await p.waitForURL('**/welcome'); await p.locator('[data-go=q1]').click(); await p.goto(B + '/welcome#books'); await p.locator('[data-nobooks]').click(); ok(T + ' no sportsbook yet works', await p.getByRole('button', { name: 'Start the tour' }).isVisible());
    },
    async app(p, T) {
      for (const pl of ['core', 'free', 'pro', 'alpha']) for (const v of ['home', 'odds', 'ev', 'signal', 'picks', 'dfs', 'tools', 'promo', 'bets', 'settings']) {
        await p.goto('about:blank'); await p.goto(B + '/app?plan=' + pl + '#' + v);
        const lock = { core: ['home', 'ev', 'signal', 'picks', 'dfs'], free: ['signal', 'picks'], pro: ['signal', 'picks'], alpha: [] }[pl].includes(v);
        ok(`${T} ${pl} ${v} ${lock ? 'shows' : 'no'} lock`, (await p.locator('.lock').count() > 0) === lock); ok(`${T} ${pl} ${v} fits`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const dead = await p.evaluate(async () => { await Promise.all([...document.images].map(i => i.decode().catch(() => 0))); return [...document.images].filter(i => !i.naturalWidth).map(i => i.src); }); ok(`${T} ${pl} ${v} pictures`, !dead.length, dead[0]);
      }
      await p.goto('about:blank'); await p.goto(B + '/app?plan=core#ev'); ok(T + ' Core sees no ranks', await p.locator('.list .pill').count() === 0); ok(T + ' Core sees no exchange', !/Novig|Prophet|Kalshi|Polymarket|SX Bet/.test(await p.locator('.list').innerText()));
      await p.goto('about:blank'); await p.goto(B + '/app?plan=pro#ev'); const c = p.locator('.list .play'), a = await c.count(); const o = await p.locator('.list .pill').allInnerTexts(); ok(T + ' ranked in order', o.join() === [...o].sort((x, y) => 'GSB'.indexOf(x[0]) - 'GSB'.indexOf(y[0])).join() && o.length === a);
      await p.locator('[data-rank]').click(); ok(T + ' switch off shows every bet', await c.count() > a); await p.locator('[data-tab=props]').click(); ok(T + ' props tab', await c.count() > 5); await p.locator('[data-save]').first().click(); ok(T + ' save button', await p.locator('.sq.on').count() === 1);
      await p.goto(B + '/app#odds'); await p.locator('[data-sport=NFL]').click(); ok(T + ' sport filter', !/NBA/.test(await p.locator('.og').innerText()));
      await p.goto(B + '/app#dfs'); await p.locator('[data-app=betr]').click(); ok(T + ' DFS app switch', await p.locator('[data-app=betr].on').count() === 1);
      await p.goto(B + '/map'); await p.locator('a[href="/app?plan=alpha"]').click(); await p.waitForURL('**/app**'); await p.locator('#main h1').waitFor(); ok(T + ' All pages opens the app on Alpha', await p.locator('.lock').count() === 0 && await p.evaluate(() => localStorage.getItem('smmock.plan')) === '"alpha"');
    }
  };
  await Promise.all([[1440, 900, 0], [390, 844, 1]].flatMap(([w, h, m]) => Object.entries(parts).map(async ([k, f]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!m, hasTouch: !!m }), p = await c.newPage(), T = (m ? 'phone ' : 'computer ') + k, er = []; p.setDefaultTimeout(5000);
    p.on('pageerror', e => er.push(e.message)); p.on('response', r => r.status() >= 400 && er.push(r.status() + ' ' + r.url()));
    try { await f(p, T); } catch (e) { ok(T + ' run', false, e.message.slice(0, 400)); await p.screenshot({ path: `${require('os').tmpdir()}/fail-${m}-${k}.png` }); }
    ok(T + ' no page errors', !er.length, er.slice(0, 3).join(' | ')); await c.close();
  })));
  console.log('CHECKS', n, 'FAILS', bad);process.exit(bad?1:0);
})();
