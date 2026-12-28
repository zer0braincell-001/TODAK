// Papan peringkat Swordfin. Satu alamat: GET mengambil daftar, POST menyetor skor.
// Penyimpanan: Upstash Redis lewat REST. Env: KV_REST_API_URL dan KV_REST_API_TOKEN (diisi otomatis oleh integrasi Vercel).
const URL_ = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KUNCI = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const HARI = 864e5, ATAS = 50, MAKS_GEL = 300, SKALA = 1e7;
const DALAM = [12, 60, 240, 390, 540, 700, 1100, 1500, 2600, 3400]; // sama dengan SELAM di game.js
export const dalam = (gel) => (gel <= 10 ? DALAM[gel - 1] : 3400 + (gel - 10) * 450);
const KASAR = /(fuck|shit|cunt|nigg|fag|rape|porn|nazi|hitler|kontol|memek|ngentot|anjing|bangsat|jembut|asshole|bitch|dick|penis|vagina|sex)/i;
export function bersihNama(s) {
  const n = String(s ?? "").normalize("NFC").replace(/[^\p{L}\p{N} _.-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14);
  const polos = n.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/[013457]/g, (c) => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t" })[c]);
  return !n || KASAR.test(polos) ? "Player" : n;
}
export function papanSah(p, kini = Date.now()) {
  if (p === "endless") return true; if (!/^\d{4}-\d\d-\d\d$/.test(p || "")) return false;
  const t = Date.parse(p); return Number.isFinite(t) && t <= kini && kini - t < 2 * HARI; // hari ini dan kemarin saja
}
// batas longgar supaya angka yang mustahil tidak masuk; ini bukan pelindung dari orang yang benar-benar niat curang
export const skorSah = (gel, skor) => Number.isInteger(gel) && gel >= 1 && gel <= MAKS_GEL && Number.isInteger(skor) && skor >= 0 && skor <= min(SKALA - 1, gel * 60000);
const min = Math.min;
async function redis(...perintah) {
  const r = await fetch(URL_() + "/pipeline", { method: "POST", headers: { authorization: "Bearer " + KUNCI(), "content-type": "application/json" }, body: JSON.stringify(perintah) });
  if (!r.ok) throw new Error("redis " + r.status); const d = await r.json(); for (const x of d) if (x.error) throw new Error(x.error); return d.map((x) => x.result);
}
const urai = (nilai) => { const n = Number(nilai), gel = Math.floor(n / SKALA); return { gel, dalam: dalam(gel), skor: n % SKALA }; };
const jawab = (isi, status = 200, simpan = "no-store") => new Response(JSON.stringify(isi), { status, headers: { "content-type": "application/json", "access-control-allow-origin": "*", "cache-control": simpan } });

export async function GET(req) {
  const q = new URL(req.url).searchParams, papan = q.get("papan"), id = q.get("id") || ""; if (!papanSah(papan)) return jawab({ galat: "papan" }, 400);
  try {
    const punya = /^[0-9a-f]{24}$/.test(id), [L, no, nilai] = await redis(["ZRANGE", "p:" + papan, 0, ATAS - 1, "REV", "WITHSCORES"], ["ZREVRANK", "p:" + papan, punya ? id : "-"], ["ZSCORE", "p:" + papan, punya ? id : "-"]);
    const ids = L.filter((_, i) => i % 2 === 0); const nama = ids.length || punya ? (await redis(["HMGET", "nama", ...ids, punya ? id : "-"]))[0] : [];
    // id pemain tidak pernah dikirim keluar, supaya tidak bisa dipakai orang lain
    return jawab({ atas: ids.map((x, i) => ({ nama: nama[i] || "Player", ...urai(L[i * 2 + 1]), ...(x === id ? { aku: true } : {}) })), aku: no === null ? null : { no: no + 1, nama: nama[ids.length] || "Player", ...urai(nilai) } });
  } catch { return jawab({ galat: "simpanan" }, 503); }
}
export async function POST(req) {
  let d; try { const t = await req.text(); if (t.length > 500) throw 0; d = JSON.parse(t); } catch { return jawab({ galat: "isi" }, 400); }
  if (!papanSah(d.papan) || !/^[0-9a-f]{24}$/.test(d.id || "") || !skorSah(d.gel, d.skor)) return jawab({ galat: "isi" }, 400);
  try {
    // pembatas: 12 setoran per menit per alamat; alamatnya diacak satu arah dan hilang setelah semenit
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim(), h = Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + KUNCI()))).toString("hex").slice(0, 20);
    const [n] = await redis(["INCR", "b:" + h], ["EXPIRE", "b:" + h, 60, "NX"]); if (n > 12) return jawab({ galat: "terlalu sering" }, 429);
    await redis(["ZADD", "p:" + d.papan, "GT", d.gel * SKALA + d.skor, d.id], ["HSET", "nama", d.id, bersihNama(d.nama)], ...(d.papan === "endless" ? [["ZREMRANGEBYRANK", "p:endless", 0, -5001]] : [["EXPIRE", "p:" + d.papan, 4 * 86400]]));
    return jawab({ ok: true });
  } catch { return jawab({ galat: "simpanan" }, 503); }
}
