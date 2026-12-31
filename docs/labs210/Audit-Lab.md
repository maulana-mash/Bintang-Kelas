Setelah saya inspeksi satu per satu, menurut saya **Lab Bintang Kelas perlu dikembangkan menjadi tempat anak benar-benar bereksperimen, mengamati perubahan, dan menemukan jawaban sendiri**.

Saat ini beberapa lab sudah memiliki dasar yang bagus, terutama Lab Magnet, Jam, dan Listrik. Namun, sebagian lainnya masih terasa seperti kalkulator dengan ilustrasi atau kuis pilihan ganda yang diberi tampilan eksperimen.

Saya sudah memeriksa versi lokal **Bintang Kelas v2.0.2**, mencoba seluruh 17 lab dan 6 permainan tambahan, membaca percakapan Mentari Pagi Engineering (MPE), memeriksa kode pratinjau 3D MPE, serta menguji beberapa perhitungan dan hubungan antara soal dengan lab.

Karena Anda menggunakan `/diskusi`, **saya belum mengubah kode proyek Bintang Kelas**. Berikut hasil audit dan konsep pengembangan yang saya sarankan.

---

# 1. Perbaikan kartu aktivitas di beranda

Pada gambar pertama, saya berhasil mereproduksi masalah transparansi tersebut.

Ketika kursor diarahkan ke kartu **Kuis cepat**, latar belakang putih berubah menjadi putih dengan opasitas sekitar 14%. Akibatnya, warna gelap dari tema Nusantara muncul di belakang tulisan sehingga sulit dibaca.

Penyebabnya ada pada aturan `.clear:hover` di `web/styles.css`.

### Konsep perbaikannya

Saya menyarankan efek **Expand Preview** untuk seluruh kartu aktivitas.

| Kondisi | Respons visual |
|---|---|
| Normal | Kartu putih solid dengan ilustrasi dan deskripsi |
| Kursor mendekat | Kartu sedikit terangkat dengan bayangan lembut |
| Kursor di atas kartu | Kartu membesar sekitar 3%, ilustrasi membesar sekitar 12% |
| Preview terbuka | Muncul informasi tambahan dan tombol aksi |
| Ditekan | Efek tekan lembut sebelum berpindah halaman |
| HP | Preview melalui tombol informasi kecil, sementara ketukan utama tetap langsung membuka aktivitas |

Informasi yang muncul juga disesuaikan dengan aktivitasnya.

| Aktivitas | Informasi tambahan saat preview |
|---|---|
| Kuis Cepat | Jumlah soal, kelas aktif, dan topik |
| Lab Interaktif | Jenjang dan contoh eksperimen yang tersedia |
| Latihan Ujian | STS, SAS, TKA dan kelas yang aktif |
| Ikuti Irama | Contoh pola ketukan dengan animasi |
| Latihan Dunia | Kostum aktif dan ilustrasi teman Koko |

Saya akan mempertahankan warna putih solid, memberikan aksen sesuai kostum aktif, dan memastikan efek pembesaran tidak menggeser kartu lain.

---

# 2. Penamaan ulang seluruh 17 Lab

Saya setuju dengan pertimbangan Anda mengenai nama lab. Nama seperti **Lab Bangun**, **Lab Alam**, dan **Skala Denah** memang pendek, tetapi anak maupun orang tua sulit mengetahui seluruh materi yang tersedia di dalamnya.

Saya menyarankan judul yang cukup deskriptif, kemudian diberikan satu kalimat pendek yang menjelaskan kegiatan anak.

## A. PAUD & TK — 5 Lab

| No. | Nama saat ini | Usulan nama baru | Deskripsi di kartu |
|---|---|---|---|
| 1 | Campur Warna | **Keajaiban Warna dan Cahaya** | Campurkan cahaya merah, hijau, dan biru. |
| 2 | Bentuk & Pola | **Bermain Bentuk dan Pola** | Cocokkan bentuk dan lanjutkan pola warna. |
| 3 | Timbang Benda | **Timbangan Berat dan Ringan** | Cari benda yang lebih berat dan buat timbangan seimbang. |
| 4 | Jam Harian | **Mengenal Waktu dan Kegiatan Harian** | Kenali pagi, siang, sore, dan malam bersama Koko. |
| 5 | Coba Magnet | **Magnet dan Benda yang Menempel** | Tebak benda mana yang bisa ditarik magnet. |

## B. SD — 7 Lab

| No. | Nama saat ini | Usulan nama baru | Deskripsi di kartu |
|---|---|---|---|
| 6 | Lab Magnet | **Magnet dan Kutub Magnet** | Uji sembilan benda dan pelajari gaya tarik serta tolak. |
| 7 | Lab Jam | **Jam dan Waktu Dua Bahasa** | Putar jarum jam dan baca waktu dalam bahasa Indonesia dan Inggris. |
| 8 | Lab Listrik | **Rangkaian Listrik Seri dan Paralel** | Pasang lampu, atur sakelar, dan amati aliran listrik. |
| 9 | Lab Pecahan | **Pecahan dan Takaran Dapur** | Bagi kue, warnai pecahan, dan ukur isi gelas. |
| 10 | Lab Bangun | **Nilai Tempat dan Jaring-Jaring Bangun Ruang** | Susun bilangan dan lipat kubus serta balok. |
| 11 | Lab Alam | **Gerhana, Gravitasi, dan Rantai Makanan** | Amati peristiwa alam, benda jatuh, dan keseimbangan ekosistem. |
| 12 | Lab Gizi | **Gizi dan Kesehatan** | Susun makanan seimbang dan pelajari pancaindra manusia. |

## C. SMP — 5 Lab

| No. | Nama saat ini | Usulan nama baru | Deskripsi di kartu |
|---|---|---|---|
| 13 | Asam & Basa | **Asam, Basa, dan Skala pH** | Uji larutan menggunakan indikator dan pecahkan misteri cairan. |
| 14 | Skala Denah | **Geometri 3D dan Skala Denah** | Putar bangun ruang, buka jaring-jaring, dan rancang denah. |
| 15 | Detak Jantung | **Detak Jantung dan Energi Tubuh** | Amati perubahan denyut nadi dan penggunaan energi. |
| 16 | Gaya & Tuas | **Tuas, Gaya, dan Hukum Ohm** | Seimbangkan tuas dan hitung arus rangkaian listrik. |
| 17 | Lab Detektif | **Forensik dan Analisis Bukti** | Selidiki massa jenis, pH noda, dan waktu kejadian. |

