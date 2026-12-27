# Todak: baca ini dulu

Game piksel top-down di laut, landscape, jalan di browser laptop dan HP. Live: https://todak-fish.vercel.app. Versi tampil **1.0**.

Proyek ini dipindahkan dari chat lain. Sebelum mengusulkan atau mengubah apa pun, baca berurutan:

1. `docs/SERAH-TERIMA.md`: status terakhir, yang belum beres, dan yang tidak ikut pindah
2. `docs/DESAIN.md`: arahan desain yang **sudah disetujui** pemilik, dan yang sudah ditolak
3. `docs/KODE.md`: peta kode, simpanan data, cara mengubah gambar, jebakan yang pernah kejadian
4. `docs/RIWAYAT.md`: urutan masukan pemilik, keputusan, dan angka hasil uji
5. `docs/layar/`: tangkapan layar tiap tampilan yang disetujui. Ini pengganti mockup.

Kalau dokumen dan kode berbeda, kode yang benar. Perbarui dokumennya.

## Cara kerja dengan pemilik

- Bahasa Indonesia santai, pakai **gue/lo**. Ringkas, langsung, hampir tanpa emoji.
- Jadi lawan pikir yang kritis: sebut kelemahan dan risiko, jangan asal setuju atau memuji.
- Masukannya sering pendek ("terlalu gampang", "kurang berimpact"). Cari penyebabnya, ukur kalau bisa, baru ubah.
- "Boleh" atau "langsung saja" berarti kerjakan usulan terakhir.
- Akui yang belum diuji. Bot dan simulasi bukan bukti rasa main, suara, atau HP asli.
- Teks di dalam game memakai **kamu**, bukan gue/lo.

## Aturan yang tidak boleh dilanggar

- Tusukan dari Spasi dan tombol Tusuk lurus ke arah hadap. Tanpa bantuan bidik.
- Tidak ada kerumunan. Sedikit musuh dengan ancaman yang jelas.
- Semua yang bisa melukai harus punya bagian yang menyala di zona gelap.
- Semua layar landscape, termasuk layar nama dan petunjuk.
- `BUKA_CERITA` dan `BUKA_SEMUA` di `game.js` harus `false` di `main`.
- Versi tetap 1.0 sampai pemilik minta ganti.

## Alur kerja

`main` langsung tayang lewat Vercel. Tidak ada proses build: yang di-push itulah yang dimainkan orang.

```
node --check game.js              # wajib setelah tiap ubahan
node uji/semua.cjs                # semua uji, sekitar 10 menit
node uji/semua.cjs suara lencana  # sebagian
node uji/tangkap.cjs              # perbarui docs/layar setelah tampilan berubah
bash alat/gambar.sh salin         # bangun ulang sprites/ dari todak.px.js
```

Pertama kali: `cd uji && npm install && npx playwright install chromium`.

`docs/`, `uji/`, `alat/`, dan berkas ini tidak ikut tayang (`.vercelignore`), tapi repo-nya **publik**. Jangan menaruh data pribadi.
