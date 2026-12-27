// Pembungkus Playwright untuk semua uji.
// `chromium` biasa: di HP, layar pembuka dan petunjuk pemasangan dilewati otomatis dan layar penuh dimatikan.
// `asli`: Playwright tanpa campur tangan, dipakai uji yang justru memeriksa layar pembuka dan layar penuh.
let pw; for (const p of ["playwright", "/opt/npm-tools/node_modules/playwright"]) try { pw = require(p); break; } catch {}
if (!pw) { console.error("Playwright belum ada. Jalankan: cd uji && npm install && npx playwright install chromium"); process.exit(2); }
const launch = pw.chromium.launch.bind(pw.chromium);
module.exports = { asli: pw, chromium: { launch: async (o) => {
  const b = await launch(o), buat = b.newContext.bind(b);
  b.newContext = async (o) => { const c = await buat(o); if (o?.hasTouch) await c.addInitScript(() => { Element.prototype.requestFullscreen = () => Promise.resolve(); const t = setInterval(() => { for (const q of ["#mulai", "#pasangX"]) { const e = document.querySelector(q); if (e && e.getBoundingClientRect().width) e.click(); } }, 40); setTimeout(() => clearInterval(t), 1000); }); return c; };
  return b;
} } };
