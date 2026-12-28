// Menjalankan semua uji satu per satu. `node uji/semua.cjs` atau `node uji/semua.cjs lencana suara`.
// Gagal = proses keluar dengan galat, ada "MATI"/"galat"/"errors" yang berisi, atau kehabisan waktu.
const { spawnSync } = require("child_process"), fs = require("fs"), path = require("path");
const SEMUA = [["pemain-baru"], ["suara"], ["latihan-dan-talent"], ["latihan-terlihat"], ["layar-penuh"], ["layar-penuh-sentuhan"], ["hp-delapan-kondisi"], ["menu-rapi"], ["nama-dan-profil"], ["lencana"], ["kunci-zona-dan-tide"], ["buku-dan-rotasi"], ["klip-besar"], ["klip-semua"], ["ukuran-layar", "desk"], ["ukuran-layar", "tegak"], ["ukuran-layar", "rebah"], ["ukuran-layar", "pendek"], ["alur-cerita"], ["teks-cerita"], ["tamat"], ["papan"], ["inggris"], ["pengaturan"]];
const pilih = process.argv.slice(2), hasil = path.join(__dirname, "hasil"); fs.mkdirSync(hasil, { recursive: true }); let gagal = 0;
for (const [n, ...a] of SEMUA.filter((u) => !pilih.length || pilih.includes(u[0]))) {
  const t = Date.now(), r = spawnSync(process.execPath, [path.join(__dirname, n + ".cjs"), ...a], { cwd: hasil, encoding: "utf8", timeout: 240000 }), out = (r.stdout || "") + (r.stderr || "");
  const buruk = r.status !== 0 || /MATI |masalah: \[\{|masalah: \[\[|galat (?!tidak ada)[A-Za-z]|errors \[ ?[^\]\s]/.test(out); if (buruk) gagal++;
  console.log((buruk ? "GAGAL " : "lolos ") + [n, ...a].join(" ") + ` (${Math.round((Date.now() - t) / 1000)} dtk)`); fs.writeFileSync(path.join(hasil, [n, ...a].join("-") + ".txt"), out); if (buruk) console.log(out.slice(-900));
}
console.log(gagal ? gagal + " uji gagal" : "Semua lolos"); process.exit(gagal ? 1 : 0);
