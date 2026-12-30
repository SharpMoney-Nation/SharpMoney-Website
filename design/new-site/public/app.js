// A stand-in for the app, so the sign-up path has somewhere to land. The real app does not change.
// Menu order, tour stops and wording copy the real app (origin/main, Dec 28 2026). Prices are real but frozen.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const me = Object.assign({ email: '', books: [], state: '' }, store.get('me', {}));
let plan = new URLSearchParams(location.search).get('plan') || store.get('plan', 'free');
const R = { core: 0, free: 1, pro: 1, alpha: 2 }, has = p => R[plan] >= R[p]; if (!(plan in R)) plan = 'free'; if (new URLSearchParams(location.search).get('plan')) store.set('plan', plan);
if (me.out && !me.done && !new URLSearchParams(location.search).get('plan')) location.href = '/join?login=1';
const NM = { core: 'Core', free: 'Free Pro', pro: 'Pro', alpha: 'Alpha' };
Object.assign(D.fx, {
  '20261229C20EF78E': { t: '2026-12-29T02:00:00Z', lg: 'NBA', a: { n: 'Golden State Warriors', a: 'GSW', l: 'img/teams/basketball-14357.png' }, h: { n: 'Phoenix Suns', a: 'PHX', l: 'img/teams/basketball-14371.png' } },
  '202612294E394F4B': { t: '2026-12-29T01:00:00Z', lg: 'NCAAB', a: { n: 'Washington State', a: 'WSU', l: 'img/teams/basketball-15315.png' }, h: { n: 'LSU', a: 'LSU', l: 'img/teams/basketball-15122.png' } }
});
const CB = '20261229711910FC', E = (t, fx, mk, who, pick, b, o, fv, ev) => ({ t, fx, mk, who, pick, b, o, fv, ev, pro: true });
// Real ranked plays, read Dec 28 2026, 2:21 PM ET.
const RK = [
  E(1, CB, 'Moneyline', null, 'Cleveland Cavaliers', 'betrivers', '+340', '+321', '4.47'),
  E(1, '202612282947C097', 'Points', 'Seth Jones', 'Under 0.5', 'hard_rock', '+115', '+110', '2.51'),
  E(1, '202612290619526F', 'Spread', null, 'Detroit Lions −8.5', 'fanduel', '+126', '+124', '0.70'),
  E(2, '20261229C20EF78E', 'Total, 1st half', null, 'Over 109.5', 'fanduel', '+128', '+123', '2.45'),
  E(2, '202612294E394F4B', 'Spread', null, 'Washington State +20.5', 'thescore', '−120', '−123', '1.24'),
  E(2, CB, 'Total, 1st quarter', null, 'Over 55.5', 'draftkings', '+126', '+124', '0.69'),
  E(3, CB, 'Points', 'Donovan Mitchell', 'Under 23.5', 'betmgm', '−120', '−134', '5.02'),
  E(3, '20261228553B2D8F', 'Shots On Goal', 'Alex Ovechkin', 'Under 2.5', 'hard_rock', '−170', '−187', '3.44'),
  E(3, CB, 'Made Threes', 'Evan Mobley', 'Under 1.5', 'thescore', '−130', '−140', '3.33'),
  E(3, '2026122968EB1CBC', 'Moneyline, 3rd quarter', null, 'Toronto Raptors', 'fanatics', '−120', '−122', '0.90')
];
D.ev.forEach(e => { if (e.fx === CB && e.mk === 'Moneyline') e.t = 1; });
const ALL = [...D.ev, ...RK].sort((a, b) => b.ev - a.ev), T = ['', 'Gold', 'Silver', 'Bronze'];
const NAV = [['home', 'Home'], ['odds', 'Odds Screen', 'Odds'], ['ev', '+EV'], ['signal', 'Signal', 0, 'alpha'], ['picks', 'Picks', 0, 'alpha'], ['dfs', 'DFS', 0, 'pro'], ['tools', 'Tools'], ['promo', 'Promo Optimizer', 'Promo'], ['bets', 'Bet Tracking', 'Tracking'], ['settings', 'Settings']];
const head = (t, r = '') => `${zig('top:-30px;right:-110px;width:760px')}<div class="head"><h1>${t}</h1>${r}</div>`;
const LK = { ev: ['pro', 'Player props and Rankings', 'Gold, Silver, Bronze. Props, halves, quarters.'], dfs: ['pro', 'DFS', '6 apps: PrizePicks, Underdog, Sleeper, Dabble, Pick 6, Betr'], signal: ['alpha', 'Signal', 'Our own model. NBA, WNBA, NFL, NHL, MLB'], picks: ['alpha', 'Picks', 'Plays from our handicappers'] };
const lock = k => { const [p, t, s] = LK[k], a = p === 'alpha'; return `<div class="card lock"><div><h3>${t} <span class="tag ${p}">${p}</span></h3><small>${s}</small></div><a class="btn ${a ? 'gold' : ''}" href="/join?up=1&plan=${p}">${a ? '$199.99' : '$79.99'} a month · Unlock</a></div>`; };
const key = e => [e.fx, e.who || '', e.pick, e.b].join('|'); let saved = store.get('bets2', []);
const dec = o => { const n = +String(o).replace('−', '-'); return n > 0 ? n / 100 : 100 / -n; };
const money = n => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
const play = e => { const f = D.fx[e.fx], k = key(e), on = saved.some(s => s.k === k), i = ALL.indexOf(e), t = has('pro') && e.t; return `<div class="play ${t ? 'rk t' + t : ''}"><div class="ee"><div class="e">+${e.ev}%</div><small class="num">Fair ${e.fv}</small>${t ? `<span class="pill">${T[t]}</span>` : ''}</div><div class="w">${pair(e.fx)}<div><b>${e.who || f.a.a + ' @ ' + f.h.a}</b><small>${e.who ? f.a.a + ' @ ' + f.h.a + ' · ' : ''}${f.lg} · ${when(e.fx)}</small></div></div><div class="p"><b>${e.pick}</b><small>${e.mk}</small></div><div class="o">${bk(e.b, 34)}<div><b>${e.o}</b><small>${D.books[e.b].n}</small></div></div><div class="a"><button class="btn sm" data-bet="${i}">Bet</button><button class="sq ${on ? 'on' : ''}" data-save="${i}" aria-label="Save to My Bets">${on ? '✓' : '+'}</button></div></div>`; };
let evTab = 'all', rank = true, dfsApp = 'prizepicks', sport = 'All', btTab = 'over';
const CALC = [['EV', 'ev-calculator'], ['No-Vig', 'no-vig-calculator'], ['Odds Converter', 'odds-converter'], ['Kelly', 'kelly-calculator'], ['Hedge', 'hedge-calculator'], ['Arbitrage', 'arbitrage-calculator'], ['Parlay', 'parlay-calculator'], ['Hold', 'hold-calculator'], ['Odds Chart', 'odds-probability-chart'], ['Unit Size', 'unit-size-calculator'], ['Bankroll', 'bankroll-simulator']];
const V = {
  home() {
    const n = has('pro') ? RK.length : ALL.filter(e => !e.pro).length; const st = [['Join', 1, '#home'], ['Pick your books', me.books.length > 0, '#settings'], ['Save your first bet', saved.length > 0, '#ev'], ['Take the tour', store.get('toured', false), 'tour']];
    return head('Today', '<span class="live">2:09 PM ET</span>') + `<a class="go" href="#ev" data-tour="open"><div><b>Open +EV</b><small>${n} ${has('pro') ? 'ranked bets' : 'good prices'} right now</small></div><span>→</span></a><div class="sec"><h2>Where members put the <span class="c">most money</span></h2></div><div tabindex="0" class="tops swipe">${D.top.map(t => `<article class="card top"><div class="r"><span class="n">${t.r}</span><span class="lab" style="text-align:right">${t.lg}<br>Today ${t.t}</span></div>${pair(t.fx)}<div class="lab c">${t.k}</div><h3>${t.n}</h3><div class="m">${t.m}</div><div class="lab">${t.b} bets · ${t.p} members</div></article>`).join('')}</div><div class="sec"><h2>Get <span class="c">set up</span></h2><span class="lab">${st.filter(s => s[1]).length} of 4</span></div><div class="steps">${st.map((s, i) => s[2] === 'tour' ? `<button class="card step ${s[1] ? 'done' : ''}" data-tourgo><i>${s[1] ? '✓' : i + 1}</i><b>${s[0]}</b></button>` : s[2] === '#home' ? `<div class="card step done"><i>✓</i><b>${s[0]}</b></div>` : `<a class="card step ${s[1] ? 'done' : ''}" style="color:inherit" href="${s[2]}"><i>${s[1] ? '✓' : i + 1}</i><b>${s[0]}</b></a>`).join('')}</div>${plan === 'core' ? `<div class="sec"><h2>On <span class="c">Pro</span></h2></div>${lock('ev')}<div style="height:10px"></div>${lock('dfs')}` : ''}`;
  },
  ev() {
    const o = has('pro'), on = o && rank, base = on ? RK : o ? ALL : ALL.filter(e => !e.pro), pr = base.filter(e => e.who), ln = base.filter(e => !e.who), list = evTab === 'lines' ? ln : evTab === 'props' ? pr : base;
    const sw = o ? `<button class="rsw" role="switch" aria-checked="${rank}" data-rank data-tour="rank">SharpMoney Rankings<i></i></button>` : `<a class="rsw off" href="/join?up=1&plan=pro">SharpMoney Rankings <span class="tag pro">Pro</span></a>`;
    const props = ALL.filter(e => e.who);
    return head(`${base.length} <span class="c">${on ? 'ranked bets' : 'good prices'}</span>`, sw) + `<div class="tabs">${[['all', 'All', base.length], ['lines', 'Game lines', ln.length], ['props', 'Player props', o ? pr.length : props.length]].map(([k, t, n]) => `<button class="tab ${evTab === k ? 'on' : ''}" data-tab="${k}">${t} <i>${n}</i></button>`).join('')}</div>` + (!o && evTab === 'props' ? lock('ev') + `<div class="card blur" aria-hidden="true" inert>${props.slice(0, 6).map(play).join('')}</div>` : `<div class="card list">${list.map(play).join('')}</div>${o ? '' : '<div style="height:14px"></div>' + lock('ev')}`);
  },
  dfs() { const o = has('pro'), c = { prizepicks: 9, underdog: 5, sleeper: 0, dabble: 4, pick6: 2, betr: 4 }; const rows = `<div class="apps">${Object.keys(c).map(k => `<button class="card ${k === dfsApp ? 'on' : ''}" data-app="${k}">${bk(k, 34)}<span>${D.books[k].n}</span><b>${c[k]}</b></button>`).join('')}</div>` + (dfsApp === 'prizepicks' ? `<div class="card list">${D.dfs.map(d => `<div class="play dfs"><div class="ee"><div class="e">${d[0]}</div><small class="num">${d[1]} (${d[2]})</small></div><div class="w"><img class="face" src="${d[12]}" alt=""><div><b>${d[3]}</b><small>${d[4]} · ${d[5]} · ${d[6]}</small></div></div><div class="p"><b>${d[7]}</b><small>${d[8]}</small></div><div class="o">${d[10].map(b => bk(b, 30)).join('')}<div><strong>${d[9]}</strong><small class="num">${d[11]}</small></div></div></div>`).join('')}</div>` : c[dfsApp] ? `<div class="card empty mute">This mock holds the PrizePicks list only<br><button class="btn sm" style="margin-top:16px" data-app="prizepicks">See PrizePicks</button></div>` : '<div class="card empty mute">No good plays right now</div>'); return head(`${o ? c[dfsApp] : 24} <span class="c">DFS plays</span>`) + (o ? rows : lock('dfs') + `<div class="blur" aria-hidden="true" inert>${rows}</div>`); },
  signal() { const im = '<div class="card pic"><img src="img/shots/signal.png" alt="Signal page"></div>'; return head('Our <span class="c">own model</span>') + (has('alpha') ? `<p class="lab" style="margin-bottom:12px">Picture · sample plays</p>${im}` : lock('signal') + `<div class="blur" aria-hidden="true">${im}</div>`); },
  picks() { return head('Handicapper <span class="c">picks</span>') + (has('alpha') ? '<div class="card empty mute">No picks in this mock</div>' : lock('picks')); },
  odds() { const core = ['fanduel', 'draftkings', 'betmgm', 'caesars', 'fanatics', 'thescore', 'betrivers', 'hard_rock', 'bally_bet', 'bet365'], cols = [...core, ...(has('pro') ? ['novig', 'prophet_x', 'kalshi', 'polymarket'] : [])]; const lgs = ['All', ...new Set(D.board.map(g => D.fx[g.fx].lg))]; return head('Every <span class="c">price</span>', '<span class="live">Moneyline · 2:09 PM ET</span>') + `<div class="tabs" data-tour="sports">${lgs.map(l => `<button class="tab ${sport === l ? 'on' : ''}" data-sport="${l}">${l}</button>`).join('')}</div><div tabindex="0" class="card og"><table><thead><tr><th></th>${cols.map(b => `<th>${bk(b, 30)}</th>`).join('')}</tr></thead><tbody>${D.board.filter(g => sport === 'All' || D.fx[g.fx].lg === sport).map(g => { const f = D.fx[g.fx], P = s => cols.map(b => g.bk[b]?.ml?.[s]?.[0] ?? null), mx = s => Math.max(...P(s).filter(x => x != null)); if (!P('a').some(x => x != null)) return ''; const m = { a: mx('a'), h: mx('h') }; return `<tr><td class="t"><div class="lab">${f.lg} · ${when(g.fx)}</div><div class="tm">${chip(f.a)}${f.a.n}</div><div class="tm">${chip(f.h)}${f.h.n}</div></td>${cols.map(b => `<td style="vertical-align:bottom">${['a', 'h'].map(s => { const o = g.bk[b]?.ml?.[s]?.[0]; return `<span class="cell ${o != null && o === m[s] ? 'best' : ''}">${o != null ? am(o) : '·'}</span>`; }).join('')}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`; },
  tools() { return head('Free <span class="c">calculators</span>') + `<div class="steps">${CALC.map(([n, s]) => `<a class="card step" style="color:inherit" href="/tools/${s}"><b>${n}</b></a>`).join('')}</div>`; },
  promo() { return head('Promo <span class="c">Optimizer</span>') + '<p class="lab" style="margin-bottom:12px">Picture of the page</p><div class="card pic"><div class="pz"><img src="img/shots/promo.png" alt="Promo Optimizer page"><i data-tour="boost"></i></div></div>'; },
  bets() {
    const risk = saved.reduce((s, x) => s + x.amt, 0), win = saved.reduce((s, x) => s + x.amt * dec(x.e.o), 0);
    return head('Bet <span class="c">Tracking</span>') + `<div class="tabs"><button class="tab ${btTab === 'over' ? 'on' : ''}" data-bt="over">Overview</button><button class="tab ${btTab === 'mine' ? 'on' : ''}" data-bt="mine" data-tour="mine">My Bets <i>${saved.length}</i></button></div>` + (btTab === 'over' || saved.length ? `<div class="stats">${[['Open bets', saved.length], ['Bet', money(risk)], ['To win', money(win)], ['Settled', 0]].map(([l, v]) => `<div class="card"><span class="lab">${l}</span><b>${v}</b></div>`).join('')}</div>` : '') + (btTab === 'mine' ? (saved.length ? `<div class="card list">${saved.map((x, i) => `<div class="play mine"><div class="w">${pair(x.e.fx)}<div><b>${x.e.who ? x.e.who + ' ' : ''}${x.e.pick}</b><small>${x.e.mk} · ${when(x.e.fx)}</small></div></div><div class="o">${bk(x.e.b, 34)}<div><b>${x.e.o}</b><small>${D.books[x.e.b].n}</small></div></div><div class="p"><b>${money(x.amt)}</b><small>to win ${money(x.amt * dec(x.e.o))}</small></div><div class="a"><button class="btn sm line" data-del="${i}">Remove</button></div></div>`).join('')}</div>` : '<div class="card empty"><h3>No bets yet</h3><a class="btn" style="margin-top:16px" href="#ev">Open +EV</a></div>') : '');
  },
  settings() { return head('Settings') + `<div class="card set"><div><span class="lab">Email</span><b>${esc(me.email) || 'Not signed up yet'}</b></div><div><span class="lab">Plan</span><b>${NM[plan]}</b>${plan === 'alpha' ? '' : `<a class="btn sm" href="/plans?up=1">${plan === 'pro' ? 'Go up to Alpha' : 'See plans'}</a>`}</div><div><span class="lab">State</span><b>${esc(me.state) || 'Not set'}</b></div><div><span class="lab">My sportsbooks</span><span class="bks2">${['fanduel', 'draftkings', 'betmgm', 'caesars', 'fanatics', 'thescore', 'betrivers', 'hard_rock', 'bally_bet', 'bet365', 'novig', 'prophet_x', 'kalshi', 'polymarket', 'bovada', 'fliff'].map(b => `<button class="${me.books.includes(b) ? 'on' : ''}" aria-pressed="${me.books.includes(b)}" aria-label="${D.books[b].n}" data-mybook="${b}">${bk(b, 34)}</button>`).join('')}</span></div><div><span class="lab">Tour</span><button class="btn sm line" data-tourgo>Take the tour</button></div><div><span class="lab">Account</span><button class="btn sm line" data-logout>Log out</button></div></div>`; }
};
let view = 'home';
function draw() {
  const r = location.hash.slice(1) || 'home'; view = V[r] ? r : 'home';
  const link = ph => ([h, l, s, p]) => `<a href="#${h}" data-nav="${h}" class="${view === h ? 'on' : ''}">${ph && s ? s : l}${p && !has(p) ? '<span class="lk">🔒</span>' : ''}</a>`;
  $('#side').innerHTML = '<a href="#home" class="lga"><img class="lg" src="img/brand/sm-logo.png" alt="SharpMoney"></a>' + NAV.map(link()).join('');
  const sc = $('#bot').scrollLeft; $('#bot').innerHTML = NAV.map(link(1)).join(''); $('#bot').scrollLeft = sc; { const b = $('#bot'), o = $('.on', b); if (o && b.scrollWidth > b.clientWidth && (o.offsetLeft < b.scrollLeft || o.offsetLeft + o.offsetWidth > b.scrollLeft + b.clientWidth)) b.scrollLeft = o.offsetLeft - (b.clientWidth - o.offsetWidth) / 2; }
  $('#main').innerHTML = (plan === 'free' ? '<div class="bar"><span><b class="c">Free Pro</b> · 3 days left</span><a href="/join?up=1&plan=pro">Keep Pro</a></div>' : '') + V[view]();
}
const pop = h => { $('.pop')?.remove(); if (h) document.body.insertAdjacentHTML('beforeend', `<div class="pop" role="dialog" aria-modal="true"><div class="card">${h}</div></div>`); };
const ENDED = () => pop(`<h2>Your free Pro has ended</h2><p>You are back on Core. Your first paid month starts with 3 free days.</p><div class="chips"><span class="pill t1">Gold</span><span class="pill t2">Silver</span><span class="pill t3">Bronze</span><span class="tag pro">Player props</span><span class="tag pro">DFS</span></div><a class="btn" href="/plans?up=1">See plans</a><button class="quiet" data-close>Stay on Core, $0</button>`);
function keep(e, amt) { if (!saved.some(s => s.k === key(e))) saved.push({ k: key(e), e, amt }); store.set('bets2', saved); }

// The tour. Same stops and words as the real one.
const STOPS = [
  ['home', '[data-tour=open]', 'This is Home', 'Your daily start. It shows how many good bets are live right now. Tap Open +EV to see them.', 1],
  ['ev', '.list .play', '+EV bets', 'Each card is a bet the sportsbook priced wrong, in your favor. We do all the math. The green % is your edge.'],
  ['ev', '.list .pill', 'Gold, Silver, Bronze', 'We rank our best bets for you. Gold is our strongest, then Silver, then Bronze. New to this? Start here.', 0, 'pro'],
  ['ev', '[data-tour=rank]', 'SharpMoney Rankings', 'This is on, so you only see our ranked bets, best first. Turn it off any time to see every +EV bet.', 0, 'pro'],
  ['ev', '.list [data-bet]', 'Place the bet', 'Found one? Tap Bet to open it at your sportsbook and place it there.'],
  ['*', '[data-nav=odds]', 'Odds Screen', 'Every sportsbook’s odds, side by side. Tap it.', 1],
  ['odds', '[data-tour=sports]', 'Shop for the best price', 'Pick a sport here, then compare every book’s price before you bet.'],
  ['*', '[data-nav=promo]', 'Promo Optimizer', 'Got a profit boost from your sportsbook? Tap it.', 1],
  ['promo', '[data-tour=boost]', 'Use your boost', 'Enter your boost here. We build the best +EV parlays to use it on.'],
  ['*', '[data-nav=bets]', 'Bet Tracking', 'See how you are really doing. Tap it.', 1],
  ['bets', '[data-tour=mine]', 'My Bets', 'Save the bets you place. Your profit and record show up here.', 1]
];
const seen = el => el && el.offsetParent !== null && el.getClientRects().length;
let stop = store.get('tour', null);
const list = () => STOPS.filter(s => !s[5] || has(s[5]));
function endTour(done) { stop = null; store.set('tour', null); $('.tour')?.remove(); if (done) { store.set('toured', true); draw(); pop(`<h2>Tour done</h2>${has('pro') ? '<p>Start with Gold.</p>' : ''}<button class="btn" data-first>See today's bets</button>`); } }
function tour() {
  $('.tour')?.remove(); if (stop == null) return; const L = list(), s = L[stop]; if (!s) return endTour(true);
  if (s[0] !== '*' && view !== s[0]) { location.hash = s[0]; return; }
  if (s[0] === 'ev' && has('pro') && !rank) { rank = true; draw(); } if (s[0] === 'ev' && evTab !== 'all') { evTab = 'all'; draw(); }
  const el = $$(s[1]).find(seen); if (!el) { stop++; store.set('tour', stop); return tour(); }
  el.scrollIntoView({ block: s[1].includes('nav') ? 'nearest' : 'center', inline: s[1].includes('nav') ? 'center' : 'nearest' });
  const nav = innerWidth <= 860 ? 'Tap' : 'Click';
  document.body.insertAdjacentHTML('beforeend', `<div class="tour"><div class="hole"></div><div class="tip card" role="dialog" aria-label="${s[2]}"><span class="lab">${stop + 1} of ${L.length}</span><h3>${s[2]}</h3><p>${s[3].replace(/\bTap\b/g, nav)}</p><div class="tb"><button class="quiet" data-skip>Skip</button><button class="btn sm" data-next>${s[4] ? 'Show me' : 'Next'}</button></div></div></div>`);
  { const r = el.getBoundingClientRect(), H = $('.tip').offsetHeight; if (!s[1].includes('nav') && !(r.top - H > 30 || innerHeight - r.bottom - H > 30)) scrollBy({ top: r.top - 18, behavior: 'instant' }); }
  place();
}
function place() {
  const t = $('.tour'); if (!t || stop == null) return; const s = list()[stop], el = $$(s[1]).find(seen); if (!el) return; const r = el.getBoundingClientRect(), p = 6, h = $('.hole', t), tip = $('.tip', t);
  const top = Math.max(4, r.top - p), bot = Math.min(innerHeight - 4, r.bottom + p);
  h.style.cssText = `left:${r.left - p}px;top:${top}px;width:${r.width + p * 2}px;height:${bot - top}px`;
  // Never sit on the thing we point at: try below, above, right, left. If it fills the screen, use the bottom corner.
  const w = tip.offsetWidth, H = tip.offsetHeight, W = innerWidth, S = innerHeight, cx = Math.min(Math.max(12, r.left), W - w - 12), cy = Math.max(12, Math.min(r.top, S - H - 12));
  const spots = [[cx, bot + 12], [cx, top - H - 12], [r.right + 18, cy], [r.left - w - 18, cy]]; if (r.right < W * .3 && W > 860) spots.unshift(spots.splice(2, 1)[0]);
  const [x, y] = spots.find(([a, b]) => a >= 8 && a + w <= W - 8 && b >= 8 && b + H <= S - 8) || [W - w - 12, S - H - 12];
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
}
function next() { const s = list()[stop]; stop++; store.set('tour', stop); if (s[4]) { const el = $$(s[1]).find(seen); if (s[1].includes('mine')) { btTab = 'mine'; draw(); tour(); } else if (el && el.hash) { if (el.hash === location.hash) tour(); else location.hash = el.hash; } else tour(); } else tour(); }
document.addEventListener('click', e => {
  if (stop != null && !e.target.closest('.tip')) { const s = list()[stop], el = s && $$(s[1]).find(seen); e.preventDefault(); if (el && el.contains(e.target)) next(); return; }
  if (e.target.classList.contains('pop')) return pop();
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.next != null) return next(); if (d.skip != null) return endTour(false); if (d.close != null) return pop();
  if (d.tourgo != null) { stop = 0; store.set('tour', 0); if (view === 'home') tour(); else location.hash = 'home'; return; }
  if (d.first != null) { pop(); evTab = 'all'; if (view === 'ev') draw(); else location.hash = 'ev'; return; }
  if (d.tab) { evTab = d.tab; draw(); } if (d.app) { dfsApp = d.app; draw(); } if (d.sport) { sport = d.sport; draw(); } if (d.bt) { btTab = d.bt; draw(); } if (d.logout != null) { store.set('me', { ...me, done: false, out: true }); location.href = '/'; }
  if (d.rank != null) { rank = !rank; draw(); }
  if (d.mybook) { me.books = me.books.includes(d.mybook) ? me.books.filter(b => b !== d.mybook) : [...me.books, d.mybook]; store.set('me', me); draw(); }
  if (d.save != null) { const x = ALL[d.save], i = saved.findIndex(s => s.k === key(x)); if (i < 0) keep(x, 10); else { saved.splice(i, 1); store.set('bets2', saved); } draw(); }
  if (d.del != null) { saved.splice(+d.del, 1); store.set('bets2', saved); draw(); }
  if (d.bet != null) { const x = ALL[d.bet], was = saved.find(s => s.k === key(x))?.amt ?? 10; pop(`<div class="slipb">${bk(x.b, 48)}<div><span class="lab">${D.books[x.b].n} opens here</span><h2>${x.who ? x.who + ' ' : ''}${x.pick}</h2></div><b class="num">${x.o}</b></div><label class="lab" for="amt">Your bet</label><div class="amt"><span>$</span><input id="amt" type="number" min="1" max="100000" step="any" value="${was}" inputmode="decimal"></div><div class="win"><span>Wins</span><b class="g" id="win">${money(was * dec(x.o))}</b></div><button class="btn" data-place="${d.bet}">Save to My Bets</button><button class="quiet" data-close>Close</button>`); $('#amt').oninput = () => { const v = +$('#amt').value || 0, good = v >= 1 && v <= 1e5; $('#amt').setAttribute('aria-invalid', !good); $('#win').textContent = good ? money(v * dec(x.o)) : v > 1e5 ? '$100,000 is the most' : '$1 is the least'; $('[data-place]').disabled = !good; }; }
  if (d.place != null) { const x = ALL[d.place], a = Math.round(+$('#amt').value * 100) / 100; saved = saved.filter(s => s.k !== key(x)); keep(x, a); pop(); btTab = 'mine'; if (view === 'bets') draw(); else location.hash = 'bets'; }
});
addEventListener('keydown', e => { if (e.key === 'Escape') { if (stop != null) endTour(false); else pop(); } });
addEventListener('hashchange', () => { pop(); draw(); if (stop == null) scrollTo(0, 0); tour(); }); addEventListener('scroll', place, { passive: true }); addEventListener('resize', place); document.addEventListener('load', place, true); $('#bot').addEventListener('scroll', place);
draw(); tour();
if (new URLSearchParams(location.search).has('ended')) ENDED();
const hello = store.get('hello', null); if (hello) { store.set('hello', null); pop(`<h2>You're on ${NM[hello]}</h2>${hello === 'alpha' ? '<p>Signal and Picks are open.</p>' : '<p>Rankings, player props and DFS are open.</p>'}<button class="btn" data-close>Go</button>`); }
