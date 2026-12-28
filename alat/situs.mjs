// Menyusun situs Swordfin yang berdiri sendiri: node alat/situs.mjs <folder hasil> [alamat situs]
// Dipakai proyek Vercel "swordfin". Situs Todak (cabang main) tidak lewat sini.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const [, , out = "dist", url = "https://swordfin-game.vercel.app"] = process.argv, akar = new URL("..", import.meta.url).pathname;
const KATA = "Fast pixel action under the sea. Dash, stab with your bill, and dive as deep as you can.";
mkdirSync(out, { recursive: true });
for (const f of ["game.js", "game.en.js", "sprites", "angka.woff2", "pixelify-400.woff2", "pixelify-700.woff2", "pixelify-LICENSE.txt", "jersey15-LICENSE.txt", "favicon.png", "ikon-192.png", "ikon-512.png", "ikon-penuh-512.png", "apple-touch-icon.png"]) cpSync(akar + f, `${out}/${f}`, { recursive: true });
cpSync(akar + "alat/pratinjau-swordfin.png", out + "/pratinjau.png");
let h = readFileSync(akar + "index.html", "utf8"); const ganti = (a, b) => { if (!a.test(h)) throw new Error("tidak ketemu: " + a); h = h.replace(a, b); };
ganti(/<meta name="description".*\n/, `<meta name="description" content="${KATA}">\n`);
ganti(/<meta property="og:type".*\n/, `<meta property="og:type" content="website"><meta property="og:url" content="${url}/"><meta property="og:image" content="${url}/pratinjau.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Swordfin"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="Swordfin"><meta property="og:description" content="${KATA}">\n`);
if (/todak-fish/.test(h)) throw new Error("alamat Todak masih tertinggal");
writeFileSync(out + "/index.html", h);
const m = JSON.parse(readFileSync(akar + "manifest.webmanifest", "utf8")); writeFileSync(out + "/manifest.webmanifest", JSON.stringify({ ...m, name: "Swordfin", short_name: "Swordfin", description: KATA, lang: "en" }, null, 2));
