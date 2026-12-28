// Dibuat otomatis oleh alat/inggris.mjs dari game.js. Jangan diubah langsung.
{ const D = {"Tusuk":"Stab","Ikan paruh pedang lawan seisi laut":"One swordfish against the whole sea","Main":"Play","Buku laut":"Sea book","Cerita":"Story","Latihan":"Training","Peringkat":"Ranking","Dari awal":"From start","Kembali":"Back","Pilih kedalaman":"Choose depth","Baru":"New","Terumbu":"Reef","12 meter":"12 meters","Gelombang 1-5":"Waves 1-5","Laut Senja":"Twilight Sea","240 meter":"240 meters","Gelombang 6-10":"Waves 6-10","Tengah Malam":"Midnight","1.100 meter":"1,100 meters","Gelombang 11-15":"Waves 11-15","Palung":"Trench","6.000 meter":"6,000 meters","Gelombang 16-20":"Waves 16-20","Pilih satu":"Pick one","Jeda":"Pause","Lanjut":"Continue","Pengaturan":"Settings","Kembali ke menu":"Back to menu","Main lagi":"Play again","Lanjut dari sini":"Continue from here","Tonton iklan, sekali saja":"Watch an ad, one time only","Ganti kedalaman":"Change depth","Lanjut ke Endless tide":"Go to Endless tide","Musuh":"Enemies","Bos":"Bosses","Talent":"Talents","Lencana":"Medals","Tutup":"Close","Perbesar":"Enlarge","Lewati":"Skip","Siapa namamu?":"What's your name?","Dipakai di kartu pemain dan lencana. Tanpa kata sandi, dan hanya disimpan di browser ini.":"Shown on your player card and medals. No password, and it is only saved in this browser.","Simpan":"Save","Nanti saja":"Maybe later","Main layar penuh":"Play in fullscreen","Safari di iPhone tidak bisa layar penuh, tapi ikon di Layar Utama bisa:":"Safari on iPhone can't go fullscreen, but an icon on the Home Screen can:","Pencet":"Tap","Bagikan":"Share",". Kalau tidak kelihatan, cari di menu titik tiga.":". If you can't see it, look in the three-dot menu.","Pilih":"Choose","Tambah ke Layar Utama":"Add to Home Screen","Buka Swordfin dari ikon itu.":"Open Swordfin from that icon.","Pasang dulu sebelum main, karena progresnya terpisah dari Safari.":"Install it before you play, because its progress is separate from Safari.","Pasang Swordfin":"Install Swordfin","Main di sini saja":"Play here","Mau menyelam dari mana?":"Where do you want to dive from?","12 m, talent kosong":"12 m, no talents","Hari ini":"Today","Sepanjang masa":"All time","Ikut peringkat":"Join the ranking","Nama dan skormu terlihat semua orang":"Your name and score are visible to everyone","Musik":"Music","Efek suara":"Sound effects","Guncangan layar":"Screen shake","Nyala":"On","Mati":"Off","Tombol Tusuk":"Stab button","Kiri":"Left","Kanan":"Right","Bahasa":"Language","Selesai":"Done","Tempat iklan":"Ad space","Nanti iklan dari portal diputar di sini.":"Ads from the portal will play here.","Sentuh untuk mulai":"Tap to start","Miringkan HP ke samping":"Turn your phone sideways","Arena permainan":"Game arena","Layar penuh":"Fullscreen","Suara":"Sound","Kartu pemain dan lencana":"Player card and medals","Tanpa akhir. Tiap 5 gelombang pasangnya berganti dan membawa aturan baru.":"No end. The tide changes every 5 waves and brings a new rule.","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Klip peragaan":"Demo clip","Lewati latihan":"Skip training","Maksimal 12 huruf":"12 characters max","Kecilkan musik":"Turn music down","Keraskan musik":"Turn music up","Kecilkan efek suara":"Turn sound effects down","Keraskan efek suara":"Turn sound effects up"}, w = document.createTreeWalker(document.body, 4), t = (s) => { const k = s.replace(/\s+/g, " ").trim(); return Object.hasOwn(D, k) ? s.replace(/\S[\s\S]*\S/, () => D[k]) : s; }; while (w.nextNode()) if (!/^(SCRIPT|STYLE)$/.test(w.currentNode.parentNode.nodeName)) { const a = w.currentNode.data, b = t(a); if (a !== b) w.currentNode.data = b; }
  for (const e of document.querySelectorAll("[aria-label],[placeholder],[alt],[title],[data-info]")) for (const a of ["aria-label", "placeholder", "alt", "title", "data-info"]) if (e.hasAttribute(a)) e.setAttribute(a, t(e.getAttribute(a))); }
"use strict";
{
const VERSION = "1.0"; // tampil di menu dan layar jeda
// ---------------------------------------------------------------- dasar
const $ = (id) => document.getElementById(id), TAU = Math.PI * 2;
const { abs, sin, cos, min, max, hypot, atan2, floor, round, random, PI } = Math;
const clamp = (x, a, b) => max(a, min(b, x)), rnd = (a, b) => a + random() * (b - a), pick = (a) => a[floor(random() * a.length)];
const angDiff = (a, b) => ((a - b + PI * 5) % TAU) - PI;
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
// Versi portal (CrazyGames dan sejenisnya): menyala hanya kalau <html> punya atribut data-portal. Tanpa atribut itu game berjalan persis seperti biasa.
const PORTAL = document.documentElement.hasAttribute("data-portal"), TOPWIN = (() => { try { return self === top; } catch { return false; } })();
if (!PORTAL) { document.title = "Todak"; for (const i of document.querySelectorAll(".jd")) Object.assign(i, { src: "sprites/judul.png", width: 172, height: 58, alt: "Todak" }); }
const cv = $("c"); let g = cv.getContext("2d"); // g dialihkan sebentar ke kanvas klip di buku
let VW = 320, VH = 200, Z = 3;
// Panggung selalu landscape. HP yang dipegang tegak: panggung diputar 90 derajat, tinggal miringkan HP-nya.
const ST = { rot: false, x: 0, y: 0, w: 0, h: 0 };
const spotOf = (e) => (ST.rot ? [e.clientY - ST.x, innerWidth - ST.y - e.clientX] : [e.clientX - ST.x, e.clientY - ST.y]); // titik sentuh ke koordinat panggung
let lastW = 0;
function resize() {
  const iw = innerWidth, ih = innerHeight;
  // papan ketik terbuka: tinggi menyusut tapi lebar tetap, jadi tata letak jangan ikut berubah
  if (iw === lastW && document.activeElement?.id === "whoI" && matchMedia("(pointer:coarse)").matches) return;
  lastW = iw; ST.rot = matchMedia("(pointer:coarse)").matches && ih > iw;
  const fw = ST.rot ? ih : iw, fh = ST.rot ? iw : ih, w = ST.w = fw, h = ST.h = min(fh, round(fw * 0.75)); ST.x = 0; ST.y = floor((fh - h) / 2);
  const el = $("stage"); el.classList.toggle("rot", ST.rot); el.style.width = w + "px"; el.style.height = h + "px"; el.style.transform = ST.rot ? `translate(${iw - ST.y}px,0) rotate(90deg)` : `translate(0,${ST.y}px)`;
  const dpr = devicePixelRatio || 1;
  Z = max(1, round(max(w / 470, h / 230) * dpr) / dpr); // jarak pandang tetap: tidak pernah lebih dari sekitar 470x230 piksel arena
  VW = Math.ceil(w / Z); VH = Math.ceil(h / Z);
  cv.width = VW; cv.height = VH; cv.style.width = VW * Z + "px"; cv.style.height = VH * Z + "px";
  g.imageSmoothingEnabled = false;
}
addEventListener("resize", resize); resize();

// ---------------------------------------------------------------- gambar (dibuat dengan pxl)
// ukuran sel tiap lembar sprite; ikan: kolom = frame, baris = 16 arah
const CELL = { todak: 48, piranha: 30, cumi: 38, buntal: 40, martil: 92, martil_merah: 92, ubur: 36, benda: 16, puff: 40, pusar: 32, lamun: 28, kaustik: 96, viper: 50, raksasa: 122, tentakel: 26, remora: 22, anak: 20, selubung: 52, sungut: 46, belut: 70, sungut_raksasa: 134, umpan: 22, induk: 74, mutan: 62, kerangka: 58, kepiting: 66, jantung: 38, leviathan: 98, ruas: 50, ekor: 54 };
const ITEM = { mutiara: 0, hati: 4, kosong: 5, siap: 6, belum: 7, tinta: 8, bintang: 10, gel: 11 };
const FOES = ["piranha", "cumi", "buntal", "martil", "martil_merah", "viper", "raksasa", "sungut", "belut", "sungut_raksasa", "mutan", "kerangka", "kepiting", "leviathan", "ruas"]; // punya lembar _nyala untuk zona gelap
const IMG = {}, SHADOW = {}, WHITE = {};
const tint = (im, col) => { const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; };
const load = Promise.all([...Object.keys(CELL), ...FOES.map((n) => n + "_nyala"), "huruf", "arena_siang", "arena_senja", "arena_malam", "arena_palung", "lava", "tumpukan", "patah", "serpih"].map((n) => new Promise((ok, no) => {
  const i = new Image(); i.onload = () => { IMG[n] = i; ok(); }; i.onerror = () => no(new Error("image failed to load: " + n)); i.src = "sprites/" + n + ".png";
}))).then(() => {
  for (const n of ["todak", "ubur", "remora", "ekor", ...FOES]) { SHADOW[n] = tint(IMG[n], "#0b2a4a"); WHITE[n] = tint(IMG[n], "#ffffff"); }
  WHITE.dash = tint(IMG.todak, "#b8e6ff");
  for (const [k, c] of [["ink", "#10203f"], ["gold", "#ffd23f"], ["red", "#ff8458"]]) IMG["huruf_" + k] = tint(IMG.huruf, c);
});
const dirOf = (a) => ((round(a / TAU * 16) % 16) + 16) % 16;
function cell(im, s, col, row, x, y) { g.drawImage(im, col * s, row * s, s, s, round(x - s / 2), round(y - s / 2), s, s); }
const GLYPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-!x:./ ";
function text(str, x, y, s = 1, col = "huruf", align = 0) {
  str = String(str); const w = str.length * 4 * s - s; x = round(x - w * align); y = round(y);
  const run = (im, ox, oy) => { for (let i = 0; i < str.length; i++) { let k = GLYPH.indexOf(str[i]); if (k < 0) k = GLYPH.indexOf(str[i].toUpperCase()); if (k >= 0 && k < 43) g.drawImage(im, k * 4, 0, 3, 5, x + i * 4 * s + ox, y + oy, 3 * s, 5 * s); } };
  for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, s + 1], [1, s], [-1, s]]) run(IMG.huruf_ink, a, b);
  run(IMG[col], 0, 0);
}

// ---------------------------------------------------------------- arena
const AW = 576, AH = 432;
// batu penghalang per zona; harus cocok dengan daftar batu di todak.px.js
const ROCK_SETS = [[[176, 146, 15], [408, 136, 18], [168, 296, 15], [398, 290, 14]], [[120, 130, 14], [452, 128, 12], [466, 300, 14], [138, 318, 14]], [[150, 142, 16], [424, 150, 14], [170, 306, 14], [410, 296, 16]], [[122, 128, 14], [462, 118, 12], [448, 322, 14], [128, 316, 12], [361, 234, 16]]];
const GRASS_SETS = [[[86, 210], [98, 96], [262, 82], [486, 96], [492, 220], [330, 352], [236, 344], [96, 330], [470, 338], [300, 214]], [[250, 330], [400, 356], [90, 220], [330, 92], [500, 210]], [], []];
// benda yang menyala per zona: 0 cambuk, 1 kristal, 2 cerobong panas, 3 cacing tabung
const GLOW_TYPE = [[36, "90,120,255"], [46, "95,242,224"], [42, "240,138,36"], [18, "224,54,76"], [30, "150,220,80"]];
const GLOW_SETS = [[], [[452, 128, 1], [79, 62, 1], [27, 96, 1], [545, 209, 1], [278, 390, 1], [412, 399, 1], [27, 322, 1], [43, 219, 1], [138, 318, 0], [24, 255, 0], [141, 396, 0], [254, 410, 0], [459, 398, 0], [335, 408, 0], [554, 133, 0], [103, 43, 0], [540, 344, 0], [171, 396, 0]],
  [[532,163,3],[255,23,3],[154,38,3],[495,378,3],[553,304,3],[30,241,3],[280,26,3],[266,44,3],[412,399,3],[536,322,3],[453,35,3],[27,322,3],[35,178,3],[536,66,3],[434,20,3],[195,41,3],[398,40,3],[73,67,3],[501,44,3],[43,219,3],[391,406,3],[62,387,3],[481,50,3],[132,413,3],[547,95,3],[368,413,3],[150,142,2],[410,296,2],[254,410,2],[548,118,2],[180,25,2]],
  [[462,118,4],[128,316,4],[154,38,4],[427,400,4],[531,111,4],[394,35,4],[129,393,4],[108,20,4]]];
