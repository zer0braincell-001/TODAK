# Peta kode

Tanpa kerangka kerja, tanpa bundler. `index.html` berisi markup dan gaya, `game.js` berisi seluruh logika dalam satu blok, `sprites/` hasil dari `todak.px.js`.

## Urutan bagian di `game.js`

| Bagian | Nama kunci |
|---|---|
| Panggung, putar layar, zoom | `ST`, `spotOf`, `resize` |
| Gambar dan ukuran sel | `CELL`, `FOES`, `IMG`, `SHADOW`, `cell`, `text` |
| Zona dan pasang | `ZONES`, `MODS`, `tideOf`, `eff`, `mod`, `setStage`, `contain` |
| Suara dan musik | `audio`, `tone`, `hiss`, `SFX`, `DOOM`, `PLOT`, `tema`, `kait`, `trackNow`, `music` |
| Keadaan | `G` (permainan), `P` (pemain), `ZB` (zona terbuka), `TB` (rekor tide) |
| Musuh dan gelombang | `FOE`, `BOSS`, `waveList`, `zoneList`, `spawn`, `startWave`, `director` |
| Pemain dan luka | `dash`, `hurt`, `damage`, `swallow`, `bitten`, `player`, `helpers` |
| Kecerdasan musuh | `foe`, `ball`, `sungutAI`, `suck`, `bossAI`, `deepAI`, `crabFront`, `leviAI`, `leviHit` |
| Palung | `startPalung`, `popHeart`, `noise`, `wake`, `palung` |
| Talent | `UPS`, `offer`, `take`, `skip` |
| Layar | `show`, `menu`, `pause`, `gameOver`, `zones`, `depart` |
| Buku laut | `BUKA_SEMUA`, `BUKA_CERITA`, `unlock`, `demoStart`, `FOEBOOK`, `BOSSBOOK`, `SKILL`, `INFO`, `TABLE`, `leftPage`, `rightPage`, `turn` |
| Cerita | `STORY`, `BAB`, `tell`, `drawTale`, `endTale` |
| Pemain, lencana, nama | `MAIN`, `LEN`, `GELAR`, `award`, `tally`, `cleared`, `catchUp`, `askName`, `drawMe` |
| Latihan | `TUT`, `startTut`, `tutor`, `endTut` |
| Layar penuh dan pembuka | `tryFull`, `autoFull`, `showPasang`, `opening`, `begin` |
| Gambar layar | `draw`, `darkness`, `hud`, `frame`, `boot` |

`G.mode`: `menu`, `play`, `pick`, `stop`, `end`, `dive`, `book`, `story`. `G.ph` di Palung: `diam`, `brutal`, `pulang`.

## Simpanan browser (`localStorage`)

| Kunci | Isi |
|---|---|
| `todak.main` | Nama, lencana, statistik, tanda latihan selesai |
| `todak.zona` | Zona terbuka dan terakhir dilihat |
| `todak.tide` | Rekor Endless tide |
| `todak.buku` | Isi buku yang terbuka: 1 baru, 2 sudah dilihat |
| `todak.cerita` | Bab yang sudah diputar |
| `todak.best`, `todak.mute` | Rekor skor, suara |
| `todak.layar`, `todak.pasang` | Pilihan layar penuh di laptop, petunjuk pemasangan sudah ditutup |

Jangan mengganti nama kunci atau alamat situs tanpa alasan kuat: progres pemain ikut hilang.

## Mengubah gambar

1. Ubah `todak.px.js`. Warna satu huruf mengacu ke palet di bagian atas berkas.
2. `bash alat/gambar.sh` membangun ke `.pxl-out/` dan menyebut gambar mana yang berubah.
3. **Lihat hasilnya sebagai gambar** sebelum disalin. Bentuk kecil sering meleset.
4. `bash alat/gambar.sh salin` menimpa `sprites/`.
5. Logo, ikon, dan pratinjau: `python3 alat/logo.py`.

