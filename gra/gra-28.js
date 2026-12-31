// Szlacheckie nasienie – rozgrywka
{
'use strict';
const $=i=>document.getElementById(i),N=E.MN,KM=N/64,MG=E.MG,PI=Math.PI;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y=0)=>{let h=Math.imul(x+37,374761393)+Math.imul(y+91,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
/* ---------- dane gry ---------- */
const RES={wood:'Drewno',stone:'Kamień',iron:'Ruda',food:'Żywność',gold:'Grosze',arms:'Oręż'};
const SEAS=['Wiosna','Lato','Jesień','Zima'],SLEN=180;
const COL=[],TC=[];
const lin=h=>[1,3,5].map(k=>(parseInt(h.substr(k,2),16)/255)**2.2*.9);
const BT={
 keep:{n:'Dwór szlachecki',w:3,hp:1500,d:'Serce rodu. Tu trafiają wszystkie dobra. Gdy padnie, przegrywasz.'},
 spich:{n:'Spichlerz',w:2,hp:420,cost:{wood:20},soft:1,d:'Tu trafia cała żywność: zboże, mięso i owoce.'},
 house:{n:'Chata',c:'lud',w:1,hp:160,dom:6,cost:{wood:12},d:'Najtańszy dach nad głową. Miejsce dla 6 poddanych.'},
 dom2:{n:'Chałupa bielona',c:'lud',w:1,hp:190,dom:8,cost:{wood:17},d:'Pobielona wapnem, z malwami pod oknem. Miejsce dla 8 poddanych.'},
 dom3:{n:'Dom z bali',c:'lud',w:1,hp:240,dom:10,cost:{wood:24,stone:4},d:'Solidny dom pod gontem, z gankiem. Miejsce dla 10 poddanych.'},
 kam:{n:'Kamienica',c:'lud',w:1,hp:420,dom:14,cost:{wood:20,stone:24},d:'Dwa piętra pod dachówką. Miejsce dla 14 poddanych.'},
 dwk:{n:'Dworek',c:'lud',w:2,hp:380,dom:8,cost:{wood:40,stone:15,gold:40},d:'Dworek drobnej szlachty: 8 poddanych i +3 nastroju (najwyżej dwa).'},
 wood:{n:'Tartak',c:'gosp',w:1,hp:140,cost:{wood:6},j:1,d:'Drwal ścina drzewa w okolicy i nosi drewno do dworu. Zajmuje tylko jedno pole.'},
 farm:{n:'Zagroda',c:'gosp',w:2,hp:120,cost:{wood:14},j:1,soft:1,d:'Zboże. Jesienią zbiór podwójny, zimą pole śpi.'},
 lowc:{n:'Myśliwy',c:'gosp',w:1,hp:150,cost:{wood:12},j:1,d:'Tropi jelenie w lasach i przynosi dziczyznę. Stawiaj z dala od zgiełku.'},
 orch:{n:'Sad',c:'gosp',w:2,hp:100,cost:{wood:9},j:1,soft:1,d:'Jabłka. Wolniejszy niż zagroda, ale cieszy oko (+2 nastroju).'},
 mill:{n:'Wiatrak',c:'gosp',w:1,hp:220,cost:{wood:25,stone:10},j:1,d:'Każdy wiatrak daje +25% z zagród (najwyżej +50%).'},
 quarry:{n:'Kamieniołom',c:'gosp',w:2,hp:200,cost:{wood:16},j:1,near:3,d:'Postaw przy szarych skałach. Daje kamień.'},
 mine:{n:'Kopalnia',c:'gosp',w:2,hp:200,cost:{wood:20,stone:5},j:1,near:4,d:'Postaw przy rdzawych skałach. Daje rudę.'},
 smith:{n:'Kuźnia',c:'gosp',w:1,hp:220,cost:{wood:20,stone:15},j:1,d:'Kuje oręż z rudy i drewna.'},
 market:{n:'Targ',c:'gosp',w:2,hp:200,cost:{wood:20},j:1,d:'Kupuj i sprzedawaj dobra. Dotknij targu, by handlować.'},
 inn:{n:'Karczma',c:'lud',w:2,hp:240,cost:{wood:30,gold:20},j:1,d:'+9 nastroju. Zużywa trochę żywności.'},
 shrine:{n:'Kapliczka',c:'lud',w:1,hp:120,cost:{stone:12},d:'+4 nastroju (najwyżej trzy).'},
 linden:{n:'Stara lipa',c:'lud',w:1,hp:60,cost:{gold:12},soft:1,d:'+2 nastroju (najwyżej cztery).'},
 store:{n:'Skład',w:2,hp:400,cost:{wood:20},soft:1,d:'Tu leżą drewno, kamień, ruda i oręż. Żywność trafia do spichlerza.'},
 barr:{n:'Koszary',c:'obr',w:2,hp:420,cost:{wood:30,stone:10},d:'Dotknij, by werbować wojsko.'},
 moat:{n:'Fosa',c:'obr',w:1,cost:{gold:2},line:1,dig:1,d:'Wróg musi ją zasypać pod ostrzałem. Przeciągnij palcem, by ją wykopać.'},
 bridge:{n:'Most',c:'obr',w:1,hp:260,cost:{wood:10},gate:1,d:'Postaw go na fosie przed bramą. Swoi przejdą, wróg musi go porąbać.'},
 fill:{n:'Zasyp fosę',c:'obr',w:1,cost:{gold:1},line:1,dig:1,d:'Przeciągnij palcem po fosie, by ją zasypać.'},
 pal:{n:'Palisada',c:'obr',w:1,hp:150,cost:{wood:2},line:1,d:'Tania i szybka. Przeciągnij palcem, by narysować linię.'},
 wall:{n:'Mur',c:'obr',w:1,hp:480,cost:{stone:4},line:1,el:1.86,d:'Zaznacz wojsko i dotknij muru, a ludzie wejdą na górę.'},
 gate:{n:'Brama',c:'obr',w:1,hp:420,cost:{wood:8,stone:8},gate:1,el:1.86,d:'Swoi przejdą, wróg nie. Możesz ją wstawić w miejsce muru.'},
 tower:{n:'Okrągła baszta',c:'obr',w:2,hp:950,cost:{stone:32,wood:8},el:3.12,d:'Wyślij na nią łuczników lub muszkieterów: z góry strzelają dużo dalej.'},
 sqt:{n:'Kwadratowa',c:'obr',w:2,hp:750,cost:{stone:22,wood:14},el:3.42,d:'Wyższa i tańsza, z drewnianym gankiem. Wyślij na nią strzelców.'}
};
const UT={
 spear:{n:'Pikinier',cost:{gold:12,wood:3},hp:80,d:8,sp:1.7,r:1.15,cd:1,ds:'Tani. Podwójne obrażenia przeciw jeździe.'},
 bow:{n:'Muszkieter',cost:{gold:20,wood:6},hp:60,d:8,sp:1.8,r:6,cd:1.5,ds:'Razi z daleka, słaby w zwarciu.'},
 luk:{n:'Łucznik',cost:{gold:13,wood:7},hp:45,d:5.5,sp:1.95,r:6.6,cd:1.15,ds:'Tani i szybki strzelec. Szyje dalej i częściej niż muszkieter, lecz słabiej.'},
 sword:{n:'Szabelnik',cost:{gold:30,arms:1},hp:210,d:16,sp:1.5,r:1.15,cd:1,ds:'Pancerny trzon wojska: szabla i kolczuga.'},
 horse:{n:'Husarz',cost:{gold:55,arms:2},hp:240,d:19,sp:3.2,r:1.3,cd:1,ds:'Szybki. Świetny na strzelców.'},
 pan:{n:'Pan dworu',cost:{},hp:480,d:30,sp:2,r:1.25,cd:.9,ds:'Ty sam, z karabelą u boku. Ranny wraca do dworu i po minucie znów staje do walki.'},
 ram:{n:'Taran',cost:{gold:35,wood:35},hp:300,d:58,sp:.95,r:1.35,cd:2.2,ds:'Kruszy mury i bramy. Nie walczy z ludźmi.'},
 treb:{n:'Działo',cost:{gold:60,wood:45},hp:220,d:95,sp:.7,r:11.5,cd:5.5,ds:'Ciężkie kule kruszą mury z wielkiej odległości.'}
};
const STRZ={bow:1,luk:1},ZBR={luk:'kubrak i kapalin',bow:'kaftan',spear:'skórzana kamizela i kapalin',sword:'kolczuga, hełm i tarcza',horse:'zbroja płytowa i koń',pan:'żupan i karabela',ram:'drewniany dach',treb:'dębowe łoże'};
const HEIR={
 jagna:{n:'Łowczy',d:'Łucznicy i muszkieterzy biją o 25% mocniej.'},
 zbylut:{n:'Budowniczy',d:'Budowle tańsze o 20%.'},
 dobrawa:{n:'Kupiec',d:'Podatki wyższe o 25%, na targu lepsze ceny.'}};
// ludy: sz szlachta, st step, ze żelazna marchia, po północ, le leśne księstwo
const LORD=[null,
 {n:'Bazyli Kuna',t:'Myto Kunów',ku:'sz',lv:1,h:{a:'#53307f',b:'#e5d9b8',p:0,g:'most'},d:'Skąpy baron. Słabe mury, krótkie nerwy.',q:['Myto płaci każdy. Nawet umarli.','Moi zbrojni już liczą twoje kury!','Uciekam? Nie. Oddalam się z godnością.']},
 {n:'Ortruna z Mgieł',t:'Mgielny Dwór',ku:'le',lv:2,h:{a:'#1b3f5f',b:'#dfe8ee',p:0,g:'ksiezyc'},d:'Cierpliwa. Dużo łuczników i głęboka fosa.',q:['Mgła zna twoje imię, dziecko.','Słyszysz rogi? To po ciebie.','Jezioro... upomni się i o ciebie.']},
 {n:'Radogost Tur',t:'Turza Korona',ku:'sz',lv:3,h:{a:'#a85c14',b:'#1c130c',p:0,g:'tur'},d:'Samozwańczy król. Husaria i działa.',q:['Tron nie znosi próżni ani chudych szyj.','Ruszać tarany! Obiad jemy u nich!','Niemożliwe... przecież miałem więcej ludzi!']},
 {n:'Ataman Ostap Wichura',t:'Stepowa Wataha',ku:'st',lv:2,h:{a:'#0f5a5c',b:'#e8c24a',p:3,g:'podkowa'},d:'Jeźdźcy znad dzikich rzek. Uderzają szybko i często.',q:['Step szeroki, a ty mi akurat na drodze!','Hej, konie głodne, a u ciebie stodoły pełne!','Dobra była bitka. Szkoda, że nie moja.']},
 {n:'Margraf Ulryk von Kranz',t:'Żelazna Marchia',ku:'ze',lv:3,h:{a:'#d9d4c6',b:'#23262b',p:2,g:'wieza'},d:'Porządek, kolczuga i kamień. Najtwardsze mury w grze.',q:['Regulamin nie przewiduje twojego oporu.','Kolumna marszowa. Tarany na czoło.','To się... nie zgadza z planem.']},
 {n:'Jarl Sigvard Lodowy',t:'Trzy Fiordy',ku:'po',lv:2,h:{a:'#1f5f94',b:'#f0c94a',p:1,g:'topor'},d:'Piechota z północy. Mało ich, ale każdy za dwóch.',q:['Zima idzie. My tylko trochę przed nią.','Toporem pisze się najprostsze umowy!','Powiedz synom, że morze było dziś spokojne.']},
 {n:'Kniaź Gintar Żubr',t:'Leśne Księstwo',ku:'le',lv:2,h:{a:'#3d5a22',b:'#e5d9b8',p:0,g:'poroze'},d:'Las jest jego murem. Dotrzymuje słowa, więc to dobry sojusznik.',q:['Las cię widzi. Las się nie spieszy.','Puszcza idzie po swoje!','Korzenie zostają. Korzenie zawsze zostają.']}];
const FOE=LORD,lord=o=>LORD[(S.cfg.L||[])[o-1]||o]||{n:'Zbóje',ku:'st',h:{a:'#3c3c3c',b:'#999',p:0,g:'topor'},lv:1};
const GOD={zoladz:'Snop i szabla',miecz:'Szable',luk:'Łuk',wieza:'Wieża',ksiezyc:'Księżyc',podkowa:'Podkowa',poroze:'Jeleń',klucz:'Klucz',topor:'Topór',gwiazda:'Gwiazda',tur:'Tur',most:'Most',orzel:'Orzeł',kon:'Koń',wilk:'Wilk',lilia:'Lilia'},GK=Object.keys(GOD),POD=['Gładka','W słup','W pas','W skos','Szachownica','Czwórdzielna'],BAR=['#8f1626','#5c0f2e','#1f5f94','#142c4f','#27583a','#0f5a5c','#c98a14','#d9d4c6','#23262b','#6a4526'];
const MIS=[
 {n:'Pierwszy korzeń',fo:0,seed:11,who:'jagna',st:{wood:70,food:60,gold:40,stone:10},tx:'Dziad zostawił ci spalony dwór, garść ludzi i mieszek ziarna na siew. „Szlachectwo nie rośnie samo” – mawiał. Zapewnij ludziom dach, drewno i chleb.',ob:[['b','house',2],['b','wood',2],['b','farm',2],['r','wood',100],['p',16]]},
 {n:'Dym nad borem',fo:0,seed:23,who:'zbylut',st:{wood:110,food:80,gold:90,stone:40},raid:{t:150,iv:95,n:3,g:2},tx:'Zbóje z lasu wyniuchali pełne spichlerze. Postaw koszary, zwerbuj ludzi, ogrodź dwór i odeprzyj trzy najazdy.',ob:[['b','barr',1],['w',3]]},
 {n:'Grosz do grosza',fo:0,seed:37,who:'dobrawa',st:{wood:90,food:70,gold:30,stone:25},raid:{t:260,iv:170,n:4,g:1},lim:6,tx:'Książę da ci prawo do herbu, ale za opłatą. Uzbieraj 500 groszy w półtora roku. Podatki, targ, dobry nastrój – wybór należy do ciebie.',ob:[['r','gold',500],['b','market',1]]},
 {n:'Myto Bazylego',fo:1,seed:52,who:1,st:{wood:140,food:100,gold:130,stone:70,iron:10},tx:'Bazyli Kuna przegrodził rzekę i każe sobie płacić za wodę. Dość tego. Zbierz drużynę z taranem i zburz jego dwór.',ob:[['k',1]]},
 {n:'Zima oblężenia',fo:0,seed:68,who:'zbylut',st:{wood:220,food:150,gold:180,stone:220,iron:20,arms:6},raid:{t:170,iv:85,n:6,g:3,ram:1},tx:'Zwiadowcy liczyli ogniska do świtu i stracili rachubę. Masz chwilę na wzniesienie murów. Przetrwaj sześć szturmów.',ob:[['w',6]]},
 {n:'Rogi we mgle',fo:2,seed:81,who:2,st:{wood:170,food:120,gold:170,stone:110,iron:20},tx:'Ortruna z Mgieł sprzymierzyła się z Bazylim, któremu zostało jeszcze trochę dumy i sporo pikinierów. Złam oboje.',ob:[['k',1],['k',2]]},
 {n:'Korona z żołędzi',fo:3,seed:97,who:3,st:{wood:240,food:170,gold:260,stone:200,iron:40,arms:6},tx:'Radogost Tur ogłosił się królem doliny. Trzy warownie, trzy chorągwie, jeden dąb. Niech zobaczą, co wyrosło z twojego nasienia.',ob:[['k',1],['k',2],['k',3]]}
,
 {n:'Zagon ze stepu',fo:2,L:[4,1],map:'step',seed:131,who:4,st:{wood:240,food:200,gold:260,stone:200,iron:40,arms:8},tx:'Ataman Ostap Wichura nie uznaje granic, płotów ani sąsiadów. Dwór stoi w samym środku stepu, a kurz widać już z obu stron.',ob:[['k',1],['k',2]]},
 {n:'Lód i żelazo',fo:3,L:[5,6,7],map:'brody',seed:149,who:5,st:{wood:280,food:220,gold:320,stone:260,iron:60,arms:12},al:[3],tx:'Margraf Ulryk i Jarl Sigvard podzielili dolinę, zanim ją zdobyli. Kniaź Gintar Żubr przysyła gałąź dębu: stanie u twego boku, jeśli ty staniesz u jego.',ob:[['k',1],['k',2]]}
];
const PERK=[
 {k:'store',n:'Głęboki korzeń',d:'Każda misja zaczyna się z +60 drewna i +40 żywności.',c:1},
 {k:'hand',n:'Pracowite ręce',d:'Robotnicy przynoszą o 20% więcej.',c:2},
 {k:'mood',n:'Dobre słowo',d:'+6 do nastroju poddanych.',c:2},
 {k:'wall',n:'Kamienna kora',d:'Mury, bramy i baszty +40% wytrzymałości.',c:2},
 {k:'blade',n:'Hartowana stal',d:'Wojsko zadaje +15% obrażeń.',c:3},
 {k:'guard',n:'Straż rodowa',d:'Zaczynasz z czterema szabelnikami.',c:3},
 {k:'tax',n:'Rodowa pieczęć',d:'+20% z podatków.',c:2},
 {k:'heal',n:'Zielarka',d:'Wojsko blisko dworu powoli zdrowieje.',c:1}];

/* ---------- zapis ---------- */
let P={done:0,seeds:0,best:{},perks:[],heir:'jagna',music:1,sfx:1,voice:0,name:'',por:'g1',herb:{a:'#8f1626',b:'#e3a93c',p:0,g:'zoladz'}},S=null;
const KEY='szlacheckie-nasienie';
const load=k=>{try{return JSON.parse(localStorage.getItem(KEY+k))}catch(e){return null}};
const store=(k,v)=>{try{v===null?localStorage.removeItem(KEY+k):localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}};
Object.assign(P,load('-p')||{});
const saveP=()=>store('-p',P),saveS=()=>{if(S&&running&&!S.over)store('-s5',S)},perk=k=>P.perks.includes(k);

/* ---------- dźwięk: naturalne odgłosy liczone z drgań drewna, kamienia, stali i wody ---------- */
let ac,mus,sfxG,rev,ambL=null,ambW=null;const plk={},BUF={};
const los=(a,b)=>a+Math.random()*(b-a);
function audio(){
 if(ac){if(ac.state==='suspended')ac.resume();return}
 try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=4;c.connect(ac.destination);
 mus=ac.createGain();mus.gain.value=P.music?.30:0;mus.connect(c);sfxG=ac.createGain();sfxG.gain.value=P.sfx?.75:0;sfxG.connect(c);
 // pogłos otwartej doliny
 const L=ac.sampleRate*1.5|0,ir=ac.createBuffer(2,L,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<L;i++){const t=i/L;y+=(Math.random()*2-1-y)*(.55-.42*t);d[i]=i<700?0:y*Math.exp(-5.2*t)}}
 rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.55;rev.connect(rg).connect(c);const ms=ac.createGain();ms.gain.value=.55;mus.connect(ms).connect(rev);
 setInterval(musicTick,220)}
// klocki syntezy: szum z filtrem, drgania własne bryły
const nowy=s=>new Float32Array(ac.sampleRate*s|0);
function szum(d,t0,l,v,lp,hp=0,at=.001,p=1){const sr=ac.sampleRate,a=t0*sr|0,n=Math.min(d.length-a,l*6*sr|0),k=1-Math.exp(-6.283*lp/sr),h=1-Math.exp(-6.283*hp/sr);let y=0,z=0,q=0;for(let i=0;i<n;i++){const t=i/sr;y+=(Math.random()*2-1-y)*k;z+=(y-z)*k;q+=(z-q)*h;d[a+i]+=(z-(hp?q:0))*v*Math.min(1,t/at)*Math.exp(-((t/l)**p))}}
function drga(d,t0,M,v){const sr=ac.sampleRate,a=t0*sr|0;for(const[f,l,g=1]of M){const w=6.28318*f/sr,n=Math.min(d.length-a,l*7*sr|0),ph=los(0,.6);for(let i=0;i<n;i++)d[a+i]+=Math.sin(w*i+ph)*Math.exp(-i/sr/l)*g*v*Math.min(1,i/24)}}
const roz=(M,k)=>{const j=los(1-k,1+k);return M.map(([f,l,g])=>[f*j*los(.985,1.015),l*los(.85,1.15),g])};
const DREW=[[168,.050,1],[312,.044,.8],[575,.030,.55],[980,.018,.35],[1620,.010,.22]],KAM=[[760,.018,.5],[2080,.026,.7],[3340,.020,.5],[4710,.014,.35]],STAL=[[1180,.20,.35],[2290,.26,.5],[3420,.19,.45],[4830,.13,.35],[6240,.08,.25],[7900,.05,.15]],MON=[[4950,.10,.5],[6830,.13,.5],[8420,.08,.35],[10300,.05,.2]];
// róg bojowy: ton naturalny (kolejne alikwoty), atak języka, blask rosnący z siłą dmuchnięcia, drugi trębacz i echo pola
function rog_(N,dl){const d=nowy(dl+1.2),sr=ac.sampleRate,F0=98,gl=(det,op,w,z)=>{for(const[t0,l,h,v]of N){const a=(t0+op)*sr|0,n=(l+.16)*sr|0,f=F0*h*det;let p=0,dr=0,sz=0,y1=0,y2=0;for(let i=0;i<n&&a+i<d.length;i++){const T=i/sr,A=Math.min(1,T/.045)**1.4,R=Math.min(1,Math.max(0,(l+.16-T)/.16)),nar=.80+.20*Math.min(1,T/.35),e=A*R*nar*v;dr+=(Math.random()-.5)*.0009-dr*.002;p+=6.28318*f*(1+dr-.055*Math.exp(-T*38)-.02*(1-R)+.0035*Math.sin(T*33+z)*Math.min(1,Math.max(0,T-.3)*3))/sr;
 const br=.35+1.9*e;let s=Math.sin(p),q=s+br*.62*Math.sin(2*p+.3)+br*br*.36*Math.sin(3*p+.5)+br*br*.26*Math.sin(4*p+.9)+br*br*br*.10*Math.sin(5*p)+br*br*br*.07*Math.sin(6*p+1.2)+br*br*br*.035*Math.sin(8*p);q=Math.tanh(q*.75);sz+=((Math.random()*2-1)-sz)*.22;q+=sz*(.05+.30*Math.exp(-T*45));y1+=(q-y1)*.36;y2+=(y1-y2)*.55;d[a+i]+=y2*e*w}}};gl(1,0,.62,0);gl(1.0035,.018,.40,1.7);gl(.5,.01,.16,3);
 for(const[t,g]of[[.19,.20],[.37,.13],[.61,.09],[.93,.05]]){const k=t*sr|0;let y=0;for(let i=d.length-1;i>=k;i--)d[i]+=0;const c=d.slice();for(let i=k;i<d.length;i++){y+=(c[i-k]-y)*.25;d[i]+=y*g}}return d}
const SYN={
 chop(){const d=nowy(.55);szum(d,0,.010,1.6,5200,500);drga(d,.001,roz(DREW,.10),.42);szum(d,.03,.05,.22,2600,900);return d},
 stone(){const d=nowy(.4);szum(d,0,.006,1.3,8000,1500);drga(d,0,roz(KAM,.12),.30);for(let i=0;i<4;i++)szum(d,los(.05,.22),.006,los(.1,.3),6000,1800);return d},
 build(){const d=nowy(1.3);for(let i=0;i<4;i++){const t=i*.26+los(0,.04);szum(d,t,.008,1.0,4200,400);drga(d,t,roz(DREW.map(([f,l,g])=>[f*1.5,l*.8,g]),.05),.34);drga(d,t,roz([[2650,.03,.3],[4100,.02,.2]],.05),.14)}return d},
 hit(){const d=nowy(.9);szum(d,0,.005,1.0,9000,2500);drga(d,0,roz(STAL,.13),.17);szum(d,.012,.035,.25,7500,3200);if(Math.random()<.5)drga(d,.07,roz(STAL,.13),.07);return d},
 bow(){const d=nowy(1.9);szum(d,0,.020,2.6,6500);szum(d,0,.11,3.4,900,0,.002);szum(d,.004,.26,2.6,240,0,.004);for(const[t,v]of[[.19,.30],[.34,.20],[.56,.13],[.85,.07]])szum(d,t+los(0,.03),.13,v*3,620,0,.02);return d},
 luk(){const d=nowy(.5);szum(d,0,.018,1.6,2600);szum(d,.004,.10,1.5,420,0,.002);szum(d,.03,.26,.55,3400,0,.05);return d},
 shot(){const d=nowy(3.6);szum(d,0,.03,2.6,4200);szum(d,0,.26,6,420,0,.003);szum(d,.004,.60,9,120,0,.006);for(const[t,v]of[[.30,.5],[.62,.34],[1.05,.22],[1.6,.13]])szum(d,t,.32,v*5,300,0,.05);return d},
 thud(){const d=nowy(.9);szum(d,0,.03,2.2,900);drga(d,0,roz([[62,.16,1],[118,.12,.8],[205,.08,.5],[410,.04,.3]],.08),.42);for(let i=0;i<5;i++)szum(d,los(.06,.4),.012,los(.1,.4),2600,600);return d},
 fall(){const d=nowy(2.2);szum(d,0,.55,4.5,190,0,.03);for(let i=0;i<34;i++){const t=Math.random()**1.6*1.5,v=.5*Math.exp(-t*1.1);if(i%3)szum(d,t,los(.01,.03),v*2,los(700,3200),200);else drga(d,t,roz(DREW,.35),v*.5)}return d},
 die(){const d=nowy(.6);szum(d,0,.05,1.6,480);drga(d,.005,roz([[88,.06,1],[150,.04,.5]],.1),.30);szum(d,.05,.07,.35,2200,500,.02);drga(d,.09,roz(STAL.slice(0,4),.2),.03);return d},
 tap(){const d=nowy(.12);szum(d,0,.004,.5,3800,500);drga(d,0,[[620,.012,.6],[1130,.008,.4]],.16);return d},
 coin(){const d=nowy(.9);for(let i=0;i<5;i++)drga(d,i*.055+los(0,.02),roz(MON,.10),.075);return d},
 bad(){const d=nowy(.5);for(const t of[0,.13]){szum(d,t,.007,.5,2200,200);drga(d,t,roz(DREW,.02),.26)}return d},
 hoof(){const d=nowy(.7);for(const t of[0,.12,.30,.42]){szum(d,t,.012,.7,1500,150);drga(d,t,roz([[132,.022,1],[430,.016,.5],[820,.010,.3]],.12),.20)}return d},
 bird(){const d=nowy(2.2),sr=ac.sampleRate,g=Math.random()*4|0,nt=(t,l,f0,f1,v,wob=0)=>{const a=t*sr|0,n=l*sr|0;let p=0;for(let i=0;i<n&&a+i<d.length;i++){const u=i/n;p+=6.28318*(f0+(f1-f0)*u+Math.sin(i/sr*180)*wob)/sr;d[a+i]+=(Math.sin(p)+.12*Math.sin(p*2))*v*Math.sin(Math.PI*u)**.7}},k=los(.92,1.08);
  if(g===0){let t=0;for(let i=0;i<5;i++){const l=los(.10,.24),f=los(1700,2700)*k;nt(t,l,f,f*los(.82,1.2),.20,los(0,40));t+=l+los(.03,.10)}nt(t,.16,5200,4300,.05,420)}
  else if(g===1){for(let i=0;i<4;i++){nt(i*.30,.11,4700*k,4650*k,.13);nt(i*.30+.14,.12,3600*k,3550*k,.15)}}
  else if(g===2){let t=0;for(let i=0;i<11;i++){nt(t,.055,(4600-i*170)*k,(3500-i*120)*k,.06+.010*i);t+=.082-.002*i}nt(t+.02,.22,2700*k,3300*k,.16,60)}
  else for(let i=0;i<2;i++){nt(i*.95,.22,668*k,655*k,.26);nt(i*.95+.34,.30,532*k,522*k,.24)}return d},
 horn(){return rog_([[0,.34,2,.8],[.40,1.25,3,1]],2.6)},rog(){return rog_([[0,.15,3,.85],[.21,.15,3,.85],[.42,.52,4,.95],[1.02,.15,3,.85],[1.23,.15,4,.9],[1.44,1.45,5,1]],3.9)},
 win(){const d=nowy(3.2);[0,2,4,7,9].forEach((n,i)=>drga(d,i*.17,harf(nf(n+3)),.14));[0,4,7].forEach(n=>drga(d,1.0,harf(nf(n)),.13));return d},
 lose(){const d=nowy(3.4);[7,5,3,0].forEach((n,i)=>drga(d,i*.42,harf(nf(n-3)),.18));return d}};
const harf=f=>[[f,.62,1],[f*2.002,.42,.6],[f*3.006,.28,.4],[f*4.013,.18,.25],[f*5.02,.11,.15]];
const GL={chop:.5,stone:.30,build:.42,hit:.34,bow:.42,luk:.40,shot:.85,thud:.75,fall:.60,die:.45,tap:.35,coin:.6,bad:.5,hoof:.35,bird:.20,horn:.50,rog:.72,win:.8,lose:.8},ECHO={bow:.45,luk:.12,shot:.6,horn:.7,rog:.8,bird:.55,fall:.35,chop:.28,thud:.3,win:.5,lose:.5};
const bufor=d=>{const b=ac.createBuffer(1,d.length,ac.sampleRate);b.getChannelData(0).set(d);return b};
function graj(k,v=1,pn=0){const L=BUF[k]||(BUF[k]=[]),mx=k==='bird'?7:k==='horn'||k==='rog'||k==='win'||k==='lose'?1:4;let b;if(L.length<mx){const d=SYN[k]();let m=.001;for(const q of d)if(Math.abs(q)>m)m=Math.abs(q);for(let i=0;i<d.length;i++)d[i]/=m;L.push(b=bufor(d))}else b=L[Math.random()*L.length|0];const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=mx>1?los(.94,1.07):1;g.gain.value=v*(GL[k]||.5);s.connect(g);let o=g;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=clamp(pn,-.8,.8);g.connect(o)}o.connect(sfxG);const e=ECHO[k];if(e&&P.sfx){const q=ac.createGain();q.gain.value=e;o.connect(q).connect(rev)}s.start()}
// tło: liście na wietrze i szum strumienia, tym głośniejszy, im bliżej wody
function tlo(){const sr=ac.sampleRate;{const n=sr*9,d=new Float32Array(n);let a=0,b=0,c=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;a+=(w-a)*.16;b+=(a-b)*.10;c+=(b-c)*.012;const T=i/n*6.28318;d[i]=(b-c)*(1.1+.55*Math.sin(T*2)+.35*Math.sin(T*5+1))+(a-b)*.10*(1+Math.sin(T*3+2))}szew(d);ambL=petla(d)}
 {const n=sr*7,d=new Float32Array(n);let a=0,b=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;a+=(w-a)*.22;b+=(a-b)*.05;d[i]=(a-b)*.10}for(let k=0;k<1500;k++){const at=Math.random()*n|0,f=los(330,1500)*los(.7,1.3),l=los(.010,.045),v=los(.02,.085)*(700/f+.25),m=l*5*sr|0;let p=0;for(let i=0;i<m;i++){const t=i/sr;p+=6.28318*f*(1+t*los(5,5.2))/sr;d[(at+i)%n]+=Math.sin(p)*Math.exp(-t/l)*v*Math.min(1,i/40)}}szew(d);ambW=petla(d)}}
const szew=d=>{const n=d.length,m=n*.06|0;for(let i=0;i<m;i++){const u=i/m;d[i]=d[i]*u+d[n-m+i]*(1-u)}};
const petla=d=>{const m=d.length*.94|0,s=ac.createBufferSource(),g=ac.createGain();s.buffer=bufor(d.subarray(0,m));s.loop=true;g.gain.value=0;s.connect(g).connect(sfxG);s.start(0,Math.random()*3);return g};
function otoczenie(){if(!ac)return;if(!ambL)tlo();const z=clamp(1-(cam.d-8)/40,.3,1);let m=99;for(let j=-12;j<=12;j+=2)for(let i=-12;i<=12;i+=2){const X=cam.x+i|0,Y=cam.y+j|0;if(inb(X,Y)&&(ter[id(X,Y)]===1||ter[id(X,Y)]===2))m=Math.min(m,Math.hypot(i,j))}const t=ac.currentTime;ambL.gain.setTargetAtTime(running?.16*z*(seas()===3?.8:1):0,t,1.2);ambW.gain.setTargetAtTime(running&&seas()!==3?.55*z*clamp(1-m/13,0,1):0,t,.9);
 if(running&&!paused&&seas()!==3&&war<=0&&Math.random()<.16)graj('bird',los(.35,1),los(-.8,.8));if(running&&!paused&&S.u.some(u=>u.k==='horse'&&u.mv&&Math.hypot(u.x-cam.x,u.y-cam.y)<cam.d*.6))graj('hoof',.6,0)}
/* ---------- muzyka: tańce i duma w dawnych skalach, na lutnię, violę i flet prosty ---------- */
function pluck(f){ // struna jelitowa: szarpnięcie krążące w pętli z tłumieniem
 const k=f.toFixed(1);if(plk[k])return plk[k];
 const sr=ac.sampleRate,L=sr*2.8|0,b=ac.createBuffer(1,L,sr),d=b.getChannelData(0),n=sr/f,m=Math.floor(n-.5),fr=n-.5-m,r=new Float32Array(m+2);let y=0;for(let i=0;i<r.length;i++){y+=(Math.random()*2-1-y)*.42;r[i]=y}const c=Math.max(1,m*.17|0),q=r.slice();for(let i=0;i<r.length;i++)r[i]=q[i]-q[(i+c)%r.length];
 const D=new Float32Array(L+m+3);D.set(r);const g=Math.pow(.001,1/(f*(f<200?3.4:2.3)));for(let i=r.length;i<L;i++){const a=i-m-1,x=D[a]*(1-fr)+(a>0?D[a-1]:0)*fr,z=D[a+1]*(1-fr)+D[a]*fr;D[i]=g*(.5*x+.5*z)}
 let mx=.001;for(let i=0;i<L;i++)mx=Math.max(mx,Math.abs(D[i]));for(let i=0;i<L;i++)d[i]=D[i]/mx*.5*Math.min(1,i/30)*Math.min(1,(L-i)/(sr*.2));return plk[k]=b}
