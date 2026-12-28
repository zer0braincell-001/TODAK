# Arahan desain yang berlaku

Nomor gambar merujuk ke `docs/layar/`.

## Inti

- Pemain adalah ikan todak. Satu-satunya serangan: melesat dan menusukkan paruh.
- Tusukan terbatas (awal 2) dan terisi pelan, tetapi musuh yang mati mengembalikan satu. Menyerang beruntun lebih untung daripada kabur.
- Kesulitan datang dari **membaca ancaman dan mengambil keputusan**, bukan dari jumlah musuh.
- Setiap zona mengubah cara main, bukan hanya menambah angka.
- Makin dalam makin gelap, dan ikannya makin seperti monster.

## Kontrol

| | Laptop | HP |
|---|---|---|
| Berenang | WASD atau panah | Tahan dan geser di mana saja |
| Tusuk | Spasi, searah hadap. Klik mouse ke arah kursor, dengan bantuan bidik kecil | Tombol **Tusuk** kanan bawah, searah hadap |
| Jeda | P atau Esc | Tombol jeda |
| Suara | M | Tombol suara |

Bantuan bidik pernah ada dan sengaja dibuang karena membelokkan tusukan.

## Zona

| Zona | Gelombang | Suasana | Ancaman khas | Bos |
|---|---|---|---|---|
| Terumbu (07) | 1-5 | Terang, hijau toska | Belajar kapan boleh menusuk | Hiu martil (12) |
| Laut Senja (08) | 6-10 | Biru gelap, bangkai kapal | Viper dari tepi cahaya | Cumi raksasa (13) |
| Tengah Malam (09) | 11-15 | Hampir hitam total, retakan lava redup | Mana mutiara yang asli | Sungut raksasa (14) |
| Palung (10, 11) | 16-20 | Tulang paus, lalu merah | Menyelinap, lalu brutal | Leviathan (15) |

- Tengah Malam **harus sangat gelap** (`dark 0.96`, jarak cahaya 78). Ini permintaan langsung pemilik.
- Lava hanya hiasan, jadi harus tetap redup supaya tidak disangka bahaya.
- Zona berikutnya terbuka setelah bos zona sebelumnya kalah. Endless tide terbuka setelah Leviathan.
- Zona dipilih setelah menekan **Main** (05), bukan dari menu.

## Musuh: tiap jenis punya akibat berbeda

| Musuh | Perilaku | Cara melawan |
|---|---|---|
| Piranha | Mundur, bergetar, menerkam lurus | Tusuk, atau hindari terkamannya |
| Ubur-ubur | **Pagar**: yang berdekatan menyambung listrik | Lewati jeda, tusuk saat tidak menyala |
| Cumi | Menembak tinta dari jauh | Tinta bisa ditusuk |
| Buntal | **Bola bom**: berduri saat kembung | Tusuk saat kembung supaya mental ke musuh lain |
| Viper | Mengintai di tepi cahaya, menerkam | Lihat taring dan matanya |
| Sungut | Umpan palsu mirip mutiara | Mutiara asli tertarik ke pemain, yang palsu tidak |
| Belut | Menyedot. Tertelan = tusukan habis | Melesat menjauh, atau serang dari samping |
| Mutan | Buta, mengejar suara, menerkam beruntun | Hindari beberapa terkaman, lalu balas |
| Kerangka | Bangkit sekali dari tumpukan tulang | Tusuk tumpukannya |
| Kepiting | Kebal dari depan | Pancing jepitannya. Kalau meleset, capitnya tersangkut 1,5 detik dan punggungnya menyala (luka dobel) |

Ubur-ubur dan buntal dulu terasa sama. Pemisahan "pagar" dan "bola bom" dibuat untuk itu, jangan disatukan lagi.

### Ikan sungut, mekanik favorit pemilik