- `ikan(nama, R, frame, bahan, nyala)` membuat ikan dalam 16 arah dari satu rumus. Argumen `nyala` berisi warna yang tetap terlihat di gelap dan menghasilkan lembar `_nyala`.
- Kalau letak batu atau benda menyala di arena berubah, `ROCK_SETS` dan `GLOW_SETS` di `game.js` harus ikut diubah. Hasil build mencetak barisnya dengan awalan `NYALA`.
- Sprite baru harus didaftarkan di `CELL` dan daftar pemuatan gambar.

## Menguji

`window.TODAK` membuka bagian dalam game untuk uji: `spawn`, `startWave`, `setStage`, `depart`, `offer`, `gameOver`, `tell`, `award`, dan lainnya.

- `uji/semua.cjs`: 21 uji. Hasil dan gambarnya masuk ke `uji/hasil/`.
- `uji/bot.cjs sim`: bot bermain di tiap zona dan Endless tide, untuk keseimbangan. Makan beberapa menit.
- `uji/tangkap.cjs`: memperbarui `docs/layar/`.
- Menguji salinan lain: `GAME=/jalur/folder node uji/semua.cjs`.

Bot tahu posisi semua musuh, jadi tidak pernah tertipu umpan palsu. Pakai angkanya untuk membandingkan sebelum dan sesudah, bukan sebagai ukuran kesulitan untuk manusia.

## Jebakan yang pernah kejadian

- **Komentar `//` di tengah baris panjang** mematikan sisa barisnya. Terjadi tiga kali, sekali sampai tombol Main mati. Taruh komentar di baris sendiri.
- **Lapisan menu menutupi tombol suara.** `.sys` harus di atas `.lay`.
- **Ikan kebal digambar berkedip.** Kalau pemain dibuat kebal lama, seperti saat latihan, kecualikan dari kedipan.
- **`unlock` menolak di luar mode `play`**, padahal talent dipilih saat mode `pick`. Talent sudah dikecualikan.
- **Klip buku memakai mesin yang sama.** Kode yang mencatat statistik atau lencana harus berhenti kalau `DEMO` aktif.
- **`navigationUI` yang benar `"hide"`**, bukan `"hidden"`.
- **`#film` di buku** dilepas dari halaman sampai klip dibuka.
- **Papan ketik HP** mengecilkan tinggi layar. `resize` mengabaikannya selama kolom nama aktif.
- **Layar penuh dan suara** hanya boleh dimulai dari sentuhan pemain.

## Versi portal

Hanya menyala kalau `<html>` punya atribut `data-portal` (`PORTAL` di `game.js`). Tanpa atribut itu semua berjalan seperti versi utama, dan `uji/semua.cjs` memang ditulis untuk versi utama: di cabang ini, uji salinan yang atributnya dihapus lewat `GAME=/jalur/salinan`.