// skale kościelne; nuty jako [stopień, długość w ósemkach], K to basy taktów
const SKALE={dor:[0,2,3,5,7,9,10],mik:[0,2,4,5,7,9,10],eol:[0,2,3,5,7,8,10]};
const UTW=[
 {n:'chodzony',f:293.66,s:'dor',m:6,b:.36,fl:0,be:1,A:[[[4,2],[4,1],[5,1],[4,2],[7,2],[6,1],[5,1],[4,2],[3,2],[3,1],[4,1],[2,2],[1,2],[2,1],[1,1],[0,2],[4,2],[4,1],[5,1],[4,2],[7,2],[8,1],[7,1],[6,2],[5,1],[4,1],[3,2],[1,2],[0,6]],[0,0,3,4,0,6,4,0]],B:[[[9,2],[9,1],[8,1],[7,2],[8,2],[7,1],[6,1],[4,2],[6,2],[6,1],[5,1],[4,2],[4,1],[3,1],[2,2],[4,2],[7,2],[6,1],[5,1],[4,2],[3,2],[4,1],[3,1],[2,2],[1,1],[2,1],[3,2],[1,2],[0,6]],[2,6,6,2,0,3,4,0]]},
 {n:'pieśń',f:293.66,s:'dor',m:8,b:.40,fl:1,be:0,A:[[[0,4],[2,2],[3,2],[4,6],[3,2],[2,2],[1,2],[0,2],[-1,2],[1,8],[2,4],[3,2],[4,2],[6,3],[5,1],[4,4],[3,2],[2,2],[1,4],[0,8]],[0,0,2,4,2,4,4,0]],B:[[[7,4],[6,2],[5,2],[4,8],[5,2],[6,2],[7,2],[5,2],[4,8],[6,4],[5,2],[4,2],[3,4],[2,4],[1,3],[2,1],[1,4],[0,8]],[3,4,3,4,6,3,4,0]]},
 {n:'goniony',f:392,s:'mik',m:6,b:.225,fl:0,be:1,A:[[[4,1],[4,1],[5,1],[4,1],[3,1],[2,1],[3,2],[1,2],[1,2],[3,1],[3,1],[4,1],[3,1],[2,1],[1,1],[2,2],[0,2],[0,2],[4,1],[5,1],[6,1],[5,1],[4,2],[7,2],[4,2],[2,2],[3,1],[2,1],[1,2],[1,2],[0,6]],[0,6,6,0,0,0,6,0]],B:[[[7,2],[7,1],[6,1],[5,1],[4,1],[5,2],[3,2],[3,2],[6,2],[6,1],[5,1],[4,1],[3,1],[4,2],[2,2],[2,2],[0,1],[1,1],[2,1],[3,1],[4,2],[5,1],[4,1],[3,1],[2,1],[1,2],[2,1],[1,1],[0,1],[-1,1],[1,2],[0,6]],[0,3,6,0,0,3,6,0]]},
 {n:'duma',f:261.63,s:'eol',m:8,b:.43,fl:1,be:0,A:[[[null,2],[4,3],[5,1],[4,2],[3,2],[2,2],[3,4],[null,2],[2,3],[3,1],[2,2],[1,2],[0,2],[1,4],[null,2],[4,2],[6,2],[7,2],[6,1],[5,1],[4,2],[3,4],[2,2],[3,1],[2,1],[1,2],[-1,2],[0,8]],[0,3,2,4,2,3,4,0]],B:[[[7,3],[8,1],[7,2],[6,2],[5,2],[4,2],[5,4],[6,3],[7,1],[6,2],[5,2],[4,8],[3,2],[4,2],[5,2],[3,2],[4,2],[2,2],[3,4],[2,1],[1,1],[0,2],[1,2],[-1,2],[0,8]],[5,3,2,0,3,0,4,0]]}];
let mt=0,war=0,cz=Math.random()*4|0,gra_=null;
const nut=(u,d)=>u.f*2**((SKALE[u.s][((d%7)+7)%7]+12*Math.floor(d/7))/12);
function strun(f,v,t,p=0){const s=ac.createBufferSource(),g=ac.createGain(),n=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=pluck(f);g.gain.value=v*los(.86,1.06);s.connect(g);if(n){n.pan.value=p;g.connect(n).connect(mus)}else g.connect(mus);s.start(t)}
function takt(u,cz_,i,t,po){ // jeden takt akompaniamentu
 const K=cz_[1][i],R=K>4?K-7:K,l=u.m*u.b,a=nut(u,R)/2;strun(a,.62,t,-.25);viola(a,l*.94,t,.030);
 const W=u.m===6?[[2,2],[4,4]]:[[2,2],[4,4],[6,2]];for(const[q,d]of W){strun(nut(u,R+d)/1,.20,t+q*u.b,.3);if(u.be)strun(nut(u,R+(d===4?2:4)),.14,t+q*u.b+.012,.35)}
 if(u.be){drum(t,.13);if(u.b<.3)drum(t+u.b*4,.07);else{drum(t+u.b*3,.05);drum(t+u.b*4,.07)}}}
function musicTick(){
 if(!P.music||document.hidden)return;if(mt<ac.currentTime){mt=ac.currentTime+.15;}
 while(mt<ac.currentTime+.7){
  if(!gra_||gra_.p>=4){const c=gra_;gra_={u:UTW[cz++%4],p:0,i:0,n:0,r:0,o:0};if(c){mt+=5+Math.random()*4;continue}}
  const G=gra_,u=G.u,Q=G.p<2?u.A:u.B,b=u.b;
  if(G.o%u.m===0)takt(u,Q,G.o/u.m|0,mt,G.p);
  if(G.r<=0){const x=Q[0][G.n++];if(x){G.r=x[1];if(x[0]!=null){const f=nut(u,x[0]),t=mt+los(0,.012);strun(f,u.fl&&G.p%2?.24:.52,t,.05);if(G.p%2&&x[1]>=4&&!u.fl)strun(nut(u,x[0]+1),.18,t+x[1]*b-.13,.05);if(u.fl&&G.p%2||!u.fl&&G.p===3)flet(f*(u.fl?2:1),x[1]*b,t+.02)}}}
  G.r--;G.o++;mt+=b;if(G.o>=Q[1].length*u.m){G.o=0;G.n=0;G.r=0;G.p++;if(G.p===4)mt+=1.2}}
}
function viola(f,l,t,v){const o=ac.createOscillator(),q=ac.createBiquadFilter(),g=ac.createGain(),w=ac.createOscillator(),wg=ac.createGain();o.type='sawtooth';o.frequency.value=f;q.type='lowpass';q.frequency.value=Math.min(1500,f*5);q.Q.value=.6;w.frequency.value=5.1;wg.gain.value=f*.0035;w.connect(wg);wg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.22,l*.3));g.gain.setValueAtTime(v,t+l*.75);g.gain.linearRampToValueAtTime(0,t+l+.12);o.connect(q).connect(g).connect(mus);for(const x of[o,w]){x.start(t);x.stop(t+l+.2)}}
function flet(f,l,t){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),g2=ac.createGain(),v=ac.createOscillator(),vg=ac.createGain();o.type=o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.12;v.frequency.value=4.6;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.004,t+Math.min(l,.9));v.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075,t+.12);g.gain.setValueAtTime(.075,t+Math.max(.13,l-.10));g.gain.linearRampToValueAtTime(0,t+l+.16);o.connect(g);o2.connect(g2).connect(g);g.connect(mus);for(const x of[o,o2,v]){x.start(t);x.stop(t+l+.2)}}
function drum(t,v){const b=BUF.beben||(BUF.beben=(()=>{const d=nowy(.8);szum(d,0,.02,1.4,700);drga(d,0,[[74,.17,1],[121,.10,.6],[168,.07,.4],[232,.05,.25]],.55);return bufor(d)})()),s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v*.8;s.connect(g).connect(mus);s.start(t+los(0,.01))}
const last={};
function fx(k,x,y){if(!ac||!P.sfx)return;const n=performance.now();if(n-(last[k]||0)<(k==='tap'?40:90))return;if(k==='rog'&&n-(fx.rg||-9e9)<3600)return;if(k==='rog')fx.rg=n;last[k]=n;let v=1,pn=0;
 if(x!==undefined){if(!running)return;const dx=x-cam.x,dy=y-cam.y,D=Math.hypot(dx,dy),R=cam.d*.9+6;if(D>R&&k!=='shot')return;v=clamp(1.15-D/R,.12,1)*clamp(1.25-cam.d/60,.5,1);pn=(dx*Math.cos(cam.yaw)-dy*Math.sin(cam.yaw))/R}try{graj(k,v,pn)}catch(e){}}