Untuk tampilan kartu, judul boleh menggunakan dua atau tiga baris. Saya juga menyarankan setiap kartu memiliki ilustrasi yang secara langsung menggambarkan eksperimennya.

Jadi anak bisa mengenali kegiatan yang ingin dimainkan meskipun kemampuan membacanya masih terbatas.

---

# 3. Perbaikan rumus dan sistem perhitungan

## A. Permasalahan tabung dengan jari-jari 7 cm

Saya menemukan penyebab hasil desimal pada gambar Anda.

Saat ini program menggunakan `Math.PI`, yaitu nilai π dengan presisi kalkulator.

Untuk contoh yang Anda berikan:

- Jari-jari = 7 cm
- Tinggi = 20 cm

Rumus luas permukaan tabung:

\[
L=2\pi r(r+t)
\]

Rumus volume tabung:

\[
V=\pi r^2t
\]

Perbandingan hasilnya sebagai berikut.

| Metode perhitungan | Luas permukaan | Volume |
|---|---:|---:|
| π ≈ 22/7 | **1.188 cm²** | **3.080 cm³** |
| π ≈ 3,14 | 1.186,92 cm² | 3.077,20 cm³ |
| π kalkulator | 1.187,52 cm² | 3.078,76 cm³ |

Hasil yang muncul pada aplikasi sekarang sebenarnya benar secara matematis. Namun, saya memahami maksud Anda karena dalam latihan sekolah, anak biasanya diperkenalkan dengan pendekatan 22/7 untuk jari-jari kelipatan tujuh.

### Solusi yang saya sarankan

Tambahkan pilihan metode perhitungan π.

| Mode | Cara kerja |
|---|---|
| **Otomatis sekolah** | Menggunakan 22/7 ketika jari-jari berupa kelipatan tujuh, dan 3,14 untuk nilai lainnya |
| 22/7 | Selalu menggunakan pendekatan 22/7 |
| 3,14 | Selalu menggunakan pendekatan 3,14 |
| Kalkulator | Menggunakan nilai π berpresisi tinggi |
| Bentuk eksak | Menampilkan hasil dalam bentuk π, misalnya 980π cm³ |

Mode otomatis sekolah menjadi pilihan awal untuk belajar. Apabila soal menentukan nilai π tertentu, nilai pada soal tersebut yang harus diikuti.

Saya juga ingin menambahkan tombol **Lihat Cara Menghitung**.

Ketika ditekan, anak melihat langkah-langkah berikut.

\[
\begin{aligned}
V&=\pi r^2t\\
&\approx\frac{22}{7}\times7\times7\times20\\
&=22\times7\times20\\
&=3.080\ \text{cm}^3
\end{aligned}
\]

Angka yang berasal dari jari-jari dan tinggi bisa diberi warna berbeda, mengikuti warna garis pengukuran pada objek 3D.

## B. Hasil audit rumus lainnya

Saya menguji **900 kombinasi ukuran bangun ruang** pada implementasi sekarang, terdiri dari 300 kombinasi masing-masing untuk tabung, kerucut, dan prisma segitiga siku-siku dengan tinggi segitiga tetap 6 cm.

Seluruh hasil numeriknya sesuai dengan rumus yang digunakan. Namun, terdapat masalah pada cara menampilkan hasil dan beberapa mekanisme eksperimen.

| Materi | Hasil pemeriksaan | Perbaikan yang dibutuhkan |
|---|---|---|
| Tabung | Rumus benar | Pilihan π dan langkah pengerjaan |
| Kerucut | Rumus benar | Tampilkan garis pelukis dan cara menghitungnya |
| Prisma segitiga | Benar untuk alas segitiga siku-siku | Perjelas jenis alas dan tambahkan jenis segitiga lain |
| Skala denah | Perhitungan panjang dan luas benar | Perbaiki proporsi gambar serta tambahkan pencarian skala |
| Pecahan | Ada kesalahan penyajian pembulatan | Gunakan pecahan eksak dan tanda pendekatan |
| Konversi liter | Ada hasil ekuivalensi yang keliru | Pertahankan presisi sebelum konversi |
| Gravitasi | Rumus benar | Hapus hasil pengukuran lama ketika tinggi berubah |
| Tuas | Rumus benar, beberapa konfigurasi mustahil diselesaikan | Perbaiki rentang penggeser |
| Hukum Ohm | Rumus dasar benar | Perbaiki pembulatan dan tampilkan langkah perhitungan |
| Massa jenis | Rumus benar | Tambahkan alat ukur dan konversi satuan |
| Jam analog | Sudut jarum benar, ada bug interaksi | Perbaiki pemilihan jarum dan pergeseran jam |

### Tiga masalah yang cukup penting

**1. Lab Pecahan menghasilkan konversi yang menyesatkan.**

Saya mencoba mengisi ⅛ gelas berkapasitas 100 mL. Aplikasi menampilkan:

> 0,01 L = 12,5 mL

Padahal hasil yang benar:

\[
\frac18\times100=12,5\text{ mL}=0,0125\text{ L}
\]

Ini perlu diperbaiki karena anak bisa menghafal nilai konversi yang salah.

**2. Lab Tuas dapat memberikan tantangan yang mustahil.**

Saya mencoba konfigurasi berikut.

- Lengan kuasa 1 meter.
- Lengan beban 10 meter.
- Beban 100 N.

Gaya yang diperlukan adalah 1.000 N, sedangkan penggeser gaya saat ini maksimal 200 N.

Anak tidak akan bisa menyelesaikannya meskipun sudah memahami rumus.

**3. Lab Hukum Ohm menggunakan pembulatan yang membuat persamaan terlihat tidak tepat.**

Aplikasi menampilkan:

\[
12\text{ V}=4,5\text{ A}\times2,67\ \Omega
\]

