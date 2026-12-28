// Membuat game.en.js dari game.js dan alat/en.txt. Jalankan setiap kali teks di game.js atau index.html berubah.
// Pakai: node alat/inggris.mjs            tulis game.en.js, gagal kalau ada teks yang belum diterjemahkan
//        node alat/inggris.mjs --kurang   daftar teks yang belum ada di kamus
//        node alat/inggris.mjs --cek      periksa apakah game.en.js masih cocok
// Kamus: "Indonesia => English" per baris. {} menandai nilai di dalam ${...}; urutannya boleh diubah dengan {1} {2}.
//        "! teks" berarti memang tidak diterjemahkan. "@ potongan kode => potongan kode" diganti lebih dulu, untuk kata yang artinya bergantung tempat.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const AKAR = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), baca = (f) => fs.readFileSync(path.join(AKAR, f), "utf8");
const KAMUS = new Map(), LEWAT = new Set(), KODE = [], kurang = new Map(), dipakai = new Set();
for (const b of baca("alat/en.txt").split("\n")) {
  if (!b.trim() || b.startsWith("#")) continue; if (b.startsWith("! ")) { LEWAT.add(b.slice(2)); continue; }
  const i = b.indexOf(" => "); if (i < 0) throw new Error("baris kamus salah: " + b); b.startsWith("@ ") ? KODE.push([b.slice(2, i), b.slice(i + 4)]) : KAMUS.set(b.slice(0, i), b.slice(i + 4));
}
// bukan teks: warna, pemilih CSS, jalur SVG, nama tombol, isi gelombang, not lagu
const TEKNIS = /^([A-G][b#]?\d\.\d|-\.\d|[#.\[:](?=\S)|M\d|Key[A-Z]$|Arrow|Escape$|Space$|Enter$|class=|sprites\/|use strict|NFC$|POST$|text\/|canvas\[|\(\w+[-\w]*:|(cubic-bezier|inset|translate|rotate|scale|rgba)\w*\(|[a-z_ ]+\*\d|ABCDEF|off\b|&nbsp;)|^\{\}\?papan/;
const desimal = (t) => t.replace(/^(\d+),(\d+) dtk$/, "$1.$2s").replace(/^(\d+) dtk$/, "$1s");
// t: teks polos; nilai: isi ${...} di dalamnya, urut
function kata(t, nilai, asal) {
  const [, a, x, z] = /^(\s*)([\s\S]*?)(\s*)$/.exec(t); if (/^\d+,\d+$/.test(x)) return a + x.replace(",", ".") + z; if (!/[A-Za-z]{2}/.test(x) || TEKNIS.test(x)) return isi(t, nilai); const d = desimal(x); if (d !== x) return a + d + z;
  if (KAMUS.has(x)) { dipakai.add(x); return a + isi(KAMUS.get(x), nilai) + z; } if (!LEWAT.has(x)) kurang.set(x, asal); else dipakai.add("! " + x); return isi(t, nilai);
}
function isi(t, nilai) { let i = 0; return t.replace(/\{(\d?)\}/g, (_, n) => nilai[n ? n - 1 : i++] ?? "{}"); }
// teks dengan tag HTML: hanya bagian di luar tag, ditambah aria-label dan placeholder
function html(t, nilai, asal) {
  const n = [...nilai], ambil = (s) => n.splice(0, (s.match(/\{\}/g) || []).length);
  return t.split(/(<[^>]*>)/).map((s) => { const v = ambil(s); if (!s.startsWith("<")) return kata(s, v, asal); return isi(s.replace(/((?:aria-label|placeholder|alt|data-info)=")([^"{}]+)"/g, (_, p, q) => p + kata(q, [], asal) + '"'), v); }).join("");
}
export function terjemah(s) {
  for (const [a, b] of KODE) { if (!s.includes(a)) throw new Error("potongan kode tidak ada: " + a); s = s.replaceAll(a, b); }
  let i = 0, o = "", kini = "", baris = 1; const n = s.length;
  const kutip = (q) => { let b = ""; i++; while (s[i] !== q) { if (s[i] === "\\") { b += s[i] + s[i + 1]; i += 2; } else b += s[i++]; } i++; return q + (/^[a-z][\w:.-]*$/.test(b) ? b : /<[a-z]/.test(b) ? html(b, [], baris) : kata(b, [], baris)) + q; };
  const templat = () => { let b = "", nilai = []; i++; while (s[i] !== "`") { if (s[i] === "\\") { b += s[i] + s[i + 1]; i += 2; } else if (s[i] === "$" && s[i + 1] === "{") { i += 2; nilai.push("${" + kode("}") + "}"); i++; b += "{}"; } else b += s[i++]; } i++; return "`" + html(b, nilai, baris) + "`"; };
  const kode = (akhir) => { // salin kode sampai penutupnya, terjemahkan string di dalamnya
    let o = "", dalam = 0, kini = "";
    while (i < n) { const c = s[i]; if (c === akhir && !dalam) return o;
      if (c === "/" && s[i + 1] === "/") { while (i < n && s[i] !== "\n") o += s[i++]; continue; } if (c === "/" && s[i + 1] === "*") { const e = s.indexOf("*/", i) + 2; o += s.slice(i, e); i = e; continue; }
      if (c === "/" && /[(,=:[!&|?{};]/.test(kini)) { let k = false; o += s[i++]; while (s[i] !== "/" || k) { if (s[i] === "\\") o += s[i++]; else if (s[i] === "[") k = true; else if (s[i] === "]") k = false; o += s[i++]; } o += s[i++]; kini = "/"; continue; }
      if (c === '"' || c === "'") { o += kutip(c); kini = '"'; continue; } if (c === "`") { o += templat(); kini = '"'; continue; }
      if (c === "{") dalam++; if (c === "}") dalam--; if (c === "\n") baris++; if (!/\s/.test(c)) kini = c; o += c; i++; }
    return o; };
  return kode("");
}
const DOM = {}; { // index.html diterjemahkan saat halaman dibuka
  const h = baca("index.html").replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<head>[\s\S]*<\/head>/, ""), pakai = (x) => { x = x.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); if (!/[A-Za-z]{2}/.test(x)) return; const y = kata(x, [], "html"); if (y !== x) DOM[x] = y; };
  for (const s of h.split(/<[^>]*>/)) pakai(s); for (const m of h.matchAll(/(?:aria-label|placeholder|alt|title|data-info)="([^"]+)"/g)) pakai(m[1]);
}
const badan = terjemah(baca("game.js")).replaceAll('"id-ID"', '"en-US"');
if (process.argv.includes("--kurang")) { for (const [k, v] of kurang) console.log(v + "|" + k); process.exit(); }
const usang = [...KAMUS.keys()].filter((k) => !dipakai.has(k)).concat([...LEWAT].filter((k) => !dipakai.has("! " + k)).map((k) => "! " + k)); if (usang.length) console.log("tidak terpakai lagi di kamus:\n  " + usang.join("\n  "));
if (kurang.size) { console.log("belum diterjemahkan:"); for (const [k, v] of kurang) console.log("  " + v + "| " + k); process.exit(1); }
const awal = `// Dibuat otomatis oleh alat/inggris.mjs dari game.js. Jangan diubah langsung.
{ const D = ${JSON.stringify(DOM)}, w = document.createTreeWalker(document.body, 4), t = (s) => { const k = s.replace(/\\s+/g, " ").trim(); return Object.hasOwn(D, k) ? s.replace(/\\S[\\s\\S]*\\S/, () => D[k]) : s; }; while (w.nextNode()) if (!/^(SCRIPT|STYLE)$/.test(w.currentNode.parentNode.nodeName)) { const a = w.currentNode.data, b = t(a); if (a !== b) w.currentNode.data = b; }
  for (const e of document.querySelectorAll("[aria-label],[placeholder],[alt],[title],[data-info]")) for (const a of ["aria-label", "placeholder", "alt", "title", "data-info"]) if (e.hasAttribute(a)) e.setAttribute(a, t(e.getAttribute(a))); }
`;
if (process.argv.includes("--cek")) { const sama = baca("game.en.js") === awal + badan; console.log(sama ? "game.en.js cocok dengan game.js" : "game.en.js ketinggalan, jalankan node alat/inggris.mjs"); process.exit(sama ? 0 : 1); }
fs.writeFileSync(path.join(AKAR, "game.en.js"), awal + badan); console.log("game.en.js jadi,", KAMUS.size, "teks");