function say(t){if(!P.voice||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='pl-PL';u.pitch=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* ---------- ikony ---------- */
const IC={wood:'<g stroke="#2b160a" stroke-width=".7"><path d="M2.5 9.5 14 4.5l6.500 2.500L9 12.800z" fill="#8a5a32"/><path d="M3 15.500 15 10l6.500 2.600L10 18.800z" fill="#9b683b"/><ellipse cx="6" cy="11.500" rx="3.300" ry="2.900" fill="#dcae72"/><ellipse cx="6.600" cy="17.600" rx="3.500" ry="3.100" fill="#e4b97e"/><path d="M5 11.400a1.200 1 0 1 0 2 0M5.400 17.600a1.300 1.100 0 1 0 2.300 0" fill="none" stroke="#8a5a32"/></g>',
stone:'<g stroke="#25262a" stroke-width=".7"><path d="m2 18 2.500-6 5-2 3 3 .5 5.500z" fill="#8f9194"/><path d="m9.500 10 4-5.500 5 1.500 2 5.500-7 3z" fill="#b3b5b6"/><path d="m12.500 18.500-.2-5 6.700-3 3 5-1.500 3.500z" fill="#9da0a2"/><path d="m4.500 12 5-2 .8 3.500-4.300 1.500z" fill="#c6c7c6"/></g>',
iron:'<g stroke="#2a120c" stroke-width=".7"><path d="m2 18 2.500-6 5-2 3 3 .5 5.500z" fill="#8a4a32"/><path d="m9.500 10 4-5.500 5 1.500 2 5.500-7 3z" fill="#b4694a"/><path d="m12.500 18.500-.2-5 6.700-3 3 5-1.500 3.500z" fill="#9c583c"/><path d="m4.500 12 5-2 .8 3.500-4.300 1.500z" fill="#cd8a66"/></g>',
food:'<g stroke="#4a2509" stroke-width=".8"><path d="M2.500 14.500C2 9.500 8 5 14.500 5.200c5 .2 7.500 3.300 7 6.300-.6 4.200-6.300 7.300-12 7.300-4.500 0-6.800-1.800-7-4.300z" fill="#c98235"/><path d="M4 13c1-3.500 5.500-6.300 10-6.400" fill="none" stroke="#efbd72" stroke-width="1.500"/><path d="m8.500 9.300 2.500 4M12.500 7.700l2.500 4M16.500 7.200l2.300 3.600" stroke="#f0cf95" stroke-width="1.500"/></g>',
gold:'<g stroke="#5a3c08" stroke-width=".7"><ellipse cx="8" cy="18" rx="6" ry="2.600" fill="#c8941f"/><ellipse cx="8" cy="15.600" rx="6" ry="2.600" fill="#e2b03a"/><ellipse cx="8" cy="13.200" rx="6" ry="2.600" fill="#f3cd5e"/><ellipse cx="16" cy="17.500" rx="5.500" ry="2.500" fill="#d8a32c"/><ellipse cx="16" cy="15.200" rx="5.500" ry="2.500" fill="#f0c650"/><ellipse cx="13" cy="8.700" rx="5.500" ry="2.500" fill="#d8a32c"/><ellipse cx="13" cy="6.600" rx="5.500" ry="2.500" fill="#f7d873"/></g>',
arms:'<g stroke-linecap="round"><path d="M4.500 3.500 17 16.500M19.500 3.500 7 16.500" stroke="#20242a" stroke-width="3.300"/><path d="M4.500 3.500 17 16.500M19.500 3.500 7 16.500" stroke="#c9d3dc" stroke-width="1.700"/><path d="m14 19.500 5.500-5.500M10 19.500 4.500 14" stroke="#b98a3e" stroke-width="2"/><path d="m17.500 17.500 3 3M6.500 17.500l-3 3" stroke="#6b4322" stroke-width="2.200"/></g>',
pop:'<g fill="#e2cfa6" stroke="#3a2613" stroke-width=".7"><circle cx="6" cy="8.300" r="2.700"/><path d="M1.500 19v-3.500C1.500 12.500 3.500 11.500 6 11.500s4.500 1 4.500 4V19z"/><circle cx="18" cy="8.300" r="2.700"/><path d="M13.500 19v-3.500c0-3 2-4 4.500-4s4.500 1 4.500 4V19z"/><circle cx="12" cy="6.800" r="3.200" fill="#f3e4c1"/><path d="M6.700 20.500v-4.300c0-3.700 2.300-5 5.300-5s5.300 1.300 5.300 5v4.300z" fill="#f3e4c1"/></g>',
mood:'<path d="M12 21C6 16.500 2.500 13 2.500 8.700 2.500 5.600 4.800 3.500 7.500 3.500c2 0 3.600 1.100 4.500 2.800.9-1.700 2.500-2.800 4.500-2.800 2.700 0 5 2.100 5 5.200C21.500 13 18 16.500 12 21z" fill="#c9202c" stroke="#4d0a10" stroke-width="1"/><path d="M5 8.500C5.200 6.800 6.300 6 7.700 6" fill="none" stroke="#f08a8a" stroke-width="1.500" stroke-linecap="round"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" aria-label="${RES[k]||k}">${IC[k]}</svg>`;
const koszt=c=>{const e=Object.entries(c||{});if(!e.length)return'';const[k,...z]=e;return` (${k[1]})</span>${k[0]==='wood'&&!z.length?'':`<span class="rog">${(k[0]==='wood'?z:e).map(([q,v])=>`<i>${ic(q)}${v}</i>`).join('')}</span>`}`};
const costH=c=>'<span class="cost">'+Object.entries(c).map(([k,v])=>`<i>${ic(k)}${v}</i>`).join('')+'</span>';

/* ---------- herby ---------- */
const OZ={},zlo='#e3a93c';
// rzeźbione godło barwione wybranym kolorem: światło * barwa + połysk
const gc={};function rzezbione(k,col){const id2=k+col;if(gc[id2])return gc[id2];const c=document.createElement('canvas'),D=OZ.godla?OZ.godla.width/4:384;c.width=c.height=D;const x=c.getContext('2d'),i=GK.indexOf(k),a=[i%4*D,(i/4|0)*D,D,D,0,0,D,D];if(!OZ.godla)return c;x.drawImage(OZ.godla,...a);x.globalCompositeOperation='multiply';x.fillStyle=col;x.fillRect(0,0,D,D);x.globalCompositeOperation='destination-in';x.drawImage(OZ.godla,...a);const t=document.createElement('canvas');t.width=t.height=D;t.getContext('2d').drawImage(c,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=.34;x.drawImage(t,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.85;x.drawImage(OZ.polysk,...a);return gc[id2]=c}
function pole(x,h,W,Hh){const{a,b,p}=h;x.fillStyle=a;x.fillRect(0,0,W,Hh);x.fillStyle=b;if(p===1)x.fillRect(W/2,0,W/2,Hh);if(p===2)x.fillRect(0,Hh*.34,W,Hh*.32);if(p===3){x.beginPath();x.moveTo(0,Hh*.12);x.lineTo(0,Hh*.44);x.lineTo(W,Hh*.92);x.lineTo(W,Hh*.60);x.fill()}if(p===4)for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*W/4,j*Hh/4,W/4+.5,Hh/4+.5);if(p===5){x.fillRect(W/2,0,W/2,Hh/2);x.fillRect(0,Hh/2,W/2,Hh/2)}}
function znak(x,h,s,ox,oy){const q=100*s,k=rzezbione(h.g,h.b);x.save();x.shadowColor='#000c';x.shadowBlur=q*.05;x.shadowOffsetX=q*.018;x.shadowOffsetY=q*.03;if(h.p){x.save();x.shadowBlur=q*.035;x.shadowOffsetX=x.shadowOffsetY=0;x.shadowColor=h.a;for(let i=0;i<4;i++)x.drawImage(k,ox,oy,q,q);x.restore()}x.drawImage(k,ox,oy,q,q);x.restore()}
const herbO=o=>o===0?P.herb:o===9?{a:'#2c2a28',b:'#8b8377',p:0,g:'topor'}:lord(o).h;
function plotno(h){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');pole(x,h,512,512);znak(x,h,3.5,81,72);for(let i=0;i<1400;i++){x.fillStyle=hash(i,7)>.5?'#ffffff12':'#00000016';x.fillRect(hash(i,1)*512,hash(i,2)*512,hash(i,3)*50,1.5)}return c}
function tarczaH(x,h,X,Y,k,big){x.save();x.translate(X,Y);x.scale(k,k);const sh=()=>{x.beginPath();if(big){x.ellipse(50,57,47,58,0,0,7);return}x.moveTo(50,5);x.bezierCurveTo(66,13,80,12,90,8);x.bezierCurveTo(97,26,97,46,93,62);x.bezierCurveTo(88,86,68,101,50,111);x.bezierCurveTo(32,101,12,86,7,62);x.bezierCurveTo(3,46,3,26,10,8);x.bezierCurveTo(20,12,34,13,50,5);x.closePath()};let g;x.save();sh();x.clip();pole(x,h,100,114);if(OZ.adamaszek){x.globalCompositeOperation='overlay';x.globalAlpha=.55;x.drawImage(OZ.adamaszek,0,0,192,192,0,0,60,60);x.drawImage(OZ.adamaszek,0,0,192,192,60,0,60,60);x.drawImage(OZ.adamaszek,0,0,192,192,0,60,60,60);x.drawImage(OZ.adamaszek,0,0,192,192,60,60,60,60);x.globalAlpha=1;x.globalCompositeOperation='source-over'}g=x.createRadialGradient(32,24,4,50,56,78);g.addColorStop(0,'#ffffff66');g.addColorStop(.35,'#ffffff14');g.addColorStop(.7,'#00000030');g.addColorStop(1,'#000000b0');x.fillStyle=g;x.fillRect(0,0,100,114);znak(x,h,.80,10,12);x.restore();
 if(!big){sh();g=x.createLinearGradient(0,0,100,112);for(const[o,c]of[[0,'#fff0b8'],[.22,'#c98f2e'],[.42,'#7a4c12'],[.6,'#e8b954'],[.8,'#8a5a18'],[1,'#3f2607']])g.addColorStop(o,c);x.strokeStyle='#1a0d04';x.lineWidth=8;x.stroke();x.strokeStyle=g;x.lineWidth=5.6;x.stroke();x.strokeStyle='#fff3c855';x.lineWidth=1;x.stroke()}x.restore()}
function pelnyHerb(c,h){const x=c.getContext('2d'),w=c.width,H=c.height;x.clearRect(0,0,w,H);const k=Math.min(w/510,H/570),ox=(w-510*k)/2,oy=(H-570*k)/2;x.save();x.shadowColor='#000b';x.shadowBlur=14*k;x.shadowOffsetY=8*k;x.beginPath();x.ellipse(ox+255*k,oy+318*k,140*k,172*k,0,0,7);x.fillStyle='#000';x.fill();x.restore();tarczaH(x,h,ox+103*k,oy+132*k,3.05*k,1);if(OZ.kartusz)x.drawImage(OZ.kartusz,ox,oy,510*k,570*k)}
const PORT={};
function crest(c,k){const x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);if(k==='herb')return w>150?pelnyHerb(c,P.herb):tarczaH(x,P.herb,w*.02,h*.03,Math.min(w/104,h/118));const l=k==='ja'?null:k[0]==='g'?null:LORD[+k],pk=k==='ja'?P.por:k[0]==='g'?k:'p'+k,he=k==='ja'?P.herb:l?l.h:null;const g=x.createRadialGradient(w*.5,h*.35,w*.1,w*.5,h*.5,h*.75);g.addColorStop(0,'#6d5a40');g.addColorStop(1,'#1c140d');x.fillStyle=g;x.fillRect(0,0,w,h);const RA=PORT.rama&&w>=150;if(PORT[pk]){const q=PORT[pk],B=RA?w*.086:0,ww=w-B*2,hh=h-B*2,s=Math.max(ww/q.width,hh/q.height);x.imageSmoothingQuality='high';x.save();x.beginPath();x.rect(B,B,ww,hh);x.clip();x.drawImage(q,(w-q.width*s)/2,h-B-q.height*s,q.width*s,q.height*s);x.restore()}if(RA)x.drawImage(PORT.rama,0,0,w,h);if(he&&w>70)tarczaH(x,he,w*(RA?.645:.70),h*(RA?.685:.735),w*.24/100);if(RA)return;const e=Math.max(2,w*.022);x.strokeStyle='#0d0705';x.lineWidth=e*2;x.strokeRect(0,0,w,h);x.strokeStyle='#8f6f38';x.lineWidth=Math.max(1,e*.5);x.strokeRect(e*1.1,e*1.1,w-e*2.2,h-e*2.2)}
function kolory(){const L=S.cfg.L||[];COL.length=TC.length=0;for(let o=0;o<=(S.cfg.fo||0);o++){const h=herbO(o);COL[o]=h.p===2&&o?h.b:h.a;if(o&&COL[o]===COL[0])COL[o]='#d8d2c4';TC[o]=lin(COL[o]);}COL[9]='#3c3c3c';TC[9]=lin('#4a4038');}

/* ---------- świat ---------- */
let ter,occ,W=0,H=0,dpr=1,q3=1,terD=1,bm=new Map(),um=new Map(),rub=[],debr=[],fall=[],seaV=null;
const cam={x:30,y:30,d:20,yaw:PI/4},cv=$('cv'),TH3={};
const id=(x,y)=>y*N+x,inb=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
let HOME=[46,46],FP=[null,[13,13],[10,34],[34,10]],sd=1,MP=null;const sn=Math.sin,hyp=Math.hypot;
const DOL=(x,y)=>{const t=x-y;return Math.abs(x+y-72-sn(t*.16+sd)*2.4-sn(t*.37)*.9)-1.9};
const MAPY={
 dolina:{n:'Dolina Olszy',d:'Kręta rzeka i trzy brody.',h:[46,46],s:[[13,13],[10,34],[34,10]],w:DOL,f:(x,y)=>[-26,1,26].some(f=>Math.abs(x-y-f)<1.6),l:.5},
 brody:{n:'Cztery Brody',d:'Dwie rzeki dzielą krainę na cztery.',h:[46,46],s:[[11,11],[45,10],[10,45]],w:(x,y)=>Math.min(Math.abs(x-32-sn(y*.2+sd)*1.6),Math.abs(y-32-sn(x*.2+sd)*1.6))-1.8,f:(x,y)=>[14,50].some(f=>Math.abs(y-f)<1.6&&Math.abs(x-32)<6||Math.abs(x-f)<1.6&&Math.abs(y-32)<6),l:.52},
 jezioro:{n:'Jezioro Mgieł',d:'Wszystkie drogi obchodzą wodę.',h:[47,47],s:[[10,10],[47,10],[10,47]],w:(x,y)=>hyp(x-32,y-32)-10.5-sn(Math.atan2(y-32,x-32)*3+sd)*1.8,f:()=>0,l:.5},
 step:{n:'Szeroki Step',d:'Środek równiny. Wróg z każdej strony.',h:[30,30],s:[[8,8],[49,8],[8,49],[49,49]],w:()=>99,f:()=>0,l:.66},
 wybrzeze:{n:'Bursztynowy Brzeg',d:'Morze za plecami, klify i wydmy.',h:[44,45],s:[[21,9],[47,13],[20,43]],w:(x,y)=>x-8-sn(y*.18+sd)*2.2,f:()=>0,l:.55},
 przelecz:{n:'Trzy Przełęcze',d:'Skalny grzbiet i tylko trzy przejścia.',h:[46,46],s:[[12,12],[10,34],[34,10]],w:()=>99,f:()=>0,l:.5,r:(x,y)=>Math.abs(x+y-71-sn((x-y)*.2)*1.3)<2.1&&![-26,0,26].some(f=>Math.abs(x-y-f)<3.2)},
 puszcza:{n:'Czarna Puszcza',d:'Drzewa po horyzont. Drewna nie zabraknie.',h:[46,46],s:[[12,12],[10,34],[34,10]],w:()=>99,f:()=>0,l:.34},
 ostepy:{n:'Dwa Jeziora',d:'Wąskie przejście między taflami.',h:[46,46],s:[[12,12],[45,11],[11,45]],w:(x,y)=>Math.min(hyp(x-41,(y-29)*1.3)-7.5,hyp((x-29)*1.3,y-41)-7.5)-sn(x*.4+y*.3+sd)*.8,f:()=>0,l:.5}};
const PRAD={dolina:[1,-1,1],brody:[1,1,1],jezioro:[1,.3,.22],wybrzeze:[-1,.2,.35],ostepy:[.6,1,.25]};
for(const k in MAPY){const m=MAPY[k],w=m.w,f=m.f,q=m.r,z=p=>p.map(v=>clamp(Math.round(v*KM),7,N-14));m.h=z(m.h);m.s=m.s.map(z);m.w=(x,y)=>{const v=w(x/KM,y/KM);return v>90?99:v*KM+(k==='dolina'||k==='brody'?.9:0)};m.f=(x,y)=>f(x/KM,y/KM);if(q)m.r=(x,y)=>q(x/KM,y/KM);m.fl=PRAD[k]||[1,0,.2]}
const wd=(x,y)=>MP?MP.w(x,y):99,rivr=(x,y)=>wd(x,y)+1.9;
function makeTer(seed,mp){MP=MAPY[mp||'dolina'];HOME=MP.h;FP=[null,...MP.s];sd=seed;ter=new Uint8Array(N*N);const tr=new Array(N*N).fill(0),r=rng(seed),so=seed*7.3,near=(x,y,p,d)=>Math.hypot(x-p[0]-2,y-p[1]-2)<d;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=id(x,y),t=x-y,v=rivr(x,y);if(v<1.9)ter[c]=MP.f(x,y)?2:1;else if(MP.r&&MP.r(x,y)&&![HOME,...FP.slice(1)].some(p=>near(x,y,p,8.6)))ter[c]=3;else if(![HOME,...FP.slice(1)].some(p=>near(x,y,p,9.5))&&v>3){const n=noise(x*.17+so,y*.17);if(n>MP.l&&r()<.25+(n-MP.l)*2)tr[c]=30+(r()*4|0)}else if(near(x,y,HOME,9.5)&&!near(x,y,HOME,7)&&r()<.1)tr[c]=30}
 const cl=(X,Y,k,n)=>{for(let i=0;i<n;i++){const x=clamp(Math.round(X+(r()-.5)*3.5),0,N-1),y=clamp(Math.round(Y+(r()-.5)*3.5),0,N-1);if(!ter[id(x,y)]){ter[id(x,y)]=k;tr[id(x,y)]=0}}};
 const[hx,hy]=HOME;cl(hx+10,hy-3,3,9);cl(hx-3,hy+11,4,8);cl(hx+12,hy+9,3,7);for(let i=0;i<20;i++){const x=6+r()*(N-12),y=6+r()*(N-12);if([HOME,...FP.slice(1)].some(p=>near(x,y,p,14))||rivr(x,y)<6)continue;cl(x,y,i%3===2?4:3,5+r()*7|0)}base=null;terD=1;return tr}
function reocc(){occ=new Int32Array(N*N);for(const b of S.b){const w=BT[b.k].w;for(let j=0;j<w;j++)for(let i=0;i<w;i++)occ[id(b.x+i,b.y+j)]=b.id}bm=new Map(S.b.map(b=>[b.id,b]));terD=1}
let OUTT=[],base=null;
const watr=(x,y)=>{if(inb(x,y)){const t=ter[id(x,y)];return t===1?1:t===5?1:t===2?.55:0}return rivr(x,y)<1.9?1:0};
const brod=(x,y)=>inb(x,y)&&ter[id(x,y)]===2?1:0,fosa=(x,y)=>inb(x,y)&&ter[id(x,y)]===5?1:0;
const cellB=(x,y)=>inb(x,y)&&occ&&occ[id(x,y)]?bm.get(occ[id(x,y)]):null;
const bH=b=>{const w=BT[b.k].w/2;if(b.k==='bridge')return .04;return hAt(b.x+w,b.y+w)};
const uY=u=>u.el?(b=>b?bH(b)+BT[b.k].el*NIS:hAt(u.x,u.y))(elB(id(u.x|0,u.y|0))):(b=>b&&b.k==='bridge'?.06:b&&b.k==='store'?bH(b)+.03:hAt(u.x,u.y))(cellB(u.x|0,u.y|0));
const scr=(x,y,z)=>E.proj(x,z??0,y);
const wld=(p,q)=>E.wld(p,q);
const free=c=>!occ[c]&&ter[c]!==1&&ter[c]<3;
const elB=c=>{const b=occ[c]&&bm.get(occ[c]);return b&&BT[b.k].el&&b.pr>=1?b:null};
// stosunki: -1 wojna, 0 rozejm, 1 sojusz
const rel=o=>S.rel?S.rel[o]??-1:-1;
const hos=(a,b)=>{if(a===b)return false;if(a===9||b===9)return true;if(!a||!b)return rel(a||b)<0;const x=rel(a),y=rel(b);if(x>0!==y>0)return Math.min(x,y)<0;return !!S.cfg.ffa&&x<0&&y<0};
const keepOf=o=>S.b.find(b=>b.k==='keep'&&b.o===o);
const cel=o=>{const L=[];if(hos(o,0)&&keepOf(0))L.push(0,0);for(const r of S.riv)if(r.al&&hos(o,r.o))L.push(r.o);return L.length?L[Math.random()*L.length|0]:-1};
function path(sx,sy,gx,gy,o,gid,el){ // Dijkstra z heurystyką; wrogie budowle są drogie, ale do sforsowania
 const D=path.D||(path.D=new Float32Array(N*N)),Fm=path.F||(path.F=new Int32Array(N*N));D.fill(1e9);Fm.fill(-1);
 const s=id(clamp(sx|0,0,N-1),clamp(sy|0,0,N-1)),t=id(clamp(gx|0,0,N-1),clamp(gy|0,0,N-1)),hp=[[0,s]];D[s]=0;
 const gb=elB(t),wantUp=gb&&gb.o===o&&!gid&&el!==undefined,up=!!el||wantUp;
 const cost=(c,f)=>{const T=ter[c];if(T===1||T===3||T===4)return 0;const q=occ[c];if(T===5&&!q)return o===0&&!gid?0:el!==undefined?24:0;if(up&&q){const b=elB(c);if(b&&b.o===o)return elB(f)?1:wantUp?7:BT[b.k].gate?1:0}if(!q)return S.tr[c]?1.500:T===2?1.300:1;if(q===gid)return 1;const b=bm.get(q);if(BT[b.k].soft)return 1.200;if(b.o===o)return BT[b.k].gate?1:BT[b.k].el||BT[b.k].line||b.k==='keep'?0:14;if(hos(o,b.o))return o===0&&!gid?0:BT[b.k].gate?9:BT[b.k].line?b.hp/35+3:24;return BT[b.k].gate?1:0};
 const h=c=>{const x=c%N-t%N,y=(c/N|0)-(t/N|0);return Math.hypot(x,y)};let best=s,bh=h(s),n=0;
 while(hp.length){const top=hp[0],e=hp.pop();if(hp.length){let i=0;for(;;){let k=2*i+1;if(k>=hp.length)break;if(k+1<hp.length&&hp[k+1][0]<hp[k][0])k++;if(hp[k][0]>=e[0])break;hp[i]=hp[k];i=k}hp[i]=e}
  const c=top[1];if(top[0]>D[c]+h(c)+.01)continue;if(c===t||(gid&&occ[c]===gid)){best=c;bh=0;break}const q=h(c);if(q<bh){bh=q;best=c}if(++n>N*N)break;
  const x=c%N,y=c/N|0;for(let k=0;k<8;k++){const dx=[1,-1,0,0,1,1,-1,-1][k],dy=[0,0,1,-1,1,-1,1,-1][k],X=x+dx,Y=y+dy;if(!inb(X,Y))continue;const d=id(X,Y),co=cost(d,c);if(!co)continue;if(k>3&&(!free(id(X,y))||!free(id(x,Y))||co>3))continue;const nd=D[c]+co*(k>3?1.414:1);if(nd<D[d]-1e-4){D[d]=nd;Fm[d]=c;let i=hp.length;const it=[nd+h(d),d];hp.push(it);while(i){const u=(i-1)>>1;if(hp[u][0]<=it[0])break;hp[i]=hp[u];i=u}hp[i]=it}}}
 const out=[];for(let c=best;c!==s&&c>=0;c=Fm[c])out.push(c);out.reverse();return{p:out,ok:bh===0}}

/* ---------- nowa gra ---------- */
let sel=[],selB=0,mode='',B=null,tab='gosp',shots=[],parts=[],speed=1,paused=true,running=false,acc=0,vt=0;
const EL={wall:1,tower:1,sqt:1};
const addB=(k,o,x,y,pr=1)=>{let hp=BT[k].hp;if(o&&k==='keep')hp=3800+o*600;if(o===0&&perk('wall')&&['wall','gate','tower','sqt','pal'].includes(k))hp*=1.400;const b={id:S.nid++,k,o,x,y,hp,mx:hp,pr,cd:0,t:0};S.b.push(b);const w=BT[k].w;for(let j=0;j<w;j++)for(let i=0;i<w;i++)S.tr[id(x+i,y+j)]=0;return b};
const addU=(k,o,x,y,e={})=>{const T=UT[k],hp=T?T.hp*(o?S.df:1):14,u={id:S.nid++,k,o,x,y,hp,mx:hp,cd:0,at:0,dir:1,p:[],...e};S.u.push(u);um.set(u.id,u);return u};
const dig=(x,y)=>{const c=id(x,y);if(!ter[c]&&!occ[c]){ter[c]=5;S.mo.push(c);S.tr[c]=0}};
const onTop=(k,o,b,n)=>{const w=BT[b.k].w;for(let i=0;i<n;i++){const a=i*2.4+.5,r=w>1?.62:.15;addU(k,o,b.x+w/2+Math.cos(a)*r,b.y+w/2+Math.sin(a)*r,{el:1,hold:1})}};
function fort(o,lv){const[X,Y]=FP[o];addB('keep',o,X,Y);const a=X-4,b=Y-4,c=X+8,d=Y+8,ku=lord(o).ku,mk=lv<2||ku==='st'?'pal':'wall',T=[];
 for(const[x,y]of[[a,b],[c-1,b],[a,d-1],[c-1,d-1]])T.push(addB(ku==='st'||ku==='po'||(ku==='le'&&x===a)?'sqt':'tower',o,x,y));
 for(let x=a+2;x<c-1;x++){addB(mk,o,x,b);addB(x===X+1?'gate':mk,o,x,d)}for(let y=b+2;y<d-1;y++){addB(mk,o,a,y);addB(y===Y+2?'gate':mk,o,c,y)}
 addB('barr',o,X-3,Y+5);addB(['dom3','dom2','kam'][o%3],o,X+5,Y-1);addB(o%2?'dom2':'house',o,X+5,Y+5);addB('smith',o,X-3,Y-2);addB('farm',o,X+1,Y-3);addB('store',o,X+2,Y+5);
 for(const t of T)onTop('bow',o,t,1+lv);if(mk==='wall')for(const w of S.b.filter(q=>q.o===o&&q.k==='wall'&&(q.x+q.y)%4===0))onTop(lv>2?'sword':'bow',o,w,1);
 addU('pan',o,X+2,Y+4.6);const n=2+lv*2;for(let i=0;i<n;i++)addU(i%3===1?(i%2?'luk':'bow'):i%3?'sword':'spear',o,X+4.5+i%3*.6,Y+4.5+(i/3|0)*.6)}
function fortMoat(o){const[X,Y]=FP[o],a=X-5,b=Y-5,c=X+9,d=Y+9;for(let x=a;x<=c;x++)for(let y=b;y<=d;y++)if((x===a||x===c||y===b||y===d)&&inb(x,y)){dig(x,y);if((x===X+1&&y===d)||(y===Y+2&&x===c)){if(ter[id(x,y)]===5)addB('bridge',o,x,y)}}}
function start(cfg){
 S={cfg,t:0,nid:1,df:cfg.df||1,res:{wood:0,stone:0,iron:0,food:0,gold:0,arms:0},pop:8,mood:60,tax:1,rat:1,b:[],u:[],mo:[],tr:[],riv:[],raid:null,won:0,ev:0,eat:0,grow:0,over:0,rel:[1],fav:[0],cd:{}};if(!cfg.L)cfg.L=[1,2,3,4].slice(0,cfg.fo);cfg.L.forEach((l,i)=>{S.rel[i+1]=(cfg.al||[]).includes(i+1)?1:-1;S.fav[i+1]=0});kolory();
 um.clear();S.tr=makeTer(cfg.seed,cfg.map);Object.assign(S.res,cfg.st);if(perk('store')){S.res.wood+=60;S.res.food+=40}
 reocc();addB('keep',0,...HOME);addB('store',0,HOME[0]-3,HOME[1]+1);reocc();stawSp();addU('pan',0,HOME[0]+1.7,HOME[1]+3.9);reocc();for(let o=1;o<=cfg.fo;o++){const lv=lord(o).lv;fort(o,lv);reocc();if(lv>1)fortMoat(o);S.riv.push({o,lv,tr:20,wv:(230+o*55)/S.df,n:0,al:1})}
 S.zw=[];for(let g=0,t=0;g<8&&t<400;t++){const p=lasek();if(!p)continue;g++;for(let i=0;i<4;i++)jelen(p[0]+Math.random()*4-2,p[1]+Math.random()*4-2)}
 if(cfg.raid)S.raid={...cfg.raid,i:0,nx:cfg.raid.t};
 if(perk('guard'))for(let i=0;i<4;i++)addU('sword',0,HOME[0]+1+i*.7,HOME[1]+5);
 reocc();enter();const m=cfg.m!=null?MIS[cfg.m]:null;
 if(m)brief(m);else toast('Twoja potyczka się zaczyna. Zbuduj chaty i tartak.')}
// zwierzyna: stada pasą się na skraju lasu, uciekają przed ludźmi
const lasek=()=>{const x=5+Math.random()*(N-10),y=5+Math.random()*(N-10),c=id(x|0,y|0);if(ter[c]||occ[c]||S.tr[c]||S.b.some(b=>Math.hypot(b.x-x,b.y-y)<13))return null;let n=0;for(let j=-4;j<5;j++)for(let i=-4;i<5;i++){const X=(x|0)+i,Y=(y|0)+j;if(inb(X,Y)&&S.tr[id(X,Y)])n++}return n>4?[x,y]:null};
const jelen=(x,y)=>{x=clamp(x,1,N-2);y=clamp(y,1,N-2);const c=id(x|0,y|0);if(ter[c]===1||ter[c]>2||occ[c])return;S.zw.push({id:S.nid++,x,y,hx:x,hy:y,fa:Math.random()*6,tm:Math.random()*6,v:0,ph:0})};
function zwierz(dt){S.zt=(S.zt||0)+dt;if(S.zt>24){S.zt=0;if(S.zw.length<26){const p=lasek();if(!p&&!S.zw.length)for(let i=0;i<4;i++){const c=(Math.random()*N*N)|0,x=c%N,y=c/N|0;if(x>3&&y>3&&x<N-4&&y<N-4&&!ter[c]&&!occ[c]){jelen(x,y);jelen(x+1,y+1)}}if(p)for(let i=0;i<3;i++)jelen(p[0]+Math.random()*3,p[1]+Math.random()*3)}}
 for(const d of S.zw){if(d.x0){d.tm-=dt;continue}d.tm-=dt;d.sc=(d.sc||0)-dt;if(d.sc<=0){d.sc=.5+Math.random()*.4;for(const u of S.u)if(Math.abs(u.x-d.x)<3.6&&Math.abs(u.y-d.y)<3.6&&!(u.k==='w'&&u.lw)){d.fa=Math.atan2(d.x-u.x,d.y-u.y)+(Math.random()-.5)*.6;d.v=3.4;d.tm=2+Math.random()*1.5;d.hx=clamp(d.x+Math.sin(d.fa)*10,4,N-4);d.hy=clamp(d.y+Math.cos(d.fa)*10,4,N-4);break}}
  if(d.tm<=0){if(d.v){d.v=0;d.tm=3+Math.random()*7}else{d.v=.55;d.tm=1.5+Math.random()*3;d.fa=Math.hypot(d.x-d.hx,d.y-d.hy)>3.5?Math.atan2(d.hx-d.x,d.hy-d.y):Math.random()*6.28}}
  if(d.v){const X=d.x+Math.sin(d.fa)*d.v*dt,Y=d.y+Math.cos(d.fa)*d.v*dt,c=inb(X|0,Y|0)?id(X|0,Y|0):-1;if(c<0||X<1||Y<1||X>N-1||Y>N-1||ter[c]===1||ter[c]>2||occ[c])d.fa+=1.9;else{d.x=X;d.y=Y}d.ph+=dt*(d.v>1?10:4)}}
 S.zw=S.zw.filter(d=>!(d.x0&&d.tm<-60)&&!d.rm)}
const zwId=i=>S.zw.find(d=>d.id===i&&!d.rm);
function mysliwy(u,b,dt){const go=(x,y,g)=>{const q=path(u.x,u.y,x,y,0,g);u.p=q.p;return q.ok};u.lw=1;let d=u.dz&&zwId(u.dz);
 if(u.ph===9){u.tm-=dt;u.mv=0;if(u.tm<0)u.ph=0;return}
 if(u.ph===0){let m=999;d=null;for(const z of S.zw){if(z.x0)continue;const q=Math.hypot(z.x-b.x,z.y-b.y);if(q<m){m=q;d=z}}if(!d){b.no=0;S.zt=Math.max(S.zt,20);u.ph=9;u.tm=2;return}b.no=0;u.dz=d.id;u.ph=1;u.rp=0;return}
 if(u.ph===1){if(!d||d.x0){u.ph=0;u.p=[];return}const q=Math.hypot(d.x-u.x,d.y-u.y);if(q<5.6){u.p=[];u.mv=0;u.fa=Math.atan2(d.x-u.x,d.y-u.y);u.ph=2;u.tm=1.1;return}u.rp-=dt;if(u.rp<=0||!u.p.length){u.rp=1.6;go(d.x,d.y);if(!u.p.length){d.hx=u.x;d.hy=u.y;d.fa=Math.atan2(u.x-d.x,u.y-d.y);d.v=.9;d.tm=4;u.ph=9;u.tm=2;return}}step(u,dt,1.75);return}
 if(u.ph===2){u.mv=0;if(!d){u.ph=0;return}u.fa=Math.atan2(d.x-u.x,d.y-u.y);u.tm-=dt;if(u.tm<=0){shoot({x:u.x,y:u.y,o:0},.45,{x:d.x,y:d.y,k:'zw',id:-1},0,0);u.at=.35;for(const z of S.zw)if(!z.x0&&z!==d&&Math.hypot(z.x-d.x,z.y-d.y)<9){z.fa=Math.atan2(z.x-u.x,z.y-u.y)+(Math.random()-.5);z.v=3.4;z.tm=2+Math.random()*2}if(Math.random()<.78){d.x0=1;d.v=0;d.tm=40;u.ph=3;go(d.x,d.y)}else{d.fa=Math.atan2(d.x-u.x,d.y-u.y);d.v=3.6;d.tm=3;u.ph=9;u.tm=1.5}}return}
 if(u.ph===3){if(u.p.length){step(u,dt,1.7);return}if(d)d.rm=1;u.car='meat';u.ph=4;if(!doSkl(u,'meat')){b.no=1;u.car=0;u.ph=9;u.tm=3}return}
 if(u.ph===4){if(u.p.length){step(u,dt,1.35);return}zyw();zyw('m',26*(perk('hand')?1.2:1));u.car=0;u.ph=9;u.tm=1.5}}
// spichlerz staje na pierwszym wolnym miejscu blisko dworu
function stawSp(){if(S.b.some(b=>!b.o&&b.k==='spich'))return;const[X,Y]=HOME,L=[[-3,4],[-4,-2],[5,-2],[5,4],[0,-4],[-6,1],[2,-4]];for(let q=5;q<12;q++)for(let i=-q;i<=q;i++)L.push([i,-q],[-q,i],[i,q],[q,i]);for(const[i,j]of L){let ok=1;for(let y=-1;y<3&&ok;y++)for(let x=-1;x<3;x++){const a=X+i+x,b=Y+j+y;if(!inb(a,b)||occ[id(a,b)]||ter[id(a,b)]){ok=0;break}}if(!ok)continue;for(let y=0;y<2;y++)for(let x=0;x<2;x++)S.tr[id(X+i+x,Y+j+y)]=0;addB('spich',0,X+i,Y+j);reocc();return}}
// skąd jest żywność: zboże, mięso, owoce; zakupy i dary to zboże, a jedzenie ubywa równo ze wszystkiego
function zyw(k,n){const z=S.zyw||(S.zyw={z:S.res.food,m:0,o:0});if(k){z[k]+=n;S.res.food+=n}const s=z.z+z.m+z.o,d=S.res.food-s;if(d>0)z.z+=d;else if(d<0){const q=s>0?Math.max(0,S.res.food/s):0;z.z*=q;z.m*=q;z.o*=q}return z}
function resume(s){S=s;S.zw=S.zw||[];const tr=S.tr;makeTer(S.cfg.seed,S.cfg.map);S.tr=tr;for(const c of S.mo)ter[c]=5;kolory();reocc();stawSp();um=new Map(S.u.map(u=>[u.id,u]));S.zw.forEach(d=>delete d.sl);for(const u of S.u)if(u.k==='w'){u.ph=0;u.p=[];u.car=0;u.hid=0;u.cel=null;u.vs=0}reocc();enter()}
function enter(){selP=null;document.body.classList.remove('karta');sel=[];selB=0;B=null;mode='';shots=[];parts=[];drz=[];CH.clear();tT=0;rub=[];debr=[];seaV=null;running=true;paused=false;speed=1;war=0;cam.x=HOME[0]+2;cam.y=HOME[1]+3;cam.d=innerWidth<innerHeight?20:16;cam.yaw=PI/4;$('menu').hidden=$('sheet').hidden=true;document.body.classList.remove('m');$('hud').hidden=false;setTab('gosp');hud()}

/* ---------- ekonomia ---------- */
const cost=k=>{const c={...BT[k].cost};if(P.heir==='zbylut')for(const q in c)c[q]=Math.max(1,Math.round(c[q]*.8));return c};
const can=(c,n=1)=>Object.entries(c).every(([k,v])=>S.res[k]>=v*n),pay=(c,n=1)=>{for(const k in c)S.res[k]-=c[k]*n};
const cnt=k=>S.b.reduce((a,b)=>a+(b.o===0&&(b.k===k||k==='house'&&!!BT[b.k].dom)&&b.pr>=1),0);
const cap=()=>8+S.b.reduce((a,b)=>a+(b.o===0&&b.pr>=1&&BT[b.k].dom||0),0),seas=()=>(S.t/SLEN|0)%4;
let jobs=0,msc=0;const WAZ={farm:0,orch:1,lowc:1,wood:2,quarry:3,mine:3};
// dlaczego nie przybywa ludzi
const czemu=()=>S.res.food<=0?'Panuje głód. Potrzebna zagroda.':S.pop>=cap()?'Wszystkie domy są pełne. Postaw następny.':S.mood<PRZ?'Lud jest niezadowolony. Obniż podatki w zakładce Rządy.':'Nowi już idą do osady.';
const PRZ=35;const idle=()=>S.pop-jobs;
const moodT=()=>{let m=52+[10,0,-12,-26][S.tax]+[-16,0,10][S.rat]+Math.min(1,cnt('inn'))*9+Math.min(3,cnt('shrine'))*4+Math.min(4,cnt('linden'))*2+Math.min(2,cnt('orch'))*2+Math.min(2,cnt('dwk'))*3+(perk('mood')?6:0);if(S.res.food<=0)m-=35;if(S.pop>cap())m-=8;return clamp(m,0,100)};
function near(b,k,r,zle){const w=BT[b.k||b].w;let best=null,bd=1e9;for(let y=b.y-r;y<b.y+w+r;y++)for(let x=b.x-r;x<b.x+w+r;x++)if(inb(x,y)){const c=id(x,y);if(k==='tree'?S.tr[c]>0&&!occ[c]&&!zle?.includes(c):ter[c]===k){const d=Math.hypot(x-b.x,y-b.y);if(d<bd){bd=d;best=c}}}return best}
function eco(dt){
 const s=seas();S.eat+=dt;S.grow+=dt;
 jobs=0;msc=0;{ // gdy brakuje rąk, najpierw obsadzamy żywność, potem drewno, na końcu resztę
  const L=S.b.filter(b=>b.o===0&&BT[b.k].j&&b.pr>=1);msc=L.length;if(msc>S.pop){const Q=b=>WAZ[b.k]??4;L.sort((a,b)=>Q(a)-Q(b)||a.id-b.id)}for(const b of L){b.on=jobs<S.pop;if(b.on)jobs++;b.nt=!b.on||b.no?(b.nt||0)+dt:0}
  if(msc>S.pop){S.br=(S.br||0)+dt;if(S.br>8&&S.t-(S.brT??-999)>75){S.brT=S.t;toast(`Brakuje ${msc-S.pop} ${msc-S.pop===1?'człowieka':'ludzi'} do pracy. ${czemu()}`,1)}}else S.br=0}
 for(const b of S.b){if(b.pr<1){b.pr=Math.min(1,b.pr+dt/(BT[b.k].line?2.2:6));if(b.pr===1&&b.o===0){puff(b);if(!BT[b.k].line)fx('build',b.x,b.y)}}
  if(b.o||!b.on||b.pr<1)continue;
  if(['wood','farm','orch','quarry','mine','lowc'].includes(b.k)){if(!b.wk||!um.has(b.wk)){b.t+=dt;if(b.t>2){b.t=0;b.wk=addU('w',0,b.x+BT[b.k].w/2,b.y+BT[b.k].w-.05,{b:b.id,ph:0}).id}}if(b.k==='quarry'&&(!b.wk2||!um.has(b.wk2))){b.t2=(b.t2||0)+dt;if(b.t2>5){b.t2=0;b.wk2=addU('w',0,b.x+1,b.y+2.3,{b:b.id,ph:0,ox2:1}).id}}}
  if(b.k==='smith'&&S.res.iron>=1&&S.res.wood>=1){b.t+=dt;if(b.t>14){b.t=0;S.res.iron--;S.res.wood--;S.res.arms++;fx('stone',b.x,b.y)}}}
 if(S.eat>=10){S.eat-=10;const r=[.5,1,1.700][S.rat];S.res.food=Math.max(0,S.res.food-S.pop*.115*r-(cnt('inn')?1:0));
  let tx=S.pop*[0,.300,.550,.850][S.tax]*(P.heir==='dobrawa'?1.250:1)*(perk('tax')?1.200:1);S.res.gold+=tx;const m=moodT();S.mood+=clamp(m-S.mood,-7,5);
  if(S.res.food<=0)toast('Spichlerz pusty! Ludzie głodują.',1);
  if(S.mood<25&&S.pop>5){S.pop--;toast('Ktoś spakował tobołek i odszedł.')}}
 if(S.grow>(S.mood>70?4:6)){S.grow=0;if((S.mood>=PRZ||S.pop<8&&S.res.food>0)&&S.pop<cap())S.pop++}
}
const SKL={wood:[0,0],stone:[1,0],food:[0,1],iron:[1,1],meat:[0,1]};
const skl=()=>S.b.find(b=>!b.o&&b.k==='store'&&b.pr>=1)||S.b[0];
const doSkl=(u,co)=>{const sp=(co==='food'||co==='meat')&&S.b.find(b=>!b.o&&b.k==='spich'&&b.pr>=1),b=sp||skl(),q=b.k==='store'||sp?SKL[co]:[1,2],r=path(u.x,u.y,b.x+q[0],b.y+q[1],0,b.id);u.p=r.p;return r.ok};
// miejsce składowania konkretnego dobra: ostatni krok prosto do stosu
const PIEN=(x,y)=>[x+.25+hash(x,y)*.5,y+.25+hash(y,x)*.5];
const idz=(u,x,y,dt,v)=>{const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy),m=v*dt;u.fa=Math.atan2(dx,dy);if(d<=m+.01){u.x=x;u.y=y;return true}u.x+=dx/d*m;u.y+=dy/d*m;u.mv=1;return false};
let drz=[];
const ILE={wood:18,farm:15,orch:12,quarry:13,mine:9};
function wolnica(u,b,dt){ // wół z saniami: kamieniołom -> skład -> kamieniołom
 const w=BT[b.k].w;if(u.p.length){step(u,dt,u.car?.92:1.12);return}
 if(u.ph===0){u.mv=0;if((b.zap||0)>=1&&(b.zap>=2||(u.tm=(u.tm||0)+dt)>9)){u.tm=1.4;u.ph=1}return}
 if(u.ph===1){u.mv=0;u.tm-=dt;if(u.tm<=0){u.il=Math.min(3,b.zap|0);b.zap-=u.il;u.car='stone';if(doSkl(u,'stone')){u.ph=2;b.no=0}else{b.zap+=u.il;u.car=0;u.ph=0;u.tm=0;b.no=1}}return}
 if(u.ph===2){u.mv=0;u.ph=3;u.tm=1.8;return}
 if(u.ph===3){u.mv=0;u.tm-=dt;if(u.tm<=0){S.res.stone+=ILE.quarry*u.il*(perk('hand')?1.2:1);u.car=0;fx('stone',u.x,u.y);const r=path(u.x,u.y,b.x+w-1,b.y+w,0,0);u.p=r.p;u.ph=0;u.tm=0}}}
function worker(u,dt){const b=bm.get(u.b);if(!b||!b.on||(u.ox2?b.wk2:b.wk)!==u.id){u.hp=0;u.q=1;return}
 if(u.ox2)return wolnica(u,b,dt);if(b.k==='lowc')return mysliwy(u,b,dt);
 const w=BT[b.k].w,go=(x,y,gid)=>{const r=path(u.x,u.y,x,y,0,gid);u.p=r.p;b.no=r.ok?0:1;return r.ok},CO={wood:'wood',farm:'food',orch:'food',quarry:'stone',mine:'iron'}[b.k];
 if(u.p.length){if(u.ph===1&&b.k==='wood'&&u.c!=null){const t=PIEN(u.c%N,u.c/N|0);if(Math.hypot(t[0]-u.x,t[1]-u.y)<.34){u.p=[];u.fa=Math.atan2(t[0]-u.x,t[1]-u.y);return}}step(u,dt,u.car?1.22:1.55);return}
 const cios=(T,sn)=>{u.sw=(u.sw||0)+dt/T;if(u.sw>=1){u.sw-=1;fx(sn,u.x,u.y);return true}return false};u.mv=0;
 if(u.ph===9){u.sw=0;u.tm-=dt;if(u.tm<0)u.ph=0;return}
 if(u.ph===0){u.sw=0;u.car=0;u.hid=0;
  if(b.k==='wood'){let ok=0;const Z=b.zle||(b.zle=[]);for(let i=0;i<4&&!ok;i++){const c=near(b,'tree',12,Z);if(c==null){b.no=Z.length?1:2;b.zle=[];u.tm=3;u.ph=9;return}u.c=c;const n0=b.no;ok=go(c%N,c/N|0);if(!ok){b.no=n0;Z.push(c)}}if(!ok){u.p=[];u.tm=.3;u.ph=9;return}u.tm=5.6}
  else if(b.k==='quarry'){u.tm=7}else if(b.k==='mine'){u.tm=8}else{u.tm=b.k==='farm'?9:11;u.cel=null}u.ph=1;return}
 if(u.ph===1){const zima=seas()===3&&(b.k==='farm'||b.k==='orch');
  if(b.k==='wood'){const t=PIEN(u.c%N,u.c/N|0);u.fa=Math.atan2(t[0]-u.x,t[1]-u.y);if(!(S.tr[u.c]>0)){u.ph=0;return}
   if(cios(1.12,'chop'))for(let i=0;i<3;i++)parts.push({x:t[0]-Math.sin(u.fa)*.08,y:t[1]-Math.cos(u.fa)*.08,z:hAt(t[0],t[1])+.20,vx:Math.random()*.8-.4,vy:Math.random()*.8-.4,vz:.5,l:.5,s:.018,c:.85,m:.8,m2:.55,a:1.6});
   if((u.tm-=dt)<=0){S.tr[u.c]=Math.max(0,S.tr[u.c]-6);if(!S.tr[u.c]){drz.push({x:t[0],y:t[1],cx:u.c%N,cy:u.c/N|0,fa:u.fa,l:0});fx('fall',t[0],t[1])}u.car='wood';u.sw=0;if(go(b.x,b.y,b.id))u.ph=2;else{u.ph=9;u.tm=3;u.car=0}}return}
  if(b.k==='quarry'){if(zima)return;const px=b.x+.62,py=b.y+1.30;if(!u.vs){if(!idz(u,px,py,dt,.5))return;u.vs=1}u.fa=2.5;if((b.zap||0)>=6)return;if(cios(1.25,'stone'))for(let i=0;i<4;i++)parts.push({x:b.x+.78,y:b.y+1.12,z:hAt(px,py)+.12,vx:Math.random()*.7-.35,vy:Math.random()*.7-.35,vz:.35,l:.55,s:.022+Math.random()*.03,g:.10,c:.72,a:.8});if((u.tm-=dt)<=0){b.zap=(b.zap||0)+1;u.tm=7}return}
  if(b.k==='mine'){const px=b.x+.92,py=b.y+1.18;if(!u.hid){if(idz(u,px,py,dt,.55))u.hid=1;return}if((u.sw=(u.sw||0)+dt)>1.3){u.sw=0;fx('stone',u.x,u.y)}if((u.tm-=dt)<=0){u.hid=0;u.sw=0;u.car='iron';if(doSkl(u,'iron')){u.ph=5;b.no=0}else{b.no=1;u.ph=9;u.tm=3;u.car=0}}return}
  // pole i sad: chodzi od miejsca do miejsca, pochyla się i zbiera
  if(zima){u.sw=0;return}
  if(!u.cel){const k=Math.random()*(b.k==='orch'?8:9)|0;u.cel=b.k==='orch'?[b.x+w/2-.68+(k%3)*.68+.16,b.y+w/2-.68+(k/3|0)*.68+.20]:[b.x+.25+Math.random()*(w-.5),b.y+.95+Math.random()*(w-1.15)];u.wt=b.k==='orch'?3.2:3.6}
  if(!idz(u,u.cel[0],u.cel[1],dt,.42)){u.sw=0;return}u.mv=0;if(b.k==='orch')u.fa=Math.PI*1.2;u.wt-=dt;cios(1.2,b.k==='orch'?'tap0':'tap0');if(u.wt<=0){u.cel=null;u.sw=0}
  if((u.tm-=dt)<=0&&u.wt<=0){u.car=CO;u.sw=0;if(doSkl(u,'food')){u.ph=5;b.no=0}else{b.no=1;u.ph=9;u.tm=3;u.car=0}}return}
 if(u.ph===2){if(!idz(u,b.x+.38,b.y+.80,dt,.5))return;u.car=0;b.klo=1;u.ph=3;u.tm=4.4;u.sw=0;return}
 if(u.ph===3){u.fa=Math.PI;if(cios(.62,'pila'))parts.push({x:b.x+.45,y:b.y+.55,z:hAt(u.x,u.y)+.18,vx:Math.random()*.3-.15,vy:.25,vz:.05,l:.5,s:.03,c:.8,m:.82,m2:.6,a:.8});if((u.tm-=dt)<=0){b.klo=0;u.sw=0;u.car='deski';if(doSkl(u,'wood')){u.ph=5;b.no=0}else{b.no=1;u.ph=9;u.tm=3;u.car=0}}return}
 if(u.ph===5){u.ph=6;u.tm=.7;return}
 if(u.ph===6){u.tm-=dt;if(u.tm>0)return;let n=ILE[b.k]*(perk('hand')?1.2:1);if(b.k==='farm')n*=(1+Math.min(2,cnt('mill'))*.25)*(seas()===2?2:1);if(CO==='food'){zyw();zyw(b.k==='orch'?'o':'z',n)}else S.res[CO]+=n;u.car=0;u.ph=7;return}
 if(u.ph===7){u.ph=0;if(b.k!=='wood')go(b.x+(w>1?1:0),b.y+w-1,b.id)}}
const czyste=(ax,ay,bx,by)=>{const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/.22),px=-(by-ay)/(d||1)*.17,py=(bx-ax)/(d||1)*.17;for(let i=1;i<=n;i++)for(const e of[-1,1]){const x=ax+(bx-ax)*i/n+px*e,y=ay+(by-ay)*i/n+py*e;if(!inb(x|0,y|0))return false;const c=id(x|0,y|0);if(occ[c]||ter[c]||S.tr[c])return false}return true};
function step(u,dt,sp){if(!u.el&&u.p.length>1&&(u.lt=(u.lt||0)-dt)<=0){u.lt=.22;for(let k=Math.min(5,u.p.length-1);k>0;k--){const c=u.p[k];if(czyste(u.x,u.y,c%N+.5,(c/N|0)+.5)){u.p.splice(0,k);break}}}
 const c=u.p[0],q=elB(c);if(q&&q.o===u.o&&u.k!=='w'){if(!BT[q.k].gate||u.el||u.up)u.nel=1;else u.nel=0}else u.nel=0;const tx=c%N+.5,ty=(c/N|0)+.5,dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);u.vv=u.mv0?Math.min(1,(u.vv||0)+dt*3.2):.25;u.mv0=2;const m=sp*(u.k==='horse'?.66:u.k==='w'?.40:.46)*(u.k==='w'?.94+(u.id%7)*.02:1)*u.vv*dt*(S.tr[id(u.x|0,u.y|0)]?.8:ter[id(u.x|0,u.y|0)]===2?.65:1);u.mv=1;if(d>.03)u.fa=Math.atan2(dx,dy);if(d<.55)u.el=u.nel;if(d<=m+.05){if(u.p.length===1&&d>m){u.x+=dx/d*m;u.y+=dy/d*m}if(d<=m+.012||u.p.length>1){if(u.p.length===1){u.x=tx;u.y=ty}u.el=u.nel;u.p.shift()}}else{u.x+=dx/d*m;u.y+=dy/d*m}}

/* ---------- walka ---------- */
const bd=(u,b)=>{const w=BT[b.k].w;return Math.hypot(u.x-clamp(u.x,b.x,b.x+w),u.y-clamp(u.y,b.y,b.y+w))};
const get=i=>um.get(i)||bm.get(i),dist=(u,t)=>t.x===undefined?99:BT[t.k]?bd(u,t):Math.hypot(u.x-t.x,u.y-t.y);
function dmgOf(u,t){let d=UT[u.k].d;if(BT[t.k]){if(u.k!=='ram')d*=STRZ[u.k]?.15:u.k==='treb'?1:.5}else{if(t.el&&STRZ[u.k])d*=.55;if(u.k==='treb')d*=.35;if(u.k==='spear'&&t.k==='horse')d*=2;if(u.k==='horse'&&STRZ[t.k])d*=1.500;if(t.k==='ram'&&STRZ[u.k])d*=.5}
 if(u.o===0){if(perk('blade'))d*=1.150;if(STRZ[u.k]&&P.heir==='jagna')d*=1.250}else d*=lerp(1,S.df,.6);return d}
function hurt(t,d){t.hp-=d;t.ht=.150;if(t.hp>0)return;if(BT[t.k])razed(t);else if(!t.q){t.q=1;fx('die',t.x,t.y);fall.push({k:t.k,o:t.o,x:t.x,y:t.y,z:hAt(t.x,t.y)+(t.el?top(t):0),fa:t.fa||0,l:4});if(t.k==='w')S.pop--;if(t.k==='pan'){if(t.o===0){S.panT=S.t+60;toast('Pan ranny! Czeladź niesie go do dworu.',1)}else{S.res.gold+=40;toast(`${lord(t.o).n} pada od szabli. Łup: 40 groszy.`)}}}}
function razed(b){if(b.dead)return;b.dead=1;fx('fall',b.x,b.y);puff(b,3);crash(b);S.b=S.b.filter(q=>q!==b);reocc();if(selB===b.id){selB=0;panel()}for(const u of S.u)if(u.el&&!elB(id(u.x|0,u.y|0))){u.el=0;u.hold=0;u.hp-=u.mx*.35;if(u.hp<=0)u.q=1}
 if(b.k==='keep'){if(b.o===0)return end(false);const r=S.riv.find(r=>r.o===b.o);r.al=0;for(const q of S.b.filter(q=>q.o===b.o)){puff(q);q.dead=1}S.b=S.b.filter(q=>q.o!==b.o);for(const u of S.u)if(u.o===b.o){u.hp=0;u.q=1}reocc();if(rel(b.o)<=0)S.res.gold+=150;talk(b.o,2)}}