Padahal hasil perkalian tersebut adalah 12,015 V.

Solusinya mempertahankan presisi penuh pada proses perhitungan, menggunakan hasil eksak apabila memungkinkan, dan memasang tanda ≈ ketika menampilkan angka pembulatan.

---

# 4. Geometri 3D dan Skala Denah — konsep baru

Ini bagian yang menurut saya berpotensi menjadi salah satu fitur unggulan Bintang Kelas.

Saya sudah membuka kembali percakapan **Mentari Pagi Web** dan memeriksa mekanisme `viewer3d.js` milik MPE.

Beberapa teknologi dan cara kerja yang relevan untuk diadaptasi adalah:

- Three.js.
- OrbitControls untuk memutar objek.
- Kamera yang menyesuaikan ukuran objek secara otomatis.
- Pembuatan geometri berdasarkan parameter ukuran.
- Pencahayaan dan bayangan.
- Mempertahankan arah pandang ketika dimensi berubah.
- Pengaturan ulang kamera dan penyesuaian terhadap layar HP.

Sementara itu, implementasi Bintang Kelas saat ini menggunakan gambar SVG. Ketika penggeser lipatan digerakkan, gambar bangun ruang dan gambar jaring-jaring hanya berubah transparansinya.

## Contoh interaktif yang saya usulkan

Coba putar tabung di bawah ini dengan menyeretnya, ubah ukuran jari-jari dan tinggi, kemudian geser **Lipat** dari 100% menuju 0%.

Anda juga bisa langsung membandingkan hasil perhitungan π.

visualize{"path":"C:/Users/Mash_Maulana/.codex/visualizations/2026/12/26/01a2b383-d718-7bc0-a146-cfee964be417/tabung-koko.html"}

Contoh tersebut masih berupa demonstrasi mekanisme untuk diskusi. Versi yang akan diterapkan ke aplikasi nantinya bisa dibuat lebih menarik dengan material, pencahayaan, animasi, dan karakter pendamping Kubi.

## A. Fitur pratinjau 3D untuk aplikasi

| Fitur | Fungsi |
|---|---|
| Putar 360° | Mengamati bangun dari berbagai arah |
| Zoom | Memperbesar dan memperkecil objek |
| Cubit dua jari | Zoom pada HP |
| Tampak depan | Mengamati bentuk dari depan |
| Tampak atas | Memahami bentuk alas |
| Tampak samping | Memahami hubungan dimensi |
| Tampak perspektif | Melihat keseluruhan bangun ruang |
| Transparansi objek | Mengamati bagian dalam objek |
| Garis ukuran | Menampilkan jari-jari, diameter, tinggi dan panjang |
| Tampilkan rusuk | Memahami struktur bangun ruang |
| Tampilkan titik sudut | Menghitung titik sudut |
| Jaring-jaring | Membuka dan menutup permukaan secara bertahap |
| Layar penuh | Memperbesar ruang eksperimen |
| Atur ulang | Mengembalikan posisi kamera dan objek |

Saya juga ingin memberikan warna konsisten pada bagian objek.

- **Merah** untuk tinggi.
- **Biru** untuk jari-jari.
- **Kuning** untuk diameter.
- **Hijau** untuk luas alas.
- **Ungu** untuk garis pelukis.
- **Toska transparan** untuk isi volume.

Setiap garis tetap memiliki simbol dan satuan agar anak yang sulit membedakan warna juga dapat memahaminya.

## B. Tambahan bangun ruang

Sekarang hanya ada tabung, kerucut, dan prisma segitiga.

Saya menyarankan penambahan berikut.

| Bangun ruang | Materi |
|---|---|
| Kubus | Volume, luas permukaan, diagonal dan jaring-jaring |
| Balok | Panjang, lebar, tinggi dan volume |
| Tabung | Jari-jari, diameter, tinggi dan selimut |
| Kerucut | Garis pelukis, selimut dan volume |
| Bola | Jari-jari, luas permukaan dan volume |
| Setengah bola | Perbedaan luas permukaan dengan dan tanpa alas |
| Prisma segitiga | Luas alas dan tinggi prisma |
| Prisma segi enam | Luas alas dan keliling alas |
| Limas segi empat | Tinggi dan luas sisi tegak |
| Limas segitiga | Struktur sisi dan volume |
| Bangun gabungan | Gabungan tabung, kerucut, balok dan bangun lainnya |

Khusus bola, saya akan menggunakan simulasi irisan atau pendekatan permukaan karena bola tidak memiliki jaring-jaring datar yang eksak tanpa distorsi.

## C. Eksperimen yang lebih menarik daripada sekadar menghitung

### Eksperimen 1 — Tuangkan air ke tabung

Anak mengatur jari-jari dan tinggi, kemudian menekan tombol **Isi Air**.

Air akan naik secara bertahap di dalam tabung transparan. Anak dapat melihat perubahan volume dalam cm³, mL, dan liter.

### Eksperimen 2 — Mengapa volume kerucut dibagi tiga?

Tampilkan satu tabung dan satu kerucut dengan alas serta tinggi yang sama.

Anak mengisi kerucut dengan air, lalu menuangkannya ke tabung.

- Tuangan pertama mengisi ⅓ tabung.
- Tuangan kedua mengisi ⅔ tabung.
- Tuangan ketiga mengisi tabung penuh.

Dengan demikian, anak bisa memahami asal rumus:

\[
V_{\text{kerucut}}=\frac13\pi r^2t
\]

### Eksperimen 3 — Bongkar bangun ruang

Anak mengetuk salah satu permukaan objek.

Permukaan tersebut terangkat sedikit, kemudian muncul informasi nama, bentuk, ukuran, dan luasnya.

### Eksperimen 4 — Tebak volume

Kubi memberikan tantangan:

> “Aku membutuhkan wadah berkapasitas 3.080 cm³. Bisakah kamu membuat tabung dengan tinggi 20 cm? Gunakan π sekitar 22/7, ya!”

Anak harus mencari jari-jari yang sesuai dengan mengatur objek 3D.

---

# 5. Pengembangan Skala Denah menjadi studio arsitektur mini