- Hanya bergerak **di luar cahaya**. Kena cahaya, dia membeku dan berpura-pura jadi mutiara.
- Saat pindah, umpannya padam. Dia bisa memakan mutiara asli lalu duduk di tempatnya.
- Berburu berkelompok: satu di depan arah renang, yang lain memutar ke belakang.
- Terkamannya membidik ke arah renang pemain. Digigit = cahaya separuh selama 5 detik.
- Mulai gelombang 13 umpannya ikut bergoyang dan dia kadang mengelak.
- Panah penunjuk di tepi layar tidak boleh membongkar penyamarannya.

### Isapan harus adil

Pemilik menyebut isapannya "udah oke", jadi kekuatannya jangan diubah. Yang dibenahi kerumunannya: ikan lain kabur selama isapan, isapan tidak menarik mereka, hanya satu penyedot dalam satu waktu, dan pemain kebal sedikit lebih lama saat melesat keluar.

## Palung dua fase (usul pemilik)

1. **Diam-diam:** monster tidur, penjaga buta berkeliling ke arah suara. Ada 2 atau 3 jantung yang harus ditusuk. Tiap tusukan mengisi meter **BISING**.
   Panah penunjuk jantung mengitari ikan, bukan di tepi layar, karena di tepi sering tertutup panel dan tombol (permintaan pemilik). Panahnya hilang kalau jantungnya sudah dekat.
2. **Pemicu:** semua jantung pecah, atau ketahuan lebih dulu.
3. **Brutal:** arena merah. Kalau berhasil menyelinap, monster mulai lumpuh dan tusukan terisi dua kali lebih cepat. Kalau ketahuan, monster lebih ganas dan ada bala bantuan.

Leviathan memakai pola yang sama: tidur melingkar, hancurkan lima ruas menyala, dia mengamuk, lalu tidur lagi. Kepalanya baru bisa dilukai setelah semua ruas habis.

## Bos

- Serudukan semua bos, gigitan kepala Leviathan, dan ditelan Sungut raksasa = **2 hati**. Lainnya 1 hati. Hati awal 4.
- Sungut raksasa memadamkan semua cahaya. Dari beberapa umpan, yang asli **berkedip dua kali**. Menusuk yang palsu menyebar tinta.

## Endless tide

Tiap 5 gelombang pasang berganti. Dua puluh gelombang pertama berurutan, setelah itu zona acak dengan tamu dari zona lain dan Martil merah.

| Pasang | Aturan |
|---|---|
| Merah | Musuh lebih cepat, mutiara dobel |
| Arus deras | Semua terseret ke satu arah |
| Air keruh | Jarak pandang menyempit |
| Purba | Darah musuh bertambah, poin dobel |

## Keseimbangan yang sudah disepakati

- Mutiara memulihkan 1 hati tiap **35**. Pernah 20, dan itu biang utama game terlalu gampang.
- Luka dari petir, racun, dan teman = **0,5** (`AUTO`) dan tidak menambah combo.
- Rantai petir **melumpuhkan**, bukan membunuh. Remora sengaja lemah. Dua ini dulu dikeluhkan terlalu kuat.
- Mata palung hanya +20% cahaya dan musuh +8% cepat. Versi +50% menghilangkan rasa gelap.
- Kutukan: satu tingkat, selalu ada harganya, muncul mulai Tengah Malam.
- Selubung gelembung adalah talent bertahan terkuat. Itu kandidat pertama kalau perlu dipotong.

## Cerita: "Cahaya yang ditelan"

Terumbu dulu diterangi **Mutiara Induk**. Suatu malam Leviathan naik dan menelannya. Ikan-ikan jadi gelap dan lupa siapa temannya. Satu todak menyelam untuk merebut cahaya itu.

| Bab | Diputar saat | Inti |
|---|---|---|
| Cahaya yang ditelan | Pertama kali Main | Mutiara hilang, todak menyelam |
| Serpihan pertama | Turun ke Laut Senja | Hiu martil dulunya penjaga gerbang |
| Paruh yang patah | Turun ke Tengah Malam | Dia bukan todak pertama yang mencoba |
| Penjaga yang lama | Turun ke Palung | Sungut takut gelap. Tulang itu milik Paus Tua, penjaga sebelumnya |
| Pasang | Leviathan kalah | Leviathan ingin melihat, bukan lapar. Mutiara pecah jadi ribuan butir dan pasang membawanya, itulah Endless tide |

