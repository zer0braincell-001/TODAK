const {chromium}=require('./_pw.cjs');const http=require('http'),fs=require('fs'),path=require('path');
const T={html:'text/html',js:'text/javascript',png:'image/png',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(!u.startsWith('/todak/')){r.writeHead(404);return r.end()}u=u.slice(7)||'index.html';fs.readFile(path.join(process.env.GAME||__dirname+'/..',u),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[u.split('.').pop()]||'text/plain'});r.end(d)})}).listen(8130);
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const errs=[];

const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2});await c.addInitScript(()=>{if(!localStorage.getItem('todak.main')){localStorage.setItem('todak.main',JSON.stringify({nama:'Rafi',asked:1,tut:1}));localStorage.setItem('todak.cerita',JSON.stringify({awal:1,senja:1,malam:1,palung:1,tamat:1}))}});
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message+e.stack.slice(0,300)));const W=ms=>p.waitForTimeout(ms);const len=()=>p.evaluate(()=>Object.keys(TODAK.MAIN().len).join());
const go=async()=>{await p.goto('http://localhost:8130/todak/');await W(900)};await go();console.log('awal:',await len());
// klip buku tidak boleh memberi lencana
await p.evaluate(()=>{const T=TODAK;T.openBook()});await W(1300);
const step=async(name,f,ms=300)=>{const a=(await len()).split(',');await p.evaluate(f);await W(ms);const z=(await len()).split(',').filter(x=>!a.includes(x));console.log(name.padEnd(26),'->',z.join()||'-')};
await p.evaluate(()=>{window.kill=(f,s)=>{f.hide=false;TODAK.damage(f,999,0,s)};window.calmPlay=()=>{const T=TODAK;T.newGame();T.G.from=0;T.G.queue=[];T.G.marks=[];T.G.foes.length=0;T.P.inv=1e9}});
await step('gelombang 1 bersih',()=>{calmPlay()},500);
await p.screenshot({path:'i_toast.png'});
await step('10 piranha, combo 10',()=>{TODAK.G.clearT=0;TODAK.G.queue=['piranha'];for(let i=0;i<10;i++)kill(TODAK.spawn('piranha',100,100))});
await step('buntal kena 3',()=>{const T=TODAK;const f=T.spawn('buntal',300,200);Object.assign(f,{st:'ball',vx:1,vy:0,t:3,bump:0,hits:new Set()});for(const y of [195,200,205])T.spawn('piranha',302,y)},600);
await step('10 kepiting',()=>{for(let i=0;i<10;i++)kill(TODAK.spawn('kepiting',100,100))});
await step('umpan palsu lalu asli',()=>{const T=TODAK;const B=T.spawn('sungut_raksasa',300,200);T.G.lures=[{x:200,y:200,s:0,t:1,real:false},{x:220,y:200,s:0,t:1,real:true}];T.G.tipu=0;const [a,z]=T.G.lures;T.popLure(a);T.popLure(z)});
await step('umpan asli langsung',()=>{const T=TODAK;T.G.tipu=0;T.popLure({x:200,y:200,s:0,t:1,real:true})});
for(const k of ['martil','raksasa','sungut_raksasa','martil_merah'])await step('bos '+k,`{TODAK.G.foes.length=0;TODAK.G.boss=null;kill(TODAK.spawn('${k}',300,200))}`);
await step('bos, 1 hati, tanpa luka',()=>{const T=TODAK;T.startWave(5);T.G.queue=[];T.G.marks=[];T.G.foes.length=0;T.P.hp=1;T.G.luka=false},400);
await step('bos, terluka (tidak dapat)',()=>{const T=TODAK;delete T.MAIN().len.licin;T.P.hp=3;T.startWave(10);T.G.queue=[];T.G.marks=[];T.G.foes.length=0;T.G.luka=true},400);
await step('palung diam-diam',()=>{const T=TODAK;T.startWave(16);T.G.ph='diam';T.wake(true)});
await step('palung ketahuan',()=>{const T=TODAK;delete T.MAIN().len.senyap;T.startWave(16);T.G.ph='diam';T.wake(false)});
await step('leviathan dari terumbu',()=>{const T=TODAK;T.startWave(20);T.G.from=0;const L=T.G.boss;L.segs.forEach(s=>s.hp=0);kill(L)});
await step('talent tingkat 3',async()=>{const T=TODAK;T.G.wave=6;T.G.ups={paruh:2,taring:1};for(let i=0;i<60;i++){T.G.ups={paruh:2,taring:1};T.offer();const b=document.querySelector('#cards [data-k=paruh]');if(b){await new Promise(r=>setTimeout(r,400));b.click();break}}},700);
await step('dua kutukan',async()=>{const T=TODAK;for(let i=0;i<80;i++){T.G.wave=12;T.G.ups={taring:1};T.offer();const b=document.querySelector('#cards .kutuk');if(b){await new Promise(r=>setTimeout(r,400));b.click();break}}},700);
await step('tide 10',()=>{const T=TODAK;T.newGame(null,true);T.P.inv=1e9;for(let i=0;i<10;i++)T.cleared()});await step('tide 25',()=>{for(let i=0;i<15;i++)TODAK.cleared()});
await step('100 / 1000 kalah',()=>{TODAK.MAIN().kill=999;TODAK.G.queue=['piranha'];kill(TODAK.spawn('piranha',100,100))});
await step('tonton 5 bab',async()=>{const T=TODAK;for(const c of Object.keys(T.STORY)){T.tell(c,()=>{T.G.mode='menu'},true);let n=0;while(T.TALE.ch&&n++<30)document.querySelector('#talebox').click()}});
await step('buku 15',()=>{const T=TODAK;T.newGame();for(const k of [...Object.keys(T.FOEBOOK),...Object.keys(T.BOSSBOOK)])T.BOOK['m:'+k]=1;delete T.BOOK['m:ubur'];T.spawn('ubur',100,100)});
await step('tumbang 10x',()=>{TODAK.MAIN().mati=9;TODAK.G.medals=['kill1000','mati','levi'];TODAK.gameOver(false)});await W(300);await p.screenshot({path:'i_end.png'});
console.log('jumlah',await p.evaluate(()=>TODAK.lenN()),'belum:',await p.evaluate(()=>TODAK.LENK.filter(k=>!TODAK.MAIN().len[k]).join()));
await go();console.log('setelah muat ulang',await p.evaluate(()=>TODAK.lenN()),await p.textContent('#me'));await p.screenshot({path:'i_menu.png'});
// klip buku
await p.evaluate(()=>{TODAK.MAIN().len={};TODAK.MAIN().kill=0});await p.evaluate(()=>TODAK.openBook());await W(1300);await p.evaluate(()=>TODAK.demoStart(TODAK.FOEBOOK.piranha.clips[0]));await W(3500);console.log('dari klip:',await len()||'-',await p.evaluate(()=>TODAK.MAIN().kill));
// pemain lama
await p.evaluate(()=>{localStorage.setItem('todak.main',JSON.stringify({asked:1,tut:1}));localStorage.setItem('todak.zona',JSON.stringify({open:3,seen:3}))});await go();console.log('pemain lama:',await len(),await p.textContent('#me'));
console.log('errors',errs);await b.close();srv.close()})();
