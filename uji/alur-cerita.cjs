const {chromium}=require('./_pw.cjs');const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{const f=path.join(process.env.GAME||__dirname+'/..',q.url==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2'}[path.extname(f)]});r.end(d)})}).listen(8123);
const BOT=`window.bot=(skill)=>{const {G,P,keys}=TODAK;let foes=G.foes.filter(f=>!TODAK.armored(f)&&!f.hide&&f.st!=='ball'&&!(f.st==='suck'&&Math.abs(((Math.atan2(P.y-f.y,P.x-f.x)-f.a+15.708)%6.2832)-3.1416)<.9));const LR=G.lures.find(u=>u.real&&u.t>0);if(LR)foes=[LR];const SK=G.foes.find(f=>f.st==='suck');if(SK&&P.dash<=0&&P.ch>0&&Math.hypot(SK.x-P.x,SK.y-P.y)<75){TODAK.dash(Math.atan2(P.y-SK.y,P.x-SK.x)+.5);return}let best=null,bd=1e9;for(const f of foes){const l=Math.hypot(f.x-P.x,f.y-P.y);if(l<bd){bd=l;best=f}}
let mx=0,my=0;for(const f of G.foes){if(f.hide)continue;const l=Math.hypot(f.x-P.x,f.y-P.y)||1;const R=f.st==='suck'?160:f===G.boss?120:(TODAK.armored(f)?70:(f.k==='buntal'&&f.st==='big')?45:55);if(l<R){mx-=(f.x-P.x)/l*(R-l)/R*2;my-=(f.y-P.y)/l*(R-l)/R*2}}
for(const s of G.shots){const l=Math.hypot(s.x-P.x,s.y-P.y);if(l<40){mx+=-s.vy/96;my+=s.vx/96}}
for(const T of G.tent){const dx=P.x-T.x,dy=P.y-T.y,s=-dx*Math.sin(T.a)+dy*Math.cos(T.a);if(Math.abs(s)<26){const k=(s<0?-1:1)*1.2;mx+=-Math.sin(T.a)*k;my+=Math.cos(T.a)*k}}mx+=(288-P.x)/300;my+=(216-P.y)/300;if(best&&bd>90){mx+=(best.x-P.x)/bd*.7;my+=(best.y-P.y)/bd*.7}
keys.l=mx<-.15?1:0;keys.r=mx>.15?1:0;keys.u=my<-.15?1:0;keys.d=my>.15?1:0;
if(best&&bd<95&&Math.random()<skill&&P.dash<=0&&P.ch>0)TODAK.dash(Math.atan2(best.y-P.y,best.x-P.x))}`;
const BOT3=`window.bot3=(sk,loud)=>{const{G,P,keys}=TODAK;const go=(mx,my)=>Object.assign(keys,{l:mx<-.15?1:0,r:mx>.15?1:0,u:my<-.15?1:0,d:my>.15?1:0});const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);const L=G.boss&&G.boss.segs?G.boss:null;
if(!G.ph){return bot(sk)}
if(G.ph==='diam'){if(loud&&Math.random()<.2&&P.ch>=1){TODAK.dash(Math.random()*6.28);return}
 const T=G.hearts.slice().sort((a,b)=>D(a,P)-D(b,P))[0]||(L&&TODAK.weakLeft(L).sort((a,b)=>D(a,P)-D(b,P))[0]);if(!T)return bot(sk);const d=D(T,P);let mx=(T.x-P.x)/d,my=(T.y-P.y)/d;const obs=[...G.foes.filter(f=>f!==L),...(L?[]:[])];for(const f of obs){const l=D(f,P),R=f.st==='ronda'?95:62;if(l<R){const w=(R-l)/R*3;mx-=(f.x-P.x)/l*w+(f.y-P.y)/l*w*.6;my-=(f.y-P.y)/l*w-(f.x-P.x)/l*w*.6}}
 if(d<82&&P.ch>=1&&(G.noise<55||L)&&Math.random()<.2){TODAK.dash(Math.atan2(T.y-P.y,T.x-P.x));return}if(d<60){mx=0;my=0}return go(mx,my)}
let T=[];if(L){T=TODAK.weakLeft(L);if(!T.length)T=[{x:L.x+Math.cos(L.a)*10,y:L.y+Math.sin(L.a)*10}]}else T=G.foes.filter(f=>!(f.k==='kepiting'&&G.t>(f.para||0)&&Math.abs(((Math.atan2(P.y-f.y,P.x-f.x)-f.a+15.708)%6.2832)-3.1416)<1));
let b=null,bd=1e9;for(const f of T){const l=D(f,P)*(f.st==='pile'?.5:1);if(l<bd){bd=l;b=f}}let mx=(288-P.x)/300,my=(216-P.y)/300;for(const f of G.foes){const l=D(f,P)||1,R=f===L?120:f.st==='lunge'||f.st==='wind'?95:58;if(l<R&&f.st!=='pile'){const w=(R-l)/R*2;mx-=(f.x-P.x)/l*w-(f.y-P.y)/l*w*.8;my-=(f.y-P.y)/l*w+(f.x-P.x)/l*w*.8}}
for(const s of G.shots){const l=D(s,P);if(l<40){mx+=-s.vy/96;my+=s.vx/96}}if(b&&bd>85){mx+=(b.x-P.x)/bd*.8;my+=(b.y-P.y)/bd*.8}go(mx,my);if(b&&bd<100&&P.dash<=0&&P.ch>=1&&Math.random()<sk)TODAK.dash(Math.atan2(b.y-P.y,b.x-P.x))};`;
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const errs=[];
const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2});await c.addInitScript(()=>{try{localStorage.setItem('todak.layar','0');localStorage.getItem('todak.main')||localStorage.setItem('todak.main',JSON.stringify({nama:'Uji',asked:1,tut:1}))}catch{}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message+e.stack));
const st=()=>p.evaluate(()=>({mode:TODAK.G.mode,wave:TODAK.G.wave,stage:TODAK.G.stage,ch:TODAK.TALE.ch,i:TODAK.TALE.i,track:TODAK.AU.track,seen:Object.keys(TODAK.SEEN).join()}));const W=ms=>p.waitForTimeout(ms);
await p.goto('http://localhost:8123/');await W(900);
await p.tap('#start');await W(500);await p.screenshot({path:'d_zona.png'});
await p.evaluate(()=>document.querySelector('#zones button:not(:disabled)')?.outerHTML).then(x=>console.log('zona',x?.slice(0,140)));
await p.evaluate(()=>{const z=[...document.querySelectorAll('#zones button')].find(b=>/Terumbu/.test(b.textContent));z.click()});await W(700);console.log('main',await st());
await p.touchscreen.tap(400,330);await W(100);await p.touchscreen.tap(400,330);await W(500);console.log('ketuk 2x',await st());
await p.tap('#taleX');await W(600);console.log('lewati',await st());
await p.screenshot({path:'d_main.png'});

