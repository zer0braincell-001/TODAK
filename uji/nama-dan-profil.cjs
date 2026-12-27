const {chromium}=require('./_pw.cjs');const http=require('http'),fs=require('fs'),path=require('path');
const T={html:'text/html',js:'text/javascript',png:'image/png',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(!u.startsWith('/todak/')){r.writeHead(404);return r.end()}u=u.slice(7)||'index.html';fs.readFile(path.join(process.env.GAME||__dirname+'/..',u),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[u.split('.').pop()]||'text/plain'});r.end(d)})}).listen(8130);
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const errs=[];
for(const [n,w,h,m] of [['hp',844,390,1],['tegak',390,844,1],['kecil',568,320,1],['desk',1280,720,0]]){
const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!m,isMobile:!!m,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message+e.stack.slice(0,300)));p.on('response',r=>r.status()>399&&!/favicon/.test(r.url())&&errs.push(n+' 404 '+r.url()));
const W=ms=>p.waitForTimeout(ms),shot=x=>p.screenshot({path:`h_${n}_${x}.png`}),who=()=>p.evaluate(()=>[document.querySelector('#who').hidden,TODAK.MAIN().nama,document.querySelector('#me').textContent]);
await p.goto('http://localhost:8130/todak/');await W(900);await shot('nama');console.log('==',n,'awal',await who());
await p.click('#who [type=submit]');console.log(' kosong:',await p.textContent('#whoE'));
await p.fill('#whoI','<b>Ra 5</b>');await p.press('#whoI','Enter');await W(200);console.log(' simpan:',await who());
await p.reload();await W(900);console.log(' muat ulang:',await who());await shot('menu');
await p.click('#me');await W(1500);await shot('profil');
const over=()=>p.evaluate(()=>['pl','pr'].map(i=>{const q=document.getElementById(i).querySelector('.in');return q.scrollHeight-q.clientHeight}).join());console.log(' meluber profil:',await over());
await p.click('[data-l0=utuh]');await W(100);console.log(' pilih:',await p.textContent('#pr .det'));let mx=0;for(const k of await p.$$eval('#pr [data-l0]',L=>L.map(x=>x.dataset.l0))){await p.click(`#pr [data-l0=${k}]`);mx=Math.max(mx,...(await over()).split(',').map(Number))}
await p.click('#nx');await W(1000);for(const s of ['#pl','#pr'])for(const k of await p.$$eval(s+' [data-l0]',L=>L.map(x=>x.dataset.l0))){await p.click(`[data-l0=${k}]`);mx=Math.max(mx,...(await over()).split(',').map(Number))}console.log(' meluber terbesar:',mx);
await p.evaluate(()=>{TODAK.LENK.forEach((k,i)=>{if(i%3)TODAK.MAIN().len[k]=Date.now()});});await p.click('[data-l0=mati]');await W(80);await shot('lencana');
await p.click('#pv');await W(1000);await p.click('[data-nama]');await W(150);await p.fill('#whoI','Todakmaster1');await p.press('#whoI','Enter');await W(200);console.log(' ganti:',await p.textContent('#pl h3'));await shot('profil2');
await p.click('#marks [data-m="3"]');await W(1000);console.log(' bab terbuka:',await p.$$eval('.tales button:not(:disabled)',L=>L.length));await shot('cerita');
await c.close()}
console.log('errors',errs);await b.close();srv.close()})();
