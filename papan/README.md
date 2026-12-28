# Papan peringkat Swordfin

Server kecil terpisah dari game (tidak ikut tayang bersama game, lihat `.vercelignore`). Satu alamat, `/api/papan`: GET mengambil 50 teratas dan peringkat sendiri, POST menyetor skor.

## Menyalakan

1. Buat project Vercel baru dari repo ini, **Root Directory** diisi `papan`.
2. Di project itu buka **Storage**, tambahkan **Upstash for Redis**. Env `KV_REST_API_URL` dan `KV_REST_API_TOKEN` terisi sendiri.
3. Isi alamatnya di `index.html` game: `<html lang="id" data-portal data-papan="https://ALAMAT/api/papan">`. Selama kosong, semua tombol peringkat hilang.

## Yang disimpan

- Per pemain: id acak dari browser, nama yang diisi sendiri, gelombang, dan skor. Hanya setelah pemain memencet "Ikut peringkat".
- Papan harian hilang sendiri setelah 4 hari. Papan sepanjang masa menyimpan 5.000 teratas.
- Alamat IP tidak disimpan; yang dipakai pembatas hanya sidik acaknya, hilang setelah semenit.

Skor datang dari browser pemain, jadi yang benar-benar niat curang tetap bisa. Penjaganya hanya batas kewajaran, pembatas kiriman, dan penyaring nama.