- `SELAM`: sepuluh gelombang pertama (gelombang setara, kedalaman, isi). Gelombang 11-19 lewat Laut Senja, Tengah Malam, dan Palung lagi (3 gelombang per zona, aturan acak, bos di 13 dan 16). Mulai 21 `selamTide` mengacak zona dan aturan, bos tiap 6 gelombang.
- `G.selam` berjalan di atas `G.tide`, jadi aturan tanpa ujung ikut berlaku. `tideBaru(n)` menggantikan `n % 5 === 1`.
- `startHint` / `hinter` / `endHint`: petunjuk sambil main di gelombang 1, memakai panel latihan yang sama.
- `IKLAN`: satu-satunya tempat iklan. `ada()` menentukan tombolnya muncul atau tidak; sekarang salah, kecuali alamatnya dibuka dengan `?iklan` (kartu contoh). Nanti `ada` dan `tonton(selesai)` diganti panggilan SDK.
- Simpanan baru: `todak.selam` (`n`, `deep`, `wave`, `score`, `best`). `deep`, `wave`, `score` milik selam terdalam; `best` skor tertinggi dari mode apa pun, dicatat `catatSkor()` saat kalah, tamat, atau kembali ke menu. Rekor Endless tide tidak disentuh.
- `audio()` menunggu sentuhan pertama, karena permainan mulai tanpa sentuhan.
- Titik simpan: `TITIK` (gelombang 3, 7, 9, 11, 14, 17, 20) dan `simpanTitik`. Disimpan di `todak.selam.cp` lengkap dengan talent, mutiara, dan skor; `dariTitik()` memulainya lagi dengan hati penuh. Titik yang lebih dalam tidak tertimpa oleh permainan baru dari awal.
- Tamat: gelombang 20 (`TAMAT`) Leviathan. `tamat()` menghapus `cp` dan menyimpan `todak.selam.bebas`, yaitu awal endless di gelombang 21 dengan talent saat menang. Endless tanpa titik simpan supaya rekor tetap berarti. Setelah pernah tamat, tombol Main membuka `#tujuan`.
- Nama di versi portal: **Swordfin** (dipilih pemilik). Logonya `sprites/judul_portal.png`, dari fungsi `judul()` di `todak.px.js`. Kunci simpanan tetap `todak.*`.
- Selam harian: `harian()`, `G.harian` berisi tanggal UTC (berganti jam 07.00 WIB). `acakDari(kunci)` membuat zona, aturan, isi gelombang, dua talent awal, dan tawaran talent sama untuk semua orang. Letak munculnya musuh tetap acak. Tanpa titik simpan dan tanpa tamat. Hitungan hari dan hasil terbaik di `todak.selam.hari`.
- Arus (mode susah): terbuka satu tingkat tiap tamat, sampai 5 (`SB.arus`, `G.arus`). Tiap tingkat musuh 6% lebih cepat, satu musuh tambahan per gelombang, darah bos +25%; mulai arus 3 darah musuh biasa +1. Endless selalu arus 0 supaya rekornya sebanding.
- Papan peringkat: tampilannya `#papan` di game, servernya folder `papan/` (lihat README di sana). Mati selama `data-papan` kosong. Tidak ada yang dikirim sebelum pemain memencet "Ikut peringkat" (`SB.ikut`).
- Tombol: semua gayanya di blok `<style>` terakhir `index.html`, hanya berlaku di `[data-portal]`. Warna lewat `--c`, `--t`, `--g`; ikon dari `sprites/ikon_menu.png` (nomor kolom `--i`). Ukuran layar yang dicek: 568x320, 740x360, 907x510 (bingkai portal), 1280x720. Di dalam bingkai portal tombol layar penuh hilang sendiri, karena CrazyGames melarangnya.
- Jalur suara: `AU.mus` lalu `AU.tapis` (meredam saat memilih talent atau kalah) lalu `AU.redam` (`tunduk`, menunduk saat benturan). Bangun jalurnya lewat `jalur(ctx)`, jadi musiknya bisa dirender dengan `OfflineAudioContext` untuk diukur.
- Pengaturan: `#atur`, dibuka dari halaman awal dan jeda. `AT` disimpan di `todak.atur`: musik dan efek 0-5 (jalur `AU.mus` dan `AU.sfx`, dipilih lewat `AU.ke`), guncangan layar, letak tombol Tusuk. Bahasa hanya di halaman awal karena halamannya dimuat ulang.
- Bahasa Inggris: `game.en.js` dibuat dari `game.js` dan kamus `alat/en.txt` oleh `node alat/inggris.mjs`. **Jalankan lagi setiap kali `game.js` atau teks di `index.html` berubah**; alat itu menolak kalau ada teks yang belum ada di kamus. Bahasa awal mengikuti browser, pilihan pemain di `todak.bahasa`.
- Stiker skor terbaik: `stiker()` di `game.js`, kelas `.juara`, gambar `sprites/stiker.png`. Menempel di tombol Main/Lanjut di halaman awal dan tombol Endless di `#tujuan`; hilang selama belum ada skor.
- Situs Swordfin: https://swordfin-game.vercel.app, proyek Vercel `swordfin`, terpisah dari proyek `todak`. Tidak tersambung ke Git: build-nya mengambil cabang ini lalu menjalankan `node alat/situs.mjs dist` (judul, pratinjau tautan, dan manifest sendiri). Push saja tidak memperbaruinya, harus dibuatkan deployment baru.
- Ligatur huruf dimatikan di CSS, karena "fi" di Pixelify Sans terbaca seperti "A".
- Halaman awal: `menuTodak` dan `santai` membuat ikan berenang lurus santai. Di versi utama ikannya masih berputar melingkar.