const dust=(x,y,z,n,c=.62)=>{for(let i=0;i<n;i++)parts.push({x:x+(Math.random()-.5)*.6,y:y+(Math.random()-.5)*.6,z:z+Math.random()*.3,vx:Math.random()*1.4-.7,vy:Math.random()*1.4-.7,vz:.3+Math.random()*.7,l:1+Math.random(),s:.16+Math.random()*.2,g:.35,c,a:.5})};
const chunk=(x,y,z,s)=>debr.push({x,y,z,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,vz:1.5+Math.random()*3.5,s,r:Math.random()*6,l:3+Math.random()*2});
function puff(b,n=1){const w=BT[b.k].w;for(let i=0;i<w;i++)dust(b.x+Math.random()*w,b.y+Math.random()*w,hAt(b.x,b.y)+.1,3*n)}
function crash(b){const w=BT[b.k].w,h=BT[b.k].el||1;if(BT[b.k].dig)return;for(let i=0;i<w*w*5+4;i++)chunk(b.x+Math.random()*w,b.y+Math.random()*w,hAt(b.x,b.y)+Math.random()*h,.08+Math.random()*.16);rub.push({x:b.x+w/2,y:b.y+w/2,w,l:45});dust(b.x+w/2,b.y+w/2,h/2,w*8)}
const fillM=c=>{ter[c]=0;S.mo=S.mo.filter(q=>q!==c);terD=1};
const offTop=(u,X,Y)=>{const b=elB(id(X|0,Y|0)),w=BT[b.k].w;return w>1&&Math.hypot(X-b.x-1,Y-b.y-1)>.86&&elB(id(u.x|0,u.y|0))===b};
function scan(u,r,civ){let b=null,m=r;const me=u.k&&!STRZ[u.k]&&u.k!=='treb';for(const t of S.u){if(t.q||!hos(u.o,t.o)||(t.k==='w'&&!civ)||(me&&!!t.el!==!!u.el))continue;const d=Math.hypot(t.x-u.x,t.y-u.y)*(t.k==='w'?1.5:1);if(d<m){m=d;b=t}}return b}
const top=u=>{if(!u.el)return 0;const b=elB(id(clamp(u.x|0,0,N-1),clamp(u.y|0,0,N-1)));return b?BT[b.k].el:0},rngOf=u=>UT[u.k].r+(u.el&&STRZ[u.k]?1.2+top(u)*.55:0);
function shoot(a,z,t,d,k){const B=BT[t.k],X=B?t.x+B.w/2:t.x,Y=B?t.y+B.w/2:t.y,L=Math.hypot(X-a.x,Y-a.y);shots.push({x:a.x,y:a.y,z:hAt(a.x,a.y)+z,t:t.id,d,l:0,k:k||0,s:a.k==='luk'?1:0,o:a.o,T:k?.55+L*.055:a.k==='luk'?Math.max(.18,L/11):Math.max(.12,L/24),X:X+(k?(Math.random()-.5)*.8:0),Y:Y+(k?(Math.random()-.5)*.8:0),Z:hAt(X,Y)+(B?k?1:.8:(t.el?top(t):0)+.4)});fx(k?'shot':a.k==='luk'?'luk':'bow',a.x,a.y);if(a.k!=='luk'){const D=L||1,ux=(X-a.x)/D,uy=(Y-a.y)/D,l=k?1.05:.42,h=hAt(a.x,a.y)+z;for(let i=0;i<(k?9:3);i++)parts.push({x:a.x+ux*l,y:a.y+uy*l,z:h,vx:ux*(1.2+Math.random()*(k?3:1.4))+(Math.random()-.5)*.5,vy:uy*(1.2+Math.random()*(k?3:1.4))+(Math.random()-.5)*.5,vz:.15+Math.random()*.4,l:.7+Math.random()*(k?1.3:.6),s:(k?.13:.055)+Math.random()*.05,g:k?.42:.20,c:.86,m:.98,m2:.94,a:k?.6:.5});parts.push({x:a.x+ux*l,y:a.y+uy*l,z:h,vx:0,vy:0,vz:0,l:.16,s:k?.34:.12,c:1.6,m:.66,m2:.25,a:5})}}
function boom(s){fx('fall',s.X,s.Y);for(const u of S.u)if(!u.q&&hos(s.o,u.o)&&Math.hypot(u.x-s.X,u.y-s.Y)<1.1)hurt(u,34);dust(s.X,s.Y,s.Z,14);for(let i=0;i<6;i++)chunk(s.X,s.Y,s.Z,.07+Math.random()*.1)}
let pb=5;
function soldier(u,dt){const T=UT[u.k];u.cd-=dt;u.mv=0;u.sc=(u.sc||0)-dt;
 let t=u.tg&&get(u.tg);if(u.tg&&(!t||t.q||t.dead)){t=u.gl&&get(u.gl);if(!t||t.q||t.dead){t=null;u.gl=0}u.tg=t?t.id:0;u.fc=t?1:0;u.p=[];u.blk=0}
 if(u.sc<=0){u.sc=.400+Math.random()*.200;
  if(u.k==='treb'&&u.o&&!t){let m=1e9;for(const b of S.b)if(b.o===(u.go||0)&&hos(u.o,b.o)&&(BT[b.k].el||b.k==='keep')){const d=dist(u,b);if(d<m){m=d;t=b}}if(t)u.tg=t.id}
  if(!u.mo&&u.k!=='ram'&&u.k!=='treb'){const f=scan(u,!u.o&&!u.el&&u.po===2?13:!u.o&&!u.el&&u.po===0?(STRZ[u.k]?rngOf(u):1.7):STRZ[u.k]?rngOf(u)+(u.el?0:.5):u.el?1.6:u.atk?4:5.5,u.o>0);if(f&&(!t||BT[t.k]||dist(u,t)>dist(u,f)+1)&&(!u.fc||(BT[t?.k]&&dist(u,f)<(STRZ[u.k]?6:3.200)))){u.tg=f.id;t=f;u.p=[];u.blk=0}}
  if(!t&&u.atk){let k=keepOf(u.go||0);if(!k||!hos(u.o,k.o)){const c=u.o===9?0:cel(u.o);k=c>=0?keepOf(c):null;if(k)u.go=c;else u.atk=0}if(k){u.tg=k.id;t=k}}
  if(t&&!hos(u.o,t.o)){u.tg=u.gl=0;u.fc=0;u.blk=0;t=null;u.p=[]}
  if(u.o===0&&perk('heal')&&S.b[0]&&dist(u,S.b[0])<6)u.hp=Math.min(u.mx,u.hp+1)}
 if(t&&u.el&&!u.fc&&dist(u,t)>rngOf(u)){u.tg=0;t=null}
 if(!u.o&&u.fc)u.gx=undefined;
 if(t&&!u.o&&!u.fc&&!u.el){const z=u.po??1;if((z===0&&dist(u,t)>rngOf(u)+(STRZ[u.k]?.05:.6))||(z===1&&u.gx!==undefined&&Math.hypot(u.x-u.gx,u.y-u.gy)>7)){u.tg=0;t=null;u.p=[];u.blk=0;u.gt=0;if(z)u.sc=2.5}}
 if(!u.o&&!t&&!u.p.length&&!u.mo&&u.cx===undefined&&!u.el&&u.k!=='ram'&&u.k!=='treb'){
  if(u.pat){if((u.gt=(u.gt||0)-dt)<=0){u.gt=1.5;u.pat.s^=1;const c=u.pat.s?u.pat.b:u.pat.a;u.p=path(u.x,u.y,c[0],c[1],0,0,0).p}}
  else if(u.gx===undefined||u.po===2){u.gx=u.x;u.gy=u.y}
  else if(Math.hypot(u.x-u.gx,u.y-u.gy)>1.1&&(u.gt=(u.gt||0)-dt)<=0){u.gt=3;u.p=path(u.x,u.y,u.gx,u.gy,0,0,0).p}}
 if(t&&!BT[t.k]&&t.el&&!u.el&&!STRZ[u.k]&&u.k!=='treb'){u.tg=u.gl=0;u.fc=0;t=null}
 if(t){const bl=u.blk&&bm.get(u.blk);if(u.blk&&!bl){u.blk=0;u.p=[]}const a=bl||t,L=dist(u,a);
  if(L<=rngOf(u)+(BT[a.k]?.25:0)){u.p=[];const dx=(BT[a.k]?a.x+BT[a.k].w/2:a.x)-u.x,dy=(BT[a.k]?a.y+BT[a.k].w/2:a.y)-u.y;u.fa=Math.atan2(dx,dy);if(u.cd<=0){u.cd=T.cd;u.at=Math.min(.55,T.cd*.8);const d=dmgOf(u,a);war=8;if(STRZ[u.k])shoot(u,(u.el?top(u):0)+.45,a,d);else if(u.k==='treb')shoot(u,.48,a,d,1);else{hurt(a,d);fx(BT[a.k]?'thud':'hit',u.x,u.y)}}return}
  u.rp=(u.rp||0)-dt;if((!u.p.length||(u.rp<=0&&!BT[t.k]))&&pb>0){pb--;u.rp=1.200+Math.random();const b=BT[t.k];u.p=path(u.x,u.y,b?t.x+(b.w>>1):t.x,b?t.y+(b.w>>1):t.y,u.o,b?t.id:-1,u.el?1:0).p;if(!u.p.length&&!b&&u.fc!==1){u.tg=0;u.sc=1}}}
 if(u.p.length&&ter[u.p[0]]===5&&!occ[u.p[0]]){u.fl=(u.fl||0)+dt*(u.k==='ram'||u.k==='treb'?.3:1);u.mv=0;u.at=u.at||.35;if(u.fl>4.5){u.fl=0;fillM(u.p[0]);dust(u.p[0]%N+.5,(u.p[0]/N|0)+.5,.1,6)}return}
 if(u.p.length){const q=occ[u.p[0]],b=q&&bm.get(q);if(b&&!BT[b.k].soft&&hos(u.o,b.o)){if(u.tg){u.blk=b.id;if(dist(u,b)>T.r+.2)step(u,dt,T.sp)}else u.p=[];return}if(b&&b.o===u.o&&!BT[b.k].soft&&!BT[b.k].gate&&!BT[b.k].el&&occ[id(u.x|0,u.y|0)]!==q){u.p=[];return}step(u,dt,T.sp);if(!u.p.length&&u.cx===undefined)u.mo=0}
 else if(u.cx!==undefined&&!u.tg&&!u.el){const X=u.cx,Y=u.cy,c=id(X|0,Y|0);if(Math.hypot(X-u.x,Y-u.y)>1.6||!free(c)||occ[c]||(u.ct=(u.ct||0)+dt)>2.5||idz(u,X,Y,dt,T.sp*.40)){u.cx=undefined;u.ct=0;u.mo=0}}
 else{u.mo=0;if(u.ff!==undefined&&!u.tg){u.fa=u.ff;u.ff=undefined}}}
function sim(dt){
 S.t+=dt;war=Math.max(0,war-dt);pb=5;eco(dt);zwierz(dt);if(S.panT&&S.t>S.panT){S.panT=0;addU('pan',0,HOME[0]+2.2,HOME[1]+5.1);toast('Pan wydobrzał i znów staje na czele ludzi.')}
 for(const u of S.u){if(u.q)continue;if(u.mv0)u.mv0--;u.at=Math.max(0,u.at-dt);u.ht=Math.max(0,(u.ht||0)-dt);u.k==='w'?worker(u,dt):soldier(u,dt);if(S.over)return}
 // rozpychanie
 const A=S.u;for(let i=0;i<A.length;i++)if(A[i].k!=='w')for(let j=i+1;j<A.length;j++){if(A[j].k==='w')continue;const dx=A[j].x-A[i].x,dy=A[j].y-A[i].y,d=dx*dx+dy*dy;if(d<.150){const q=Math.sqrt(d)||.01,m=(.387-q)*.10,ux=d?dx/q:.7,uy=d?dy/q:.7;for(const[u,s]of[[A[i],-1],[A[j],1]]){const X=u.x+ux*m*s,Y=u.y+uy*m*s;if(inb(X|0,Y|0)&&(u.el?elB(id(X|0,Y|0)):free(id(X|0,Y|0))||occ[id(X|0,Y|0)]===occ[id(u.x|0,u.y|0)])&&!(u.el&&offTop(u,X,Y))){u.x=X;u.y=Y}}}}
 if(S.u.some(u=>u.q)){S.u=S.u.filter(u=>{if(u.q)um.delete(u.id);return!u.q});sel=sel.filter(i=>um.has(i))}
 for(const b of S.b){b.ht=Math.max(0,(b.ht||0)-dt);const d=b.k==='keep'?{rng:5.500,dmg:7,cd:1.300}:0;if(!d||b.pr<1)continue;b.cd-=dt;if(b.cd<=0){const w=BT[b.k].w/2,f=scan({x:b.x+w,y:b.y+w,o:b.o},d.rng);if(f){b.cd=d.cd;shoot({x:b.x+w+.8,y:b.y+w-.8,o:b.o},1.2,f,d.dmg*(b.o===0&&P.heir==='jagna'?1.250:1));war=8}else b.cd=.300}}
 for(const s of shots){s.l+=dt;if(s.l>=s.T&&!s.e){s.e=1;const t=get(s.t);if(t&&!t.q&&!t.dead&&(!s.k||BT[t.k]||Math.hypot(t.x-s.X,t.y-s.Y)<1.2))hurt(t,s.d);if(s.k)boom(s)}}shots=shots.filter(s=>!s.e);if(S.over)return;
 // rywale
 for(const o in S.tru||{})if(S.t>S.tru[o]){delete S.tru[o];if(rel(o)===0){S.rel[o]=-1;toast(`Rozejm wygasł. ${lord(o).n} znów ostrzy miecze.`,1)}}
 for(const r of S.riv){if(!r.al)continue;const k=S.b.find(b=>b.k==='keep'&&b.o===r.o),mine=S.u.filter(u=>u.o===r.o&&!u.atk&&!u.hold&&u.k!=='pan');r.tr-=dt;r.wv-=dt;
  if(r.tr<=0){r.tr=(17-r.lv*2)/S.df;if(mine.length<8+r.lv*3+r.n)addU(({st:['horse','horse','luk','spear','horse','sword','luk'],ze:['sword','sword','bow','spear','sword','horse','ram'],po:['sword','spear','sword','sword','bow','spear','ram'],le:['luk','luk','spear','bow','sword','horse','spear'],sz:['spear','luk','spear','sword','bow',r.lv>1?'horse':'spear',r.n?'ram':'spear']}[lord(r.o).ku])[Math.random()*7|0],r.o,k.x+4.500,k.y+4.500);for(const b of S.b)if(b.o===r.o&&b.hp<b.mx)b.hp=Math.min(b.mx,b.hp+b.mx*.020)}
  if(r.wv<=0){r.n++;r.wv=(165-r.lv*8)/S.df;const go=mine.slice(0,Math.min(mine.length-2,3+r.n*2)),c=cel(r.o);if(go.length&&c>=0){for(const u of go){u.atk=1;u.go=c;u.tg=0}if(r.n>1)addU('ram',r.o,k.x+4.5,k.y+5,{atk:1,go:c});if(r.n>1&&r.lv>1)addU('treb',r.o,k.x+5.2,k.y+5,{atk:1,go:c});if(c===0){talk(r.o,r.n%2);fx('rog')}else if(rel(r.o)>0)toast(`${lord(r.o).n}: „Ruszamy na ${lord(c).n}!”`)}}}
 const R=S.raid;if(R){if(R.i<(R.max||99)&&(R.nx-=dt)<=0){R.i++;R.nx=R.iv;const n=Math.round((R.n+R.g*(R.i-1))*S.df),e=MP.n==='Dolina Olszy'?[[4,42],[42,4],[26,26]][R.i%3].map(v=>Math.round(v*KM)):[[3,30],[30,3],[4,4]][R.i%3].map(v=>Math.round(v*KM));for(let i=0;i<n;i++)addU(i%4===1?(i%8===1?'luk':'bow'):i%5===4&&R.i>1?'sword':'spear',9,e[0]+i%4*.6+.3,e[1]+(i/4|0)*.6+.3,{atk:1,w:R.i});if(R.ram&&R.i>1)for(let i=0;i<R.i>>1;i++)addU(i%2?'treb':'ram',9,e[0]+1+i*.6,e[1]+2,{atk:1,w:R.i});toast(`Najazd ${R.i}! Rogi na północy.`,1);fx('horn');say('Panie, nadciągają wrogowie!')}
  if(R.i>S.won&&!S.u.some(u=>u.o===9)){S.won=R.i;S.res.gold+=20+R.i*8;toast('Najazd odparty! Łup trafia do skarbca.');fx('win')}}
 check()}
const obst=o=>{const[t,k,n]=o;return t==='b'?[`${BT[k].n}: `,cnt(k),n]:t==='r'?[`${RES[k]}: `,Math.floor(S.res[k]),n]:t==='p'?['Poddani: ',S.pop,k]:t==='w'?['Odparte najazdy: ',S.won,k]:[`Zburz dwór: ${lord(k).n} `,S.riv.find(r=>r.o===k)?.al&&!(S.cfg.m==null&&rel(k)>0)?0:1,1]};
const obs=()=>S.cfg.m!=null?MIS[S.cfg.m].ob:S.riv.filter(r=>!(S.cfg.al||[]).includes(r.o)).map(r=>['k',r.o]);
let chk=0;function check(){if(++chk%10||S.t<2)return;if(obs().every(o=>{const[,a,b]=obst(o);return a>=b}))return end(true);const l=S.cfg.lim;if(l&&S.t>l*SLEN)end(false,'Minęło półtora roku, a kiesa wciąż za lekka.')}
function end(w,why){if(S.over)return;S.over=1;paused=true;store('-s5',null);fx(w?'win':'lose');const m=S.cfg.m;let h='';
 if(w){let st=1+(S.mood>=60)+(S.b[0].hp>S.b[0].mx*.9);if(m!=null){const old=P.best[m]||0,gain=Math.max(0,st-old);P.best[m]=Math.max(old,st);P.seeds+=gain;P.done=Math.max(P.done,m+1);h=`<p>Zebrane nasiona: <b>${st} z 3</b>${gain<st?` (nowych: ${gain})`:''}</p><ul><li>zwycięstwo</li><li>nastrój ludu co najmniej 60${S.mood>=60?'':' – tym razem nie'}</li><li>dwór prawie nietknięty${S.b[0].hp>S.b[0].mx*.9?'':' – tym razem nie'}</li></ul>`}saveP()}
 modal(`<img class="lg" src="logo-28.webp" alt="Szlacheckie nasienie"><h2>${w?'Zwycięstwo rodu':'Ród upada'}</h2><p>${w?(m===MIS.length-1?'Dolina ma jednego pana, a dąb nad dworem szumi twoim imieniem.':'Kroniki zapiszą ten dzień zielonym atramentem.'):why||'Dwór spłonął. Ale korzeń przetrwał, więc spróbuj raz jeszcze.'}</p>${h}`,[w&&m!=null&&m<MIS.length-1&&['Następna misja',()=>play(m+1),'p'],[w?'Zagraj jeszcze raz':'Spróbuj ponownie',()=>start(S.cfg),w?'':'p'],m!=null&&['Drzewo rodu',()=>{home();oak()}],['Menu główne',home]])}
const play=m=>{const q=MIS[m];start({m,seed:q.seed,fo:q.fo,L:q.L,map:q.map,al:q.al,st:q.st,raid:q.raid,lim:q.lim,df:[.75,1,1.300][P.diff??1]})};


/* ---------- scena 3D ---------- */
const SE=[{sun:[2.5,2.05,1.5],aS:[.42,.50,.62],aG:[.17,.16,.11],fC:[.56,.60,.62],sk:[.36,.43,.50],gT:[.86,.86,.66],lf:[.33,.43,.20],sn:0,bare:1,d:[.62,.55,.30]},{sun:[3.0,2.4,1.65],aS:[.41,.49,.61],aG:[.19,.17,.11],fC:[.60,.60,.56],sk:[.34,.42,.52],gT:[.90,.82,.60],lf:[.27,.34,.155],sn:0,bare:1,d:[.66,.56,.18]},{sun:[2.9,1.9,1.05],aS:[.43,.46,.55],aG:[.20,.15,.09],fC:[.60,.54,.47],sk:[.40,.42,.46],gT:[.96,.76,.46],lf:[.8,.38,.10],sn:0,bare:.72,d:[.76,.38,.32]},{sun:[1.7,1.55,1.45],aS:[.44,.50,.62],aG:[.30,.33,.38],fC:[.66,.69,.73],sk:[.52,.57,.63],gT:[.8,.74,.55],lf:[.5,.4,.2],sn:1,bare:.05,d:[.68,.45,.42]}];
let sea=SE[0];
function season(dt){const t=SE[seas()];if(!seaV)seaV=JSON.parse(JSON.stringify(t));const k=Math.min(1,dt*(seaV.go?.09*Math.max(1,speed):.09)),L=(a,b)=>Array.isArray(a)?a.map((v,i)=>lerp(v,b[i],k)):lerp(a,b,k);for(const q in t)seaV[q]=L(seaV[q],t[q]);sea=seaV}
let nis=0,NIS=1;// 1: pełna wysokość, .07: obniżona zabudowa
const kindT=(x,y)=>{const q=hash(x,y),n=noise(x*.13,y*.13+40);return n>.55?3+(q>.5):q<.4?0:q<.75?1:2};
const smoke=(x,y,z,k,c=.55,a=.3,s=.12)=>{for(let i=0;i<4;i++){const t=(vt*.22+i/4+k)%1;E.puff(x+t*t*1.0+Math.sin(t*6+k*9)*.06,z+t*1.5,y+t*.35,s+t*.32,c,c,c*1.02,(1-t)*a*Math.min(1,t*6))}};
const quadM=(x,y,w,z,c)=>E.kwadrat([[x+.04,z||0,y+.04],[x+w-.04,z||0,y+.04],[x+w-.04,z||0,y+w-.04],[x+.04,z||0,y+w-.04]],c),ringM=(x,y,z,r,c,t=.05,n=18)=>{for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+1)/n*PI*2,p=(q,R)=>{const X=x+Math.cos(q)*R,Y=y+Math.sin(q)*R;return[X,z||0,Y]};const A=p(a,r-t),B=p(b,r-t),C=p(b,r),D=p(a,r);E.kwadrat([A,B,C,D],c)}};
// krok wynika z przebytej drogi; gdy postać staje, dostawia nogę
function krok(u,dt,L){const X=u.kx??u.x,Y=u.ky??u.y,d=Math.hypot(u.x-X,u.y-Y);u.kx=u.x;u.ky=u.y;if(d>1.2||!dt)return u.kr||0;const v=d/dt,c=v>.05?1:0;u.am=(u.am||0)+(c-(u.am||0))*Math.min(1,dt*(c?13:9));if(!c&&u.am<.03){u.am=0;u.kr=(u.id||0)%2?PI/2:PI*1.5}u.kr=((u.kr||0)+d*L)%(PI*2);return u.kr}
const KL_=16.11,AM=u=>1+.4*Math.min(.999,u.am||0),cios_=c=>c<.70?(c=c/.70,c*c*(3-2*c)):Math.max(0,1-(c-.70)/.16);
// 6: ułożenie ładunku; praca narzędziem zakodowana jako 3+faza
const praca=u=>u.sw>0&&!u.mv?3+cios_(u.sw)*.98:0;
let KMV=0,vl=0;const CH=new Map(),rytm=(q,k)=>{const i=Math.floor(q),f=(q-i)/k;return i+(f<1?f*f*(3-2*f):1)};
function chod(key,x,y,dt,L){let c=CH.get(key);if(!c)CH.set(key,c={kx:x,ky:y,kr:0,fa:0,mv:0,st:hash(key.length*7+(CH.size%31),5)*4});const dx=x-c.kx,dy=y-c.ky,d=Math.hypot(dx,dy);if(d>.0012&&d<1){const q=Math.atan2(dx,dy)-c.fa;c.fa+=Math.atan2(Math.sin(q),Math.cos(q))*Math.min(1,dt*7)}if(key[0]==='l'){c.x=x;c.y=y;krok(c,dt,L);return c}
 c.kx=x;c.ky=y;if(!dt)return c;const v=d<1?d/dt:0;if(v>.012){c.st=0;c.kr=(c.kr+d*L)%(PI*2)}else c.st+=dt;const cel=c.st<.12?1:c.st<.9?0:(c.st%9<6.4?-1:0);c.mv+=(cel-c.mv)*Math.min(1,dt*(cel<0||c.mv<0?1.7:6));if(Math.abs(c.mv)<.003)c.mv=0;return c}
/* ---------- malowany widok ---------- */
const DR=new Map();let drS=null; // wydeptane drogi od budynków do składu
function drogi(){if(drS!==S){drS=S;DR.clear()}if(!running)return;let ile=0;const zyje=new Set();for(const b of S.b){const T=BT[b.k];if(T.line||T.dig||T.gate||T.el||b.k==='keep'||b.k==='linden'||b.pr<1&&!b.id)continue;zyje.add(b.id);if(DR.has(b.id)||ile>7)continue;const kp=keepOf(b.o);if(!kp){DR.set(b.id,[]);continue}ile++;const sx=clamp(b.x+(T.w>>1),0,N-1),sy=clamp(b.y+T.w,0,N-1),r=path(sx+.5,sy+.5,kp.x+1,kp.y+3,b.o,b.id);DR.set(b.id,r.p)}
 for(const r of S.riv||[]){const k='r'+r.o;zyje.add(k);if(!DR.has(k)&&ile<9){ile++;const q=path(HOME[0]+1.5,HOME[1]+4.5,FP[r.o][0]+1,FP[r.o][1]+9,0,0);DR.set(k,q.p)}}
 if(!DR.has('g')){DR.set('g',path(HOME[0]+1.5,HOME[1]+4.5,HOME[0]>N/2?3:N-4,HOME[1]+9,0,0).p)}zyje.add('g');for(const k of DR.keys())if(!zyje.has(k))DR.delete(k);if(ile>7)drT=1}
