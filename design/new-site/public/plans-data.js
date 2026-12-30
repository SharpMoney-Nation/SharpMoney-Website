// Checked against the app code on origin/main, Dec 28 2026 (tierAccess.ts, tourSteps.ts, tiers.ts, sportsbooks.ts).
window.PLANS=[
{id:'core',n:'Core',k:'var(--win)',m:'$0',y:'$0',short:['+EV bets on game lines','Odds Screen, 17 sportsbooks','Promo Optimizer','My Bets tracker','3 days of Pro to start']},
{id:'pro',n:'Pro',k:'var(--cyan)',m:'$79.99',y:'$879',short:['SharpMoney Rankings','Everything in Core','Player props','DFS, 6 apps','Pinnacle, Circa and 4 more books','Novig, ProphetX, Kalshi, Polymarket, SX Bet','Alerts and line charts']},
{id:'alpha',n:'Alpha',k:'var(--gold)',m:'$199.99',y:'$2,199',short:['SharpMoney Rankings','Everything in Pro','Signal, our own model','Picks from our handicappers','Signal and Picks alerts']}];
// [name, [Core, Pro, Alpha], extra]. 1 = included, 0 = not. Custom Devig is a plain check by Robbie's word, Dec 30.
window.ROWS=[
['Know what is best','<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z"/>',[['SharpMoney Rankings',['3 days',1,1],'pills'],['Fair price and bet size',[1,1,1]],['Odds Screen',[1,1,1]],['Live odds during games',['3 days',1,1]],['Line movement charts',['3 days',1,1]],['Pinnacle limits',['3 days',1,1]],['Quick indicators',['3 days',1,1]],['Custom Devig',[0,1,1]]]],
['Find bets','<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',[['+EV bets',[1,1,1],'Spreads, totals, moneylines'],['+EV player props',['3 days',1,1]],['+EV halves and quarters',['3 days',1,1]],['DFS, 6 apps',['3 days',1,1],['prizepicks','underdog','sleeper','dabble','pick6','betr']],['Signal, our own model',[0,0,1],'NBA, WNBA, NFL, NHL, MLB'],['Picks from our handicappers',[0,0,1]]]],
['Books','<path d="M4 20V9l8-5 8 5v11M4 20h16M9 20v-7M15 20v-7"/>',[['Sportsbooks',[17,23,23],['fanduel','draftkings','betmgm','pinnacle','circa']],['Exchanges and prediction markets',['3 days',5,5],['novig','prophet_x','kalshi','polymarket','sx_bet']]]],
['Bet and track','<path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-7"/>',[['One-tap bet links',[1,1,1]],['Promo Optimizer',[1,1,1]],['Custom promo slip',[0,1,1]],['My Bets tracker',[1,1,1]]]],
['Alerts','<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',[['+EV, Gold Card and indicator alerts',[0,1,1],'Telegram and Discord'],['Signal alerts',[0,0,1]],['Picks alerts',[0,0,1]]]]];

const medals='<div class="pls"><span class="pill t1">Gold</span><span class="pill t2">Silver</span><span class="pill t3">Bronze</span></div>';
// One rule for every plan button, on the front page and on Plans. `up` = signed in.
const planGo=(p,yr,up)=>{const h=store.get('plan','free'),paid=up&&['pro','alpha'].includes(h),mine=up&&h===p.id;
 if(p.id==='core')return !up?[SF,LAUNCH?'/#join':'/join?plan=core']:mine?['Your plan','/app']:paid?['How to go back to Core','/help']:['Stay on Core','/app'];
 return mine?['Your plan','/app']:['Get '+p.n,(LAUNCH?'/plans?get=':'/join?plan=')+p.id+(yr?'&yr=1':'')+(up?'&up=1':'')]};
const planCard=p=>`<article class="card p" style="--k:${p.k}"><h3>${p.n}</h3><div class="pr">${p.m} <small>${p.id==='core'?'forever':'/ month'}</small></div>${p.id==='core'?'':medals}<ul>${p.short.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${p.id==='core'?'line':p.id==='alpha'?'gold':''}" href="${planGo(p,false,store.get('me',{}).done)[1]}">${planGo(p,false,store.get('me',{}).done)[0]}</a></article>`;
