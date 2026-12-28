# Riwayat keputusan

Masukan pemilik diringkas, bukan kutipan. Angka bot hanya untuk perbandingan.

## 24 Desember 2026, sebelum repo dibuat

| Masukan | Yang dilakukan | Hasil atau alasan |
|---|---|---|
| Mau mencoba `claude-pxl` lewat game sederhana, semua aset dan kode dibuatkan | Arena top-down bertema laut untuk laptop dan HP | 10 gelombang, bos hiu martil |
| Tusukan harus searah hadap, dan perlu tombol di HP | Bantuan bidik dibuang, tombol Tusuk dibuat | Lebih sulit, jadi area kena dilebarkan |
| Tiap bos turun makin dalam, gelap, dan monster. Talent lebih banyak. Ubur-ubur dan buntal terasa sama | Empat zona, 12 talent, ubur-ubur jadi pagar, buntal jadi bom | Dikerjakan bertahap supaya sumber ketidakseimbangan mudah dicari |
| Terlalu gampang. Petir dan remora terlalu kuat | Tiap talent diukur satu per satu | Biang utama ternyata mutiara. Pulih tiap 20 jadi 35. Bot menengah dari 11/12 jadi 3/12 tamat |
| Setuju lanjut | Tengah Malam: sungut, belut, sungut raksasa, kutukan | |
| Mata palung terlalu terang | +50% jadi +20%, harganya ikut turun | |
| Musuh kurang terasa, dan harusnya lebih gelap | `dark` 0,96. Gigitan sungut meredupkan cahaya, belut menghabiskan tusukan | |
| Kerumunan membuat pemain tetap kena saat melesat dari isapan. Isapannya sendiri sudah pas | Ikan lain kabur saat isapan, jumlah dibatasi | Kena ikan lain dari 1 di 4 isapan jadi 1 di 35 |
| Mekanik sungut menarik, buat lebih pintar | Hanya bergerak di gelap, makan mutiara asli, berkelompok, membidik arah renang | Bot lugu digigit 2 kali per permainan, tadinya 1,4 |
| Palung dua fase: diam-diam lalu brutal | Pemicu gabungan: jantung dan meter bising | Menyelinap 6/12, sengaja ribut 0/12 untuk bot menengah |
| Tidak paham cara melawan kepiting | Capit tersangkut 1,5 detik, punggung menyala, tulisan "KEBAL DEPAN!" | Diakui sebagai kesalahan desain |
| Minta buku panduan dengan klip, terkunci sampai ditemui | Buku laut | Klip dimainkan mesin game |
| Jadikan buku sungguhan dengan statistik, pastikan orientasi, perbaiki zoom HP, pilih zona setelah Main | Landscape dikunci, zoom tetap, buku berhalaman | |
| Zona terkunci sampai tamat, tambah Endless tide | Keduanya, plus bos 2 hati | Bot menengah membuka zona berikutnya 6 sampai 9 dari 12 |
| Klip bisa diperbesar, siap versi 1.0 | Perbesar/Kecilkan, nomor versi | v1.0 |
| Kunci buku, musik bos lebih seram, tambah cerita, tetap v1.0 | Musik per bos, 5 bab cerita | |
| Ceritanya mana? Harus bisa diputar ulang dari buku | Tombol Cerita di menu dan tab di buku | Sebelumnya terlalu tersembunyi |
| Lencana dan username | 24 lencana, 6 gelar, kartu pemain | Bot mendapat 23 dari 24 lewat main biasa |

## 24 Desember 2026, setelah repo dibuat (lihat juga `git log`)

| Masukan | Yang dilakukan |
|---|---|
| Masukkan ke GitHub dan Vercel | Repo diisi, cerita dikunci di versi rilis |
| Minta logo, paruhnya harus lurus dan tajam | Lambang, logo panjang, ikon, gambar pratinjau |
| Tombol suara tidak jalan | Tertutup lapisan menu, dinaikkan. Diuji di 10 layar kali 4 ukuran |
| Talent sudah didapat tapi tidak terbuka di buku | Pencatatan diperbaiki |
| Minta latihan singkat dan layar penuh otomatis | Latihan 3 langkah. Layar penuh butuh satu sentuhan karena aturan browser |
| Di HP tidak berpengaruh. Logo kurang dipamerkan. Petunjuk bawah memenuhi layar | Menu baru dengan logo besar dan rak lencana. Petunjuk untuk iPhone |
| Android tetap tidak bisa. Layar nama jangan tegak | Layar "Sentuh untuk mulai", semua layar landscape, alasan kegagalan ditampilkan |
| Memberi alamat situs | Pratinjau diarahkan ke alamat benar, kedipan saat latihan diperbaiki |
| Menyatakan bagus dan selesai | |