const killBoss=async()=>{for(let i=0;i<60;i++){await p.evaluate(()=>{const G=TODAK.G;TODAK.P.inv=9e9;TODAK.P.hp=TODAK.P.max;if(G.mode!=='play')return;if(G.boss){const f=G.boss;if(f.segs){f.hp=Math.min(f.hp,1)}else f.hp=Math.min(f.hp,1);f.inv=0;TODAK.P.x=f.x-46;TODAK.P.y=f.y;TODAK.P.a=0;TODAK.P.sta=99;TODAK.dash(0)}});await W(250);const s=await st();if(s.mode!=='play')return s}return await st()};
await p.evaluate(()=>TODAK.startWave(5));await W(2500);console.log('bos mati ->',await killBoss());
await W(900);await p.screenshot({path:'d_pick.png'});await p.evaluate(()=>document.querySelector('#pick button').click());await W(900);console.log('pilih talent ->',await st());await p.screenshot({path:'d_senja.png'});
await p.tap('#taleX');await W(3500);console.log('sesudah ->',await st());
// muat ulang, zona 2 terbuka dan bab sudah pernah: langsung main
await p.reload();await W(1200);console.log('muat ulang',await st());
await p.evaluate(()=>{localStorage.setItem('todak.zona',JSON.stringify({open:4,seen:4}));localStorage.setItem('todak.cerita','{}')});
await p.goto('http://localhost:8123/');await W(1000);await p.tap('#start');await W(400);
await p.evaluate(()=>{[...document.querySelectorAll('#zones button')].find(b=>/Palung/.test(b.textContent)).click()});await W(500);console.log('langsung Palung ->',await st());await p.tap('#taleX');await W(400);console.log('lalu ->',await st());await p.tap('#taleX');await W(1500);console.log('lalu ->',await st());
// tamat
await p.evaluate(()=>TODAK.tell('tamat',()=>{TODAK.G.mode='menu';document.querySelector('#tale').hidden=true;document.querySelector('#menu').hidden=false}));await W(300);await p.screenshot({path:'d_tamat.png'});await p.tap('#taleX');await W(300);
// buku
await p.evaluate(()=>TODAK.openBook());await W(1800);console.log('lembar buku',await p.evaluate(()=>TODAK.leaves().join()));
await p.screenshot({path:'d_buku1.png'});await p.evaluate(()=>TODAK.turn(TODAK.leaves().indexOf('#2')));await W(1600);await p.screenshot({path:'d_buku2.png'});
await p.evaluate(()=>document.querySelector('[data-t]').click());await W(1200);console.log('putar ulang ->',await st());await p.tap('#taleX');await W(700);console.log('balik ->',await st());await p.screenshot({path:'d_buku3.png'});
console.log('errors',errs.slice(0,3));await b.close();srv.close()})();
