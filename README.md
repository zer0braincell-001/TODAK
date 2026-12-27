# Todak

<img src="logo/logo-panjang.png" width="520" alt="Logo Todak">

Game piksel top-down di laut. Kamu ikan todak yang menyelam makin dalam untuk mengambil kembali cahaya yang ditelan Leviathan. Jalan di browser laptop dan HP, tanpa proses build.

Main di sini: https://todak-fish.vercel.app

## Pasang di Vercel

1. Di Vercel, pilih **Add New**, **Project**, lalu import repo ini.
2. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
3. Klik **Deploy**. Setelah itu tiap push ke `main` memperbarui situsnya.

Semua alamat berkas bersifat relatif, jadi folder ini juga jalan di GitHub Pages atau hosting statis lain.

## Coba di komputer sendiri

Jalankan perintah ini di folder ini, lalu buka `http://localhost:8000`:

```
python3 -m http.server
```

## Saklar

Di `game.js` ada dua saklar untuk mengecek isi game:

| Saklar | Isi | Kegunaan |
|---|---|---|
| `BUKA_CERITA` | `false` | Ganti ke `true` untuk membuka semua bab cerita di Buku laut. |
| `BUKA_SEMUA` | `false` | Ganti ke `true` untuk membuka semua musuh, bos, dan talent di buku. |

## Data pemain

Nama, lencana, rekor, dan zona yang terbuka disimpan di `localStorage` browser pemain. Tidak ada server dan tidak ada data yang dikirim. Karena itu:

- progres tidak ikut pindah ke browser atau perangkat lain
- progres hilang kalau pemain menghapus data situs
- dua orang boleh memakai nama yang sama

## Isi folder

- `CLAUDE.md`, `docs/`: panduan melanjutkan proyek ini
- `alat/`, `uji/`: pembangun gambar dan uji otomatis
- `index.html`: tampilan dan gaya
- `game.js`: seluruh kode game
- `sprites/`: gambar hasil build
- `logo/`, `favicon.png`, `ikon-*.png`, `apple-touch-icon.png`: logo dan ikon situs
- `manifest.webmanifest`: supaya game bisa dipasang di layar utama HP dan terbuka penuh
- `pratinjau.png`: gambar yang muncul saat tautan dibagikan
- `todak.px.js`: sumber semua gambar, dibuat dengan [claude-pxl](https://github.com/crsolver/claude-pxl)
- `*.woff2`: font Pixelify Sans dan Jersey 15, lisensinya ada di `pixelify-LICENSE.txt` dan `jersey15-LICENSE.txt`