const ZONES = [{ name: "REEF", dark: 0, light: 0, depth: 12 }, { name: "TWILIGHT SEA", dark: 0.7, light: 112, depth: 240 }, { name: "MIDNIGHT", dark: 0.96, light: 78, depth: 1100 }, { name: "TRENCH", dark: 0.97, light: 66, depth: 6000 }];
// ---- Endless tide: tiap 5 gelombang satu pasang = zona + aturan. Empat pasang pertama turun berurutan, setelah itu acak.
const MODS = {
  tenang: ["Calm water", "No extra rules."], merah: ["Red tide", "Faster enemies, double pearls."], arus: ["Strong current", "Everything drifts one way."],
  keruh: ["Murky water", "You can't see as far."], purba: ["Ancient tide", "Tougher enemies, double points."],
};
// ---- Selam: mode utama versi portal. Sepuluh gelombang pertama turun cepat lewat semua zona. Gelombang 11-19 menyelam ulang lebih berat, tiap 3 gelombang satu pasang
// (Laut Senja, Tengah Malam, Palung) dengan aturan acak. Gelombang 20 Leviathan, lalu tamat. Sesudahnya endless: zona dan aturan sama-sama acak.
const SELAM = [ // gelombang setara, kedalaman, isi (Palung diisi startPalung)
  [1, 12, "piranha*4"], [2, 60, "ubur piranha*5 buntal"],
  [6, 240, "viper piranha*4 ubur cumi"], [7, 390, "piranha*2 sungut piranha*3 ubur buntal"], [8, 540, "piranha*5 viper*2 ubur*2 cumi buntal"], [10, 700, "martil piranha buntal piranha"],
  [11, 1100, "sungut piranha*3 sungut*2 belut viper"], [12, 1500, "belut sungut*3 piranha*4 belut viper*2 buntal"], [16, 2600, ""], [17, 3400, ""],
], SELAM_N = SELAM.length, TENANG = { mod: "tenang", a: 0 };
const isi = (s) => s.split(" ").filter(Boolean).flatMap((x) => { const [k, n] = x.split("*"); return Array(+n || 1).fill(k); });
// Angka acak yang sama untuk semua orang kalau kuncinya sama; dipakai Selam harian.
function acakDari(kunci) { let h = 2166136261; for (const c of String(kunci)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hariIni = () => new Date().toISOString().slice(0, 10); // hari berganti jam 00.00 UTC di seluruh dunia
// Selam harian: tiap 3 gelombang satu pasang, dimulai Terumbu dan Laut Senja, selebihnya diacak dari tanggalnya. Bos tiap 6 gelombang.
function harianTide(n) {
  const i = floor((n - 1) / 3);
  while (G.tides.length <= i) { const k = G.tides.length, p = G.tides[k - 1], q = acakDari(G.harian + ":" + k), dari = (L) => L[floor(q() * L.length)], z = k < 2 ? k : dari([1, 2, 3].filter((x) => x !== p.z)); G.tides.push({ z, mod: k ? dari(Object.keys(MODS).filter((m) => m !== "tenang" && m !== p.mod && (m !== "keruh" || z < 2))) : "tenang", a: q() * TAU, bos: k % 2 === 1 }); }
  return G.tides[i];
}
const harianEff = (n) => { const T = harianTide(n); return T.z * 5 + [2, 3, T.bos && (T.z < 3 || n > 20) ? 5 : 4][(n - 1) % 3]; };
const TAMAT = 20, LEVI = { z: 3, mod: "tenang", a: 0 };
function selamTide(n) {
  if (G.harian) return harianTide(n);
  if (n <= SELAM_N) return TENANG; if (n === TAMAT) return LEVI; const i = n < TAMAT ? floor((n - SELAM_N - 1) / 3) : 3 + floor((n - TAMAT - 1) / 3);
  while (G.tides.length <= i) { const k = G.tides.length, p = G.tides[k - 1] || { z: 3 }, z = k < 3 ? k + 1 : pick([1, 2, 3].filter((x) => x !== p.z)); G.tides.push({ z, mod: pick(Object.keys(MODS).filter((m) => m !== "tenang" && m !== p.mod && (m !== "keruh" || z < 2))), a: random() * TAU, bos: k < 3 ? k < 2 : k % 2 === 0 }); }
  return G.tides[i];
}
const selamKe = (n) => (n - (n > TAMAT ? TAMAT : SELAM_N) - 1) % 3; // urutan gelombang di dalam pasangnya
const selamEff = (n) => { if (G.harian) return harianEff(n); if (n <= SELAM_N) return SELAM[n - 1][0]; if (n === TAMAT) return 20; const T = selamTide(n); return T.z * 5 + [2, 3, T.bos ? 5 : 4][selamKe(n)]; };
const selamDepth = (n) => (n < 1 ? 0 : n <= SELAM_N ? SELAM[n - 1][1] : SELAM[SELAM_N - 1][1] + (n - SELAM_N) * 450);
const tideBaru = (n) => (G.harian ? n > 1 && n % 3 === 1 : G.selam ? n > SELAM_N && n !== TAMAT && selamKe(n) === 0 : G.tide && n % 5 === 1); // gelombang pertama dari pasang baru
function tideOf(n) {
  if (G.selam) return selamTide(n);
  const i = floor((n - 1) / 5); while (G.tides.length <= i) { const k = G.tides.length, p = G.tides[k - 1], z = k < 4 ? k : pick([0, 1, 2, 3].filter((x) => x !== p.z)); G.tides.push({ z, mod: k ? pick(Object.keys(MODS).filter((m) => m !== "tenang" && m !== p.mod && (m !== "keruh" || z < 2))) : "tenang", a: random() * TAU }); }
  return G.tides[i];
}
const eff = (n) => (G.selam && n > 0 ? selamEff(n) : G.tide && n > 0 ? tideOf(n).z * 5 + (n - 1) % 5 + 1 : n); // gelombang setara di perjalanan biasa
const mod = () => (G.tide && G.wave > 0 && !DEMO ? tideOf(G.wave).mod : "tenang");
const stageOf = (m) => { const n = eff(m); return zoneAt(n); }, zoneAt = (n) => (n <= 5 ? 0 : n <= 10 ? 1 : n <= 15 ? 2 : 3), depthOf = (m) => { if (G.selam) return selamDepth(m); const n = eff(m), z = zoneAt(n); return ZONES[z].depth + (n - [1, 6, 11, 16][z]) * [9, 140, 180, 400][z]; };
let ROCKS = ROCK_SETS[0], GRASS = GRASS_SETS[0];
function setStage(z) { G.stage = z; ROCKS = ROCK_SETS[z]; GRASS = GRASS_SETS[z]; }
const rim = (x, y) => { const r = 90, qx = abs(x - AW / 2) - (AW / 2 - 44 - r), qy = abs(y - AH / 2) - (AH / 2 - 44 - r); return r - (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0)); };
function contain(o, m, rocks = true) {
  const d = rim(o.x, o.y);
  let hit = false;
  if (d < m) { const gx = rim(o.x + 1, o.y) - rim(o.x - 1, o.y), gy = rim(o.x, o.y + 1) - rim(o.x, o.y - 1), l = hypot(gx, gy) || 1; o.x += gx / l * (m - d); o.y += gy / l * (m - d); hit = true; }
  if (rocks) for (const [x, y, r] of ROCKS) { const dx = o.x - x, dy = o.y - y, l = hypot(dx, dy) || 1, R = r + (o.r || 6) * 0.7; if (l < R) { o.x = x + dx / l * R; o.y = y + dy / l * R; } }
  return hit;
}

// ---------------------------------------------------------------- suara
const AU = { ctx: null, mute: false, out: null, next: 0, step: 0 };
try { AU.mute = localStorage.getItem("todak.mute") === "1"; } catch {}
// Pengaturan (versi portal): keras musik dan efek 0-5, guncangan layar, letak tombol Tusuk di HP. Versi utama selalu memakai nilai awal ini.
let AT = { mus: 5, sfx: 5, goyang: 1, kiri: 0 }; if (PORTAL) try { AT = { ...AT, ...JSON.parse(localStorage.getItem("todak.atur")) }; } catch {}
const keras = (n) => (n / 5) ** 1.6;
// musik lewat tapis dan peredam dulu: tapis membuatnya terdengar dari dalam air saat memilih talent, peredam memberi ruang untuk bunyi tusukan
const DASAR = 0.8;
function jalur(c) {
  for (const k of ["mus", "sfx"]) { AU[k] = c.createGain(); AU[k].gain.value = keras(AT[k]); }
  AU.tapis = c.createBiquadFilter(); AU.tapis.type = "lowpass"; AU.tapis.frequency.value = AU.buka = 16000; AU.redam = c.createGain(); AU.redam.gain.value = DASAR; AU.mus.connect(AU.tapis).connect(AU.redam).connect(AU.out); AU.sfx.connect(AU.out);
  const d = c.createDelay(1), l = c.createBiquadFilter(), b = c.createGain(); d.delayTime.value = 0.33; l.type = "lowpass"; l.frequency.value = 2200; b.gain.value = 0.34; AU.gema = c.createGain(); AU.gema.connect(d).connect(l).connect(b).connect(d); l.connect(AU.mus);
  AU.denyut = {}; AU.ke = AU.sfx;
}
// musik menunduk sebentar supaya benturan terasa
function tunduk(k, lama) { const c = AU.ctx; if (!c || AU.mute || AU.hush || !AU.redam) return; const p = AU.redam.gain, t = c.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(k * DASAR, t, 0.012); p.setTargetAtTime(DASAR, t + 0.06, lama); }
function audio() {
  if (PORTAL && navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // permainan mulai sendiri; bunyi menunggu sentuhan pertama supaya tidak menumpuk
  if (!AU.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { AU.ctx = new C(); AU.out = AU.ctx.createGain(); AU.out.gain.value = AU.mute ? 0 : 0.5; jalur(AU.ctx); const K = AU.ctx.createDynamicsCompressor(); K.threshold.value = -14; K.ratio.value = 6; AU.out.connect(K).connect(AU.ctx.destination); } catch { AU.ctx = null; return; } }
  if (AU.ctx.state !== "running") AU.ctx.resume().catch(() => {});
}
// Browser menahan suara sampai pemain menyentuh layar, dan Safari di iPhone baru mengizinkannya saat jari diangkat.
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {} // tetap bunyi walau iPhone dalam mode senyap
for (const n of ["pointerdown", "pointerup", "click", "keydown"]) addEventListener(n, (e) => { const first = !AU.ctx; if (first || AU.ctx.state !== "running") audio(); if (first && !AU.mute && e.target.closest?.("#mute")) AU.fresh = true; }, true);
function tone(f0, f1, dur, type = "square", vol = 0.2, at = 0) {
  const c = AU.ctx; if (!c || AU.mute || AU.hush) return; const t = c.currentTime + at, o = c.createOscillator(), a = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(max(20, f1), t + dur);
  a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(vol, t + 0.008); a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(a).connect(AU.ke); o.start(t); o.stop(t + dur + 0.02);
}
let noiseBuf;
function derau(c) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1; }
function hiss(dur, f0, f1, vol = 0.25) {
  const c = AU.ctx; if (!c || AU.mute || AU.hush) return;
  if (!noiseBuf) derau(c);
  const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain();
  s.buffer = noiseBuf; f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(a).connect(AU.ke); s.start(t, random() * 0.5); s.stop(t + dur);
}
const PENTA = [0, 3, 5, 7, 10], naik = (n) => 293.7 * 2 ** ((PENTA[n % 5] + 12 * floor(n / 5)) / 12); // combo naik mengikuti nada temanya
const SFX = {
  dash: () => hiss(0.2, 500, 2400, 0.5), // desis saja; nada naik pernah dicoba dan pemilik langsung merasa aneh
  kill: (n) => { const f = naik(min(n, 13)); tone(f, f * 1.01, 0.16, "square", 0.09); tone(f * 2, f * 2, 0.22, "triangle", 0.11, 0.03); tone(170, 48, 0.16, "sine", 0.34); hiss(0.14, 1100, 200, 0.4); tunduk(0.7, 0.07); },
  hit: () => { tone(200, 90, 0.1, "square", 0.13); tone(130, 55, 0.12, "sine", 0.26); hiss(0.08, 1500, 500, 0.3); },
  clank: () => { tone(900, 500, 0.07, "square", 0.12); tone(1300, 900, 0.09, "triangle", 0.15); },
  hurt: () => { tone(320, 70, 0.35, "sawtooth", 0.2); tone(110, 36, 0.4, "sine", 0.4); hiss(0.25, 700, 120, 0.4); tunduk(0.25, 0.28); },
  pearl: () => { tone(1180, 1190, 0.06, "sine", 0.16); tone(1570, 1580, 0.12, "sine", 0.14, 0.05); },
  heal: () => [587, 698, 880].forEach((f, i) => tone(f, f, 0.16, "triangle", 0.2, i * 0.07)),
  zap: () => { for (let i = 0; i < 4; i++) tone(1400 + random() * 900, 300, 0.05, "sawtooth", 0.05, i * 0.05); },
  ink: () => tone(260, 90, 0.16, "sine", 0.25),
  puff: () => tone(120, 380, 0.22, "sine", 0.25),
  roar: () => { tone(90, 38, 0.9, "sawtooth", 0.24); tone(95, 34, 1, "sawtooth", 0.16, 0.04); tone(48, 30, 1.1, "sine", 0.4); hiss(0.9, 260, 60, 0.7); tunduk(0.4, 0.35); },
  crash: () => { tone(110, 30, 0.45, "square", 0.2); tone(90, 28, 0.6, "sine", 0.45); hiss(0.6, 600, 50, 0.9); tunduk(0.4, 0.2); },
  wave: () => [293.7, 440, 587.3, 698.5].forEach((f, i) => { tone(f, f, i > 2 ? 0.5 : 0.2, "triangle", 0.18, i * 0.09); tone(f / 2, f / 2, 0.2, "square", 0.04, i * 0.09); }),
  menang: () => [293.7, 370, 440, 587.3, 740, 880].forEach((f, i) => { const at = 0.35 + i * 0.11, d = i > 4 ? 1.4 : 0.25; tone(f, f, d, "square", 0.07, at); tone(f, f, d, "triangle", 0.16, at); if (i > 4) for (const m of [0.5, 0.667, 0.841]) tone(f * m, f * m, d, "triangle", 0.09, at); }),
  boing: () => { tone(180, 620, 0.18, "square", 0.16); tone(620, 240, 0.16, "sine", 0.2, 0.1); },
  bolt: () => { tone(2200, 400, 0.09, "sawtooth", 0.09); tone(1500, 300, 0.12, "square", 0.06, 0.03); },
  shield: () => { tone(700, 1500, 0.12, "sine", 0.25); tone(1500, 500, 0.2, "triangle", 0.15, 0.06); },
  slam: () => { tone(150, 45, 0.25, "square", 0.2); hiss(0.25, 400, 100, 0.6); },
  gulp: () => { tone(240, 70, 0.3, "sine", 0.3); tone(90, 160, 0.15, "square", 0.1, 0.2); },
  off: () => { tone(500, 40, 0.9, "sawtooth", 0.14); tone(60, 40, 1.4, "sine", 0.3, 0.2); },
  snap: () => { tone(1100, 200, 0.07, "square", 0.16); hiss(0.1, 2500, 600, 0.4); },
  curse: () => [220, 208, 165, 110].forEach((f, i) => tone(f, f * 0.98, 0.35, "sawtooth", 0.08, i * 0.12)),
  dive: () => { hiss(2.6, 1800, 90, 0.5); tone(330, 55, 2.6, "sine", 0.22); },
  over: () => [440, 349.2, 293.7, 220].forEach((f, i) => tone(f, f * 0.97, 0.4, "triangle", 0.22, i * 0.2)),
};
// ---------------------------------------------------------------- musik
const SCALE = [146.8, 155.6, 174.6, 220, 233.1, 293.7, 311.1, 349.2, 440, 466.2], RIFF = [0, 3, 5, 3, 7, 5, 3, 4, 0, 3, 6, 5, 8, 7, 5, 3];
const semi = (f, n) => f * 2 ** (n / 12);
// dengung: dua gergaji sumbang lewat filter rendah, masuk pelan
function drone(f, dur, vol, at, cut = 420, spread = 1.059, type = "sawtooth") {
  const c = AU.ctx; if (!c || AU.mute || AU.hush) return; const t = c.currentTime + at, a = c.createGain(), l = c.createBiquadFilter(); l.type = "lowpass"; l.Q.value = 3; l.frequency.setValueAtTime(cut * 0.5, t); l.frequency.linearRampToValueAtTime(cut, t + dur * 0.6); l.frequency.linearRampToValueAtTime(cut * 0.4, t + dur);
  a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(vol, t + min(0.5, dur * 0.3)); a.gain.linearRampToValueAtTime(0.0001, t + dur); l.connect(a).connect(AU.ke);
  for (const x of [f, f * 1.006, f * spread]) { const o = c.createOscillator(); o.type = type; o.frequency.value = x; o.connect(l); o.start(t); o.stop(t + dur + 0.05); }
}
// lonceng tenggelam: nada tambahan yang tidak harmonis
const bell = (f, vol, at) => [[1, 1, 2.6], [2.76, 0.5, 1.7], [5.4, 0.22, 0.9], [0.5, 0.6, 3]].forEach(([m, v, d]) => tone(f * m, f * m * 0.997, d, "sine", vol * v, at));
const drum = (vol, at) => { tone(120, 38, 0.34, "sine", vol, at); tone(210, 70, 0.09, "triangle", vol * 0.5, at); };
// jeritan: gugus nada berdempetan yang merayap naik
const shriek = (f, vol, at, dur = 1.5) => [1, 1.06, 1.12, 1.414].forEach((m) => tone(f * m, f * m * 1.16, dur, "sawtooth", vol, at));
// tiap bos: nada dasar, ketukan, pola langkah (setengah nada), dan jarak lonceng
const DOOM = {
  martil: { r: 73.4, beat: 0.2, mot: [0, null, 0, 1, null, 0, 6, null], kick: [0, 3, 8, 11], bell: 0 },
  raksasa: { r: 69.3, beat: 0.23, mot: [0, 6, null, 1, 7, null, 6, 1], kick: [0, 6, 8, 14], bell: 32 },
  martil_merah: { r: 77.8, beat: 0.165, mot: [0, 0, 1, 0, 0, 6, 1, 0], kick: [0, 3, 6, 8, 11, 14], bell: 0 },
  sungut_raksasa: { r: 61.7, beat: 0.25, mot: [0, null, null, 1, null, null, 6, null], kick: [0, 10], bell: 16 },
  leviathan: { r: 55, beat: 0.24, mot: [0, null, 1, null, 0, null, -1, 6], kick: [0, 2, 8, 10], bell: 32, choir: 1 },
  brutal: { r: 65.4, beat: 0.175, mot: [0, 1, null, 0, 6, null, 1, null], kick: [0, 4, 8, 12], bell: 0 },
};
function doom(D, i, at, rage) {
  const s = i % 16, bar = floor(i / 16) % 4, up = bar === 2 ? 1 : bar === 3 ? -1 : 0, L = D.beat * (1 - 0.24 * rage), r = semi(D.r, up);
  if (s === 0) drone(r, L * 16.6, 0.16, at, 900 + 700 * rage); kait(i, at, r, L, rage);
  const m = D.mot[i % 8]; if (m !== null) { const f = semi(r * 2, m); tone(f, f * 0.98, L * 1.1, "sawtooth", 0.075, at); tone(f / 2, f / 2, L * 1.2, "square", 0.045, at); tone(f * 4, f * 3.96, L * 1.5, "triangle", 0.075, at); tone(f * 4.24, f * 4.2, L * 1.2, "sine", 0.03, at); }
  if (D.kick.includes(s) || (rage > 0.5 && s % 4 === 2)) drum(0.42, at);
  if (D.bell && i % D.bell === 0) bell(semi(r * 4, bar % 2 ? 1 : 0), 0.15, at);
  if (D.choir && s === 0) for (const n of [0, 1, 7]) drone(semi(r * 4, n + (bar === 3 ? -1 : 0)), L * 15, 0.03, at, 1500, 1.004, "triangle");
  if (i % 64 === 52) shriek(semi(r * 8, 6), 0.014, at); if (rage > 0.5 && i % 32 === 20) shriek(semi(r * 8, 1), 0.012, at, 0.9);
}
function calmStep(i, at, beat) { const bar = floor(i / 16) % 4, n = RIFF[i % 16] + (bar === 2 ? 1 : bar === 3 ? -1 : 0); if (i % 2 === 0 || bar === 1) { const f = SCALE[clamp(n, 0, 9)] * 2; tone(f, f, 0.5, "sine", 0.075, at); tone(f * 3, f * 3, 0.08, "sine", 0.02, at); } if (i % 8 === 0) { const f = SCALE[bar === 1 ? 3 : 0] / 2; tone(f, f, 0.9, "triangle", 0.16, at); } }
// ---- tema bertarung: satu lagu D minor, 32 birama (A, A dengan oktaf, B, jeda), dimainkan berbeda di tiap zona
const NADA = {}, hz = (n) => (NADA[n] ??= 440 * 2 ** (({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[n[0]] + (n[1] === "b" ? -1 : n[1] === "#" ? 1 : 0)) / 12 + +n.at(-1) - 4));
const urai = (t) => { const o = []; let i = 0; for (const x of t.split(" ")) { const [n, l] = x.split("."); if (n !== "-") o[i] = [hz(n), +l]; i += +l; } o.n = i; return o; }; // "D4.3" = nada D4 selama 3 langkah
const LAGU = {
  a: urai("D4.3 A3.3 D4.2 F4.3 E4.3 D4.2 A4.6 G4.2 F4.4 E4.2 F4.2 D4.3 Bb3.3 D4.2 F4.3 G4.3 F4.2 E4.6 F4.2 G4.4 C4.4 D4.3 A3.3 D4.2 F4.3 E4.3 D4.2 A4.6 C5.2 Bb4.2 A4.2 G4.2 F4.2 G4.3 D4.3 G4.2 Bb4.3 A4.3 G4.2 A4.6 G4.2 E4.4 C#4.4"),
  b: urai("D5.8 C5.4 Bb4.4 C5.6 Bb4.2 A4.4 G4.4 A4.8 F4.4 G4.4 A4.12 -.4 Bb4.6 A4.2 G4.4 F4.4 G4.6 F4.2 E4.4 G4.4 A4.4 C#5.4 E5.4 C#5.4 A4.8 E4.2 G4.2 C#4.2 E4.2"),
  c: urai("-.32 D4.2 D4.1 F4.3 D4.2 -.8 E4.2 E4.1 G4.3 E4.2 -.8 -.32 G4.2 G4.1 Bb4.3 G4.2 -.8 A4.2 A4.2 A4.2 A4.2 C#5.4 E5.4"),
};
const KUNCI = { d: [0, 3, 7], b: [-4, 0, 3], c: [-2, 2, 5], g: [-7, -4, 0], a: [-5, -1, 2] }, JALAN = { a: "ddbcddga", b: "bcddbcaa", c: "ddbcddga" };
const ZT = [{ beat: 0.114, tr: 0, duty: 0.25, terang: 3400 }, { beat: 0.12, tr: -2, duty: 0.5, terang: 2600 }, { beat: 0.128, tr: -4, duty: 0.125, terang: 2000, berat: 1 }, { beat: 0.116, tr: -5, duty: 0.25, terang: 1800, berat: 1 }];
// gelombang denyut (bunyi konsol lama); d = lebar denyutnya
function denyut(c, d) { if (!AU.denyut[d]) { const n = 20, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) re[k] = 2 * sin(k * PI * d) / (k * PI); AU.denyut[d] = c.createPeriodicWave(re, im); } return AU.denyut[d]; }
function alat(f, dur, vol, at, o) {
  const c = AU.ctx; if (!c || AU.mute || AU.hush) return; const t = c.currentTime + at, a = c.createGain(), l = c.createBiquadFilter(), T = t + dur;
  l.type = "lowpass"; l.Q.value = o.q || 0.8; l.frequency.setValueAtTime(o.f0, t); l.frequency.exponentialRampToValueAtTime(o.f1, t + min(dur, o.ft || 0.25));
  a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(vol, t + 0.006); a.gain.exponentialRampToValueAtTime(vol * (o.s || 0.6), t + min(dur * 0.8, 0.14)); a.gain.setValueAtTime(vol * (o.s || 0.6), max(t + min(dur * 0.8, 0.14), T - 0.03)); a.gain.linearRampToValueAtTime(0.0001, T + 0.05);
  l.connect(a).connect(AU.ke); if (o.gema && AU.gema) { const w = c.createGain(); w.gain.value = o.gema; a.connect(w).connect(AU.gema); }
  let v; if (o.getar && dur > 0.4) { v = c.createGain(); v.gain.setValueAtTime(0, t + 0.16); v.gain.linearRampToValueAtTime(f * 0.009, t + 0.4); const q = c.createOscillator(); q.frequency.value = 5.6; q.connect(v); q.start(t); q.stop(T + 0.06); }
  for (const m of o.m || [1]) { const q = c.createOscillator(); if (o.d) q.setPeriodicWave(denyut(c, o.d)); else q.type = o.w; q.frequency.value = f * m; if (v) v.connect(q.frequency); q.connect(l); q.start(t); q.stop(T + 0.06); }
}
function desis(dur, f, vol, at, jenis = "highpass") {
  const c = AU.ctx; if (!c || AU.mute || AU.hush) return; if (!noiseBuf) derau(c); const t = c.currentTime + at, q = c.createBufferSource(), l = c.createBiquadFilter(), a = c.createGain();
  q.buffer = noiseBuf; l.type = jenis; l.frequency.value = f; a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(0.0001, t + dur); q.connect(l).connect(a).connect(AU.ke); q.start(t, random() * 0.4); q.stop(t + dur);
}
const bas = (at, v = 0.3) => { tone(165, 44, 0.17, "sine", v, at); desis(0.012, 1800, v * 0.4, at); };
const senar = (at, v = 0.16) => { tone(230, 150, 0.09, "triangle", v, at); desis(0.15, 1900, v, at, "bandpass"); desis(0.09, 5200, v * 0.45, at); };
const simbal = (at, v = 0.045, d = 0.035) => desis(d, 7800, v, at);
// isi: 0 = jeda antargelombang (tanpa drum dan melodi), 1 = bertarung, 2 = combo tinggi
function tema(z, i, at, isi) {
  const Z = ZT[z], L = Z.beat, s = i % 16, bar = floor(i / 16) % 32, bag = isi ? floor(bar / 8) : 3, k = bag === 2 ? "b" : bag === 3 ? "c" : "a", K = KUNCI[JALAN[k][bar % 8]], D = 146.8 * 2 ** (Z.tr / 12), akhir = bar % 8 === 7;
  const g = semi(D / 2, K[0]), oktaf = s === 6 || s === 14 ? 2 : 1; // bas berderap
  if (isi ? (Z.berat ? [0, 3, 8, 10, 14] : [0, 3, 6, 8, 11, 14]).includes(s) : s % 8 === 0) alat(g * oktaf, isi ? L * 1.9 : L * 6, isi ? 0.14 : 0.1, at, { w: "sawtooth", m: [1, 1.005], f0: isi ? 1100 : 500, f1: 240, ft: 0.16, q: 2.5, s: 0.5 });
  const p = [0, 1, 2, 1, 2, 0, 1, 2][i % 8], tinggi = semi(D * (s % 8 > 4 ? 4 : 2), K[p]); // petikan
  if (isi ? !Z.berat || s % 2 === 0 : s % 4 === 0) alat(tinggi, L * (isi ? 0.9 : 3), isi ? (bag === 3 ? 0.06 : 0.04) : 0.05, at, { d: 0.125, f0: Z.terang, f1: 900, s: 0.3, gema: 0.5 });
  if (s === 0) alat(semi(D, K[1]), L * 15, 0.03, at, { w: "sawtooth", m: [1, 1.004, 2 ** ((K[2] - K[1]) / 12)], f0: 500, f1: 1300, ft: 1.4, s: 0.9 });
  if (!isi) return;
  const M = LAGU[k], n = M[i % M.n], tr = 2 ** (Z.tr / 12);
  if (n) { const f = n[0] * tr, d = n[1] * L * 0.92; alat(f, d, 0.13, at, { d: Z.duty, m: [1, 1.004], f0: Z.terang * 1.3, f1: Z.terang * 0.7, s: 0.7, gema: 0.35, getar: 1 }); alat(f, d, 0.08, at, { w: "triangle", f0: 3000, f1: 2000, s: 0.8 }); if (bag === 1 || isi > 1) alat(f * 2, d * 0.7, 0.032, at, { d: 0.5, f0: 3600, f1: 1600, s: 0.4, gema: 0.4 }); if (Z.berat && n[1] > 3) bell(f * 2, 0.02, at); }
  if (akhir && s > 11) senar(at, 0.08 + (s - 11) * 0.022); // isian drum di ujung bagian
  else if (s === (Z.berat ? 8 : 4) || (!Z.berat && s === 12)) senar(at);
  if ((Z.berat ? [0, 6, 10] : [0, 3, 8, 10]).includes(s)) bas(at);
  if (isi > 1 || s % 2 === 0) simbal(at, s % 4 === 2 ? 0.1 : 0.06, s === 14 ? 0.12 : 0.035); if (s === 0 && bar % 8 === 0) simbal(at, 0.13, 1.1);
}
// kait lagu bos, setengah nada dari nada dasarnya; masuk setelah dua birama dengung
const KAIT = [[[0, 12, 4], [4, 13, 2], [6, 12, 2], [8, 15, 4], [12, 13, 2], [14, 12, 2]], [[0, 7, 6], [6, 8, 2], [8, 6, 6], [14, 7, 2]], [[0, 12, 3], [3, 13, 3], [6, 15, 2], [8, 16, 4], [12, 15, 2], [14, 13, 2]], [[0, 12, 4], [4, 11, 4], [8, 8, 4], [12, 6, 2], [14, 5, 2]]];
function kait(i, at, r, L, rage) {
  const s = i % 16, x = KAIT[floor(i / 16) % 4].find((q) => q[0] === s);
  if (i >= 16) { if (s % 8 === 4) senar(at, 0.2); simbal(at, 0.08); simbal(at + L / 2, rage > 0.3 ? 0.07 : 0.04); alat(r * (s % 4 === 3 ? 2 : 1), L * 0.8, 0.13, at, { w: "sawtooth", m: [1, 1.006], f0: 900 + 900 * rage, f1: 220, ft: 0.14, q: 3, s: 0.4 }); if (i % 64 === 16) simbal(at, 0.14, 1.4); }
  if (i >= 32 && x) { const f = semi(r * 2, x[1]), d = x[2] * L * 0.94; alat(f, d, 0.11, at, { w: "sawtooth", m: [1, 1.007, 0.5], f0: 1300, f1: 2600 + 1400 * rage, ft: 0.3, s: 0.75, gema: 0.3, getar: 1 }); alat(f, d, 0.07, at, { d: 0.25, f0: 3000, f1: 1800, s: 0.7 }); if (rage > 0.5) alat(f * 2, d, 0.03, at, { d: 0.5, f0: 3600, f1: 2000, s: 0.6 }); }
}
// cerita: tenang (mutiara), gelap (hilang), tekad (menyelam), akhir (pulang)
const PLOT = {
  tenang: (i, at) => { const f = [293.7, 349.2, 440, 523.3, 440, 349.2, 392, 349.2][i % 8]; tone(f, f, 1.2, "sine", 0.08, at); tone(f * 2, f * 2, 0.6, "sine", 0.02, at); if (i % 8 === 0) drone(146.8, 3.4, 0.05, at, 700, 1.498, "triangle"); },
  gelap: (i, at) => { if (i % 8 === 0) drone(69.3, 3.6, 0.13, at, 420); if (i % 8 === 4) bell(277.2, 0.07, at); if (i % 4 === 0) drum(0.22, at); },
  tekad: (i, at) => { const f = [146.8, 220, 233.1, 220, 174.6, 220, 293.7, 233.1][i % 8]; tone(f, f, 0.7, "triangle", 0.11, at); if (i % 8 === 0) drone(73.4, 3.4, 0.08, at, 520, 1.498); if (i % 4 === 0) drum(0.26, at); },
  akhir: (i, at) => { const f = [293.7, 440, 392, 349.2, 293.7, 349.2, 440, 587.3][i % 8]; tone(f, f, 1.5, "sine", 0.09, at); if (i % 8 === 0) { drone(116.5, 3.6, 0.05, at, 800, 1.498, "triangle"); bell(587.3, 0.03, at); } },
};
function trackNow() { if (G.mode === "story" && TALE.ch) return "c:" + panel().mu; if (G.ph === "diam" || G.ph === "pulang") return "sunyi"; if (G.boss && (G.mode === "play" || G.mode === "pick")) return "b:" + G.boss.k; if (G.ph === "brutal") return "b:brutal"; return ["play", "pick", "dive", "end", "stop"].includes(G.mode) ? "z:" + G.stage : "biasa"; }
function music() {
  const c = AU.ctx; if (!c || AU.mute || !AT.mus || G.mode === "stop") return;
  const tr = trackNow(); if (tr !== AU.track) { AU.track = tr; AU.step = 0; AU.next = c.currentTime + (tr[0] === "b" && tr[1] === ":" ? 0.7 : 0.12); } // jeda hening sebelum bos
  const buka = G.mode === "pick" || G.mode === "end" || G.mode === "dive" ? 650 : 16000; if (buka !== AU.buka) { AU.buka = buka; AU.tapis.frequency.setTargetAtTime(buka, c.currentTime, 0.12); }
  const Z = tr[0] === "z" ? +tr[2] : -1, isi = Z >= 0 && G.mode === "play" && (G.foes.length || G.queue.length) ? (G.combo > 5 ? 2 : 1) : 0;
  if (Z >= 0 && !isi !== !AU.isi) { if (isi) AU.step = Math.ceil((AU.bab || 0) / 128) * 128 % 512; else { AU.bab = AU.step; AU.step = 0; } } AU.isi = isi; // tiap gelombang mulai di awal bagian lagu berikutnya
  if (tr === "sunyi") return; if (AU.next < c.currentTime - 0.3) AU.next = c.currentTime + 0.05;
  const D = tr[1] === ":" && tr[0] === "b" ? DOOM[tr.slice(2)] || DOOM.martil : null, rage = D && G.boss ? clamp(1 - G.boss.hp / G.boss.max, 0, 1) : 0, beat = D ? D.beat * (1 - 0.24 * rage) : tr[0] === "c" ? 0.42 : Z >= 0 ? ZT[Z].beat : 0.29;
  AU.ke = AU.mus; try { while (AU.next < c.currentTime + 0.2) { const i = AU.step++, at = max(0, AU.next - c.currentTime); if (D) doom(D, i, at, rage); else if (tr[0] === "c") PLOT[tr.slice(2)](i, at); else if (Z >= 0) tema(Z, i, at, isi); else calmStep(i, at, beat); AU.next += beat; } } finally { AU.ke = AU.sfx; }
}

// ---------------------------------------------------------------- keadaan
const G = { mode: "menu", t: 0, wave: 0, score: 0, combo: 0, comboT: 0, pearls: 0, foes: [], shots: [], gems: [], fx: [], parts: [], pops: [], marks: [], queue: [], boss: null, stage: 0, fade: 0, stop: 0, shake: 0, flash: 0, banner: null, clearT: 0, ups: {}, best: 0, endless: false, tent: [], clouds: [], bolts: [], lures: [], jt: 0, black: 0, dv: 0, out: 0, ph: null, noise: 0, phT: 0, red: 0, hearts: [], heard: null, tide: false, tides: [], newZone: 0, selam: false, hint: null, harian: "", arus: 0 };
try { G.best = +localStorage.getItem("todak.best") || 0; } catch {}
const P = {}, CAM = { x: AW / 2, y: AH / 2 };
const STAGES = ["arena_siang", "arena_senja", "arena_malam", "arena_palung"], DEEP = ["#0c4a6b", "#070c2c", "#07040f", "#030205"];
// zona yang sudah terbuka: 0 Terumbu .. 3 Palung, 4 Endless tide; seen = yang terakhir pernah dimasuki
let ZB = { open: 0, seen: 0 }, TB = { wave: 0, score: 0 }; try { ZB = { ...ZB, ...JSON.parse(localStorage.getItem("todak.zona")) }; TB = { ...TB, ...JSON.parse(localStorage.getItem("todak.tide")) }; } catch {}
const saveZ = () => { try { localStorage.setItem("todak.zona", JSON.stringify(ZB)); localStorage.setItem("todak.tide", JSON.stringify(TB)); } catch {} };
function openZone(z) { if (z > ZB.open) { ZB.open = z; G.newZone = z; saveZ(); } }
// rekor mode Selam: n = berapa kali main
let SB = { n: 0, deep: 0, wave: 0, score: 0, best: 0, cp: null, bebas: null, arus: 0, hari: null, ikut: 0, pid: "" }; if (PORTAL) try { SB = { ...SB, ...JSON.parse(localStorage.getItem("todak.selam")) }; } catch {}
SB.best = max(SB.best, SB.score, SB.hari?.score || 0, SB.cp?.score || 0, SB.bebas?.score || 0); // simpanan lama belum punya skor terbaik
const saveS = () => { try { localStorage.setItem("todak.selam", JSON.stringify(SB)); } catch {} };
const catatSkor = () => { const baru = G.score > SB.best; if (baru) { SB.best = G.score; saveS(); } return baru; };
const stiker = () => (SB.best ? `<b class="juara"><i>Best score</i><span${SB.best > 99999 ? ' class="panjang"' : ""}>${angka(SB.best)}</span></b>` : ""); // menempel di pojok tombol Main dan Endless
// Titik simpan: awal tiap zona atau pasang sampai Leviathan. Setelah tamat, SB.bebas menyimpan awal endless; endless sendiri tanpa titik simpan supaya rekor tetap berarti. Talent, mutiara, dan skor saat itu ikut tersimpan, hati selalu penuh.
// Arus: tingkat susah yang terbuka setelah tamat. Tiap tingkat: musuh 6% lebih cepat, satu musuh tambahan per gelombang, darah bos 25% lebih banyak; mulai arus 3 darah musuh biasa ikut bertambah.
const ARUS = 5;
const TITIK = [3, 7, 9, 11, 14, 17, TAMAT];
function simpanTitik(n) { if (G.harian || !TITIK.includes(n) || n < (SB.cp?.wave || 0)) return; const baru = n > (SB.cp?.wave || 0); SB.cp = { ...G.save, hp: P.maxHp, lanjut: 0 }; saveS(); if (baru) pop("SAVED", P.x, P.y + 52, "huruf_gold", 2); }
const namaTitik = (T) => { const n = T.wave, d = selamDepth(n).toLocaleString("en-US") + " m"; return T.arus ? `Riptide ${T.arus}, ${d}` : n === TAMAT ? "from Leviathan" : n > SELAM_N ? "from " + d : `from ${["Reef", "Twilight Sea", "Midnight", "Trench"][floor((SELAM[n - 1][0] - 1) / 5)]}, ${d}`; };
const titikKini = () => (G.harian ? null : G.wave > TAMAT || G.menang ? SB.bebas : SB.cp); // titik mulai lagi yang cocok dengan permainan barusan
function tamat() { if (!SB.bebas || G.score >= SB.bebas.score) SB.bebas = { ...G.save, wave: TAMAT + 1, score: G.score, pearls: G.pearls, hp: P.maxHp, maxHp: P.maxHp, lanjut: 0, arus: 0 }; SB.cp = null; SB.arus = max(SB.arus, min(ARUS, G.arus + 1)); saveS(); }
const lvl = (k) => G.ups[k] || 0;
function resetPlayer() { Object.assign(P, { x: AW / 2, y: AH / 2, vx: 0, vy: 0, a: 0, r: 8, hp: 4, maxHp: 4, ch: 2, re: 0, dash: 0, da: 0, inv: 0, grace: 0, shield: 0, freeT: 0, freeN: 0, dimT: 0, lite: 1, flare: 0, slow: 0, pals: [], guardT: 0, hit: new Set(), swim: 0, dead: 0 }); }
resetPlayer();
const PEARLS = 35; // mutiara untuk memulihkan satu hati
const AUTO = 0.5;  // luka dari teman, petir, dan racun; tusukan sendiri selalu 1 penuh
const maxCh = () => 2 + lvl("napas"), speed = () => 104 * (1 + 0.13 * lvl("sirip")) * (lvl("panas") ? 1.25 : 1) * (P.slow > 0 ? 0.5 : 1) * (G.ph === "diam" ? 0.68 : 1), dashLen = () => 0.2 + 0.035 * lvl("paruh");

const FOE = {
  piranha: { r: 8, hp: 1, pts: 10, gem: 1 }, ubur: { r: 11, hp: 1, pts: 20, gem: 2 }, cumi: { r: 10, hp: 1, pts: 25, gem: 2 }, buntal: { r: 9, hp: 2, pts: 30, gem: 3 }, viper: { r: 9, hp: 2, pts: 40, gem: 3 },
  raksasa: { r: 14, hp: 52, pts: 1000, gem: 20 }, sungut_raksasa: { r: 20, hp: 80, pts: 1800, gem: 26 },
  sungut: { r: 10, hp: 2, pts: 50, gem: 4 }, belut: { r: 9, hp: 3, pts: 60, gem: 4 },
  mutan: { r: 14, hp: 8, pts: 80, gem: 4 }, kerangka: { r: 11, hp: 5, pts: 70, gem: 4 }, kepiting: { r: 14, hp: 8, pts: 90, gem: 5 }, leviathan: { r: 20, hp: 39, pts: 3000, gem: 40 },
  martil: { r: 14, hp: 24, pts: 500, gem: 14 }, martil_merah: { r: 14, hp: 36, pts: 1200, gem: 20 },
};
const BOSS = { martil: "HAMMERHEAD!", raksasa: "GIANT SQUID!", martil_merah: "RED HAMMERHEAD!", sungut_raksasa: "GIANT ANGLER!", leviathan: "LEVIATHAN" }, isBoss = (f) => f.k in BOSS;
function waveList(m) {
  if (G.selam) {
    const q = G.harian ? acakDari(G.harian + ":g" + m) : random; if (G.harian ? m === 6 : m <= SELAM_N) return tambahArus(isi(SELAM[m - 1][2]));
    const L = zoneList(eff(m), q); if (L[0] === "raksasa" && q() < 0.5) L[0] = "martil_merah"; if (G.harian && !(L[0] in BOSS)) L.length = min(L.length, 6 + m); return tambahArus(L);
  }
  const n = eff(m), L = zoneList(n); if (!G.tide || m <= 20) return L;
  // pasang lanjutan: tamu dari zona lain, dan bos pertama diganti kembarannya yang marah
  if (L[0] === "martil") L[0] = "martil_merah"; const z = zoneAt(n), guest = [["viper", "belut", "kerangka"], ["belut", "kepiting", "mutan"], ["kerangka", "mutan", "buntal"], []][z], c = min(5, 1 + floor((m - 16) / 5)); for (let i = 0; guest.length && i < c; i++) L.splice(1 + floor(random() * L.length), 0, pick(guest)); return L;
}
function tambahArus(L) { const biasa = L.filter((k) => !(k in BOSS)); for (let i = 0; i < G.arus && biasa.length; i++) L.splice(1 + floor(random() * L.length), 0, pick(biasa)); return L; }
function zoneList(n, acak = random) {
  if (n === 5) return ["martil", "piranha", "piranha", "buntal", "piranha"];
  if (n % 15 === 0) return ["sungut_raksasa", "belut", "piranha", "piranha", "viper", ...Array(floor((n - 15) / 5)).fill("belut")];
  if (n % 10 === 0) return ["raksasa", "viper", "piranha", "buntal", "piranha", ...Array(floor(max(0, n - 10) / 4)).fill("viper")];
  if (n % 5 === 0) return ["martil_merah", "buntal", "viper", ...Array(min(7, floor(n / 3))).fill("piranha")];
  const L = [], add = (k, c) => { for (let i = 0; i < floor(c); i++) L.push(k); };
  if (n < 5) { add("piranha", [4, 6, 7, 9][n - 1]); if (n > 1) add("ubur", 2 + (n > 3)); if (n > 2) add("cumi", n - 2); if (n > 2) add("buntal", n - 2); }
  else if (n > 10) { const k = min(9, n - 10); add("piranha", 3 + k * 0.7); add("sungut", 3 + k); add("belut", 1.5 + k * 0.75); add("viper", 1 + k * 0.9); add("ubur", 2); add("cumi", k * 0.4); add("buntal", 1 + k * 0.5); }
  else { const k = n - 5; add("piranha", 7 + k * 2); add("viper", 1 + k * 1.3); add("ubur", 2 + k * 0.7); add("cumi", 1 + k * 0.8); add("buntal", 1 + k * 0.7); }
  const first = n === 11 ? "sungut" : n === 12 ? "belut" : n === 6 ? "viper" : n === 3 ? "buntal" : null; // perkenalkan musuh baru lebih dulu
  return L.map((k, i) => [k === first ? -1 : i < 3 ? 0 : acak(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}
function spot(far) { for (let i = 0; i < 80; i++) { const x = rnd(60, AW - 60), y = rnd(60, AH - 60); if (rim(x, y) > 24 && hypot(x - P.x, y - P.y) > far && !ROCKS.some(([a, b, r]) => hypot(a - x, b - y) < r + 18)) return [x, y]; } return P.x > AW / 2 ? [90, AH / 2] : [AW - 90, AH / 2]; }
function spawn(k, x, y) {
  const d = FOE[k], hpUp = k in BOSS ? 0 : (G.wave > 20 ? 1 + floor((G.wave - 20) / 15) : 0) + (mod() === "purba" ? 1 : 0) + (G.arus > 2 ? 1 : 0);
  const f = { k, x, y, vx: 0, vy: 0, a: atan2(P.y - y, P.x - x), r: d.r, hp: d.hp + hpUp, st: "idle", t: rnd(0.2, 1.2), swim: rnd(0, 4), fl: 0, seed: random() * TAU, side: random() < 0.5 ? 1 : -1 };
  if (isBoss(f)) { f.hp += G.wave > 20 ? 10 + (G.wave - 20) * 3 : 0; f.max = f.hp; f.st = "prowl"; f.t = 1.6; f.seq = 0; G.boss = f; if (k !== "leviathan") { SFX.roar(); shake(6); } }
  if (G.selam && k === "martil") { f.hp = f.max = 15; f.ringan = true; }
  // baris di atas: bos pertama versi portal lebih ringan, serudukannya satu hati
  if (G.arus && isBoss(f)) f.hp = f.max = round(f.max * (1 + 0.25 * G.arus));
  unlock("m:" + k, k); G.foes.push(f); return f;
}
function startWave(n) {
  G.wave = n; G.luka = false; if (!G.tide) MAIN.deep = max(MAIN.deep, depthOf(n)); G.queue = waveList(n); G.spawnT = 0.7; G.clearT = 0; G.marks = []; G.shots = []; G.tent = []; G.lures = []; G.black = 0; G.out = 0; G.mode = "play"; P.shield = [0, 1, 1, 2][lvl("gelembung")];
  if (stageOf(n) !== G.stage) setStage(stageOf(n));
  for (const k in G.ups) for (let i = 1; i <= G.ups[k]; i++) unlock(`t:${k}:${i}`);
  G.ph = null; G.alarm = false; G.hearts = []; if (PALUNG(n)) startPalung(n);
  G.banner = { s: eff(n) === 20 ? "LEVIATHAN SLEEPS" : tideBaru(n) && n > 1 ? MODS[mod()][0].toUpperCase() : G.ph ? "SHH, SLOWLY" : BOSS[G.queue[0]] || "WAVE " + n, t: 2 }; SFX.wave();
  P.ch = maxCh(); G.save = { selam: G.selam, harian: G.harian, arus: G.arus, lanjut: G.lanjut || 0, wave: n, score: G.score, pearls: G.pearls, ups: { ...G.ups }, hp: P.hp, maxHp: P.maxHp, tide: G.tide, tides: G.tides.map((t) => ({ ...t })), from: G.from || 0, tw: G.tw || 0 };
  if (G.selam && !DEMO) simpanTitik(n);
}
function newGame(from, tide, selam, harian = "", arus = 0) {
  if (selam) tide = true; audio(); resetPlayer(); Object.assign(G, { menang: false, selam: !!(from ? from.selam : selam), harian: from ? from.harian || "" : harian, arus: from ? from.arus || 0 : arus, lanjut: from?.lanjut || 0, hint: null, mode: "play", score: 0, combo: 0, pearls: 0, picks: 0, foes: [], shots: [], gems: [], fx: [], parts: [], pops: [], boss: null, ups: {}, tide: !!tide, tides: [], tw: 0, medals: [], newZone: 0, clouds: [], bolts: [], jt: 0 });
  if (from) { Object.assign(G, { score: from.score, pearls: from.pearls, ups: { ...from.ups }, tide: !!from.tide, tides: from.tides || [], from: from.from || 0, tw: from.tw || 0 }); P.hp = from.hp; P.maxHp = from.maxHp; }
  if (!from && !tide && !MAIN.tut) return startTut();
  G.tut = null; show(null); if (G.harian && !from) { const q = acakDari(G.harian + ":mulai"), L = UPK.filter((k) => !UPS[k][3]).map((k) => [q(), k]).sort((a, b) => a[0] - b[0]); take(L[0][1]); take(L[1][1]); } startWave(from ? from.wave : 1); pals(); if (G.selam && !from && !MAIN.tut) startHint(); else if (G.arus && !from) G.banner = { s: "RIPTIDE " + G.arus, t: 2 };
}
// pindah zona: todak menyelam, layar gelap, lalu dasar laut baru muncul
function dive(n) { G.mode = "dive"; G.dv = 0; G.next = n; G.d0 = depthOf(G.wave); P.vx = P.vy = P.dash = 0; G.gems = []; G.clouds = []; G.fx = []; G.parts = []; SFX.dive(); show("dive"); }
// jalan pintas: talent acak setara perjalanan normal, sisanya dipilih sendiri
function skip(z) { audio(); resetPlayer(); Object.assign(G, { selam: false, harian: "", arus: 0, hint: null, mode: "play", score: 0, combo: 0, pearls: 0, foes: [], shots: [], gems: [], fx: [], parts: [], pops: [], marks: [], queue: [], boss: null, ups: {}, tide: false, tides: [], newZone: 0, clouds: [], bolts: [], tent: [], lures: [], ph: null, hearts: [], wave: z * 5, picks: 4, save: null, tw: 0, medals: [] });
  if (z > 1) for (let i = 0; i < (z > 2 ? 10 : 5); i++) take(pick(UPK.filter((k) => !UPS[k][3] && lvl(k) < (z > 2 ? 3 : 2))));
  offer();
}
const go = (n) => { if (stageOf(n) === G.stage) return startWave(n); const b = !G.tide && BAB[stageOf(n)]; b ? tell(b, () => dive(n)) : dive(n); };
function take(k) {
  G.ups[k] = lvl(k) + 1; unlock(`t:${k}:${lvl(k)}`); if (k === "kulit") { P.maxHp++; P.hp = min(P.maxHp, P.hp + 2); } if (k === "taring") { P.maxHp = max(1, P.maxHp - 1); P.hp = min(P.hp, P.maxHp); } pals();
}
function pals() { const n = lvl("remora"); while (P.pals.length < n) P.pals.push({ x: P.x, y: P.y, a: 0, t: 1 + P.pals.length * 0.4, st: "ikut", swim: random() * 4 }); }

// ---------------------------------------------------------------- efek
const shake = (n) => { if (!calm && AT.goyang) G.shake = max(G.shake, n); };
const bubble = (x, y, vx = 0, vy = 0, big = false) => { if (G.parts.length < 260) G.parts.push({ x, y, vx, vy, t: 0, l: rnd(0.35, 0.9), f: big ? 2 : random() < 0.6 ? 0 : 1 }); };
const burst = (x, y, n, s) => { for (let i = 0; i < n; i++) { const a = random() * TAU, v = rnd(0.3, 1) * s; bubble(x, y, cos(a) * v, sin(a) * v, i % 7 === 0); } };
const pop = (s, x, y, col = "huruf", sc = 1) => G.pops.push({ s, x, y, t: 0, col, sc });

// ---------------------------------------------------------------- input
const keys = {}, IN = { x: 0, y: 0, joy: null };
let touchUI = matchMedia("(pointer:coarse)").matches;
const KEY = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d" };
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (!$("who").hidden) { if (e.code === "Escape") whoDone(false); return; }
  if (!$("atur").hidden && (e.code === "Escape" || e.code === "KeyP")) { e.preventDefault(); if (!e.repeat) $("aturX").click(); return; }
  if (KEY[e.code]) { keys[KEY[e.code]] = 1; if (G.mode === "play") e.preventDefault(); }
  if (e.code === "KeyM" && !e.repeat) toggleMute();
  if (G.mode === "play") {
    if ((e.code === "Space" || e.code === "KeyJ" || e.code === "Enter") && !e.repeat) { e.preventDefault(); dash(); }
    if ((e.code === "Escape" || e.code === "KeyP") && !e.repeat) { e.preventDefault(); pause(); }
  } else if (G.mode === "stop" && (e.code === "Escape" || e.code === "KeyP") && !e.repeat) { e.preventDefault(); resume(); }
  else if (G.mode === "book") { if (e.code === "Escape") { e.preventDefault(); FILMBOX.classList.contains("big") ? zoomFilm(false) : back(); } else if (FILMBOX.classList.contains("big")) { if (e.code === "Space") { e.preventDefault(); FILM.onclick(); } } else if (e.code === "ArrowRight") turn(at + 1); else if (e.code === "ArrowLeft") turn(at - 1); }
  else if (G.mode === "menu" && e.code === "Escape") show("menu");
  else if (G.mode === "story" && !e.repeat) { if (e.code === "Escape") { e.preventDefault(); endTale(); } else if (["Space", "Enter", "ArrowRight"].includes(e.code)) { e.preventDefault(); nextPanel(); } }
  else if (G.mode === "pick" && /^Digit[123]$/.test(e.code)) $("cards").children[+e.code[5] - 1]?.click();
});
addEventListener("keyup", (e) => { if (KEY[e.code]) keys[KEY[e.code]] = 0; });
cv.addEventListener("pointerdown", (e) => {
  if (G.mode !== "play") return; e.preventDefault(); audio();
  if (e.pointerType === "mouse") { const [sx, sy] = spotOf(e), x = sx / Z + CAM.ox, y = sy / Z + CAM.oy; dash(atan2(y - P.y, x - P.x)); return; }
  touchUI = true; $("dash").hidden = false;
  if (!IN.joy) { const [x, y] = spotOf(e); IN.joy = { id: e.pointerId, x, y, dx: 0, dy: 0 }; try { cv.setPointerCapture(e.pointerId); } catch {} }
});
// tombol tusuk di layar sentuh
$("dash").addEventListener("pointerdown", (e) => { e.preventDefault(); if (G.mode !== "play") return; audio(); dash(); $("dash").classList.add("on"); });
for (const t of ["pointerup", "pointercancel", "pointerleave"]) $("dash").addEventListener(t, () => $("dash").classList.remove("on"));
$("dash").addEventListener("contextmenu", (e) => e.preventDefault());
cv.addEventListener("pointermove", (e) => {
  const j = IN.joy; if (!j || j.id !== e.pointerId) return;
  const [x, y] = spotOf(e); j.dx = x - j.x; j.dy = y - j.y; const l = hypot(j.dx, j.dy), R = 46;
  if (l > R) { j.x += j.dx * (1 - R / l); j.y += j.dy * (1 - R / l); j.dx *= R / l; j.dy *= R / l; }
});
for (const t of ["pointerup", "pointercancel"]) cv.addEventListener(t, (e) => { if (IN.joy?.id === e.pointerId) IN.joy = null; });
cv.addEventListener("contextmenu", (e) => e.preventDefault());
function readInput() {
  if (DEMO) { [IN.x, IN.y] = DEMO.go; return; }
  let x = (keys.r || 0) - (keys.l || 0), y = (keys.d || 0) - (keys.u || 0);
  if (IN.joy) { x = IN.joy.dx / 40; y = IN.joy.dy / 40; if (hypot(x, y) < 0.18) x = y = 0; }
  const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } IN.x = x; IN.y = y;
}

// ---------------------------------------------------------------- pemain
function dash(aim) {
  if (P.dead || P.dash > 0.05 || G.mode !== "play") return;
  if (G.tut && !DEMO && G.tut.s === 1 && (P.ch >= 1 || P.freeN > 0)) G.tut.n++;
  const free = P.freeT > 0 && P.freeN > 0;
  if (P.ch < 1 && !free) { tone(140, 110, 0.06, "square", 0.08); P.noCh = 0.3; return; }
  let a = aim ?? P.a, bd = aim === undefined ? 0 : 0.2, best = null;
  // spasi dan tombol melesat lurus ke arah hadap; bantuan bidik kecil hanya untuk klik mouse
  for (const f of G.foes) { const l = hypot(f.x - P.x, f.y - P.y), d = abs(angDiff(atan2(f.y - P.y, f.x - P.x), a)); if (l < 120 && d < bd && !armored(f)) { bd = d; best = f; } }
  if (best) a = atan2(best.y - P.y, best.x - P.x);
  if (free) P.freeN--; else { P.ch--; P.freeN = lvl("ganda") ? (lvl("ganda") > 2 ? 2 : 1) : 0; }
  if (G.wave > 12) for (const f of G.foes) if (f.k === "sungut" && f.st === "idle" && G.t > (f.dg || 0)) { const l = hypot(f.x - P.x, f.y - P.y); if (l > 58 && l < 125 && abs(angDiff(atan2(f.y - P.y, f.x - P.x), a)) < 0.28 && random() < 0.5) { const b = a + (random() < 0.5 ? 1.5 : -1.5); f.st = "dodge"; f.t = 0.26; f.dg = G.t + 5; f.vx = cos(b) * 250; f.vy = sin(b) * 250; burst(f.x, f.y, 5, 50); } }
  P.dash = dashLen(); P.freeT = P.dash + (lvl("ganda") > 1 ? 0.55 : 0.35); P.da = P.a = a; P.inv = max(P.inv, P.dash + (G.sucker ? 0.4 : 0.12)); P.hit.clear(); SFX.dash(); burst(P.x - cos(a) * 14, P.y - sin(a) * 14, 7, 60);
  if (G.ph === "diam") { P.flare = 1; G.heard = { x: P.x, y: P.y, t: G.t }; noise(42); }
}
const armored = (f) => f.k === "ubur" && f.st === "zap";
// force: listrik dan sengatan tetap kena walau sedang melesat
function hurt(x, y, force, n = 1) {
  if (P.grace > 0 || (P.inv > 0 && !force) || P.dead || G.mode !== "play" || G.clearT > 0) return false;
  const a = atan2(P.y - y, P.x - x); P.vx = cos(a) * 230; P.vy = sin(a) * 230; P.dash = 0; P.grace = P.inv = lvl("panas") ? 0.8 : 1.5; G.stop = 0.09;
  if (P.shield > 0) { P.shield--; SFX.shield(); shake(4); burst(P.x, P.y, 26, 130); G.fx.push({ ring: lvl("gelembung") > 1 ? 60 : 34, x: P.x, y: P.y, t: 0 }); if (lvl("gelembung") > 1) for (const f of [...G.foes]) if (!isBoss(f) && f.st !== "ball" && hypot(f.x - P.x, f.y - P.y) < 60) damage(f, 1, atan2(f.y - P.y, f.x - P.x), true); return false; }
  P.hp = max(0, P.hp - n); G.luka = true; G.combo = 0; shake(n > 1 ? 13 : 7); if (n > 1) pop("-" + n, P.x + 14, P.y - 14, "huruf_red", 2); G.flash = calm ? 0.12 : 0.25; SFX.hurt(); burst(P.x, P.y, 12, 90);
  if (P.hp <= 0) { P.dead = 1.3; SFX.over(); G.fx.push({ x: P.x, y: P.y, t: 0 }); }
  return true;
}
// tertelan belut: semua tusukan habis; digigit sungut: cahaya meredup
function swallow(f) { SFX.gulp(); if (hurt(f.x + cos(f.a) * 10, f.y + sin(f.a) * 10, true, isBoss(f) ? 2 : 1)) { P.ch = 0; P.re = 0; P.vx = cos(f.a) * 300; P.vy = sin(f.a) * 300; shake(10); G.stop = 0.16; pop("SWALLOWED!", P.x, P.y - 26, "huruf_red", 2); } if (f.k === "belut") { f.st = "full"; f.t = 1.6; } }
function bitten(f) { if (hurt(f.x, f.y)) { P.dimT = 5; shake(11); G.stop = 0.14; SFX.off(); pop("DARK!", P.x, P.y - 26, "huruf_red", 2); } }
// soft: dari talent, teman, atau bom; tidak mengembalikan tusukan dan tidak menghentikan waktu
function damage(f, n, a, soft) {
  if (!G.foes.includes(f) || f.hide || (f.k === "leviathan" && weakLeft(f).length)) return;
  f.hp -= n; f.fl = 0.1; if (!isBoss(f)) { f.vx += cos(a) * 90; f.vy += sin(a) * 90; } if (!soft) { G.stop = max(G.stop, 0.035); shake(2.5); }
  if (f.k === "kerangka" && f.hp <= 0 && f.st !== "pile" && !f.rev && n < 90) { f.rev = 1; f.st = "pile"; f.hp = 1; f.t = 3.8; f.para = 0; SFX.crash(); burst(f.x, f.y, 14, 100); pop("NOT DEAD YET!", f.x, f.y - 16, "huruf_red"); return; } // ambruk, bangkit lagi kalau tumpukannya tidak ditusuk
  if (f.hp > 0) { SFX.hit(); burst(f.x, f.y, soft ? 3 : 6, 80); if (f.k === "buntal" && f.st !== "ball" && !soft) { f.st = "big"; f.t = 2.6; SFX.puff(); } return; }
  G.foes.splice(G.foes.indexOf(f), 1); const d = FOE[f.k], bs = f === G.boss;
  const auto = n === AUTO; if (!auto) { G.combo++; G.comboT = 2.6; } tally(f); const pts = d.pts * (auto ? 1 : min(G.combo, 10)) * (mod() === "purba" ? 2 : 1); G.score += pts;
  pop("+" + pts, f.x, f.y - 12, G.combo > 2 ? "huruf_gold" : "huruf", bs ? 2 : 1); if (G.combo > 2 && !auto) pop("x" + G.combo, P.x, P.y - 24, "huruf_gold", 2);
  if (lvl("dahaga") && !auto && G.combo % (17 - 2 * lvl("dahaga")) === 0 && P.hp < P.maxHp) { P.hp++; SFX.heal(); pop("+1", P.x, P.y - 38, "huruf_red", 2); }
  SFX.kill(auto ? 0 : G.combo); G.fx.push({ x: f.x, y: f.y, t: 0 }); burst(f.x, f.y, bs ? 60 : 10, bs ? 190 : 100);
  for (let i = 0; i < d.gem * (mod() === "merah" ? 2 : 1); i++) { const b = random() * TAU, v = rnd(30, bs ? 150 : 80); G.gems.push({ x: f.x, y: f.y, vx: cos(b) * v, vy: sin(b) * v, t: random() }); }
  if (!soft) P.ch = lvl("lapar") ? maxCh() : min(maxCh(), P.ch + 1);
  if (lvl("petir") && !soft && !bs && G.t > (P.boltT || 0)) { const near = G.foes.filter((o) => !o.hide && hypot(o.x - f.x, o.y - f.y) < 80).sort((p, q) => hypot(p.x - f.x, p.y - f.y) - hypot(q.x - f.x, q.y - f.y)).slice(0, lvl("petir")); if (near.length) { SFX.bolt(); P.boltT = G.t + 1.2; } for (const o of near) { G.bolts.push({ x: f.x, y: f.y, X: o.x, Y: o.y, t: 0 }); if (!isBoss(o) && o.k !== "ubur") o.para = G.t + 1.4; damage(o, AUTO, atan2(o.y - f.y, o.x - f.x), true); } }
  if (bs) { G.boss = null; G.stop = 0.25; shake(12); SFX.crash(); SFX.menang(); G.tent = []; G.lures = []; G.shots = []; G.black = 0; for (let i = 0; i < 5; i++) G.fx.push({ x: f.x + rnd(-34, 34), y: f.y + rnd(-34, 34), t: -i * 0.09 }); G.queue = []; G.marks = []; for (const o of [...G.foes]) damage(o, 99, 0, true); }
}
// bagian tubuh untuk tabrakan: bos punya kepala, badan, ekor
const PARTS = { martil: [[25, 14], [6, 11], [-13, 7]], martil_merah: [[25, 14], [6, 11], [-13, 7]], raksasa: [[14, 13], [-10, 14], [-34, 11]], sungut_raksasa: [[22, 18], [0, 27], [-24, 13]], sungut: [[1, 10]], belut: [[13, 8], [-5, 4]], mutan: [[6, 12], [-9, 8]], kerangka: [[9, 8], [-7, 6]], viper: [[8, 8], [-6, 4]] };
const body = (f) => f.hide ? [] : PARTS[f.k] ? PARTS[f.k].map(([u, r]) => [f.x + cos(f.a) * u, f.y + sin(f.a) * u, r]) : [[f.x, f.y, f.k === "buntal" && (f.st === "big" || f.st === "ball") ? 15 : f.r]];
const segDist = (px, py, x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, t = clamp(((px - x0) * dx + (py - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hypot(px - x0 - dx * t, py - y0 - dy * t); };

function player(dt) {
  if (P.dead) { P.dead -= dt; if (P.dead <= 0) gameOver(false); return; }
  readInput(); P.inv = max(0, P.inv - dt); P.grace = max(0, P.grace - dt); P.freeT = max(0, P.freeT - dt); P.dimT = max(0, P.dimT - dt); P.lite += ((P.dimT > 0 ? 0.5 : 1) - P.lite) * (1 - Math.exp(-dt * (P.dimT > 0 ? 9 : 1.6))); P.noCh = max(0, (P.noCh || 0) - dt);
  if (P.ch < maxCh()) { P.re += dt * (1 + 0.12 * lvl("napas")) * (G.ph === "brutal" && !G.alarm ? 2 : 1); if (P.re > 0.95) { P.re = 0; P.ch++; } } else P.re = 0;
  const ox = P.x, oy = P.y;
  if (P.dash > 0) {
    P.dash -= dt; const v = 400; P.vx = cos(P.da) * v; P.vy = sin(P.da) * v; P.x += P.vx * dt; P.y += P.vy * dt; contain(P, 12);
    G.fx.push({ ghost: 1, x: ox, y: oy, a: P.da, t: 0 }); bubble(P.x - cos(P.da) * 16 + rnd(-4, 4), P.y - sin(P.da) * 16 + rnd(-4, 4), rnd(-15, 15), rnd(-15, 15));
    if (lvl("racun") && !G.clouds.some((c) => c.t < 0.4 && hypot(c.x - P.x, c.y - P.y) < 14)) G.clouds.push({ x: P.x, y: P.y, t: 0, r: lvl("racun") > 2 ? 20 : 15, l: lvl("racun") > 1 ? 2.2 : 1.3 });
    const tx = P.x + cos(P.da) * (20 + 3 * lvl("paruh")), ty = P.y + sin(P.da) * (20 + 3 * lvl("paruh")), wide = 8 + 1.5 * lvl("paruh");
    for (const f of [...G.foes]) {
      if (P.hit.has(f) || f.st === "ball" || !G.foes.includes(f)) continue;
      if (!body(f).some(([x, y, r]) => segDist(x, y, ox, oy, tx, ty) < r + wide)) continue;
      if (f.k === "leviathan") continue;
      P.hit.add(f);
      if (crabFront(f)) { SFX.clank(); shake(3); pop("ARMORED FRONT!", f.x, f.y - 24, "huruf_red"); burst((P.x + f.x) / 2, (P.y + f.y) / 2, 6, 80); P.dash = 0; P.vx = -cos(P.da) * 190; P.vy = -sin(P.da) * 190; P.inv = max(P.inv, 0.4); return; }
      if (f.st === "tidur" || f.st === "ronda") { damage(f, 4 * (lvl("taring") ? 2 : 1), P.da); noise(25); continue; }
      if (armored(f)) { SFX.clank(); hurt(f.x, f.y, true); return; }
      if (f.k === "buntal" && f.st === "big") { // jadi bola bom
        Object.assign(f, { st: "ball", t: 1.8, vx: cos(P.da) * 340, vy: sin(P.da) * 340, hits: new Set(), bump: 0 }); f.x += cos(P.da) * 8; f.y += sin(P.da) * 8;
        SFX.boing(); shake(4); G.stop = 0.05; P.dash = 0; P.vx = -cos(P.da) * 130; P.vy = -sin(P.da) * 130; P.inv = max(P.inv, 0.45); P.ch = min(maxCh(), P.ch + 1); return;
      }
      if (f.st === "suck" && abs(angDiff(atan2(P.y - f.y, P.x - f.x), f.a)) < 0.75) { swallow(f); return; } // masuk mulut
      damage(f, (f.st === "stun" || f.st === "stuck" ? 2 : 1) * (lvl("taring") ? 2 : 1), P.da);
    }
    if (G.boss?.k === "leviathan") leviHit(G.boss, ox, oy, tx, ty, wide);
    for (const h of [...G.hearts]) if (segDist(h.x, h.y, ox, oy, tx, ty) < 13 + wide) popHeart(h);
    for (const t of G.tent) if (t.hp > 0 && t.ext > 0 && !P.hit.has(t) && tentPts(t).some(([x, y]) => segDist(x, y, ox, oy, tx, ty) < 7 + wide)) { P.hit.add(t); cutTent(t, lvl("taring") ? 2 : 1); }
    for (const u of G.lures) if (u.t > 0 && !u.dead && segDist(u.x, u.y, ox, oy, tx, ty) < 9 + wide) popLure(u);
    for (const s of G.shots) if (segDist(s.x, s.y, ox, oy, tx, ty) < 10) { s.dead = 1; burst(s.x, s.y, 4, 60); }
    if (P.dash <= 0) {
      P.vx *= 0.3; P.vy *= 0.3; const L = lvl("pusaran");
      if (L) { const R = 24 + 11 * L; G.fx.push({ ring: R, x: P.x, y: P.y, t: 0 }); for (const f of [...G.foes]) if (!P.hit.has(f) && !armored(f) && !isBoss(f) && f.st !== "ball" && hypot(f.x - P.x, f.y - P.y) < R + f.r) damage(f, 1, atan2(f.y - P.y, f.x - P.x), true); }
    }
  } else {
    const k = 1 - Math.exp(-dt * 7), sp = speed(); P.vx += (IN.x * sp - P.vx) * k; P.vy += (IN.y * sp - P.vy) * k; P.x += P.vx * dt; P.y += P.vy * dt; contain(P, 12);
    if (IN.x || IN.y) P.a += angDiff(atan2(IN.y, IN.x), P.a) * (1 - Math.exp(-dt * 14));
    if (random() < dt * 3) bubble(P.x + cos(P.a) * 10, P.y + sin(P.a) * 10, 0, -6);
  }
  P.swim += dt * (4 + hypot(P.vx, P.vy) * 0.075);
  if (G.jt >= 3) for (const [a, b] of links()) if (segDist(P.x, P.y, a.x, a.y, b.x, b.y) < 9) { hurt((a.x + b.x) / 2, (a.y + b.y) / 2, true); break; }
  for (const f of G.foes) for (const [i, [x, y, r]] of body(f).entries()) {
    if (f.st === "ball" || G.ph === "diam" || f.k === "leviathan" || f.k === "kepiting" || f.st === "pile" || f.st === "tired" || G.t < (f.para || 0) || (isBoss(f) && (f.st === "stun" || (f.st !== "charge" && f.st !== "suck" && i > 0)))) continue;
    if (hypot(x - P.x, y - P.y) < r + 5) { if (f.k === "sungut" && f.st === "lunge") bitten(f); else if (f.st === "suck" && i === 0 && P.dash <= 0) swallow(f); else hurt(x, y, false, isBoss(f) && f.st === "charge" && !f.ringan ? 2 : 1); break; } // serudukan bos: dua hati
  }
}
// racun, remora, anak ubur-ubur
function helpers(dt) {
  const hush = G.ph === "diam"; // teman ikut diam supaya tidak membangunkan siapa pun
  for (const c of G.clouds) { c.t += dt; if (!hush) for (const f of [...G.foes]) if (f.st !== "ball" && body(f).some(([x, y, r]) => hypot(x - c.x, y - c.y) < c.r + r * 0.5) && G.t > (f.pz || 0)) { f.pz = G.t + (isBoss(f) ? 1.1 : 0.7); damage(f, AUTO, 0, true); } }
  G.clouds = G.clouds.filter((c) => c.t < c.l);
  P.pals.forEach((p, i) => {
    p.t -= dt; p.swim += dt * 12;
    if (p.st === "gigit") {
      const f = p.f; if (!G.foes.includes(f) || f.st === "ball") { p.st = "ikut"; p.t = 0.6; return; }
      const a = atan2(f.y - p.y, f.x - p.x); p.a = a; p.x += cos(a) * 270 * dt; p.y += sin(a) * 270 * dt;
      if (body(f).some(([x, y, r]) => hypot(x - p.x, y - p.y) < r + 5)) { damage(f, AUTO, a, true); p.st = "ikut"; p.t = 3.4; } else if (p.t < -1.2) { p.st = "ikut"; p.t = 1; }
    } else {
      const b = G.t * 1.9 + i / P.pals.length * TAU, tx = P.x + cos(b) * 27, ty = P.y + sin(b) * 27, dx = tx - p.x, dy = ty - p.y, k = 1 - Math.exp(-dt * 7); p.x += dx * k; p.y += dy * k; p.a += angDiff(hypot(dx, dy) > 14 ? atan2(dy, dx) : b + PI / 2, p.a) * (1 - Math.exp(-dt * 10));
      if (p.t <= 0 && !hush) { let best = null, bd = 115; for (const f of G.foes) { const l = hypot(f.x - P.x, f.y - P.y); if (l < bd && f.st !== "ball" && !f.hide && f.k !== "leviathan" && !P.pals.some((q) => q.st === "gigit" && q.f === f)) { bd = l; best = f; } } if (best) { p.st = "gigit"; p.f = best; p.t = 0; } else p.t = 0.2; }
    }
  });
  const L = lvl("penjaga"); if (L && !hush) {
    P.guardT -= dt; const R = L > 2 ? 66 : 48;
    if (P.guardT <= 0) {
      const T = G.foes.filter((f) => !armored(f) && f.st !== "ball" && !f.hide && hypot(f.x - P.x, f.y - P.y) < R + f.r).slice(0, 2 + L), S = G.shots.filter((s) => hypot(s.x - P.x, s.y - P.y) < R);
      if (T.length || S.length) { P.guardT = L > 1 ? 1.9 : 2.8; const [gx, gy] = guard(); SFX.bolt(); G.fx.push({ ring: R, x: P.x, y: P.y, t: 0, c: "#5ff2e0" }); for (const s of S) { s.dead = 1; burst(s.x, s.y, 3, 40); } for (const f of T) { G.bolts.push({ x: gx, y: gy, X: f.x, Y: f.y, t: 0 }); damage(f, AUTO, atan2(f.y - P.y, f.x - P.x), true); } }
    }
  }
}
const guard = () => [P.x + cos(-G.t * 1.3) * 24, P.y + sin(-G.t * 1.3) * 24];

// ---------------------------------------------------------------- musuh
function steer(f, a, v, dt, turn = 5, grip = 4) { f.a += angDiff(a, f.a) * (1 - Math.exp(-dt * turn)); const k = 1 - Math.exp(-dt * grip); f.vx += (cos(f.a) * v - f.vx) * k; f.vy += (sin(f.a) * v - f.vy) * k; }
// halaman awal versi portal: semua berenang lurus santai, berbalik hanya di tepi laut
function santai(f, dt) {
  const ke = f.side > 0 ? 1 : -1; if (rim(f.x + ke * 50, f.y) < 16 && ke * (f.x - AW / 2) > 0) f.side = -ke;
  steer(f, (f.side > 0 ? 0 : PI) + 0.25 * sin(G.t * 0.7 + f.seed), f.k === "piranha" ? 36 : 26, dt, 2.2); f.swim += dt * 7; f.x += f.vx * dt; f.y += f.vy * dt; contain(f, 16);
}
function menuTodak(dt) {
  const R = (G.renang ||= { x: AW / 2 - VW * 0.3, y: AH / 2, d: 1 }), v = 62, b = G.t * 1.1; R.x += R.d * v * dt;
  if (R.d * (R.x - AW / 2) > VW / 2 + 60) { R.d = -R.d; R.y = AH / 2 + rnd(-0.2, 0.2) * VH; } // keluar layar, lalu muncul lagi dari sisi yang sama
  P.x = R.x; P.y = R.y + sin(b) * 9; P.a = atan2(cos(b) * 9.9, R.d * v); P.swim += dt * 9;
}
function foe(f, dt) {
  if (PORTAL && !DEMO && G.mode === "menu" && f.k !== "ubur") return santai(f, dt);
  if (f.hold) { f.swim += dt * 6; f.fl = max(0, f.fl - dt); f.vx = f.vy = 0; return; } // dipakai klip buku
  const dx = P.x - f.x, dy = P.y - f.y, l = hypot(dx, dy) || 1, to = atan2(dy, dx), hot = G.mode === "play" && !P.dead, quick = (1 + 0.06 * G.arus) * (1 + min(0.55, G.wave * 0.03)) * (lvl("mata") ? 1.08 : 1) * (mod() === "merah" ? 1.18 : 1);
  f.t -= dt; f.fl = max(0, f.fl - dt);
  if (G.t < (f.para || 0) && !isBoss(f)) { f.t += dt; f.vx *= 0.85; f.vy *= 0.85; f.x += f.vx * dt; f.y += f.vy * dt; contain(f, 14); return; }
  if (G.scare > 0 && f !== G.sucker && !isBoss(f) && f.k !== "ubur" && f.st !== "lunge" && f.st !== "ball" && f.st !== "big" && l < 150) {
    if (f.st !== "show" && f.st !== "full") f.st = "idle"; f.t = max(f.t, 0.5); steer(f, to + PI + 0.5 * f.side, 105, dt, 7, 6); f.swim += dt * 12; f.x += f.vx * dt; f.y += f.vy * dt; contain(f, 14); return;
  }
  switch (f.k) {
    case "piranha":
      if (f.st === "wind") { steer(f, to, -18, dt, 9); if (f.t <= 0) { f.st = "lunge"; f.t = 0.36; f.la = f.a; } }
      else if (f.st === "lunge") { f.vx = cos(f.la) * 205; f.vy = sin(f.la) * 205; if (f.t <= 0) { f.st = "idle"; f.t = rnd(0.9, 1.7); } }
      else { const orbit = l < 90 ? f.side * 0.75 : f.side * 0.25; steer(f, hot ? to + orbit * sin(G.t * 0.8 + f.seed) : f.seed + G.t * 0.5 * f.side, (hot ? 62 : 34) * quick, dt, 4.5); if (hot && l < 62 && f.t <= 0) { f.st = "wind"; f.t = max(0.3, 0.5 - G.wave * 0.02); } }
      f.swim += dt * (f.st === "wind" ? 18 : 8); break;
    case "ubur": {
      // semua ubur-ubur menyala serempak; yang berdekatan tersambung jadi pagar listrik
      const p = sin(G.t * 3.4 + f.seed), v = max(0, p) * (f.st === "zap" ? 16 : 46); f.a = to + 0.7 * sin(G.t * 0.5 + f.seed); f.vx += (cos(f.a) * v - f.vx) * dt * 3; f.vy += (sin(f.a) * v - f.vy) * dt * 3;
      f.st = G.jt < 2.3 ? "idle" : G.jt < 3 ? "warn" : "zap"; break; }
    case "cumi":
      if (f.st === "aim") { steer(f, to, 0, dt, 9); if (f.t <= 0) { f.st = "spit"; f.t = 0.3; const n = G.wave > 7 ? 3 : 1; for (let i = 0; i < n; i++) { const b = f.a + (i - (n - 1) / 2) * 0.32; G.shots.push({ x: f.x + cos(b) * 17, y: f.y + sin(b) * 17, vx: cos(b) * 96, vy: sin(b) * 96, t: 0 }); } SFX.ink(); f.vx -= cos(f.a) * 90; f.vy -= sin(f.a) * 90; } }
      else if (f.st === "spit") { f.vx *= 0.94; f.vy *= 0.94; if (f.t <= 0) { f.st = "idle"; f.t = rnd(1.6, 2.6); } }
      else { const far = l > 125 ? 1 : l < 85 ? -1 : 0; steer(f, to + f.side * 1.2 * (1 - abs(far) * 0.6), far < 0 ? -50 : 46, dt, 5); if (hot && f.t <= 0 && l < 190) { f.st = "aim"; f.t = 0.5; } }
      f.swim += dt * 6; break;
    case "viper":
      // mengintai di tepi cahaya, mata berkedip merah, lalu menerkam lurus
      if (f.st === "wind") { f.a += angDiff(to, f.a) * (1 - Math.exp(-dt * (f.t > 0.18 ? 10 : 0))); f.vx *= 0.9; f.vy *= 0.9; if (f.t <= 0) { f.st = "lunge"; f.t = 0.5; f.la = f.a; hiss(0.25, 300, 1500, 0.35); } }
      else if (f.st === "lunge") { f.vx = cos(f.la) * 300; f.vy = sin(f.la) * 300; if (f.t <= 0) { f.st = "idle"; f.t = rnd(1.6, 2.6); f.side = -f.side; } }
      else { const R = 118, off = clamp((l - R) / 40, -1, 1); steer(f, hot ? to + f.side * (PI / 2 - off * 1.3) : f.seed + G.t * 0.4, 74 * quick, dt, 4); if (hot && f.t <= 0 && l < 145) { f.st = "wind"; f.t = 0.52; } }
      f.swim += dt * (f.st === "lunge" ? 14 : 7); break;
    case "buntal":
      if (f.st === "ball") { ball(f, dt); return; }
      if (f.st === "idle") { steer(f, hot ? to : f.seed + G.t * 0.4, 36 * quick, dt, 3); if (hot && l < 58 && f.t <= 0) { f.st = "warn"; f.t = 0.42; } }
      else if (f.st === "warn") { f.vx *= 0.9; f.vy *= 0.9; if (f.t <= 0) { f.st = "big"; f.t = 2.6; SFX.puff(); } }
      else { steer(f, to, 14, dt, 2); if (f.t <= 0) { f.st = "idle"; f.t = 1.5; burst(f.x, f.y, 8, 50); } }
      f.swim += dt * 6; break;
    case "sungut": sungutAI(f, dt, l, to, hot, quick); break;
    case "belut":
      if (f.st === "wind") { steer(f, to, -14, dt, 8); if (f.t <= 0) { f.st = "suck"; f.t = 2.1; hiss(2, 260, 520, 0.35); } }
      else if (f.st === "suck") { f.a += angDiff(to, f.a) * dt * 1.7; f.vx *= 0.9; f.vy *= 0.9; suck(f, dt, 165, 138, 16); if (f.t <= 0) { f.st = "full"; f.t = 1.5; } }
      else if (f.st === "full") { steer(f, to + PI, 26, dt, 1.5); if (f.t <= 0) { f.st = "idle"; f.t = 1.2; } }
      else { steer(f, hot ? to + 0.5 * f.side * sin(G.t + f.seed) : f.seed, l > 90 ? 58 * quick : 10, dt, 3); if (hot && l < 135 && f.t <= 0 && !G.sucker) { f.st = "wind"; f.t = 0.5; G.sucker = f; G.scare = 0.8; } }
      f.swim += dt * (f.st === "suck" ? 9 : 7); break;
    case "mutan": case "kerangka": case "kepiting": deepAI(f, dt, l, to, hot, quick); break;
    case "leviathan": leviAI(f, dt, l, to); return;
    default: bossAI(f, dt, l, to);
  }
  f.x += f.vx * dt; f.y += f.vy * dt;
  if (f !== G.boss) {
    for (const o of G.foes) if (o !== f && o !== G.boss) { const ex = f.x - o.x, ey = f.y - o.y, m = hypot(ex, ey) || 1, R = f.r + o.r + 4; if (m < R) { f.x += ex / m * (R - m) * 0.25; f.y += ey / m * (R - m) * 0.25; } }
    contain(f, 14);
  }
}
// buntal kembung yang ditusuk: memantul dan melukai ikan lain, lalu meledak
function ball(f, dt) {
  f.x += f.vx * dt; f.y += f.vy * dt; const x = f.x, y = f.y; contain(f, 18);
  const nx = f.x - x, ny = f.y - y, nl = hypot(nx, ny);
  if (nl > 0.01) { const d = (f.vx * nx + f.vy * ny) / nl; if (d < 0) { f.vx -= 2 * d * nx / nl; f.vy -= 2 * d * ny / nl; f.bump++; SFX.boing(); burst(f.x, f.y, 5, 70); } }
  bubble(f.x, f.y, rnd(-20, 20), rnd(-20, 20));
  for (const o of [...G.foes]) if (o !== f && !f.hits.has(o) && body(o).some(([a, b, r]) => hypot(a - f.x, b - f.y) < r + 15)) { f.hits.add(o); damage(o, isBoss(o) ? 4 : 2, atan2(f.vy, f.vx), true); struck(f, o); }
  for (const t of G.tent) if (t.hp > 0 && tentPts(t).some(([a, b]) => hypot(a - f.x, b - f.y) < 20) && !f.hits.has(t)) { f.hits.add(t); cutTent(t, 2); }
  if (f.t <= 0 || f.bump > 3) {
    G.fx.push({ ring: 52, x: f.x, y: f.y, t: 0, c: "#ffd23f" }); SFX.crash(); shake(5); f.hits.add(f);
    for (const o of [...G.foes]) if (!f.hits.has(o) && hypot(o.x - f.x, o.y - f.y) < 52 + o.r) { damage(o, 2, atan2(o.y - f.y, o.x - f.x), true); struck(f, o); }
    if (G.foes.includes(f)) damage(f, 99, 0, true);
  }
}
// pasangan ubur-ubur yang tersambung
function links() { const J = G.foes.filter((f) => f.k === "ubur"), L = []; for (let i = 0; i < J.length; i++) for (let j = i + 1; j < J.length; j++) if (hypot(J[i].x - J[j].x, J[i].y - J[j].y) < 135) L.push([J[i], J[j]]); return L.slice(0, 7); }
// jarak cahaya pemain saat ini; di luar ini sungut bebas bergerak
const murky = () => mod() === "keruh";
const lightR = () => (murky() ? 0.78 : 1) * ((ZONES[G.stage].light || 130) * (1 + 0.8 * (P.flare || 0)) * (1 - G.red) + 122 * G.red) * (lvl("mata") ? 1.2 : 1) * P.lite;
// Ikan sungut: menyelinap di gelap dengan umpan padam, membeku begitu kena cahaya.
// Dia memasang diri di depan arah renang, temannya di belakang, atau memakan mutiara asli lalu menempati tempatnya.
function sungutAI(f, dt, l, to, hot, quick) {
  const ux = f.x + cos(f.a) * 21, uy = f.y + sin(f.a) * 21, near = hypot(P.x - ux, P.y - uy), LR = lightR();
  if (f.st === "wind") { steer(f, to, -10, dt, 12); if (f.t <= 0) { f.st = "lunge"; f.t = 0.42; const k = min(0.38, l / 290); f.la = f.a = atan2(P.y + P.vy * k - f.y, P.x + P.vx * k - f.x); SFX.snap(); } /* membidik ke arah renang pemain */ }
  else if (f.st === "lunge") { f.vx = cos(f.la) * 290; f.vy = sin(f.la) * 290; if (f.t <= 0) { f.st = "show"; f.t = 1.6; } }
  else if (f.st === "show") { steer(f, to, 8, dt, 2); if (f.t <= 0) { f.st = "idle"; f.t = 0.6; f.goal = null; } }
  else if (f.st === "dodge") { if (f.t <= 0) { f.st = "idle"; f.t = 0.35; f.goal = null; } }
  else {
    const lit = min(l, near) < LR * 0.92;
    if (lit) { f.vx *= 0.7; f.vy *= 0.7; f.lamp = true; }
    else {
      const pack = G.foes.filter((o) => o.k === "sungut"), n = pack.indexOf(f), pv = hypot(P.vx, P.vy), base = pv > 35 ? atan2(P.vy, P.vx) : P.a;
      // mutiara asli di tempat gelap: dimakan, lalu dia duduk di situ
      const gem = G.gems.find((p) => p.t > 0.8 && hypot(p.x - f.x, p.y - f.y) < 150 && hypot(p.x - P.x, p.y - P.y) > LR + 6 && !pack.some((o) => o !== f && o.gem === p)); f.gem = gem;
      if (!f.goal) f.sit = 0;
      if (f.sit > 0) f.sit -= dt;
      else if (gem) { f.goal = [gem.x, gem.y]; if (hypot(gem.x - ux, gem.y - uy) < 9) { gem.dead = 1; f.sit = 5; f.goal = [gem.x, gem.y]; } }
      else { const a = base + [0, 2.5, -2.5, 1.2, -1.2][n % 5], d = LR + 24, gx = P.x + cos(a) * d + P.vx * 0.5, gy = P.y + sin(a) * d + P.vy * 0.5; if (!f.goal || hypot(f.goal[0] - gx, f.goal[1] - gy) > 60) { const q = { x: gx, y: gy, r: 10 }; contain(q, 30); f.goal = [q.x, q.y]; } }
      const dx = f.goal[0] - ux, dy = f.goal[1] - uy, dl = hypot(dx, dy);
      if (dl > 7 && !(f.sit > 0)) { const v = min(74 * quick, dl * 5), k = 1 - Math.exp(-dt * 6); f.vx += (dx / dl * v - f.vx) * k; f.vy += (dy / dl * v - f.vy) * k; f.lamp = false; } else { f.vx *= 0.8; f.vy *= 0.8; f.lamp = true; }
      f.a += angDiff(to, f.a) * (1 - Math.exp(-dt * 3)); // umpan selalu menghadap pemain
    }
    // menggigit kalau umpan didekati, atau dari belakang saat pemain membelakanginya
    const back = abs(angDiff(atan2(f.y - P.y, f.x - P.x), P.a)) > 2.1;
    if (hot && f.t <= 0 && (near < 42 || (back && l < 74))) { f.st = "wind"; f.t = back ? 0.42 : 0.3; f.lamp = true; SFX.clank(); }
  }
  f.swim += dt * (f.st === "idle" ? (f.lamp ? 2 : 9) : 10);
}
// isapan: semua yang ada di depan mulut tertarik masuk
function suck(f, dt, R, pow, mouth) {
  const mx = f.x + cos(f.a) * mouth, my = f.y + sin(f.a) * mouth;
  const inCone = (x, y, w = 0.8) => { const l = hypot(x - mx, y - my); return l < R && (l < 14 || abs(angDiff(atan2(y - my, x - mx), f.a)) < w) ? l : 0; };
  const pull = (o, k) => { const l = inCone(o.x, o.y); if (!l) return; const v = pow * k * (1.25 - 0.55 * l / R) * dt; o.x -= (o.x - mx) / l * v; o.y -= (o.y - my) / l * v; };
  if (P.dash <= 0 && !P.dead) { pull(P, 1); contain(P, 12); }
  for (const p of G.gems) pull(p, 1.3);
  if (random() < dt * 45) { const b = f.a + rnd(-0.75, 0.75), d = rnd(0.4, 1) * R; bubble(mx + cos(b) * d, my + sin(b) * d, -cos(b) * d * 2.6, -sin(b) * d * 2.6); }
}
// lampu padam: satu umpan asli (berkedip ganda), sisanya palsu
function addLures(n) {
  G.tipu = 0;
  const a0 = random() * TAU; for (let i = 0; i < n; i++) { let x, y, d = rnd(78, 118), a = a0 + i / n * TAU, k = 0; do { x = P.x + cos(a) * d; y = P.y + sin(a) * d; d -= 5; a += 0.21; } while ((rim(x, y) < 26 || ROCKS.some(([p, q, r]) => hypot(p - x, q - y) < r + 14)) && k++ < 60); G.lures.push({ x, y, t: -0.5 - i * 0.12, real: false, s: random() * TAU }); }
  pick(G.lures).real = true;
}
function popLure(u) {
  const B = G.boss; u.dead = 1; burst(u.x, u.y, 14, 110); shake(4); P.ch = min(maxCh(), P.ch + 1);
  if (u.real && B) { if (!G.tipu) award("umpan"); B.hide = false; B.x = u.x; B.y = u.y; B.a = atan2(P.y - B.y, P.x - B.x); contain(B, 40, false); B.st = "stun"; B.t = 3.2; G.lures = []; G.black = 0; P.inv = max(P.inv, 0.7); damage(B, 5, 0, true); SFX.crash(); shake(9); G.banner = { s: "HIT!", t: 1 }; }
  else { G.tipu = 1; SFX.clank(); for (let i = 0; i < 6; i++) { const b = i / 6 * TAU + u.s; G.shots.push({ x: u.x + cos(b) * 8, y: u.y + sin(b) * 8, vx: cos(b) * 78, vy: sin(b) * 78, t: 0 }); } }
}
// tentakel cumi raksasa: masuk dari tepi menuju titik incaran
function addTent(delay) {
  const a = random() * TAU, tx = P.x + P.vx * 0.3, ty = P.y + P.vy * 0.3; let x = tx, y = ty, n = 0; while (rim(x, y) > -14 && n++ < 140) { x += cos(a) * 5; y += sin(a) * 5; }
  G.tent.push({ x, y, a: a + PI, len: min(hypot(tx - x, ty - y) + 70, 330), t: -delay - 0.9, hp: 2, fl: 0, ext: 0, seed: random() * 9 });
}
function tentPts(t) { const L = t.len * t.ext, o = []; for (let u = 0; u <= L; u += 9) { const w = sin(u * 0.045 - G.t * 5 + t.seed) * 7 * min(1, u / 60); o.push([t.x + cos(t.a) * u - sin(t.a) * w, t.y + sin(t.a) * u + cos(t.a) * w, u / t.len]); } return o; }
function cutTent(t, n) {
  if (t.hp <= 0) return; t.hp -= n; t.fl = 0.1; SFX.hit(); G.stop = max(G.stop, 0.035); shake(3); const p = tentPts(t); const q = p[floor(p.length / 2)] || [t.x, t.y]; burst(q[0], q[1], 8, 90);
  if (t.hp <= 0) { t.t = 9; for (const [x, y] of p) burst(x, y, 2, 50); SFX.crash(); P.ch = min(maxCh(), P.ch + 1); G.score += 50; pop("+50", q[0], q[1], "huruf_gold"); if (G.boss) damage(G.boss, 4, 0, true); }
}
function tents(dt) {
  for (const t of G.tent) {
    const was = t.t; t.t += dt; t.fl = max(0, t.fl - dt); if (was < 0 && t.t >= 0) { SFX.slam(); shake(5); }
    t.ext = t.t < 0 ? 0 : t.t < 0.2 ? t.t / 0.2 : t.t < 1.7 ? 1 : max(0, 1 - (t.t - 1.7) / 0.4);
    if (t.t > 0.05 && t.hp > 0 && t.t < 1.8 && tentPts(t).some(([x, y]) => hypot(x - P.x, y - P.y) < 12)) hurt(t.x + cos(t.a) * 30, t.y + sin(t.a) * 30);
  }
  G.tent = G.tent.filter((t) => t.t < 2.1);
}
function bossAI(f, dt, l, to) {
  const sq = f.k === "raksasa", mad = f.hp < f.max / 2 || f.k === "martil_merah";
  f.swim += dt * (f.st === "charge" ? 16 : f.st === "stun" ? 2 : 6.5);
  if (f.k === "sungut_raksasa") {
    if (f.st === "prowl") {
      steer(f, l > 120 ? to : to + f.side * 1.4, 50, dt, 2, 3); contain(f, 42, false);
      if (f.t <= 0) { const m = f.seq++ % 3; if (m === 0) { f.st = "aim"; f.t = 1; f.left = mad ? 3 : 2; SFX.roar(); } else if (m === 1) { f.st = "padam"; f.t = 7.2; f.hide = true; G.black = 7.2; addLures(mad ? 6 : 4); SFX.off(); burst(f.x, f.y, 30, 140); G.banner = { s: "THE REAL ONE BLINKS", t: 2.2 }; } else { f.st = "wind"; f.t = 0.8; SFX.roar(); } }
      return;
    }
    if (f.st === "padam") { if (f.t <= 0) { const u = G.lures.find((q) => q.real) || { x: AW / 2, y: AH / 2 }; f.hide = false; f.x = u.x; f.y = u.y; f.vx = f.vy = 0; contain(f, 40, false); f.a = atan2(P.y - f.y, P.x - f.x); G.lures = []; f.st = "aim"; f.t = 0.75; f.left = 1; SFX.roar(); shake(6); } return; }
    if (f.st === "wind") { f.a += angDiff(to, f.a) * dt * 5; f.vx *= 0.9; f.vy *= 0.9; if (f.t <= 0) { f.st = "suck"; f.t = mad ? 3.4 : 2.6; hiss(2.6, 180, 420, 0.5); } return; }
    if (f.st === "suck") { f.a += angDiff(to, f.a) * dt * 1.3; f.vx *= 0.9; f.vy *= 0.9; suck(f, dt, 230, mad ? 122 : 108, 30); if (f.t <= 0) { f.st = "aim"; f.t = 0.7; f.left = 1; } return; }
  }
  if (sq && f.st === "prowl") {
    steer(f, l > 170 ? to : l < 95 ? to + PI : to + f.side * 1.5, 58, dt, 2.2, 3); if (l < 95) f.a += angDiff(to, f.a) * dt * 2; contain(f, 40, false);
    if (f.t <= 0) { const m = f.seq++ % 3; if (m === 0) { f.st = "call"; f.t = 3.2; for (let i = 0; i < (mad ? 5 : 3); i++) addTent(i * 0.42); SFX.roar(); } else if (m === 1) { f.st = "swell"; f.t = 0.7; SFX.puff(); } else { f.st = "aim"; f.t = 0.95; f.left = mad ? 2 : 1; SFX.roar(); } }
    return;
  }
  if (f.st === "call") { f.a += angDiff(to, f.a) * dt * 3; f.vx *= 0.93; f.vy *= 0.93; contain(f, 40, false); if (f.t <= 0) { f.st = "prowl"; f.t = 0.7; } return; }
  if (f.st === "swell") { f.a += angDiff(to, f.a) * dt * 6; f.vx *= 0.9; f.vy *= 0.9; if (f.t <= 0) { const n = mad ? 14 : 10; for (let i = 0; i < n; i++) { const b = f.a + i / n * TAU; G.shots.push({ x: f.x + cos(b) * 20, y: f.y + sin(b) * 20, vx: cos(b) * 88, vy: sin(b) * 88, t: 0 }); } G.black = mad ? 5 : 3.8; SFX.ink(); SFX.crash(); burst(f.x, f.y, 24, 150); f.st = "jet"; f.t = 0.7; } return; }
  if (f.st === "jet") { f.vx = -cos(f.a) * 210; f.vy = -sin(f.a) * 210; contain(f, 40, false); if (f.t <= 0) { f.st = "prowl"; f.t = 1.6; f.side = -f.side; } return; }
  if (f.st === "prowl") {
    steer(f, l > 130 ? to : to + f.side * 1.3, 66, dt, 2.6, 3); contain(f, 34, false);
    if (f.t <= 0) { f.st = "aim"; f.t = 0.85; f.left = mad ? 3 : 1; SFX.roar(); }
  } else if (f.st === "aim") {
    f.a += angDiff(to, f.a) * (1 - Math.exp(-dt * (f.t > 0.25 ? 7 : 0))); f.vx *= 0.88; f.vy *= 0.88;
    if (f.t <= 0) { f.st = "charge"; f.t = 1.6; hiss(0.5, 200, 900, 0.6); }
  } else if (f.st === "charge") {
    const v = 285; f.vx = cos(f.a) * v; f.vy = sin(f.a) * v; bubble(f.x - cos(f.a) * 34 + rnd(-8, 8), f.y - sin(f.a) * 34 + rnd(-8, 8), rnd(-20, 20), rnd(-20, 20), random() < 0.2);
    if (rim(f.x + cos(f.a) * (f.k === "sungut_raksasa" ? 34 : 26), f.y + sin(f.a) * (f.k === "sungut_raksasa" ? 34 : 26)) < 10 || f.t <= 0) {
      f.vx = f.vy = 0; SFX.crash(); shake(9); burst(f.x + cos(f.a) * 34, f.y + sin(f.a) * 34, 22, 130);
      if (--f.left > 0) { f.st = "aim"; f.t = 0.62; } else { f.st = "stun"; f.t = mad ? 2.1 : 2.4; }
    }
  } else if (f.st === "stun") {
    f.vx *= 0.9; f.vy *= 0.9;
    if (f.t <= 0) { f.st = "prowl"; f.t = rnd(1.2, 2); f.side = -f.side; if (G.foes.length < 4) for (let i = 0; i < (mad ? 3 : 2); i++) G.queue.push(i === 0 && f.k !== "martil" ? (sq ? "viper" : f.k === "sungut_raksasa" ? "belut" : "cumi") : i === 1 && random() < 0.5 ? "buntal" : "piranha"); }
  }
}

// ---------------------------------------------------------------- palung: diam-diam, lalu brutal
const PALUNG = (m) => stageOf(m) === 3;
const DEEPK = ["mutan", "kerangka", "kepiting"];
function startPalung(m) {
  const n = eff(m);
  G.queue = []; G.ph = "diam"; G.noise = 0; G.phT = 0; G.heard = null; G.sneak = false; G.alarm = false; G.got = 0; G.hearts = []; P.flare = 0; P.slow = 0;
  if (n === 20) { spawnLevi(); return; }
  // beberapa jantung tersebar; tiap jantung yang dipecahkan diam-diam membuat monster pusing lebih lama
  const want = n < 18 ? 2 : 3; for (let i = 0; i < want; i++) { let best = null, bd = -1; for (let t = 0; t < 50; t++) { const [x, y] = spot(130), d = min(hypot(x - P.x, y - P.y), ...G.hearts.map((h) => hypot(h.x - x, h.y - y) * 0.9)); if (d > bd && rim(x, y) > 40) { bd = d; best = [x, y]; } } G.hearts.push({ x: best[0], y: best[1] }); }
  const k = min(3, n - 16), extra = m > 20 ? 1 : 0, L = [["mutan", "mutan", "kerangka", "kepiting"], ["mutan", "mutan", "kerangka", "kerangka", "kepiting"], ["mutan", "mutan", "kerangka", "kepiting", "kepiting"], ["mutan", "mutan", "kerangka", "kerangka", "kepiting", "kepiting"]][k];
  const all = [...L, ...Array(min(2, extra)).fill("mutan")], patrol = n > 17 ? 2 : 1, used = [];
  all.forEach((kind, i) => {
    const H = G.hearts[i % want];
    let x, y, c = 0; do { if (i >= patrol) { const a = random() * TAU; x = H.x + cos(a) * rnd(50, 62); y = H.y + sin(a) * rnd(50, 62); } else [x, y] = spot(130); } while (c++ < 60 && (rim(x, y) < 26 || hypot(x - P.x, y - P.y) < 110 || G.hearts.some((h) => hypot(x - h.x, y - h.y) < 46) || used.some(([a, b]) => hypot(a - x, b - y) < 52)));
    used.push([x, y]); const f = spawn(kind, x, y); f.a = random() * TAU; f.ronda = i < patrol; f.st = f.ronda ? "ronda" : "tidur"; f.rev = 0;
  });
}
function popHeart(h) {
  G.hearts.splice(G.hearts.indexOf(h), 1); G.got++; G.stop = 0.08; SFX.crash(); burst(h.x, h.y, 22, 130); G.fx.push({ ring: 46, x: h.x, y: h.y, t: 0, c: "#ff8458" }); pop("SHATTERED!", h.x, h.y - 18, "huruf_gold", 2);
  for (let i = 0; i < 6; i++) { const b = random() * TAU, v = rnd(30, 90); G.gems.push({ x: h.x, y: h.y, vx: cos(b) * v, vy: sin(b) * v, t: random() * 0.2 }); } if (!G.hearts.length) wake(true);
}
// kebisingan: tusukan paling berisik; berenang biasa aman kecuali terlalu dekat dengan yang tidur
function noise(n) { if (G.ph !== "diam") return; G.noise += n; if (G.noise >= 100) wake(false); }
function wake(sneak) {
  if (G.ph !== "diam") return; G.ph = "brutal"; G.sneak = sneak; G.noise = 0; G.phT = 0; shake(10); SFX.roar();
  const L = G.boss?.k === "leviathan" ? G.boss : null; G.hearts = [];
  if (sneak) { P.ch = maxCh(); SFX.crash(); if (!L) award("senyap"); }
  else { // ketahuan: isi ulang tidak dipercepat, monster marah, dan ada bala bantuan
    G.alarm = true; if (!L) for (let i = 0; i < 2 - min(1, G.got); i++) { const [x, y] = spot(120); G.marks.push({ k: "mutan", x, y, t: 1.4 }); }
  }
  G.banner = { s: sneak ? (L ? "SEGMENT DOWN!" : "ALL SHATTERED!") : "SPOTTED!", t: 1.6 };
  for (const f of G.foes) if (DEEPK.includes(f.k)) { f.st = "idle"; f.t = rnd(0.5, 1.3); if (!sneak) f.hp += 2; if (G.got) f.para = G.t + 1.5 * G.got; }
  if (L) { L.rage = sneak ? 14 : 19; if (sneak) { L.st = "stun"; L.t = 2.6; } else { L.st = "aim"; L.t = 0.9; } L.seq = L.seq || 0; }
}
function palung(dt) {
  G.phT += dt; P.flare = max(0, (P.flare || 0) - dt * 1.3); P.slow = max(0, (P.slow || 0) - dt);
  if (G.ph !== "diam") return;
  const wait = G.boss ? 24 : 26; // terlalu lama diam: palung gelisah sendiri
  G.noise = max(0, G.noise + (G.phT > wait ? 7 : -8) * dt); if (G.noise >= 100) return wake(false);
  G.beat = (G.beat || 0) - dt; if (G.beat <= 0) { G.beat = 1.15 - 0.7 * G.noise / 100; tone(62, 36, 0.13, "sine", 0.4); tone(54, 32, 0.12, "sine", 0.28, 0.17); }
  const moving = hypot(P.vx, P.vy) > 40;
  for (const f of G.foes) if (f.st === "tidur" && moving && hypot(f.x - P.x, f.y - P.y) < 46) noise(24 * dt);
}
const busy = () => G.foes.filter((o) => DEEPK.includes(o.k) && (o.st === "wind" || o.st === "lunge" || o.st === "snap")).length;
function deepAI(f, dt, l, to, hot, quick) {
  if (G.ph === "diam") {
    if (f.st === "ronda") { // penjaga buta: berkeliling, dan mendatangi suara terakhir
      if (G.heard && G.t - G.heard.t < 4) f.way = [G.heard.x, G.heard.y]; else if (!f.way || hypot(f.way[0] - f.x, f.way[1] - f.y) < 20) f.way = spot(0);
      const heard = G.heard && G.t - G.heard.t < 4; steer(f, atan2(f.way[1] - f.y, f.way[0] - f.x), heard ? 74 : 30, dt, 2.4); f.swim += dt * (heard ? 9 : 4);
    } else { f.vx *= 0.8; f.vy *= 0.8; f.swim += dt; }
    if (hot && P.dash <= 0 && l < f.r + 9) { wake(false); hurt(f.x, f.y); }
    return;
  }
  quick *= G.alarm ? 1.2 : 1; const free = busy() < (G.foes.length > 4 ? 3 : 2); // jumlah penyerang bersamaan dibatasi
  if (f.k === "mutan") {
    if (f.st === "wind") { f.a += angDiff(to, f.a) * (1 - Math.exp(-dt * 9)); f.vx *= 0.86; f.vy *= 0.86; if (f.t <= 0) { const k = min(0.35, l / 280); f.la = f.a = atan2(P.y + P.vy * k - f.y, P.x + P.vx * k - f.x); f.st = "lunge"; f.t = 0.5; SFX.snap(); } }
    else if (f.st === "lunge") { f.vx = cos(f.la) * 270; f.vy = sin(f.la) * 270; if (f.t <= 0) { if (--f.n > 0) { f.st = "wind"; f.t = 0.32; } else { f.st = "tired"; f.t = 1.05; } } }
    else if (f.st === "tired") { f.vx *= 0.92; f.vy *= 0.92; if (f.t <= 0) { f.st = "idle"; f.t = rnd(0.4, 1); } }
    else { steer(f, l > 105 ? to : to + f.side * 1.5, 80 * quick, dt, 3.5); if (hot && f.t <= 0 && l < 165 && free) { f.st = "wind"; f.t = 0.42; f.n = f.hp < 5 ? 3 : 2; } }
  } else if (f.k === "kerangka") {
    if (f.st === "pile") { f.vx *= 0.85; f.vy *= 0.85; if (f.t <= 0) { f.st = "idle"; f.t = 0.7; f.hp = 3; SFX.clank(); burst(f.x, f.y, 10, 70); } }
    else if (f.st === "wind") { steer(f, to, -20, dt, 10); if (f.t <= 0) { const k = min(0.32, l / 300); f.la = f.a = atan2(P.y + P.vy * k - f.y, P.x + P.vx * k - f.x); f.st = "lunge"; f.t = 0.4; SFX.snap(); } }
    else if (f.st === "lunge") { f.vx = cos(f.la) * 295; f.vy = sin(f.la) * 295; if (f.t <= 0) { f.st = "idle"; f.t = rnd(1, 1.7); } }
    else { steer(f, l > 125 ? to : l < 70 ? to + PI * 0.8 : to + f.side * 1.55, 112 * min(1.25, quick), dt, 5); if (hot && f.t <= 0 && l < 150 && free) { f.st = "wind"; f.t = 0.38; } }
  } else { // kepiting: berjalan menyamping, cangkang depannya kebal
    const px = f.x + cos(f.a) * 25, py = f.y + sin(f.a) * 25;
    if (f.st === "wind") { f.vx *= 0.8; f.vy *= 0.8; f.a += angDiff(to, f.a) * dt * 2; if (f.t <= 0) { f.st = "snap"; f.t = 0.22; SFX.clank(); f.got = false; if (hypot(P.x - px, P.y - py) < 21 && hurt(px, py)) { f.got = true; P.slow = 2.6; pop("PINCHED!", P.x, P.y - 26, "huruf_red", 2); shake(9); } } }
    else if (f.st === "snap") { f.vx *= 0.8; f.vy *= 0.8; if (f.t <= 0) { if (f.got) { f.st = "idle"; f.t = 1; } else { f.st = "stuck"; f.t = 1.5; shake(3); burst(px, py, 8, 50); } } }
    else if (f.st === "stuck") { f.vx = f.vy = 0; if (f.t <= 0) { f.st = "idle"; f.t = 0.8; } } // capit nyangkut: tidak bisa berputar
    else { f.a += clamp(angDiff(to, f.a), -2.3 * dt, 2.3 * dt); if (random() < dt * 0.5) f.side = -f.side; const b = f.a + f.side * PI / 2, v = 62, w = l > 40 ? 58 : -10, k = 1 - Math.exp(-dt * 5); f.vx += (cos(b) * v * 0.6 + cos(f.a) * w - f.vx) * k; f.vy += (sin(b) * v * 0.6 + sin(f.a) * w - f.vy) * k; if (hot && f.t <= 0 && hypot(P.x - px, P.y - py) < 26) { f.st = "wind"; f.t = 0.36; } }
  }
  f.swim += dt * (f.st === "lunge" ? 14 : 8);
}
const crabFront = (f) => f.k === "kepiting" && G.ph !== "diam" && G.t > (f.para || 0) && abs(angDiff(atan2(P.y - f.y, P.x - f.x), f.a)) < 0.95;

// ---------------------------------------------------------------- Leviathan
const LSEG = 17, LWEAK = [2, 5, 8, 11, 14], ring = (a) => [AW / 2 + cos(a) * 206, AH / 2 + sin(a) * 134];
function spawnLevi() {
  const a0 = atan2(AH / 2 - P.y, AW / 2 - P.x) + PI * 0.15, f = spawn("leviathan", ...ring(a0)); f.segs = []; let a = a0, [x, y] = ring(a0);
  for (let i = 0; i < LSEG; i++) { let nx, ny; do { a -= 0.01; [nx, ny] = ring(a); } while (hypot(nx - x, ny - y) < (i ? 23 : 34)); x = nx; y = ny; f.segs.push({ x, y, a: 0, weak: LWEAK.includes(i), hp: LWEAK.includes(i) ? 8 : 0, fl: 0 }); }
  f.a = a0 + PI / 2; f.hp = f.max = 8 * LWEAK.length + 24 + 8 * G.arus + (G.wave > 20 ? 10 + G.wave - 20 : 0); f.st = "tidur"; f.seq = 0; f.ang = a0; chain(f);
}
function chain(f) { let px = f.x - cos(f.a) * 12, py = f.y - sin(f.a) * 12; f.segs.forEach((s, i) => { const d = i ? 23 : 22, dx = px - s.x, dy = py - s.y, l = hypot(dx, dy) || 1; s.x = px - dx / l * d; s.y = py - dy / l * d; s.a = atan2(dy, dx); px = s.x; py = s.y; }); }
const weakLeft = (f) => f.segs.filter((s) => s.weak && s.hp > 0);
function leviAI(f, dt, l, to) {
  const v = (a, sp, turn) => { f.a += clamp(angDiff(a, f.a), -turn * dt, turn * dt); f.x += cos(f.a) * sp * dt; f.y += sin(f.a) * sp * dt; }, last = !weakLeft(f).length;
  for (const s of f.segs) s.fl = max(0, s.fl - dt);
  f.open = f.st === "aim" || f.st === "charge" ? 2 : f.st === "spit" || f.st === "coil" ? 1 : 0;
  if (f.st === "tidur") { f.swim += dt; if (P.dash <= 0 && !P.dead && G.mode === "play" && (l < 30 || f.segs.some((s) => hypot(s.x - P.x, s.y - P.y) < 19))) { wake(false); hurt(f.x, f.y); } return; }
  f.rage -= dt;
  if (f.st === "stun") { if (f.t <= 0) { f.st = "aim"; f.t = 0.85; SFX.roar(); } }
  else if (f.st === "aim") { if (f.t > 0.26) v(to, 26, 5); if (f.t <= 0) { f.st = "charge"; f.t = 1.15; hiss(0.7, 160, 900, 0.7); } }
  else if (f.st === "charge") { v(f.a, 372, 0); bubble(f.x + rnd(-10, 10), f.y + rnd(-10, 10), rnd(-30, 30), rnd(-30, 30)); if (rim(f.x, f.y) < 4 || f.t <= 0) { shake(8); SFX.crash(); burst(f.x, f.y, 18, 130); f.st = "turn"; f.t = 0.8; } }
  else if (f.st === "turn") {
    v(atan2(AH / 2 - f.y, AW / 2 - f.x) + 0.5 * f.side, 165, 4.4);
    if (f.t <= 0) {
      if (f.rage <= 0 && !last) { f.st = "home"; f.t = 6; G.banner = { s: "IT IS TIRED", t: 1.3 }; const a = atan2((f.y - AH / 2) / 134, (f.x - AW / 2) / 206); f.ang = a + 0.5; return; }
      const m = f.seq++ % 3; if (m === 1) { f.st = "coil"; f.t = 3.1; f.cx = clamp(P.x, 170, AW - 170); f.cy = clamp(P.y, 150, AH - 150); f.ca = atan2(f.y - f.cy, f.x - f.cx); SFX.roar(); } else if (m === 2) { f.st = "spit"; f.t = 1.7; f.shot = 0; SFX.puff(); } else { f.st = "aim"; f.t = 0.8; SFX.roar(); }
    }
  } else if (f.st === "coil") { // melilit: lingkaran menyempit, keluar dengan melesat menembus badannya
    const R = 68 + 68 * clamp(f.t / 3.1, 0, 1); f.ca += 290 / R * dt; const tx = f.cx + cos(f.ca) * R, ty = f.cy + sin(f.ca) * R; f.a += angDiff(atan2(ty - f.y, tx - f.x), f.a) * (1 - Math.exp(-dt * 12)); f.x += (tx - f.x) * (1 - Math.exp(-dt * 7)); f.y += (ty - f.y) * (1 - Math.exp(-dt * 7));
    if (f.t <= 0) { f.st = "aim"; f.t = 0.55; SFX.roar(); }
  } else if (f.st === "spit") {
    v(to, 40, 2); const W = last ? f.segs.filter((_, i) => i % 4 === 0) : weakLeft(f), step = floor((1.7 - f.t) / 0.14); if (step > f.shot && step >= 4) { const s = W[(step - 4) % W.length]; if (s && step - 4 < 8) { const b = atan2(P.y - s.y, P.x - s.x); G.shots.push({ x: s.x, y: s.y, vx: cos(b) * 98, vy: sin(b) * 98, t: 0 }); SFX.ink(); } } f.shot = step; if (f.t <= 0) { f.st = "turn"; f.t = 0.7; }
  } else if (f.st === "home") { // kembali melingkari arena lalu tidur
    f.ang += 1.25 * dt; const [tx, ty] = ring(f.ang); f.a += angDiff(atan2(ty - f.y, tx - f.x), f.a) * (1 - Math.exp(-dt * 9)); f.x += (tx - f.x) * (1 - Math.exp(-dt * 4)); f.y += (ty - f.y) * (1 - Math.exp(-dt * 4));
    if (f.t < 1.4 && G.ph === "brutal") { G.ph = "pulang"; }
    if (f.t <= 0) { f.st = "tidur"; G.ph = "diam"; G.phT = 0; G.noise = 0; G.heard = null; G.banner = { s: "ASLEEP AGAIN", t: 1.5 }; }
  }
  chain(f);
  if (f.st === "home" || f.st === "stun" || P.dead) return;
  if (hypot(f.x + cos(f.a) * 14 - P.x, f.y + sin(f.a) * 14 - P.y) < 25) hurt(f.x, f.y, false, 2);
  if (P.dash <= 0) f.segs.forEach((s, i) => { const dx = P.x - s.x, dy = P.y - s.y, d = hypot(dx, dy) || 1; if (d < 20) { if (f.st === "charge" && i < 5) hurt(s.x, s.y); else { P.x = s.x + dx / d * 20; P.y = s.y + dy / d * 20; contain(P, 12); } } });
}
// tusukan ke Leviathan: hanya ruas menyala, atau kepala kalau semua ruas sudah hancur
function leviHit(f, ox, oy, tx, ty, wide) {
  const n = (f.st === "stun" ? 2 : 1) * (lvl("taring") ? 2 : 1);
  for (const s of f.segs) if (s.weak && s.hp > 0 && !P.hit.has(s) && segDist(s.x, s.y, ox, oy, tx, ty) < 9 + wide) {
    P.hit.add(s); const quiet = f.st === "tidur", d = quiet ? s.hp : min(s.hp, n); s.hp -= d; s.fl = 0.12; f.hp -= d; G.stop = max(G.stop, 0.04); shake(4); SFX.hit(); burst(s.x, s.y, 8, 90); P.ch = min(maxCh(), P.ch + (quiet ? 0 : 0.34));
    if (s.hp <= 0) { P.ch = maxCh(); G.combo++; G.comboT = 2.6; G.score += 150 * min(G.combo, 10); pop("+" + 150 * min(G.combo, 10), s.x, s.y - 14, "huruf_gold", 2); SFX.crash(); shake(9); burst(s.x, s.y, 26, 150); G.fx.push({ x: s.x, y: s.y, t: 0 }); for (let i = 0; i < 5; i++) { const b = random() * TAU; G.gems.push({ x: s.x, y: s.y, vx: cos(b) * 90, vy: sin(b) * 90, t: 0 }); } if (quiet) wake(true); if (!weakLeft(f).length) { G.banner = { s: "NOW THE HEAD!", t: 2 }; f.rage = 99; } }
  }
  const hx = f.x + cos(f.a) * 10, hy = f.y + sin(f.a) * 10;
  if (!P.hit.has(f) && f.st !== "tidur" && segDist(hx, hy, ox, oy, tx, ty) < 18 + wide) { P.hit.add(f); if (weakLeft(f).length) { SFX.clank(); burst(hx, hy, 4, 60); } else damage(f, n, P.da); }
}

// ---------------------------------------------------------------- alur permainan
function director(dt) {
  if (G.tut) return tutor(dt);
  if (G.hint) return hinter(dt);
  if (G.mode !== "play" || P.dead) return;
  G.spawnT -= dt;
  if (G.queue.length && G.spawnT <= 0 && G.foes.length + G.marks.length < (G.stage === 2 ? min(9, 7 + floor((G.wave - 11) / 3)) : min(G.wave > 20 ? 11 : 99, 5 + floor(G.wave * 0.8)))) {
    const k = G.queue.shift(), [x, y] = spot(k.startsWith("martil") ? 150 : 95); G.marks.push({ k, x, y, t: 0.95 }); G.spawnT = max(0.22, 0.75 - G.wave * 0.04);
  }
  for (const m of [...G.marks]) { m.t -= dt; if (m.t <= 0) { G.marks.splice(G.marks.indexOf(m), 1); spawn(m.k, m.x, m.y); burst(m.x, m.y, 8, 70); } }
  if (!G.queue.length && !G.foes.length && !G.marks.length) {
    if (!G.clearT) { G.clearT = 0.001; G.ph = null; G.hearts = []; G.shots = []; G.tent = []; G.black = 0; G.banner = { s: "CLEAR!", t: 1.3 }; cleared(); }
    G.clearT += dt;
    if (G.clearT > 1.5) { G.clearT = 0; for (const p of G.gems) gain(); G.gems = []; if (!G.tide && G.wave % 5 === 0) openZone(stageOf(G.wave) + 1); if (G.wave === 20 && !G.tide) tell("tamat", () => gameOver(true)); else if (G.selam && !G.harian && G.wave === TAMAT) { const baru = !SB.bebas; tamat(); baru ? tell("tamat", () => gameOver(true), true) : gameOver(true); } else offer(); }
  }
}
function gain() { G.pearls++; G.score += 5; if (!lvl("lapar") && G.pearls % PEARLS === 0 && P.hp < P.maxHp) { P.hp++; SFX.heal(); pop("+1", P.x, P.y - 20, "huruf_red", 2); } }
// talent: nama, jenis, keterangan tiap tingkat
const UPS = {
  paruh: ["Long bill", "Stab", ["Stabs reach farther and wider", "Even farther", "As far as it goes"]],
  sirip: ["Swift fins", "Body", ["Swim 13% faster", "Even faster", "As fast as it gets"]],
  napas: ["Deep breath", "Stab", ["One more stab charge", "One more again", "One more again"]],
  kulit: ["Thick skin", "Body", ["One more heart, heal two", "One more heart, heal two", "One more heart, heal two"]],
  pusaran: ["Tail whirl", "Stab", ["The end of a stab blasts nearby enemies", "Bigger blast", "Biggest blast"]],
  petir: ["Chain lightning", "Stab", ["Enemies you kill with a stab stun the nearest enemy", "Stuns two enemies", "Stuns three enemies"]],
  racun: ["Venom trail", "Stab", ["Stabs leave a cloud of venom", "Venom lasts longer", "Bigger venom cloud"]],
  ganda: ["Twin stab", "Stab", ["A second stab is free if you chain it right away", "More time to chain", "A third stab is free too"]],
  gelembung: ["Bubble shield", "Body", ["Blocks one hit every wave", "Popping blasts nearby enemies", "Blocks two hits every wave"]],
  dahaga: ["Blood feast", "Body", ["Every 15 combo heals one heart", "Only 13 combo needed", "Only 11 combo needed"]],
  remora: ["Remora", "Friend", ["A remora bites enemies now and then", "Two remoras", "Three remoras"]],
  penjaga: ["Baby jellyfish", "Friend", ["Shocks nearby enemies and clears ink", "Shocks more often", "Longer range"]],
  // kutukan: kuat tapi ada harganya, hanya satu tingkat, muncul mulai kedalaman tengah malam
  taring: ["Trench fang", "Curse", ["Stabs deal double damage, but you have one less max heart"], 1],
  lapar: ["Dark hunger", "Curse", ["A killing stab refills every charge, but pearls no longer do"], 1],
  mata: ["Trench eye", "Curse", ["Your light reaches 20% farther, but enemies are 8% faster"], 1],
  panas: ["Hot blood", "Curse", ["Swim 25% faster, but you are only safe half as long after a hit"], 1],
};
const UPK = Object.keys(UPS), icon = (k) => `<i style="background-position:${UPK.indexOf(k) / (UPK.length - 1) * 100}% 0"></i>`;
function offer() {
  const q = G.harian ? acakDari(`${G.harian}:t${G.wave}:${G.picks}`) : random, W = {}; for (const k of UPK) W[k] = q(); // di Selam harian semua orang ditawari talent dengan urutan yang sama
  const open = UPK.filter((k) => !UPS[k][3] && lvl(k) < 3).sort((a, b) => W[a] - W[b]), fresh = open.filter((k) => !lvl(k)), pool = [];
  if (fresh.length) pool.push(fresh[0]); // selalu ada satu yang belum pernah diambil
  for (const k of open) if (pool.length < 3 && !pool.includes(k)) pool.push(k);
  const curse = UPK.filter((k) => UPS[k][3] && !lvl(k)); if (G.wave >= (G.selam ? 7 : 10) && curse.length && q() < 0.75) { if (pool.length > 2) pool.pop(); pool.push(curse.sort((a, b) => W[a] - W[b])[0]); }
  if (!pool.length) return go(G.wave + 1);
  pool.sort((a, b) => (W[a] * 97) % 1 - (W[b] * 97) % 1);
  G.mode = "pick"; $("cards").innerHTML = pool.map((k) => `<button data-k="${k}"${UPS[k][3] ? ' class="kutuk"' : ""}>${icon(k)}<b>${UPS[k][0]}</b><span>${UPS[k][2][lvl(k)]}</span><small>${UPS[k][1]}${UPS[k][3] ? "" : lvl(k) ? ", level " + (lvl(k) + 1) : ", new"}</small></button>`).join("");
  $("pickT").textContent = G.picks ? `Pick talents, ${G.picks} left` : "Pick one"; { const n = G.wave + 1, t = !G.picks && tideBaru(n) ? MODS[tideOf(n).mod] : null; $("pickP").textContent = G.newZone ? ZNAME[G.newZone] + " is unlocked! You can now start your dive from there." : t ? `Next tide: ${t[0]}. ${t[1]}` : ""; G.newZone = 0; } show("pick"); IN.joy = null; const at = performance.now();
  for (const b of $("cards").children) b.onclick = () => { if (performance.now() - at < 350 || G.mode !== "pick") return; const k = b.dataset.k; take(k); if (lvl(k) > 2) award("jurus"); if (UPK.filter((q) => UPS[q][3] && lvl(q)).length > 1) award("gelap"); UPS[k][3] ? SFX.curse() : SFX.heal(); if (G.picks > 1) { G.picks--; return offer(); } G.picks = 0; G.mode = "play"; show(null); go(G.wave + 1); };
  $("cards").firstChild.focus({ preventScroll: true });
}
function gameOver(win) {
  G.mode = "end"; G.menang = win; if (!win) { MAIN.mati++; reach(); } keepMain(); G.mati = G.selam ? G.save : null; G.save = null; G.hint = null; G.banner = null; const id = (x) => x.toLocaleString("en-US"); let line;
  if (G.harian) { const d = depthOf(G.wave), H = catatHarian(d); line = `Daily dive: ${id(d)} meters, score ${id(G.score)}. ` + (H.rec ? "Your best today. " : `Your best today is ${id(H.deep)} meters. `) + (H.n > 1 ? `That's ${H.n} days in a row!` : "Come back tomorrow for a new sea."); }
  else if (G.selam) { const d = depthOf(G.wave), rec = d > SB.deep || (d === SB.deep && G.score > SB.score); SB.n++; if (rec) { SB.deep = d; SB.wave = G.wave; SB.score = G.score; } saveS(); line = `${win ? "You did it! " : ""}Depth ${id(d)} meters, score ${id(G.score)}. ` + (win ? "Endless is unlocked, and " + (G.arus < ARUS ? `Riptide ${G.arus + 1}` : "every Riptide") + " too, for a harder dive." : rec ? (SB.n > 1 ? "Your deepest yet!" : "") : `Your deepest is ${id(SB.deep)} meters.`); }
  else if (G.tide) { const rec = G.wave > TB.wave || (G.wave === TB.wave && G.score > TB.score); if (rec) { TB = { wave: G.wave, score: G.score }; saveZ(); } line = `Endless tide: lasted until wave ${G.wave}, score ${id(G.score)}. ` + (rec ? "New record!" : `Record: wave ${TB.wave}.`); }
  else { const rec = G.score > G.best; if (rec) { G.best = G.score; try { localStorage.setItem("todak.best", G.best); } catch {} } line = `Score ${id(G.score)} on wave ${G.wave}, depth ${id(depthOf(G.wave))} meters. ` + (rec ? "New record!" : `Record ${id(G.best)}.`); }
  if (win && G.newZone) { line += " Endless tide is now unlocked."; G.newZone = 0; }
  $("endT").textContent = win ? "Leviathan is down!" : MAIN.nama ? MAIN.nama + " went down" : "You went down"; $("endP").textContent = line; $("endB").hidden = !G.selam; if (G.selam) { const baru = catatSkor(); $("endB").classList.toggle("baru", baru); $("endB").textContent = baru ? "New best score!" : `Best score ${id(SB.best)}`; } $("endL").innerHTML = (G.medals || []).slice(0, 8).map((k) => `<li>${medal(k)}<span>${LEN[k][0]}</span></li>`).join(""); G.medals = []; MEDALQ.length = 0; medalT = 0;
  $("cont").hidden = !win || G.selam; if (PORTAL) { const cp = G.selam && titikKini(), bebas = cp && cp === SB.bebas; $("lanjut").hidden = !IKLAN.ada() || !!G.harian || win || !G.mati || G.lanjut > 0 || (cp && G.mati.wave <= cp.wave); $("lanjut").firstChild.data = cp ? "Retry here" : "Continue from here"; $("again").innerHTML = cp ? `${bebas ? (win ? "Endless" : "Endless again") : "Continue"}<small>${namaTitik(cp)}</small>` : G.harian ? "Daily again<small>the same sea</small>" : G.selam ? "Dive again" : "Play again"; if (G.selam) setorSkor(); $("papanE").hidden = !G.selam || !PAPAN; $("awal").hidden = !cp || bebas; $("other").textContent = G.selam ? "Menu" : "Change depth"; G.endAt = performance.now(); } show("end"); $("again").focus({ preventScroll: true }); if (win) SFX.wave();
}
function show(id) {
  for (const s of ["menu", "zones", "pick", "stop", "end", "book", "tale", "tujuan", "papan", "atur"]) $(s).hidden = s !== id;
  $("tut").hidden = !!id || !(G.tut || G.hint) || G.tut?.end > 0; $("full").hidden = !FSBTN || id === "book"; $("pause").hidden = !!id; $("dash").hidden = !!id || !touchUI; $("aturM").hidden = !PORTAL || id !== "menu"; if (!id) document.activeElement?.blur?.();
}

function pause() { if (G.mode !== "play") return; G.mode = "stop"; IN.joy = null; for (const k in keys) keys[k] = 0; $("have").innerHTML = UPK.filter(lvl).map((k) => `<li>${icon(k)}<span>${UPS[k][0]}${UPS[k][3] ? "" : " " + lvl(k)}</span></li>`).join(""); show("stop"); $("resume").focus({ preventScroll: true }); }
function resume() { G.mode = "play"; show(null); }
function menu() {
  if (G.selam) catatSkor();
  G.mode = "menu"; G.save = null; G.tut = null; G.hint = null; G.selam = false; G.harian = ""; G.arus = 0; $("dash").classList.remove("ajak"); Object.assign(G, { foes: [], shots: [], gems: [], marks: [], queue: [], tent: [], clouds: [], bolts: [], lures: [], out: 0, ph: null, hearts: [], red: 0, boss: null, banner: null, black: 0, wave: 0, ups: {}, tide: false, tides: [] }); setStage(0); resetPlayer();
  for (const k of ["piranha", "piranha", "piranha", "ubur", "cumi", "buntal"]) { const [x, y] = spot(60); spawn(k, x, y); }
  for (const v of document.querySelectorAll(".ver")) v.textContent = "v" + VERSION; show("menu"); $("dash").hidden = true; badge(); drawMe(); if (PORTAL) { $("taleO").hidden = !SB.n && !SB.cp; $("start").innerHTML = (SB.cp && !SB.bebas ? `Continue<small>${namaTitik(SB.cp)}</small>` : "Play") + stiker(); $("awalM").hidden = !SB.cp || !!SB.bebas; $("harianM").hidden = !SB.n && !SB.cp; $("harianM").innerHTML = `Daily<small>${ketHarian()}</small>`; $("papanM").hidden = !PAPAN || $("harianM").hidden; return; } // cerita terbuka setelah sekali main
   if (!OPEN) opening(); else if (!MAIN.asked) askName();
}
// ---------------------------------------------------------------- buku laut
// Tiap klip adalah adegan pendek yang diperagakan langsung oleh mesin game di kanvas kecil.
// Isi buku terbuka hanya setelah ditemui: musuh saat muncul, jurus bos saat dipakai, talent per tingkat saat diambil.
const BUKA_SEMUA = false; // ganti ke true untuk membuka seluruh isi buku
const BUKA_CERITA = false; // ganti ke true untuk membuka semua bab cerita
let BOOK = {}; try { BOOK = JSON.parse(localStorage.getItem("todak.buku")) || {}; } catch {}
const keep = () => { try { localStorage.setItem("todak.buku", JSON.stringify(BOOK)); } catch {} };
const TOAST = []; let toastT = 0;
// nilai: 1 = baru terbuka, 2 = sudah dibuka pemain
function unlock(id, k) { if (DEMO || G.tut || BOOK[id] || (G.mode !== "play" && id[0] !== "t")) return; // talent dipilih di layar pilihan, bukan saat bermain
  BOOK[id] = 1; keep(); if (k) { TOAST.push(k); reach(); } }
const MOVES = { martil: { charge: 0, stun: 1 }, raksasa: { call: 0, swell: 1, charge: 2 }, martil_merah: { charge: 0 }, sungut_raksasa: { charge: 0, suck: 1, padam: 2 }, leviathan: { tidur: 0, charge: 1, coil: 2, spit: 3 } };
function watchBoss() { const B = G.boss; if (!B || DEMO) return; const i = MOVES[B.k]?.[B.st]; if (i !== undefined) unlock(`b:${B.k}:${i}`); if (B.segs && !weakLeft(B).length) unlock("b:leviathan:4"); }
function toasts(dt) {
  const el = $("toast"); if (G.mode !== "play") { if (G.mode !== "stop") TOAST.length = 0; el.hidden = true; toastT = 0; return; }
  if (G.hint) return; toastT -= dt; if (toastT > 0) return; const k = TOAST.shift(); if (!k) { el.hidden = true; return; }
  const E = ENTRY[k]; $("toastT").textContent = "New in the book: " + E.name; $("toastP").textContent = E.tip; const c = $("toastI"); iconOf(c, k); el.hidden = false; toastT = 4.2;
}

// ---- peragaan
let DEMO = null;
const FILM = $("film"), fx = FILM.getContext("2d"), REEL = $("reel"), CAP = $("cap"), FILMB = $("filmB");
function demoStart(clip, level = 1) {
  const v = clip.v || 1; FILM.width = round(256 * v); FILM.height = round(150 * v); fx.imageSmoothingEnabled = false;
  const [cx, cy] = clip.c || [[288, 170], [288, 330], [288, 216], [272, 318]][clip.z];
  DEMO = { clip, level, t: 0, cues: [], go: [0, 0], cx, cy, dur: clip.dur, extra: null };
  resetPlayer(); Object.assign(G, { score: 0, combo: 0, comboT: 0, pearls: 0, foes: [], shots: [], gems: [], fx: [], parts: [], pops: [], marks: [], queue: [], tent: [], clouds: [], bolts: [], lures: [], hearts: [], boss: null, banner: null, ups: { ...(clip.ups?.(level) || {}) }, ph: clip.ph || null, noise: 0, phT: 0, red: clip.ph === "brutal" ? 1 : 0, black: 0, dim: 0, out: 0, jt: 0.2, stop: 0, shake: 0, flash: 0, clearT: 0, alarm: false, got: 0, heard: null, sucker: null, scare: 0, wave: clip.w || [2, 7, 12, 17][clip.z] });
  setStage(clip.z); P.hp = P.maxHp = 5; P.x = cx; P.y = cy; CAP.textContent = "";
  const D = DEMO, X = (x) => cx + x, Y = (y) => cy + y;
  const S = {
    l: level, me: (x, y, a = 0) => { P.x = X(x); P.y = Y(y); P.a = a; pals(); for (const p of P.pals) { p.x = P.x; p.y = P.y; } },
    foe: (k, x, y, o = {}) => { const was = AU.hush; AU.hush = true; const f = spawn(k, X(x), Y(y)); AU.hush = was; G.shake = 0; f.t = 9; return Object.assign(f, o); },
    at: (t, f) => D.cues.push([t, f]), cap: (t, s) => D.cues.push([t, () => { CAP.textContent = s; }]), go: (t, x, y) => D.cues.push([t, () => { D.go = [x, y]; }]),
    // menusuk ke arah sudut, titik relatif, atau musuh
    stab: (t, a) => D.cues.push([t, () => { D.go = [0, 0]; const to = typeof a === "number" ? a : Array.isArray(a) ? atan2(Y(a[1]) - P.y, X(a[0]) - P.x) : atan2(a.y - P.y, a.x - P.x); P.a = to; dash(); }]), X, Y, D,
  };
  clip.run(S); D.cues.sort((a, b) => a[0] - b[0]);
}
function demoFrame(dt) {
  const D = DEMO, main = g, w = VW, h = VH, mode = G.mode; AU.hush = true; G.mode = "play";
  try {
    if (!D.paused) {
      if (G.stop > 0) G.stop -= dt; else { D.t += dt; while (D.cues.length && D.cues[0][0] <= D.t) D.cues.shift()[1](); update(dt); }
      decor(dt); CAM.x = D.cx; CAM.y = D.cy; P.hp = max(1, P.hp); P.dead = 0;
    }
    g = fx; VW = FILM.width; VH = FILM.height; draw(); D.extra?.();
    // cadangan tusukan dan hati, supaya efek talent terbaca
    for (let i = 0; i < maxCh(); i++) cell(IMG.benda, 16, i < floor(P.ch) ? ITEM.siap : ITEM.belum, 0, 11 + i * 14, VH - 11);
    if (D.clip.hp) for (let i = 0; i < P.maxHp; i++) cell(IMG.benda, 16, i < P.hp ? ITEM.hati : ITEM.kosong, 0, 11 + i * 14, 11);
    const k = max(1 - D.t / 0.25, 1 - (D.dur - D.t) / 0.25); if (k > 0) { g.globalAlpha = min(1, k); g.fillStyle = "#050716"; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; }
    REEL.style.width = min(100, D.t / D.dur * 100) + "%";
  } finally { g = main; VW = w; VH = h; G.mode = mode; AU.hush = false; }
  if (D.t >= D.dur) demoStart(D.clip, D.level);
}

// ---- isi buku: z = zona, w = gelombang, dur = panjang klip dalam detik
const line = (S, k, xs, y = 0) => xs.map((x) => S.foe(k, x, y, { hold: 1, a: PI }));
const race = (S) => { const D = S.D; S.me(-100, 12); D.shade = -100; D.cues.push([0.6, () => { D.run = 1; }]); S.go(0.6, 1, 0); D.extra = () => { if (D.run && !D.paused) D.shade += 104 / 60; g.globalAlpha = 0.55; cell(WHITE.todak, 48, floor(P.swim) % 4, 0, S.X(D.shade) - CAM.ox, S.Y(-26) - CAM.oy); g.globalAlpha = 1; }; };
const FOEBOOK = {
  piranha: { name: "Piranha", tip: "Backs up and shakes before it lunges straight.", clips: [
    { n: "Attack", z: 0, dur: 3.6, t: "Circles closer, then backs up and shakes for a moment. After that it lunges straight ahead.", run(S) { S.me(-35, -8); const f = S.foe("piranha", 60, -14, { hold: 1, a: PI }); S.at(0.8, () => { f.hold = 0; f.st = "wind"; f.t = 0.7; }); S.cap(0.8, "Shaking: about to lunge"); S.go(1.5, 0, 1); S.cap(1.5, "The lunge is straight, so just step aside"); S.go(2, 0, 0); S.at(1.95, () => { f.hold = 1; }); } },
    { n: "How to beat it", z: 0, dur: 4, t: "One stab kills. Find an angle that lines them up so one stab hits several. Every kill gives back one stab.", run(S) { S.me(-85, 0); line(S, "piranha", [-25, 5, 35]); S.cap(0.4, "Line them up first"); S.stab(1.2, 0); S.cap(1.3, "One stab, three fish"); } }] },
  ubur: { name: "Jellyfish", tip: "Don't stab while it glows. Close ones link into an electric fence.", clips: [
    { n: "Attack", z: 0, dur: 5, t: "All jellyfish light up at once. Close ones link into an electric fence, and dashing through it still hurts.", run(S) { S.me(0, 48, -PI / 2); S.foe("ubur", -52, -8); S.foe("ubur", 52, -8); G.jt = 1.5; S.cap(0.8, "Blinking: about to light up"); S.cap(1.6, "Linked into a fence"); S.stab(2.1, -PI / 2); S.cap(2.4, "Even a dash gets shocked"); } },
    { n: "How to beat it", z: 0, dur: 4.6, t: "Wait until it goes dark, then stab. The gap is more than two seconds.", run(S) { S.me(-90, 0); const a = S.foe("ubur", -28, 0), b = S.foe("ubur", 34, 0); G.jt = 3.4; S.cap(0.3, "Still glowing, wait"); S.cap(1.4, "Dark!"); S.stab(1.7, a); S.stab(2.3, b); } }] },
  cumi: { name: "Squid", tip: "Shoots ink from afar. You can stab the ink.", clips: [
    { n: "Attack", z: 0, dur: 4.4, t: "Keeps its distance and sprays ink at you. In deeper zones it fires three at once.", run(S) { S.me(-60, 0); const f = S.foe("cumi", 75, 0, { hold: 1, a: PI }); S.at(0.7, () => { f.hold = 0; f.st = "aim"; f.t = 0.5; }); S.cap(0.7, "Tentacles open: aiming"); S.go(1.7, 0, -1); S.go(2.3, 0, 0); S.cap(1.9, "Ink is straight and slow"); } },
    { n: "How to beat it", z: 0, dur: 4.2, t: "Stabs destroy ink, so go right through it and on to the squid.", run(S) { S.me(-95, 0); const f = S.foe("cumi", 62, 0, { hold: 1, a: PI }); S.at(0.5, () => { f.hold = 0; f.st = "aim"; f.t = 0.4; }); S.at(1.05, () => { f.hold = 1; f.vx = f.vy = 0; }); S.stab(1.6, 0); S.cap(1.6, "Ink destroyed"); S.stab(2.1, f); S.cap(2.1, "Straight to the body"); } }] },
  buntal: { name: "Puffer fish", tip: "Puffed up? Stab it! It bounces off and becomes a bomb.", clips: [
    { n: "Attack", z: 0, dur: 3.4, t: "Get close and it puffs up with spikes. Touching it hurts.", run(S) { S.me(-80, 0); const f = S.foe("buntal", 10, 0, { t: 0, a: PI }); S.go(0.3, 1, 0); S.cap(0.3, "Getting close..."); S.cap(1.1, "Puffed up: don't touch"); S.go(1.45, -1, 0); S.go(2.3, 0, 0); S.at(2.2, () => { f.hold = 1; }); } },
    { n: "How to beat it", z: 0, dur: 4.4, t: "Stab it while it's puffed up. It bounces, hurts other fish, then explodes. Bosses take a lot of damage.", run(S) { S.me(-100, 0); const f = S.foe("buntal", -40, 0, { st: "big", hold: 1, a: PI }); S.foe("piranha", 40, -6, { hold: 1, a: PI }); S.foe("piranha", 75, 12, { hold: 1, a: PI }); S.foe("piranha", 95, -20, { hold: 1, a: PI }); S.at(0.95, () => { f.hold = 0; }); S.cap(0.3, "Aim it at the crowd"); S.stab(1, 0); S.cap(1.1, "Now it's a bomb"); } }] },
  viper: { name: "Viper fish", tip: "Glowing red means it's about to lunge.", clips: [
    { n: "Attack", z: 1, dur: 3.4, t: "Stalks the edge of your light, glows red, then lunges far and fast.", run(S) { S.me(-30, 20); const f = S.foe("viper", 80, -40, { hold: 1, a: 2.6 }); S.at(0.7, () => { f.hold = 0; f.st = "wind"; f.t = 0.75; }); S.cap(0.7, "Glowing red: aiming"); S.go(1.45, -0.5, -0.87); S.cap(1.45, "Step aside as it launches"); S.go(2, 0, 0); S.at(1.95, () => { f.hold = 1; }); } },
    { n: "How to beat it", z: 1, dur: 4.2, t: "Takes two stabs. The best moment is right after its lunge misses.", run(S) { S.me(-20, 45, -1); const f = S.foe("viper", 95, -20, { hold: 1, a: PI }); S.at(0.5, () => { f.hold = 0; f.st = "lunge"; f.t = 0.42; f.la = f.a = PI; }); S.at(0.95, () => { f.hold = 1; f.vx = f.vy = 0; }); S.cap(1, "Missed, your turn now"); S.stab(1.3, f); S.stab(1.9, f); } }] },
  sungut: { name: "Angler fish", tip: "Real pearls drift to you. Fake ones stay still.", clips: [
    { n: "Attack", z: 2, dur: 4, t: "Its lure looks like a pearl. It only moves in the dark and freezes in light. A bite dims your light for a few seconds.", run(S) { S.me(-85, 0); const f = S.foe("sungut", 52, 0, { hold: 1, a: PI, lamp: true }); S.go(0.5, 1, 0); S.cap(0.5, "A pearl?"); S.at(1.25, () => { f.hold = 0; f.st = "wind"; f.t = 0.2; }); S.go(1.7, 0, 0); S.cap(1.6, "Your light goes dim"); S.at(1.95, () => { f.hold = 1; f.st = "show"; }); } },
    { n: "How to beat it", z: 2, dur: 5, t: "Come closer slowly. Real pearls drift toward you, fake ones don't. Stab the body behind the lure, twice.", run(S) { S.me(-80, 0); const f = S.foe("sungut", 62, 22, { hold: 1, a: PI, lamp: true }); G.gems.push({ x: S.X(-8), y: S.Y(-30), vx: 0, vy: 0, t: 1 }); S.go(0.4, 0.55, 0); S.cap(0.5, "This one drifts: real"); S.go(1.4, 0, 0); S.cap(1.9, "This one is still: fake"); S.stab(2.5, f); S.stab(2.78, f); } }] },
  belut: { name: "Gulper eel", tip: "Dash away from the suction, then attack from the side.", clips: [
    { n: "Attack", z: 2, dur: 4, t: "Its suction is stronger than normal swimming. If you get swallowed, you lose every stab charge.", run(S) { S.me(-60, 0, PI); const f = S.foe("belut", 60, 0, { hold: 1, a: PI }); S.at(0.6, () => { f.hold = 0; f.st = "wind"; f.t = 0.5; }); S.go(1.1, -1, 0); S.cap(1.1, "Swimming away isn't enough"); S.cap(2.4, "Swallowed: no stabs left"); S.go(2.5, 0, 0); } },
    { n: "How to beat it", z: 2, dur: 5.4, t: "Dash away to break free. After sucking it is stuffed, so attack from the side or behind. Never stab from the front.", run(S) { S.me(-30, 0, PI); const f = S.foe("belut", 55, 0, { hold: 1, a: PI }); S.at(0.4, () => { f.hold = 0; f.st = "wind"; f.t = 0.4; }); S.stab(1.1, -2.5); S.cap(1.1, "Dash away"); S.at(2, () => { f.st = "full"; f.t = 9; f.hold = 1; f.a = PI; f.vx = f.vy = 0; }); S.cap(2, "Stuffed"); S.go(2, 1, -0.5); S.stab(3, f); S.stab(3.5, f); S.at(3.9, () => { P.ch = 1; }); S.stab(4, f); } }] },
  mutan: { name: "Blind mutant", tip: "Lunges two or three times, then tires out.", clips: [
    { n: "Attack", z: 3, ph: "brutal", dur: 3.8, t: "It's blind, so in the quiet phase it only follows sound. Once awake, it lunges again and again.", run(S) { S.me(-45, 10); const f = S.foe("mutan", 75, -20, { hold: 1, a: PI }); S.at(0.6, () => { f.hold = 0; f.st = "wind"; f.t = 0.45; f.n = 2; }); S.cap(0.6, "First lunge"); S.go(1.08, 0, 1); S.go(1.52, 0, 0); S.cap(1.6, "Straight into the next"); S.stab(1.95, -0.25); S.at(2.45, () => { f.hold = 1; }); S.cap(2.5, "Then briefly tired"); } },
    { n: "How to beat it", z: 3, ph: "brutal", dur: 4.6, t: "Survive until the last lunge, then finish it while it's tired. While it sleeps, one stab deals four times the damage.", run(S) { S.me(-70, 0); const f = S.foe("mutan", 25, 0, { st: "tired", t: 9, hold: 1, hp: 4, a: PI }); S.cap(0.3, "Tired: time to attack"); [0.8, 1.35, 1.9, 2.45].forEach((t) => { S.at(t - 0.02, () => { P.ch = 2; }); S.stab(t, f); }); } }] },
  kerangka: { name: "Living skeleton", tip: "Stab the bone pile before it rises.", clips: [
    { n: "Attack", z: 3, ph: "brutal", dur: 6, t: "Fast and nimble. When it falls it turns into a pile of bones, then rises once more.", run(S) { S.me(-60, 0); const f = S.foe("kerangka", 15, 0, { hold: 1, hp: 1, a: PI, rev: 0 }); S.stab(0.8, f); S.cap(1, "Not dead yet!"); S.at(1.1, () => { f.hold = 0; f.t = 2; }); S.cap(2.4, "The bones are shaking"); S.cap(3.3, "It rises again"); } },
    { n: "How to beat it", z: 3, ph: "brutal", dur: 4, t: "Once it collapses, stab the bone pile one more time. You have almost four seconds.", run(S) { S.me(-60, 0); const f = S.foe("kerangka", 15, 0, { hold: 1, hp: 1, a: PI, rev: 0 }); S.stab(0.8, f); S.cap(1, "Collapsed..."); S.stab(1.7, f); S.cap(1.8, "Stab the pile: done"); } }] },
  kepiting: { name: "Trench crab", tip: "Armored in front. Bait its claw, then stab its back.", clips: [
    { n: "Attack", z: 3, ph: "brutal", dur: 4.6, t: "Its front shell is armored, so stabs from the front bounce off. If it pinches you, you swim slower.", run(S) { S.me(-75, 0); const f = S.foe("kepiting", 20, 0, { hold: 1, a: PI }); S.stab(0.7, 0); S.cap(0.9, "Bounces off the front"); S.go(1.7, 1, 0); S.at(1.7, () => { f.hold = 0; f.t = 0; }); S.cap(2.2, "Claws open..."); S.go(2.7, 0, 0); S.cap(3, "Pinched: you swim slower"); S.go(3.3, -1, 0); S.at(3, () => { f.hold = 1; }); } },
    { n: "How to beat it", z: 3, ph: "brutal", dur: 5.6, t: "Bait a pinch, then dodge. Its claw gets stuck in the sand for 1.5 seconds and its back lights up. Stabs there deal double damage.", run(S) { S.me(-42, 0); const f = S.foe("kepiting", 0, 0, { hold: 1, a: PI, hp: 4 }); S.at(0.7, () => { f.hold = 0; f.st = "wind"; f.t = 0.45; }); S.cap(0.7, "Claws open, dodge"); S.stab(0.8, -PI / 2); S.cap(1.4, "Stuck! Its back lights up"); S.stab(1.45, [55, -45]); S.at(1.9, () => { P.ch = 2; f.t = max(f.t, 1.6); }); S.stab(2.1, f); S.stab(2.7, f); } }] },
};
const charge = (S, k, x, y, left, dodge) => { const f = S.foe(k, x, y, { hold: 1, a: PI }); S.at(0.5, () => { f.hold = 0; f.st = "aim"; f.t = 0.9; f.left = left; }); S.cap(0.5, "Red line: its charge path"); S.go(1.15, 0, dodge); S.go(1.7, 0, 0); S.cap(1.4, "Get off the line"); if (left === 1) S.cap(2.3, "Hits the edge, then stunned"); return f; };
const levi = (S, o = {}) => { P.x = 288; P.y = 400; AU.hush = true; spawnLevi(); G.shake = 0; const f = G.boss; Object.assign(f, { rage: 99 }, o); return f; };
const place = (f, x, y, a) => { f.x = x; f.y = y; f.a = a; f.segs.forEach((s, i) => { s.x = x - cos(a) * (34 + i * 23); s.y = y - sin(a) * (34 + i * 23) + 14 * sin(i * 0.5); s.a = a; }); chain(f); };
const BOSSBOOK = {
  martil: { name: "Hammerhead", tip: "Bait it into the edge, then attack.", clips: [
    { n: "Charge", z: 0, v: 1.5, w: 5, c: [195, 225], dur: 4.2, t: "Marks a path with a red line, then charges until it hits the edge. Below half health it charges three times in a row.", run(S) { S.me(-60, 0); charge(S, "martil", 95, 0, 1, -1); } },
    { n: "Stunned", z: 0, v: 1.5, w: 5, c: [288, 170], dur: 4, t: "After its last charge it is stunned for about two seconds. During that time stabs deal double damage and its body is safe to touch.", run(S) { S.me(-110, 20); const f = S.foe("martil", 20, 0, { st: "stun", t: 9, a: 0.2 }); S.cap(0.3, "Spinning stars: it's stunned"); [0.8, 1.4, 2, 2.6].forEach((t) => { S.at(t - 0.02, () => { P.ch = 2; }); S.stab(t, f); }); S.cap(1, "Double damage"); } }] },
  raksasa: { name: "Giant squid", tip: "Cut its tentacles to hurt it.", clips: [
    { n: "Tentacles", z: 1, v: 1.5, w: 10, dur: 5.2, t: "Tentacles come in from the edge along a pink line. Stab one twice to cut it off. Every cut hurts the squid.", run(S) { S.me(-20, 45, -PI / 2); S.foe("raksasa", 110, -50, { hold: 1, a: 2.6, st: "call" }); const t = { x: S.X(-200), y: S.Y(10), a: 0, len: 300, t: -1.4, hp: 2, fl: 0, ext: 0, seed: 2 }; G.tent.push(t); S.cap(0.4, "Pink line: a tentacle is coming"); S.stab(1.8, -PI / 2); S.stab(2.5, PI / 2); S.cap(2.6, "Cut off"); } },
    { n: "Ink burst", z: 1, v: 1.5, w: 10, dur: 4, t: "Swells up, then sprays ink everywhere and makes the sea darker. Swim between the shots, or stab the ones in your way.", run(S) { S.me(-85, 0); const f = S.foe("raksasa", 70, -10, { hold: 1, a: PI }); S.at(0.6, () => { f.hold = 0; f.st = "swell"; f.t = 0.7; }); S.cap(0.6, "Swelling up"); S.cap(1.4, "It spreads, and the light shrinks"); S.go(1.8, 0, 0.8); S.go(2.3, 0, 0); S.at(2.2, () => { f.hold = 1; }); } },
    { n: "Charge", z: 1, v: 1.5, w: 10, c: [195, 225], dur: 4.2, t: "Charges with its tentacles in front. After it hits the edge it is stunned, and that's the best time to attack its body.", run(S) { S.me(-60, 0); charge(S, "raksasa", 105, 0, 1, -1); } }] },
  martil_merah: { name: "Red hammerhead", tip: "Always charges three times. Count before you attack.", clips: [
    { n: "Triple charge", z: 1, v: 1.5, w: 20, c: [200, 225], dur: 5.6, t: "It always charges three times. Don't attack after the first one, wait until you see the stars.", run(S) { S.me(-50, 20); charge(S, "martil_merah", 90, 0, 3, 1); S.cap(2.4, "Not over yet"); S.go(2.6, 0.6, -1); S.go(3.6, -1, 0.4); } }] },
  sungut_raksasa: { name: "Giant angler", tip: "When the lights go out, stab the lure that blinks.", clips: [
    { n: "Charge", z: 2, v: 1.5, w: 15, c: [195, 225], dur: 4.2, t: "Jaws wide open along the red line, two or three times in a row.", run(S) { S.me(-70, 0); charge(S, "sungut_raksasa", 100, 0, 1, -1); } },
    { n: "Suction", z: 2, v: 1.5, w: 15, dur: 3.8, t: "Sucks you in from far away, then charges right after. Dash sideways, out of the way of its mouth.", run(S) { S.me(-60, 0, PI); const f = S.foe("sungut_raksasa", 100, 0, { hold: 1, a: PI }); S.at(0.4, () => { f.hold = 0; f.st = "wind"; f.t = 0.7; }); S.go(1.2, -1, 0); S.cap(1.2, "Pulled toward its mouth"); S.stab(1.9, -1.9); S.cap(1.9, "Dash sideways"); S.stab(2.3, -2.7); S.go(2.6, -1, 0); } },
    { n: "Lights out", z: 2, v: 1.5, w: 15, dur: 5.2, t: "All light dies and several lures appear. The real one blinks twice. Stabbing it stuns the boss, stabbing a fake one spreads ink.", run(S) { S.me(-10, 20); const f = S.foe("sungut_raksasa", 110, -20, { hide: true, st: "padam", t: 9 }); G.black = 9; for (const [x, y, r] of [[-105, -10, 0], [65, -45, 1], [80, 55, 0], [-40, -70, 0]]) G.lures.push({ x: S.X(x), y: S.Y(y), t: -0.4, real: !!r, s: x }); S.cap(0.7, "Which one blinks?"); S.stab(3, [65, -45]); S.cap(3.1, "Found the real one"); } }] },
  leviathan: { name: "Leviathan", tip: "Only glowing segments can be hurt.", clips: [
    { n: "Asleep", z: 3, ph: "diam", v: 1.5, w: 20, c: [225, 145], dur: 4.6, t: "It circles the arena in its sleep. Sneak up and stab a glowing segment: it breaks at once, and the beast wakes up furious and dizzy.", run(S) { const f = levi(S); S.me(0, 40, -PI / 2); const s = weakLeft(f).sort((a, b) => hypot(a.x - P.x, a.y - P.y) - hypot(b.x - P.x, b.y - P.y))[0]; S.at(0.5, () => { const a = atan2(s.y - P.y, s.x - P.x); DEMO.go = [cos(a) * 0.8, sin(a) * 0.8]; }); S.cap(0.5, "Approach slowly"); S.stab(1.2, s); S.cap(1.3, "One segment gone, it wakes up"); } },
    { n: "Charge", z: 3, ph: "brutal", v: 1.5, w: 20, c: [300, 300], dur: 4, t: "Its head and front body hurt. Get off the red line, then stab the glowing segments as its body passes by.", run(S) { const f = levi(S, { st: "aim", t: 1.2, seq: 1 }); place(f, S.X(120), S.Y(-10), PI); f.hold = 1; S.me(-60, -10); S.at(0.4, () => { f.hold = 0; }); S.cap(0.4, "Red line: its path"); S.go(1.2, 0, 1); S.go(1.75, 0, 0); S.stab(2.05, -PI / 2); S.cap(2.05, "Stab the segments as it passes"); } },
    { n: "Coil", z: 3, ph: "brutal", v: 1.5, w: 20, c: [280, 290], dur: 3.6, t: "Circles around you, closing in, then bites the middle. Its body blocks swimming, but stabs go through it.", run(S) { const f = levi(S, { st: "coil", t: 3.1, cx: S.X(0), cy: S.Y(0), ca: 0 }); place(f, S.X(130), S.Y(0), PI / 2); S.me(0, 0); S.cap(0.5, "The circle is closing"); S.at(2.7, () => { const s = weakLeft(f).sort((a, b) => hypot(a.x - P.x, a.y - P.y) - hypot(b.x - P.x, b.y - P.y))[0]; P.a = atan2(s.y - P.y, s.x - P.x); dash(); }); S.cap(2.7, "Dash through its body"); } },
    { n: "Barrage", z: 3, ph: "brutal", v: 1.5, w: 20, c: [280, 300], dur: 3.2, t: "Every segment that still glows takes turns shooting at you. The more segments you break, the fewer directions it shoots from.", run(S) { const f = levi(S, { st: "spit", t: 1.7, shot: 0 }); place(f, S.X(90), S.Y(-55), 0.2); S.me(-20, 45); S.cap(0.6, "Shots from every glowing segment"); S.go(1.2, -1, 0); S.go(2.2, 1, 0); S.go(3.2, 0, 0); } },
    { n: "Head", z: 3, ph: "brutal", v: 1.5, w: 20, c: [280, 300], dur: 4.4, t: "Once every segment is broken it no longer sleeps, and its head can finally be hurt. Attack after its charge goes by.", run(S) { const f = levi(S, { st: "stun", t: 9 }); for (const s of f.segs) s.hp = 0; f.hp = 20; place(f, S.X(20), S.Y(0), PI); S.me(-100, 0); S.cap(0.3, "All segments are dark"); [0.9, 1.6, 2.3, 3].forEach((t) => { S.at(t - 0.02, () => { P.ch = 2; }); S.stab(t, f); }); S.cap(1, "Now the head"); } }] },
};
const one = (k) => (l) => ({ [k]: l });
const SKILL = {
  paruh: { z: 0, dur: 3.4, run(S) { S.me(-115, 0); line(S, "piranha", [-50, 8, 26, 44].map((x) => x + 0)); S.stab(0.9, 0); S.cap(0.4, "One stab goes this far"); } },
  sirip: { z: 0, dur: 2.9, run(S) { race(S); S.cap(0.4, "White shadow: without the talent"); } },
  napas: { z: 0, dur: 4.4, run(S) { S.me(-70, 25); P.ch = 2 + S.l; const A = [-0.35, 2.9, -0.35, 2.9, -0.35]; for (let i = 0; i < 2 + S.l; i++) { S.stab(0.8 + i * 0.36, A[i]); S.at(0.79 + i * 0.36, () => { P.re = 0; }); } S.cap(0.4, `${2 + S.l} stabs in a row`); } },
  kulit: { z: 0, dur: 3.6, hp: 1, run(S) { S.me(0, 0); P.maxHp = 4; P.hp = 1; S.cap(0.3, "Before you take it"); for (let i = 0; i < S.l; i++) S.at(1 + i * 0.6, () => { P.maxHp++; P.hp = min(P.maxHp, P.hp + 2); pop("+1", P.x, P.y - 22, "huruf_red", 2); burst(P.x, P.y, 8, 70); }); S.cap(1, "One more heart, two healed"); } },
  pusaran: { z: 0, dur: 3.4, run(S) { S.me(-85, 0); [[25, 26], [40, -30], [-2, -31], [30, 44], [52, 20], [-8, 46], [62, -22], [20, -54]].forEach(([x, y]) => S.foe("piranha", x, y, { hold: 1, a: random() * TAU })); S.stab(1, 0); S.cap(0.5, "Watch the end of the stab"); } },
  petir: { z: 0, dur: 4, run(S) { S.me(-85, 0); S.foe("piranha", -25, 0, { hold: 1, a: PI }); [[22, -26], [30, 12], [8, 40]].forEach(([x, y]) => S.foe("piranha", x, y, { a: PI, hp: 2, hold: 1 })); S.stab(0.7, 0); S.cap(0.8, "Stunned for a moment, can't attack"); } },
  racun: { z: 0, dur: 4.2, run(S) { S.me(-85, 0); [[-45, 16.8], [-20, -16.8], [5, 16.8]].forEach(([x, y]) => S.foe("piranha", x, y, { hold: 1, a: PI })); S.stab(0.8, 0); S.cap(0.9, "Enemies in the cloud slowly take damage"); } },
  ganda: { z: 0, dur: 3.6, run(S) { S.me(-85, 20); P.ch = 1; const A = [-0.4, 0.5, 2.7], gap = S.l === 2 ? 0.62 : 0.28; for (let i = 0; i < (S.l > 2 ? 3 : 2); i++) { S.stab(0.9 + i * gap, A[i]); S.at(0.89 + i * gap, () => { P.re = 0; }); } S.cap(0.4, "One charge left"); S.cap(1.1, S.l === 2 ? "Even a bit late is still free" : "The chained stab is free"); } },
  gelembung: { z: 0, dur: 5, hp: 1, run(S) { S.me(0, 0); P.shield = [0, 1, 1, 2][S.l]; const hit = (t, x) => { S.at(t - 0.4, () => { const f = S.foe("piranha", x, 0, { hold: 1, a: x > 0 ? PI : 0 }); S.D.hit = f; }); S.at(t, () => { const f = S.D.hit; f.hold = 0; f.st = "wind"; f.t = 0.25; }); S.at(t + 0.75, () => { S.D.hit.hold = 1; S.D.hit.x = S.X(x); }); }; hit(0.7, 58); if (S.l > 2) hit(3, -58); S.cap(0.4, "No heart lost"); if (S.l > 1) S.cap(1.2, "Popping blasts nearby enemies"); } },
  dahaga: { z: 0, dur: 3.4, hp: 1, run(S) { S.me(-75, 0); P.maxHp = 5; P.hp = 2; const need = 17 - 2 * S.l; G.combo = need - 1; G.comboT = 5; S.foe("piranha", 0, 0, { hold: 1, a: PI }); S.cap(0.4, `Combo is at ${need - 1}`); S.stab(1, 0); S.cap(1.2, `Combo ${need}: one heart back`); } },
  remora: { z: 0, dur: 5.6, run(S) { S.me(0, 0); [[70, -20], [-65, 30], [30, 55]].forEach(([x, y]) => S.foe("piranha", x, y, { hold: 1, a: random() * TAU })); S.at(0.5, () => P.pals.forEach((p, i) => { p.t = i * 0.4; })); S.cap(0.5, "Takes two bites to kill"); } },
  penjaga: { z: 0, dur: 5.6, run(S) { S.me(0, 0); P.guardT = 1; [[34, -14], [-32, 20], [52, 30]].forEach(([x, y]) => S.foe("piranha", x, y, { hold: 1, a: random() * TAU })); S.at(S.l > 1 ? 2.1 : 3, () => { for (const y of [-12, 4]) G.shots.push({ x: S.X(-105), y: S.Y(y), vx: 80, vy: 0, t: 0 }); }); S.cap(0.4, "Shocks whatever gets too close"); S.cap(S.l > 1 ? 2.3 : 3.2, "Clears ink too"); } },
  taring: { z: 1, dur: 3.6, hp: 1, run(S) { P.maxHp = P.hp = 3; S.me(-80, 0); const f = S.foe("viper", 0, 0, { hold: 1, a: PI, hp: 2 }); S.cap(0.4, "Vipers usually take two stabs"); S.stab(1.1, f); S.cap(1.3, "One stab kills, but one heart less"); } },
  lapar: { z: 0, dur: 3.6, run(S) { G.ups.napas = 2; S.me(-80, 0); P.ch = 1; S.foe("piranha", 0, 0, { hold: 1, a: PI }); S.cap(0.4, "One charge left"); S.stab(1.1, 0); S.cap(1.3, "Fully refilled"); } },
  mata: { z: 2, dur: 4.4, run(S) { S.me(0, 0); G.ups = {}; S.cap(0.3, "Normal light"); S.at(1.9, () => { G.ups = { mata: 1 }; }); S.cap(1.9, "With Trench eye"); } },
  panas: { z: 0, dur: 2.7, run(S) { race(S); S.cap(0.4, "White shadow: without the curse"); } },
};
const ENTRY = { ...FOEBOOK, ...BOSSBOOK };

// ---- halaman buku: satu lembar terbuka = satu musuh, bos, atau talent
const FACE = { buntal: 4, ubur: 0, kepiting: 4, leviathan: 1, sungut_raksasa: 4, belut: 0 };
const SWIM = { ubur: 6, martil: 6, martil_merah: 6, raksasa: 6, leviathan: 1 }; // jumlah frame renang, selain ini 4
function iconOf(c, k, f = FACE[k] || 0) { const s = CELL[k], x = c.getContext("2d"); if (c.width !== s) c.width = c.height = s; x.clearRect(0, 0, s, s); x.imageSmoothingEnabled = false; x.drawImage(IMG[k], f * s, k === "ubur" ? 0 : 14 * s, s, s, 0, 0, s, s); }
const SHELF = [["Enemies", Object.keys(FOEBOOK)], ["Bosses", Object.keys(BOSSBOOK)], ["Talents", ["paruh", "napas", "pusaran", "petir", "racun", "ganda", "sirip", "kulit", "gelembung", "dahaga", "remora", "penjaga", "taring", "lapar", "mata", "panas"]]];
const has = (k) => BUKA_SEMUA || (SKILL[k] ? BOOK["t:" + k + ":1"] : BOOK["m:" + k]);
const parts = (k) => (SKILL[k] ? (UPS[k][3] ? [1] : [1, 2, 3]).map((i) => "t:" + k + ":" + i) : BOSSBOOK[k] ? BOSSBOOK[k].clips.map((_, i) => `b:${k}:${i}`) : ["m:" + k]);
const isNew = (k) => BOOK["m:" + k] === 1 || parts(k).some((id) => BOOK[id] === 1);
const news = () => SHELF.flatMap((s) => s[1]).filter((k) => has(k) && isNew(k)).length;
function badge() { const n = news(); $("bookNew").hidden = !n; $("bookNew").textContent = n + " new"; }
// zona, kecepatan renang, kecepatan serang, akibat selain luka, darah kalau berbeda dari daftar FOE
const INFO = {
  piranha: ["Reef", 62, 205], ubur: ["Reef", 46, 0, "Its shock goes through your stab"], cumi: ["Reef", 46, 96, "Attacks from afar"], buntal: ["Reef", 36, 0, "Spiky when puffed up"],
  viper: ["Twilight Sea", 74, 300, "Almost invisible in the dark"], sungut: ["Midnight", 74, 290, "Half your light for 5 seconds"], belut: ["Midnight", 58, 138, "Lose every stab charge"],
  mutan: ["Trench", 80, 270, "Lunges 2 to 3 times"], kerangka: ["Trench", 112, 295, "Rises once more"], kepiting: ["Trench", 58, 0, "Swim slower for 2.6 seconds"],
  martil: ["Reef, wave 5", 66, 285, "Stunned for about 2 seconds", 0, "2 hearts when charging"], raksasa: ["Twilight Sea, wave 10", 58, 285, "Makes the sea darker", 0, "2 hearts when charging"], martil_merah: ["Endless tide", 66, 285, "Always three charges", 61, "2 hearts when charging"],
  sungut_raksasa: ["Midnight, wave 15", 50, 285, "Turns off all light", 0, "2 hearts, also when swallowing"], leviathan: ["Trench, wave 20", 165, 372, "Five segments, then the head", 64, "Head 2 hearts, body 1"],
};
const d3 = (x) => [x, x, x];
const TABLE = {
  paruh: [["Range", "+17%", "+35%", "+52%"], ["Width", "+19%", "+37%", "+56%"]], sirip: [["Speed", "+13%", "+26%", "+39%"]], napas: [["Charges", 3, 4, 5], ["Refill", "+12%", "+24%", "+36%"]],
  kulit: [["Max hearts", "+1", "+2", "+3"], ["Heals", ...d3(2)]], pusaran: [["Reach", 35, 46, 57], ["Damage", ...d3(1)]], petir: [["Enemies stunned", 1, 2, 3], ["Duration", ...d3("1.4s")], ["Damage", ...d3("0.5")], ["Cooldown", ...d3("1.2s")]],
  racun: [["Cloud time", "1.3s", "2.2s", "2.2s"], ["Cloud size", 15, 15, 20], ["Damage", ...d3("0.5")]], ganda: [["Free stabs", "1x", "1x", "2x"], ["Window", "0.35s", "0.55s", "0.55s"]], gelembung: [["Blocks", 1, 1, 2], ["Blast", "tidak", "ya", "ya"]],
  dahaga: [["Combo per heart", 15, 13, 11]], remora: [["Remoras", 1, 2, 3], ["Bite damage", ...d3("0.5")], ["Cooldown", ...d3("3.4s")]], penjaga: [["Shock cooldown", "2.8s", "1.9s", "1.9s"], ["Reach", 48, 48, 66], ["Damage", ...d3("0.5")]],
};
const PRICE = { taring: ["Double stab damage", "One less max heart"], lapar: ["Kills refill every charge", "Pearls don't refill"], mata: ["Light reaches 20% farther", "Enemies 8% faster"], panas: ["Swim 25% faster", "Half the safe time after a hit"] };

let leaves = [], at = 0, clipNo = 0, turning = false, bookOpen = false;
const nameOf = (k) => (SKILL[k] ? UPS[k][0] : ENTRY[k].name), clipOpen = (k, i) => BUKA_SEMUA || !(BOSSBOOK[k] || SKILL[k]) || BOOK[parts(k)[i]];
const bar = (v, m) => { const n = v ? max(1, round(v / m * 10)) : 0; return `<i class="bar">${"<b></b>".repeat(n)}${"<s></s>".repeat(10 - n)}</i>`; };
const cellBtn = (k) => has(k) ? `<button data-k="${k}">${SKILL[k] ? icon(k) : `<canvas data-i="${k}"></canvas>`}<span>${nameOf(k)}</span>${isNew(k) ? "<em>New</em>" : ""}</button>` : `<button disabled><i class="q">?</i><span>Not met yet</span></button>`;
const listPage = (title, keys, cols) => `<h3>${title}</h3><div class="grid" style="--n:${cols}">${keys.map(cellBtn).join("")}</div>`;
const tales = (title, L) => `<h3>${title}</h3><div class="tales">${L.map((c) => (SEEN[c] || BUKA_CERITA || c === "awal" ? `<button data-t="${c}"><b>${STORY[c].name}</b><span>${STORY[c].panels[0].s}</span><u>${SEEN[c] ? "Replay" : "Play"}</u></button>` : `<button disabled><b>Not revealed yet</b><span>${{ senja: "Found in the Twilight Sea.", malam: "Found in Midnight.", palung: "Found in the Trench.", tamat: "Found at the end of the Trench." }[c]}</span></button>`)).join("")}</div>`;
function leftPage(k) {
  if (k === "#3") return mePage(); if (k === "#4") return lenPage(1);
  if (k === "#0") return listPage(`Enemies <small>${SHELF[0][1].filter(has).length} of 10</small>`, SHELF[0][1], 4);
  if (k === "#2") return tales("Story", CHAPTERS.slice(0, 3));
  if (k === "#1") return listPage("Stab talents", SHELF[2][1].slice(0, 6), 3);
  if (SKILL[k]) {
    const T = TABLE[k]; return `<h3>${nameOf(k)}</h3><p class="sub">${UPS[k][1]}</p><div class="art">${icon(k)}</div>` + (T ? `<table><tr><th></th>${[1, 2, 3].map((l) => `<th data-l="${l - 1}">Lv. ${l}</th>`).join("")}</tr>${T.map(([n, ...v]) => `<tr><td>${n}</td>${v.map((x, i) => `<td data-l="${i}">${clipOpen(k, i) ? x : "?"}</td>`).join("")}</tr>`).join("")}</table>` : `<dl><dt>Gain</dt><dd>${PRICE[k][0]}</dd><dt>Cost</dt><dd>${PRICE[k][1]}</dd></dl>`);
  }
  const [zone, swim, hit, eff, hp, luka] = INFO[k], F = FOE[k], boss = BOSSBOOK[k], H = hp || F.hp;
  return `<h3>${nameOf(k)}</h3><p class="sub">${zone}</p><div class="art"><canvas data-i="${k}" class="live"></canvas></div><dl><dt>Health</dt><dd>${bar(H, boss ? 80 : 8)}${H}</dd><dt>Damage</dt><dd>${luka || "1 heart"}</dd><dt>Swim</dt><dd>${bar(swim, 372)}${swim}</dd><dt>Attack</dt><dd>${hit ? bar(hit, 372) + hit : "Stays in place"}</dd><dt>Points</dt><dd>${F.pts.toLocaleString("en-US")}</dd>${eff ? `<dt>Special</dt><dd>${eff}</dd>` : ""}</dl>`;
}
function rightPage(k) {
  if (k === "#3") return lenPage(0); if (k === "#4") return lenPage(2);
  if (k === "#0") return listPage(`Bosses <small>${SHELF[1][1].filter(has).length} of 5</small>`, SHELF[1][1], 3);
  if (k === "#2") return tales("&nbsp;", CHAPTERS.slice(3));
  if (k === "#1") return listPage("Other talents", SHELF[2][1].slice(6), 4);
  const skill = SKILL[k], n = parts(k).length, m = skill || BOSSBOOK[k] ? n : ENTRY[k].clips.length, lab = (i) => (clipOpen(k, i) ? (skill ? (UPS[k][3] ? "Curse" : "Level " + (i + 1)) : ENTRY[k].clips[i].n) : "Locked");
  return `<div class="say"><div class="chips">${Array.from({ length: m }, (_, i) => `<button data-c="${i}" aria-pressed="${i === clipNo}" ${clipOpen(k, i) ? "" : "disabled"}>${lab(i)}</button>`).join("")}</div><p>${clipOpen(k, clipNo) ? (skill ? UPS[k][2][clipNo] + "." : ENTRY[k].clips[clipNo].t) : ENTRY[k].tip}</p></div><div class="slot"><button class="play"><svg viewBox="0 0 12 12"><path d="M3 1h2v1h2v1h2v1h1v4H9v1H7v1H5v1H3z"/></svg>Watch clip</button></div>`;
}
function fill(el, html) {
  el.innerHTML = '<div class="in">' + html + "</div>"; for (const c of el.querySelectorAll("canvas[data-i]")) iconOf(c, c.dataset.i);
  for (const b of el.querySelectorAll("[data-l]")) b.classList.toggle("on", +b.dataset.l === clipNo);
}
const FILMBOX = $("filmbox"); FILMBOX.remove(); // dipasang ke halaman hanya saat klip dibuka
function stopFilm() { DEMO = null; FILMBOX.classList.remove("big"); FILMBOX.remove(); }
// klip diperbesar memenuhi layar, lalu kembali ke halamannya
const ZOOMB = FILMBOX.querySelector("#filmZ"), TITLE = FILMBOX.querySelector("#filmT");
function zoomFilm(big = !FILMBOX.classList.contains("big")) {
  if (!DEMO || turning) return; const a = FILMBOX.getBoundingClientRect(), k = leaves[at], slot = $("pr").querySelector(".slot"); if (!slot) return;
  FILMBOX.classList.toggle("big", big); (big ? $("book") : slot).append(FILMBOX); ZOOMB.textContent = big ? "Shrink" : "Enlarge"; TITLE.textContent = `${nameOf(k)}: ${SKILL[k] ? (UPS[k][3] ? "kutukan" : "level " + (clipNo + 1)) : ENTRY[k].clips[clipNo].n.toLowerCase()}`;
  if (!calm) { const b = FILMBOX.getBoundingClientRect(), r = ST.rot ? a.height / b.height : a.width / b.width; FILMBOX.animate([{ transform: `scale(${r})`, opacity: 0.4 }, { transform: "scale(1)", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.8,.3,1)" }); }
}
ZOOMB.onclick = (e) => { e.stopPropagation(); zoomFilm(); };
function playFilm() {
  const k = leaves[at], skill = SKILL[k]; if (!clipOpen(k, clipNo)) return;
  const clip = skill ? { ...skill, ups: skill.ups || one(k) } : ENTRY[k].clips[clipNo], slot = $("pr").querySelector(".slot"), was = FILMBOX.parentNode === slot;
  slot.append(FILMBOX); FILMB.textContent = "Pause"; demoStart(clip, clipNo + 1);
  if (!was && !calm) FILMBOX.animate([{ clipPath: "inset(49% 0 49% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 320, easing: "cubic-bezier(.2,.8,.3,1)" });
}
function mark() { const k = leaves[at]; if (k[0] !== "#") { let ch = 0; for (const id of [parts(k)[clipNo], "m:" + k]) if (BOOK[id] === 1) { BOOK[id] = 2; ch = 1; } if (ch) keep(); } }
function settle() {
  const k = leaves[at]; fill($("pl"), leftPage(k)); fill($("pr"), rightPage(k)); mark();
  if (k === "#3" && MAIN.lihat !== lenN()) { MAIN.lihat = lenN(); keepMain(); }
  $("pv").hidden = at === 0; $("nx").hidden = at === leaves.length - 1; $("folio").textContent = at + 1 + " / " + leaves.length;
  const s = k === "#0" ? 0 : k === "#1" ? 2 : k === "#2" ? 3 : k === "#3" || k === "#4" ? 4 : SHELF.findIndex((x) => x[1].includes(k)); [...$("marks").querySelectorAll("[data-m]")].forEach((b) => b.setAttribute("aria-pressed", +b.dataset.m === s));
}
function paper() { if (!calm) { const h = AU.hush; AU.hush = false; hiss(0.22, 2600, 900, 0.18); AU.hush = h; } }
function turn(to) {
  if (turning || to === at || to < 0 || to >= leaves.length) return; stopFilm(); const old = leaves[at], k = leaves[to], fwd = to > at; at = to; const c0 = clipNo; clipNo = 0;
  if (calm) return settle();
  turning = true; paper(); const F = $("flap"), a = F.children[0], b = F.children[1];
  const oldL = leftPage(old), newL = leftPage(k), newR = rightPage(k); clipNo = c0; const oldR = rightPage(old); clipNo = 0;
  fill(a, fwd ? oldR : newR); fill(b, fwd ? newL : oldL); if (fwd) fill($("pr"), newR); else fill($("pl"), newL);
  F.hidden = false; const an = F.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }], { duration: 560, easing: "cubic-bezier(.45,.05,.35,1)", direction: fwd ? "normal" : "reverse", fill: "both" });
  const done = () => { if (!turning) return; turning = false; F.hidden = true; an.cancel(); if (G.mode === "book") settle(); }; an.onfinish = done; setTimeout(done, 750);
}
function cover(open, after) {
  const T = $("tome"), C = $("cover"); C.hidden = false; $("pl").style.visibility = "hidden"; T.classList.add("shut"); if (calm) { finish(); return; }
  turning = true; paper(); const o = { duration: open ? 900 : 480, easing: "cubic-bezier(.5,0,.25,1)", fill: "both", delay: open ? 260 : 0, direction: open ? "normal" : "reverse" };
  const x = C.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }], o), y = T.animate([{ transform: "translateX(-25%)" }, { transform: "translateX(0)" }], o); x.onfinish = finish; setTimeout(finish, o.duration + o.delay + 250);
  let ended = false; function finish() { if (ended) return; ended = true; turning = false; x?.cancel(); y?.cancel(); if (open) { C.hidden = true; $("pl").style.visibility = ""; T.classList.remove("shut"); } after?.(); }
}
function openBook() { G.mode = "book"; show("book"); leaves = ["#0", ...SHELF[0][1].filter(has), ...SHELF[1][1].filter(has), "#1", ...SHELF[2][1].filter(has), "#2", "#3", "#4"]; at = 0; clipNo = 0; settle(); cover(true); }
function closeBook() { if (turning) return; stopFilm(); cover(false, menu); }
const back = () => (leaves[at][0] === "#" ? closeBook() : turn(SKILL[leaves[at]] ? leaves.indexOf("#1") : 0));
$("tome").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || turning) return;
  if (b.dataset.l0) { lenPick = b.dataset.l0; settle(); $("tome").querySelector(`[data-l0="${lenPick}"]`)?.focus({ preventScroll: true }); } else if ("nama" in b.dataset) askName(settle); else if (b.dataset.t) tell(b.dataset.t, () => { G.mode = "book"; show("book"); settle(); }, true); else if (b.dataset.k) turn(leaves.indexOf(b.dataset.k)); else if (b.classList.contains("play")) playFilm();
  else if (b.dataset.c) { const on = FILMBOX.isConnected; clipNo = +b.dataset.c; const s = $("pr").querySelector(".say"), t = document.createElement("div"); t.innerHTML = rightPage(leaves[at]); s.innerHTML = t.firstChild.innerHTML; for (const x of $("pl").querySelectorAll("[data-l]")) x.classList.toggle("on", +x.dataset.l === clipNo); mark(); if (on) playFilm(); }
});
$("pv").onclick = () => turn(at - 1); $("nx").onclick = () => turn(at + 1); $("bookX").onclick = closeBook; $("bookO").onclick = () => { audio(); openBook(); };
for (const b of $("marks").querySelectorAll("[data-m]")) b.onclick = () => { const m = +b.dataset.m; turn(m === 4 ? leaves.indexOf("#3") : m === 3 ? leaves.indexOf("#2") : m === 2 ? leaves.indexOf("#1") : m === 0 ? 0 : leaves.indexOf(SHELF[1][1].find(has) || "#0")); };
FILMB.onclick = FILM.onclick = () => { if (!DEMO) return; DEMO.paused = !DEMO.paused; FILMB.textContent = DEMO.paused ? "Play" : "Pause"; };
function liveArt() { if (turning) return; const c = $("pl").querySelector(".live"); if (c) { const k = c.dataset.i, n = SWIM[k] || 4; iconOf(c, k, n < 2 ? (floor(performance.now() / 700) % 2) : floor(performance.now() / 130) % n); } }

// ---------------------------------------------------------------- cerita: "Cahaya yang ditelan"
// Tiap bab diputar sekali saat pertama kali sampai, lalu bisa diputar ulang dari Buku laut.
let SEEN = {}; try { SEEN = JSON.parse(localStorage.getItem("todak.cerita")) || {}; } catch {}
const TALE = { ch: null, i: 0, t: 0, n: 0, after: null, sfx: 0 };
// ---- alat gambar adegan
const spr = (n, f, a, x, y, k = 1, im = IMG[n]) => { const s = CELL[n]; g.drawImage(im, f * s, (n === "ubur" || n === "induk" || n === "umpan" || n === "jantung" ? 0 : dirOf(a)) * s, s, s, round(x - s * k / 2), round(y - s * k / 2), s * k, s * k); };
const swim = (n, t, sp = 7) => floor(t * sp) % (SWIM[n] || 4);
const lit = (x, y, r, col = "255,214,238", a = 0.5) => { const im = lightImg(r, col); g.globalCompositeOperation = "lighter"; g.globalAlpha = a; g.drawImage(im, round(x - im.width / 2), round(y - im.height / 2)); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; };
const veil = (c, a) => { if (a <= 0) return; g.globalAlpha = min(1, a); g.fillStyle = c; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; };
function place0(n, cx, cy) { g.drawImage(IMG[n], clamp(round(VW / 2 - cx), min(0, VW - AW), max(0, VW - AW)), clamp(round(VH * 0.42 - cy), min(0, VH - AH), max(0, VH - AH))); }
function rays(x, y, t, a = 0.1) { g.globalCompositeOperation = "lighter"; g.fillStyle = "#ffe9f6"; for (let i = 0; i < 10; i++) { const b = i / 10 * TAU + t * 0.12; g.globalAlpha = a * (0.6 + 0.4 * sin(t * 1.4 + i * 2)); g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(b) * 260, y + sin(b) * 260); g.lineTo(x + cos(b + 0.17) * 260, y + sin(b + 0.17) * 260); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
function shoal(x, y, t, R, list) { list.forEach((n, i) => { const b = t * 0.5 + i / list.length * TAU, r = R * (1 + 0.12 * sin(t + i * 2)), X = x + cos(b) * r * 1.5, Y = y + sin(b) * r * 0.72, a = atan2(cos(b) * 0.72, -sin(b) * 1.5); g.globalAlpha = 0.28; spr(n, swim(n, t + i), a, X + 4, Y + 8, 1, SHADOW[n]); g.globalAlpha = 1; spr(n, swim(n, t + i), a, X, Y); }); }
function motes(t, n, up, col) { for (let i = 0; i < n; i++) { const k = (t * (0.05 + (i % 7) * 0.012) + i * 0.618) % 1, x = ((i * 0.377) % 1) * VW + 8 * sin(t + i), y = up ? VH * (1.05 - k * 1.1) : VH * (k * 1.1 - 0.05); g.globalAlpha = min(1, 4 * k * (1 - k) * 1.3); if (col) { g.fillStyle = col; g.fillRect(round(x), round(y), 2, 2); } else cell(IMG.benda, 16, ITEM.gel + i % 2, 0, x, y); } g.globalAlpha = 1; }
function serpent(x, y, a, t, k, lit = 5, open = 0) { let px = x, py = y, b = a + PI; const S = []; for (let i = 0; i < 17; i++) { b += 0.13 * sin(t * 1.4 - i * 0.55); px += cos(b) * (i ? 23 : 34) * k; py += sin(b) * (i ? 23 : 34) * k; S.push([px, py, b + PI]); } for (let i = 16; i >= 0; i--) { const [X, Y, d] = S[i]; if (i === 16) spr("ekor", 0, d, X, Y, k); else { const w = LWEAK.indexOf(i); spr("ruas", w < 0 ? 0 : w < lit ? 1 : 2, d, X, Y, k); } } for (const [w, i] of LWEAK.entries()) if (w < lit) litAt(S[i], k); spr("leviathan", open, a, x, y, k); }
const litAt = ([x, y], k) => lit(x, y, 34 * k, "150,220,80", 0.3);
const box = () => VH * 0.4; // garis tengah gambar, di atas kotak teks

const STORY = {
  awal: { name: "The swallowed light", panels: [
    { mu: "tenang", s: "Long ago, this reef had a light of its own.", d(t) { place0("arena_siang", 288, 216); const y = box(); rays(VW / 2, y, t, 0.13); lit(VW / 2, y, 116, "255,214,238", 0.45); spr("induk", floor(t * 4) % 4, 0, VW / 2, y + 2 * sin(t)); motes(t, 16, true); } },
    { mu: "tenang", s: "The Mother Pearl. While she shone, the sea was calm and all fish lived in peace.", d(t) { place0("arena_siang", 288, 216); const y = box(); rays(VW / 2, y, t, 0.1); shoal(VW / 2, y, t, 74, ["piranha", "buntal", "ubur", "todak", "cumi", "piranha", "ubur"]); lit(VW / 2, y, 100, "255,214,238", 0.4); spr("induk", floor(t * 4) % 4, 0, VW / 2, y + 2 * sin(t)); } },
    { mu: "gelap", roar: 0.9, s: "Then one night, something rose from the sea floor and swallowed her.", d(t) { place0("arena_siang", 288, 216); veil("#04061a", 0.72); const y = box(), k = min(1, t / 2.6), x = VW * 1.25 - VW * 0.98 * k * k * (3 - 2 * k), eaten = x < VW / 2 + 22; if (!eaten) { lit(VW / 2, y, 90, "255,214,238", 0.5); spr("induk", floor(t * 4) % 4, 0, VW / 2, y); } serpent(x, y, PI, t, 1.5, eaten ? 5 : 0, eaten ? 0 : 2); veil("#04061a", eaten ? min(0.45, (t - 1.6) * 0.4) : 0); } },
    { mu: "gelap", s: "Her light went out. One by one, the fish forgot who their friends were.", d(t) { place0("arena_siang", 288, 216); veil("#04061a", 0.86); const y = box(); [["piranha", -120, -20, 0.3], ["piranha", 96, 26, 3.4], ["cumi", -40, 34, 5.6], ["buntal", 40, -36, 2.4], ["piranha", 168, -30, 2.8], ["cumi", -178, 32, 0.2], ["viper", 0, 2, 3.1]].forEach(([n, x, dy, a], i) => { const on = clamp(t * 1.2 - i * 0.35, 0, 1), jx = sin(t * 9 + i * 3) > 0.8 ? 1 : 0; g.globalAlpha = 0.34 * on; spr(n, swim(n, t + i, 4), a, VW / 2 + x + jx, y + dy); g.globalAlpha = on; spr(n, swim(n, t + i, 4), a, VW / 2 + x + jx, y + dy, 1, IMG[n + "_nyala"]); g.globalAlpha = 1; }); } },
    { mu: "tekad", s: "Everyone swam away from the dark. Only one swordfish swam down.", d(t) { g.fillStyle = "#0a2a4a"; g.fillRect(0, 0, VW, VH); for (let i = 0; i < 9; i++) { g.fillStyle = ["#0f4468", "#0d3b5e", "#0b3354", "#0a2b4a", "#08233f", "#071c35", "#05152a", "#040f20", "#030a18"][i]; g.fillRect(0, round(VH * i / 9), VW, Math.ceil(VH / 9) + 1); } const x = VW / 2 + 12 * sin(t * 0.8), y = box() - 34 + min(40, t * 12); lit(VW / 2, VH * 1.02, 90, "255,214,238", 0.25 + 0.1 * sin(t * 2)); motes(t * 3, 34, true); g.globalAlpha = 0.4; for (let i = 0; i < 5; i++) spr("piranha", swim("piranha", t + i, 9), -PI / 2 + 0.25 * sin(i), VW * (0.16 + i * 0.17), VH * 0.5 - (t * 46 + i * 37) % (VH * 0.9)); g.globalAlpha = 1; lit(x, y, 58, "184,230,255", 0.22); spr("todak", swim("todak", t, 11), PI / 2, x, y, 2); } },
  ] },
  senja: { name: "The first shard", panels: [
    { mu: "gelap", s: "This hammerhead once guarded the gate of the reef. It was the first to fight, and the first to forget.", d(t) { place0("arena_siang", 288, 216); veil("#04061a", 0.42); const y = box(); g.globalAlpha = 0.3; spr("martil", 0, 0.5, VW / 2 + 8, y + 18, 2, SHADOW.martil); g.globalAlpha = 1; spr("martil", floor(t * 1.5) % 6, 0.5, VW / 2, y + 3 * sin(t), 2); } },
    { mu: "tekad", s: "A shard of pearl is stuck between its teeth. Still warm, and still pulling downward.", d(t) { place0("arena_siang", 288, 216); veil("#04061a", 0.62); const x = VW / 2, y = box() - 22 + min(46, t * 9), k = 3; lit(x, y, 84, "255,214,238", 0.45 + 0.12 * sin(t * 3)); g.drawImage(IMG.serpih, round(x - 7 * k), round(y - 7 * k), 14 * k, 14 * k); motes(t, 18, false, "#ffd6ee"); spr("todak", swim("todak", t, 6), 0.35, x - 84, box() + 4 * sin(t * 1.3), 2); } },
  ] },
  malam: { name: "The broken bills", panels: [
    { mu: "gelap", s: "Behind the shipwreck, the swordfish found broken bills. Dozens of them.", d(t) { place0("arena_senja", 292, 216); veil("#04061a", 0.35); const y = box(); [[-104, 30, 1], [-56, 52, 1], [18, 38, 1], [76, 24, 1], [118, 50, 1], [-150, 54, 1], [46, 62, 1]].forEach(([x, dy, k], i) => { g.save(); g.translate(round(VW / 2 + x), round(y + dy)); g.rotate([0.3, -0.5, 0.1, 0.9, -0.2, 0.6, -0.8][i]); g.drawImage(IMG.patah, -23, -7); g.restore(); }); lit(VW / 2 - 20, y, 92, "184,230,255", 0.16); spr("todak", swim("todak", t, 5), 0.5, VW / 2 - 24, y - 22 + 3 * sin(t), 2); } },
    { mu: "tekad", s: "This isn't the first swordfish to dive. But it is the first to come this far.", d(t) { g.fillStyle = "#07040f"; g.fillRect(0, 0, VW, VH); const y = box(); motes(t, 22, true); for (let i = 0; i < 6; i++) { g.globalAlpha = 0.13 + 0.06 * sin(t * 1.5 + i); spr("todak", swim("todak", t + i * 0.3, 7), 0, VW / 2 - 130 + (i % 3) * 62 - (i > 2 ? 30 : 0), y + (i < 3 ? -34 : 34) + 4 * sin(t + i), 1, WHITE.dash); } g.globalAlpha = 1; lit(VW / 2 + 60, y, 66, "184,230,255", 0.22); spr("todak", swim("todak", t, 9), 0, VW / 2 + 60, y + 3 * sin(t * 1.4), 2); } },
  ] },
  palung: { name: "The old guardian", panels: [
    { mu: "gelap", s: "The giant angler stole light because it was afraid of the dark. Its lure fades slowly, pointing down.", d(t) { g.fillStyle = "#05030a"; g.fillRect(0, 0, VW, VH); const y = box(), f = clamp(1.15 - t * 0.16, 0.12, 1); g.globalAlpha = 0.18 + 0.4 * f; spr("sungut_raksasa", floor(t * 2) % 4, 2.6, VW / 2 + 60, y - 6, 1.5); g.globalAlpha = 1; const x = VW / 2 - 56, Y = y + 8 + min(26, t * 6); lit(x, Y, 74, "95,242,224", 0.5 * f); g.globalAlpha = f; spr("umpan", floor(t * 6) % 4, 0, x, Y, 2); g.globalAlpha = 1; } },
    { mu: "gelap", s: "The bones on the trench floor belong to Old Whale, guardian of the sea before the swordfish. He too came down looking for the light. He never came back up.", d(t) { place0("arena_palung", 288, 196); veil("#030205", 0.5); const y = box(), x = VW / 2 - 96 + min(70, t * 11); lit(x + 12, y - 34, 96, "184,230,255", 0.2); motes(t, 14, false, "#8a7a86"); spr("todak", swim("todak", t, 5), 0.45, x, y - 36 + 2 * sin(t)); } },
    { mu: "tekad", s: "And far ahead, something very large is breathing slowly. Inside its body, something glows.", d(t) { g.fillStyle = "#030205"; g.fillRect(0, 0, VW, VH); const y = box(), S = []; for (let i = 0; i < 26; i++) S.push([VW * 1.06 - i * 24, y - 8 + 26 * sin(i * 0.42 + 0.6) + 2 * sin(t + i * 0.3)]); g.globalAlpha = 0.16; S.forEach(([X, Y]) => spr("ruas", 0, PI, X, Y, 1.3)); g.globalAlpha = 1; [3, 8, 13, 18].forEach((i, k) => { const a = 0.35 + 0.35 * sin(t * 1.2 - k * 0.7); lit(S[i][0], S[i][1], 60, "150,220,80", max(0.08, a * 0.7)); g.globalAlpha = max(0.15, a); spr("ruas", 1, PI, S[i][0], S[i][1], 1.3, IMG.ruas_nyala); g.globalAlpha = 1; }); } },
  ] },
  tamat: { name: "Tide", panels: [
    { mu: "akhir", s: "Leviathan didn't swallow the light out of hunger. For a thousand years it had lived without ever seeing anything.", d(t) { g.fillStyle = "#07050c"; g.fillRect(0, 0, VW, VH); motes(t, 16, false, "#8a7a86"); serpent(VW * 0.7, box(), 0.25, t * 0.25, 1.3, max(0, 5 - floor(t / 0.9)), 0); } },
    { mu: "akhir", s: "The Mother Pearl burst into thousands of grains. This time, no one owns her alone.", d(t) { g.fillStyle = "#050716"; g.fillRect(0, 0, VW, VH); const x = VW / 2, y = box(); if (t < 1.1) { const j = t * 3; lit(x, y, 80 + t * 40, "255,214,238", 0.5 + t * 0.4); spr("induk", floor(t * 12) % 4, 0, x + rnd(-j, j), y + rnd(-j, j)); } else { const u = t - 1.1; for (let i = 0; i < 150; i++) { const b = i * 2.39996, r = (18 + (i * 37 % 100) * 2.6) * (1 - Math.exp(-u * 1.1)), X = x + cos(b + u * 0.05) * r * 1.3, Y = y + sin(b + u * 0.05) * r - u * 3; if (i % 9 === 0) cell(IMG.benda, 16, ITEM.mutiara + floor(t * 6 + i) % 4, 0, X, Y); else { g.fillStyle = i % 3 ? "#ffd6ee" : "#ffffff"; const s = i % 4 ? 2 : 3; g.fillRect(round(X), round(Y), s, s); } } lit(x, y, 120, "255,214,238", 0.35); veil("#ffffff", 1 - u * 1.8); } } },
    { mu: "akhir", s: "Since that night, the tide carries grains of light across the whole sea. And as long as the tide rises and falls, the swordfish helps guard it.", d(t) { place0("arena_siang", 288, 216); const y = box(); motes(t * 1.4, 46, true, "#ffffff"); motes(t, 12, true); shoal(VW / 2, y, t * 0.8, 66, ["piranha", "ubur", "buntal", "cumi", "piranha", "ubur"]); lit(VW / 2, y, 90, "255,240,200", 0.25); g.globalAlpha = 0.28; spr("todak", swim("todak", t, 8), -0.3, VW / 2 + 8, y + 14, 2, SHADOW.todak); g.globalAlpha = 1; spr("todak", swim("todak", t, 8), -0.3, VW / 2, y + 3 * sin(t), 2); } },
  ] },
};
const CHAPTERS = Object.keys(STORY), BAB = { 1: "senja", 2: "malam", 3: "palung" };
function tell(ch, after, again) {
  if (SEEN[ch] && !again) return after();
  Object.assign(TALE, { ch, again, i: 0, t: 0, n: 0, after, sfx: 0 }); G.mode = "story"; TOAST.length = 0; show("tale"); $("taleN").textContent = STORY[ch].name; $("taleP").textContent = "";
}
const panel = () => STORY[TALE.ch].panels[TALE.i];
function endTale() { const f = TALE.after; if (!TALE.ch) return; if (!TALE.again || TALE.ch === "awal") SEEN[TALE.ch] = 1; try { localStorage.setItem("todak.cerita", JSON.stringify(SEEN)); } catch {} TALE.ch = null; TALE.after = null; f(); }
function nextPanel() { if (!TALE.ch) return; const s = panel().s; if (TALE.n < s.length) { TALE.n = s.length; $("taleP").textContent = s; return; } if (TALE.i + 1 < STORY[TALE.ch].panels.length) { TALE.i++; TALE.t = 0; TALE.n = 0; TALE.sfx = 0; $("taleP").textContent = ""; } else { if (!G.selam) MAIN.bab[TALE.ch] = 1; reach(); keepMain(); endTale(); } }
function drawTale(dt) {
  const p = panel(), was = floor(TALE.n); TALE.t += dt; G.t += dt; if (TALE.t > 0.35) TALE.n = min(p.s.length, TALE.n + dt * 34); if (floor(TALE.n) !== was) $("taleP").textContent = p.s.slice(0, floor(TALE.n));
  if (p.roar && !TALE.sfx && TALE.t > p.roar) { TALE.sfx = 1; SFX.roar(); }
  $("taleGo").style.visibility = TALE.n >= p.s.length ? "visible" : "hidden"; g.globalAlpha = 1; p.d(TALE.t); veil("#050716", 1 - TALE.t / 0.5);
}
$("tale").addEventListener("click", (e) => { audio(); if (e.target.id === "taleX") endTale(); else nextPanel(); });

// ---------------------------------------------------------------- pemain dan lencana
// Semua disimpan di browser ini saja (localStorage), tanpa server. Nama bukan akun: tidak ikut pindah perangkat.
let MAIN = { nama: "", asked: 0, len: {}, lihat: 0, kill: 0, bos: 0, crab: 0, mati: 0, dt: 0, combo: 0, deep: 0, tw: 0, bab: {} };
try { MAIN = { ...MAIN, ...JSON.parse(localStorage.getItem("todak.main")) }; } catch {}
const keepMain = () => { try { localStorage.setItem("todak.main", JSON.stringify(MAIN)); } catch {} };
const metMobs = () => SHELF[0][1].concat(SHELF[1][1]).filter((k) => BOOK["m:" + k]).length;
// urutan sama dengan lembar sprites/lencana.png: nama, syarat, [kemajuan, target], rahasia
const LEN = {
  tetes: ["First drop", "Finish one wave."],
  martil: ["Gatebreaker", "Defeat the Hammerhead."],
  raksasa: ["Tentacle cutter", "Defeat the Giant squid."],
  sungut: ["Lights off", "Defeat the Giant angler."],
  levi: ["Lightbringer", "Defeat Leviathan."],
  utuh: ["One breath", "Defeat Leviathan in one run from the Reef."],
  tide10: ["With the flow", "Clear 10 Endless tide waves in one run.", [() => MAIN.tw, 10]],
  tide25: ["Tidekeeper", "Clear 25 Endless tide waves in one run.", [() => MAIN.tw, 25]],
  kill100: ["Red bill", "Defeat 100 enemies.", [() => MAIN.kill, 100]],
  kill1000: ["Terror of the sea", "Defeat 1,000 enemies.", [() => MAIN.kill, 1000]],
  combo10: ["Skewer", "Reach a 10 combo.", [() => MAIN.combo, 10]],
  combo20: ["Jumbo skewer", "Reach a 20 combo.", [() => MAIN.combo, 20]],
  crab: ["From behind", "Defeat 10 crabs.", [() => MAIN.crab, 10]],
  umpan: ["Not fooled", "Stab the Giant angler's real lure without stabbing a fake one first."],
  bom: ["Pool shark", "Defeat 3 enemies with one pufferfish."],
  merah: ["Seeing red", "Defeat the Red hammerhead in Endless tide."],
  senyap: ["Silent fins", "Break every heart in the Trench without being spotted."],
  licin: ["Slippery", "Clear a boss wave without losing a heart."],
  tanduk: ["By a scale", "Defeat a boss with one heart left.", null, 1],
  gelap: ["Friend of the dark", "Carry two curses at once.", null, 1],
  jurus: ["One-trick fish", "Raise one talent to level 3."],
  buku: ["Bookworm", "Meet every enemy and boss.", [metMobs, 15]],
  cerita: ["Good listener", "Watch every story chapter to the end.", [() => Object.keys(MAIN.bab).length, 5]],
  mati: ["Fish food", "Go down 10 times.", [() => MAIN.mati, 10], 1],
};
const LENK = Object.keys(LEN), lenN = () => LENK.filter((k) => MAIN.len[k]).length;
const medal = (k) => `<span class="med${MAIN.len[k] ? "" : LEN[k][3] ? " off sec" : " off"}" style="background-position:${LENK.indexOf(k) / (LENK.length - 1) * 100}% 0"></span>`;
const GELAR = [[0, "Little swordfish"], [3, "Reef swimmer"], [7, "Twilight hunter"], [12, "Midnight diver"], [18, "Trench dweller"], [24, "Guardian of the sea"]], gelar = (n = lenN()) => GELAR.filter((x) => x[0] <= n).pop()[1];
const MEDALQ = []; let medalT = 0;
function award(k) {
  if (DEMO || MAIN.len[k]) return; const old = gelar(); MAIN.len[k] = Date.now(); keepMain(); (G.medals ||= []).push(k); MEDALQ.push([k, gelar() !== old ? gelar() : ""]);
}
const reach = () => { for (const k of LENK) { const c = LEN[k][2]; if (c && !MAIN.len[k] && c[0]() >= c[1]) award(k); } };
// kabar lencana baru: tampil di atas layar apa pun, satu per satu
function medals(dt) {
  medalT -= dt; if (medalT > 0) return; const el = $("medal"), q = MEDALQ.shift(); if (!q) { el.hidden = true; return; }
  el.classList.toggle("pesan", !!q.t); if (q.t) { el.classList.remove("mini"); el.innerHTML = `<b>${q.t}</b><i>${q.p}</i>`; el.hidden = false; medalT = 6; return; }
  const [k, naik] = q; el.innerHTML = `${medal(k)}<small>New medal</small><b>${LEN[k][0]}</b><i>${naik ? "New title: " + naik : LEN[k][1]}</i>`; el.hidden = false; const mini = G.mode === "play" && G.foes.length > 0; el.classList.toggle("mini", mini); medalT = mini ? 2.6 : 3.6; // di tengah pertarungan cukup kecil supaya musuh tetap terlihat
  if (!calm) el.animate([{ transform: "translate(-50%,-130%)" }, { transform: "translate(-50%,0)" }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1)" });
  [587.3, 740, 880, 1174.7].forEach((f, i) => tone(f, f, i > 2 ? 0.5 : 0.12, "triangle", 0.16, i * 0.09));
}
// ---- pencatat, dipanggil dari alur permainan
function tally(f) {
  if (DEMO || G.tut || G.mode !== "play") return; MAIN.kill++; if (f.k === "kepiting") MAIN.crab++; if (G.combo > MAIN.combo) MAIN.combo = G.combo;
  if (isBoss(f)) { MAIN.bos++; award({ martil: "martil", raksasa: "raksasa", sungut_raksasa: "sungut", leviathan: "levi", martil_merah: "merah" }[f.k]); if (f.k === "leviathan" && !G.tide && G.from === 0) award("utuh"); }
  reach();
}
function struck(f, o) { if (!DEMO && !G.foes.includes(o)) { f.got = (f.got || 0) + 1; if (f.got > 2) award("bom"); } }
function cleared() {
  if (DEMO) return; award("tetes"); if (eff(G.wave) % 5 === 0) { if (!G.luka) award("licin"); if (P.hp === 1) award("tanduk"); }
  if (G.tide && !G.selam) { G.tw = (G.tw || 0) + 1; MAIN.tw = max(MAIN.tw, G.tw); } reach(); keepMain();
}
// pemain lama: bos yang jelas sudah kalah dan buku yang sudah terisi langsung dihitung
function catchUp() { ["martil", "raksasa", "sungut", "levi"].forEach((k, i) => { if (ZB.open > i) award(k); }); if (ZB.open > 0) award("tetes"); for (const z of [0, 1, 2, 3]) if (ZB.open >= z) MAIN.deep = max(MAIN.deep, z ? depthOf(z * 5) : 0); reach(); G.medals = []; }

// ---- nama
const cleanName = (s) => s.normalize("NFC").replace(/[^\p{L}\p{N} _.-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 12);
let whoBack = null;
function askName(after) { whoBack = after || null; $("whoI").value = MAIN.nama; $("whoX").textContent = MAIN.nama ? "Cancel" : "Maybe later"; $("who").hidden = false; if (!touchUI) $("whoI").focus({ preventScroll: true }); }
function whoDone(save) { if (save) { const n = cleanName($("whoI").value); if (!n) { $("whoE").textContent = "Type something first, at least one letter or number."; return; } MAIN.nama = n; } $("whoE").textContent = ""; MAIN.asked = 1; keepMain(); $("whoI").blur(); $("who").hidden = true; audio(); drawMe(); resize(); const f = whoBack; whoBack = null; f?.(); }
$("who").addEventListener("submit", (e) => { e.preventDefault(); whoDone(true); }); $("whoX").onclick = () => whoDone(false);
function drawMe() {
  const got = LENK.filter((k) => MAIN.len[k]).sort((a, b) => MAIN.len[b] - MAIN.len[a]), n = got.length, baru = new Set(got.slice(0, max(0, n - MAIN.lihat)));
  $("me").innerHTML = `<span class="siapa"><b>${MAIN.nama || "Enter name"}</b><small>${gelar()}</small><small>${n}/${LENK.length} medals</small>${SB.deep ? `<small>Best score ${angka(SB.best)}</small><small>Deepest ${angka(SB.deep)} m</small>` : G.best ? `<small>Record ${angka(G.best)}</small>` : ""}</span><span class="rak">${LENK.map((k) => (baru.has(k) ? medal(k).replace('class="med', 'class="baru med') : medal(k))).join("")}</span>${baru.size ? `<em>${baru.size} new</em>` : ""}`;
}
$("me").onclick = () => { audio(); if (!MAIN.nama) return askName(); openBook(); at = leaves.indexOf("#3"); settle(); };

// ---- halaman di Buku laut
let lenPick = null;
const lama = (s) => (s < 60 ? "Under a minute" : s < 3600 ? floor(s / 60) + " min" : floor(s / 3600) + " h " + floor(s % 3600 / 60) + " min"), angka = (n) => n.toLocaleString("en-US");
const GROUP = [["Journey", 0], ["Hunt", 8], ["Style", 16]];
function lenPage(i) {
  const [title, from] = GROUP[i], L = LENK.slice(from, from + 8), k = L.includes(lenPick) ? lenPick : L.find((x) => !MAIN.len[x]) || L[0], [name, how, prog, secret] = LEN[k], got = MAIN.len[k], hid = secret && !got;
  return `<h3>${title} <small>${L.filter((x) => MAIN.len[x]).length} of 8</small></h3><div class="lens">${L.map((x) => `<button data-l0="${x}" aria-label="${LEN[x][3] && !MAIN.len[x] ? "Secret medal" : LEN[x][0]}" aria-pressed="${x === k}">${medal(x)}</button>`).join("")}</div><div class="det"><b>${hid ? "Secret" : name}</b><p>${hid ? "You'll see how once you earn it." : how}</p><p class="sub">${got ? "Earned " + new Date(got).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }) : prog && !hid ? `<span class="prog"><u style="width:${min(100, prog[0]() / prog[1] * 100)}%"></u></span>${angka(min(prog[0](), prog[1]))} of ${angka(prog[1])}` : "Not earned yet"}</p></div>`;
}
const mePage = () => `<h3>${MAIN.nama || "No name"}</h3><p class="sub">${gelar()}</p><dl class="stat"><dt class="x">Medals</dt><dd class="x">${lenN()} of ${LENK.length}</dd><dt>Play time</dt><dd>${lama(MAIN.dt)}</dd><dt>Enemies defeated</dt><dd>${angka(MAIN.kill)}</dd><dt>Bosses defeated</dt><dd>${angka(MAIN.bos)}</dd><dt>Best combo</dt><dd>${MAIN.combo}</dd><dt>Deepest</dt><dd>${angka(MAIN.deep)} meters</dd><dt class="x">Best score</dt><dd class="x">${angka(PORTAL ? SB.best : G.best)}</dd>${PORTAL ? "" : `<dt class="x">Endless tide</dt><dd class="x">${TB.wave ? "Wave " + TB.wave : "Never"}</dd>`}<dt class="x">Went down</dt><dd class="x">${angka(MAIN.mati)} times</dd></dl><div class="chips"><button data-nama>${MAIN.nama ? "Change name" : "Enter name"}</button></div>`;

// ---------------------------------------------------------------- latihan singkat
// Tiga langkah sebelum gelombang pertama: berenang, menusuk, mengenai musuh. Tiap langkah selesai kalau benar-benar dilakukan.
const KOTAK = (s, k) => `<span class="key${k ? " " + k : ""}">${s}</span>`;
const TUT = [
  { t: "Swim", hp: "Hold a finger anywhere, then drag.", kb: "Use W A S D or the arrow keys.", gHp: `<span class="stik"><span></span></span>`, gKb: `<span class="wasd">${KOTAK("W", "u") + KOTAK("A", "l") + KOTAK("S", "d") + KOTAK("D", "r")}</span>` },
  { t: "Stab twice", hp: "Press the Stab button. You dash straight where your body is facing.", kb: "Press Space. You dash straight where your body is facing. A mouse click dashes to the cursor.", gHp: `<span class="bulat">Stab</span>`, gKb: KOTAK("Space", "sp") },
  { t: "Hit an enemy", hp: "Point your bill at the piranha, then stab. Defeated enemies refill your stabs.", gHp: "<canvas></canvas>" },
];
function startTut() {
  setStage(0); Object.assign(G, { wave: 1, queue: [], marks: [], foes: [], shots: [], gems: [], tent: [], lures: [], hearts: [], ph: null, clearT: 0, black: 0, out: 0, banner: null, save: null, from: 0 }); P.ch = maxCh();
  G.tut = { s: 0, n: 0, x: P.x, y: P.y, ui: null, end: 0 }; show(null); drawTut();
}
function drawTut() {
  const T = G.tut || G.hint, S = TUT[T.s]; T.ui = touchUI; $("tutG").innerHTML = touchUI ? S.gHp : S.gKb || S.gHp; $("tutT").textContent = (G.hint && T.s === 1 ? "Stab" : S.t); $("tutP").textContent = touchUI ? S.hp : S.kb || S.hp;
  $("tutN").innerHTML = TUT.map((_, i) => `<span class="${i < T.s ? "ok" : i === T.s ? "kini" : ""}"></span>`).join(""); $("dash").classList.toggle("ajak", T.s === 1); const c = $("tutG").querySelector("canvas"); if (c) iconOf(c, "piranha");
}
function tutor(dt) {
  const T = G.tut; P.inv = max(P.inv, 0.2);
  if (T.end) { T.end -= dt; if (T.end <= 0) endTut(); return; }
  if (T.ui !== touchUI) drawTut();
  if (T.s === 0) { for (const k of "uldr") $("tutG").querySelector(".key." + k)?.classList.toggle("on", !!keys[k]); if (hypot(IN.x, IN.y) > 0.2) T.n += hypot(P.x - T.x, P.y - T.y); T.x = P.x; T.y = P.y; if (T.n > 150) nextTut(); }
  else if (T.s === 1) { if (T.n > 1 && P.dash <= 0) nextTut(); }
  else if (!G.foes.length) { SFX.heal(); G.banner = { s: "READY!", t: 1.1 }; $("tut").hidden = true; T.end = 1.1; }
}
function nextTut() {
  const T = G.tut; T.s++; T.n = 0; SFX.pearl(); drawTut();
  if (T.s === 2) { let q, best = 1e9; for (let i = 0; i < 90; i++) { const c = spot(75), l = hypot(c[0] - P.x, c[1] - P.y), d = hypot(c[0] - AW / 2, c[1] - AH / 2) + (l > 125 ? 500 + l : 0); if (d < best) { best = d; q = c; } } const f = spawn("piranha", ...q); f.hold = 1; f.a = atan2(P.y - f.y, P.x - f.x); burst(f.x, f.y, 10, 70); P.ch = maxCh(); }
}
function endTut() { if (!G.tut) return; G.tut = null; MAIN.tut = 1; keepMain(); $("dash").classList.remove("ajak"); resetPlayer(); Object.assign(G, { foes: [], gems: [], score: 0, combo: 0, pearls: 0 }); show(null); startWave(1); pals(); }
// Versi portal: petunjuk yang sama, tapi sambil main. Satu piranha diam menunggu; begitu dia kena, gelombang pertama langsung jalan.
function startHint() {
  G.hint = { s: 0, n: 0, x: P.x, y: P.y, ui: null, q: G.queue.slice(1) }; G.queue = []; G.banner = null;
  const f = spawn("piranha", P.x + 130, P.y); f.hold = 1; f.a = PI; show(null); drawTut();
}
function hinter(dt) {
  const T = G.hint, to = (s) => { if (s > T.s) { T.s = s; SFX.pearl(); drawTut(); } }; if (P.dead) return; P.inv = max(P.inv, 0.2); if (T.ui !== touchUI) drawTut();
  if (T.s === 0) { for (const k of "uldr") $("tutG").querySelector(".key." + k)?.classList.toggle("on", !!keys[k]); if (hypot(IN.x, IN.y) > 0.2) T.n += hypot(P.x - T.x, P.y - T.y); T.x = P.x; T.y = P.y; if (T.n > 45) to(1); }
  if (P.dash > 0) T.d = 1; else if (T.d) to(2);
  if (!G.foes.length) endHint();
}
function endHint() { const T = G.hint; if (!T) return; G.hint = null; MAIN.tut = 1; keepMain(); for (const f of G.foes) f.hold = 0; G.queue = T.q; G.spawnT = 0.5; P.inv = max(P.inv, 0.8); G.banner = { s: "WATCH OUT!", t: 1.2 }; $("dash").classList.remove("ajak"); show(null); }
$("tutX").onclick = () => { audio(); G.hint ? endHint() : endTut(); };
$("tutO").onclick = () => { audio(); autoFull(); MAIN.tut = 0; G.from = 0; PORTAL ? selam() : newGame(); };

// ---------------------------------------------------------------- layar penuh
// Browser hanya mengizinkan layar penuh setelah ada sentuhan. Di HP, sentuhan itu diambil dari layar pembuka,
// supaya layar sudah penuh dan rebah sebelum nama ditanyakan. Di laptop, dari klik pertama di mana saja.
const root = document.documentElement, FSOK = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const HP = matchMedia("(pointer:coarse)").matches, STAND = navigator.standalone === true || matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches, IPHONE = /iPhone|iPod/.test(navigator.userAgent), FSBTN = !STAND && (FSOK || HP) && !(PORTAL && !TOPWIN);
let fsOff = false, fsSelf = false, fsWhy = "", fsWait = null, INST = null; try { fsOff = !HP && localStorage.getItem("todak.layar") === "0"; } catch {}
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
async function tryFull() {
  const req = root.requestFullscreen || root.webkitRequestFullscreen; if (!FSOK || !req) { fsWhy = TOPWIN ? "not supported" : "inside another page"; return false; }
  try { await req.call(root, { navigationUI: "hide" }); } catch { try { await req.call(root); } catch (e) { fsWhy = e.message || "ditolak"; return false; } }
  try { await screen.orientation.lock("landscape"); } catch {}
  resize(); return true;
}
function goFull() { if (isFull()) return Promise.resolve(true); return fsWait ||= tryFull().finally(() => { fsWait = null; }); }
function autoFull() { if (PORTAL && !(HP && TOPWIN)) return; if (!fsOff && !STAND) return goFull(); }
const drawFull = () => { const on = isFull(); $("full").innerHTML = `<svg viewBox="0 0 12 12"><path d="${on ? "M3 1h2v4H1V3h2zM7 1h2v2h2v2H7zM1 7h4v4H3V9H1zM7 7h4v2H9v2H7z" : "M1 1h4v2H3v2H1zM7 1h4v4H9V3H7zM1 7h2v2h2v2H1zM9 7h2v4H7V9h2z"}"/></svg>`; $("full").setAttribute("aria-label", on ? "Exit fullscreen" : "Fullscreen"); };
$("full").onclick = async () => {
  audio(); $("full").blur(); const on = isFull(); fsOff = on; if (!HP) try { localStorage.setItem("todak.layar", on ? "0" : "1"); } catch {}
  if (on) { fsSelf = true; (document.exitFullscreen || document.webkitExitFullscreen).call(document); } else if (!(await goFull())) showPasang();
};
// keluar lewat Esc atau gestur: jeda, dan jangan dipaksa penuh lagi sampai halaman dibuka ulang
for (const n of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(n, () => { drawFull(); resize(); if (!isFull()) { if (!fsSelf) { if (!document.hidden) fsOff = true; pause(); } fsSelf = false; } });
// kolom nama dilewati supaya papan ketik tidak terganggu
addEventListener("click", (e) => { if (!PORTAL && !HP && !isFull() && !e.target.closest?.("#full, input, label")) autoFull(); }, true);

// ---- kalau tetap tidak bisa: katakan sebabnya dan jalan keluarnya
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); INST = e; $("pasangB").hidden = false; });
$("pasangB").onclick = async () => { const p = INST; INST = null; $("pasangB").hidden = true; try { await p?.prompt(); } catch {} };
function showPasang() {
  $("pasangI").hidden = !IPHONE; $("pasangA").hidden = IPHONE; $("pasangB").hidden = !INST;
  $("pasangW").innerHTML = !TOPWIN ? "Swordfin is running inside another page or app, so it can't go fullscreen. Open the site directly in <b>Chrome</b>." : !FSOK ? "This browser has no fullscreen. If you opened it from WhatsApp or Instagram, open the address in <b>Chrome</b>." : "The browser refused fullscreen. Try the fullscreen button in the top right corner.";
  $("pasangD").textContent = `Info: ${fsWhy || "-"}, ${/(SamsungBrowser|CriOS|FxiOS|Firefox|OPR|Edg\w*|Chrome|Version)\/\d+/.exec(navigator.userAgent)?.[0] || "another browser"}${/; wv\)/.test(navigator.userAgent) ? ", inside an app" : ""}`; $("pasang").hidden = false;
}
let nextUp = null;
$("pasangX").onclick = () => { $("pasang").hidden = true; try { localStorage.setItem("todak.pasang", fsWhy); } catch {} const f = nextUp; nextUp = null; f?.(); };

// ---- layar pembuka di HP
let OPEN = !HP || PORTAL; // versi portal tidak punya layar pembuka
function opening() { if (OPEN) return; $("mulai").hidden = false; }
async function begin() {
  if (OPEN) return; OPEN = true; audio(); $("mulai").classList.add("pergi"); const ok = STAND || (await Promise.race([goFull(), new Promise((f) => setTimeout(() => f(isFull()), 1500))])); $("mulai").hidden = true;
  let seen = null; try { seen = localStorage.getItem("todak.pasang"); } catch {} const ask = () => { if (!MAIN.asked) askName(); };
  if (!ok && seen !== fsWhy) { nextUp = ask; showPasang(); } else ask();
}
$("mulai").onclick = begin;
$("stage").classList.toggle("fs", FSBTN); drawFull();

const SPK = '<svg viewBox="0 0 12 12"><path d="M1 4h2V3h1V2h1V1h1v10H5v-1H4V9H3V8H1z', ON = 'M8 4h1v4H8zM10 2h1v8h-1z"/></svg>', OFF = 'M8 4h1v1h1v1H9v1H8zM11 4h1v1h-1v1h-1V5h1zM10 6h1v1h1v1h-1V7h-1z"/></svg>';
const drawMute = () => { $("mute").innerHTML = SPK + (AU.mute ? OFF : ON); $("mute").setAttribute("aria-pressed", AU.mute); };
function toggleMute() { AU.mute = !AU.mute; if (AU.out) AU.out.gain.value = AU.mute ? 0 : 0.5; try { localStorage.setItem("todak.mute", AU.mute ? "1" : "0"); } catch {} drawMute(); }
$("pause").innerHTML = '<svg viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>';
// sentuhan pertama menyalakan suara, bukan mematikannya
$("mute").onclick = () => { audio(); if (AU.fresh) AU.fresh = false; else toggleMute(); $("mute").blur(); }; $("pause").onclick = pause; $("resume").onclick = resume; $("quit").onclick = menu; $("start").onclick = () => { audio(); autoFull(); if (PORTAL) return SB.bebas ? tujuan() : SB.cp ? dariTitik() : selam(); tell("awal", () => { menu(); zones(); }); }; $("taleO").onclick = () => { audio(); if (PORTAL) return tell("awal", () => { menu(); zones(); }); if (BUKA_CERITA || CHAPTERS.some((c) => c !== "awal" && SEEN[c])) { openBook(); at = leaves.indexOf("#2"); settle(); } else tell("awal", menu, true); }; $("zonesX").onclick = () => show("menu");
const ZNAME = ["Reef", "Twilight Sea", "Midnight", "Trench", "Endless tide"], LOCK = '<svg viewBox="0 0 12 12"><path d="M3 5V3h1V2h1V1h2v1h1v1h1v2h1v6H2V5zM5 3v2h2V3zM5 7v2h2V7z" fill-rule="evenodd"/></svg>';
function zones() {
  for (const b of document.querySelectorAll("#zones [data-z]")) { const z = +b.dataset.z, open = z <= ZB.open; b.disabled = !open; b.querySelector(".lock").innerHTML = open ? "" : LOCK; b.querySelector(".info").textContent = open ? b.dataset.info : `Finish ${ZNAME[z - 1]} first`; b.querySelector("em").hidden = !(open && z > ZB.seen); }
  $("tideBest").textContent = ZB.open > 3 && TB.wave ? `Record: wave ${TB.wave}` : ""; show("zones");
}
function depart(z) { if (z > ZB.open) return; autoFull(); G.from = z; if (z > ZB.seen) { ZB.seen = z; saveZ(); } tell("awal", () => (z === 4 ? newGame(null, true) : z ? tell(BAB[z], () => skip(z)) : newGame())); }
for (const b of document.querySelectorAll("#zones [data-z]")) b.onclick = () => depart(+b.dataset.z); $("again").onclick = () => { if (!G.selam) return depart(G.from || 0); if (performance.now() - G.endAt > 500) { const T = titikKini(); G.harian ? harian() : T ? dariTitik(T) : selam(); } }; $("other").onclick = () => { const s = G.selam; menu(); if (!s) zones(); };

$("cont").onclick = () => { G.tide = true; G.from = 4; G.tides = [0, 1, 2, 3].map((z) => ({ z, mod: "tenang", a: 0 })); ZB.seen = 4; saveZ(); offer(); };
// ---- versi portal: mulai Selam, dan lanjut sekali setelah menonton iklan
function selam(arus = 0) { autoFull(); G.from = 0; newGame(null, true, true, "", arus); }
function harian() { autoFull(); G.from = 0; newGame(null, true, true, hariIni()); }
// catatan harian: tanggal terakhir main, berapa hari berturut-turut, dan hasil terbaik hari itu
const kemarin = (t) => new Date(Date.parse(t) - 864e5).toISOString().slice(0, 10);
function catatHarian(d) {
  const H = SB.hari, t = G.harian; SB.n++;
  if (!H || H.tgl !== t) SB.hari = { tgl: t, n: H && H.tgl === kemarin(t) ? H.n + 1 : 1, deep: 0, score: 0 };
  const K = SB.hari, rec = d > K.deep || (d === K.deep && G.score > K.score); if (rec) { K.deep = d; K.score = G.score; } saveS(); return { ...K, rec };
}
const ketHarian = () => { const H = SB.hari, t = hariIni(); return H?.tgl === t ? `best ${H.deep.toLocaleString("en-US")} m` : H?.tgl === kemarin(t) ? `${H.n} day streak` : "a new sea every day"; };
function dariTitik(T = SB.cp) { autoFull(); newGame({ ...T, ups: { ...T.ups }, tides: T.tides.map((t) => ({ ...t })) }); }
// setelah pernah tamat, Main menanyakan tujuannya dulu
function tujuan() { $("tCp").hidden = !SB.cp; if (SB.cp) $("tCp").innerHTML = `Continue<small>${namaTitik(SB.cp)}</small>`; $("tBebas").innerHTML = `Endless<small>${namaTitik(SB.bebas)}</small>` + stiker(); $("tArus").hidden = !SB.arus; $("tArus").innerHTML = `Riptide ${SB.arus}<small>faster and busier</small>`; show("tujuan"); }
// Tempat iklan. Tombolnya hilang selama `ada` bernilai salah, misalnya di masa uji coba portal. Kartu contoh tiga detik bisa dilihat dengan ?iklan; nanti isinya diganti panggilan SDK portal.
const IKLAN = { ada: () => /[?&]iklan/.test(location.search), tonton(selesai) { const el = $("iklan"); let n = 3; el.hidden = false; const tik = () => { if (!n) { el.hidden = true; return selesai(); } $("iklanN").textContent = n--; setTimeout(tik, 1000); }; tik(); } };
if (PORTAL) {
  $("lanjut").onclick = () => { const S = G.mati; if (!S || G.lanjut || !$("iklan").hidden || performance.now() - G.endAt < 500) return; audio(); IKLAN.tonton(() => { if (G.mode === "end" && G.mati === S) newGame({ ...S, hp: S.maxHp, score: G.score, lanjut: 1 }); }); };
  $("awal").onclick = () => { if (performance.now() - G.endAt > 500) { audio(); selam(); } }; $("awalM").onclick = $("tAwal").onclick = () => { audio(); selam(); }; $("tCp").onclick = () => { audio(); dariTitik(); }; $("tBebas").onclick = () => { audio(); dariTitik(SB.bebas); }; $("tX").onclick = () => show("menu"); $("tArus").onclick = () => { audio(); selam(SB.arus); }; $("harianM").onclick = () => { audio(); harian(); };
  if (HP && TOPWIN) addEventListener("pointerup", () => autoFull(), { once: true, capture: true });
}
// ---- papan peringkat. Alamat servernya dari <html data-papan>; tanpa itu semua tombolnya hilang. Skor hanya dikirim setelah pemain memilih ikut.
const PAPAN = PORTAL ? document.documentElement.dataset.papan || "" : "";
let papanKe = "harian";
const namaPapan = () => MAIN.nama || "Todak " + SB.pid.slice(0, 4).toUpperCase();
async function kirimPapan(papan, gel, skor) {
  if (!PAPAN || !SB.ikut) return; if (!SB.pid) { SB.pid = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, "0")).join(""); saveS(); }
  await fetch(PAPAN, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ papan, id: SB.pid, nama: namaPapan(), gel, skor }) });
}
function setorSkor() { SB.setor = { papan: G.harian || "endless", gel: G.wave, skor: G.score }; if (SB.ikut) kirimPapan(SB.setor.papan, SB.setor.gel, SB.setor.skor).catch(() => {}); }
async function bukaPapan(ke = papanKe) {
  papanKe = ke; const id = (x) => Number(x).toLocaleString("en-US"), L = $("papanL"); show("papan"); for (const b of document.querySelectorAll("#papan [data-p]")) b.setAttribute("aria-pressed", b.dataset.p === ke);
  $("papanI").hidden = !!SB.ikut; L.textContent = ""; $("papanP").textContent = "Loading the ranking..."; const minta = (bukaPapan.no = (bukaPapan.no || 0) + 1);
  try {
    const R = await fetch(`${PAPAN}?papan=${ke === "harian" ? hariIni() : "endless"}&id=${SB.ikut ? SB.pid : ""}`), D = await R.json(); if (!R.ok) throw 0; if (minta !== bukaPapan.no) return;
    const baris = (o, no) => { const li = document.createElement("li"); if (o.aku) li.className = "aku"; for (const x of [no, o.nama, id(o.dalam) + " m", id(o.skor)]) { const e = document.createElement("span"); e.textContent = x; li.append(e); } return li; };
    D.atas.forEach((o, i) => L.append(baris(o, i + 1))); if (D.aku && D.aku.no > D.atas.length) L.append(baris({ ...D.aku, aku: true }, D.aku.no));
    $("papanP").textContent = D.atas.length ? "" : "Nobody here yet. Be the first.";
  } catch { if (minta === bukaPapan.no) $("papanP").textContent = "Can't load the ranking. Try again in a moment."; }
}
// ---- pengaturan, dari halaman awal dan dari jeda. Ganti bahasa memuat ulang halaman, jadi hanya ada di halaman awal.
if (PORTAL) {
  let asal = "menu"; const en = document.documentElement.lang === "en", simpan = () => { try { localStorage.setItem("todak.atur", JSON.stringify(AT)); } catch {} };
  const gambar = () => {
    for (const b of document.querySelectorAll("#atur [data-k]")) { const n = AT[b.dataset.k], u = b.querySelector(".ukur"), [k, t] = b.querySelectorAll("button"); u.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? "isi" : ""}"></i>`).join(""); u.setAttribute("aria-label", n + "/5"); k.disabled = n < 1; t.disabled = n > 4; }
    for (const b of document.querySelectorAll("#atur [data-n]")) { const [k, v] = b.dataset.n.split(":"); b.setAttribute("aria-pressed", k === "bahasa" ? v === (en ? "en" : "id") : AT[k] === +v); }
    $("stage").classList.toggle("kiri", !!AT.kiri); $("aturT").hidden = !touchUI; $("aturG").hidden = calm; $("aturB").hidden = asal !== "menu";
  };
  const buka = (dari) => () => { audio(); asal = dari; gambar(); show("atur"); $("aturX").focus({ preventScroll: true }); };
  for (const b of document.querySelectorAll("#atur [data-k]")) for (const [i, x] of [...b.querySelectorAll("button")].entries()) x.onclick = () => {
    const k = b.dataset.k; AT[k] = clamp(AT[k] + (i ? 1 : -1), 0, 5); simpan(); if (AU[k]) AU[k].gain.value = keras(AT[k]); if (AU.mute && i) toggleMute(); if (k === "sfx") SFX.pearl(); gambar();
  };
  for (const b of document.querySelectorAll("#atur [data-n]")) b.onclick = () => { const [k, v] = b.dataset.n.split(":"); if (k === "bahasa") { if (v === (en ? "en" : "id")) return; try { localStorage.setItem("todak.bahasa", v); } catch {} return location.reload(); } AT[k] = +v; simpan(); gambar(); };
  $("aturS").hidden = false; $("aturM").onclick = buka("menu"); $("aturS").onclick = buka("stop"); $("aturX").onclick = () => { show(asal); $(asal === "stop" ? "resume" : "aturM").focus({ preventScroll: true }); }; gambar();
}
if (PORTAL) {
  let asal = "menu"; const buka = (dari) => () => { audio(); asal = dari; bukaPapan(dari === "end" ? (G.harian ? "harian" : "endless") : papanKe); };
  $("papanM").onclick = buka("menu"); $("papanE").onclick = buka("end"); $("papanX").onclick = () => show(asal); for (const b of document.querySelectorAll("#papan [data-p]")) b.onclick = () => bukaPapan(b.dataset.p);
  const ikut = async () => { SB.ikut = 1; saveS(); const S = SB.setor; try { if (S) await kirimPapan(S.papan, S.gel, S.skor); } catch {} bukaPapan(); };
  $("papanI").onclick = () => { audio(); MAIN.nama ? ikut() : askName(ikut); };
}
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); }); addEventListener("blur", () => { for (const k in keys) keys[k] = 0; });

