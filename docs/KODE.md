# Peta kode

Tanpa kerangka kerja, tanpa bundler. `index.html` berisi markup dan gaya, `game.js` berisi seluruh logika dalam satu blok, `sprites/` hasil dari `todak.px.js`.

## Urutan bagian di `game.js`

| Bagian | Nama kunci |
|---|---|
| Panggung, putar layar, zoom | `ST`, `spotOf`, `resize` |
| Gambar dan ukuran sel | `CELL`, `FOES`, `IMG`, `SHADOW`, `cell`, `text` |
| Zona dan pasang | `ZONES`, `MODS`, `tideOf`, `eff`, `mod`, `setStage`, `contain` |
| Suara dan musik | `audio`, `tone`, `hiss`, `SFX`, `DOOM`, `PLOT`, `trackNow`, `music` |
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