Aturan: adegan piksel dengan teks singkat, bisa dilewati, muncul sekali, dan bisa diputar ulang dari Buku laut. Teks lengkapnya ada di `STORY` dalam `game.js`.

## Buku laut (18 sampai 26)

- Buku sungguhan: sampul terbuka, halaman berbingkai, animasi balik halaman, pembatas berwarna Musuh, Bos, Talent, Cerita, Lencana, Tutup.
- Satu lembar satu monster. Kiri: gambar bergerak dan statistik. Kanan: penjelasan dan klip yang baru terbuka setelah dipencet, bisa diperbesar.
- Bos punya klip per jurus, talent per tingkat.
- Isi terkunci sampai ditemui. Cerita terkunci sampai didatangi. Tidak boleh ada bocoran.
- Klip adalah adegan yang dimainkan mesin game, bukan video.

## Tampilan

- **Pixel art satu palet** di `todak.px.js`. Ikan digambar dari atas dalam 16 arah dengan garis luar gelap.
- Warna antarmuka: tinta `#10203f`, emas `#ffd23f`, busa `#e4f8d8`, karang `#e0364c`, kertas buku `#f1e3bd` (karang untuk tanda "baru"), biru untuk tombol kedua. Lihat `:root` di `index.html`.
- Font: **Pixelify Sans** untuk huruf, **Jersey 15** untuk angka karena angka 5 di Pixelify mirip huruf S.
- **Landscape di semua layar.** HP yang dipegang tegak menampilkan panggung yang diputar 90 derajat. Jarak pandang dikunci supaya tidak menjauh di HP.
- **Pembuka HP (01):** logo besar dan "Sentuh untuk mulai". Sentuhan itu menyalakan suara, layar penuh, dan kunci landscape, baru nama ditanyakan (02).
- **Menu (03, 04):** logo besar, tiga tombol (Main, Buku laut, Cerita), dan rak 24 lencana. Tidak ada petunjuk kontrol di bawah, karena menurut pemilik memenuhi layar.
- **Logo:** todak menembus Mutiara Induk di dalam cincin emas. Paruh **lurus, tajam, tidak melengkung**, dan keluar dari cincin.
- **Lencana:** perunggu bundar, perak segi delapan, emas bergerigi, palung berduri. Yang belum didapat abu-abu, yang rahasia siluet.
- Kabar lencana mengecil di tengah pertarungan supaya tidak menutupi musuh.

## Suara

Semua disintesis dengan WebAudio, tanpa berkas audio. Saat bertarung ada lagu tema (`tema`, `LAGU`): D minor, 32 birama, dibawakan berbeda di tiap zona (`ZT`). Antargelombang lagunya mengecil jadi petikan dan bas, lalu drum dan melodi masuk lagi saat musuh datang. Combo di atas 5 menambah oktaf. Lagu bos memakai dasar seram di bawah ini ditambah melodi dan drum (`KAIT`). Nada tusukan naik mengikuti tangga nada lagunya. Musik bos harus **seram**: hening sebentar, dengung rendah, detak, nada sumbang, jeritan, dan makin cepat saat darah bos menipis. Tiap bos punya nada dan tempo sendiri (`DOOM`). Fase diam-diam di Palung hanya berdetak.

## Nama pemain

Cuma username, maksimal 12 karakter, ditanya sekali, boleh dilewati, disimpan di browser. Bukan akun.

## Sudah ditolak atau dibuang

- Bantuan bidik untuk Spasi dan tombol Tusuk
- Kerumunan musuh, terutama saat isapan
- Petir yang membunuh beruntun dan remora yang membunuh sekali gigit
- Tombol lompat zona di menu utama
- Layar nama dan petunjuk dalam posisi tegak
- Deretan petunjuk di bawah menu
- Paruh melengkung di logo
- Buku yang terbuka semua untuk pemain