Saya juga menemukan masalah pada pratinjau denah saat ini.

Ketika panjang dan lebar sama-sama diatur menjadi 6 cm, hasil pengukuran elemen denah di layar adalah **70 × 57 piksel**. Bangunan yang seharusnya berbentuk persegi justru terlihat seperti persegi panjang.

Perhitungan luasnya benar, tetapi visualnya tidak sesuai.

## Konsep baru

Saya menyarankan empat mode di dalam bagian Skala Denah.

| Mode | Aktivitas |
|---|---|
| Denah 2D | Menggambar dan mengukur panjang serta lebar ruangan |
| Bangunan 3D | Mengubah denah menjadi bangunan dengan dinding dan lantai |
| Perabot | Menempatkan pintu, jendela, meja, kursi, dan tempat tidur |
| Tantangan Arsitek | Mendesain bangunan sesuai permintaan Kubi |

### Fitur tambahan

- Grid seperti kertas milimeter.
- Penggaris horizontal dan vertikal.
- Pilihan skala 1:10, 1:20, 1:50, 1:100, 1:200, 1:250, 1:500 dan 1:1.000.
- Skala kustom.
- Menggambar ruangan dengan sentuhan.
- Mengubah satuan mm, cm, m, dan km.
- Menghitung keliling, luas, dan volume.
- Mencari ukuran sebenarnya.
- Mencari ukuran pada gambar.
- Mencari skala.
- Mengubah tinggi dinding.
- Menampilkan denah dari atas dan perspektif 3D.

### Contoh tantangan

> **Bantu Kubi membangun ruang kelas!**
>
> Ruang kelas memiliki panjang 8 meter dan lebar 6 meter. Gambarlah denah menggunakan skala 1:100, lalu letakkan enam meja dan satu pintu.

Ini akan menggabungkan matematika, logika, kreativitas, dan pengenalan arsitektur dalam satu kegiatan.

---

# 6. Lab Gizi dan Kesehatan

Pada bagian ini saya menemukan bahwa gambar kios buah dan bunga memang berasal dari aset tujuan dunia Dokter yang digunakan kembali.

Tombol pilihan makanan saat ini hanya menambahkan persentase sebesar 20% per pilihan. Visual kios buah tidak berubah.

Untuk pancaindra, gambar bunga juga dipakai terus meskipun pertanyaannya mengenai suara hujan, warna pelangi, atau rasa mangga.

Keduanya perlu mendapatkan visual khusus.

## A. Isi Piringku

Untuk acuan materi, saya menyarankan penggunaan **Pedoman Gizi Seimbang dan Isi Piringku dari Kementerian Kesehatan RI**.