let drT=0,drC=null;
// jeden kanwas: czerwony to błoto drogi, zielony to koleiny
function rysDrogi(){const g=E.MG,Z=N+g*2,q=12;if(!drC){drC=document.createElement('canvas');drC.width=drC.height=Z*q}const x=drC.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,Z*q,Z*q);x.setTransform(q,0,0,q,g*q,g*q);x.globalCompositeOperation='lighter';x.lineCap=x.lineJoin='round';
 const L=[];for(const P of DR.values()){if(P.length<2)continue;let p=P.map((c,i)=>{const X=c%N,Y=c/N|0;return[X+.5+(noise(X*.45+3,Y*.45)-.5)*.55,Y+.5+(noise(X*.45,Y*.45+9)-.5)*.55]});for(let k=0;k<2;k++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(p[p.length-1]);p=o}L.push(p)}
 const kr=(w,c,f=0)=>{x.lineWidth=w;x.strokeStyle=c;for(const p of L){x.beginPath();p.forEach((a,i)=>{const b=p[Math.min(i+1,p.length-1)],d=p[Math.max(i-1,0)],dx=b[0]-d[0],dy=b[1]-d[1],l=Math.hypot(dx,dy)||1,X=a[0]-dy/l*f,Y=a[1]+dx/l*f;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}};
 kr(2.05,'#3c0000');kr(1.55,'#460000');kr(1.1,'#500000');x.globalCompositeOperation='lighten';for(let i=0;i<24;i++)kr(2*(1-i/24),`rgb(0,${(i+1)*10},0)`);E.drogi(drC)}
function buildTer(){terD=0;drogi();const g=E.MG,Z=N+g*2,d=new Uint8Array(Z*Z*4),M=new Float32Array(Z*Z),R=new Float32Array(Z*Z),A=new Float32Array(Z*Z),at=(x,y)=>(y+g)*Z+x+g,mx=(F,x,y,v)=>{if(x<-g||y<-g||x>=N+g||y>=N+g)return;const i=at(x,y);if(F[i]<v)F[i]=v};
 for(const b of S.b){const T=BT[b.k],w=T.w;if(T.dig||b.k==='bridge')continue;const v=b.k==='keep'?.80:T.line?.46:T.soft||b.k==='shrine'?.34:.60;for(let j=-1;j<=w;j++)for(let i=-1;i<=w;i++){const inn=i>=0&&j>=0&&i<w&&j<w;mx(M,b.x+i,b.y+j,inn?v:v*.50)}if(b.k==='keep')for(let j=-2;j<8;j++)for(let i=-2;i<7;i++)mx(M,b.x+i,b.y+j,.70-Math.hypot(i-1.5,j-4.2)*.105)}
 rysDrogi();DRX=new Set([...DR.values()].flat());
 for(let c=0;c<N*N;c++){const t=ter[c],x=c%N,y=c/N|0;if(t===2)mx(M,x,y,.8);else if(t===3||t===4){mx(A,x,y,.85);mx(M,x,y,.55)}}
 for(let y=-g;y<N+g;y++)for(let x=-g;x<N+g;x++){const i=at(x,y),r=rivr(x+.5,y+.5);let w=clamp((2.75-r)/1.7,0,1);if(inb(x,y)){const t=ter[id(x,y)];if(t===5)w=Math.max(w,.86);else if(t===2)w=Math.min(w,.60);else if(t===1)w=Math.max(w,.66)}{const e=.35,gx=rivr(x+.5+e,y+.5)-rivr(x+.5-e,y+.5),gy=rivr(x+.5,y+.5+e)-rivr(x+.5,y+.5-e),bx=MP.fl[0],by=MP.fl[1];let a=Math.atan2(gx,-gy)-Math.atan2(by,bx);while(a>PI/2)a-=PI;while(a<-PI/2)a+=PI;R[i]=Math.hypot(gx,gy)>.02?a/PI+.5:.5}d[i*4]=M[i]*255;d[i*4+1]=w*255;d[i*4+2]=R[i]*255;d[i*4+3]=A[i]*250}
 E.teren(d,Z);if(!OUTT.length||OUTT.z!==S.cfg.seed+(S.cfg.map||'')){OUTT=[];OUTT.z=S.cfg.seed+(S.cfg.map||'');for(let i=0;i<2600;i++){const x=-23+hash(i,91)*(N+46),y=-23+hash(i,92)*(N+46);if((x>-.6&&y>-.6&&x<N+.6&&y<N+.6)||rivr(x,y)<3.2||noise(x*.10+4,y*.10)<.36)continue;OUTT.push([x,0,y,hash(i,3),hash(i,4)>.42?3+(i&1):i%3])}}if(drT){drT=0;terD=1}}
const hAt=()=>0;
const LUDZ=['','kuna','ortruna','tur','ataman','ulryk','sigvard','gintar'],PRAWO=new Set(['luk','spear','bow','kamien','lowca','gosc1','kon','wolp','cow','sheep','pig','hen','pan','kup1','gornik','rolnik','rolnik0','sadow','bez2']);
const RECE={spear:.25,bow:.35,rolnik:.45,rolnik0:.45,drwal:.5,drwal0:.6,lowca:.45,kup2:.2,sadow:.4,gornik:.6,pogan:.6,kamien:.9};
const hexR=h=>[1,3,5].map(k=>parseInt(h.substr(k,2),16)/255),TK=new Map();
const barwa=o=>{if(!o||o===9)return;const h=lord(o).h.a;let t=TK.get(h);if(!t)TK.set(h,t=[...hexR(h),.92]);return t};
const KONT={g2:[.18,.28,.52,1],g3:[.16,.36,.22,1],g4:[.46,.30,.14,1],g5:[.34,.18,.42,1],g6:[.30,.31,.33,1]};
const bieg=()=>Math.round((cam.yaw-PI/4)/(PI/2))&1;
// kierunek patrzenia na ekranie i wybór strony obrazka; m pamięta ostatnią stronę
function lud(n,x,y,z,fa,o={},m){KT.push([n,x,y,z]);const a=Math.sin(fa),b=Math.cos(fa),vx=a*E.cam.c-b*E.cam.s,vy=a*E.cam.s+b*E.cam.c;if(E.meta[n].w){const s0=PRAWO.has(n)?1:-1,V=m||{};if(V.dr_===undefined)V.dr_=vx<0?-1:1;else if(Math.abs(vx)>.2)V.dr_=vx<0?-1:1;if(V.tl_===undefined)V.tl_=vy<-.4?1:0;else if(vy<-.62)V.tl_=1;else if(vy>-.36)V.tl_=0;V.sl=V.dr_;
  // obrót: najpierw malowany przód mija środek, potem przechodzi na drugą stronę; na plecy bryła obraca się przez bok
  const tm=V.dr_===s0?1:-1,tq=V.tl_?PI:0;if(V.mi_===undefined){V.mi_=tm;V.kq_=tq;V.kz_=0}const st=Math.min(.12,Math.max(0,vt-(V.kt_??vt)))*11;V.kt_=vt;if(V.mi_!==tm){if(V.kq_>1.6)V.mi_=tm;else if((V.kz_+=st*.6)>=.30)V.mi_=tm}else V.kz_=Math.max(0,V.kz_-st*.6);V.kq_+=Math.max(-st,Math.min(st,tq-V.kq_));
  return E.lalka(n,x,y,z||0,{...o,vx,vy,mi:V.mi_,q0:V.kq_>3.1?PI:V.kq_-V.kz_*s0})}const P=PRAWO.has(n);let s=m&&m.sl||(vx<0?-1:1);if(Math.abs(vx)>.22)s=vx>0?1:-1;let t=m?m.ty||0:vy<-.3?1:0;if(vy<-.42)t=1;else if(vy>-.22)t=0;if(m){m.sl=s;m.ty=t}
 const ta=(o.ta||0)*(P?1:-1);let wf=.70+.30*clamp(Math.abs(vx)/.6,0,1),se=s;if(m){if(m.sv===undefined)m.sv=s;if(m.sv!==s){m.sv=s;m.st0=vt}const q=(vt-(m.st0??-9))/.26;if(q<1){wf*=Math.max(.52,Math.abs(1-2*q));if(q<.5)se=-s}}
 return E.lalka(n,x,y,z||0,{...o,f:(se>0)!==P,b:!!t,vx,vy,ta,wf})}
const zam=at=>at>2.5?(at-3)*.62-.14:at*.42;
const CIEN=.9,CU={ci:CIEN};
function drzewo(x,y,q,k,s=1){if(!E.wid(x,y,1.6))return;const n=k<2?'oak':k===2?'birch':'spr',z=s*(.78+hash(x*31|0,y*17|0)*.40),h=hash(y*23|0,x*13|0),f=q>.5,sy=NIS<1?Math.max(.12,NIS):1,w=Math.sin(vt*.9+x*1.7+y)*1.3*E.cam.U*z,sn=sea.sn;
 if(n==='spr'){E.sp(n,x,y,0,{s:z,f,w,sy,ci:CIEN*(sy<.5?.3:1),sn,c:[.90+h*.14,.92+h*.1,.90+h*.1]});return}
 const li=clamp(sea.bare*1.5-.08,0,1),au=clamp((sea.lf[0]-.36)/.36,0,1),c=[.90+h*.16,.91+h*.12,.90];if(li<.96)E.sp(n==='oak'?'oakz':'birchz',x,y,0,{s:z*.96,f,sy,ci:.45*(1-li),a:Math.min(1,(1-li)*1.7)});if(li>.04)E.sp(n,x,y,0,{s:z,f,w,sy,a:li,ci:CIEN*li*(sy<.5?.3:1),je:au>.03?au*.74+h*.17:0,c,sn:sn*.7})}
const DYMY=ATLAS.dym,kom=(b,i=0)=>{const w=BT[b.k].w,q=((DYMY[wid_(b)]||DYMY[b.k])||[])[i];if(!q)return null;const fl=obr_(b)?-1:1,dx=q[0]*fl*E.cam.U/E.cam.K,dy=-(q[1]+w*32*E.cam.r*2+6)/E.VZ;return[b.x+w/2+dx*E.cam.c,b.y+w/2-dx*E.cam.s,dy]};
// strona budynku zwrócona do widza: 0 przód, 1 przód z drugiego boku, 2 tył, 3 tył z drugiego boku
const cwi=()=>Math.round((Math.atan2(E.cam.s,E.cam.c)-PI/4)/(PI/2))&3,stro=b=>((b.r||0)+cwi())&3,obr_=b=>!!(stro(b)&1);
const wid_=b=>{const S_=E.at.s,k=b.k,v=stro(b);return v===0?k:v===1?(S_[k+'_c']?k+'_c':k):v===2?(S_[k+'_t']?k+'_t':k):S_[k+'_u']?k+'_u':S_[k+'_t']?k+'_t':k};
const KIER=[[-1,0],[0,-1],[0,1],[1,0]];// kolejno krawędzie: lewa górna, prawa górna, lewa dolna, prawa dolna przy obrocie wyjściowym
function kraw4(){return KIER.map(([i,j])=>{const sx=i*E.cam.c-j*E.cam.s,sy=i*E.cam.s+j*E.cam.c;return[i,j,(sy<0?0:2)+(sx<0?0:1)]})}
/* budowa: najpierw zrąb w żerdziach, potem rusztowanie z płótnem, nad płótnem wyrasta dach, na koniec płótno opada */
const RUSZ={tower:'rd',sqt:'rd',keep:'re',kam:'rb',gate:'rb',mill:'rb'},RUS_=k=>k==='tower'||k==='sqt'?.74:k==='keep'?1:BT[k].w>1?.96:1,rusz_=k=>RUSZ[k]||(BT[k].w>1?'rc':'ra');
function budowa(b,x,y,o){const k=b.k,w=BT[k].w,pr=b.pr,n=rusz_(k),l=(a,z)=>clamp((pr-a)/(z-a),0,1),dy=w*32*E.cam.r*2+3,ry=E.cam.r/.5,Q={...o,s:RUS_(k),dy:dy*(RUS_(k)<.9?.80:1),sn:sea.sn*.4,ci:0},e1=l(0,.05),e2=l(.20,.28),e3=l(.52,.60),bd=l(.54,.66);
 if(e2<1)E.sp(n+1,x,y,0,{...Q,a:e1,k:.02});if(e2>0&&e3<1)E.sp(n+2,x,y,0,{...Q,a:e2,k:.03});if(bd>0)budynek({...b,pr:1},x,y,{...o,a:bd});if(e3>0)E.sp(n+3,x,y,0,{...Q,a:e3,k:w*.55});
 if(b.id&&k!=='wall')for(const[i,q,p]of[[0,-.62,.50],[1,.66,.44]]){const X=x+q*w*E.cam.c+p*w*E.cam.s+.35*E.cam.s,Y=y-q*w*E.cam.s+p*w*E.cam.c+.35*E.cam.c,c=(vt*(1.05+i*.13)+b.id*.37+i*.5)%1,ud=c<.45?Math.sin(c/.45*PI/2):c<.6?1-(c-.45)/.15:0,m=b['_m'+i]||(b['_m'+i]={});lud(i?'kowal':'kamien',X,Y,0,Math.atan2(E.cam.c*(i?-1:1)-E.cam.s*.25,-E.cam.s*(i?-1:1)-E.cam.c*.25),{am:0,ud,ta:-ud*.05,k:w*.6},m);if(c>.6&&c<.64&&Math.random()<.5)parts.push({x:X-E.cam.s*.2,y:Y-E.cam.c*.2,z:.35,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,vz:.5,l:.45,s:.03,g:1.4,c:.80,m:.66,m2:.42,a:.8})}}
function budynek(b,x,y,o){if(b.pr<1&&!BT[b.k].dig&&b.k!=='pal'&&b.k!=='linden'&&b.k!=='bridge')return budowa(b,x,y,o);const k=b.k,w=BT[k].w,pr=b.pr<1?b.pr:1,dol=w*32*E.cam.r*2+6,sy=NIS<1?Math.max(.18,NIS):1;const O={dy:dol,sn:sea.sn*.98,f:obr_(b),sy,...o};if(pr<1){O.a=(o.a??1)*clamp(pr*1.6,0,1);O.sy=sy*(.55+.45*pr)}
 if(k==='wall'){const e=kraw4(),m=(i,j)=>{const q=cellB(b.x+i,b.y+j);return q&&(BT[q.k].el||q.k==='gate')&&q.o===b.o};O.f=0;O.dy=32*E.cam.r*2;E.sp('mur',x,y,0,O);if(pr>=1&&sy>.6)for(const[i,j,n]of e)if(!m(i,j))E.sp('bl'+n,x,y,0,{...O,k:n<2?.02:.40});return}
 if(k==='pal'){const L=[];for(const[i,j]of KIER){const q=cellB(b.x+i,b.y+j);if(q&&q.o===b.o&&(BT[q.k].line||q.k==='gate'||BT[q.k].el)&&!BT[q.k].dig)L.push([i,j])}if(!L.length)L.push([1,0],[-1,0]);if(L.length===1)L.push(L[0].map(v=>-v*.5));let c=0;const st=(X,Y)=>{const h=hash(b.x*9+c,b.y*7+c++);E.sp('pal'+(1+(h*3|0)),X,Y,0,{...O,f:0,dy:2,s:.94+h*.14,ci:.5})};st(x,y);for(const[i,j]of L)for(const t of[.125,.25,.375,.5])st(x+i*t,y+j*t);return}
 if(k==='gate'||k==='bridge'){let ax;if(k==='gate'){const t=(i,j)=>{const q=cellB(b.x+i,b.y+j);return q&&q.k!=='bridge'&&(BT[q.k].el||BT[q.k].line)};ax=t(0,1)||t(0,-1)?[0,1]:[1,0]}else ax=watr(b.x+1,b.y)&&watr(b.x-1,b.y)?[0,1]:[1,0];const sx=ax[0]*E.cam.c-ax[1]*E.cam.s,sv=ax[0]*E.cam.s+ax[1]*E.cam.c,pn=sx*sv<0;O.f=k==='gate'?!pn:pn;O.dy=dol+(k==='gate'?10:14);O.k=k==='bridge'?-.5:0;{const t=[Math.abs(ax[1]),Math.abs(ax[0])],od=((b.r||0)>>1)&1;const prz=(t[0]*E.cam.s+t[1]*E.cam.c>0)!==!!od;E.sp(k==='gate'&&!prz?'gate_t':k,x,y,0,O);if(k==='gate')E.sp('gate_p',x,y,0,{...O,k:.62,ci:0})}return}
 if(k==='linden'){const au=clamp((sea.lf[0]-.36)/.36,0,1),li=clamp(sea.bare*1.5-.08,0,1);if(li<.96)E.sp('oakz',x,y,0,{...O,dy:8,f:0,s:1.15,a:(o.a??1)*(1-li),ci:.4});if(li>.04)E.sp('linden',x,y,0,{...O,dy:8,a:(o.a??1)*li,je:au>.03?au*.82+.1:0,w:Math.sin(vt*.8+x)*1.3*E.cam.U,ci:.8});return}
 if(['tower','sqt','mill','shrine','kam'].includes(k))O.ci=.75*(sy<.5?.2:1);
 if(k==='orch'||k==='farm')O.je=k==='orch'?clamp((sea.lf[0]-.36)/.36,0,1)*.6:0;
 const tyl=stro(b)>1;E.sp(wid_(b),x,y,0,O);if(k==='orch'&&(O.sn||0)>.12&&pr>=1){const z=clamp((O.sn-.12)/.5,0,1);ATLAS.sad.forEach((q,i)=>E.sp('oakz',x,y,0,{dx:q[0]*(O.f?-1:1),dy:(O.dy||0)+q[1],s:(.50+(i*7%4)*.03)*(O.s||1),f:i&1,a:z*(o.a??1),k:(O.k||0)+.002*(i+1),sn:O.sn,ci:.35*z}))}if(E.at.s[k+'_p'])E.sp(k+'_p',x,y,0,{...O,k:.98,ci:0});if(k==='mill'&&pr>=1)E.skrzydla(x,y,-dol/E.VZ,vt*(b.on===false?.05:.85),{f:O.f,a:O.a,c:O.c,sy,tyl,k:tyl?-.02:.02});}
const krok2=(x0,y0,q,l)=>[x0+q*E.cam.c*l,y0-q*E.cam.s*l];
const DOMY=new Set(['house','dom2','dom3','lowc','farm','inn','dwk','kam']);
const wolne=(x,y)=>{if(!inb(x|0,y|0))return 0;const c=id(x|0,y|0);return!occ[c]&&!ter[c]&&!S.tr[c]};
function ozdoby(b,x,y,w){const k=b.k,U=E.cam.K,C0=Math.SQRT1_2,PF=cwi()&1,p=(q,r)=>[x+(q+r)*C0,y+(r-q)*C0],sn=sea.sn*.95;if(NIS<.5||b.pr<1)return;
 if(DOMY.has(k)){const h=b.id*7%5,d=w*.71;for(const[q,r,n,f]of[[d+.30,.02,'plot',0],[-d-.30,.02,'plot',1],[d*.55+.62,-d*.5-.52,'plot2',1]]){if(n==='plot2'&&h<2||n==='plot'&&f&&h===3||k==='farm'&&n==='plot'&&!f)continue;const z=p(q,r);if(wolne(z[0],z[1])&&!DRX.has(id(z[0]|0,z[1]|0))){const fz=!!(f^PF);E.plotek(n,z[0],z[1],{f:fz,dy:14,sn,s:.92})}}}
 if(k==='wood'){const z=p(-1.05,.15);if(wolne(z[0],z[1]))E.sp('sagi',z[0],z[1],0,{f:!!PF,dy:16,sn,s:.86})}
 if(k==='keep'&&b.o===0){const z=p(-2.55,1.15);if(wolne(z[0],z[1]))E.sp('studnia',z[0],z[1],0,{dy:10,sn,ci:.4})}}
let DRX=new Set();
function zwier(n,key,x,y,dt,L){const w=chod(key,x,y,dt,L);lud(n,x,y,0,w.fa,{ph:w.kr,am:Math.max(0,w.mv),D:6.283/L,ta:w.mv<0?-w.mv*.05:0},w)}
function wozak(u,dt){const w=chod('w'+u.id,u.x,u.y,dt,13),fa=w.fa,hx=u.x-Math.sin(fa)*.30,hy=u.y-Math.cos(fa)*.30,L=.52;if(u.sx===undefined||Math.hypot(u.sx-hx,u.sy-hy)>2){u.sx=hx-Math.sin(fa)*L;u.sy=hy-Math.cos(fa)*L}const dx=hx-u.sx,dy=hy-u.sy,d=Math.hypot(dx,dy)||1;if(d>L){u.sx=hx-dx/d*L;u.sy=hy-dy/d*L}
 E.sp('deski',u.sx,u.sy,0,{s:1.02,dy:5,f:(w.sl||1)<0,c:[.80,.72,.62],ci:.4});if(u.car)E.sp('bloki',u.sx,u.sy,0,{s:.66+.1*(u.il||1),dy:-5,k:.01});
 {const c=Math.cos(fa),s=Math.sin(fa),sl=Math.atan2(hx-u.sx,hy-u.sy),c2=Math.cos(sl),s2=Math.sin(sl);for(const e of[-1,1])E.lina([u.x+s*.40+c*.13*e,u.y+c*.40-s*.13*e,.74+.01*e],[u.sx+s2*.26+c2*.15*e,u.sy+c2*.26-s2*.15*e,.16],.05,e<0?-.12:.16)}
 lud('wolp',u.x,u.y,0,fa,{ph:w.kr,am:Math.max(0,w.mv),D:6.283/13},w);
 const px=u.x+Math.cos(fa)*.34-Math.sin(fa)*.12,py=u.y-Math.sin(fa)*.34-Math.cos(fa)*.12,q=u.pp||(u.pp={x:px,y:py,id:u.id});q.x+=(px-q.x)*Math.min(1,dt*5);q.y+=(py-q.y)*Math.min(1,dt*5);const kr=krok(q,dt,KL_);lud('pogan',q.x,q.y,0,fa,{ph:kr,am:q.am||0},q)}
let OGN=null,ognT=-9;function ognisko(kp,dt){if(vt-ognT>3){ognT=vt;OGN=null;for(const[dx,dy]of[[1.5,4.9],[3.9,3.9],[-.9,4.9],[4.4,1.5],[-1.4,1.5],[1.5,6.2],[1.5,-1.6]]){let ok=1;for(let j=-1;j<2&&ok;j++)for(let i=-1;i<2;i++){const X=kp.x+dx+i*.8|0,Y=kp.y+dy+j*.8|0;if(!inb(X,Y)||occ[id(X,Y)]||ter[id(X,Y)]||S.tr[id(X,Y)]){ok=0;break}}if(ok){OGN=[kp.x+dx,kp.y+dy];break}}}
 if(!OGN)return 0;const[X,Y]=OGN;if(!E.wid(X,Y,2))return clamp(idle(),0,6);E.sp('ognisko',X,Y,0,{sn:0});{const q=vt*11,i=q|0,a=q-i;E.puff(X,.12,Y,.66,.95,.42,.12,.13+.02*Math.sin(vt*7),-.03);E.sp('ogien'+i%12,X,Y,0,{dy:-4,s:.92,k:.004,ci:0});for(let i=0;i<5;i++){const t=(vt*.5+i*.21)%1,c=krok2(X,Y,Math.sin(i*2.4+vt)*.12*(.3+t),1);E.puff(c[0],.35+t*1.1,c[1],.012,1,.62,.20,(1-t)*.9,.05)}}smoke(X,Y,.6,.3,.72,.16,.06);
 const n=clamp(idle(),0,6);for(let i=0;i<n;i++){const a=[.2,1.35,2.3,3.5,4.4,5.5][i]+hash(i,3)*.35,Q=.78+hash(i,9)*.16,x=X+Math.sin(a)*Q,y=Y+Math.cos(a)*Q,nm=['bez1','gosc1','bez2','pogan','gosc2','kup2'][i],m={};lud(nm,x,y,0,a+PI,{am:0,ta:.025*Math.sin(vt*1.3+i*2)},m)}return n}
const ov=$('ov'),ox=ov.getContext('2d');
function draw(dt){KT=[];
 if(terD)buildTer();season(dt);if(cam.ty!==undefined){cam.yaw=cam.ty;delete cam.ty}
 const rat=clamp(.5+(cam.tl||0)*.24,.40,.62);E.camera(W,H,cam.x,cam.y,cam.d,cam.yaw,rat,E.HQ?.46:.44);const U=E.cam.U,sn=sea.sn;
 const au=clamp((sea.lf[0]-.36)/.36,0,1);E.st.sn=sn;E.st.je=au*.72;E.st.sw=[1.04,1.10,sn>.4?-.035:au*.035+.005,.03];E.st.fl=[Math.atan2(MP.fl[1],MP.fl[0]),MP.fl[2]>.3?.55+MP.fl[2]*.35:.16];
 const R=(W/2+140)/E.cam.K+(H*.6+260)/(E.cam.K*rat),inR=(x,y,m=0)=>E.wid(x,y,1.5+m);
 for(let y=Math.max(0,cam.y-R*.75|0),y9=Math.min(N,cam.y+R*.75);y<y9;y++)for(let x=Math.max(0,cam.x-R*.75|0),x9=Math.min(N,cam.x+R*.75);x<x9;x++){const c=id(x,y),t=ter[c];if(!S.tr[c]&&t!==3&&t!==4&&t!==1)continue;if(!E.wid(x+.5,y+.5,1.6))continue;const q=hash(x,y),r=hash(y,x);
  if(t===3||t===4)E.sp(t===4?'rocko':'rock',x+.5,y+.5,0,{s:.82+q*.42,f:r>.5,dy:14,sn,ci:.35,c:[.90+r*.14,.90+r*.14,.90+r*.14]});
  else if(t===1){if(q>.55&&(watr(x+1,y)<1||watr(x-1,y)<1||watr(x,y+1)<1||watr(x,y-1)<1))E.sp('reed',x+.5,y+.5,0,{k:-.3,s:.55+r*.45,f:r>.5,dy:6,sn:sn*.6,w:Math.sin(vt*1.1+x)*1.2*U,c:sn>.4?[1.05,1,.82]:au>.4?[1.12,1,.7]:[1,1,1]})}
  else drzewo(x+.25+q*.5,y+.25+r*.5,q,kindT(x,y))}
 for(const t of OUTT)drzewo(t[0],t[2],t[3],t[4],1.08);
 for(let i=0;i<900;i++){const x=hash(i,61)*N,y=hash(i,62)*N;if(!E.wid(x,y,.6))continue;const c=id(x|0,y|0);if(ter[c]||occ[c])continue;const h=hash(i,1);if(DRX.has(id(x|0,y|0)))continue;E.sp('bush',x,y,0,{k:-.62*(.45+h*.55),s:.45+h*.55,f:h>.5,sn,je:au>.03?au*.7+h*.2:0,a:clamp(sea.bare*1.6+.25,0,1)*(1-clamp(sn*1.5,0,1)),w:Math.sin(vt+i)*.8*U,ci:.35})}
 for(const b of S.b){const w=BT[b.k].w,x=b.x+w/2,y=b.y+w/2;if(!inR(x,y,w))continue;const zl=b.hp<b.mx*.5&&!BT[b.k].line?.80:1;
  if(!BT[b.k].line&&!BT[b.k].dig&&b.k!=='bridge'&&b.k!=='orch'&&NIS>.5&&!(sn>.2&&/wood|farm|store|smith|market|quarry|mine|bridge/.test(b.k))){const e=[[-.55,.1],[-.1,-.45],[.5,0],[.02,.5]].map(([p,q])=>{const X=p*w*1.12-w*.10,Y=q*w*.95;return[x+X*E.cam.c*.72+Y*E.cam.s*.72,y-X*E.cam.s*.72+Y*E.cam.c*.72]});E.cien(e,.38)}
  budynek(b,x,y,{c:[zl,zl,zl]});if(!BT[b.k].line)ozdoby(b,x,y,w);if(b.pr<1){b._bd=1;if(!paused&&Math.random()<dt*1.6)parts.push({x:x+(Math.random()-.5)*w,y:y+(Math.random()-.5)*w,z:.1,vx:0,vy:0,vz:.22,l:.9,s:.06,g:.15,c:.62,m:.55,m2:.44,a:.35})}else if(b._bd){if(b._bd===1)b._bd=vt+1e-6;const q=(vt-b._bd)/1.1;if(q>=1||BT[b.k].line&&b.k!=='wall'||BT[b.k].dig||b.k==='bridge'||b.k==='linden')delete b._bd;else{const z=q*q;E.sp(rusz_(b.k)+3,x,y,0,{s:RUS_(b.k),dy:(w*32*E.cam.r*2+3)*(RUS_(b.k)<.9?.80:1)+z*10,sy:Math.max(.12,1-z*.9),a:1-z*z,k:w*.55,ci:0})}}
  if(selB===b.id)ringM(x,y,null,w*.80,[1,.88,.42,.9],.06,36);
  if(b.pr>=1&&NIS>.5&&(b.k!=='smith'||b.on||b.o))for(let i=0;i<((DYMY[wid_(b)]||DYMY[b.k])||[]).length;i++){const q=kom(b,i);if(q)smoke(q[0],q[1],q[2]+.05,(b.id*.37+i*.4)%1,.80,.20,.07)}
  if(b.k==='smith'&&(b.on||b.o)&&b.pr>=1){const f=.75+.25*Math.sin(vt*9+b.id)*Math.sin(vt*5.3),q=krok2(x,y,obr_(b)?.02:-.02,1);E.puff(q[0],q[1]*0+.0,q[1],.16,1,.55,.15,.30*f,.6)}
  if(b.hp<b.mx*.5&&BT[b.k].hp>130){const k=1-b.hp/b.mx;for(let i=0;i<7;i++){const t=(vt*1.2+i/7+b.id*.3)%1,q=krok2(x,y,Math.sin(i*2.3+b.id)*w*.34,1);E.puff(q[0],(BT[b.k].el||.9)*.7+t*.75,q[1],.20*(1-t)+.04,1,.70-t*.45,.14,.75*(1-t),.5)}smoke(x,y,1.5,b.id*.7%1,.16,.50*k,.16)}}
 for(const r of rub)if(inR(r.x,r.y))for(let i=0;i<r.w*r.w*2;i++)E.sp(i%3===2?'deski':'glaz',r.x-r.w/2+hash(i,3)*r.w,r.y-r.w/2+hash(i,4)*r.w,0,{s:.55+hash(i,5)*.5,f:i&1,a:clamp(r.l*.12,0,1),c:[.62,.60,.58]});
 const przes=[];for(const u of S.u){u.tz=u.wx=undefined;if(!u.el||u.k==='w')continue;const b=elB(id(clamp(u.x|0,0,N-1),clamp(u.y|0,0,N-1))),q=b&&ATLAS.tar[b.k];if(!q)continue;const w=BT[b.k].w,cx=b.x+w/2,cy=b.y+w/2,s=w>1?.60:.5;przes.push([u,u.x,u.y]);u.tz=(q[0]-(w*32*E.cam.r*2+6+(b.k==='gate'?10:0)))/E.VZ*NIS;const bx=b.k==='gate'?0:0;u.x=cx+(u.x-cx)*s;u.y=cy+(u.y-cy)*s;u.wx=u.x;u.wy=u.y}
 for(const u of S.u){if(!inR(u.x,u.y)||u.hid&&u.k==='w')continue;const ty=u.tz??uY(u);u.z=u.z===undefined||(Math.abs(ty-u.z)<.45&&!u.el)?ty:u.z+(ty-u.z)*Math.min(1,dt*7);const f=u.fa||0;let d=f-(u.rf??f);d=Math.atan2(Math.sin(d),Math.cos(d));u.rf=(u.rf??f)+d*Math.min(1,dt*7.5);const at=u.at>0?Math.sin((1-u.at/.55)*PI):0,ph=u.k==='horse'?chod('h'+u.id,u.x,u.y,dt,5.4).kr:krok(u,dt,KL_),am=u.k==='horse'?Math.max(0,CH.get('h'+u.id).mv):u.am||0,K=u.z>.5?.30:0,li=(u.ht||0)>0?.18:0;
  if(sel.includes(u.id))ringM(u.x,u.y,u.el?u.z+.02:null,u.k==='treb'||u.k==='ram'?.62:u.k==='horse'?.42:.30,[1,.90,.36,.95],.035);
  if(u.ox2){wozak(u,dt);continue}
  if(u.k==='w'){const bk=bm.get(u.b)?.k,pr=praca(u);let n;if(bk==='lowc'||u.lw)n='lowca';else if(bk==='wood')n=u.car==='wood'?'drwal':'drwal0';else if(bk==='farm')n=u.car?'rolnik':'rolnik0';else if(bk==='orch')n='sadow';else if(bk==='mine')n='gornik';else n='kamien';
   lud(n,u.x,u.y,u.z,u.rf,{D:.39,ph,am,ud:pr?zam(pr)*.9:0,ta:pr?zam(pr)*(bk==='orch'?.5:E.meta[n].r&&E.meta[n].r.some(q=>q[3]===1)?.35:1):am>.5?.03:0},u);const P=PRAWO.has(n);
   if(u.car==='deski')E.sp('deski',u.x,u.y,u.z,{dy:(u.tl_?-33:-39)-Math.cos(ph*2)*.7,s:.82,f:(u.sl||1)>0,k:u.tl_?.01:-.01});else if(u.car==='iron')E.sp('worki',u.x,u.y,u.z,{dy:-32-Math.abs(Math.sin(ph))*2,dx:(u.sl||1)*9,s:.82,k:.01});else if(u.car==='meat')E.sp('worki',u.x,u.y,u.z,{dy:-35,dx:-(u.sl||1)*10,s:.76,k:-.01,c:[.9,.62,.52]});continue}
  if(u.k==='treb'||u.k==='ram'){const q=u.k==='treb'&&u.cd>0?(UT.treb.cd-u.cd):9,rec=q<.7?Math.sin(Math.min(1,q*5)*PI/2)*(1-q/.7):0,vx=Math.sin(u.rf)*E.cam.c-Math.cos(u.rf)*E.cam.s;if(Math.abs(vx)>.2)u.sl=vx>0?1:-1;const s=u.sl||-1,bz=u.mv?Math.abs(Math.sin((u.x+u.y)*9))*1.2:0;
   E.sp(u.k,u.x,u.y,0,{f:s>0,dx:-s*rec*9+(u.k==='ram'?s*at*8:0),dy:14-bz,ci:.55,li});if(q<.16)for(let i=0;i<3;i++){const p=krok2(u.x,u.y,s*.62,1);E.puff(p[0],.62+i*.03,p[1],.13,1,.85,.4,.8,.5)}
   for(const e of[-1,1]){const p=krok2(u.x,u.y,-s*(.42+(e>0?.16:0)),1);lud(e<0?'gosc1':'kamien',p[0]+E.cam.s*e*.34,p[1]+E.cam.c*e*.34,0,u.rf,{ph:(u.x+u.y)*8+e,am:u.mv?.9:0,ta:rec*.3},(u.zal||(u.zal={}))[e]||(u.zal[e]={}))}continue}
  let n=u.k,t=barwa(u.o);if(n==='pan'){if(u.o){n=LUDZ[(S.cfg.L||[])[u.o-1]||u.o]||'tur';t=0}else t=KONT[P.por]}else if(u.o===9){if(n==='spear')n='zboj1';else if(n==='sword')n='zboj2';t=n==='bow'||n==='luk'?[.32,.26,.20,.9]:0}
  const cel_=u.tg&&get(u.tg);let w_=cel_&&!cel_.q&&!cel_.dead&&am<.6&&dist(u,cel_)<=rngOf(u)+(BT[cel_.k]?.6:.5)?1:0;if(u.k==='horse'&&cel_&&!cel_.q&&dist(u,cel_)<4.5)w_=1;if(w_&&STRZ[u.k]&&u.cd>.6&&UT[u.k].cd-u.cd>.65)w_=.12;if(u.at>0)w_=1;
  u.ce=(u.ce||0)+(w_-(u.ce||0))*Math.min(1,dt*(u.at>0?16:8));if(u.ce<.004)u.ce=0;const cu=u.at>0?1-u.at/.55:-1,gr=cu<0?0:cu<.16?-.5*cu/.16:cu<.36?-.5+1.5*(cu-.16)/.2:cu<.55?1:Math.max(0,1-(cu-.55)/.4),bi=STRZ[u.k]?0:1,cof=(u.ht||0)>0?1:0;
  lud(n,u.x,u.y,u.z,u.rf,{ph,am,t:t||undefined,li,k:K,ce:u.ce,cu,ta:bi*gr*.15-cof*.10+(am>.5?.035:0)+(n==='luk'&&cu>=0?-.04*at:0),ud:n==='luk'?u.ce*(cu>=0&&cu<.25?.86:1):cu<0?-.25*u.ce:cu<.16?-.25-1.3*cu/.16:cu<.36?-1.55+2.6*(cu-.16)/.2:cu<.55?1.05:1.05-1.3*(cu-.55)/.45,lu:n==='horse'?0:(bi*gr*8-cof*2.5+(STRZ[u.k]&&cu>=0?-3*Math.exp(-cu*7):0))*E.cam.U*((u.sl||1)>0?1:-1),D:n==='horse'?6.283/5.4:.39,ga:n==='horse'&&am>.6?1:0,s:n==='pan'?1.06:1},u);
  // iskry przy trafieniu
  if(bi&&cu>.30&&cu<.46&&cel_&&!cel_.q){const g=(cu-.30)/.16,bb=BT[cel_.k],X=bb?clamp(u.x,cel_.x,cel_.x+bb.w):cel_.x,Y=bb?clamp(u.y,cel_.y,cel_.y+bb.w):cel_.y,q=.62,x0=u.x+(X-u.x)*q,y0=u.y+(Y-u.y)*q,z0=(u.z||0)+.62;E.puff(x0,z0,y0,.045*(1-g)+.012,1,.96,.80,.9*(1-g),.4);for(let i=0;i<4;i++){const a=hash(u.id,i+(vt|0))*6.28,r=.05+g*.20;E.puff(x0+Math.cos(a)*r*.7,z0+Math.sin(a)*r,y0+Math.cos(a)*r*.4,.008,1,.80,.40,.9*(1-g),.4)}}}
 for(const[u,x,y]of przes){u.x=x;u.y=y}
 for(const f of fall){f.l-=dt;const k=clamp((4-f.l)*2.1,0,1),a=clamp(f.l*1.4,0,1);if(!inR(f.x,f.y))continue;let n=f.k,t=barwa(f.o);if(n==='ram'||n==='treb'){E.sp(n,f.x,f.y,0,{dy:14,sy:1-.5*k,a,c:[.6,.6,.6]});continue}if(n==='w')n='kamien';else if(n==='pan'){n=f.o?LUDZ[(S.cfg.L||[])[f.o-1]||f.o]||'tur':'pan';t=0}else if(f.o===9)n=n==='spear'?'zboj1':n==='sword'?'zboj2':n;E.lalka(n,f.x,f.y,Math.max(0,f.z*(1-k)),{rot:(f.x*7|0)%2?k*k*1.45:-k*k*1.45,a,t:t||undefined,c:[1-.15*k,1-.2*k,1-.2*k],am:0,vx:0,vy:0,f:(f.x*7|0)%2})}fall=fall.filter(f=>f.l>0);
 for(const t of drz){if(!paused)t.l+=dt*speed;const k=clamp(t.l/1.25,0,1),a=k*k*1.45,kd=kindT(t.cx,t.cy),n=kd<2?(sea.bare>.4?'oak':'oakz'):kd===2?(sea.bare>.4?'birch':'birchz'):'spr',s=Math.sin(t.fa)*E.cam.c-Math.cos(t.fa)*E.cam.s>=0?1:-1;if(inR(t.x,t.y)){E.sp(n,t.x,t.y,0,{s:.9,rot:a*s,a:clamp((4.2-t.l)*.8,0,1),sn})}if(k===1&&!t.pyl){t.pyl=1;const p=krok2(t.x,t.y,s*.9,1);dust(p[0],p[1],.05,7)}}drz=drz.filter(t=>t.l<4.4);
 // życie osady
 for(const b of S.b){if(b.pr<1||!inR(b.x,b.y,2)||NIS<.5)continue;const w=BT[b.k].w,x=b.x+w/2,y=b.y+w/2,kto=(n,q,p,o={})=>{const X=x+(q*E.cam.c+p*E.cam.s),Y=y+(-q*E.cam.s+p*E.cam.c);E.lalka(n,X,Y,0,{am:0,vx:0,vy:1,k:.02,...o})};
  if(b.k==='smith'&&(b.o||b.on)){const c=(vt*.95+b.id*.3)%1;kto('kowal',.10,.62,{ta:-cios_(c)*.34+.08});if(c>.86&&c<.97)for(let i=0;i<4;i++){const X=x+E.cam.s*.66,Y=y+E.cam.c*.66;E.puff(X+hash(i,vt*9|0)*.2-.1,.30+hash(vt*9|0,i)*.16,Y,.02,1,.8,.3,1,.3)}}
  if(b.k==='market'&&(b.o||b.on)){kto('kup1',-.40,.05,{ta:.03*Math.sin(vt*1.2)});kto('kup2',.40,.30,{ta:.03*Math.sin(vt*.9+2)});kto('sadow',.05,.86,{f:1})}
  if(b.k==='inn'&&(b.o||b.on)&&seas()!==3){kto('gosc1',.02,1.02,{ta:.06*Math.sin(vt*1.4)});kto('gosc2',.24,1.02,{ta:.06*Math.sin(vt*1.1+1)})}
  if(b.k==='wood'&&b.klo)E.sp('klody',...[x+E.cam.s*.5,y+E.cam.c*.5],0,{s:.7,k:.05});
  if(b.k==='quarry'&&b.zap)E.sp('bloki',x+E.cam.c*.55+E.cam.s*.62,y-E.cam.s*.55+E.cam.c*.62,0,{s:.55+.08*Math.min(6,b.zap),k:.1});
  if(b.k==='barr'&&b.o===0)E.lalka('kon',x-E.cam.c*1.12+E.cam.s*.30,y+E.cam.s*1.12+E.cam.c*.30,0,{am:0,ta:.02*Math.sin(vt*.5+b.id)})}
 const kp=S.b[0];if(kp&&kp.k==='keep'&&kp.o===0){const og=ognisko(kp,dt),il=clamp(idle()-og,0,9);if(!paused)vl+=dt*speed*.62;for(let i=0;i<il;i++){const A=[[kp.x+1.5,kp.y+4.3],[kp.x-1.6,kp.y+3.6],[kp.x+4.2,kp.y+1.5]][i%3],Q=.7+hash(i,8)*1.5,p=i*2.1+rytm(vl*(.10+hash(i,5)*.06)+hash(i,9),.34)*(1.15/Q),x=A[0]+Math.cos(p)*Q,y=A[1]+Math.sin(p*1.3)*Q*.6,c=id(clamp(x|0,0,N-1),clamp(y|0,0,N-1)),q=occ[c]&&bm.get(occ[c]);if((q&&!BT[q.k].soft)||ter[c]||!inR(x,y))continue;{const w=chod('l'+i,x,y,dt,KL_);lud(['pogan','sadow','gosc2','kup2','gosc1','rolnik0'][i%6],x,y,0,w.fa,{ph:w.kr,am:w.am||0},w)}}
  const spacer=(n,key,X,Y,zak,i,L,tem)=>{const q=vl*tem+hash(i,71)*9,k=Math.floor(q),e=q-k,w=.42+hash(i,k)*.2,a=(hash(i*7,k)-.5)*2,b=(hash(i*7,k+1)-.5)*2,t=e<w?0:(e-w)/(1-w),p=(a+(b-a)*t)*zak,g=((hash(i*3,k)-.5)+((hash(i*3,k+1)-.5)-(hash(i*3,k)-.5))*t)*zak*.55;const x=X+p*E.cam.c+g*E.cam.s,y=Y-p*E.cam.s+g*E.cam.c;if(!inb(x|0,y|0))return;const c=id(x|0,y|0),z=occ[c]&&bm.get(occ[c]);if((z&&!BT[z.k].soft)||ter[c]||S.tr[c]||!inR(x,y))return;if(OGN){const o=OGN.x!==undefined?[OGN.x,OGN.y]:OGN,k=n==='dog'?1:2.3;if(Math.hypot(x-o[0],y-o[1])<k){return}}zwier(n,key,x,y,dt,L)};
  S.b.forEach(b=>{if(b.k!=='farm'||b.o||!inR(b.x,b.y,3))return;for(let i=0;i<4;i++)spacer(i===3?'cow':'sheep','z'+b.id+'_'+i,b.x+1+E.cam.s*1.7+(i-1.5)*.7*E.cam.c,b.y+1+E.cam.c*1.7-(i-1.5)*.7*E.cam.s,1.1,b.id*5+i,i===3?13:22,.075)});
  for(let i=0;i<9;i++){const n=i<2?'dog':i<6?'hen':'pig',A=[[kp.x-3.4,kp.y+1.4],[kp.x-2.6,kp.y+6.6],[kp.x+6.2,kp.y+2.2]][i%3];spacer(n,'p'+i,A[0],A[1],n==='hen'?.7:1.4,i+3,n==='hen'?58:n==='dog'?24:32,n==='dog'?.16:n==='hen'?.17:.085)}}
 S.zw&&S.zw.forEach((d,i)=>{if(!inR(d.x,d.y))return;if(d.x0){E.lalka('deer',d.x,d.y,0,{rot:1.45,am:0,a:.95});return}d.rf=(d.rf??d.fa)+Math.atan2(Math.sin(d.fa-(d.rf??d.fa)),Math.cos(d.fa-(d.rf??d.fa)))*Math.min(1,dt*6);const w=chod('j'+i,d.x,d.y,dt,d.v>1?6.5:13);lud('deer',d.x,d.y,0,d.rf,{ph:w.kr,am:Math.max(0,w.mv),D:6.283/(d.v>1?6.5:13),ga:d.v>1?1:0,s:.94+(i%4)*.04},w)});
 for(const s of shots){const t=clamp(s.l/s.T,0,1),h=s.k?.7+s.T*.9:s.s?.10+s.T*.75:.06,p=q=>[lerp(s.x,s.X,q),lerp(s.z,s.Z,q)+Math.sin(q*PI)*h,lerp(s.y,s.Y,q)],a=p(t);if(s.k){E.puff(a[0],a[1],a[2],.10,.10,.10,.11,1,1);for(let i=1;i<14;i++){const q=t-i*.022;if(q<0)break;const c=p(q);E.puff(c[0],c[1],c[2],.06+i*.012,.8,.79,.76,.30*(1-i/14),.9)}}else if(s.s)E.strzala(p(Math.max(0,t-.05)),p(Math.min(1,t+.001)),.05);else for(let i=0;i<5;i++){const c=p(Math.max(0,t-i*.02));E.puff(c[0],c[1],c[2],.026,1,.95,.8,.8*(1-i/5),.9)}}
 if(!paused||!running){const D=dt*(running?speed:1);for(const p of parts){p.l-=D;p.x+=p.vx*D;p.y+=p.vy*D;p.z+=p.vz*D;p.s+=(p.g||0)*D;p.vx*=1-D;p.vy*=1-D}for(const d of debr){d.l-=D;d.vz-=9*D;d.x+=d.vx*D;d.y+=d.vy*D;d.z+=d.vz*D;if(d.z<0){d.z=0;d.vz*=-.3;d.vx*=.5;d.vy*=.5}}for(const r of rub)r.l-=D}
 for(const p of parts)E.puff(p.x,p.z,p.y,p.s,p.c||.6,(p.c||.6)*(p.m??.92),(p.c||.6)*(p.m2??.78),clamp(p.l,0,1)*(p.a||.6),.4);for(const d of debr)E.sp('glaz',d.x,d.y,d.z,{s:d.s*2.2,c:[.8,.78,.74],k:.1});parts=parts.filter(p=>p.l>0).slice(-260);debr=debr.filter(d=>d.l>0).slice(-120);rub=rub.filter(r=>r.l>0);
 if(sn>.4||sea.lf[0]>.7)for(let i=0;i<(sn>.4?170:34);i++){const X=((hash(i,1)*W*1.2+vt*(sn>.4?26:44)*(1+hash(i,4)*.5)+Math.sin(vt+i)*14)%(W*1.2))-W*.1,Y=((hash(i,2)*H*1.1+vt*(sn>.4?70:52)*(.7+hash(i,3)*.6))%(H*1.1))-20,w=E.wld(X,Y);sn>.4?E.puff(w[0],0,w[1],.030+.02*hash(i,6),1,1,1,.85*sn,99):E.puff(w[0],0,w[1],.032,.86,.42+hash(i,7)*.2,.10,.9,99)}
 // stawianie: siatka i półprzezroczysty budynek
 if(B){const T=BT[B.k],L=T.line?B.cells:[[B.x,B.y]],c0=cost(B.k);L.forEach(([x,y],i)=>{const e=okAt(B.k,x,y)||!can(c0,T.line?i+1:1);quadM(x,y,T.w,0,e?[.86,.12,.08,.50]:[.42,.86,.24,.38]);if(!T.dig&&i<90)budynek({k:B.k,o:0,x,y,id:0,r:B.r,pr:1,on:false},x+T.w/2,y+T.w/2,{a:.74,c:e?[1.25,.55,.5]:[1,1.08,.94],k:.2})});if(T.el&&T.w>1)ringM(B.x+1,B.y+1,null,6+1.2+T.el*.55,[1,1,1,.5],.05,64)}
 if(mode==='burz'&&hov&&bm.has(hov.id))quadM(hov.x,hov.y,BT[hov.k].w,0,[1,.12,.08,.6]);
 E.render(vt);
 // nakładka 2D
 ox.setTransform(dpr,0,0,dpr,0,0);ox.clearRect(0,0,W,H);if(!running)return;
 const bar=(x,y,w,t,wr)=>{const h=Math.max(1.8,Math.min(3,w*.10));ox.fillStyle=wr?'#5e1a10':'#140d08';ox.fillRect(x-w/2-.8,y-.8,w+1.6,h+1.6);ox.fillStyle='#2b1c12';ox.fillRect(x-w/2,y,w,h);ox.fillStyle=t>.6?'#6fae35':t>.3?'#d9a326':'#c93422';ox.fillRect(x-w/2,y,w*t,h);ox.fillStyle='#ffffff38';ox.fillRect(x-w/2,y,w*t,h*.4)};
 for(const u of S.u)if(UT[u.k]&&!u.q&&inR(u.x,u.y)){const p=scr(u.wx??u.x,u.wy??u.y,(u.z||0)+(u.k==='horse'?2.06:u.k==='treb'?1.0:u.k==='ram'?1.35:u.k==='pan'?1.66:1.50));if(p[2]>0)bar(p[0],p[1],clamp((u.k==='horse'?25:17)*E.cam.U,9,34)*clamp(.80+u.mx/900,.85,1.2),clamp(u.hp/u.mx,0,1),u.o&&hos(0,u.o)?1:0)}
 for(const b of S.b){const T=BT[b.k],w=T.w/2;if(!inR(b.x,b.y))continue;const al=b.o===0&&T.j&&b.pr>=1&&(!b.on||b.no)&&(b.nt||0)>6;if(b.hp>=b.mx-1&&!al)continue;const p=scr(b.x+w,b.y+w,bH(b)+(BHT[b.k]||1.6)*NIS+.15);if(p[2]<0)continue;if(b.hp<b.mx-1)bar(p[0],p[1],clamp(T.w*420/p[2],14,60),b.hp/b.mx);if(al){ox.beginPath();ox.arc(p[0],p[1]-10,10,0,7);ox.fillStyle=b.on?'#a81f30':'#b9791c';ox.fill();ox.strokeStyle='#fff';ox.lineWidth=1.5;ox.stroke();ox.fillStyle='#fff';ox.font='800 14px "Alegreya Sans",sans-serif';ox.textAlign='center';if(b.on)ox.fillText('!',p[0],p[1]-5);else{ox.beginPath();ox.arc(p[0],p[1]-13.2,2.7,0,7);ox.fill();ox.beginPath();ox.arc(p[0],p[1]-4.6,5,PI,0);ox.fill()}}}
 if(box0){ox.strokeStyle='#ffe27a';ox.lineWidth=2;ox.setLineDash([6,4]);ox.strokeRect(box0[0],box0[1],box0[2]-box0[0],box0[3]-box0[1]);ox.setLineDash([]);ox.fillStyle='#ffe27a22';ox.fillRect(box0[0],box0[1],box0[2]-box0[0],box0[3]-box0[1])}}
const BHT={keep:4.2,lowc:2.4,tower:5.2,sqt:5.4,gate:4,wall:2.3,house:2.4,dom2:2.4,spich:3.2,dom3:2.6,kam:3.3,dwk:3,inn:3.4,mill:3,smith:2.2,barr:3.2,shrine:2.5,linden:4,wood:2.1,farm:2.4,orch:2.2,mine:2.4,quarry:2.4,market:2,store:2.3,pal:1.5,bridge:1.4};
let miT=null,miK='',miN=0;function mini(){const x=$('mini').getContext('2d'),G=26,Z=2,Q=N+G*2,ks=S.cfg.seed+(S.cfg.map||'')+seas()+S.b.length+'_'+S.mo.length;if(!miT||miK!==ks||--miN<0){miK=ks;miN=20;miT=miT||document.createElement('canvas');miT.width=miT.height=Q*Z;const c=miT.getContext('2d');const tl=['#75803f','#6f7a3c','#8f7c3e','#dfe5ea'][seas()],wo='#3f6a86',la=['#43582c','#3f542a','#7a5424','#5a6a58'][seas()],dro=new Set([...DR.values()].flat());c.fillStyle=tl;c.fillRect(0,0,Q*Z,Q*Z);for(let j=-G;j<N+G;j++)for(let i=-G;i<N+G;i++){const w=i>=0&&j>=0&&i<N&&j<N;let f=0;if(w){const a=id(i,j),t=ter[a],b=occ[a]&&bm.get(occ[a]);f=b?COL[b.o]:t===1||t===5?wo:t===2?'#9d9786':t===3?'#8f8d88':t===4?'#a4593a':dro.has(a)?'#b39a6a':S.tr[a]?la:0}else if(rivr(i+.5,j+.5)<1.9)f=wo;if(f){c.fillStyle=f;c.fillRect((i+G)*Z,(j+G)*Z,Z,Z)}}c.fillStyle=la;for(const t of OUTT)if(t[0]>-G&&t[2]>-G&&t[0]<N+G&&t[2]<N+G)c.fillRect((t[0]+G)*Z,(t[2]+G)*Z,Z*1.2,Z*1.2);c.strokeStyle='#1c140d66';c.lineWidth=1.5;c.strokeRect(G*Z,G*Z,N*Z,N*Z)}
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,192,192);x.save();x.beginPath();x.arc(96,96,95,0,7);x.clip();x.translate(96,96);x.rotate(cam.yaw);const k=136/N;x.imageSmoothingEnabled=true;x.drawImage(miT,(-N/2-G)*k,(-N/2-G)*k,Q*k,Q*k);x.translate(-N/2*k,-N/2*k);for(const u of S.u)if(UT[u.k]){x.fillStyle=u.o?'#e8402c':'#f7c93c';x.beginPath();x.arc(u.x*k,u.y*k,2.3,0,7);x.fill()}x.restore();x.save();x.translate(96,96);x.rotate(cam.yaw);const px=(cam.x-N/2)*k,py=(cam.y-N/2)*k;x.translate(px,py);x.rotate(-cam.yaw);x.strokeStyle='#fff';x.lineWidth=2.5;const r=cam.d*.42*k;x.strokeRect(-r*Math.min(1,W/H),-r*.9,r*2*Math.min(1,W/H),r*1.6);x.restore();x.beginPath();x.arc(96,96,93,0,7);x.lineWidth=1;x.strokeStyle='#0000';x.stroke()}
/* ---------- stawianie budowli ---------- */
function okAt(k,x,y){const T=BT[k];for(let j=0;j<T.w;j++)for(let i=0;i<T.w;i++){const X=x+i,Y=y+j;if(!inb(X,Y))return'Poza mapą';const c=id(X,Y);if(k==='fill')return ter[c]===5&&!occ[c]?'':'Tu nie ma fosy';if(k==='bridge'?ter[c]!==5:ter[c])return k==='bridge'?'Most stawia się na fosie':'Zły teren';if(occ[c]){const b=bm.get(occ[c]);if(!(k==='gate'&&b.o===0&&BT[b.k].line))return'Miejsce zajęte'}}
 if(S.b.some(b=>b.o&&hos(0,b.o)&&bd({x:x+T.w/2,y:y+T.w/2},b)<5))return'Za blisko wroga';if(T.near&&near({k,x,y},T.near,2)==null)return T.near===3?'Potrzebne szare skały obok':'Potrzebne rdzawe skały obok';return''}