// ---------------------------------------------------------------- perbarui
function update(dt) {
  G.t += dt;
  if (G.mode === "menu" && PORTAL && !DEMO) menuTodak(dt); else if (G.mode === "menu") { P.a = G.t * 0.5 + PI / 2; P.x = AW / 2 + cos(G.t * 0.5) * min(120, VW * 0.36); P.y = AH / 2 + sin(G.t * 0.5) * 84; P.swim += dt * 10; }
  G.red += ((G.ph === "brutal" ? 1 : 0) - G.red) * (1 - Math.exp(-dt * 3)); if (G.mode === "play" && !P.dead) palung(dt);
  G.jt = (G.jt + dt) % 4.7; if (G.jt >= 3 && G.jt - dt < 3 && G.mode === "play" && G.foes.some((f) => f.k === "ubur")) SFX.zap();
  G.black = max(0, G.black - dt); G.dim = (G.dim ?? 0) + ((G.black > 0 ? 1 : 0) - (G.dim ?? 0)) * (1 - Math.exp(-dt * 5));
  G.out += ((G.lures.length || G.boss?.hide ? 1 : 0) - G.out) * (1 - Math.exp(-dt * 6)); for (const u of G.lures) { u.t += dt; u.x += cos(u.s + G.t * 0.8) * 7 * dt; u.y += sin(u.s + G.t * 0.8) * 7 * dt; } G.lures = G.lures.filter((u) => !u.dead);
  if (G.mode === "play") { player(dt); if (G.mode !== "play") return; if (!DEMO) director(dt); watchBoss(); G.comboT -= dt; if (G.comboT <= 0) G.combo = 0; }
  G.sucker = G.foes.find((f) => (f.k === "belut" || f.k === "sungut_raksasa") && (f.st === "suck" || f.st === "wind")) || null; G.scare = G.sucker ? 0.8 : max(0, (G.scare || 0) - dt);
  for (const f of [...G.foes]) if (G.foes.includes(f)) foe(f, dt);
  if (G.mode === "play" && !P.dead) { tents(dt); helpers(dt); }
  if (mod() === "arus" && G.mode === "play" && G.ph !== "diam") { // menyeret semua yang tidak sedang melesat
    const a = tideOf(G.wave).a, vx = cos(a) * 30 * dt, vy = sin(a) * 30 * dt; if (P.dash <= 0 && !P.dead) { P.x += vx; P.y += vy; contain(P, 12); } for (const f of G.foes) if (!isBoss(f)) { f.x += vx; f.y += vy; } for (const p of G.gems) { p.x += vx; p.y += vy; }
    if (random() < dt * 26) bubble(CAM.x + rnd(-0.6, 0.6) * VW, CAM.y + rnd(-0.6, 0.6) * VH, cos(a) * 190, sin(a) * 190);
  }
  for (const s of G.shots) { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; if (!P.dead && hypot(s.x - P.x, s.y - P.y) < 9 && P.inv <= 0) { s.dead = 1; hurt(s.x, s.y); } if (rim(s.x, s.y) < 2 || s.t > 5) { s.dead = 1; burst(s.x, s.y, 3, 30); } }
  G.shots = G.shots.filter((s) => !s.dead);
  const mag = G.clearT > 0.2 ? 999 : 62;
  for (const p of G.gems) { p.t += dt; const dx = P.x - p.x, dy = P.y - p.y, l = hypot(dx, dy) || 1; if (p.t > 0.3 && l < mag && !P.dead) { p.vx += dx / l * 900 * dt; p.vy += dy / l * 900 * dt; if (mag > 900) { p.vx = dx / l * 420; p.vy = dy / l * 420; } } const k = Math.exp(-dt * 3.2); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; if (rim(p.x, p.y) < 14) contain(p, 14, false); if (l < 13 && p.t > 0.25 && !P.dead) { p.dead = 1; SFX.pearl(); gain(); } if (p.t > 14 && G.clearT === 0) p.dead = 1; }
  G.gems = G.gems.filter((p) => !p.dead);
}
function decor(dt) {
  for (const p of G.parts) { p.t += dt; const k = Math.exp(-dt * 3); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; } G.parts = G.parts.filter((p) => p.t < p.l);
  for (const p of G.pops) { p.t += dt; p.y -= dt * 22 * (1 - p.t); } G.pops = G.pops.filter((p) => p.t < 0.85);
  for (const p of G.fx) p.t += dt; G.fx = G.fx.filter((p) => p.t < (p.ghost ? 0.2 : p.ring ? 0.28 : 0.42));
  for (const b of G.bolts) b.t += dt; G.bolts = G.bolts.filter((b) => b.t < 0.16);
  G.shake = max(0, G.shake - dt * 26); G.flash = max(0, G.flash - dt); G.fade = max(0, G.fade - dt * 0.8); if (G.banner && (G.banner.t -= dt) <= 0) G.banner = null;
  const lead = G.mode === "menu" ? 0 : 26, ty = G.mode === "menu" ? AH / 2 : P.y + sin(P.a) * lead, tx = G.mode === "menu" ? AW / 2 : P.x + cos(P.a) * lead, k = 1 - Math.exp(-dt * 4.5);
  CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k;
}

