// Onboarding, right after the one click. Steps and wording copy the real app (Onboarding v2, origin/main, Dec 28 2026).
// Nothing here is sent anywhere. State lives in this browser only.
const me = Object.assign({ email: '', books: [], a: {}, state: '' }, store.get('me', {}));
const save = () => store.set('me', me);
const plan = store.get('plan', 'free'), N = { pro: 'Pro', alpha: 'Alpha' }; me.want = N[plan] ? plan : 'core';
const PILLS = '<div class="ps"><span class="pill t1">Gold</span><span class="pill t2">Silver</span><span class="pill t3">Bronze</span></div>';
const LOGO = '<img class="lg" src="img/brand/sm-logo.png" alt="SharpMoney">';
const Q = {
  level: ['How well do you know +EV betting?', 0, ['Beginner|I am new to it', 'Moderate|I know the basics', 'Advanced|I bet +EV often']],
  tools: ['Which betting tools have you used in the past?', 1, ['OddsJam', 'Outlier', 'Unabated', 'Action Network', 'Pikkit', 'Other', 'None yet']],
  learn: ['How do you like to learn?', 1, ['Short videos', 'Live group class', 'Discord chat', '1-on-1 call', 'I figure it out myself']],
  heard: ['How did you hear about us?', 0, ['X (Twitter)', 'YouTube', 'Google', 'Instagram', 'TikTok', 'An ad', 'Discord', 'A friend', 'A podcast', 'Whop', 'Pikkit', 'Other']],
  goal: ['What do you want the most?', 0, ['Steady profit', 'Learn to bet smarter', 'Promos and boosts', 'Picks to follow', 'Parlays']]
};
const STATES = 'Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,District of Columbia,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming'.split(',');
const GROUPS = [
  ['US sportsbooks', ['fanduel', 'draftkings', 'betmgm', 'caesars', 'fanatics', 'thescore', 'betrivers', 'hard_rock', 'bally_bet', 'bet365']],
  ['Prediction markets and exchanges', ['novig', 'prophet_x', 'kalshi', 'polymarket', 'sx_bet']],
  ['Sweepstakes', ['fliff', 'rebet', 'onyx_odds', 'courtside']],
  ['Offshore', ['bovada', 'betonline', 'betus']]
];
const PROB = ['novig', 'prophet_x', 'kalshi', 'polymarket', 'sx_bet'];
const page = (step, body) => `${LOGO}${step ? `<div class="pg">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>` : ''}${body}`;
const ask = k => `<div class="q" data-q="${k}"><b>${Q[k][0]}${Q[k][1] ? ' <span class="lab">Pick any</span>' : ''}</b><div class="op">${Q[k][2].map(o => { const [l, h] = o.split('|'); const on = [].concat(me.a[k] || []).includes(l); return `<button type="button" class="${on ? 'on' : ''}" aria-pressed="${on}" data-o="${l}">${l}${h ? `<small>${h}</small>` : ''}</button>`; }).join('')}</div></div>`;
const WHO = () => me.email ? `<p class="who">Signed up as <b>${me.email.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';')}</b>. <a href="/join">Wrong email?</a></p>` : '';
const S = {
  welcome: () => me.want === 'core'
    ? page(0, `<div class="kick">Welcome · Free Pro</div><h1>You start with <span class="c">Pro</span>, free</h1><p>+EV betting made easy. We find the bets the sportsbooks priced wrong and rank the best ones for you. A few quick questions, pick your books, then a 1‑minute tour.</p><div class="card ml"><strong>3 days of free Pro left</strong></div><div class="chips">${['Home', '+EV bets', 'Odds Screen', 'Bet Tracking', 'Tools', 'Promo Optimizer', 'SharpMoney Rankings', 'Player props', 'Charts and sharp signs', 'DFS'].map((x, i) => `<span class="tag ${i > 5 ? 'pro' : ''}">${x}</span>`).join('')}</div><button class="btn" data-go="q1">Get started</button>${WHO()}`)
    : page(0, `<div class="kick">Welcome · ${N[me.want]} member</div><h1>Welcome to <span class="c">SharpMoney</span></h1><p>+EV betting made easy. We find the bets the sportsbooks priced wrong and rank the best ones for you. A few quick questions, pick your books, then a 1‑minute tour.</p>${PILLS}<button class="btn" data-go="q1">Get started</button>${WHO()}`),
  q1: () => page(1, `<div class="kick">Quick questions · 1 of 2</div><h1>Tell us about <span class="c">you</span></h1>${ask('level')}${ask('tools')}${ask('learn')}<button class="btn" data-go="q2" data-need="level,tools,learn">Next</button>`),
  q2: () => page(2, `<div class="kick">Quick questions · 2 of 2</div><h1>Almost <span class="c">done</span></h1>${ask('heard')}${ask('goal')}<button class="btn" data-go="place" data-need="heard,goal">Continue</button><button class="quiet" data-go="q1">Back</button>`),
  place: () => page(3, `<div class="kick">Setup · 1 of 2</div><h1>Where do you <span class="c">bet?</span></h1><select id="st" aria-label="State"><option value="">Choose your state</option>${STATES.map(x => `<option ${me.state === x ? 'selected' : ''}>${x}</option>`).join('')}</select><button class="btn" data-go="books" data-need="state">Continue</button><button class="quiet" data-go="q2">Back</button>`),
  books: () => page(4, `<div class="kick">Setup · 2 of 2</div><h1>Which sportsbooks do you <span class="c">use?</span></h1><button class="card nob" data-nobooks><b>I don’t have a sportsbook yet</b><small>We turn on the legal US books so you can see real bets.</small></button>${GROUPS.map(([g, l]) => `<div class="lab gh">${g}</div><div class="bk">${l.map(b => `<button class="${me.books.includes(b) ? 'on' : ''}" aria-pressed="${me.books.includes(b)}" data-b="${b}">${bk(b, 30)}<span>${D.books[b].n}</span>${me.want === 'core' && PROB.includes(b) ? '<i class="tag pro">Pro</i>' : ''}</button>`).join('')}</div>`).join('')}<div class="stk"><button class="btn" data-go="ready" data-need="books">Save my books</button></div><button class="quiet" data-go="place">Back</button>`),
  ready: () => page(5, `<div class="kick">You are set up</div><h1>Start the <span class="c">tour</span></h1><button class="btn" data-go="tour">Start the tour</button>`)
};
let at = 'welcome';
const filled = need => (need || '').split(',').filter(Boolean).every(k => k === 'state' ? me.state : k === 'books' ? me.books.length : (me.a[k] || []).length);
function gate() { const b = $('[data-need]'); if (b) b.disabled = !filled(b.dataset.need); }
function show(s, push = true) {
  if (!S[s]) s = 'welcome';
  at = s; save(); if (push) history.pushState(null, '', '#' + s);
  $('#m').className = s; $('#m').innerHTML = S[s](); gate(); scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.o) { const k = t.closest('[data-q]').dataset.q; if (Q[k][1]) { const l = me.a[k] || []; const none = 'None yet'; me.a[k] = l.includes(d.o) ? l.filter(x => x !== d.o) : d.o === none ? [none] : [...l.filter(x => x !== none), d.o]; } else me.a[k] = [d.o]; $$('[data-o]', t.closest('[data-q]')).forEach(b => { const on = me.a[k].includes(b.dataset.o); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); save(); gate(); }
  if (d.b) { me.books = me.books.includes(d.b) ? me.books.filter(x => x !== d.b) : [...me.books, d.b]; const on = me.books.includes(d.b); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); save(); gate(); }
  if (d.nobooks != null) { me.books = [...GROUPS[0][1]]; show('ready'); }
  if (d.go === 'tour') { me.on = true; save(); store.set('tour', 0); location.href = '/app#home'; }
  else if (d.go) show(d.go);
});
document.addEventListener('change', e => { if (e.target.id === 'st') { me.state = e.target.value; save(); gate(); } });
addEventListener('popstate', () => show(location.hash.slice(1) || 'welcome', false));
show(location.hash.slice(1) || 'welcome', false);
