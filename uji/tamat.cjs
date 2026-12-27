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

await p.evaluate(()=>{localStorage.setItem('todak.cerita',JSON.stringify({awal:1,senja:1,malam:1,palung:1}));localStorage.setItem('todak.zona',JSON.stringify({open:3,seen:3}))});await p.goto('http://localhost:8123/');await W(900);
await p.evaluate(()=>TODAK.newGame());await p.evaluate(()=>{TODAK.G.stage=3;TODAK.setStage(3);TODAK.startWave(20)});await W(2500);console.log('leviathan',await st());
let s;for(let i=0;i<260;i++){await p.evaluate(()=>{const G=TODAK.G,P=TODAK.P,f=G.boss;P.inv=9e9;if(!f)return;const w=f.segs&&TODAK.weakLeft(f);const T=w&&w[0]||f;if(f.hp>1)f.hp=Math.max(1,Math.min(f.hp,1));P.x=T.x-40;P.y=T.y;P.a=0;P.sta=99;TODAK.dash(0)});await W(150);s=await st();if(s.mode!=='play')break}
console.log('menang ->',s);await W(300);if(s.mode==='story'){await p.tap('#taleX');await W(900);console.log('sesudah ->',await st());await p.screenshot({path:'d_end.png'})}
console.log('errors',errs.slice(0,3));await b.close();srv.close()})();