// ---------------------------------------------------------------- gambar layar
function sprite(f) {
  const s = CELL[f.k], blink = f.fl > 0, W = blink ? WHITE : IMG; let col, row = dirOf(f.a), x = f.x, y = f.y;
  if (f.k === "ubur") { row = 0; col = f.st === "zap" ? 6 + floor(G.t * 14) % 3 : floor(((G.t * 3.4 + f.seed) / TAU * 6) % 6); if (f.st === "warn" && floor(G.t * 16) % 2) col = 6; }
  else if (f.k === "buntal") { if (f.st === "ball") row = dirOf(G.t * 14); col = f.st === "big" || f.st === "ball" ? 4 + (floor(G.t * 8) % 2) : f.st === "warn" ? (floor(G.t * 18) % 2 ? 4 : 0) : floor(f.swim) % 4; }
  else if (f.k === "piranha" || f.k === "viper") { col = f.st === "lunge" ? 4 : floor(f.swim) % 4; if (f.st === "wind") { x += floor(G.t * 40) % 2 ? 1 : -1; if (f.k === "viper") col = 4; } }
  else if (f.k === "cumi") col = f.st === "spit" ? 4 : f.st === "aim" ? (floor(G.t * 14) % 2 ? 4 : 0) : floor(f.swim) % 4;
  else if (f.k === "mutan") col = f.st === "tidur" ? 5 : f.st === "wind" || f.st === "lunge" ? 4 : floor(f.swim) % 4;
  else if (f.k === "kerangka") col = f.st === "wind" || f.st === "lunge" ? 4 : floor(f.swim) % 4;
  else if (f.k === "kepiting") col = f.st === "snap" || f.st === "stuck" ? 5 : f.st === "wind" ? 4 : floor(f.swim) % 4;
  else if (f.k === "leviathan") { col = f.open || 0; if (f.st === "aim") x += floor(G.t * 40) % 2 ? 2 : -2; }
  else if (f.k === "sungut") { col = f.st === "wind" || f.st === "lunge" ? 4 : floor(f.swim) % 4; if (f.st === "wind") x += floor(G.t * 40) % 2 ? 1 : -1; }
  else if (f.k === "belut" || f.k === "sungut_raksasa") { const o = f.st === "suck" || f.st === "wind" || f.st === "charge"; col = o ? 4 + floor(G.t * 10) % 2 : floor(f.swim) % 4; if (f.st === "wind" || f.st === "aim") x += floor(G.t * 40) % 2 ? 1 : -1; }
  else { col = floor(f.swim) % 6; if (f.st === "aim" || f.st === "swell") x += floor(G.t * 40) % 2 ? 1 : -1; }
  return [W[f.k], s, col, row, x, y];
}
// ---- cahaya: lingkaran bertingkat dengan tepi dither, supaya gelapnya tetap terasa piksel
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], LIGHT = {};
function lightImg(r, col = "255,255,255") {
  r = max(8, round(r / 4) * 4); const id = r + col; if (LIGHT[id]) return LIGHT[id];
  const c = document.createElement("canvas"); c.width = c.height = r * 2; const x = c.getContext("2d"), im = x.createImageData(r * 2, r * 2), [R, Gg, B] = col.split(",").map(Number);
  for (let j = 0; j < r * 2; j++) for (let i = 0; i < r * 2; i++) { const d = hypot(i + 0.5 - r, j + 0.5 - r) / r, a = clamp((1 - d) * 1.7, 0, 1), q = min(5, floor(a * 5 + (BAY[(j & 3) * 4 + (i & 3)] + 0.5) / 16)) / 5, k = (j * r * 2 + i) * 4; im.data[k] = R; im.data[k + 1] = Gg; im.data[k + 2] = B; im.data[k + 3] = q * 255; }
  x.putImageData(im, 0, 0); return LIGHT[id] = c;
}
const beatOf = () => max(0, sin(G.t * (5 + G.noise * 0.05))) ** 3;
const DK = document.createElement("canvas"), dk = DK.getContext("2d");
function darkness(ox, oy) {
  const z = ZONES[G.stage], R = G.red, base = max(max(z.dark, murky() ? 0.62 : 0) * (1 - R) + 0.38 * R, (G.dim || 0) * 0.6), o = G.out, A = max(base + (0.95 - base) * (G.dim || 0), 0.985 * o) * (DEMO ? 0.8 : 1); if (A < 0.02) return;
  if (DK.width !== VW || DK.height !== VH) { DK.width = VW; DK.height = VH; }
  dk.globalCompositeOperation = "source-over"; dk.globalAlpha = 1; dk.clearRect(0, 0, VW, VH); dk.fillStyle = `rgba(${round(4 + 66 * R)},${round(6 - 4 * R)},${round(26 - 14 * R)},${A})`; dk.fillRect(0, 0, VW, VH); dk.globalCompositeOperation = "destination-out";
  const L = [], put = (x, y, r, a = 1, tint) => { x = round(x - ox); y = round(y - oy); if (x < -r || y < -r || x > VW + r || y > VH + r) return; const im = lightImg(r), h = im.width / 2; dk.globalAlpha = a; dk.drawImage(im, x - h, y - h); if (tint) L.push([x, y, r, tint]); };
  put(P.x + cos(P.a) * 14, P.y + sin(P.a) * 14, lightR() * (1 - 0.5 * max(G.dim || 0, o)) * (P.dimT > 0 && random() < 0.12 ? 0.8 : 1));
  if (o < 0.9) for (const [x, y, k] of GLOW_SETS[G.stage]) { const [r, c] = GLOW_TYPE[k]; put(x, y, r + 4 * sin(G.t * 1.6 + x), 0.85 * (1 - o), o < 0.3 ? c : 0); }
  for (const u of G.lures) if (u.t > 0 && lureOn(u)) put(u.x, u.y, 34, 0.9, "95,242,224");
  for (const h of G.hearts) put(h.x, h.y, 40 + 9 * beatOf(), 0.95, "224,54,76");
  if (G.boss?.segs) for (const s of G.boss.segs) if (s.weak && s.hp > 0) put(s.x, s.y, 32 + 4 * sin(G.t * 3 + s.x), 0.9, "150,220,80"); else if (G.red > 0.3) put(s.x, s.y, 26, 0.5);
  for (const f of G.foes) if (f.st === "tidur" && f.k !== "leviathan") put(f.x, f.y, 24 + 3 * sin(G.t * 1.8 + f.seed), 0.5); else if (f.st === "stuck") put(f.x - cos(f.a) * 13, f.y - sin(f.a) * 13, 36, 0.95, "196,255,102"); else if (f.st === "ronda") put(f.x + cos(f.a) * 8, f.y + sin(f.a) * 8, 34, 0.8, "150,220,80"); else if (f.k === "ubur") put(f.x, f.y, f.st === "zap" ? 58 : 34, 0.9, f.st === "zap" ? "255,210,63" : "255,133,196"); else if (f.hide) continue; else if (isBoss(f)) put(f.x, f.y, f.k === "sungut_raksasa" ? 80 : 64, 0.6); else if (f.k === "sungut" && f.st === "idle" && !f.lamp) continue; else if (f.k === "sungut" && f.st === "idle") put(f.x + cos(f.a) * 21, f.y + sin(f.a) * 21, 14, 0.7); else if (f.k === "viper") put(f.x + cos(f.a) * 8, f.y + sin(f.a) * 8, f.st === "wind" ? 34 : 16, 0.8, f.st === "wind" ? "224,54,76" : 0); else put(f.x, f.y, 22, 0.55);
  for (const p of G.gems) put(p.x, p.y, 14, 0.7); for (const s of G.shots) put(s.x, s.y, 18, 0.8, "171,132,245"); for (const m of G.marks) put(m.x, m.y, 28, 0.8);
  for (const f of G.fx) if (f.ring) put(f.x, f.y, f.ring + 26, 0.8); else if (!f.ghost && f.t >= 0) put(f.x, f.y, 40, 0.8 * (1 - f.t / 0.42));
  for (const b of G.bolts) put((b.x + b.X) / 2, (b.y + b.Y) / 2, 44, 0.8); for (const t of G.tent) for (const [x, y] of tentPts(t).filter((_, i) => i % 4 === 0)) put(x, y, 26, 0.75);
  if (lvl("penjaga")) { const [x, y] = guard(); put(x, y, 30, 0.8, "95,242,224"); }
  g.drawImage(DK, ox, oy); g.globalCompositeOperation = "lighter"; for (const [x, y, r, c] of L) { const im = lightImg(r, c), h = im.width / 2; g.globalAlpha = 0.17; g.drawImage(im, x - h + ox, y - h + oy); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
}
// umpan asli berkedip dua kali cepat lalu diam; yang palsu menyala tetap
const lureOn = (u) => { if (!u.real) return true; const k = (G.t * 1.1) % 1; return !(k < 0.1 || (k > 0.2 && k < 0.3)); };
function zapLine(x0, y0, x1, y1, amp = 7, cols = ["#f08a24", "#ffd23f", "#ffffff"]) {
  const n = max(2, round(hypot(x1 - x0, y1 - y0) / 11)), nx = -(y1 - y0), ny = x1 - x0, l = hypot(nx, ny) || 1, pts = [];
  for (let i = 0; i <= n; i++) { const o = i && i < n ? rnd(-amp, amp) : 0; pts.push([x0 + (x1 - x0) * i / n + nx / l * o, y0 + (y1 - y0) * i / n + ny / l * o]); }
  cols.forEach((c, w) => { g.fillStyle = c; const s = 5 - w * 2; for (let i = 0; i < n; i++) { const [a, b] = pts[i], [d, e] = pts[i + 1], m = max(1, round(max(abs(d - a), abs(e - b)))); for (let k = 0; k <= m; k += w === 2 ? 1 : 2) g.fillRect(round(a + (d - a) * k / m - s / 2), round(b + (e - b) * k / m - s / 2), max(1, s), max(1, s)); } });
}
function lane(x0, y0, a, from, hot, col) {
  for (let i = 0; i < 26; i++) { const u = from + i * 15 + (G.t * 60) % 15, x = x0 + cos(a) * u, y = y0 + sin(a) * u; if (rim(x, y) < 0) { if (u > 60) break; continue; } for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const w = s * (3 + j * 4), b = -j * 3, X = round(x + cos(a) * b - sin(a) * w), Y = round(y + sin(a) * b + cos(a) * w); g.fillStyle = "#10203f"; g.fillRect(X - 1, Y - 1, 5, 6); g.fillStyle = hot ? "#ffffff" : col; g.fillRect(X, Y, 3, 3); } }
}
function drawTents() {
  for (const t of G.tent) { if (!t.ext || t.hp <= 0) continue; const p = tentPts(t), size = (k) => (k > 0.97 * t.ext && t.ext > 0.3 ? 3 : k < 0.4 ? 0 : k < 0.75 ? 1 : 2); for (const pass of [0, 1]) p.forEach(([x, y, k], i) => { if (t.fl > 0 && pass) return; cell(IMG.tentakel, 26, (i === p.length - 1 ? 3 : size(k)) * 2 + pass, 0, x, y); }); }
}
function draw() {
  let ox = VW >= AW ? (AW - VW) / 2 : clamp(CAM.x - VW / 2, 0, AW - VW), oy = VH >= AH ? (AH - VH) / 2 : clamp(CAM.y - VH / 2, 0, AH - VH);
  CAM.ox = ox; CAM.oy = oy; if (G.shake) { ox += rnd(-1, 1) * G.shake * 0.6; oy += rnd(-1, 1) * G.shake * 0.6; } ox = round(ox); oy = round(oy);
  g.fillStyle = DEEP[G.stage]; g.fillRect(0, 0, VW, VH); g.save(); g.translate(-ox, -oy);
  g.drawImage(IMG[STAGES[G.stage]], 0, 0);
  GRASS.forEach(([x, y], i) => cell(IMG.lamun, 28, floor(G.t * 6 + i * 1.7) % 6, 0, x, y));
  // jaring cahaya air bergerak, hanya sampai laut senja
  { const f = floor(G.t * 9) % 12, dx = floor(G.t * 5) % 96, dy = floor(G.t * 3) % 96, al = [0.2, 0.1, 0][G.stage]; if (al) { g.globalAlpha = al; for (let y = floor((oy - dy) / 96) * 96 + dy; y < oy + VH; y += 96) for (let x = floor((ox - dx) / 96) * 96 + dx; x < ox + VW; x += 96) g.drawImage(IMG.kaustik, (f % 6) * 96, floor(f / 6) * 96, 96, 96, x, y, 96, 96); g.globalAlpha = 1; } }
  const B = G.boss, seen = !P.dead || P.dead > 1.2, pd = dirOf(P.a), pf = P.dash > 0 ? 4 : floor(P.swim) % 4, V = G.foes.filter((f) => !f.hide), S = V.map(sprite), dark = G.stage > 0 || murky() || (G.dim || 0) > 0.02;
  // awan racun
  for (const c of G.clouds) { g.globalAlpha = 0.34 * min(1, (c.l - c.t) * 2); for (let i = 0; i < 6; i++) { const a = i * 0.9 + c.x, r = c.r * 0.55, R = round(c.r * (0.24 + 0.1 * sin(G.t * 4 + i))), x = round(c.x + cos(a + G.t * 0.6) * r), y = round(c.y + sin(a + G.t * 0.6) * r); g.fillStyle = i % 2 ? "#2fa866" : "#8fdc6b"; g.fillRect(x - R, y - R + 2, R * 2, R * 2 - 4); g.fillRect(x - R + 2, y - R, R * 2 - 4, R * 2); } g.globalAlpha = 1; }
  // bayangan di pasir
  g.globalAlpha = 0.32; S.forEach(([, s, c, r, x, y], i) => cell(SHADOW[V[i].k], s, c, r, x + 5, y + (s > 60 ? 14 : 9))); if (seen) cell(SHADOW.todak, 48, pf, pd, P.x + 5, P.y + 9); g.globalAlpha = 1;
  if (B?.segs) { g.globalAlpha = 0.32; B.segs.forEach((s) => cell(SHADOW.ruas, 50, 0, dirOf(s.a), s.x + 5, s.y + 12)); g.globalAlpha = 1; for (let i = B.segs.length - 1; i >= 0; i--) { const s = B.segs[i]; if (i === B.segs.length - 1) cell(IMG.ekor, 54, 0, dirOf(s.a), s.x, s.y); else cell(s.fl > 0 ? WHITE.ruas : IMG.ruas, 50, s.weak ? (s.hp > 0 ? 1 : 2) : 0, dirOf(s.a), s.x, s.y); } }
  for (const h of G.hearts) cell(IMG.jantung, 38, floor(beatOf() * 2.99), 0, h.x, h.y);
  for (const f of G.fx) if (f.ghost) { g.globalAlpha = 0.5 * (1 - f.t / 0.2); cell(WHITE.dash, 48, 4, dirOf(f.a), f.x, f.y); g.globalAlpha = 1; }
  S.forEach(([im, s, c, r, x, y], i) => { if (V[i].st === "pile") g.drawImage(IMG.tumpukan, round(x - 20 + (V[i].t < 1 ? sin(G.t * 50) : 0)), round(y - 16)); else if (V[i] !== B) cell(im, s, c, r, x, y); });
  if (B && !B.hide) { const [im, s, c, r, x, y] = S[V.indexOf(B)]; cell(im, s, c, r, x, y); }
  if (dark) {
    darkness(ox, oy);
    if (G.stage === 2 && G.out < 0.95) { // lava redup, tapi dilubangi di tempat ada ikan supaya tidak menimpa badannya
      dk.globalCompositeOperation = "source-over"; dk.globalAlpha = 1; dk.clearRect(0, 0, VW, VH); dk.drawImage(IMG.lava, -ox, -oy); dk.globalCompositeOperation = "destination-out";
      for (const [im, s, c, r, x, y] of S) dk.drawImage(im, c * s, r * s, s, s, round(x - s / 2) - ox, round(y - s / 2) - oy, s, s);
      dk.drawImage(IMG.todak, pf * 48, pd * 48, 48, 48, round(P.x - 24) - ox, round(P.y - 24) - oy, 48, 48);
      g.globalAlpha = (0.13 + 0.04 * sin(G.t * 1.3)) * (1 - G.out); g.drawImage(DK, ox, oy); g.globalAlpha = 1;
    }
    V.forEach((f, i) => { if ((f.k === "sungut" && f.st === "idle") || f.st === "pile" || f.st === "tidur") return; const [im, s, c, r, x, y] = S[i]; if (f.k === "ubur") { g.globalAlpha = 0.75; cell(im, s, c, r, x, y); g.globalAlpha = 1; } else cell(IMG[f.k + "_nyala"], s, c, r, x, y); });
  }
  if (dark && B?.segs) for (const s of B.segs) if (s.weak && s.hp > 0) cell(IMG.ruas_nyala, 50, 1, dirOf(s.a), s.x, s.y);
  // punggung kepiting menyala selama capitnya nyangkut
  for (const f of V) if (f.st === "stuck") { const bx = f.x - cos(f.a) * 13, by = f.y - sin(f.a) * 13, R = 9 + 3 * sin(G.t * 14); g.fillStyle = floor(G.t * 10) % 2 ? "#ffffff" : "#c4ff66"; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + G.t * 2; g.fillRect(round(bx + cos(a) * R) - 1, round(by + sin(a) * R) - 1, 2, 2); } g.fillRect(round(bx) - 2, round(by) - 2, 4, 4); }
  // peringatan dan bahaya selalu di atas gelap
  if (B && B.st === "aim") lane(B.x, B.y, B.a, 40, B.t < 0.25, "#e0364c");
  for (const t of G.tent) if (t.t < 0 && t.t > -0.9) lane(t.x, t.y, t.a, 0, t.t > -0.22, "#ff85c4");
  drawTents();
  if (G.jt > 2.3) for (const [a, b] of links()) { if (G.jt < 3) { g.fillStyle = floor(G.t * 12) % 2 ? "#ffd23f" : "#ffffff"; const n = round(hypot(b.x - a.x, b.y - a.y) / 9); for (let i = 1; i < n; i++) g.fillRect(round(a.x + (b.x - a.x) * i / n) - 1, round(a.y + (b.y - a.y) * i / n) - 1, 2, 2); } else zapLine(a.x, a.y, b.x, b.y); }
  for (const m of G.marks) { if (m.k in BOSS) { g.save(); g.translate(round(m.x), round(m.y)); g.scale(2, 2); cell(IMG.pusar, 32, floor(G.t * 14) % 6, 0, 0, 0); g.restore(); } else cell(IMG.pusar, 32, floor(G.t * 14) % 6, 0, m.x, m.y); }
  // mutiara palsu: berkilau lebih lambat dan tidak pernah tertarik ke pemain; mulai gelombang 13 ikut bergoyang
  for (const f of V) if (f.k === "sungut" && f.st !== "lunge" && (f.st !== "idle" || f.lamp)) cell(IMG.benda, 16, ITEM.mutiara + floor(G.t * 3 + f.seed) % 4, 0, f.x + cos(f.a) * 21, f.y + sin(f.a) * 21 + (G.wave > 12 ? sin(G.t * 4 + f.seed) : 0));
  if (B && B.k === "sungut_raksasa" && !B.hide) cell(IMG.umpan, 22, floor(G.t * 8) % 4, 0, B.x + cos(B.a) * 46 + sin(G.t * 3) * 3, B.y + sin(B.a) * 46 + cos(G.t * 3) * 3);
  for (const u of G.lures) if (u.t > 0 && lureOn(u)) cell(IMG.umpan, 22, floor(G.t * 8 + u.s) % 4, 0, u.x, u.y);
  for (const p of G.gems) if (p.t < 11 || floor(p.t * 8) % 2) cell(IMG.benda, 16, ITEM.mutiara + floor(p.t * 7) % 4, 0, p.x, p.y + sin(p.t * 4));
  if (B && B.st === "stun") for (let i = 0; i < 3; i++) { const a = G.t * 4 + i / 3 * TAU; cell(IMG.benda, 16, ITEM.bintang, 0, B.x + cos(B.a) * 24 + cos(a) * 17, B.y + sin(B.a) * 24 + sin(a) * 9 - 8); }
  for (const p of P.pals) cell(IMG.remora, 22, floor(p.swim) % 4, dirOf(p.a), p.x, p.y);
  if (seen && !(P.inv > 0 && !G.tut && !G.hint && P.dash <= 0 && P.hp > 0 && G.mode === "play" && floor(G.t * 18) % 2)) cell(IMG.todak, 48, pf, pd, P.x, P.y);
  if (seen && G.mode !== "menu") { if (lvl("penjaga")) { const [x, y] = guard(); cell(IMG.anak, 20, floor(G.t * 8) % 6, 0, x, y); } if (P.shield) cell(IMG.selubung, 52, floor(G.t * 6) % 4, 0, P.x, P.y); }
  for (const s of G.shots) cell(IMG.benda, 16, ITEM.tinta + floor(s.t * 8) % 2, 0, s.x, s.y);
  for (const b of G.bolts) zapLine(b.x, b.y, b.X, b.Y, 5, ["#2f6fd6", "#5ff2e0", "#ffffff"]);
  for (const f of G.fx) if (f.ring) { const R = f.ring * (0.4 + 0.6 * f.t / 0.28), n = 30; g.fillStyle = f.t < 0.14 ? "#ffffff" : f.c || "#78bcff"; for (let i = 0; i < n; i++) { const a = i / n * TAU + f.t * 5; g.fillRect(round(f.x + cos(a) * R), round(f.y + sin(a) * R), 3, 3); } } else if (!f.ghost && f.t >= 0) cell(IMG.puff, 40, min(5, floor(f.t / 0.07)), 0, f.x, f.y);
  for (const p of G.parts) cell(IMG.benda, 16, ITEM.gel + (p.t > p.l * 0.8 ? 0 : p.f), 0, p.x, p.y);
  for (const f of V) if (G.t < (f.para || 0)) for (let i = 0; i < 2; i++) { const a = random() * TAU, r = f.r + 3; zapLine(f.x + cos(a) * r, f.y + sin(a) * r, f.x + cos(a + 1) * r, f.y + sin(a + 1) * r, 3, ["#2f6fd6", "#5ff2e0", "#ffffff"]); }
  for (const f of V) if (f.st === "tidur") { const k = (G.t * 0.6 + f.seed) % 1, h = f.segs ? 0 : 0; text("z", f.x + 8 + k * 5, f.y - 12 - k * 12, 1, "huruf"); }
  for (const p of G.pops) text(p.s, p.x, p.y, p.sc, p.col, 0.5);
  g.restore();
  if (G.flash) { g.globalAlpha = G.flash * 1.4; g.fillStyle = "#e0364c"; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; }
  if (G.mode !== "menu" && !DEMO) hud(ox, oy);
}
// ---- adegan menyelam ke zona berikutnya
function drawDive() {
  const t = G.dv, down = t < 1.5, z = calm ? 1 : down ? 1 + (t / 1.5) ** 2 * 1.4 : 0.72 + 0.28 * min(1, (t - 1.5) / 1.9), im = IMG[STAGES[G.stage]], cx = VW / 2, cy = VH / 2;
  const px = clamp(P.x, VW / 2 < AW / 2 ? VW / 2 : AW / 2, max(AW / 2, AW - VW / 2)), py = clamp(P.y, VH / 2 < AH / 2 ? VH / 2 : AH / 2, max(AH / 2, AH - VH / 2));
  g.fillStyle = "#050716"; g.fillRect(0, 0, VW, VH); g.drawImage(im, round(cx - px * z), round(cy - py * z), round(AW * z), round(AH * z));
  g.globalAlpha = down ? min(1, t / 1.25) : 1 - clamp((t - 2) / 1.7, 0, 1) * (1 - ZONES[G.stage].dark); g.fillStyle = "#050716"; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1;
  const R = hypot(VW, VH) / 2; for (let i = 0; i < 70; i++) { const a = i * 2.4, k = (t * (0.55 + (i % 5) * 0.09) + i * 0.137) % 1, r = 16 + k * k * R; cell(IMG.benda, 16, ITEM.gel + (k < 0.3 ? 0 : k < 0.65 ? 1 : 2), 0, cx + cos(a) * r, cy + sin(a) * r); }
  cell(IMG.todak, 48, floor(t * 14) % 4, dirOf(P.a + (calm ? 0 : t * 1.7)), cx, cy);
  const d1 = depthOf(G.next), d = round(G.d0 + (d1 - G.d0) * clamp((t - 0.3) / 2.2, 0, 1) ** 1.6); text(d + " M", cx, VH * 0.2, 4, "huruf", 0.5);
  if (t > 1.7) { const s = ZONES[G.stage].name, k = VW < 230 ? 3 : 4; text(s, cx, VH * 0.74, s.length * 4 * k > VW - 8 ? k - 1 : k, "huruf_gold", 0.5); }
}
function hud(ox, oy) {
  // panah penunjuk musuh di luar layar
  if (G.mode === "play") for (const f of G.foes) { if (f.hide || G.ph === "diam" || (f.k === "sungut" && f.st === "idle" && (G.queue.length || G.foes.length > 2))) continue; const x = f.x - ox, y = f.y - oy; if (x > -4 && x < VW + 4 && y > -4 && y < VH + 4) continue; const a = atan2(y - VH / 2, x - VW / 2), px = clamp(x, 9, VW - 9), py = clamp(y, 9, VH - 9); for (const [c, w] of [["#10203f", 1], [f === G.boss ? "#ffd23f" : "#e0364c", 0]]) { g.fillStyle = c; g.beginPath(); const R = 6 + w * 2; g.moveTo(px + cos(a) * R, py + sin(a) * R); g.lineTo(px + cos(a + 2.4) * R, py + sin(a + 2.4) * R); g.lineTo(px + cos(a - 2.4) * R, py + sin(a - 2.4) * R); g.fill(); } }
  { const w = max(P.maxHp + P.shield, maxCh(), 4) * 14 + 8; g.fillStyle = "rgba(16,32,63,.78)"; g.fillRect(0, 0, w, 74); g.fillRect(w, 0, 2, 72); }
  $("dash").classList.toggle("empty", P.ch < 1);
  if (G.ph === "diam" && G.mode === "play") {
    // penunjuk ke jantung atau ruas menyala terdekat: mengitari ikan, supaya tidak tertutup panel dan tombol di tepi layar
    const jauh = (o) => hypot(o.x - P.x, o.y - P.y), q = [...G.hearts, ...(G.boss?.segs ? weakLeft(G.boss) : [])].sort((a, b) => jauh(a) - jauh(b))[0];
    if (q && jauh(q) > 70) { const a = atan2(q.y - P.y, q.x - P.x), b = beatOf(), px = P.x - ox + cos(a) * (40 + b * 4), py = P.y - oy + sin(a) * (40 + b * 4); for (const [c, w] of [["#10203f", 2], [b > 0.4 ? "#fff0b8" : G.hearts.length ? "#ff8458" : "#c4ff66", 0]]) { g.fillStyle = c; g.beginPath(); for (const [d, r] of [[0, 11 + w * 1.6], [2.5, 10 + w * 1.3], [PI, 3 + w * 0.6], [-2.5, 10 + w * 1.3]]) g.lineTo(px + cos(a + d) * r, py + sin(a + d) * r); g.fill(); } }
    const w = min(150, VW - 60), x = round((VW - w) / 2), y = VH - (G.boss ? 34 : 18) - (touchUI && VW < VH ? 60 : 0), k = min(1, G.noise / 100); text("NOISE", VW / 2, y - 14, 2, k > 0.6 && floor(G.t * 8) % 2 ? "huruf_red" : "huruf", 0.5); g.fillStyle = "#10203f"; g.fillRect(x - 2, y - 2, w + 4, 9); g.fillStyle = "#33283c"; g.fillRect(x, y, w, 5); g.fillStyle = k > 0.6 ? "#e0364c" : k > 0.3 ? "#f08a24" : "#c4ff66"; g.fillRect(x, y, round(w * k), 5);
  }
  for (let i = 0; i < P.maxHp; i++) cell(IMG.benda, 16, i < P.hp ? ITEM.hati : ITEM.kosong, 0, 11 + i * 14, 11);
  for (let i = 0; i < P.shield; i++) cell(IMG.benda, 16, ITEM.gel + 2, 0, 11 + (P.maxHp + i) * 14, 11);
  const wob = P.noCh > 0 ? sin(G.t * 60) * 2 : 0; for (let i = 0; i < maxCh(); i++) { cell(IMG.benda, 16, i < floor(P.ch) ? ITEM.siap : ITEM.belum, 0, 11 + i * 14 + wob, 27); if (i === floor(P.ch)) { g.fillStyle = "#ffd23f"; g.fillRect(5 + i * 14, 35, round(12 * P.re / 0.95), 2); } }
  text(G.score, 5, 41, 2); cell(IMG.benda, 16, 0, 0, 10, 62); text(G.pearls % PEARLS + "/" + PEARLS, 19, 58, 2, "huruf");
  const right = VW - 4, by = Math.ceil(58 / Z); text("WAVE " + G.wave, right, by, 2, "huruf", 1); text(depthOf(G.wave) + " M", right, by + 15, 2, "huruf", 1); if (mod() !== "tenang") text(MODS[mod()][0], right, by + 30, 2, "huruf_gold", 1); if (G.arus) text("RIPTIDE " + G.arus, right, by + (mod() !== "tenang" ? 45 : 30), 2, "huruf_red", 1);
  if (G.boss) { const w = min(170, VW - 40), x = round((VW - w) / 2), y = VH - 16 - (touchUI && VW < VH ? 60 : 0); g.fillStyle = "#10203f"; g.fillRect(x - 2, y - 2, w + 4, 10); g.fillStyle = "#46557b"; g.fillRect(x, y, w, 6); g.fillStyle = "#e0364c"; g.fillRect(x, y, round(w * G.boss.hp / G.boss.max), 6); g.fillStyle = "#ff8458"; g.fillRect(x, y, round(w * G.boss.hp / G.boss.max), 2); }
  if (G.banner && !(PORTAL && G.mode === "stop")) { const t = G.banner.t, s = VW < 230 ? 3 : 4, slide = max(0, (t - 1.75) * 4) ** 2 * VW; text(G.banner.s, VW / 2 + slide, VH * 0.27, G.banner.s.length * 4 * s > VW - 10 ? s - 1 : s, "huruf_gold", 0.5); }
  if (IN.joy && G.mode === "play") { const j = IN.joy; const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(round(x), round(y), r, 0, TAU); g.fill(); }; g.globalAlpha = 0.45; dot(j.x / Z, j.y / Z, 46 / Z, "#10203f"); g.globalAlpha = 0.9; dot((j.x + j.dx) / Z, (j.y + j.dy) / Z, 20 / Z, "#e4f8d8"); g.globalAlpha = 1; }
}

