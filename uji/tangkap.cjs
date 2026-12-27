// Mengambil gambar semua layar ke docs/layar. Jalankan setelah mengubah tampilan: node uji/tangkap.cjs
const { asli: { chromium } } = require("./_pw.cjs"), http = require("http"), fs = require("fs"), path = require("path"), AKAR = path.join(__dirname, ".."), KE = path.join(AKAR, "docs", "layar");
const T = { html: "text/html", js: "text/javascript", png: "image/png", woff2: "font/woff2" };
const srv = http.createServer((q, r) => { const u = q.url.split("?")[0].slice(1) || "index.html"; fs.readFile(path.join(AKAR, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[u.split(".").pop()] || "text/plain" }); r.end(d); }); }).listen(8160);
(async () => {
  fs.mkdirSync(KE, { recursive: true }); const b = await chromium.launch({ args: ["--no-sandbox"] });
  const buka = async (o, nama = "Rafi", lencana = true) => {
    const c = await b.newContext(o); await c.addInitScript(([nama, ada]) => {
      Element.prototype.requestFullscreen = () => Promise.resolve(); const L = {}; if (ada) ["tetes", "martil", "raksasa", "levi", "kill100", "combo10", "combo20", "umpan", "bom", "licin", "jurus", "buku"].forEach((k, i) => (L[k] = 1.79e12 + i));
      if (nama) localStorage.setItem("todak.main", JSON.stringify({ nama, asked: 1, tut: 1, len: L, lihat: 10, kill: 412, bos: 7, combo: 21, deep: 1100, dt: 5400, mati: 6 })); localStorage.setItem("todak.best", "128450"); localStorage.setItem("todak.zona", JSON.stringify({ open: 2, seen: 1 })); localStorage.setItem("todak.pasang", "x");
    }, [nama, lencana]);
    await c.route("**/game.js*", async (r) => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace("BUKA_SEMUA = false", "BUKA_SEMUA = true") }); });
    const p = await c.newPage(); p.on("pageerror", (e) => console.log("galat", e.message)); await p.goto("http://localhost:8160/"); await p.waitForTimeout(1000); return p;
  };
  const HP = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }, W = (p, t) => p.waitForTimeout(t), S = (p, n) => p.screenshot({ path: path.join(KE, n + ".png") });
  let p = await buka(HP, ""); await S(p, "01-pembuka-hp"); await p.tap("#mulai"); await W(p, 1900); await S(p, "02-nama-hp");
  p = await buka(HP); await p.tap("#mulai"); await W(p, 700); await S(p, "03-menu-hp"); await p.evaluate(() => TODAK.zones()); await W(p, 300); await S(p, "05-pilih-kedalaman");
  await p.evaluate(() => { TODAK.MAIN().tut = 0; TODAK.newGame(); }); await W(p, 700); await S(p, "06-latihan");
  await p.evaluate(() => TODAK.endTut()); await W(p, 200);
  const adegan = async (n, z, w, f) => { await p.evaluate(([z, w]) => { const { G, P } = TODAK; TODAK.newGame(); TODAK.setStage(z); TODAK.startWave(w); G.queue = []; G.marks = []; G.foes.length = 0; G.banner = null; P.hp = P.maxHp = 4; P.inv = 0; P.grace = 0; }, [z, w]); await p.evaluate(f); await W(p, 450); await S(p, n); };
  await adegan("07-terumbu", 0, 3, () => { const { P } = TODAK, s = TODAK.spawn; s("piranha", P.x - 110, P.y - 40); s("piranha", P.x + 120, P.y + 30); s("cumi", P.x + 130, P.y - 55); s("buntal", P.x - 90, P.y + 60); s("ubur", P.x + 60, P.y + 75); s("ubur", P.x + 5, P.y - 85); });
  await adegan("08-laut-senja", 1, 7, () => { const { P } = TODAK, s = TODAK.spawn; s("viper", P.x + 95, P.y - 30); s("viper", P.x - 120, P.y + 20); s("piranha", P.x - 70, P.y - 60); s("cumi", P.x + 60, P.y + 70); });
  await adegan("09-tengah-malam", 2, 12, () => { const { G, P } = TODAK, a = TODAK.spawn("sungut", P.x + 70, P.y - 40); a.a = 2.6; a.t = 9; const e = TODAK.spawn("belut", P.x - 110, P.y + 40); e.t = 9; G.gems.push({ x: P.x - 45, y: P.y - 50, vx: 0, vy: 0, t: 1 }); });
  await p.evaluate(() => { TODAK.newGame(); TODAK.setStage(3); TODAK.startWave(17); TODAK.G.banner = null; }); await W(p, 900); await S(p, "10-palung-diam"); await p.evaluate(() => { TODAK.P.inv = 9; TODAK.wake(true); }); await W(p, 1300); await S(p, "11-palung-brutal");
  for (const [n, z, w, k] of [["12-bos-hiu-martil", 0, 5, "martil"], ["13-bos-cumi-raksasa", 1, 10, "raksasa"], ["14-bos-sungut-raksasa", 2, 15, "sungut_raksasa"]]) await adegan(n, z, w, `TODAK.spawn('${k}', TODAK.P.x + 95, TODAK.P.y - 25)`);
  await p.evaluate(() => { TODAK.newGame(); TODAK.setStage(3); TODAK.startWave(20); TODAK.G.banner = null; }); await W(p, 900); await S(p, "15-bos-leviathan-tidur");
  await p.evaluate(() => { TODAK.G.wave = 12; TODAK.G.ups = { petir: 1 }; TODAK.offer(); }); await W(p, 300); await S(p, "16-pilih-talent");
  await p.evaluate(() => { TODAK.G.medals = ["martil", "combo10"]; TODAK.gameOver(false); }); await W(p, 300); await S(p, "17-kalah");
  p = await buka(HP); await p.tap("#mulai"); await W(p, 700); await p.tap("#bookO"); await W(p, 1700); await S(p, "18-buku-daftar");
  const ke = async (k, n) => { await p.evaluate((k) => TODAK.turn(TODAK.leaves().indexOf(k)), k); await W(p, 1100); await S(p, n); };
  await ke("sungut", "19-buku-musuh"); await p.tap(".play"); await W(p, 1400); await S(p, "20-buku-klip"); await ke("leviathan", "21-buku-bos"); await ke("#1", "22-buku-talent"); await ke("petir", "23-buku-talent-tingkat"); await ke("#2", "24-buku-cerita"); await ke("#3", "25-kartu-pemain-lencana"); await ke("#4", "26-lencana");
  const bab = await p.evaluate(() => Object.keys(TODAK.STORY).map((k) => [k, TODAK.STORY[k].panels.length])); let i = 0;
  for (const [k, n] of bab) { await p.evaluate((k) => TODAK.tell(k, () => {}, true), k); for (let j = 0; j < n; j++) { await W(p, k === "awal" && j === 2 ? 1500 : 2300); await p.evaluate(() => { TODAK.TALE.n = 1e3; document.querySelector("#taleP").textContent = TODAK.STORY[TODAK.TALE.ch].panels[TODAK.TALE.i].s; }); await S(p, `cerita-${k}-${j + 1}`); if (j < n - 1) await p.evaluate(() => { document.querySelector("#talebox").click(); }); i++; } await p.evaluate(() => { TODAK.TALE.ch = null; TODAK.G.mode = "menu"; }); }
  p = await buka({ viewport: { width: 1280, height: 720 } }); await S(p, "04-menu-laptop");
  console.log(fs.readdirSync(KE).length + " gambar di docs/layar"); await b.close(); srv.close();
})();
