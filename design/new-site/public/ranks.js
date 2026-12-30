// Real ranked plays, read Dec 28 2026, 2:21 PM ET. Frozen. win = profit on $10.
const G={cle:'img/teams/basketball-14353.png',det:'img/teams/football-91.png'};
window.RANK={
cavs:{t:1,s:'Cavaliers to win',v:'at Celtics',o:'+340',b:'betrivers',win:'34.00',img:G.cle},
lions:{t:1,s:'Lions −8.5',v:'vs Giants',o:'+126',b:'fanduel',win:'12.60',img:G.det},
jones:{t:1,s:'Seth Jones under 0.5 points',v:'Predators at Panthers',o:'+115',b:'hard_rock',win:'11.50',img:'img/teams/hockey-14053.png'},
suns:{t:2,s:'Over 109.5, first half',v:'Warriors at Suns',o:'+128',b:'fanduel',win:'12.80',img:'img/teams/basketball-14357.png'},
wsu:{t:2,s:'Washington State +20.5',v:'at LSU',o:'−120',b:'thescore',win:'8.33',img:'img/teams/basketball-15315.png'},
q1:{t:2,s:'Over 55.5, first quarter',v:'Cavaliers at Celtics',o:'+126',b:'draftkings',win:'12.60',img:'img/teams/basketball-14349.png'},
rap:{t:3,s:'Raptors to win the 3rd quarter',v:'vs Pelicans',o:'−120',b:'fanatics',win:'8.33',img:'img/teams/basketball-14375.png'},
mitch:{t:3,s:'Donovan Mitchell under 23.5 points',v:'Cavaliers at Celtics',o:'−120',b:'betmgm',win:'8.33',img:'img/players/598615.png',p:1},
ovi:{t:3,s:'Alex Ovechkin under 2.5 shots',v:'Oilers at Capitals',o:'−170',b:'hard_rock',win:'5.88',img:'img/players/591539.png',p:1},
mob:{t:3,s:'Evan Mobley under 1.5 threes',v:'Cavaliers at Celtics',o:'−130',b:'thescore',win:'7.69',img:'img/players/598634.png',p:1}};
RANK.bally={...RANK.cavs,b:'bally_bet'};
const TN=['','Gold','Silver','Bronze'];
const face=(r,s)=>`<img class="face ${r.p?'pl':''}" style="width:${s}px;height:${s}px" src="${r.img}" alt="">`;
const RBARS=`<div class="bar" id="bars" style="--bh:84px"><div class="t1" style="--w:73.5%">Gold<span class="n">73.5%</span></div><div class="t2" style="--w:65.5%;animation-delay:.12s">Silver<span class="n">65.5%</span></div><div class="t3" style="--w:58.1%;animation-delay:.24s">Bronze<span class="n">58.1%</span></div></div>`;
const RFINE='The share of plays with a better price than the final fair price right before the game. This is not a win rate. Backtest: game lines Aug 12 to Dec 14, 2026, player props Aug 12 to Dec 1, 2026.';
