// Uji server papan peringkat (papan/api/papan.js) dengan Redis tiruan, lalu tampilannya di game.
const http = require("http"), path = require("path"), fs = require("fs"), { pathToFileURL } = require("url"), { asli } = require("./_pw.cjs"), AKAR = path.join(__dirname, "..");
let salah = 0; const ok = (c, t) => { console.log(c ? "ok   " : "SALAH", t); if (!c) salah++; };
const Z = {}, H = {}, N = {}; // perintah Redis yang dipakai saja
const urut = (k, naik) => Object.entries(Z[k] || {}).sort((a, b) => (naik ? 1 : -1) * (a[1] - b[1] || (a[0] < b[0] ? -1 : 1)));
const redis = ([c, k, ...a]) => ({
  ZADD: () => { Z[k] ??= {}; Z[k][a[2]] = Math.max(Z[k][a[2]] ?? -1, a[1]); return 1; }, ZRANGE: () => urut(k).slice(a[0], a[1] + 1).flatMap(([i, n]) => [i, String(n)]),
  ZREVRANK: () => { const i = urut(k).findIndex((x) => x[0] === a[0]); return i < 0 ? null : i; }, ZSCORE: () => (Z[k]?.[a[0]] === undefined ? null : String(Z[k][a[0]])),
  HSET: () => { H[a[0]] = a[1]; return 1; }, HMGET: () => a.map((i) => H[i] ?? null), INCR: () => (N[k] = (N[k] || 0) + 1), EXPIRE: () => 1, ZREMRANGEBYRANK: () => 0,
})[c]();
const TIPE = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".woff2": "font/woff2" };
(async () => {
  const m = await import(pathToFileURL(path.join(AKAR, "papan/api/papan.js"))); process.env.KV_REST_API_TOKEN = "t"; process.env.KV_REST_API_URL = "http://127.0.0.1:8141/redis";
  const srv = http.createServer(async (q, r) => {
    let b = ""; for await (const x of q) b += x; const u = new URL(q.url, "http://127.0.0.1:8141");
    if (u.pathname === "/redis/pipeline") return r.end(JSON.stringify(JSON.parse(b).map((c) => ({ result: redis(c) }))));
    if (u.pathname === "/papan") { const R = await m[q.method](new Request(u, { method: q.method, headers: { "x-forwarded-for": q.headers["x-uji"] || "1.1.1.1" }, body: b || undefined })); r.writeHead(R.status, Object.fromEntries(R.headers)); return r.end(await R.text()); }
    let f; try { f = fs.readFileSync(path.join(AKAR, u.pathname === "/" ? "index.html" : u.pathname)); } catch { r.writeHead(404); return r.end(); }
    if (u.pathname === "/") f = String(f).replace(/data-papan="[^"]*"/, "").replace("data-portal", 'data-portal data-papan="/papan"');
    r.writeHead(200, { "content-type": TIPE[path.extname(u.pathname)] || "text/html" }); r.end(f);
  }).listen(8141);
  const hari = new Date().toISOString().slice(0, 10), id = (n) => n.toString(16).padStart(24, "0");
  const setor = async (d, ip = "9.9.9." + d.gel) => (await fetch("http://127.0.0.1:8141/papan", { method: "POST", headers: { "x-uji": ip }, body: JSON.stringify(d) })).status, lihat = async (p, i = "") => (await fetch(`http://127.0.0.1:8141/papan?papan=${p}&id=${i}`)).json();
  for (let i = 1; i <= 60; i++) await setor({ papan: hari, id: id(i), nama: "Pemain " + i, gel: i, skor: i * 100 });
  let D = await lihat(hari, id(3)); ok(D.atas.length === 50 && D.atas[0].nama === "Pemain 60" && D.atas[0].skor === 6000 && D.atas[0].dalam === 25900, "50 teratas, terdalam lebih dulu"); ok(D.aku.no === 58 && D.aku.nama === "Pemain 3", "peringkat sendiri di luar 50"); ok(!JSON.stringify(D).includes(id(60)), "id pemain tidak bocor");
  await setor({ papan: hari, id: id(60), nama: "Pemain 60", gel: 2, skor: 5 }); D = await lihat(hari); ok(D.atas[0].gel === 60, "skor lebih rendah tidak menimpa");
  ok(await setor({ papan: "2020-01-01", id: id(1), gel: 1, skor: 1 }) === 400, "tanggal lama ditolak"); ok(await setor({ papan: hari, id: "x", gel: 1, skor: 1 }) === 400, "id aneh ditolak"); ok(await setor({ papan: hari, id: id(1), gel: 2, skor: 9e6 }) === 400, "skor mustahil ditolak"); ok(await setor({ papan: hari, id: id(1), gel: 2.5, skor: 1 }) === 400, "gelombang pecahan ditolak");
  ok(m.bersihNama(" <b>Budi</b> ") === "bBudib" && m.bersihNama("k0nt0l") === "Player" && m.bersihNama("") === "Player" && m.bersihNama("あおい") === "あおい", "nama dibersihkan");
  let st; for (let i = 0; i < 14; i++) st = await setor({ papan: "endless", id: id(99), nama: "a", gel: 3, skor: 1 }, "5.5.5.5"); ok(st === 429, "terlalu sering ditolak");
  // di game: belum ikut, tidak ada yang dikirim; setelah ikut, skor dan namanya muncul
  const b = await asli.chromium.launch(), kirim = [];
  for (const [n, o] of [["hp", { viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true }], ["laptop", { viewport: { width: 1280, height: 720 } }]]) {
    const c = await b.newContext(o); await c.addInitScript(() => { if (!localStorage["todak.main"]) { localStorage["todak.main"] = JSON.stringify({ nama: "Budi", asked: 1, tut: 1 }); localStorage["todak.selam"] = JSON.stringify({ n: 2, deep: 390 }); localStorage["todak.bahasa"] = "id"; } });
    const p = await c.newPage(); let galat = 0; p.on("pageerror", () => galat++); p.on("request", (q) => q.method() === "POST" && kirim.push(q.postData())); const mulai = kirim.length;
    await p.goto("http://127.0.0.1:8141/"); await p.waitForTimeout(500); await p.evaluate(() => { TODAK.harian(); TODAK.startWave(4); TODAK.G.score = 1234; TODAK.P.inv = 0; TODAK.P.hp = 0; TODAK.P.dead = 0.01; }); await p.waitForTimeout(1200);
    ok(kirim.length === mulai, n + ": tidak mengirim sebelum ikut"); await p.click("#papanE"); await p.waitForTimeout(400); ok(await p.locator("#papanL li").count() === 50 && await p.locator("#papanI").isVisible(), n + ": daftar terlihat, tombol ikut ada"); fs.mkdirSync(path.join(__dirname, "hasil"), { recursive: true }); await p.screenshot({ path: path.join(__dirname, "hasil", `papan-${n}-1.png`) });
    await p.click("#papanI"); await p.waitForTimeout(600); ok(/Budi/.test(await p.locator("#papanL .aku").innerText()) && !await p.locator("#papanI").isVisible(), n + ": setelah ikut, namamu masuk"); await p.locator("#papanL .aku").scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(__dirname, "hasil", `papan-${n}-2.png`) });
    await p.click('[data-p="endless"]'); await p.waitForTimeout(300); await p.click("#papanX"); ok(await p.locator("#end").isVisible() && !galat, n + ": tutup kembali ke layar akhir"); await c.close();
  }
  await b.close(); srv.close(); console.log(salah ? salah + " salah" : "semua lolos"); process.exit(salah ? 1 : 0);
})();