function startB(k){const T=BT[k];selB=0;sel=[];const[x,y]=wld(W/2,H*.42);B={k,x:clamp(Math.round(x-T.w/2),0,N-T.w),y:clamp(Math.round(y-T.w/2),0,N-T.w),cells:[]};if(!T.line)find:for(let r=0;r<9;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(!okAt(k,B.x+i,B.y+j)){B.x+=i;B.y+=j;break find}
 mode='';hov=null;if(T.dom&&T.w===2)B.r=Math.random()*4|0;toast(E.HQ?(T.line?'Przeciągnij linię z wciśniętym lewym przyciskiem. Prawy kończy.':'Kliknij, by postawić. Prawy przycisk kończy.'):T.line?'Przeciągnij palcem linię. Dwa palce przesuwają mapę.':'Dotknij miejsca, a budowla stanie od razu.');acts();panel()}
function confirmB(){const T=BT[B.k],c=cost(B.k);if(T.line){let n=0;for(const[x,y]of B.cells)if(!okAt(B.k,x,y)&&can(c)){pay(c);if(B.k==='moat'){dig(x,y);terD=1}else if(B.k==='fill')fillM(id(x,y));else addB(B.k,0,x,y,.01);reocc();n++}if(!n){fx('bad');return toast('Tu nie można budować albo brakuje surowca.',1)}B.cells=[];fx('build')}
 else{const e=okAt(B.k,B.x,B.y);if(e||!can(c)){fx('bad');return toast(e||'Za mało surowców.',1)}pay(c);if(B.k==='gate'){const q=bm.get(occ[id(B.x,B.y)]);if(q)S.b=S.b.filter(b=>b!==q)}{const b=addB(B.k,0,B.x,B.y,.01);if(B.r)b.r=B.r}reocc();fx('build');if(T.dom&&T.w===2)B.r=Math.random()*4|0;if(!can(c)){B=null;toast('Zbudowano. Na następną nie starczy surowców.')}}
 for(const u of S.u)if(u.k==='w'&&u.p.length&&u.ph!==1){const b=bm.get(u.b);u.p=[];if(u.ph===2){const r=path(u.x,u.y,HOME[0]+2,HOME[1]+3,0,S.b[0].id);u.p=r.p;if(b)b.no=r.ok?0:1}}
 acts();panel();hud()}


/* ---------- sterowanie ---------- */
const ptr=new Map();let drag=null,pin=null,box0=null;
const KL=new Set();let hov=null,kur=null,ost=[0,0];const camc=()=>{cam.d=clamp(cam.d,8.5,34);cam.x=clamp(cam.x,4,N-4);cam.y=clamp(cam.y,4,N-4)};
cv.addEventListener('pointerdown',e=>{audio();if(!running)return;if(!KO.hidden){zamknijK();if(!e.button)return}try{cv.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const[a,b]=[...ptr.values()];pin={d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,a:Math.atan2(b[1]-a[1],b[0]-a[0]),r:0};drag=null;box0=null;delete cam.ty;if(B&&BT[B.k].line&&B.cells.length<3)B.cells=[]}
 else if(ptr.size===1){const w=wld(e.clientX,e.clientY);drag={x:e.clientX,y:e.clientY,m:0,t:e.button===2?'rot':'pan',w,my:e.pointerType==='mouse',b:e.button};if(!e.button){if(B){const T=BT[B.k];if(T.line){drag.t='line';drag.s=w.map(Math.floor);B.cells=inb(...drag.s)?[drag.s]:[]}else if(drag.my)drag.st=1;else{drag.t='gh';naB(w)}}else if(mode==='burz'){drag.t='burz';burz(e.clientX,e.clientY,0)}else if(mode==='box'||drag.my&&e.shiftKey)drag.t='box'}clearTimeout(trzT);if(drag.my&&!drag.b&&drag.t==='pan'&&!B&&!mode){const q=drag;q.ts=e.timeStamp;trzT=setTimeout(()=>{if(drag===q&&q.m<4){q.t='box';q.trz=1;cv.style.cursor='crosshair';box0=[q.x-9,q.y-9,q.x+9,q.y+9]}},230)}if(drag.t==='rot'||!drag.my&&drag.t==='pan'&&!B&&!mode){const q=drag;trzT=setTimeout(()=>{if(drag===q&&q.m<(q.my?5:8)){q.kol=1;otworzK(q.x,q.y)}},q.my?200:480)}}});
const naB=w=>{const T=BT[B.k];B.x=clamp(Math.round(w[0]-T.w/2),0,N-T.w);B.y=clamp(Math.round(w[1]-T.w/2),0,N-T.w)};
// burzenie: połowa surowców wraca; po murach można przeciągnąć myszą
function burz(x,y,ciag){const w=wld(x,y).map(Math.floor);if(inb(...w)&&ter[id(...w)]===5&&!occ[id(...w)]){fillM(id(...w));S.res.gold+=1;fx('stone',w[0],w[1]);hud();return}const b=pickB(x,y);if(!b||b.o)return;if(ciag&&!BT[b.k].line)return;if(b.k==='keep'||b.k==='store'||b.k==='spich'){if(!ciag){fx('bad');toast(b.k==='keep'?'Własnego dworu nikt nie zburzy.':'Tu leżą zapasy rodu. Zostaje.',1)}return}const c=cost(b.k);for(const k in c)S.res[k]+=c[k]>>1;razed(b);hov=null;terD=1;hud();acts()}
function najazd(e){kur=[e.clientX,e.clientY];if(!running)return;if(B){const w=wld(...kur);if(BT[B.k].line){const c=w.map(Math.floor);B.cells=inb(...c)?[c]:[]}else naB(w)}else if(mode==='burz'){const b=pickB(...kur);hov=b&&!b.o?b:null}cv.style.cursor=B?'crosshair':mode==='burz'?KURSOR:'default'}
const KURSOR=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34"><path d="M3 9 13 2l9 6-3 4 13 16-4 4L14 17l-4 3z" fill="#e8c98d" stroke="#1c0a08" stroke-width="2"/></svg>')}") 4 6,crosshair`;
// prawy przycisk: koło kamery wokół kursora; gdy coś jest wybrane, kliknięcie najpierw to odwołuje
let trzT=0;const KO=$('kolo');KO.hidden=true;
function otworzK(x,y){KO.hidden=false;const R=KO.offsetWidth/2,H2=KO.offsetHeight/2;KO.style.left=clamp(x,R+4,innerWidth-R-4)+'px';KO.style.top=clamp(y,H2+4,innerHeight-H2-4)+'px';stanK();fx('tap')}
const zamknijK=()=>{KO.hidden=true};
function stanK(){const q=k=>KO.querySelector(`[data-k=${k}]`),t=(k,on,a)=>{q(k).classList.toggle('on',!!on);q(k).querySelector('span').textContent=a};t('lupa',0,(cam.td??cam.d)>13?'Przybliż':'Oddal');t('niz',nis,nis?'Podnieś zabudowę':'Obniż zabudowę');const h=$('hud').classList.contains('bez');t('pas',h,h?'Pokaż pasek':'Ukryj pasek')}
function wybK(b,x){const k=b.dataset.k;fx('tap');if(k==='obr'){const r=b.getBoundingClientRect();obroc(x<r.left+r.width/2?-1:1)}else if(k==='lupa')cam.td=(cam.td??cam.d)>13?9:21;else if(k==='niz')nis=nis?0:1;else $('hud').classList.toggle('bez');stanK()}
KO.addEventListener('click',e=>{const b=e.target.closest('button');if(b)wybK(b,e.detail?e.clientX:1e6)});KO.addEventListener('contextmenu',e=>{e.preventDefault();zamknijK()});
function anuluj(){if(B)B=null;else if(mode)mode='';else{sel=[];selB=0;selP=null}hov=null;cv.style.cursor='default';fx('tap');acts();panel()}
const obroc=k=>{cam.ty=Math.round(((cam.ty??cam.yaw)-PI/4)/(PI/2)+k)*PI/2+PI/4;cv.animate?.([{opacity:.15},{opacity:1}],{duration:260,easing:'ease-out'})};
const pan=(x0,y0,x1,y1)=>{const a=wld(x0,y0),b=wld(x1,y1),k=cam.d*.5;cam.x-=clamp(b[0]-a[0],-k,k);cam.y-=clamp(b[1]-a[1],-k,k);camc()};
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!ptr.size)return najazd(e);if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(pin&&ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,an=Math.atan2(b[1]-a[1],b[0]-a[0]);delete cam.td;pan(pin.x,pin.y,x,y);cam.d*=pin.d/Math.max(20,d);let r=an-pin.a;r=Math.atan2(Math.sin(r),Math.cos(r));pin.r+=r;camc();Object.assign(pin,{d:Math.max(20,d),x,y,a:an});return}
 if(!drag)return;if(drag.kol){const h=document.elementFromPoint(e.clientX,e.clientY)?.closest('#kolo button');for(const b of KO.children)b.classList.toggle('na',b===h);if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8)drag.kol=2;return}if(drag.ts&&drag.m<4&&!B&&!mode&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=4){const dl=e.timeStamp-drag.ts>230;if(dl&&drag.t==='pan'){clearTimeout(trzT);drag.t='box';drag.trz=1;cv.style.cursor='crosshair';box0=[drag.x-9,drag.y-9,e.clientX,e.clientY]}else if(!dl&&drag.trz){drag.t='pan';drag.trz=0;box0=null;cv.style.cursor=''}}const dx=e.clientX-o[0];drag.m=Math.max(drag.m,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(drag.m<(drag.my?4:8)&&drag.t!=='gh')return;
 if(drag.t==='rot'){cv.style.cursor='grabbing';delete cam.td;pan(o[0],o[1],e.clientX,e.clientY)}else if(drag.t==='burz')burz(e.clientX,e.clientY,1);else if(drag.t==='pan'){cv.style.cursor='grabbing';delete cam.td;pan(o[0],o[1],e.clientX,e.clientY)}
 else if(drag.t==='box')box0=[drag.x,drag.y,e.clientX,e.clientY];
 else{const w=wld(e.clientX,e.clientY);if(drag.t==='gh')naB(w);else if(B){const[a,b]=drag.s.map(v=>clamp(v,0,N-1)),x=clamp(Math.floor(w[0]),0,N-1),y=clamp(Math.floor(w[1]),0,N-1),c=[[a,b]],sx=Math.sign(x-a),sy=Math.sign(y-b);let i=a,j=b;if(Math.abs(x-a)>=Math.abs(y-b)){while(i!==x)c.push([i+=sx,j]);while(j!==y)c.push([i,j+=sy])}else{while(j!==y)c.push([i,j+=sy]);while(i!==x)c.push([i+=sx,j])}B.cells=c}acts()}});
const up=e=>{if(!ptr.delete(e.pointerId))return;if(pin){if(!ptr.size)pin=null;return}const d=drag;drag=null;clearTimeout(trzT);if(d?.kol){const h=KO.querySelector('.na');h?.classList.remove('na');if(e.type==='pointercancel')zamknijK();else if(h)wybK(h,e.clientX);else if(d.kol===2)zamknijK();return}if(!d||e.type==='pointercancel'){box0=null;return}if(d.my&&d.t==='pan'&&d.m>=4){najazd(e);return}if(d.st){if(B){naB(wld(e.clientX,e.clientY));confirmB()}return}if(d.t==='burz')return;if((d.t==='gh'||d.t==='line')&&B){confirmB();return}if(d.t==='rot'){if(d.m<5){if(B||mode||sel.length)anuluj();else{if(selB||selP)anuluj();otworzK(e.clientX,e.clientY)}}return}
 if(d.trz){cv.style.cursor='';if(d.m<5)box0=null}if(box0){const[a,b,c,f]=box0,x0=Math.min(a,c),x1=Math.max(a,c),y0=Math.min(b,f),y1=Math.max(b,f);const st=e.shiftKey?sel:[];sel=[...new Set([...st,...S.u.filter(u=>{if(u.o||!UT[u.k])return 0;const[x,y]=scr(u.x,u.y,(u.z||0)+.3);return x>x0&&x<x1&&y>y0&&y<y1}).map(u=>u.id)])];box0=null;mode='';selB=0;fx('tap');acts();panel();return}
 if(d.m<8&&d.b!==1)tap(e.clientX,e.clientY)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();if(running){cam.td=clamp((cam.td??cam.d)*Math.exp(clamp(e.deltaY,-240,240)*.00125),8.5,34)}},{passive:false});
function pickU(x,y,f){let b=null,m=26;for(const u of S.u){if(!f(u))continue;const p=scr(u.wx??u.x,u.wy??u.y,(u.z||0)+.32),d=Math.hypot(p[0]-x,p[1]-y);if(p[2]>0&&d<m){m=d;b=u}}return b}
function pickB(x,y){let best=null,bk=-1e9;for(const b of S.b){const w=BT[b.k].w,X=E.px(b.x+w/2,b.y+w/2),Y=E.py(b.x+w/2,b.y+w/2),U=E.cam.U,k=E.key(b.x+w/2,b.y+w/2),hw=w*64*U*(BT[b.k].line?.95:.86),dn=w*32*U*E.cam.r*2,h=(BT[b.k].soft&&b.k!=='farm'?.55:(BHT[b.k]||1)*.80)*Math.max(.12,NIS)*E.VZ*U*1.25;if(x>X-hw&&x<X+hw&&y<Y+dn-Math.abs(x-X)*.5*E.cam.r*2&&y>Y-h-dn*.25&&k>bk){bk=k;best=b}}return best}
function tap(x,y){const w=wld(x,y);if(B){const T=BT[B.k];if(!T.line){B.x=clamp(Math.round(w[0]-T.w/2),0,N-T.w);B.y=clamp(Math.round(w[1]-T.w/2),0,N-T.w)}acts();return}
 const en=pickU(x,y,u=>u.o>0&&hos(0,u.o)),bl=pickB(x,y),my=pickU(x,y,u=>u.o===0&&UT[u.k]);
 if(my){const n=performance.now();if(ost[0]===my.id&&n-ost[1]<380){sel=S.u.filter(u=>{if(u.o||u.k!==my.k)return 0;const p=scr(u.x,u.y,u.z||0);return p[2]>0&&p[0]>0&&p[1]>0&&p[0]<W&&p[1]<H}).map(u=>u.id);selB=0;ost=[0,0];fx('tap');acts();panel();return}ost=[my.id,n]}
 if(sel.length&&mode==='patrol'){patrol(w);return}
 if(sel.length){const t=en||(bl&&bl.o&&hos(0,bl.o)?bl:null);if(t){for(const i of sel){const u=um.get(i);if(!u)continue;u.pat=0;u.tg=u.gl=t.id;u.fc=1;u.mo=0;u.blk=0;u.p=[]}flash.push({x:BT[t.k]?t.x+BT[t.k].w/2:t.x,y:BT[t.k]?t.y+BT[t.k].w/2:t.y});fx('rog');return}
  if(bl&&!bl.o&&BT[bl.k].el&&bl.pr>=1&&!(my&&!sel.includes(my.id)&&sel.length===1)){climb(bl);return}
  if(my&&!sel.includes(my.id)){sel=[my.id];fx('tap');acts();return}
  if(!bl||BT[bl.k].soft||BT[bl.k].gate){order(w);return}}
 if(my&&!(bl&&bl.o===0&&BT[bl.k].el&&!my.el)){selP=null;sel=[my.id];selB=0;fx('tap');acts();panel();return}
 const os=!sel.length&&pickP(x,y);sel=[];selP=null;if(os?.u&&!os.u.o&&UT[os.u.k]){sel=[os.u.id];selB=0;fx('tap');acts();panel();return}if(os){selP=os;osT=0;selB=0;fx('tap');acts();panel();return}selB=bl?bl.id:0;if(bl)fx('tap');acts();panel()}
let flash=[],rozT=-9;
const woj_=()=>sel.map(i=>um.get(i)).filter(u=>u&&UT[u.k]&&!u.q);
function patrol(w){mode='';const L=woj_().filter(u=>!u.el&&u.k!=='ram'&&u.k!=='treb'),n=L.length;if(!n){toast('Patrol pójdzie tylko z ziemi. Sprowadź ludzi z murów.',1);acts();panel();return}let X=0,Y=0;for(const u of L){X+=u.x/n;Y+=u.y/n}
 for(const u of L){let x=clamp(w[0]+clamp(u.x-X,-3,3),1,N-2),y=clamp(w[1]+clamp(u.y-Y,-3,3),1,N-2);const c=id(x|0,y|0);if(!free(c)||occ[c]){x=w[0];y=w[1]}u.tg=u.gl=0;u.fc=0;u.blk=0;u.mo=0;u.p=[];u.cx=u.ff=u.gx=undefined;u.gt=0;u.pat={a:[u.x,u.y],b:[x,y],s:0}}
 flash.push({x:w[0],y:w[1]});fx('horn');toast('Oddział patroluje.');acts();panel()}
function rozkaz(k){const L=woj_();if(!L.length)return;
 if(k==='stop'){for(const u of L){u.tg=u.gl=0;u.fc=0;u.blk=0;u.mo=0;u.p=[];u.pat=0;u.cx=u.ff=u.gx=undefined}toast('Stać!')}
 if(k==='pat'){mode=mode==='patrol'?'':'patrol';if(mode)toast(E.HQ?'Kliknij miejsce. Oddział będzie chodził tam i z powrotem.':'Dotknij miejsca. Oddział będzie chodził tam i z powrotem.')}
 if(k==='roz'){if(vt-rozT>4){rozT=vt;toast('Rozpuścić oddział? Kliknij jeszcze raz.',1);return}rozT=-9;let n=0;for(const u of L)if(u.k!=='pan'){u.q=1;um.delete(u.id);S.pop++;n++}S.u=S.u.filter(u=>!u.q);sel=[];toast(n?`Do domów wraca ${n===1?'jeden człowiek':n+' ludzi'}.`:'Pana nie da się odesłać.',!n)}
 fx('tap');acts();panel()}
// --- kto to jest i co teraz robi
let selP=null,KT=[],osT=0;
const NZ_={rolnik:['Rolnik','Pracuje w zagrodzie.'],rolnik0:['Rolnik','Pracuje w zagrodzie.'],drwal:['Drwal','Pracuje w tartaku.'],drwal0:['Drwal','Pracuje w tartaku.'],sadow:['Przekupka','Sprzedaje jabłka na targu.'],lowca:['Myśliwy','Szykuje łuk i strzały.'],kamien:['Kamieniarz','Obrabia kamień.'],gornik:['Górnik','Odpoczywa przed zejściem pod ziemię.'],kowal:['Kowal','Kuje oręż z rudy i drewna.'],pogan:['Poganiacz wołu','Dogląda zaprzęgu.'],kup1:['Kupiec','Waży monety i targuje się o cenę.'],kup2:['Kupiec','Zachwala swój towar.'],gosc1:['Gość karczmy','Pije piwo i gawędzi.'],gosc2:['Gość karczmy','Pije piwo i gawędzi.'],bez1:['Wolny poddany','Czeka na pracę.'],bez2:['Wolny poddany','Czeka na pracę.'],cow:['Krowa','Pasie się przy zagrodzie.'],sheep:['Owca','Skubie trawę.'],pig:['Świnia','Ryje w ziemi za jedzeniem.'],hen:['Kura','Grzebie w ziemi i dziobie ziarno.'],pies:['Pies','Pilnuje obejścia.'],dog:['Pies','Pilnuje obejścia.'],kon:['Koń','Czeka przy koszarach.'],wolp:['Wół','Ciągnie sanie z kamieniem.'],wol:['Wół','Ciągnie sanie z kamieniem.']};
const ZAW={wood:'Drwal',farm:'Rolnik',orch:'Sadowniczka',quarry:'Kamieniarz',mine:'Górnik',lowc:'Myśliwy',smith:'Kowal',mill:'Młynarz',market:'Kupiec',inn:'Karczmarz'},FIG={wood:'drwal',farm:'rolnik',orch:'sadow',quarry:'kamien',mine:'gornik',lowc:'lowca',smith:'kowal',mill:'rolnik',market:'kup1',inn:'gosc1'};
function coRobi(u){const b=bm.get(u.b);if(!b)return'Wraca do domu.';const id_=u.p.length,h=u.ph;
 if(u.ox2)return h===0?(id_?'Wraca do kamieniołomu.':'Czeka, aż kamieniarz nałupie kamienia.'):h===1?'Ładuje głazy na sanie.':id_?'Wiezie kamień do składu.':'Zrzuca kamień w składzie.';
 if(b.no===1)return'Droga odcięta. Nie może dojść.';
 if(b.k==='lowc')return h===1?'Tropi jelenia.':h===2?'Mierzy z łuku do jelenia.':h===3?'Idzie po upolowaną zwierzynę.':h===4?'Niesie dziczyznę do spichlerza.':'Wypatruje tropów.';
 if(b.k==='wood')return h===1?(id_?'Idzie do lasu po drewno.':'Ścina drzewo.'):h===2?'Niesie pień do tartaku.':h===3?'Piłuje deski.':h===5?'Niesie deski do składu.':h===6?'Układa deski w składzie.':b.no===2?'Nie ma drzew w pobliżu.':'Szuka drzewa do ścięcia.';
 if(h===1&&seas()===3&&b.k!=='mine')return b.k==='quarry'?'Zimą kamieniołom stoi. Czeka na odwilż.':'Zimą nic nie rośnie. Czeka na wiosnę.';
 if(b.k==='farm')return h===5?'Niesie zboże do spichlerza.':h===6?'Zsypuje zboże w spichlerzu.':h===1?'Żnie i wiąże zboże.':'Wraca na pole.';
 if(b.k==='orch')return h===5?'Niesie jabłka do spichlerza.':h===6?'Zsypuje jabłka w spichlerzu.':h===1?'Zrywa jabłka.':'Wraca do sadu.';
 if(b.k==='quarry')return(b.zap||0)>=6?'Czeka, aż wół zabierze kamień.':'Łupie kamień.';
 if(b.k==='mine')return h===1?(u.hid?'Kopie rudę pod ziemią.':'Schodzi do kopalni.'):h===5?'Niesie rudę do składu.':h===6?'Zrzuca rudę w składzie.':'Wraca do kopalni.';
 return`Pracuje: ${BT[b.k].n}.`}
function coWoj(u){const t=u.tg&&get(u.tg);if(t&&!t.q&&!t.dead){const n=BT[t.k]?BT[t.k].n.toLowerCase():UT[t.k]?UT[t.k].n.toLowerCase():'chłop';return dist(u,t)<=rngOf(u)+.3?(STRZ[u.k]||u.k==='treb'?`Strzela. Cel: ${n}.`:`Walczy. Cel: ${n}.`):`Rusza na wroga. Cel: ${n}.`}
 if(u.pat)return'Patroluje.';if(u.p.length||u.mv)return'Maszeruje.';if(u.el)return'Pilnuje murów.';if(u.o)return hos(0,u.o)?'Stoi na straży wrogiego dworu.':'Strzeże dworu.';return['Stoi w miejscu i nie ustąpi.','Broni swojej pozycji.','Szuka wroga.'][u.po??1]}
function pickP(x,y){let b=null,m=1;const pr=(X,Y,z,hh,s,o)=>{const p=scr(X,Y,z),q=scr(X,Y,z+hh);if(!(p[2]>0))return;const H2=Math.max(12,p[1]-q[1]),w=Math.max(11,H2*s),dy=y<q[1]?q[1]-y:y>p[1]?y-p[1]:0,d=Math.hypot((x-p[0])/w,dy/9);if(d<m){m=d;b=o}};
 for(const u of S.u)if(!u.q&&!u.hid)pr(u.wx??u.x,u.wy??u.y,u.z||0,u.k==='horse'?1.8:1.35,u.k==='horse'?.5:.34,{u});for(const z of S.zw)pr(z.x,z.y,0,.9,.6,{z});if(b)return b;
 for(const k of KT)if(NZ_[k[0]]&&!k[4])pr(k[1],k[2],k[3]||0,E.meta[k[0]].w?1.35:k[0]==='hen'?.35:.8,E.meta[k[0]].w?.34:.7,{d:{n:k[0],x:k[1],y:k[2]}});return b}
function osoba(){const q=selP;if(!q)return null;if(q.u){const u=q.u;if(u.q||!um.has(u.id))return null;if(u.k==='w'){const b=bm.get(u.b);if(!b)return null;return{n:u.ox2?'Poganiacz wołu':ZAW[b.k]||'Poddany',f:u.ox2?'pogan':FIG[b.k]||'bez1',t:coRobi(u),s:`Miejsce pracy: ${BT[b.k].n}`+(u.o?`. Służy: ${lord(u.o).n}`:''),x:u.x,y:u.y}}
  const L=u.k==='pan'&&u.o?lord(u.o).n:UT[u.k].n;return{n:L,f:u.k,t:coWoj(u),s:u.o===9?'Zbój':u.o?`${hos(0,u.o)?'Wróg':rel(u.o)>0?'Sojusznik':'Rozejm'}, służy: ${lord(u.o).n}`:'Twoje wojsko',h:u.hp/u.mx,hp:`Życie ${Math.max(0,Math.ceil(u.hp))} z ${Math.round(u.mx)}`,x:u.x,y:u.y}}
 if(q.z){const z=q.z;if(z.rm||!S.zw.includes(z))return null;return{n:'Jeleń',f:'deer',t:z.x0?'Upolowany. Myśliwy zaraz po niego przyjdzie.':z.v>1?'Spłoszony, ucieka.':z.v?'Idzie na nowe pastwisko.':'Skubie trawę.',s:'Dzika zwierzyna',x:z.x,y:z.y}}
 const d=q.d;let m=1.2,g=null;for(const k of KT)if(k[0]===d.n){const e=Math.hypot(k[1]-d.x,k[2]-d.y);if(e<m){m=e;g=k}}if(g){d.x=g[1];d.y=g[2];d.t=vt}else if(vt-(d.t||vt)>1.5)return null;const kp=S.b[0],bl=kp&&Math.hypot(d.x-kp.x-1.5,d.y-kp.y-1.5)<7&&/^(gosc|bez|kup2|pogan)/.test(d.n)&&!S.b.some(b=>(b.k==='inn'||b.k==='market')&&Math.hypot(b.x+1-d.x,b.y+1-d.y)<2.2),I=bl?['Wolny poddany','Czeka przy dworze na pracę. Postaw warsztat albo zwerbuj go do wojska.']:NZ_[d.n];return{n:I[0],f:d.n,t:I[1],s:E.meta[d.n].w?'Twój poddany':'Zwierzę domowe',x:d.x,y:d.y}}
