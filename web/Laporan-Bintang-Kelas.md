# Petualangan Galaksi Koko

Catatan versi web sebelum pembaruan mobile 1.1. Untuk status saat ini dan cara menggunakan profil keluarga, buka `README.md` di akar proyek mobile.

Versi ini melanjutkan proyek lokal Bintang Kelas. Pengembangan dilakukan pada salinan proyek. Folder asli buatan Agy di drive D tetap utuh. Buka Bintang-Kelas.html untuk mencoba versi mandiri atau index.html di folder juara-belajar untuk melanjutkan pengembangan.

## Enam dunia Koko

Pilih **Kostum**, ketuk kostum yang ingin dicoba, lalu buka **Lihat peta**. Saat pratinjau, ketuk gambar untuk mengenali tempat itu. Kembali ke koleksi untuk memakai kostum atau menukar bintang. Pratinjau tidak memotong saldo.

Galaksi menggunakan planet, Laut menggunakan karang, Rimba menggunakan pohon, Es menggunakan igloo, dan Surya menggunakan bintang. Kelima tampilan berbagi misi dan rekor yang sama. Pada tema Nusantara, anak mengunjungi Rumah Gadang, Tongkonan, Honai, Joglo, dan Rumah Betang. Masing-masing memiliki kartu budaya dan tiga misi tersendiri. Lihat [panduan Nusantara dan rujukan materi](NUSANTARA.md).

Setiap pilihan kelas menampilkan 15 misi pada peta inti dan 15 misi lain pada peta Nusantara. Tersedia 66 variasi misi inti ditambah 45 variasi Nusantara untuk seluruh jenjang. Berpindah dari peta inti ke Nusantara menampilkan penghitung penyelesaian terpisah. Saldo dan rapor tetap menyatukan pencapaian keduanya.

## Peta inti

Pilih kelas di peta, pilih satu planet atau ikuti saran Koko. Setiap planet menawarkan tiga misi, sehingga satu pilihan kelas menampilkan 15 misi. Dua misi berupa kuis dengan umpan balik dan satu misi berupa permainan mencocokkan tiga kartu. Anak bebas langsung memilih pelajaran yang disukai.

| Planet | Pelajaran | Contoh tantangan |
| --- | --- | --- |
| Angka | Matematika | Menghitung apel, perkalian, persamaan kuadrat |
| Kata | Bahasa Indonesia | Huruf vokal dan suku kata |
| Explorer | Bahasa Inggris | Warna dan bentuk lampau kata kerja |
| Sains | IPAS | Warna, gaya dan satuan energi |
| Harmoni | Pendidikan Pancasila | Musyawarah dan etika berbagi foto |

Satu bintang cukup untuk menandai satu misi selesai. Tiga tanda di bawah planet menunjukkan misi yang telah diselesaikan. Menuntaskan satu planet memberi lencana Penjelajah. Koko menyarankan misi berikutnya, lalu menawarkan kesempatan untuk memperbaiki rekor.

Ada 66 variasi misi untuk sepuluh pilihan jenjang. Misi pertama Planet Angka menyesuaikan kelas. Empat belas misi lain memakai empat kelompok, yaitu PAUD & TK, SD 1–3, SD 4–6 dan SMP 7–9. Beberapa misi mengambil soal dari bank latihan yang sudah tersedia.

## Kostum, tema dan bintang

Anak dapat mencoba keenam penampilan tanpa mengeluarkan bintang. Setelah dikonfirmasi, kostum aktif mengubah ilustrasi Koko, gambar profil, panorama peta, nama dan gambar tujuan, teman perjalanan, warna jalur dan aksen halaman belajar. Penggantian tema juga diterapkan pada halaman rincian, pemilih tujuan, kepala misi dan lencana. Mode fokus mengurangi dekorasi.

| Kostum | Tema | Teman | Harga dalam bintang |
| --- | --- | --- | ---: |
| Astronot Koko | Galaksi Ungu | Roket mini | 0 |
| Penyelam Karang | Samudra Bintang | Ikan badut | 3 |
| Penjaga Rimba | Hutan Kunang-kunang | Tunas terbang | 5 |
| Penjelajah Es | Aurora Salju | Pinguin salju | 8 |
| Penjelajah Nusantara | Pesona Nusantara | Burung enggang | 10 |
| Pangeran Surya | Istana Senja | Burung api | 12 |

Harga awal memungkinkan anak mencoba tema laut setelah satu misi sempurna. Semua kostum tambahan memerlukan 38 bintang. Satu peta memberi paling banyak 45 bintang. Anak dapat menabung untuk kostum yang lebih mahal tanpa membuka yang lebih murah dahulu.