// ---------------------------------------------------------------- jalan
let last = 0;
function frame(now) {
  requestAnimationFrame(frame); const dt = min(0.034, (now - last) / 1000 || 0); last = now;
  if (G.mode === "play" || G.mode === "menu") { if (G.stop > 0) G.stop -= dt; else update(dt); decor(dt); }
  if (G.mode === "dive") { const was = G.dv; G.dv += dt; if (was < 1.5 && G.dv >= 1.5) { setStage(stageOf(G.next)); P.x = CAM.x = AW / 2; P.y = CAM.y = AH / 2 + 60; for (const p of P.pals) { p.x = P.x; p.y = P.y; } } if (G.dv > 3.7) { show(null); startWave(G.next); } else drawDive(); } 
  if (G.mode === "play" && !DEMO) MAIN.dt += dt; medals(dt); toasts(dt); if (G.mode === "book") { if (DEMO) demoFrame(dt); liveArt(); } else if (G.mode === "story") { if (TALE.ch) drawTale(dt); } else if (G.mode !== "dive") draw(); music();
}
function boot(d) { load.then(() => { drawMute(); catchUp(); if (d?.wave) MAIN.asked ||= 2; menu(); if (MAIN.asked === 2) MAIN.asked = 0; if (d?.wave) { newGame(d); pause(); } else if (PORTAL && !SB.n && !SB.cp) selam(); requestAnimationFrame(frame); }).catch((e) => { $("galat").textContent = e.message + ". Reload the page."; $("galat").hidden = false; }); }
const hot = window.claude?.hot; hot?.snapshot?.(() => (G.mode === "end" || G.mode === "menu" || G.mode === "book" || (G.mode === "story" && !G.save) ? {} : G.save || {}));
hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
window.TODAK = { harian, hariIni, acakDari, waveList, tamat, tujuan, selam, dariTitik, SB: () => SB, G, P, IN, keys, newGame, startWave, dash, update, spawn, armored, skip, wake, noise, weakLeft, popLure, dive, setStage, pals, offer, addTent, isBoss, BOOK, FOEBOOK, BOSSBOOK, SKILL, demoStart, demoFrame, demo: () => DEMO, openBook, turn, leaves: () => leaves, at: () => at, ST, ZB, tideOf, zones, depart, eff, MODS, AU, DOOM, doom, PLOT, calmStep, tema, jalur, ZT, SFX, tell, TALE, STORY, SEEN, MAIN: () => MAIN, LEN, LENK, award, lenN, isFull, startTut, endTut, gameOver, cleared, damage };
}