function osH(){const o=osoba();if(!o){selP=null;return''}if(!TH3['o_'+o.f])TH3['o_'+o.f]=E.mini(o.f,296,216,.03);return`<div class="osb"><canvas width="148" height="108" data-un="o_${o.f}"></canvas><div><b>${o.n}</b><p id="osT">${o.t}</p><small>${o.s}</small>${o.h!==undefined?`<i class="hpz"><s id="osH" style="width:${Math.max(0,o.h*100)}%"></s></i><small id="osL">${o.hp}</small>`:''}</div></div>`}
function osobaT(dt){if(selP){const o=osoba();if(!o){selP=null;panel();return}ringM(o.x,o.y,null,.32,[1,.90,.36,.95],.035);if((osT-=dt)<0){osT=.3;const e=$('osT');if(e){if(e.textContent!==o.t)e.textContent=o.t;if(o.h!==undefined&&$('osH')){$('osH').style.width=Math.max(0,o.h*100)+'%';$('osL').textContent=o.hp}}}}
 else if(sel.length===1&&(osT-=dt)<0){osT=.3;const u=um.get(sel[0]),e=$('osT');if(u&&e&&UT[u.k])e.textContent=coWoj(u)}}
const send=(u,x,y)=>{u.pat=0;u.gx=undefined;u.tg=u.gl=0;u.fc=0;u.blk=0;u.mo=1;u.cx=undefined;u.ff=undefined;const c=elB(id(x|0,y|0));u.up=c&&c.o===0?1:0;const r=path(u.x,u.y,x,y,0,0,u.el?1:0);u.p=r.p;return r.ok};
function order(w){const L=sel.map(i=>um.get(i)).filter(Boolean),n=L.length;if(!n)return;let X=0,Y=0;for(const u of L){X+=u.x/n;Y+=u.y/n}const dl=Math.hypot(w[0]-X,w[1]-Y),fa=dl>.6?Math.atan2(w[0]-X,w[1]-Y):(L[0].rf??0),fx_=Math.sin(fa),fy=Math.cos(fa),kol=Math.max(1,Math.ceil(Math.sqrt(n*1.8))),R={sword:0,spear:0,horse:1,pan:2,bow:3,luk:3,ram:4,treb:5};
 const wz=n>1&&n<=80;L.sort((a,b)=>(R[a.k]-R[b.k])||((a.x-X)*fy-(a.y-Y)*fx_)-((b.x-X)*fy-(b.y-Y)*fx_));const st=L.some(u=>u.k==='horse'||u.k==='ram'||u.k==='treb')?.86:.62;
 for(let r=0;r*kol<n;r++){const Q=L.slice(r*kol,r*kol+kol).sort((a,b)=>((a.x-X)*fy-(a.y-Y)*fx_)-((b.x-X)*fy-(b.y-Y)*fx_));Q.forEach((u,k)=>{const sx=(k-(Q.length-1)/2)*st,sy=-r*st;send(u,clamp(w[0]+fy*sx+fx_*sy,0,N-1),clamp(w[1]-fx_*sx+fy*sy,0,N-1));if(wz&&!u.el){u.cx=clamp(w[0]+fy*sx+fx_*sy,0,N-1);u.cy=clamp(w[1]-fx_*sx+fy*sy,0,N-1)}u.ff=fa})}flash.push({x:w[0],y:w[1]});fx('tap')}
// wejście na mur lub basztę; nadmiar ludzi rozchodzi się po sąsiednich murach
function climb(b){const us=sel.map(i=>um.get(i)).filter(u=>u&&u.k!=='ram'&&u.k!=='treb'&&u.k!=='horse');if(!us.length)return toast('Na mury wejdą tylko piesi.',1);const seen=new Set([b.id]),L=[b];for(let i=0;i<L.length&&L.length<40;i++){const q=L[i],w=BT[q.k].w;for(let y=-1;y<=w;y++)for(let x=-1;x<=w;x++){if((x<0||x>=w)&&(y<0||y>=w))continue;if(!inb(q.x+x,q.y+y))continue;const n=elB(id(q.x+x,q.y+y));if(n&&n.o===0&&!seen.has(n.id)){seen.add(n.id);L.push(n)}}}
 const sl=[];for(const q of L){const w=BT[q.k].w;for(let i=0;i<(w>1?10:2);i++)sl.push([q.x+(i%w)+.5,q.y+((i/w|0)%w)+.5])}let bad=0;us.forEach((u,i)=>{const s=sl[Math.min(i,sl.length-1)];if(!send(u,s[0],s[1]))bad++});toast(bad===us.length?'Nie ma tam dojścia.':'Na mury!',bad===us.length);fx(bad===us.length?'bad':'horn');flash.push({x:b.x+BT[b.k].w/2,y:b.y+BT[b.k].w/2})}
const GR={};const klaw=e=>e.key.length===1?e.key.toLowerCase():e.key;
addEventListener('keydown',e=>{if(!running||!$('modal').hidden||e.target.tagName==='INPUT')return;const k=klaw(e);if(/^[1-9]$/.test(k)){if(e.ctrlKey||e.metaKey){e.preventDefault();GR[k]=sel.slice();toast(`Oddział ${k}: ${sel.length} ludzi.`)}else if(GR[k]){sel=GR[k].filter(i=>um.has(i));selB=0;const u=um.get(sel[0]);if(u&&e.repeat){cam.x=u.x;cam.y=u.y}acts();panel()}return}if(e.ctrlKey||e.metaKey||e.altKey)return;if('wasdqerf'.includes(k)&&k.length===1||k.startsWith('Arrow')||k==='PageUp'||k==='PageDown'){KL.add(k);e.preventDefault();return}if(e.repeat)return;
 ({v(){nis=nis?0:1},Tab(){e.preventDefault();$('hud').classList.toggle('bez')},Escape(){if(!KO.hidden)return zamknijK();if(B||mode||sel.length||selB||selP)anuluj();else pauseM()},' '(){e.preventDefault();paused=!paused;acts()},x(){burzTryb()},Delete(){burzTryb()},h(){cam.x=HOME[0]+2;cam.y=HOME[1]+3},z(){if(B&&BT[B.k].dom){B.r=((B.r||0)+1)%4}},'+'(){speed=Math.min(3,speed+1);acts()},'-'(){speed=Math.max(1,speed-1);acts()}})[k]?.()});
addEventListener('keyup',e=>KL.delete(klaw(e)));addEventListener('blur',()=>KL.clear());
function burzTryb(){B=null;sel=[];selB=0;mode=mode==='burz'?'':'burz';hov=null;cv.style.cursor=mode?KURSOR:'default';if(mode)toast(E.HQ?'Kliknij budynek, by go zburzyć. Prawy przycisk kończy.':'Dotknij budynku, by go zburzyć.');acts();panel()}
// ruch kamery co klatkę, więc bez szarpania
function kamera(dt){const cN=nis?.10:1;if(NIS!==cN){NIS+=(cN-NIS)*Math.min(1,dt*9);if(Math.abs(NIS-cN)<.006)NIS=cN}if(cam.td!==undefined){cam.d+=(cam.td-cam.d)*Math.min(1,dt*11);if(Math.abs(cam.td-cam.d)<.01){cam.d=cam.td;delete cam.td}camc()}if(cam.tt!==undefined){const d=cam.tt-(cam.tl||0);cam.tl=(cam.tl||0)+d*Math.min(1,dt*7);if(Math.abs(d)<.004){cam.tl=cam.tt;delete cam.tt}}
 if(!KL.size)return;const h=k=>KL.has(k)?1:0,a=h('d')+h('ArrowRight')-h('a')-h('ArrowLeft'),b=h('s')+h('ArrowDown')-h('w')-h('ArrowUp');if(a||b){const v=cam.d*1.05*dt/Math.hypot(a,b),q=Math.sin(cam.yaw),c=Math.cos(cam.yaw);cam.x+=(c*a+q*b)*v;cam.y+=(-q*a+c*b)*v;camc()}const o=h('e')-h('q');if(o&&vt-(kamera.o||0)>.35){kamera.o=vt;obroc(o)}const n=h('r')+h('PageUp')-h('f')-h('PageDown');if(n){delete cam.tt;cam.tl=clamp((cam.tl||0)+n*.9*dt,-.75,.95)}}
let krawedz=null;addEventListener('pointermove',e=>{krawedz=e.pointerType==='mouse'?[e.clientX,e.clientY]:null});document.addEventListener('mouseleave',()=>krawedz=null);
const kraw=dt=>{if(!krawedz||drag||pin)return;const[x,y]=krawedz,g=7,a=x<g?-1:x>W-g?1:0,b=y<g?-1:y>H-g?1:0;if(!a&&!b)return;const v=cam.d*.9*dt,s=Math.sin(cam.yaw),c=Math.cos(cam.yaw);cam.x+=c*a*v+s*b*v;cam.y+=-s*a*v+c*b*v;camc()};
$('mini').addEventListener('pointerdown',e=>{const r=e.currentTarget.getBoundingClientRect(),a=((e.clientX-r.left)/r.width-.5)*192/(136/N),b=((e.clientY-r.top)/r.height-.5)*192/(136/N),c=Math.cos(-cam.yaw),s=Math.sin(-cam.yaw);cam.x=N/2+a*c-b*s;cam.y=N/2+a*s+b*c;camc()});

/* ---------- interfejs ---------- */
let tT=0;function toast(t,bad){const e=$('toast');e.textContent=t;e.classList.toggle('zle',!!bad);e.style.opacity=1;tT=3.600;if(bad)say(t)}
function talk(o,i){const f=lord(o);toast(`${f.n}: „${f.q[i]}”`,i<2);say(f.q[i])}
let hT='',oT='';const rokG=()=>1670+(S.cfg.m||0)+(S.t/SLEN/4|0);
function hud(){if(!S||!running)return;const r=S.res;const h=Object.keys(RES).map(k=>`<span>${ic(k)}${Math.floor(r[k])}</span>`).join('')+`<span>${ic('pop')}${S.pop}/${cap()}<small class="${msc>S.pop?'zl':''}">${msc>S.pop?'brakuje '+(msc-S.pop):'wolni '+idle()}</small></span><span>${ic('mood')}${Math.round(S.mood)}</span><span class="cz">${SEAS[seas()]}, ${rokG()}</span>`;if(h!==hT)$('res').innerHTML=hT=h;
 let o=`<b>${S.cfg.m!=null?MIS[S.cfg.m].n:'Potyczka'}</b>`+obs().map(q=>{const[t,a,b]=obst(q);return`<div class="${a>=b?'ok':''}">${t}${b>1?Math.min(a,b)+'/'+b:a>=b?'gotowe':b===1&&q[0]==='b'?'0/1':''}</div>`}).join('');if(S.raid&&S.raid.nx<60)o+=`<div>Najazd za ${Math.ceil(S.raid.nx)} s</div>`;if(S.cfg.lim)o+=`<div>Zostało pór roku: ${Math.max(0,Math.ceil(S.cfg.lim-S.t/SLEN))}</div>`;if(o!==oT)$('obj').innerHTML=oT=o;mini()}
function acts(){let h='';if(B){const T=BT[B.k],n=T.line?B.cells.length:1;h=`${T.dom&&T.w===2?`<button data-a="ob">${ai('rot','Obróć dom')}</button>`:''}<button data-a="no" class="d">${ai('no','Zakończ budowę')}</button>`}
 else{const n=S.u.filter(u=>!u.o&&UT[u.k]).length;h=`<button data-a="pp" class="${paused?'on':''}">${ai(paused?'gr':'pp',paused?'Wznów':'Pauza')}</button><button data-a="sp">${ai(speed>1?'sp':'gr','×'+speed)}</button><button data-a="hm">${ai('hm','Dwór')}</button><button data-a="rot">${ai('rot','Obrót')}</button><button data-a="kat">${ai('kat','Kąt')}</button><button data-a="bu" class="${mode==='burz'?'d on':''}">${ai('bu',mode==='burz'?'Zakończ':'Burz')}</button>`;if(S.riv.some(r=>r.al))h+=`<button data-a="pos">${ai('pos','Posłowie')}</button>`;if(n)h+=`<button data-a="all">${ai('all',`Wojsko (${n})`)}</button>`+`<button data-a="box" class="${mode==='box'?'on':''}">${ai('box','Ramka')}</button>`;if(sel.length)h+=`<button data-a="ds" class="d">${ai('no',`Odznacz (${sel.length})`)}</button>`}
 $('act').innerHTML=h}
$('act').addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;fx('tap');({ob(){B.r=((B.r||0)+1)%4},bu:burzTryb,kat(){cam.tt=[.42,-.30,0][(cam.kt=((cam.kt??-1)+1)%3)]},no(){cv.style.cursor='default';B=null;panel()},pp(){paused=!paused},sp(){speed=speed===3?1:speed+1},hm(){cam.x=HOME[0]+2;cam.y=HOME[1]+3},pos(){poslowie()},rot(){obroc(1)},all(){sel=S.u.filter(u=>!u.o&&UT[u.k]).map(u=>u.id);selB=0;toast('Dotknij ziemi, muru albo wroga.');panel()},box(){mode=mode==='box'?'':'box';if(mode)toast(E.HQ?'Przeciągnij myszą wokół oddziału. Możesz też przeciągnąć z klawiszem Shift.':'Przeciągnij palcem wokół oddziału.')},ds(){sel=[];panel()}})[a]();acts()});
const TI={gosp:'<g fill="currentColor"><ellipse cx="7.500" cy="18.600" rx="5" ry="2"/><path d="M2.500 14.600c0 2.700 10 2.700 10 0v1.900c0 2.700-10 2.700-10 0zM2.500 11.200c0 2.700 10 2.700 10 0v1.900c0 2.700-10 2.700-10 0z"/><ellipse cx="7.500" cy="9.500" rx="5" ry="2"/><path d="M13.500 15.700c1 1.700 8 1.500 8-.6v1.900c0 2.300-7.500 2.500-8 .7zM11.500 6.700c0 2.700 10 2.700 10 0v1.900c0 2-5.500 2.500-8.500 1.500-.2-.7-1.500-1.200-1.500-1.500zM13.500 12.200c1 1.700 8 1.500 8-.6v1.900c0 2.300-7.500 2.500-8 .7z"/><ellipse cx="16.500" cy="5" rx="5" ry="2"/></g>',lud:'<g fill="currentColor"><circle cx="5.500" cy="8" r="2.600"/><path d="M1 18.500V15c0-3 2-4 4.500-4 .9 0 1.700.1 2.400.4-1 .9-1.600 2.200-1.600 4v3.100z"/><circle cx="18.500" cy="8" r="2.600"/><path d="M23 18.500V15c0-3-2-4-4.500-4-.9 0-1.700.1-2.400.4 1 .9 1.600 2.200 1.600 4v3.100z"/><circle cx="12" cy="6.700" r="3.200"/><path d="M7.200 20v-4.500c0-3.600 2-4.700 4.800-4.700s4.800 1.100 4.800 4.700V20z"/></g>',obr:'<path d="M12 2c2.600 1.600 5.300 2.400 8.500 2.500 0 8-1.500 13.500-8.500 17.500C5 18 3.500 12.500 3.500 4.500 6.700 4.400 9.400 3.600 12 2z" fill="currentColor"/><path d="M12 4.600c2 1.100 4 1.700 6.300 1.900-.2 6.200-1.500 10-6.300 13z" fill="#0004"/>',woj:'<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M4 3.500 17.500 17M20 3.500 6.500 17" stroke-width="2.200"/><path d="m13.500 19.700 6-6M10.500 19.700l-6-6M18 18l3 3M6 18l-3 3" stroke-width="2"/></g>',targ:'<g fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"><path d="M12 3v17M7.500 20.500h9M4 6.500c3 0 5-1.500 8-1.500s5 1.500 8 1.500"/><path d="m4.500 7-3 7.500h6zM19.500 7l-3 7.500h6z" stroke-linejoin="round"/></g><path d="M1.300 14.500h6.400c-.3 2-1.600 3-3.200 3s-2.900-1-3.200-3zM16.300 14.500h6.400c-.3 2-1.600 3-3.200 3s-2.900-1-3.200-3z" fill="currentColor"/>',dwor:'<path d="M12 2.500 2.500 7.500v2h19v-2zM4.500 11h2.700v7H4.500zM10.600 11h2.800v7h-2.800zM16.800 11h2.700v7h-2.700zM2.500 19.300h19v2.200h-19z" fill="currentColor"/>'};
const AI={pp:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',gr:'<path d="M6 3.500 20 12 6 20.500z"/>',sp:'<path d="M3 4.500 12 12l-9 7.500zM12 4.500 21 12l-9 7.500z"/>',hm:'<path d="M12 3 1.500 10h2.700v10h5.300v-6h5v6h5.300V10h2.700zM6.500 11.500h3V13h-3zM14.500 11.500h3V13h-3z"/>',rot:'<path d="M12 4a8 8 0 1 1-7.600 5.500l2.500.8A5.400 5.400 0 1 0 12 6.600V10L5.800 5.200 12 .8z"/>',kat:'<path d="m12 1.500 3.800 4.300h-2.500v4.900h4.900V8.200L22.500 12l-4.300 3.800v-2.500h-4.900v4.900h2.500L12 22.500l-3.800-4.300h2.500v-4.900H5.800v2.500L1.500 12l4.300-3.800v2.500h4.900V5.800H8.200z"/>',bu:'<path d="m13.500 2 8 5.500-2 3-2-1.300L8.300 22 4.500 19.300 13.200 6.500l-2-1.400z"/>',pos:'<circle cx="8" cy="7.500" r="3.500"/><path d="M1.500 20c0-5 2.500-7.500 6.500-7.500s6.500 2.500 6.500 7.500z"/><circle cx="17" cy="8.500" r="2.900"/><path d="M15 13.300c4.300-1.200 7.500 1 7.500 6.700h-6.200c0-3-.3-5-1.300-6.700z"/>',all:'<path d="m3 2.500 4.500 1 6 6.500-2.600 2.600L4.400 7zM21 2.500l-4.500 1L6.600 14l-2-1.300-1.200 2 2 2L2.300 20 4 21.700l3.200-3.100 2 2 2-1.200-1.300-2L19.600 7zM15 14.500l2-2 1.500 1.500 2-1.300 1.200 2-2 2 3 3.300-1.700 1.700-3.200-3.100-2 2-2-1.200 1.300-2z"/>',box:'<path d="M3 3h5v2H5v3H3zM16 3h5v5h-2V5h-3zM3 16h2v3h3v2H3zM19 16h2v5h-5v-2h3z"/>',no:'<path d="m5 3 7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7-7-7z"/>'};const ai=(k,t)=>`<svg viewBox="0 0 24 24" fill="currentColor">${AI[k]}</svg><span>${t}</span>`;
const med_=i=>`<i class="md" style="background-position:${i*12.5}% 0"></i>`,dob_=i=>`<i class="db" style="background-position:${i*100/6}% 0"></i>`;
const TABS={gosp:'Gospodarka',lud:'Lud',obr:'Obrona',woj:'Wojsko',targ:'Targ',dwor:'Rządy'};
$('tabs').innerHTML=Object.entries(TABS).map(([k,v])=>`<button data-t="${k}">${med_(Object.keys(TABS).indexOf(k))}<span>${v}</span></button>`).join('');
$('tabs').addEventListener('click',e=>{const t=e.target.closest('button')?.dataset.t;if(t){const same=!E.HQ&&t===tab&&!selB&&!B;fx('tap');selB=0;B=null;$('hud').classList.toggle('zw',same&&!$('hud').classList.contains('zw'));setTab(t)}});
function setTab(t){tab=t;selP=null;wojP=0;ostS=sel.join();panel();acts()}
const PR={wood:[4,2],stone:[7,4],iron:[11,6],food:[4,2],arms:[26,15]},price=(k,b)=>P.heir==='dobrawa'?(b?Math.ceil(PR[k][0]*.85):Math.ceil(PR[k][1]*1.200)):PR[k][b?0:1];
const tradeH=()=>`<div class="tgi">${Object.keys(PR).map(k=>`<div class="tg"><b>${ic(k)}${RES[k]}</b><span>masz ${Math.floor(S.res[k])}</span><button data-by="${k}" class="${S.res.gold>=price(k,1)*10?'':'no'}">Kup 10 za ${price(k,1)*10}</button><button data-sl="${k}" class="${S.res[k]>=10?'':'no'}">Sprzedaj za ${price(k,0)*10}</button></div>`).join('')}</div>`;
function recH(){return Object.entries(UT).filter(([k])=>k!=='pan').map(([k,T])=>`<button class="c ${can(T.cost)&&idle()>0?'':'no'}" data-u="${k}" title="${T.ds} Życie ${T.hp}: ${ZBR[k]}."><i class="zyc">${T.hp}</i><canvas width="148" height="108" data-un="${k}"></canvas><span class="nz">${T.n}${koszt(T.cost)}</button>`).join('')}
function govH(){const mn=[10,0,-12,-26],mj=[-16,0,10],z=v=>`<em class="${v<0?'zle':v?'dob':''}">${ic('mood')}${v>0?'+':''}${v}</em>`,D=(k,n,i,v,op)=>`<button class="dk ${S[k]===i?'on':''}" data-g="${k}${i}" title="${op}">${dob_((k==='rat'?4:0)+i)}<span>${n}</span>${z(v)}</button>`,gr=i=>Math.round(S.pop*[0,.3,.55,.85][i]*(P.heir==='dobrawa'?1.25:1)*(perk('tax')?1.2:1)*6);
 const j=(S.pop*.115*[.5,1,1.7][S.rat]-(cnt('inn')?1:0))/10,q=j>0?S.res.food/j/60:99,m=Math.round(S.mood),t=Math.round(moodT());
 return`<div class="gb rz1"><p>Podatki: <b>${gr(S.tax)}</b> gr na minutę</p><div>${['Brak','Lekkie','Wysokie','Zdzierstwo'].map((n,i)=>D('tax',n,i,mn[i],`${gr(i)} groszy na minutę`)).join('')}</div></div><div class="gb rz1"><p>Stół: żywności na <b>${q>60?'długo':q<1?'chwilę':Math.round(q)+' min'}</b></p><div>${['Skromny','Zwykły','Obfity'].map((n,i)=>D('rat',n,i,mj[i],['Pół porcji na głowę','Zwykła porcja','Prawie dwie porcje na głowę'][i])).join('')}</div></div><div class="gb nas"><p>Nastrój ludu</p><div class="nsr">${ic('mood')}<b class="${t<25?'zle':t<PRZ?'tak':'dob'}">${m}</b><small>${t===m?'':(t>m?'rośnie do ':'spada do ')+t}</small></div><i class="nsp"><s style="left:${clamp(m,2,98)}%"></s></i><span>${t<25?'Ludzie będą odchodzić.':t<PRZ?'Nikt nowy nie przybywa.':'Ludzie są zadowoleni.'}</span></div><div class="gb nas wr"><p>Wolne ręce</p><div><canvas width="148" height="108" data-sp="bez"></canvas><b>${idle()}</b></div><span>z ${S.pop} ludzi</span></div>`}
const zpas=L=>`<div class="zps">${L.map(([i,n,v])=>`<div>${i?ic(i):''}<span>${n}</span><b>${v}</b></div>`).join('')}</div>`;
function zapH(b){const r=S.res,f=Math.floor;if(b.k==='store')return zpas([['wood','Drewno',f(r.wood)],['stone','Kamień',f(r.stone)],['iron','Ruda',f(r.iron)],['arms','Oręż',f(r.arms)],['gold','Złoto',f(r.gold)]]);const z=zyw(),j=(S.pop*.115*[.5,1,1.7][S.rat]-(cnt('inn')?1:0))/10,m=j>0?r.food/j/60:99;return zpas([['food','Zboże',f(z.z)],['','Mięso',f(z.m)],['','Owoce',f(z.o)],['','Razem',f(r.food)],['','Starczy na',m>60?'długo':m<1?'chwilę':`ok. ${Math.round(m)} min`]])}
// zaznaczone wojsko: obrazki oddziałów z liczbą i zdrowiem, dotknięcie zostawia tylko ten rodzaj
let ostS='',wojP=0;
function wojH(){const g={};for(const i of sel){const u=um.get(i);if(!u||!UT[u.k])continue;const q=g[u.k]||(g[u.k]={n:0,h:0,m:0});q.n++;q.h+=u.hp;q.m+=u.mx}const L=woj_(),po=L.length&&L.every(u=>(u.po??1)===(L[0].po??1))?L[0].po??1:-1,jed=L.length===1?`<div class="osb jd"><div><b>${UT[L[0].k].n}</b><p id="osT">${coWoj(L[0])}</p><small>${ZBR[L[0].k]}</small></div></div>`:'';return Object.keys(UT).filter(k=>g[k]).map(k=>{const q=g[k],p=Math.round(q.h/q.m*100);return`<button class="c zw_" data-z="${k}" title="Życie ${Math.round(q.h)} z ${Math.round(q.m)}: ${ZBR[k]}. Kliknij, by zostawić tylko ten oddział."><canvas width="148" height="108" data-un="${k}"></canvas><em>${q.n}</em><i class="hpz"><s style="width:${p}%;background:${p>60?'#5e8f2e':p>30?'#c08a1e':'#b0301c'}"></s></i><span class="nz ${UT[k].n.length>9?'dl':''}">${UT[k].n}</span></button>`}).join('')+jed+`<div class="gb pst"><p>Postawa</p><div>${[['Stój','Nie rusza się z miejsca. Bije tylko tych, którzy podejdą.'],['Broń','Odpiera wroga w pobliżu i wraca na pozycję.'],['Atakuj','Sam szuka wroga w okolicy i goni go do skutku.']].map((q,i)=>`<button data-po="${i}" class="${po===i?'on':''}" title="${q[1]}">${med_(6+i)}<span>${q[0]}</span></button>`).join('')}</div></div><div class="gb rzk"><button data-rz="stop" title="Przerywa marsz i walkę.">Stop</button><button data-rz="pat" class="${mode==='patrol'?'on':''}" title="Oddział chodzi tam i z powrotem.">Patrol</button><button data-rz="roz" title="Żołnierze wracają do zwykłej pracy. Oręż przepada.">Rozpuść</button></div>`}
function panel(){if(!S)return;{const q=sel.join();if(q!==ostS){ostS=q;wojP=q?1:0}}if(B||selB)$('hud').classList.remove('zw');const p=$('pan');let h='';for(const b of $('tabs').children)b.className=b.dataset.t===tab&&!selB?'on':'';
 const b=selB&&bm.get(selB);
 if(B){const T=BT[B.k];h=`<div class="info" style="width:100%"><b>${T.n}</b>${T.d}<div style="margin-top:6px">${costH(cost(B.k))}</div></div>`}
 else if(b){const T=BT[b.k];h=`<div class="info"><b>${T.n}</b>${b.o?'Własność: '+lord(b.o).n+(hos(0,b.o)?'. Zaznacz wojsko i dotknij, by uderzyć.':rel(b.o)>0?'. To twój sojusznik.':'. Trwa rozejm.'):T.d}<br>${!b.o&&T.j?(!b.on?'<span style="color:#ff9d8a">Brak rąk do pracy.</span> '+czemu()+' ':b.no===1?'<span style="color:#ff9d8a">Droga odcięta. Wstaw bramę.</span> ':b.no===2?'<span style="color:#ff9d8a">Brak drzew w pobliżu.</span> ':b.no===3?'<span style="color:#ff9d8a">Brak zwierzyny w okolicy.</span> ':'Praca wre. '):''}Wytrzymałość ${Math.ceil(b.hp)}/${Math.round(b.mx)}</div>${!b.o&&(b.k==='store'||b.k==='spich')?zapH(b):''}`;
  if(!b.o){if(b.k==='barr'&&b.pr>=1)h+=recH();if(b.k==='market'&&b.pr>=1)h+=tradeH();if(b.k==='keep')h+=govH();h+=`<div class="v sg" style="display:grid">${b.hp<b.mx-1?'<button data-x="rep">Napraw</button>':''}${b.k!=='keep'&&b.k!=='store'&&b.k!=='spich'?'<button data-x="del">Rozbierz</button>':''}</div>`}}
 else if(selP&&!sel.length&&(h=osH()));
 else if(wojP&&sel.length)h=wojH();
 else if(tab==='woj')h=cnt('barr')?recH():'<div class="info"><b>Najpierw koszary</b>Postaw je w zakładce Obrona. Potem werbuj tu ludzi: każdy żołnierz to jeden wolny poddany.</div>';
 else if(tab==='dwor')h=govH();
 else if(tab==='targ')h=cnt('market')?tradeH():`<button class="c ${can(cost('market'))?'':'no'}" data-b="market"><canvas width="148" height="108" data-sp="market"></canvas><span class="nz">${BT.market.n}${koszt(cost('market'))}</button><div class="info" style="align-self:center"><b>Najpierw postaw targ</b>Kliknij go i wskaż miejsce. Potem kupisz i sprzedasz tu drewno, kamień, rudę, żywność i oręż.</div>`;
 else h=Object.entries(BT).filter(([,T])=>T.c===tab).map(([k,T])=>`<button class="c ${can(cost(k))?'':'no'}" data-b="${k}" title="${T.d}"><canvas width="148" height="108" data-sp="${k}"></canvas><span class="nz ${T.n.length>9?'dl':''}">${T.n}${koszt(cost(k))}</button>`).join('');
 const sc=p.scrollLeft;p.innerHTML=h;p.scrollLeft=sc;
 for(const c of p.querySelectorAll('canvas'))c.getContext('2d').drawImage(TH3[c.dataset.sp||c.dataset.un],0,0,148,108)}
$('pan').addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
 if(d.po){for(const u of woj_()){u.po=+d.po;u.gx=undefined;if(!u.fc){u.tg=0;u.p=u.mo?u.p:[]}}fx('horn');toast(['Oddział stoi w miejscu.','Oddział broni pozycji.','Oddział sam szuka wroga.'][d.po]);panel();return}if(d.rz){rozkaz(d.rz);return}
 if(d.z){fx('tap');sel=sel.filter(i=>um.get(i)?.k===d.z);acts();panel();return}
 if(d.b){fx('tap');startB(d.b)}
 if(d.u){const T=UT[d.u];if(idle()<1){fx('bad');toast('Brak wolnych rąk. Postaw chaty albo zadbaj o nastrój.',1)}else if(!can(T.cost)){fx('bad');toast('Za mało surowców. '+T.ds,1)}else{pay(T.cost);S.pop--;const b=bm.get(selB)?.k==='barr'?bm.get(selB):S.b.find(b=>!b.o&&b.k==='barr');addU(d.u,0,b.x+.3+Math.random()*1.400,b.y+2.300);fx('hit');toast(`${T.n} staje w szeregu.`)}}
 if(d.by){const c=price(d.by,1)*10;if(S.res.gold>=c){S.res.gold-=c;S.res[d.by]+=10;fx('coin')}else{fx('bad');toast('Za mało groszy.',1)}}
 if(d.sl){if(S.res[d.sl]>=10){S.res[d.sl]-=10;S.res.gold+=price(d.sl,0)*10;fx('coin')}else{fx('bad');toast('Nie masz dziesięciu sztuk.',1)}}
 if(d.g){S[d.g.slice(0,3)]=+d.g[3];fx('tap')}
 if(d.x){const b=bm.get(selB);if(d.x==='rep'){const k=BT[b.k].cost?.stone||b.k==='keep'?'stone':'wood',n=Math.max(1,Math.ceil((1-b.hp/b.mx)*(b.k==='keep'?60:(BT[b.k].cost[k]||4)*.6)));if(S.res[k]>=n){S.res[k]-=n;b.hp=b.mx;fx('build')}else toast(`Naprawa wymaga: ${RES[k].toLowerCase()} ${n}.`,1)}else{const c=cost(b.k);for(const k in c)S.res[k]+=c[k]>>1;S.b=S.b.filter(q=>q!==b);puff(b);reocc();selB=0;fx('fall')}}
 if(!d.b)panel();acts();hud()});