Saldo berasal dari rekor bintang tiap kegiatan dikurangi harga kostum yang sudah dibuka. Pada contoh uji 5 bintang, pembatalan kostum rimba mempertahankan 5. Penukaran kostum laut seharga 3 menyisakan 2 dan rapor tetap mencatat 5. Mengganti kostum yang dimiliki gratis. Peningkatan nilai dari 2 ke 3 memberikan tambahan 1. Menghapus hasil latihan dari Progres tidak menghapus catatan hadiah yang pernah diterima.

Satu alamat dan profil peramban memakai satu riwayat bersama. Mengganti nama belum memisahkan koleksi saudara. Riwayat pada alamat lama hanya dibaca jika tersedia dalam penyimpanan lokal yang sama. Berkas berbeda dan server lokal dapat memakai penyimpanan terpisah. Tidak ada sinkronisasi antarperangkat.

## Pemeriksaan versi galaksi

- Uji pada Microsoft Edge tanpa jaringan mencakup peta, koleksi, halaman tujuan dan misi pada 21 lebar layar dari 320 hingga 1.920 piksel. Pemeriksaan otomatis mencari gambar yang gagal dimuat, elemen melebar dan tumpang tindih pada peta.
- Seluruh 66 variasi misi inti dan 45 variasi Nusantara dijalankan dengan kunci jawaban aplikasi. Pengujian mencakup perolehan dan peningkatan bintang, pembatalan, penolakan saldo kurang, penggunaan ulang, kelima harga, lima lencana, pembacaan nilai lama dan muat ulang. Kesesuaian 30 gambar berbeda di peta, pemilih tujuan, halaman rincian dan layar misi juga diperiksa. Versi proyek dan HTML mandiri diuji terpisah.
- Pemeriksaan ini menguji fungsi dan konsistensi aplikasi. Uji langsung bersama anak serta peninjauan kunci oleh guru tetap diperlukan. Perangkat ponsel diuji melalui simulasi ukuran layar.

## Catatan inspeksi proyek awal

### Temuan yang paling berpengaruh

| Temuan di versi awal | Dampak bagi pengguna | Perubahan yang sudah dibuat |
| --- | --- | --- |
| Sembilan tautan PAUD dan TK di `renderKelasDetail` menuju `#/bab/0/matematika/0`. | Anak memilih warna atau huruf tetapi mendapat materi nilai tempat. | Sembilan kegiatan terpisah dengan 29 pertanyaan. Anak dapat menyentuh apel, mencocokkan bentuk, memilih warna dan berlatih suku kata. |
| `MAPEL_MODUL` dipakai bersama dari kelas rendah sampai SMP tanpa pemisahan tingkat. | Anak kelas 1 dan kelas 9 melihat daftar matematika yang sama. | Ada satu topik matematika utama per kelas 1–9, tiga modul pembaca awal dan kumpulan materi tambahan yang tetap dapat dibuka. |
| Lab pecahan melekat pada bab bahasa, gerhana pada pencernaan, dan blok bilangan pada Pancasila. | Latihan melenceng dari tujuan pembelajaran. | Bab dengan simulasi yang sesuai mendapat lab. Bab lain mendapat perbandingan dua jawaban lengkap dengan penjelasan. |
| Simulasi gerhana memakai jari-jari Bulan 39 dan Matahari 42. Status total bisa muncul meski Matahari masih terlihat. Blok 235 sudah tersusun saat dibuka. | Visual bertentangan dengan keterangan atau tugas sudah terjawab. | Batas tumpang tindih mengikuti ukuran kedua lingkaran. Blok dimulai dari nol, dengan fungsi batal dan ulang. Pecahan menandai hasil pembulatan. |
| Simulasi ujian menampilkan garis kosong, lima jawaban awal dan label waktu tetap. | Peserta tidak dapat memakai simulasi untuk mengukur pemahaman. | Paket STS, SAS dan TKA menggunakan 5, 8 dan 7 soal dari bank materi. Bisa menandai soal, memilih waktu, mengumpulkan, lalu melihat kunci dan pembahasan. |
| Rapor tersimpan setelah setiap klik dan memberi sedikitnya satu bintang bahkan saat semua jawaban keliru. | Nilai bisa berubah saat anak baru memulai latihan atau mencoba pilihan lain. | Latihan dinilai setelah selesai. Pilihan pertama menentukan nilai. Anak bisa mencoba lagi dan nilai terbaik dipertahankan. |
| Beranda panjang mengutamakan penjelasan bagi orang tua. | Pilihan untuk mulai belajar berada jauh di bawah. | Beranda mengutamakan peta petualangan dan akses langsung ke misi. Panduan pendamping, akses, bantuan dan privasi tersedia di bagian bawah. Pernyataan testimoni tanpa verifikasi tidak ditampilkan. |
| Nama panggilan dirangkai langsung ke HTML. Font dimuat dari luar. | Simbol pada nama dapat dibaca sebagai markup. Tampilan bergantung pada koneksi. | Nama ditampilkan sebagai teks, font dibundel, efek suara dimulai dalam keadaan mati. |