Konsep tersebut merupakan pengembangan dari 4 Sehat 5 Sempurna yang sudah tidak digunakan sebagai pedoman utama. Susu tetap bisa menjadi pilihan makanan bergizi tanpa dijadikan syarat penyempurna setiap piring. [Referensi resmi Kemenkes RI](https://ayosehat.kemkes.go.id/isi-piringku-pedoman-makan-kekinian-orang-indonesia).

Komposisi ilustrasi piring yang saya sarankan mengikuti pembagian berikut.

| Kelompok makanan | Bagian piring | Contoh pilihan |
|---|---:|---|
| Makanan pokok | ⅓ | Nasi, kentang, jagung, singkong, sagu |
| Sayuran | ⅓ | Bayam, wortel, kangkung, brokoli |
| Lauk-pauk | ⅙ | Ikan, telur, ayam, tahu, tempe |
| Buah-buahan | ⅙ | Pepaya, pisang, jeruk, semangka |
| Air putih | Di samping piring | Gelas atau botol air |

Pembagian tersebut mengikuti panduan visual Kemenkes mengenai porsi makanan dalam satu piring. [Modul Pendidikan Gizi Kemenkes](https://ayosehat.kemkes.go.id/pub/files/files58645Modul%20Pendidikan%20Gizi%20-%20Aksi-Bergizi%20Fasilitator.pdf#page=71).

### Mekanisme interaktif

1. Anak melihat piring kosong dari sudut pandang atas.
2. Di bagian bawah tersedia pilihan bahan makanan dengan ilustrasi 2.5D.
3. Anak menyeret atau mengetuk makanan untuk memasukkannya ke piring.
4. Makanan benar-benar muncul di atas piring dengan animasi lembut.
5. Anak dapat menambah, mengurangi, mengganti, atau menghapus makanan.
6. Dugi memberikan petunjuk mengenai kelompok makanan yang masih kurang.
7. Setelah lengkap, muncul ringkasan kandungan dan fungsi makanan.

Contoh dialog Dugi:

> “Wah, sudah ada nasi dan ikan! Sekarang coba tambahkan sayuran dan buah agar makananmu lebih beragam.”

Saya ingin menghindari penggunaan label makanan baik dan buruk yang terlalu mutlak, serta menghindari penilaian berat badan anak.

### Variasi menu tambahan

- Sarapan sebelum sekolah.
- Bekal sekolah.
- Makan siang keluarga.
- Menu khas Nusantara.
- Menu dengan protein nabati.
- Menyusun menu berdasarkan bahan yang tersedia.

Makanan khas daerah juga bisa mengikuti kostum Koko. Misalnya ketika menggunakan kostum Nusantara, anak bisa mengenal sagu, papeda, jagung, ikan, dan berbagai bahan pangan lokal.

## B. Pancaindra Manusia

Visual utama berupa ilustrasi manusia dengan bagian tubuh yang bisa diketuk, didampingi Koko Dokter dan Dugi.

| Indra | Visual utama | Eksperimen |
|---|---|---|
| Penglihatan | Mata manusia | Mengenali warna, bentuk dan perubahan cahaya |
| Pendengaran | Telinga manusia | Mengenali suara hujan, hewan, kendaraan dan alat musik |
| Penciuman | Hidung manusia | Mengenali sumber aroma melalui simulasi |
| Pengecap | Lidah manusia | Mengenali manis, asin, asam, pahit dan umami |
| Peraba | Kulit dan tangan manusia | Membandingkan tekstur benda melalui ilustrasi dan animasi |

Untuk indra yang tidak bisa benar-benar dirasakan melalui layar, aplikasinya akan menggunakan simulasi dan contoh pengalaman sehari-hari.

Contoh pertanyaan:

> “Koko mendengar suara hujan dari luar rumah. Bagian tubuh mana yang membantu Koko mendengarnya?”

Anak menyentuh telinga pada ilustrasi manusia. Kemudian muncul animasi gelombang suara menuju telinga.

## C. Tambahan materi kesehatan

Karena namanya diperluas menjadi **Gizi dan Kesehatan**, saya menyarankan penambahan empat tab.

| Tab | Aktivitas |
|---|---|
| Isi Piringku | Menyusun menu makanan seimbang |
| Pancaindra | Mengenali organ dan fungsi indra |
| Kebersihan Diri | Simulasi mencuci tangan dan menyikat gigi |
| Kebiasaan Sehat | Menyusun urutan aktivitas harian, istirahat, makan, dan bermain |

---

# 7. Lab Jam dan Waktu Dua Bahasa

Pada gambar kedua Anda, pukul 10.50 diterjemahkan menjadi *ten to eleven*. Terjemahan tersebut sudah benar.

Namun, setelah saya mencoba langsung mekanismenya, terdapat masalah lain.

**Ketika jarum jam merah pada posisi 10.50 diketuk tanpa digeser, waktu dapat langsung berubah menjadi 11.50.**

Penyebabnya adalah pembulatan posisi jarum pendek ke angka terdekat tanpa memperhitungkan posisi menit yang sudah mendekati jam berikutnya.

Selain memperbaiki bug tersebut, saya menyarankan pengembangan berikut.

### Mode pembelajaran

| Mode | Fungsi |
|---|---|
| Jam Analog | Memutar jarum jam secara langsung |
| Jam Digital | Mengatur angka jam dan menit |
| Waktu 12 Jam | Pengenalan AM dan PM |
| Waktu 24 Jam | Mengenali pukul 13.00–23.59 |
| Dua Bahasa | Membaca waktu dalam bahasa Indonesia dan Inggris |
| Durasi | Menghitung selisih waktu |
| Jadwal Harian | Menentukan waktu kegiatan Koko |

Tambahkan pula variasi cara membaca waktu.

| Waktu | Bahasa Indonesia | Bahasa Inggris |
|---|---|---|
| 07.15 | Pukul tujuh lewat seperempat | A quarter past seven |
| 08.30 | Setengah sembilan | Half past eight |
| 09.45 | Pukul sepuluh kurang seperempat | A quarter to ten |
| 10.50 | Pukul sebelas kurang sepuluh menit | Ten to eleven |

### Perbaikan visual

- Jam analog dibuat lebih besar.
- Tambahkan ilustrasi langit pagi, siang, sore, dan malam sesuai pengaturan waktu.
- Jarum jam bergerak halus mengikuti menit.
- Pilihan interval 1, 5, 10, dan 15 menit.
- Tombol dengarkan pengucapan Indonesia dan Inggris.
- Tantangan menggunakan kegiatan sehari-hari.
- Kontrol tetap mudah dijangkau di layar HP tanpa menghilangkan jam dari pandangan.

---

# 8. Hasil inspeksi seluruh Lab lainnya

Berikut rekomendasi saya berdasarkan cara kerja yang benar-benar ada dalam aplikasi.

## A. PAUD & TK

| Lab | Temuan saat ini | Rekomendasi pengembangan |
|---|---|---|
| **Keajaiban Warna dan Cahaya** | Lampu RGB sudah bisa menghasilkan kombinasi warna. Tantangan masih pendek. | Tambahkan senter yang dapat digerakkan, warna target acak, serta mode terpisah untuk campuran cat dan cahaya. |
| **Bermain Bentuk dan Pola** | Enam keping dan dua pola tetap. Setelah beberapa kali bermain, jawabannya mudah dihafal. | Tambahkan bentuk oval, persegi panjang, bintang, variasi ukuran, pola acak AB, AAB, ABB dan ABC. |
| **Timbangan Berat dan Ringan** | Benda masih banyak diwakili tulisan. Tantangan dua apel bisa diselesaikan dengan buku atau dua apel lain. | Gunakan benda 2.5D yang bisa diseret ke timbangan, gerakan keseimbangan, serta pilihan benda dengan massa simulasi yang jelas. |
| **Mengenal Waktu dan Kegiatan Harian** | Tantangan meminta pukul 07.00, sedangkan tombol Pagi langsung memilih 06.00. | Tambahkan kegiatan bangun tidur, sarapan, sekolah, bermain dan tidur. Anak memasangkan kegiatan dengan waktu yang tepat. |
| **Magnet dan Benda yang Menempel** | Empat benda dapat diuji dan hasilnya tercatat. | Tambahkan keranjang Menempel dan Tidak Menempel, animasi prediksi sebelum percobaan, serta narasi Koko. |

Catatan penting untuk Lab Warna, campuran cahaya dan campuran cat perlu dipisahkan agar anak tidak menyamakan kedua mekanisme tersebut.

## B. SD

| Lab | Temuan saat ini | Rekomendasi pengembangan |
|---|---|---|
| **Magnet dan Kutub Magnet** | Sembilan benda, tebakan, percobaan dan dua kutub sudah berfungsi dengan baik. | Tambahkan visual garis medan magnet, pengaturan jarak, perbandingan kekuatan magnet secara kualitatif dan tantangan memindahkan benda. |
| **Jam dan Waktu Dua Bahasa** | Ada bug jarum pendek dan interval menit masih terbatas. | Perbaikan interaksi, mode 24 jam, durasi, pengucapan dan jadwal harian. |
| **Rangkaian Listrik Seri dan Paralel** | Logika lampu seri dan paralel sudah benar saat diuji. | Tambahkan meja perakitan rangkaian, kabel yang dapat disambungkan, baterai, lampu dan sakelar yang dapat dipindahkan. |
| **Pecahan dan Takaran Dapur** | Ada kesalahan pembulatan konversi. Potong kue masih bergantung pada penggeser. | Tambahkan animasi pisau pemotong, sendok takar, menu resep, pecahan senilai dan penjumlahan pecahan. |
| **Nilai Tempat dan Jaring-Jaring Bangun Ruang** | Dua materi berbeda digabung dalam satu lab. Kubus dan balok menggunakan transformasi CSS. | Balok satuan asli, mekanisme pertukaran sepuluh satuan menjadi satu puluhan, serta jaring-jaring 3D interaktif. |
| **Gerhana, Gravitasi, dan Rantai Makanan** | Visual gerhana relatif sederhana, hasil gravitasi lama masih tampil ketika tinggi berubah, ekosistem lebih menyerupai grafik angka. | Tambahkan orbit Bumi–Bulan, gerhana Bulan, perbandingan jatuh bebas, dan ekosistem hidup dengan ilustrasi hewan serta tumbuhan. |
| **Gizi dan Kesehatan** | Ilustrasi belum mewakili aktivitas. | Piring interaktif, model pancaindra manusia, kebersihan diri dan kegiatan sehat. |

### Masalah khusus Lab Gravitasi

Saya mencoba menjatuhkan bola dari ketinggian 3 meter di Bumi, Bulan, dan Mars. Kemudian saya mengubah tinggi menjadi 12 meter dan mengulangi pengujian di Bumi.

Hasil pengukuran Bulan dan Mars sebelumnya masih tertinggal pada tombol.

Hal ini berpotensi membuat anak membandingkan dua percobaan dengan ketinggian yang berbeda tanpa menyadarinya.

Saya menyarankan semua hasil lama dibersihkan ketika parameter berubah, dengan tambahan fitur **Simpan Percobaan** apabila anak memang ingin membandingkan hasil sebelumnya.

## C. SMP

| Lab | Temuan saat ini | Rekomendasi pengembangan |
|---|---|---|
| **Asam, Basa, dan Skala pH** | Tujuh larutan dan indikator dapat digunakan. Larutan misteri bisa ditebak setelah satu pengujian. | Tambahkan pipet, animasi pencelupan indikator, perubahan warna bertahap, catatan eksperimen dan pembuktian menggunakan beberapa indikator. |
| **Geometri 3D dan Skala Denah** | Visual bangun berupa SVG, jaring-jaring tidak mengikuti ukuran sebenarnya, proporsi denah keliru. | Mesin 3D parametrik, bangun tambahan, simulasi volume, pengaturan π dan studio arsitektur mini. |
| **Detak Jantung dan Energi Tubuh** | Grafik menggunakan empat data aktivitas tetap. Neraca energi hanya menghitung selisih. | Tambahkan jantung berdenyut, ilustrasi aliran darah, simulasi aktivitas, grafik pemulihan dan perbandingan hasil pada karakter fiktif. |
| **Tuas, Gaya, dan Hukum Ohm** | Sebagian tantangan tidak dapat diselesaikan. Simulasi listrik kuantitatif masih berupa ikon dan angka. | Tambahkan posisi titik tumpu, massa dan gaya yang jelas satuannya, tiga jenis tuas, amperemeter, voltmeter serta rangkaian interaktif. |
| **Forensik dan Analisis Bukti** | Kasus dan jawabannya tetap. Salah satu bukti langsung terhitung ditemukan saat lab dibuka. | Tambahkan kasus acak, timbangan digital, gelas ukur, papan investigasi, kartu bukti dan proses eliminasi yang lebih mendalam. |

Khusus Lab Detak Jantung, saya menyarankan agar data tetap menggunakan tokoh fiktif. Anak cukup mempelajari konsep fisiologi dan perubahan energi tanpa diminta memasukkan berat badan atau menjadikan simulasi sebagai target diet pribadi.

---

# 9. Temuan penting lainnya — hubungan soal dan Lab masih sering keliru

Ini menurut saya termasuk **prioritas tertinggi**, bahkan sebelum menambahkan lebih banyak animasi.

Saya memeriksa cara sistem memilih tombol **Uji di Lab** terhadap bank 4.250 soal.

Saat ini pemilihan lab banyak bergantung pada pencocokan kata kunci. Akibatnya, kata yang memiliki arti berbeda bisa memicu eksperimen yang tidak sesuai.

Berikut beberapa contoh yang saya temukan.

| Isi soal | Lab yang dipilih sistem saat ini | Seharusnya |
|---|---|---|
| Konversi suhu Celsius ke Kelvin | Skala Denah | Suhu dan Termometer |
| Pertidaksamaan persediaan tabung selam | Geometri 3D | Aljabar atau pertidaksamaan |
| Mentega mencair setelah beberapa menit | Lab Jam | Perubahan Wujud Benda |
| Membagi tablet vitamin ke beberapa kotak | Lab Gizi | Pembagian Matematika |
| Mengenali kapas lembut dan batu keras | Coba Magnet | Pancaindra atau tekstur |
| Air membeku setelah beberapa jam | Jam Harian | Perubahan Wujud Benda |

Contoh Celsius ke Kelvin juga sudah saya reproduksi langsung melalui halaman soal.

### Solusi yang saya sarankan

Setiap soal perlu memiliki metadata eksperimen.

Contohnya:

```json
{
  "lab": {
    "id": "smp-geometri-skala",
    "mode": "tabung",
    "parameters": {
      "radius": 7,
      "height": 20,
      "piMode": "22/7"
    },
    "objective": "volume",
    "hideAnswerUntilAttempt": true
  }
}
```

Dengan demikian, jika anak mendapat soal volume tabung dengan jari-jari 7 cm dan tinggi 20 cm, tombol **Uji di Lab** langsung membuka tabung dengan ukuran tersebut.

Saya menyarankan urutan pemilihan berikut.

1. Gunakan metadata lab yang sudah diverifikasi untuk soal tersebut.
2. Jika belum tersedia, gunakan aturan berdasarkan materi dan konteks pertanyaan.
3. Pastikan parameter sesuai dengan isi soal.
4. Jika hubungan soal dengan lab tidak cukup jelas, sembunyikan tombol eksperimen.

Gemini App nantinya dapat membantu melengkapi metadata tersebut tanpa harus menulis ulang seluruh bank soal.

---

# 10. Masalah Misi Harian yang berkaitan dengan Lab

Dalam pengujian lanjutan ini saya menemukan keterbatasan pada integrasi Misi Harian yang sebelumnya kita kerjakan.

Lab PAUD dan sejumlah lab baru sudah mencatat Eksplorasi dengan benar. Namun, mekanisme lab lama belum seluruhnya terhubung dengan pencatatan tersebut.

| Aktivitas yang saya uji | Hasil aktivitas | Eksplorasi tercatat |
|---|---|---|
| Campur warna PAUD hingga putih | Berhasil | Ya |
| Menyelesaikan dua pola PAUD | Berhasil | Ya |
| Menyeimbangkan timbangan PAUD | Berhasil | Ya |
| Menyelesaikan jam harian PAUD | Berhasil | Ya |
| Menguji empat benda magnet PAUD | Berhasil | Ya |
| Menguji sembilan benda magnet SD | Berhasil | Belum |
| Mengatur jam SD tepat pukul 09.15 | Berhasil | Belum |
| Membandingkan rangkaian seri dan paralel | Berhasil | Belum |
| Mengisi separuh gelas ukur | Berhasil | Ya |
| Melipat jaring-jaring 100% | Berhasil | Ya |
| Membandingkan gravitasi tiga tempat | Berhasil | Ya |
| Melengkapi Isi Piringku | Berhasil | Ya |
| Menebak larutan misteri | Berhasil | Ya |
| Mengubah ukuran bangun ruang dan denah | Berfungsi | Belum ada target penyelesaian |
| Mengamati denyut dan energi | Berfungsi | Belum ada target penyelesaian |
| Menuntaskan kasus Detektif | Berhasil | Ya |

Karena itu, seluruh lab sebaiknya memiliki dua mode utama.

### Mode Eksperimen Bebas

Anak dapat mengubah parameter, mencoba berbagai kemungkinan, dan mempelajari hasilnya tanpa tekanan.

### Mode Tantangan Koko

Anak mendapatkan tujuan yang terukur.

Contohnya pada Lab Magnet:

> **Tantangan Koko**
>
> Temukan tiga benda yang menempel pada magnet dan dua benda yang tidak menempel.

Kemudian tampil indikator:

- Benda menempel — 2/3
- Benda tidak menempel — 1/2

Setelah target terpenuhi, muncul animasi keberhasilan dan Eksplorasi pada Misi Harian langsung berubah menjadi hijau.

Mekanisme ini akan saya gunakan sebagai standar seluruh lab.

---

# 11. Enam permainan tambahan di halaman Lab

Saya juga sudah mencoba keenam permainan tambahan hingga kondisi penyelesaiannya. Semuanya berhasil diselesaikan dalam pengujian tersebut.

Namun, saya menyarankan pengembangan nama dan variasi tantangannya.

| Nama saat ini | Usulan nama | Pengembangan |
|---|---|---|
| Panggung cahaya | **Studio Cahaya RGB** | Mencocokkan warna target dan mengatur intensitas cahaya |
| Jembatan seimbang | **Jembatan dan Keseimbangan Beban** | Menentukan posisi beban untuk menyeimbangkan jembatan |
| Jatuh bebas | **Balapan Gravitasi Antarplanet** | Menjatuhkan tiga bola secara bersamaan di tempat berbeda |
| Teman kembar | **Mencari Pasangan Teman Koko** | Tingkat kesulitan dengan 4, 6, 8, dan 12 pasangan |
| Antar paket Bip | **Petualangan Coding Bersama Bip** | Perintah berulang, rintangan, dan pencarian jalur terpendek |
| Misi air | **Teka-Teki Takaran Air** | Variasi kapasitas wadah dan target volume |

Saya juga menyarankan bagian ini diberi judul **Arena Permainan Koko**, agar anak dapat membedakannya dari kegiatan laboratorium utama.

---

# 12. Tambahan Lab baru yang menurut saya diperlukan

Setelah melihat isi bank soal dan masalah pemetaan eksperimen, terdapat beberapa materi yang cukup membutuhkan visualisasi interaktif.

## Prioritas sangat tinggi

| Lab baru | Jenjang | Mekanisme |
|---|---|---|
| **Suhu dan Termometer** | SD–SMP | Mengubah suhu dan membandingkan Celsius, Fahrenheit, Kelvin, serta Réaumur |
| **Perubahan Wujud Benda** | SD | Mengamati es mencair, air menguap, mengembun dan membeku |
| **Operasi Hitung Interaktif** | PAUD–SD | Menghitung objek, mengelompokkan benda, penjumlahan hingga pembagian |
| **Bangun Datar dan Pengukuran** | SD–SMP | Menarik titik sudut, mengukur sisi, luas, keliling dan sudut |
| **Aljabar dan Persamaan** | SMP | Menyeimbangkan kedua sisi persamaan dengan objek visual |
| **Sistem Pencernaan Manusia** | SD–SMP | Mengikuti perjalanan makanan melalui organ pencernaan |

## Prioritas berikutnya

| Lab baru | Jenjang | Mekanisme |
|---|---|---|
| **Tata Surya dan Orbit Planet** | SD–SMP | Rotasi, revolusi, perbandingan ukuran dan periode |
| **Cahaya, Cermin, dan Lensa** | SD–SMP | Pemantulan, pembiasan, dan pembentukan bayangan |
| **Sistem Pernapasan Manusia** | SD–SMP | Simulasi paru-paru dan gerakan diafragma |
| **Siklus Air dan Cuaca** | SD | Penguapan, kondensasi, hujan dan infiltrasi |
| **Peluang dan Statistika** | SD–SMP | Lempar dadu, koin, grafik, rata-rata, median dan modus |
| **Koordinat dan Transformasi** | SMP | Translasi, refleksi, rotasi dan dilatasi |
| **Peta dan Geografi Indonesia** | SD–SMP | Menjelajahi provinsi, pulau, rumah adat dan bentang alam |
| **Bunyi dan Gelombang** | SD–SMP | Frekuensi, amplitudo dan simulasi perambatan bunyi |
| **Pertumbuhan Tanaman** | PAUD–SD | Mengatur cahaya, air dan kondisi pertumbuhan tanaman |

Dengan penambahan tersebut, Bintang Kelas berpotensi memiliki **32 lab utama dan 6 permainan interaktif**.

Namun, saya lebih menyarankan menyempurnakan 17 lab yang sudah tersedia terlebih dahulu sebelum memperbanyak jumlahnya.

---

# 13. Standar desain baru untuk seluruh Lab

Saya ingin setiap lab nantinya memiliki susunan yang konsisten, sehingga setelah anak memahami satu lab, mereka bisa menggunakan lab lainnya dengan mudah.

```text
┌──────────────────────────────────────────────┐
│ ‹ Semua Lab                       Layar penuh│
│                                              │
│ Geometri 3D dan Skala Denah                  │
│ SMP · Matematika · Bersama Kubi              │
│                                              │
│ [Eksperimen Bebas] [Tantangan Koko]           │
│                                              │
│ [Tabung] [Kerucut] [Prisma] [Lainnya]         │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │                                          │ │
│ │        AREA EKSPERIMEN INTERAKTIF         │ │
│ │                                          │ │
│ │          Objek 3D / Ilustrasi             │ │
│ │                                          │ │
│ │    [Putar] [Ukuran] [Jaring] [Reset]      │ │
│ └──────────────────────────────────────────┘ │
│                                              │
│ Jari-jari                              7 cm  │
│ ━━━━━━━━━●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                              │
│ Tinggi                                20 cm  │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━  │
│                                              │
│ ┌───────────────────┐ ┌───────────────────┐  │
│ │ Luas permukaan    │ │ Volume            │  │
│ │ 1.188 cm²         │ │ 3.080 cm³         │  │
│ └───────────────────┘ └───────────────────┘  │
│                                              │
│ [Lihat Cara Menghitung] [Dengarkan Koko]     │
│                                              │
│ Kubi                                         │
│ "Bagaimana jika tingginya kita kurangi?"     │
│                                              │
│ [Mulai Ulang]             [Tantangan Baru]    │
└──────────────────────────────────────────────┘
```

### Fitur standar yang saya rekomendasikan

- Ilustrasi 2.5D dan objek 3D sesuai kebutuhan materi.
- Karakter pendamping yang relevan dengan eksperimen.
- Tombol layar penuh untuk area eksperimen.
- Tombol atur ulang.
- Penjelasan rumus bertahap.
- Tombol dengarkan penjelasan Koko.
- Tantangan bertingkat.
- Indikator progres yang jelas.
- Catatan hasil percobaan.
- Animasi keberhasilan.
- Integrasi Misi Harian.
- Dukungan sentuhan HP.
- Mode fokus dan pengurangan animasi.
- Dukungan offline di APK.
- Tema antarmuka mengikuti kostum aktif.
- Aset utama eksperimen tetap menunjukkan materi yang benar meskipun kostum berganti.

Poin terakhir sangat penting. Misalnya, ketika anak menggunakan kostum Bajak Laut dan membuka Lab Kesehatan, latar serta aksen antarmuka boleh mengikuti tema Bajak Laut. Namun, piring makanan, organ manusia, dan alat belajarnya harus tetap sesuai dengan materi.

---

# 14. Rekomendasi prioritas pengembangan

Jika seluruh revisi ini diterapkan, saya menyarankan pembaruan besar berikutnya diberi nama **Bintang Kelas v2.1 — Laboratorium Koko**.

| Prioritas | Paket pekerjaan |
|---|---|
| **P0 — Kritis** | Memperbaiki kesalahan konversi, pembulatan, rentang parameter, jam meloncat, dan hubungan soal dengan lab |
| **P0 — Kritis** | Menyamakan mekanisme penyelesaian Eksplorasi pada seluruh lab |
| **P1 — Sangat tinggi** | Mengganti nama dan deskripsi seluruh 17 lab |
| **P1 — Sangat tinggi** | Memperbaiki kartu beranda dan Expand Preview |
| **P1 — Sangat tinggi** | Mengembangkan mesin Geometri 3D dengan pendekatan MPE |
| **P1 — Sangat tinggi** | Mengembangkan studio denah 2D dan bangunan 3D |
| **P1 — Sangat tinggi** | Mendesain ulang Gizi dan Kesehatan beserta pancaindra |
| **P1 — Sangat tinggi** | Mengembangkan Jam dan Waktu Dua Bahasa |
| **P2 — Tinggi** | Memperbarui visual dan mekanisme 14 lab lainnya |
| **P2 — Tinggi** | Menambahkan Eksperimen Bebas, Tantangan Koko dan catatan percobaan |
| **P2 — Tinggi** | Memperbarui enam permainan tambahan |
| **P3 — Pengembangan lanjutan** | Menambahkan 15 lab baru sesuai kebutuhan materi |

---

## Rekomendasi saya untuk Bintang Kelas

Menurut saya, arah terbaiknya adalah membuat anak memiliki tiga cara belajar yang saling melengkapi.

- **Kelas** untuk memahami materi.
- **Petualangan Koko** untuk melatih pemahaman melalui soal dan cerita.
- **Laboratorium Koko** untuk membuktikan dan menemukan konsep secara langsung.

Misalnya ketika anak belum memahami mengapa volume kerucut harus dibagi tiga, Koko dapat mengajaknya melakukan eksperimen menuangkan air. Setelah melihat hasil percobaannya, anak kembali ke soal semula dengan pemahaman yang lebih baik.

**Hal seperti inilah yang menurut saya bisa menjadi keunggulan utama Bintang Kelas.** Anak memperoleh kesempatan untuk mencoba, melakukan kesalahan, mengamati perubahan, dan memahami alasan di balik sebuah jawaban.

Seluruh hasil audit di atas masih dalam tahap diskusi. Kode proyek utama, versi aplikasi, APK, GitHub, dan Vercel belum saya ubah. Pengujian dilakukan melalui browser lokal otomatis dan pemeriksaan sumber program, sehingga pengujian perangkat fisik tetap diperlukan pada tahap implementasi.