$('pause').onclick=pauseM;$('obj').onclick=()=>S.cfg.m!=null&&brief(MIS[S.cfg.m]);
function modal(h,bt){const m=$('modal');m.onclick=null;m.innerHTML=`<div>${h}</div>`;for(const b of bt.filter(Boolean)){const e=document.createElement('button');e.className='btn '+(b[2]||'');e.textContent=b[0];e.onclick=()=>{fx('tap');m.hidden=true;b[1]()};m.firstChild.append(e)}m.hidden=false;for(const c of m.querySelectorAll('canvas[data-p]'))face1(c);m.querySelector('.btn')?.focus({preventScroll:true})}
const face1=c=>crest(c,c.dataset.p);
const cvP=(w,s=84)=>`<canvas data-p="${w}" width="${Math.round(s*3.2)}" height="${Math.round(s*3.84)}" style="width:${s}px;height:${s*1.200}px"></canvas>`;
function brief(m){paused=true;modal(`<div class="who">${cvP(typeof m.who==='number'?m.who:'ja',118)}<div><h2>${m.n}</h2><span>${typeof m.who==='number'?FOE[m.who].n+', '+FOE[m.who].t:P.name+', '+HEIR[P.heir].n.toLowerCase()}</span></div></div><p>${m.tx}</p><b>Cele</b><ul>${m.ob.map(o=>{const q=obst(o);return`<li>${q[0]}${o[0]==='k'?'':q[2]}</li>`}).join('')}</ul>`,[['Do dzieła',()=>{paused=false;acts()},'p']])}
function poslowie(msg){paused=true;const R=S.riv.filter(r=>r.al),m=$('modal'),st=o=>rel(o)>0?'sojusznik':rel(o)?'wojna':'rozejm';
 m.innerHTML=`<div><h2>Posłowie</h2>${msg?`<p><b>${msg}</b></p>`:'<p>Złoto otwiera bramy szybciej niż taran.</p>'}${R.map(r=>{const o=r.o,l=lord(o),b=(k,t,c)=>`<button data-p="${k}${o}" ${c&&S.res.gold<c?'disabled':''}>${t}${c?` (${c} gr)`:''}</button>`;return`<div class="pos">${cvP(S.cfg.L[o-1],78)}<div><b>${l.n}</b><span>${l.t}, ${st(o)}</span><div class="pb">${rel(o)<0?b('t','Rozejm',50*r.lv+20):''}${rel(o)===0?b('a','Sojusz',90*r.lv+30):''}${rel(o)<=0?b('g','Podarek',40):''}${rel(o)>0?b('w','Do ataku!')+b('z','Poproś o zapasy'):''}${rel(o)>=0&&!(S.cfg.al||[]).includes(o)?b('x','Zerwij'):''}</div></div></div>`}).join('')}<button class="btn p" data-p="q0">Wróć do gry</button></div>`;m.hidden=false;for(const c of m.querySelectorAll('canvas[data-p]'))face1(c);
 m.onclick=e=>{const q=e.target.closest('button')?.dataset.p;if(!q)return;fx('tap');const k=q[0],o=+q.slice(1),r=S.riv.find(r=>r.o===o);if(k==='q'){m.hidden=true;m.onclick=null;paused=false;acts();hud();return}
  const l=lord(o),my=S.u.filter(u=>!u.o&&UT[u.k]).length,his=S.u.filter(u=>u.o===o).length,p=.30+S.fav[o]+(my>his?.30:0)+(S.mood>60?.1:0);let t='';const ost=S.riv.filter(r=>r.al&&rel(r.o)<0&&r.o!==o).length;
  if(k==='g'){S.res.gold-=40;S.fav[o]+=.18;t=`${l.n} przyjmuje podarek i mruczy coś mniej groźnego.`;fx('coin')}
  if(k==='t'||k==='a'){const c=k==='t'?50*r.lv+20:90*r.lv+30;if(S.t<(S.cd['p'+o]||0))t='Posłowie jeszcze nie wrócili. Spróbuj za chwilę.';else if(k==='a'&&!ost)t='Bez wspólnego wroga nikt nie zawiera sojuszy.';else if(Math.random()<p-(k==='a'?.1:0)){S.res.gold-=c;if(k==='t'){S.rel[o]=0;(S.tru=S.tru||{})[o]=S.t+240;t='Rozejm zawarty. Potrwa około czterech minut.'}else{S.rel[o]=1;t=`${l.n} staje po twojej stronie!`;fx('win')}fx('coin')}else{S.cd['p'+o]=S.t+45;S.fav[o]+=.05;t=`${l.n} odsyła posła z niczym. Podarek mógłby pomóc.`;fx('bad')}}
  if(k==='w'){if(S.t<(S.cd['w'+o]||0))t='Jego wojsko dopiero się zbiera.';else{r.wv=0;S.cd['w'+o]=S.t+120;t=`${l.n} zbiera ludzi i rusza na wroga.`;fx('horn')}}
  if(k==='z'){if(S.t<(S.cd['z'+o]||0))t='Dopiero co przysłał wozy. Nie przeginaj.';else{S.cd['z'+o]=S.t+150;S.res.food+=35;S.res.wood+=35;S.res.stone+=15;t='Przyjechały wozy z żywnością, drewnem i kamieniem.';fx('coin')}}
  if(k==='x'){S.rel[o]=-1;if(S.tru)delete S.tru[o];S.fav[o]-=.2;t=`${l.n} zapamięta tę zniewagę.`;fx('horn')}
  for(const u of S.u)if(u.tg){const g=get(u.tg);if(g&&!hos(u.o,g.o)){u.tg=u.gl=0;u.fc=0;u.p=[]}}poslowie(t)}}
const pelny=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})};
function pauseM(){paused=true;const tg=(k,n)=>[`${n}: ${P[k]?'tak':'nie'}`,()=>{flip(k);pauseM()}];modal('<img class="lg" src="logo-28.webp" alt="Szlacheckie nasienie"><h2>Pauza</h2>',[['Wróć do gry',()=>{paused=false;acts()},'p'],tg('music','Muzyka'),tg('sfx','Odgłosy'),tg('voice','Głos doradcy'),document.fullscreenEnabled&&[document.fullscreenElement?'Zamknij pełny ekran':'Pełny ekran',()=>{pelny();paused=false;acts()}],['Zacznij od nowa',()=>start(S.cfg)],['Zapisz i wyjdź do menu',()=>{saveS();home()}]])}
function flip(k){P[k]=P[k]?0:1;saveP();if(ac){mus.gain.value=P.music?.30:0;sfxG.gain.value=P.sfx?.75:0}}
/* ---------- stół w menu: płomienie świec żyją, a ich blask drga na całej scenie ---------- */
const Scena=(()=>{let g,p,u,tx=0,c,im,on=0,tl=0,k=1,ox=0,oy=0;const IW=1344,IH=756;
const V=`attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const F=`precision highp float;varying vec2 v;uniform sampler2D I;uniform vec2 S;uniform vec4 T;uniform float t;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float n=i.x+i.y*57.;return mix(mix(h(n),h(n+1.),f.x),mix(h(n+57.),h(n+58.),f.x),f.y);}
float moc(float s){float a=n1(t*2.1+s)*.45+n1(t*6.3+s*3.)*.33+n1(t*14.+s*7.)*.22;float d=smoothstep(.70,.86,n1(t*.55+s*11.));return .74+a*.52-d*.24*n1(t*9.+s);}
void plomien(inout vec2 p,vec2 b,float H,float m,float s){vec2 d=vec2(p.x-b.x,b.y-p.y);float y=d.y/H;float w=smoothstep(26.,9.,abs(d.x))*smoothstep(.02,.30,y)*smoothstep(2.1,1.35,y);if(w<=0.)return;float sw=(n1(t*1.3+s)-.5)*9.+(n2(vec2(y*1.7-t*3.2,s))-.5)*7.*y;float st=1.+(m-1.)*.75;p.x-=sw*y*y*.62*w;p.x=b.x+(p.x-b.x)*mix(1.,1.+(1.-m)*.35,w);p.y=mix(p.y,b.y-d.y/st,w);}
void main(){vec2 p=vec2(v.x*S.x-T.y,(1.-v.y)*S.y-T.z)/T.x,q=p;vec2 A=vec2(403.1,71.),B=vec2(489.7,41.3);float a=moc(3.),b=moc(41.);plomien(p,A,39.6,a,3.);plomien(p,B,38.,b,41.);
vec3 c=texture2D(I,clamp(p/vec2(1344.,756.),.001,.999)).rgb;vec2 da=q-vec2(403.1,52.),db=q-vec2(489.7,22.5);da.y*=1.15;db.y*=1.15;float ra=dot(da,da),rb=dot(db,db);
float la=exp(-ra/90000.)*.62+exp(-ra/620000.)*.38,lb=exp(-rb/90000.)*.62+exp(-rb/620000.)*.38;float zm=((a-1.)*la+(b-1.)*lb)*1.05;float pl=max(smoothstep(24.,10.,length(da*vec2(1.,.6))),smoothstep(24.,10.,length(db*vec2(1.,.6))));zm*=1.-pl*.85;
c*=1.+zm*vec3(1.,1.16,1.3)*.92;
float ha=exp(-sqrt(ra)/30.),hb=exp(-sqrt(rb)/30.);c+=vec3(1.,.47,.13)*(ha*a+hb*b)*.20;c+=vec3(1.,.36,.10)*(exp(-ra/16000.)*(a-.72)+exp(-rb/16000.)*(b-.72))*.16;
// odblask płomieni wędruje po hełmie, kielichu i klindze
float l=dot(c,vec3(.3,.6,.1));float me=smoothstep(.55,.95,l)*step(60.,length(da))*step(60.,length(db));c+=c*me*(a+b-2.)*.35;gl_FragColor=vec4(c,1.);}`;
const ustaw=()=>{const W=innerWidth,H=innerHeight,pion=W<H*.95;document.documentElement.classList.toggle('pion',pion);if(pion){k=Math.max(H*.48/IH,W/975);ox=-362*k;oy=0}else{k=Math.max(W/IW,H/IH);ox=0;oy=(H-IH*k)*.12}const sh=pion?IH*k:H,d=Math.min(2,devicePixelRatio||1,3840/W);document.documentElement.style.setProperty('--s',(pion?W/330:k)+'px');document.documentElement.style.setProperty('--sh',sh+'px');im.style.cssText=`width:${IW*k}px;height:${IH*k}px;left:${ox}px;top:${oy}px`;c.style.height=sh+'px';c.width=W*d|0;c.height=sh*d|0;c.d=d;tl=0};
function init(){c=$('swiatlo');im=$('scena');if(Math.max(innerWidth,innerHeight*1.4)*(devicePixelRatio||1)>2100&&E.HQ)im.src='scena4k-28.jpg';const gotow=()=>{try{g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)throw 0;const s=(t,x)=>{const o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,V));g.attachShader(p,s(g.FRAGMENT_SHADER,F));g.linkProgram(p);g.useProgram(p);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,v);u={S:g.getUniformLocation(p,'S'),T:g.getUniformLocation(p,'T'),t:g.getUniformLocation(p,'t')};tx=1;c.classList.add('ok')}catch(e){tx=0;c.remove()}};
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();tx=0;c.style.display='none'});ustaw();addEventListener('resize',ustaw);im.complete&&im.naturalWidth?gotow():im.onload=gotow}
function klatka(t){if(!tx||t-tl<30)return;tl=t;const d=c.d;g.viewport(0,0,c.width,c.height);g.uniform2f(u.S,c.width,c.height);g.uniform4f(u.T,k*d,ox*d,oy*d,0);g.uniform1f(u.t,t/1000%900);g.drawArrays(g.TRIANGLES,0,3)}
return{init,klatka}})();
function home(){running=false;KO.hidden=true;nis=0;$('hud').classList.remove('bez');document.body.classList.remove('karta');paused=true;$('hud').hidden=$('sheet').hidden=true;$('modal').hidden=true;$('menu').hidden=false;document.body.classList.add('m');otoczenie();const s=load('-s5');const it=[s&&['Wróć do gry',()=>resume(s),s.cfg.m!=null?MIS[s.cfg.m].n:'Potyczka','p'],['Kampania',camp,`Ukończone misje: ${P.done} z ${MIS.length}`,s?'':'p'],['Potyczka',skir,'Dobierz rywali'],['Twój ród',rod,P.name?P.name:'Godło i imię'],['Drzewo rodu',oak,`Nasiona do wydania: ${P.seeds}`],['Ustawienia',help]].filter(Boolean);const n=$('nav');n.innerHTML='';for(const[a,f,d,c]of it){const b=document.createElement('button');b.className='btn '+(c||'');b.dataset.i={'Wróć do gry':'zapis','Kampania':'mapa','Potyczka':'szable','Twój ród':'list','Drzewo rodu':'ksiega','Ustawienia':'kalamarz'}[a];b.dataset.n=a;b.innerHTML=`<span>${a}</span>`;b.title=typeof d==='string'?d:'';b.onclick=()=>{audio();fx('tap');!P.name&&f!==rod&&f!==help?rod(f):f()};n.append(b)}}
function sheet(t,h,on){const e=$('sheet');e.innerHTML=`<div class="kk"><div class="top"><h2>${t}</h2><button class="x" aria-label="Wróć" data-back>×</button></div>${h}</div>`;e.hidden=false;e.scrollTop=0;document.body.classList.add('karta');for(const b of $('nav').children)b.classList.toggle('on',b.dataset.n===t);for(const c of e.querySelectorAll('canvas[data-p]'))face1(c);for(const c of e.querySelectorAll('canvas[data-z]'))c.getContext('2d').drawImage(rzezbione(c.dataset.z,zlo),0,0,260,260);e.onclick=v=>{audio();const b=v.target.closest('button');if(!b||b.disabled)return;fx('tap');if('back'in b.dataset)home();else on(b.dataset)}}
const diffs=()=>`<div class="lab">Trudność</div><div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${['Łagodna','Zwykła','Surowa'].map((n,i)=>`<button class="opt ${(P.diff??1)===i?'on':''}" data-d="${i}"><b>${n}</b></button>`).join('')}</div>`;
function camp(){sheet('Kampania','<div class="mis">'+MIS.map((m,i)=>`<button class="ms" data-m="${i}" ${i>P.done?'disabled':''}>${cvP(typeof m.who==='number'?m.who:'ja',72)}<div><b>${i+1}. ${m.n}</b><span>${i>P.done?'Najpierw ukończ poprzednią misję':P.best[i]?`Nasiona: ${P.best[i]} z 3`:'Czeka na ciebie'}</span></div></button>`).join('')+'</div>'+diffs(),d=>{if(d.m)play(+d.m);else{const y=$('sheet').scrollTop;if(d.d)P.diff=+d.d;saveP();camp();$('sheet').scrollTop=y}})}
// kreator rodu: imię, twarz, godło, zdolność
let po=null;function rod(nx){if(typeof nx==='function')po=nx;const h=P.herb,sw=(k,l)=>`<div class="bar">${BAR.concat(k==='b'?['#e3a93c','#e8d9b0']:[]).map(c=>`<button data-${k}="${c}" class="${h[k]===c?'on':''}" style="background:${c}" aria-label="Barwa"></button>`).join('')}</div>`;
 sheet('Twój ród',`<div class="rodt"><canvas data-p="herb" width="816" height="912" style="width:204px;height:228px"></canvas><canvas id="pan3" width="420" height="640" style="width:168px;height:256px"></canvas><div><label class="lab" for="imie" style="margin-top:0">Imię szlachcica</label><input id="imie" maxlength="24" placeholder="np. Mikołaj Dębowski" value="${P.name.replace(/[&<>"]/g,'')}"><button class="btn" data-los="1" style="margin-top:8px">Losuj imię i herb</button></div></div>
 <div class="lab">Oblicze</div><div class="hs">${[1,2,3,4,5,6].map(i=>`<button class="opt ${P.por==='g'+i?'on':''}" data-o="g${i}">${cvP('g'+i,112)}</button>`).join('')}</div>
 <div class="lab">Godło</div><div class="hs">${Object.entries(GOD).map(([k,n])=>`<button class="opt go ${h.g===k?'on':''}" data-g="${k}"><canvas data-z="${k}" width="260" height="260" style="width:74px;height:74px"></canvas><span>${n}</span></button>`).join('')}</div>
 <div class="lab">Tarcza</div><div class="hs">${POD.map((n,i)=>`<button class="opt ${h.p===i?'on':''}" data-q="${i}"><span>${n}</span></button>`).join('')}</div>
 <div class="lab">Barwa pola</div>${sw('a')}<div class="lab">Barwa godła</div>${sw('b')}
 <div class="lab">Zdolność rodu</div><div class="grid">${Object.entries(HEIR).map(([k,q])=>`<button class="opt ${P.heir===k?'on':''}" data-h="${k}"><b>${q.n}</b><span>${q.d}</span></button>`).join('')}</div>
 <div style="height:14px"></div><button class="btn p" data-ok="1">Zatwierdź ród</button>`,d=>{const L=a=>a[Math.random()*a.length|0];if(d.ok){P.name=P.name.trim()||losImie();saveP();const f=po;po=null;return f?f():home()}
  if(d.los){P.por='g'+(1+Math.random()*6|0);P.name=losImie();h.g=L(Object.keys(GOD));h.p=Math.random()*6|0;h.a=L(BAR);do h.b=L(BAR.concat('#e3a93c','#e8d9b0'));while(Math.abs(lum(h.a)-lum(h.b))<.22)}
  if(d.o)P.por=d.o;if(d.g)h.g=d.g;if(d.q)h.p=+d.q;if(d.a)h.a=d.a;if(d.b)h.b=d.b;if(d.h)P.heir=d.h;if(h.a===h.b)h.b=h.a==='#e8d9b0'?'#23262b':'#e8d9b0';saveP();const y=$('sheet').scrollTop,X=[...document.querySelectorAll('.hs')].map(e=>e.scrollLeft);rod();$('sheet').scrollTop=y;document.querySelectorAll('.hs').forEach((e,i)=>e.scrollLeft=X[i])});
 {const c=$('pan3');if(c){const x=c.getContext('2d'),i=PORT[P.por];x.clearRect(0,0,420,640);if(i){const k=Math.min(420/i.width,640/i.height);x.drawImage(i,210-i.width*k/2,640-i.height*k,i.width*k,i.height*k)}}}
 $('imie').oninput=e=>{P.name=e.target.value;saveP()}}
const lum=c=>{const q=[1,3,5].map(k=>parseInt(c.substr(k,2),16)/255);return q[0]*.3+q[1]*.6+q[2]*.1},losImie=()=>{const f=0,L=a=>a[Math.random()*a.length|0];return L(f?['Jagna','Dobrawa','Zofia','Halszka','Bogna']:['Mikołaj','Zbylut','Jaksa','Mściwoj','Kacper','Dobiesław'])+' '+L(f?['Dębowska','Olszańska','Jarzębska','Wilczogórska','Sokolnicka']:['Dębowski','Olszański','Jarzębski','Wilczogórski','Sokolnicki'])};
let sk={map:'dolina',go:1,ffa:0,seed:1+Math.random()*900|0,l:{1:-1}};
function podglad(c,k){const st={ter,MP,HOME,FP,sd,base},x=c.getContext('2d'),tr=makeTer(sk.seed,k),z=c.width/N;x.fillStyle='#74803f';x.fillRect(0,0,c.width,c.height);for(let i=0;i<N*N;i++){const t=ter[i],f=t===1?'#2f6170':t===2?'#a8a08a':t===3?'#8f8d88':t===4?'#a4593a':tr[i]?'#3a5229':0;if(f){x.fillStyle=f;x.fillRect(i%N*z,(i/N|0)*z,z+.5,z+.5)}}const dot=(p,f)=>{x.beginPath();x.arc((p[0]+2)*z,(p[1]+2)*z,c.width*.055,0,7);x.fillStyle=f;x.fill();x.lineWidth=2;x.strokeStyle='#1c140d';x.stroke()};MP.s.forEach(p=>dot(p,'#c23a2a'));dot(MP.h,'#f0d27a');ter=st.ter;MP=st.MP;HOME=st.HOME;FP=st.FP;sd=st.sd;base=st.base}
function skir(){const mx=MAPY[sk.map].s.length,L=Object.keys(sk.l).map(Number),en=L.filter(l=>sk.l[l]<0).length,o=(k,a)=>`<div class="grid g3">${a.map(([n,v])=>`<button class="opt ${sk[k]===v?'on':''}" data-k="${k}" data-v="${v}"><b>${n}</b></button>`).join('')}</div>`;
 sheet('Potyczka',`<div class="lab" style="margin-top:0">Mapa</div><div class="hs">${Object.entries(MAPY).map(([k,m])=>`<button class="opt mp ${sk.map===k?'on':''}" data-mp="${k}"><canvas width="200" height="200" data-m2="${k}"></canvas><b>${m.n}</b><span>${m.d} Miejsc: ${m.s.length}</span></button>`).join('')}</div>
 <div class="lab">Panowie na mapie: ${L.length} z ${mx}</div><p class="hint">Dotknij, by zmienić: wróg, sojusznik, brak.</p><div class="lo">${LORD.slice(1).map((l,i)=>{const v=sk.l[i+1];return`<button class="ms ${v?v<0?'wr':'so':''}" data-l="${i+1}">${cvP(i+1,150)}<div><b>${l.n}</b><span>${l.t}. ${l.d}</span><em>${v?v<0?'Wróg':'Sojusznik':'Poza grą'}</em></div></button>`}).join('')}</div>
 <div class="lab">Wrogowie między sobą</div><div class="grid g2">${[['Trzymają razem',0],['Każdy na każdego',1]].map(([n,v])=>`<button class="opt ${sk.ffa===v?'on':''}" data-k="ffa" data-v="${v}"><b>${n}</b></button>`).join('')}</div>
 <div class="lab">Zapasy na start</div>${o('go',[['Skromne',0],['Zwykłe',1],['Bogate',2]])}${diffs()}<button class="btn" data-r="1" style="margin-top:14px">Inny układ lasów (nr ${sk.seed})</button><button class="btn p" data-s="1" style="margin-top:9px" ${en?'':'disabled'}>${en?'Rozpocznij potyczkę':'Wybierz choć jednego wroga'}</button>`,d=>{
  if(d.s){const q=[.6,1,2.5][sk.go];return start({m:null,map:sk.map,seed:sk.seed,fo:L.length,L,al:L.map((l,i)=>sk.l[l]>0?i+1:0).filter(Boolean),ffa:sk.ffa,df:[.75,1,1.3][P.diff??1],st:{wood:150*q|0,food:110*q|0,gold:130*q|0,stone:90*q|0,iron:15*q|0,arms:sk.go*3}})}
  if(d.mp){sk.map=d.mp;const m=MAPY[d.mp].s.length;Object.keys(sk.l).slice(m).forEach(k=>delete sk.l[k])}if(d.l){const v=sk.l[d.l];if(!v){if(L.length>=mx)return toastM(`Na tej mapie mieści się panów: ${mx}.`);sk.l[d.l]=-1}else if(v<0)sk.l[d.l]=1;else delete sk.l[d.l]}
  if(d.r)sk.seed=1+Math.random()*900|0;if(d.k)sk[d.k]=+d.v;if(d.d)P.diff=+d.d;saveP();const y=$('sheet').scrollTop,X=document.querySelector('.hs').scrollLeft;skir();$('sheet').scrollTop=y;document.querySelector('.hs').scrollLeft=X});for(const c of document.querySelectorAll('[data-m2]'))podglad(c,c.dataset.m2)}
const toastM=t=>modal(`<p>${t}</p>`,[['Dobrze',()=>{},'p']]);
function oak(){sheet('Drzewo rodu',`<p style="margin:0 0 10px">Za każdą misję dostajesz do trzech nasion. Zasadź je, a cały ród na stałe zyska nowe siły.</p><div class="lab">Nasiona do wydania: ${P.seeds}</div><div class="grid">${PERK.map(p=>`<button class="opt ${perk(p.k)?'on':''}" data-k="${p.k}" ${perk(p.k)?'disabled':''}><b>${p.n}</b><span>${p.d}</span><b style="margin-top:6px;font-size:15px">${perk(p.k)?'Zasadzone':'Koszt: '+p.c}</b></button>`).join('')}</div>`,d=>{const p=PERK.find(p=>p.k===d.k);if(P.seeds>=p.c){P.seeds-=p.c;P.perks.push(p.k);saveP();fx('win');oak()}else fx('bad')})}
function help(){sheet('Ustawienia',`<div class="grid">${[['music','Muzyka'],['sfx','Odgłosy'],['voice','Głos doradcy']].map(([k,n])=>`<button class="opt ${P[k]?'on':''}" data-k="${k}"><b>${n}</b><span>${P[k]?'Włączone':'Wyłączone'}</span></button>`).join('')}</div>
 <div class="lab">Sterowanie</div><ul><li><b>Lewy przycisk:</b> wybór, rozkaz marszu i ataku, stawianie budowli. Szybkie pociągnięcie przesuwa mapę. Przytrzymaj chwilę i pociągnij, a zaznaczysz wojsko ramką.</li><li><b>Prawy przycisk:</b> otwiera koło kamery: obrót, zbliżenie, obniżenie zabudowy, ukrycie paska. Gdy budujesz lub masz zaznaczone wojsko, najpierw to odwołuje. Przeciągnięcie przesuwa mapę.</li><li><b>Kółko:</b> przybliża. Wciśnięte przesuwa mapę. Krawędź ekranu, strzałki i WSAD też.</li><li><b>Q, E</b> obracają mapę o ćwierć, <b>R, F</b> pochylają widok. <b>X</b> burzy, <b>H</b> wraca do dworu, <b>V</b> obniża zabudowę, <b>Tab</b> chowa pasek, spacja to pauza.</li><li>Dwa kliknięcia zaznaczają wszystkich tego samego rodzaju. <b>Ctrl + cyfra</b> tworzy oddział, cyfra go wzywa.</li></ul><div class="lab">Na telefonie</div><ul><li>Jeden palec przesuwa mapę, dwa przybliżają. Mapę obraca przycisk „Obrót”. „Kąt” zmienia nachylenie. Przytrzymaj palec na mapie, a otworzy się koło kamery.</li><li>Wybierz budowlę i dotknij miejsca: stanie od razu. Mury i fosę rysujesz palcem.</li><li>Dotknij muru lub baszty, a zaznaczeni wejdą na górę. Muszkieter z baszty sięga dużo dalej.</li></ul>
 <div class="lab">Jak wygrać</div><ul><li>Zacznij od tartaku, dwóch chat i zagrody. Każdy warsztat potrzebuje jednego poddanego.</li><li>Zimą pola śpią, więc zrób zapasy jesienią, gdy zbiór jest podwójny.</li><li>Nastrój rośnie dzięki karczmie, kapliczkom i lekkim podatkom.</li><li>Kamień i ruda leżą tuż obok dworu, przy szarych i rdzawych skałach.</li><li>Na mury wroga zabierz tarany, a muszkieterami osłaniaj je z tyłu.</li></ul>`,d=>{flip(d.k);help()})}


/* ---------- zamek pokazowy w tle menu ---------- */
function demo(){S={cfg:{seed:11,fo:0,L:[]},rel:[1],t:SLEN*1.02,nid:1,df:1,res:{wood:150,stone:140,iron:40,food:150,gold:300,arms:12},pop:26,mood:70,tax:1,rat:1,b:[],u:[],mo:[],tr:[],riv:[],raid:null,won:0};um.clear();sel=[];selB=0;B=null;shots=[];parts=[];seaV=null;S.tr=makeTer(11);kolory();const[X,Y]=HOME;addB('keep',0,X,Y);const a=X-6,b=Y-5,c=X+9,d=Y+9;
 for(let y=b-2;y<=d+2;y++)for(let x=a-2;x<=c+2;x++)if(inb(x,y)){S.tr[id(x,y)]=0;if(ter[id(x,y)]>2)ter[id(x,y)]=0}
 const T=[['tower',a,b],['sqt',c-1,b],['tower',a,d-1],['tower',c-1,d-1]].map(([k,x,y])=>addB(k,0,x,y));for(let x=a+2;x<c-1;x++){addB('wall',0,x,b);addB(x===X+1?'gate':'wall',0,x,d)}for(let y=b+2;y<d-1;y++){addB('wall',0,a,y);addB(y===Y+2?'gate':'wall',0,c,y)}
 for(const[k,x,y]of[['store',X-3,Y+1],['inn',X-3,Y-3],['market',X+4,Y+3],['smith',X+4,Y-1],['house',X,Y-2],['dom2',X+2,Y-2],['kam',X+5,Y+1],['shrine',X-1,Y+5],['linden',X+4,Y+6],['dom3',X-3,Y+5],['house',X-1,Y-3],['dwk',X+5,Y-3]])addB(k,0,x,y);
 for(const t of T)onTop('bow',0,t,9);for(const w of S.b.filter(q=>q.k==='wall'))if((w.x*3+w.y)%2)onTop((w.x+w.y)%3?'bow':'spear',0,w,1);for(let i=0;i<8;i++)addU(i%4?'sword':'horse',0,X+1+i%4*.7,Y+6.3+(i/4|0)*.7,{fa:.6});
 reocc();for(let x=a-1;x<=c+1;x++)for(let y=b-1;y<=d+1;y++)if((x===a-1||x===c+1||y===b-1||y===d+1)&&inb(x,y))dig(x,y);for(const[x,y]of[[X+1,d+1],[c+1,Y+2]])if(inb(x,y)&&ter[id(x,y)]===5)addB('bridge',0,x,y);reocc()}

/* ---------- pętla ---------- */
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);const k=Math.min(E.HQ?2:2.6,devicePixelRatio||1)*q3;cv.width=Math.round(W*k);cv.height=Math.round(H*k);ov.width=W*dpr;ov.height=H*dpr}
addEventListener('resize',size);
let lt0=0,hu=0,sv=0,pn=0,amb=0,ft=0,fn=0,lost=0;
function frame(t){requestAnimationFrame(frame);if(lost||document.hidden)return;const raw=(t-lt0)/1000||0,dt=Math.min(.1,raw);lt0=t;vt+=dt;
 // rozdzielczość dopasowuje się do telefonu
 if(raw<.5){ft+=raw;if(++fn>=45){const f=fn/ft;let n=q3;const qM=1;if(f<(E.HQ?30:27))n=Math.max(E.HQ?.8:.72,q3-.1);else if(f>56&&q3<qM)n=Math.min(qM,q3+.1);if(Math.abs(n-q3)>.01&&!(n>q3&&frame.dn>3)){if(n<q3)frame.dn=(frame.dn||0)+1;q3=n;size()}ft=fn=0}}
 if(!running){Scena.klatka(t);return;cam.x=HOME[0]+1.5;cam.y=HOME[1]+2;cam.d=W<H?27:24;cam.pt=.5;cam.lift=W<H?-3.2:-1;cam.yaw=.75+Math.sin(vt*.05)*.55;for(const u of S.u)if(u.k==='horse'||u.k==='sword')u.fa=.7;draw(dt);frame.sp=1;return}
 kraw(dt);kamera(dt);
 if(!paused&&!S.over){acc+=dt*speed;let n=0;while(acc>.05){acc-=.05;for(const u of S.u){u.ox=u.x;u.oy=u.y}for(const u of S.zw)if(u.v){u.ox=u.x;u.oy=u.y}sim(.05);if(S.over||++n>8){acc=0;break}}}
 osobaT(dt);
 for(const f of flash){f.t=(f.t||0)+dt;ringM(f.x,f.y,null,.25+f.t*1.4,[1,.85,.3,1-f.t*2],.06,24)}flash=flash.filter(f=>f.t<.5);
 {const q=clamp(acc/.05,0,1),L=[];for(const A of[S.u,S.zw||[]])for(const u of A)if(u.ox!==undefined&&(u.ox!==u.x||u.oy!==u.y)&&Math.abs(u.x-u.ox)+Math.abs(u.y-u.oy)<.9){L.push(u,u.x,u.y);u.x=lerp(u.ox,u.x,q);u.y=lerp(u.oy,u.y,q)}try{draw(dt)}finally{for(let i=0;i<L.length;i+=3){L[i].x=L[i+1];L[i].y=L[i+2]}}}if((tT-=dt)<0)$('toast').style.opacity=0;
 if((hu-=dt)<0){hu=.4;hud()}if((pn-=dt)<0){pn=1.5;if(!ptr.size&&!B&&!paused)panelSoft()}
 if((sv-=dt)<0){sv=15;saveS()}if((amb-=dt)<0){amb=1;otoczenie()}}
let sig='';function panelSoft(){const s=[tab,selB,sel.length&&wojP|0,sel.join(),sel.length?sel.reduce((a,i)=>a+Math.round((um.get(i)?.hp||0)/8),0):0,/store|spich/.test(bm.get(selB)?.k)?Object.values(S.res).map(Math.floor).join():0,idle()>0,Math.round(moodT()),S.u.filter(u=>!u.o&&UT[u.k]).length,...Object.values(BT).map(T=>T.cost?+can(T.cost):0),...Object.values(UT).map(T=>+can(T.cost)),bm.get(selB)?.hp|0,bm.get(selB)?.no,bm.get(selB)?.pr>=1,cnt('barr'),cnt('market'),S.pop,cap(),tab==='targ'?Object.values(S.res).map(Math.floor).join():0,Math.round(S.mood)].join();if(s!==sig){sig=s;panel();acts()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){saveS();if(ac)ac.suspend()}else if(ac)ac.resume()});
function thumbs(){for(const k in BT)TH3[k]=E.mini({wall:'i_wall',pal:'i_pal',moat:'i_moat',fill:'i_fill'}[k]||k,296,216);for(const k in UT)TH3[k]=E.mini(k,296,216,.02);TH3.lowc=E.mini('lowca',296,216,.02);TH3.bez=E.mini('bez2',296,216,.02);TH3.quarry=E.mini('rock',296,216,.08);for(const k of['wood','farm','store','spich','smith','mine','barr','inn','dwk','bridge','tower'])if(TH3[k]&&k!=='tower')TH3[k]=E.mini(k,296,216,-.10);{const c=TH3.orch=document.createElement('canvas');c.width=296;c.height=216;const x=c.getContext('2d');E.ob2(x,'apple',82,168,.95);E.ob2(x,'apple',214,172,.95,-1);E.ob2(x,'apple',148,206,1.05)}}
const portrety=()=>Promise.all([...Object.entries(TWARZE).map(([k,v])=>[PORT,k,v]),...[['godla','godla-28'],['polysk','polysk-28'],['kartusz','kartusz']].map(([k,f])=>[OZ,k,f+'.webp']),[OZ,'adamaszek','adamaszek.jpg'],[PORT,'rama','ramag.webp']].map(([T,k,v])=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>{if(i.width)T[k]=i;r()};i.src=v})));
window.G={get S(){return S},get sel(){return sel},set sel(v){sel=v},cam,start,play,sim,addB,addU,poslowie,rod,skir,get P(){return P},FP:()=>FP,HOME:()=>HOME,reocc,startB,confirmB,okAt,draw,cnt,scr,climb,order,wld,pickB,elB,hAt,dig,onTop,id,um,PORT,get B(){return B},set B(v){B=v},BT,UT,E,run(v){paused=!v},get q(){return q3},set q(v){q3=v;size()}};
const tick=()=>new Promise(r=>setTimeout(r,30));
Scena.init();
(async()=>{const L=t=>{$('lt').textContent=t;return tick()};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=1;if(running)saveS();$('load').hidden=false;$('lt').innerHTML='Telefon zwolnił pamięć grafiki. <button class="btn p" id="rl">Wczytaj ponownie</button>';$('rl').onclick=()=>location.reload()});
 size();cv.width=Math.max(cv.width,300);cv.height=Math.max(cv.height,300);
 let ok=false;try{await L('Malowanie dworu i lasów…');ok=await E.init(cv)}catch(e){console.error(e);$('lt').textContent='Nie udało się wczytać grafiki. Sprawdź internet i odśwież stronę.';return}
 if(!ok){$('lt').textContent='Ta przeglądarka nie obsługuje szybkiej grafiki (WebGL2). Otwórz grę w aktualnym Chrome lub Safari.';return}
 try{document.documentElement.classList.add('gotowe');await L('Zwoływanie czeladzi…');await portrety();thumbs();size()}catch(e){console.error(e);$('lt').textContent='Nie udało się uruchomić gry na tym urządzeniu.';return}
 const boot=d=>{home();$('load').hidden=true;if(d?.s)resume(d.s);requestAnimationFrame(frame)},hot=window.claude?.hot;hot?.snapshot?.(()=>({s:running&&S&&!S.over?S:null}));if(hot?.ready)hot.ready(boot);else boot(hot?.data)})();

}