### Cakupan materi di luar peta

**25 bab SD dan SMP memuat 51 soal. Sembilan kegiatan PAUD dan TK memuat 29 pertanyaan.** Ini menghitung entri bank soal, bukan jumlah tautan. Kuis cepat dan ujian memilih kembali sebagian pertanyaan tersebut. Sejumlah bab dasar dipakai bersama lintas kelas.

| Jenjang | Contoh yang sudah tersedia |
| --- | --- |
| PAUD | Hitung apel, warna, bentuk |
| TK A | Huruf vokal, hitung mundur, pola warna |
| TK B | Suku kata, penjumlahan bergambar, membandingkan jumlah |
| SD 1–3 | Bilangan 1–10, puluhan dan satuan, perkalian, bacaan awal |
| SD 4–6 | Luas dan keliling, pecahan senilai, rata-rata dan median |
| SMP 7–9 | Persamaan linear, Pythagoras, persamaan kuadrat |

Materi masih berupa latihan pendamping. Belum ada pemetaan lengkap tujuan pembelajaran per kelas dan semester, pengesahan guru, atau validasi kisi-kisi ujian. Di menu Kelas, kelas 7 dan 8 masih berfokus pada matematika. Kelas 9 juga memuat Bahasa Indonesia.

### Verifikasi fitur belajar dasar

- Uji otomatis di Microsoft Edge menggunakan profil sementara. Lebar beranda diuji pada 22 ukuran dari 320 sampai 1.920 piksel. Tampilan ponsel diuji lewat simulasi ukuran layar.
- Seluruh 110 tautan bab dan kegiatan dari pemilih kelas berhasil dibuka, diselesaikan dengan kunci yang tersedia, dan menghasilkan rapor. Pengujian menilai konsistensi fungsi, bukan validasi akademik setiap kunci.
- Uji tambahan mencakup percobaan ulang, penyimpanan setelah muat ulang, penghapusan satu nilai, nama dengan simbol, mode fokus, pengaturan efek suara, lab, dan ketiga paket ujian. Waktu peramban uji dimajukan untuk menguji pengumpulan otomatis.
- Sapaan Koko ditinjau dari tangkapan berurutan, termasuk keadaan diam setelah selesai. Dua pengaturan pengurangan gerak diperiksa terpisah. Tidak ada pengukuran laju bingkai pada perangkat fisik.
- Versi satu berkas dibuka di Edge dalam keadaan jaringan nonaktif. Gambar, font, interaksi puluhan dan satuan, pergantian kelas, serta tata letak cetak diperiksa. Ketersediaan dan pelafalan suara Indonesia bergantung pada perangkat.
- Uji langsung dengan anak, guru, perangkat Android kelas bawah dan Safari iOS masih diperlukan. Tidak ada penerbitan ke internet.

## Urutan pengembangan yang disarankan

1. **Uji dengan anak dan pendamping.** Minta anak memilih kelas, menyelesaikan satu soal, dan membuka hasil tanpa diberi arahan awal. Catat bagian yang perlu dijelaskan orang dewasa dan bahasa yang membingungkan. Lakukan dengan pendamping tanpa merekam identitas anak.
2. **Perdalam materi sebelum memperbanyak hadiah.** Bersama guru, petakan tujuan per kelas dan semester, beri tingkat kesulitan, lalu siapkan beberapa variasi soal untuk setiap konsep. Prioritaskan membaca awal dan penalaran SMP. Pisahkan latihan pengantar, inti, dan pengayaan.
3. **Pisahkan progres saudara.** Tambahkan beberapa profil lokal dengan avatar dan kode internal. Simpan nilai per profil, pilihan pindah anak, dan ekspor atau impor cadangan. Saat ini satu peramban memakai satu riwayat bersama.
4. **Tambahkan dukungan prabaca.** Siapkan rekaman instruksi bahasa Indonesia yang dapat diputar tanpa internet. Untuk aktivitas warna, uji petunjuk berbasis bentuk atau tekstur agar anak tidak bergantung hanya pada persepsi warna.
5. **Beri pendamping ringkasan yang dapat digunakan.** Tampilkan konsep yang perlu diulang dan contoh satu aktivitas di rumah. Hindari peringkat terbuka atau hukuman karena melewatkan hari belajar.
