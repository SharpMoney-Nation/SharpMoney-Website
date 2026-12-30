// Checks calculator math against hand-worked numbers and the live site's own code. node check-tools.cjs
const fs=require('fs'),cp=require('child_process'),os=require('os');global.window={};
const T=new Function('window',fs.readFileSync(__dirname+'/public/tools-data.js','utf8')+';return {TOOLS:window.TOOLS,P,PP,even,DEVIG,imp,amer,fo,simulate}')(window);
let n=0,bad=0;const ok=(t,a,b)=>{n++;const c=String(a)===String(b);if(!c)bad++;console.log(c?'PASS':'FAIL',t,a,c?'':'want '+b)};
const run=(s,o={})=>{const t=T.TOOLS.find(x=>x.s===s),v={};for(const f of t.f)v[f.id]=T.P[f.t](o[f.id]??f.v);return t.c(v)},row=(r,l)=>r.r.find(x=>x[0]===l)?.[1];
let r=run('ev-calculator');ok('EV',r.h[1],'+8.70%');ok('EV profit',r.r[0][1],'+$8.70');
r=run('no-vig-calculator');ok('no-vig',r.h[1],'−138 / +138');ok('even game is even',run('no-vig-calculator',{a:'-110',b:'-110'}).h[1],'+100 / +100');
r=run('odds-converter');ok('convert',[r.h[1],...r.r.map(x=>x[1])].join(),'+150,2.50,3/2,40.00%,$150.00');for(const x of ['2.5','3/2','40%','150'])ok('reads '+x,run('odds-converter',{x}).h[1],'+150');
ok('Kelly quarter',run('kelly-calculator').h[1],'$14.49');ok('Kelly bad bet',run('kelly-calculator',{p:'+200'}).h[1],'Skip it');ok('unit',run('unit-size-calculator').h[1],'$10.00');
r=run('hedge-calculator');ok('hedge',[r.h[1],r.r[0][1],r.r[1][1]].join(),'$240.00,+$60.00,+$60.00');
r=run('arbitrage-calculator');ok('arb',[r.h[1],r.t[1][0][2],r.t[1][1][2]].join(),'+$3.73,$49.40,$50.60');ok('no arb',run('arbitrage-calculator',{a:'-110',b:'-110'}).h[0],'No arb here');
r=run('parlay-calculator');ok('parlay',[r.h[1],r.r[1][1]].join(),'$91.12,+811');
r=run('hold-calculator');ok('hold',[r.h[1],r.r[0][1]].join(),'4.55%,104.76%');
ok('hold extra',r.r[1][1],'4.76%');
r=run('hedge-calculator',{t:'bonus',h:'-400'});ok('bonus example',[r.h[1],r.r[0][1],r.r[1][1],r.r[3][1]].join(),'$240.00,+$60.00,+$60.00,60.0%');r=run('hedge-calculator',{t:'bonus'});ok('bonus hedge',[r.h[1],r.r[0][1],r.r[1][1],r.r[3][1]].join(),'$180.00,+$120.00,+$120.00,120.0%'.replace('120.0%','120.0%'));
for(const m of ['mult','add','power','shin'])ok('three-way '+m+' adds to 100%',T.DEVIG[m][1](T.imp(150),T.imp(180),T.imp(230)).reduce((a,b)=>a+b).toFixed(6),'1.000000');r=run('no-vig-calculator',{a:'+150',b:'+180',d:'+230'});ok('three-way fair',r.h[1],'+165 / +197 / +250');ok('three-way table',r.t[0].length,4);
r=run('prediction-market-odds-calculator');ok('54 cents',[r.h[1],row(r,'Better price')].join(),'−117,Sportsbook');ok('54 cents plus 1 cent fee',run('prediction-market-odds-calculator',{e:'1'}).h[1],'−122');ok('50 cents',run('prediction-market-odds-calculator',{c:'50¢'}).h[1],'+100');ok('cheap cents beat the book',row(run('prediction-market-odds-calculator',{c:'50'}),'Better price'),'Prediction market');
{const a=T.imp(-125),b=T.imp(105),p=a/(a+b);ok('sharp money guide',[T.fo(T.amer(p)),((1+100/110)*p*100-100).toFixed(1),((1+100/125)*p*100-100).toFixed(1)].join(),'−114,1.7,-4.2')}
{const p=1.03/(1+100/110),behind=n=>{let t=0,l=n*Math.log(1-p);for(let k=0;k<=n;k++){if(k*100/110-(n-k)<0)t+=Math.exp(l);l+=Math.log((n-k)/(k+1))+Math.log(p/(1-p))}return Math.round(t*100)};ok('3% edge, still behind after 100 and 1,000',[behind(100),behind(1000)].join(),'38,15')}
r=run('closing-line-value-calculator');ok('CLV, same as our guide',[r.h[1],r.r[0][1]].join(),'+2.9%,+114');ok('CLV +110, same as our guide',run('closing-line-value-calculator',{o:'+110'}).h[1],'−1.8%');
r=run('profit-boost-calculator');ok('boost',[r.h[1],r.r[0][1]].join(),'+260,+9.09%');
const want={'2-pick Power':57.7,'3-pick Power':55,'4-pick Power':56.2,'5-pick Power':54.9,'6-pick Power':54.7,'2-pick Flex':61.8,'3-pick Flex':57.7,'4-pick Flex':55,'5-pick Flex':54.3,'6-pick Flex':54.2};for(const k in want)ok(k+', same as our guide',(T.even(T.PP[k])*100).toFixed(1),want[k].toFixed(1));
// The live site's own devig code, run on the same prices.
const src=cp.execFileSync('git',['-C',__dirname,'show','origin/main:src/components/Tools/NoVigCalculator.tsx'],{encoding:'utf8'});const from=src.indexOf('function americanToImpliedProb'),fn=src.slice(from).split(/\n(?=export default|\/\/ =+\n\/\/ .*[Cc]omponent)/)[0];
fs.writeFileSync(os.tmpdir()+'/livevig.ts','type DevigMethod=string;type DevigResult=any;\n'+fn+'\nexport{calculateAllMethods};');
import(os.tmpdir()+'/livevig.ts').then(L=>{const map={multiplicative:'mult',additive:'add',power:'power',shin:'shin',worst_case:'worst',average:'avg'};for(const [a,b] of [[-150,130],[-110,-110],[-400,310],[120,-140]])for(const m of L.calculateAllMethods(a,b)){const x=T.DEVIG[map[m.method]][1](T.imp(a),T.imp(b));ok(`live ${m.method} ${a}/${b}`,x.map(y=>(y*100).toFixed(3)).join(),[m.fairProbA,m.fairProbB].map(y=>(y*100).toFixed(3)).join())}}).catch(e=>ok('live devig code runs',e.message.slice(0,200),'')).finally(()=>{const t=Date.now(),s=run('bankroll-simulator'),p=(1.03)/(1+100/110),mean=1000+1000*10*.03;console.log('sim',Date.now()-t,'ms',JSON.stringify([s.h,s.r]),'expected mean about',mean);console.log('CHECKS',n,'FAILS',bad)});