## 27 Desember 2026

Dokumen, alat, dan uji dimasukkan ke repo supaya bisa dilanjutkan dari akun Claude lain. Kode game tidak berubah.

## 28 Desember 2026: versi portal (cabang terpisah, belum masuk `main`)

Pemilik ingin mencari penghasilan lewat portal game seperti CrazyGames, dan minta dicoba tanpa menyentuh yang utama. Mode Selam: langsung main, zona ganti tiap 2-3 gelombang, bos pertama di gelombang 6, lalu tanpa ujung.

Diukur dengan bot yang reaksinya telat 0,3 detik, 40 permainan dipercepat per versi. Bot bukan manusia, jadi angkanya hanya untuk membandingkan:

| | Versi utama dari gelombang 1 | Selam |
|---|---|---|
| Tumbang di bos pertama | 32 dari 40 | 5 dari 40 |
| Lama main, nilai tengah | 80-90 detik | 94-106 detik |

Tumbangnya sekarang tersebar di gelombang 3 sampai 11. Lamanya belum banyak bertambah. Rasa main, HP asli, dan suara belum diuji.

Pemilik minta titik simpan supaya mati di tengah tidak mengulang dari nol. Bot sampai ke Palung (gelombang 9) dalam nilai tengah sekitar 5 menit, tanpa titik simpan sekitar 10 menit (12 percobaan per cara, termasuk semua kematian).

Pemilik mempertanyakan endless yang tidak ada titik simpan dan tidak ada akhirnya, lalu memilih: tamat di Leviathan (gelombang 20) dengan titik simpan tiap 3 gelombang, endless jadi bonus. Bot yang tahu semua posisi musuh menamatkan 9 dari 9 percobaan, 6-11 menit, paling banyak 6 kali mati. Untuk manusia belum diuji.

Pemilik menilai tingkat kesulitannya sudah pas, lalu minta sisa usulan dibuat plus leaderboard, dan memilih nama Swordfin. Ditambahkan: Selam harian, Arus 1-5 setelah tamat, papan peringkat (servernya belum dinyalakan), tombol iklan yang hilang sendiri, dan bahasa Inggris.

Bot yang sama (telat 0,15 detik, sekali main tanpa titik simpan, 45 detik uji per cara): tanpa arus paling sering sampai gelombang 20, arus 1 gelombang 9-20, arus 5 gelombang 2-12. Selam harian 9-24 dengan beberapa yang jauh lebih dalam. Untuk manusia belum diuji.

Pemilik bertanya apakah perlu pengaturan. Dibuat kecil: musik, efek suara, guncangan layar, letak tombol Tusuk di HP, bahasa.

Pemilik menilai semua tombol baru jelek. Dibuat ulang: tepi piksel dengan ikon, satu gaya di semua layar, tombol kecil di pojok dipindah ke baris di bawah tombol utama, pengaturan jadi ikon gir.

Pemilik: panah penunjuk jantung di fase diam-diam kadang tertutup. Panahnya dipindah dari tepi layar ke sekitar ikan, dan bentuknya dibuat lebih runcing supaya arahnya jelas.

Pemilik: crosshair di cover tidak relevan, lalu minta cover seperti pertarungan yang di-pause. Cover dibuat ulang jadi duel todak dan cumi raksasa.

Pemilik minta suara lebih bagus dan ada lagu tema saat bertarung. Dibuat lagu tema dan melodi bos, efek suara diberi bobot. Hanya diukur volume dan frekuensinya, belum didengar pembuatnya.

Pemilik: cover duel terlihat seperti buatan AI karena kebanyakan efek. Dibuat simpel: ikan, cumi, judul, laut polos. Tanpa ledakan, garis kecepatan, dan percikan.

Pemilik: latar cover jangan sepolos itu. Latarnya memakai laut Terumbu asli dari `arena_siang.png`.

Pemilik: efek dash jadi aneh. Yang berubah hanya suaranya, jadi desis aslinya dikembalikan.

Pemilik: tidak ada skor terbaik. Yang tercatat dan tampil hanya kedalaman, dan "Rekor skor" di kartu pemain selalu 0 di versi portal. Sekarang skor terbaik tampil di layar kalah, halaman awal, dan kartu pemain.

Pemilik minta skor terbaik jadi stiker bersinar seperti stiker diskon di kanan atas bagian endless. Dipasang di tombol Main/Lanjut dan tombol Endless.

Pemilik minta Swordfin punya situs Vercel sendiri, berdampingan dengan Todak.
