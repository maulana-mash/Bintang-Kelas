Oke, kita sepakati dulu pembagian pekerjaan dan konsep pengembangan **Bintang Kelas v2.1 — Laboratorium Koko**, supaya pekerjaan saya, Gemini App, dan AGY bisa berjalan bersamaan tanpa saling menabrak.

Saya ingin mempertahankan pola kerja kita sebelumnya, tetapi dengan pembagian tanggung jawab yang lebih jelas, terutama karena pengembangan Lab kali ini cukup besar dan melibatkan banyak aset visual, animasi, rumus, serta mekanisme interaktif.

**Untuk saat ini kita tetap dalam mode diskusi. Saya belum mulai mengubah proyek.**

---

# 1. Konfirmasi revisi dari Anda

## A. Lab Jam dengan interval satu menit



Saya akan menjadikan **interval satu menit sebagai standar utama**, sehingga seluruh waktu dari menit 00 sampai 59 dapat dipilih.

| Fitur | Saat ini | Versi baru |
|---|---|---|
| Interval menit | 5 menit | 1 menit |
| Rentang menit | 00–55 | 00–59 |
| Jarum menit | Berpindah setiap 30° | Berpindah setiap 6° |
| Jarum jam | Mengikuti menit | Mengikuti setiap perubahan menit secara presisi |
| Penggeser menit | Kelipatan 5 | Semua angka 0–59 |
| Tombol penyesuaian | Terbatas | −1 menit dan +1 menit |
| Pengaturan waktu | Penggeser dan jarum | Penggeser, jarum, serta input digital |
| Bahasa Inggris | Kelipatan 5 menit | Seluruh kombinasi menit |
| Format waktu | 12 jam | Pilihan 12 dan 24 jam |

Contoh pembacaan waktu yang nantinya didukung:

| Waktu | Bahasa Indonesia | Bahasa Inggris |
|---|---|---|
| 07.01 | Pukul tujuh lewat satu menit | One minute past seven |
| 08.17 | Pukul delapan lewat tujuh belas menit | Seventeen minutes past eight |
| 09.29 | Pukul sembilan lewat dua puluh sembilan menit | Twenty-nine minutes past nine |
| 10.43 | Pukul sebelas kurang tujuh belas menit | Seventeen minutes to eleven |
| 11.59 | Pukul dua belas kurang satu menit | One minute to twelve |

Tombol praktis `:00`, `:15`, `:30`, dan `:45` tetap dipertahankan.

Saya juga menyarankan pilihan interval tambahan 1 menit, 5 menit, dan 15 menit untuk memudahkan anak yang baru belajar membaca jam. Standar awalnya tetap **1 menit** sesuai permintaan Anda.

## B. Pilihan nilai π



Untuk tampilan utama, cukup berikan dua pilihan yang biasa digunakan dalam pembelajaran sekolah.

```text
Nilai π

┌─────────────────┐  ┌─────────────────┐
│      3,14       │  │      22/7       │
└─────────────────┘  └─────────────────┘
```

Ketika anak mengganti pilihan, seluruh hasil perhitungan langsung diperbarui.

Contoh tabung dengan `r = 7 cm` dan `t = 20 cm`:

| Pilihan π | Luas permukaan | Volume |
|---|---:|---:|
| 3,14 | 1.186,92 cm² | 3.077,20 cm³ |
| 22/7 | 1.188 cm² | 3.080 cm³ |

Koko juga bisa memberikan saran kontekstual.

> “Jari-jarinya kelipatan tujuh. Coba gunakan π sekitar 22/7 agar lebih mudah dihitung!”

Anak tetap bebas memilih. Ketika eksperimen dibuka melalui soal yang menentukan nilai π, pilihan awal mengikuti ketentuan soal tersebut.

## C. Tambahan bangun ruang




Hehe, betul, sebelumnya sudah saya masukkan beberapa tambahan bangun ruang. Sekalian saya sempurnakan lagi daftarnya.

Saya membaginya menjadi tiga kelompok supaya navigasinya tidak dipenuhi terlalu banyak tombol.

| Bangun ruang sisi datar | Bangun ruang sisi lengkung | Eksperimen lanjutan |
|---|---|---|
| Kubus | Tabung | Bangun gabungan |
| Balok | Kerucut | Bangun berlubang |
| Prisma segitiga | Bola | Perbandingan volume |
| Prisma segi lima | Setengah bola | Pemotongan bangun |
| Prisma segi enam | Kerucut terpancung | Irisan melintang |
| Limas segitiga | Tabung berongga | Kapasitas wadah |
| Limas segi empat | | |
| Limas segi lima | | |
| Limas segi enam | | |

Total usulan **15 jenis bangun ruang dan 6 mode eksperimen lanjutan**.

Untuk bentuk yang memiliki jaring-jaring datar, masing-masing akan mendapatkan mekanisme buka-tutup sesuai geometrinya. Bola dan permukaan lengkung ganda akan menggunakan pendekatan visual irisan dan pembagian permukaan.

## D. Cakupan eksekusi



Saya catat bahwa seluruh perbaikan dan pengembangan yang sudah kita bahas sebelumnya masuk cakupan eksekusi.

Yang masih perlu kita sepakati adalah desain dan pembagian materi **15 lab tambahan**, termasuk kemungkinan menambah atau menggabungkan beberapa lab.

---

# 2. Pembagian pekerjaan Codex, Gemini App, dan AGY

Saya menyarankan pembagian berikut.

| Bidang pekerjaan | Codex — Saya | Gemini App | AGY |
|---|:---:|:---:|:---:|
| Konsep pengembangan | Utama | Pendukung | — |
| Desain UI/UX Lab | Utama | Integrasi | Pengujian |
| Ilustrasi 2.5D | Utama | Integrasi | — |
| Pembuatan aset WebP | Utama | Integrasi | — |
| Animasi Koko dan pendamping | Utama | Integrasi | Pengujian |
| Animasi eksperimen | Utama | Integrasi | Pengujian |
| Model dan pratinjau 3D | Utama | Integrasi | Pengujian |
| Desain interaksi sentuhan | Utama | Integrasi | Pengujian |
| Audio dan efek suara | Utama | Integrasi | Pengujian |
| Rumus matematika | Audit | Utama | Pengujian |
| Logika simulasi | Audit | Utama | Pengujian |
| Sistem tantangan | Desain | Utama | Pengujian |
| Bank soal dan materi | Audit | Utama | — |
| Pemetaan soal ke lab | Audit | Utama | Pengujian |
| Penyimpanan progres | Audit | Utama | Pengujian |
| Integrasi Misi Harian | Audit | Utama | Pengujian |
| Audit akhir aplikasi | Utama | Perbaikan | Pendukung |
| Pengujian MuMu Player | Evaluasi | Perbaikan | Utama |
| Pengujian Xiaomi | Evaluasi | Perbaikan | Utama |
| Build dan signing APK | Verifikasi | — | Utama |
| GitHub dan Vercel | Verifikasi | Pendukung | Utama |
| Upload APK ke GitHub Releases dan Drive | Verifikasi | — | Utama |

## Tanggung jawab saya — Codex

Saya berfokus pada **segala sesuatu yang dilihat, didengar, disentuh, dan dirasakan oleh anak**.

### Visual dan aset

- Ilustrasi khusus seluruh lab.
- Model makanan dan piring.
- Ilustrasi organ tubuh manusia.
- Alat-alat laboratorium.
- Karakter pendamping dengan perlengkapan eksperimen.
- Lingkungan eksperimen.
- Ikon SVG kustom.
- Objek dan model 3D.
- Desain kartu dan antarmuka.

### Animasi dan interaksi

- Animasi benda jatuh.
- Animasi cairan mengalir.
- Animasi jaring-jaring bangun ruang.
- Animasi cahaya dan bayangan.
- Animasi pergerakan planet.
- Animasi detak jantung dan pernapasan.
- Animasi pertumbuhan tanaman.
- Animasi perubahan wujud benda.
- Gerakan karakter Koko.
- Respons ketika anak menyentuh objek.
- Efek keberhasilan dan kegagalan yang ramah anak.

### Kode yang tetap saya kerjakan

Walaupun Gemini App menjadi pelaksana utama pemrograman, beberapa bagian visual tetap perlu saya kerjakan dalam bentuk kode agar hasilnya sesuai dengan rancangan.

Misalnya:

- Renderer 3D menggunakan Three.js.
- Animasi Canvas dan WebGL.
- Animasi CSS.
- Komponen visual SVG interaktif.
- Sistem kamera 3D.
- Mekanisme rotasi, zoom, lipatan, dan ilustrasi parametrik.
- Komponen pratinjau visual yang dapat dipasang Gemini.

Saya akan menyediakan komponen tersebut secara modular agar Gemini cukup menghubungkan data dan logikanya.

Contohnya, Gemini mengirimkan data berikut kepada komponen visual saya.

```js
{
  shape: "cylinder",
  radius: 7,
  height: 20,
  piMode: "22/7",
  fold: 100,
  waterLevel: 65,
  showDimensions: true
}
```

Komponen visual kemudian menggambar tabung, garis ukuran, posisi jaring-jaring dan isi air sesuai parameter tersebut.

## Tanggung jawab Gemini App

Gemini menangani seluruh mekanisme pembelajaran dan integrasi yang belum saya kerjakan.

- Sistem perhitungan dan validasi rumus.
- Konversi satuan.
- Logika eksperimen.
- Pembuatan tantangan.
- Penyusunan materi.
- Pembuatan soal.
- Metadata seluruh soal.
- Pemetaan eksperimen kontekstual.
- Sistem penilaian.
- Penyimpanan progres.
- Integrasi profil anak.
- Misi Harian dan lencana.
- Integrasi komponen visual saya ke aplikasi utama.
- Perbaikan bug berdasarkan hasil audit.

## Tanggung jawab AGY

AGY menjadi penanggung jawab proses pembangunan dan distribusi aplikasi.

- Memastikan seluruh aset masuk ke hasil build.
- Memastikan kompatibilitas Capacitor.
- Menjalankan sinkronisasi Android.
- Melakukan rebuild APK.
- Signing APK.
- Pengujian MuMu Player.
- Pengujian Xiaomi melalui ADB.
- Memeriksa logcat.
- Memastikan data anak tidak hilang ketika aplikasi diperbarui.
- Memastikan seluruh fitur dapat digunakan secara offline.
- Mengelola GitHub, Vercel, GitHub Releases, dan Drive sesuai instruksi rilis.

---

# 3. Cara kerja agar tidak saling menabrak

Karena sebelumnya kita beberapa kali bekerja secara bersamaan, saya menyarankan struktur pekerjaan yang lebih terpisah.

```text
Bintang Kelas/
│
├── web/
│   ├── assets/
│   │   └── labs/
│   │       ├── food/
│   │       ├── anatomy/
│   │       ├── physics/
│   │       ├── geometry/
│   │       ├── nature/
│   │       ├── chemistry/
│   │       └── characters/
│   │
│   ├── js/
│   │   └── labs/
│   │       ├── visual/           ← Codex
│   │       ├── animation/        ← Codex
│   │       ├── renderer3d/       ← Codex
│   │       ├── simulation/       ← Gemini
│   │       ├── formulas/         ← Gemini
│   │       ├── challenges/       ← Gemini
│   │       └── integration/      ← Gemini
│   │
│   └── css/
│       └── labs/                 ← Codex
│
├── materi-v210/                  ← Gemini
├── android/                      ← AGY
├── ios/                          ← AGY
└── tools/
    └── audit-labs/               ← Codex
```

Struktur ini masih berupa usulan dan akan disesuaikan dengan sistem build yang sudah ada.

Saya akan menghindari penyuntingan langsung terhadap berkas integrasi yang sedang dikerjakan Gemini, terutama `app.js`, `learn.js`, `play.js`, dan modul penyimpanan.

Berkas gabungan `bintang.js` dihasilkan melalui proses build setelah seluruh modul disatukan.

---

# 4. Diskusi utama — 15 Lab tambahan

Setelah saya pertimbangkan lagi, saya ingin memperbaiki beberapa nama dari daftar sebelumnya supaya seluruh judul mencerminkan materi yang tersedia.

Berikut rancangan yang menurut saya paling cocok untuk Bintang Kelas.

---

## LAB 01 — Suhu, Termometer, dan Konversi

**Jenjang:** SD–SMP  
**Pendamping:** Koko Ilmuwan dan teman dunia Laboratorium

### Visual yang akan saya buat

- Termometer digital.
- Termometer cairan transparan.
- Gelas berisi air.
- Es batu.
- Pemanas virtual.
- Uap air.
- Animasi indikator suhu naik dan turun.

### Mekanisme

Anak dapat mengubah suhu menggunakan penggeser atau tombol pemanas dan pendingin virtual.

Keempat skala suhu ditampilkan secara bersamaan.

| Celsius | Fahrenheit | Kelvin | Réaumur |
|---:|---:|---:|---:|
| 0°C | 32°F | 273,15 K | 0°Ré |
| 25°C | 77°F | 298,15 K | 20°Ré |
| 100°C | 212°F | 373,15 K | 80°Ré |

Gemini perlu menyediakan pilihan pendekatan sekolah dan nilai presisi untuk konversi Kelvin, menyesuaikan ketentuan soal.

### Mode tambahan

- Konversi suhu.
- Selisih suhu.
- Membaca termometer.
- Membandingkan dua benda.
- Tantangan mencapai suhu tertentu.

**Prioritas saya: Sangat tinggi.**

Lab ini langsung menyelesaikan salah satu masalah hubungan soal dengan Skala Denah yang ditemukan sebelumnya.

---

## LAB 02 — Perubahan Wujud dan Kalor

**Jenjang:** SD–SMP  
**Pendamping:** Koko Es dan Koko Ilmuwan

### Visual

Saya ingin membuat wadah transparan dengan es batu, air, dan uap yang dapat berubah sesuai pengaturan eksperimen.

| Perubahan | Animasi |
|---|---|
| Mencair | Es perlahan berubah menjadi air |
| Membeku | Kristal es terbentuk |
| Menguap | Partikel air bergerak ke atas |
| Mengembun | Tetes air terbentuk pada permukaan dingin |
| Menyublim | Padatan berubah menjadi gas dalam simulasi |
| Mengkristal atau deposisi | Gas berubah menjadi padatan |

### Fitur unggulan

Tombol **Lihat Partikel**.

Ketika ditekan, anak dapat melihat representasi susunan partikel benda padat, cair, dan gas.

Untuk jenjang SMP, tambahkan:

- Kalor jenis.
- Kalor laten.
- Grafik suhu terhadap waktu.
- Perbedaan suhu dan kalor.

**Saran saya:** Lab Suhu dan Lab Perubahan Wujud dapat memakai satu mesin simulasi bersama, tetapi tetap memiliki kartu dan materi pembelajaran masing-masing.

---

## LAB 03 — Operasi Hitung dan Kelompok Bilangan

**Jenjang:** PAUD–SD  
**Pendamping:** Koko dan Piko

Ini adalah salah satu lab yang paling saya rekomendasikan untuk anak kecil.

### Visual

- Apel.
- Buah jeruk.
- Bintang.
- Kelereng.
- Keranjang.
- Kotak penyimpanan.
- Balok angka.
- Garis bilangan.

Seluruh aset menggunakan gaya 2.5D yang konsisten dengan Koko.

### Mekanisme

| Mode | Interaksi |
|---|---|
| Menghitung | Sentuh benda satu per satu |
| Penjumlahan | Gabungkan dua kelompok benda |
| Pengurangan | Ambil benda dari keranjang |
| Perkalian | Susun benda dalam kelompok yang sama |
| Pembagian | Bagikan benda secara merata |
| Sisa pembagian | Amati benda yang tersisa |
| Garis bilangan | Gerakkan Koko maju dan mundur |
| Bilangan negatif | Jelajahi angka di bawah nol untuk kelas yang sesuai |

Contoh tantangan:

> “Koko memiliki 12 apel dan ingin membagikannya kepada tiga teman. Berapa apel yang diterima setiap teman?”

Anak menyeret apel ke tiga keranjang hingga jumlahnya sama.

Saya juga ingin memberikan pilihan **objek mengikuti tema kostum**. Koko Astronaut bisa menghitung bintang, Koko Penyelam bisa menghitung kerang, sementara Koko Petani menghitung hasil panen.

---

## LAB 04 — Bangun Datar, Sudut, dan Pengukuran

**Jenjang:** SD–SMP  
**Pendamping:** Kubi

### Bentuk yang tersedia

- Persegi.
- Persegi panjang.
- Segitiga.
- Lingkaran.
- Setengah lingkaran.
- Jajar genjang.
- Trapesium.
- Belah ketupat.
- Layang-layang.
- Segi lima beraturan.
- Segi enam beraturan.
- Bangun gabungan.

### Alat eksperimen

- Penggaris.
- Busur derajat.
- Jangka virtual.
- Grid koordinat.
- Titik sudut yang bisa digeser.
- Garis bantu.
- Alat pemotong bidang.

### Mekanisme unggulan

Anak menggambar segitiga dengan tiga titik.

Ketika salah satu titik dipindahkan:

- Panjang sisi berubah.
- Besar sudut berubah.
- Luas berubah.
- Keliling berubah.
- Jenis segitiga diperbarui.
- Rumus mengikuti ukuran sebenarnya.

Tambahkan eksperimen pembuktian luas segitiga dengan membelah persegi panjang menjadi dua bagian.

**Ini akan menjadi pendamping utama Geometri 3D dan Skala Denah.**

---

## LAB 05 — Aljabar, Persamaan, dan Pertidaksamaan

**Jenjang:** SMP  
**Pendamping:** Koko Robotika dan Bip

### Konsep utama

Gunakan timbangan virtual dengan kotak misterius bertanda `x`.

```text
           2x + 3 = 11

      ┌───┐ ┌───┐
      │ x │ │ x │ + 3          11
      └───┘ └───┘
   ───────────────────────────────
                   ▲
```

Anak dapat melakukan operasi yang sama pada kedua sisi.

\[
2x+3=11
\]

Kurangi kedua sisi dengan 3.

\[
2x=8
\]

Bagi kedua sisi dengan 2.

\[
x=4
\]

Ketika jawaban ditemukan, kotak misterius terbuka dan memperlihatkan empat benda di dalamnya.

### Tambahan materi

- Variabel dan konstanta.
- Koefisien.
- Suku sejenis.
- Persamaan linear satu variabel.
- Pertidaksamaan.
- Garis bilangan.
- Sistem persamaan linear dua variabel.
- Grafik persamaan sederhana.

Untuk pertidaksamaan, visual harus menjelaskan mengapa tanda pertidaksamaan berubah ketika kedua sisi dikalikan atau dibagi bilangan negatif.

---

## LAB 06 — Sistem Pencernaan dan Penyerapan Nutrisi

**Jenjang:** SD–SMP  
**Pendamping:** Dugi

Saya menyarankan ilustrasi anatomi manusia yang ramah anak, berwarna cerah, dan tidak menampilkan detail yang menyeramkan.

### Organ interaktif

- Mulut.
- Gigi.
- Lidah.
- Kerongkongan.
- Lambung.
- Hati.
- Pankreas.
- Usus halus.
- Usus besar.
- Rektum.

### Mekanisme

Anak memilih makanan, misalnya nasi, telur, dan sayuran.

Kemudian melihat perjalanan makanan melalui sistem pencernaan menggunakan animasi.

Tombol yang tersedia:

- Mulai makan.
- Jeda.
- Lanjutkan.
- Perbesar organ.
- Dengarkan penjelasan.
- Lihat proses penyerapan.

Untuk SMP, tambahkan penjelasan mengenai enzim dan jenis nutrisi yang diproses.

Lab ini terhubung dengan **Gizi dan Kesehatan**, sehingga makanan yang disusun di piring dapat digunakan dalam simulasi pencernaan.

---

## LAB 07 — Tata Surya, Rotasi, dan Revolusi

**Jenjang:** SD–SMP  
**Pendamping:** Piko

Menurut saya, ini bisa menjadi salah satu visual paling menarik dalam seluruh aplikasi.

### Visual 3D

- Matahari.
- Merkurius.
- Venus.
- Bumi.
- Mars.
- Jupiter.
- Saturnus.
- Uranus.
- Neptunus.
- Bulan.
- Sabuk asteroid.

### Interaksi

- Memutar sistem tata surya.
- Memperbesar planet.
- Mengikuti orbit planet.
- Mengatur kecepatan simulasi.
- Mengubah sudut pandang.
- Membandingkan ukuran planet.
- Menampilkan garis orbit.
- Mengamati siang dan malam.
- Mengamati fase Bulan.

### Dua mode visualisasi

| Mode | Fungsi |
|---|---|
| Tampilan belajar | Ukuran dan jarak disesuaikan agar seluruh planet mudah diamati |
| Perbandingan skala | Memperlihatkan perbandingan ukuran atau jarak secara proporsional |

Keterangan skala harus terlihat jelas supaya anak tidak menyimpulkan bahwa jarak planet sebenarnya sama seperti ilustrasi.

Piko nantinya bisa terbang mendekati planet yang dipilih dan menjadi pemandu perjalanan.

---

## LAB 08 — Cahaya, Cermin, dan Lensa

**Jenjang:** SD–SMP  
**Pendamping:** Koko Ilmuwan

### Peralatan

- Senter.
- Sumber cahaya virtual.
- Cermin datar.
- Cermin cekung.
- Cermin cembung.
- Lensa cekung.
- Lensa cembung.
- Prisma kaca.
- Layar penangkap bayangan.

### Eksperimen

Anak menyeret sumber cahaya dan memutar cermin.

Garis sinar akan diperbarui secara langsung mengikuti posisi objek.

Materi yang dipelajari:

- Pemantulan cahaya.
- Sudut datang dan sudut pantul.
- Pembiasan.
- Titik fokus.
- Pembentukan bayangan.
- Perbesaran.
- Penguraian cahaya menjadi spektrum warna.

### Minigame tambahan

**Pantulkan cahaya menuju bintang.**

Anak harus mengatur beberapa cermin agar cahaya dari sumber mencapai target.

---

## LAB 09 — Sistem Pernapasan dan Pertukaran Gas

**Jenjang:** SD–SMP  
**Pendamping:** Dugi

### Visual

- Hidung.
- Trakea.
- Bronkus.
- Paru-paru.
- Alveolus.
- Diafragma.

### Interaksi

Anak dapat menekan tombol:

- Tarik napas.
- Embuskan napas.
- Lihat bagian dalam paru-paru.
- Perbesar alveolus.
- Amati pertukaran oksigen dan karbon dioksida.

Paru-paru akan mengembang dan mengempis mengikuti gerakan diafragma.

Tambahkan simulasi aktivitas karakter, seperti duduk, berjalan, dan berlari, yang terhubung dengan Lab Detak Jantung.

Seluruh simulasi menggunakan data karakter fiktif.

---

## LAB 10 — Siklus Air, Awan, dan Cuaca

**Jenjang:** PAUD–SD  
**Pendamping:** Koko Penyelam dan teman dunia Laut

### Visual lingkungan

Saya membayangkan satu pemandangan 2.5D yang berisi:

- Laut.
- Gunung.
- Sungai.
- Pepohonan.
- Awan.
- Matahari.
- Permukiman.
- Lapisan tanah.

### Parameter yang dapat diubah

- Intensitas sinar Matahari.
- Suhu lingkungan simulasi.
- Jumlah awan.
- Arah angin.
- Curah hujan.
- Jumlah pepohonan.

### Proses animasi

```text
Penguapan
    ↓
Pembentukan awan
    ↓
Hujan
    ↓
Air meresap dan mengalir
    ↓
Kembali ke sungai dan laut
```

### Tantangan

> “Desa Koko sedang kekurangan air. Bisakah kamu membantu menjalankan kembali siklus air?”

Tambahan untuk kelas tinggi berupa pengaruh permukaan tanah terhadap aliran air dan risiko genangan dalam model sederhana.

---

## LAB 11 — Statistika, Diagram, dan Peluang

**Jenjang:** SD–SMP  
**Pendamping:** Koko Detektif dan Lupi

### Alat eksperimen

- Dadu 3D.
- Koin.
- Roda putar.
- Kantong berisi bola warna.
- Kartu angka.
- Grafik interaktif.

### Mode statistika

Anak dapat memasukkan atau menghasilkan data kemudian memilih:

- Diagram batang.
- Diagram garis.
- Diagram lingkaran.
- Tabel frekuensi.
- Rata-rata.
- Median.
- Modus.
- Jangkauan.

### Mode peluang

Anak dapat memilih jumlah percobaan.

```text
[Lempar 1 kali]
[Lempar 10 kali]
[Lempar 100 kali]
[Lempar 1.000 kali]
```

Hasil percobaan ditampilkan pada grafik yang berubah secara langsung.

Koko menjelaskan hubungan peluang teoretis dengan hasil percobaan dan mengapa hasil acak tidak selalu persis sama.

---

## LAB 12 — Koordinat, Grafik, dan Transformasi

**Jenjang:** SMP  
**Pendamping:** Kubi dan Bip

### Visual utama

Bidang koordinat Kartesius interaktif dengan titik yang bisa diseret.

### Materi

- Sumbu X dan Y.
- Empat kuadran.
- Koordinat titik.
- Jarak antartitik.
- Gradien.
- Grafik fungsi linear.
- Translasi.
- Refleksi.
- Rotasi.
- Dilatasi.

### Mekanisme

Anak menggambar suatu bentuk, misalnya segitiga.

Kemudian memilih transformasi dan melihat posisi sebelum serta sesudah perubahan.

### Minigame tambahan

**Navigasi Bip di Peta Koordinat.**

Anak memberikan instruksi kepada Bip menggunakan titik koordinat untuk mengambil bintang dan menghindari rintangan.

---

## LAB 13 — Peta Indonesia, Geografi, dan Budaya

**Jenjang:** SD–SMP  
**Pendamping:** Koko Nusantara

Ini menurut saya sangat cocok dengan identitas Bintang Kelas sebagai aplikasi belajar anak Indonesia.

### Visual

- Peta Indonesia interaktif.
- Pulau dan batas provinsi.
- Gunung.
- Sungai.
- Laut.
- Rumah adat.
- Pakaian adat.
- Alat musik tradisional.
- Makanan khas.
- Satwa khas daerah.

### Interaksi

Anak memilih sebuah provinsi, kemudian peta memperbesar wilayah tersebut.

Muncul informasi mengenai ibu kota, karakteristik geografis, dan contoh keragaman budaya daerah.

### Mode pembelajaran

| Mode | Kegiatan |
|---|---|
| Jelajah Indonesia | Menjelajahi wilayah secara bebas |
| Tebak Provinsi | Menemukan provinsi berdasarkan petunjuk |
| Pasangkan Budaya | Memasangkan budaya dengan daerah terkait |
| Zona Waktu | Mempelajari WIB, WITA, dan WIT |
| Kenampakan Alam | Mengenal gunung, sungai dan laut |
| Perjalanan Koko | Menyelesaikan perjalanan antardaerah |

Saya berharap aset rumah adat yang sebelumnya sudah kita buat untuk kostum Nusantara dapat dimanfaatkan kembali, lalu ditambahkan aset daerah yang belum tersedia.

Data administratif dan materi budaya perlu diverifikasi dengan sumber resmi sebelum diintegrasikan.

---

## LAB 14 — Bunyi, Getaran, dan Gelombang

**Jenjang:** SD–SMP  
**Pendamping:** Koko dan teman dunia Musik atau Laboratorium

### Visual dan audio

- Garpu tala.
- Senar.
- Drum.
- Angklung.
- Speaker.
- Gelombang suara.
- Penggaris bergetar.

### Parameter

- Frekuensi.
- Amplitudo.
- Panjang gelombang.
- Periode.
- Kecepatan rambat dalam model yang dipilih.

Ketika anak mengatur frekuensi, bentuk gelombang bergerak dan suara berubah mengikuti parameter.

Anak dapat mempelajari:

- Tinggi dan rendah nada.
- Kuat dan lemah bunyi.
- Sumber getaran.
- Pemantulan bunyi.
- Gema.
- Perambatan gelombang.

Saya menyarankan efek suara eksperimen menggunakan pembatas volume dan tombol putar manual agar tetap nyaman saat menggunakan headphone.

Lab ini juga dapat dihubungkan dengan permainan **Ikuti Irama Koko**.

---

## LAB 15 — Pertumbuhan Tanaman dan Fotosintesis

**Jenjang:** PAUD–SD, dengan materi lanjutan SMP  
**Pendamping:** Koko Petani

### Visual 2.5D

- Pot tanaman.
- Biji.
- Akar.
- Batang.
- Daun.
- Bunga.
- Buah.
- Matahari.
- Air.
- Lapisan tanah.

### Mekanisme simulasi

Anak menanam biji dan mengatur kondisi pertumbuhan.

- Jumlah air.
- Intensitas cahaya.
- Jenis tanah simulasi.
- Kondisi suhu.
- Waktu pertumbuhan.

Kemudian anak menekan tombol **Lanjut 1 Hari** atau **Lanjut 1 Minggu**.

Tanaman berkembang melalui beberapa tahap.

```text
Biji
  ↓
Berkecambah
  ↓
Tunas
  ↓
Tanaman muda
  ↓
Tanaman dewasa
  ↓
Berbunga dan berbuah
```

### Tambahan menarik

Anak bisa menanam beberapa tanaman sekaligus, lalu membandingkan perubahan pertumbuhannya.

Misalnya dua tanaman dengan pencahayaan berbeda dan kondisi lain yang dibuat sama.

Untuk SMP, tersedia ilustrasi fotosintesis dan perjalanan air serta hasil fotosintesis melalui jaringan tumbuhan.

---

# 5. Pembagian jenjang setelah penambahan 15 lab

Apabila seluruh usulan tersebut digunakan, saya menyarankan pembagian berdasarkan jenjang utama berikut.

| Jenjang utama | Lab sekarang | Tambahan | Total |
|---|---:|---:|---:|
| PAUD & TK | 5 | 2 | **7** |
| SD | 7 | 7 | **14** |
| SMP | 5 | 6 | **11** |
| **Total** | **17** | **15** | **32** |

### PAUD & TK — tambahan 2 lab

1. Operasi Hitung dan Kelompok Bilangan.
2. Pertumbuhan Tanaman dan Fotosintesis.

Untuk PAUD, materi fotosintesis disederhanakan menjadi pengamatan pertumbuhan tanaman.

### SD — tambahan 7 lab

1. Perubahan Wujud dan Kalor.
2. Bangun Datar, Sudut, dan Pengukuran.
3. Sistem Pencernaan dan Penyerapan Nutrisi.
4. Tata Surya, Rotasi, dan Revolusi.
5. Sistem Pernapasan dan Pertukaran Gas.
6. Siklus Air, Awan, dan Cuaca.
7. Peta Indonesia, Geografi, dan Budaya.

### SMP — tambahan 6 lab

1. Suhu, Termometer, dan Konversi.
2. Aljabar, Persamaan, dan Pertidaksamaan.
3. Cahaya, Cermin, dan Lensa.
4. Statistika, Diagram, dan Peluang.
5. Koordinat, Grafik, dan Transformasi.
6. Bunyi, Getaran, dan Gelombang.

**Jenjang utama merupakan pengelompokan navigasi.** Anak tetap boleh membuka lab dari jenjang lain, dan materi di dalamnya dapat disesuaikan dengan kelas profil.

---

# 6. Tampilan halaman Lab perlu dirancang ulang

Dengan 32 lab, saya rasa kita perlu mengubah desain halaman pemilihan Lab agar anak tidak kewalahan melihat daftar yang panjang.

## Konsep Laboratorium Koko

```text
┌─────────────────────────────────────────────┐
│                                             │
│  KOKO ILMUWAN      Laboratorium Koko        │
│                    Yuk, temukan sesuatu!    │
│                                             │
│  [ Cari eksperimen...                     ] │
│                                             │
│  [PAUD & TK]       [SD]        [SMP]        │
│                                             │
│  Semua  Matematika  IPA  Tubuh  Alam        │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Lanjutkan eksperimenmu                     │
│  ┌───────────────────────────────────────┐  │
│  │ Ilustrasi     Geometri 3D dan Denah   │  │
│  │               Tabung · 2/5 tantangan │  │
│  │                         [Lanjutkan]   │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  Pilihan Koko                               │
│                                             │
│  ┌─────────────────┐ ┌─────────────────┐    │
│  │                 │ │                 │    │
│  │    MODEL 3D     │ │   ANIMASI       │    │
│  │                 │ │                 │    │
│  │ Geometri 3D dan │ │ Tata Surya dan  │    │
│  │ Skala Denah     │ │ Orbit Planet    │    │
│  │ 2/5 tantangan   │ │ Belum dicoba    │    │
│  └─────────────────┘ └─────────────────┘    │
│                                             │
│  Arena Permainan Koko                       │
│                                             │
└─────────────────────────────────────────────┘
```

### Setiap kartu Lab nantinya memiliki

- Ilustrasi khusus.
- Nama lab yang mewakili keseluruhan isi.
- Deskripsi singkat.
- Indikator mata pelajaran.
- Rekomendasi jenjang.
- Progres tantangan.
- Tanda pernah dimainkan.
- Tanda selesai berwarna hijau.
- Animasi preview saat diarahkan kursor.
- Tombol favorit.

Saya ingin setiap kartu memiliki identitas visual yang unik. Lab Geometri menampilkan bangun ruang, Lab Pencernaan menampilkan ilustrasi anatomi, Lab Cahaya menampilkan prisma, sedangkan Lab Tanaman menampilkan tanaman yang tumbuh.

---

# 7. Saran tambahan saya di luar 15 Lab

Ada beberapa fitur yang menurut saya akan memperkuat keterkaitan seluruh eksperimen.

## A. Buku Catatan Ilmuwan Koko

Anak memiliki buku eksperimen pribadi yang mencatat:

- Nama eksperimen.
- Tanggal percobaan.
- Parameter yang digunakan.
- Hasil percobaan.
- Tantangan yang sudah diselesaikan.
- Ilustrasi hasil eksperimen.
- Kesimpulan sederhana.

Data ini disimpan pada masing-masing profil dan ikut terbawa saat profil diekspor.

## B. Sistem prediksi sebelum eksperimen

Sebelum menjalankan simulasi, Koko meminta anak menebak hasilnya.

> “Menurutmu, bola akan lebih cepat jatuh di Bumi atau di Bulan?”

Setelah memilih, anak menjalankan percobaan dan membandingkan prediksinya dengan hasil.

Saya ingin pola pembelajaran seluruh lab mengikuti urutan:

**Tebak → Coba → Amati → Pahami → Tantangan.**

## C. Penjelasan kesalahan oleh karakter pendamping

Jika anak salah, karakter memberikan petunjuk yang sesuai.

Contoh pada Lab Tuas:

> “Beban sebelah kanan masih terlalu berat. Bagaimana kalau kita menggeser beban itu mendekati titik tumpu?”

Contoh pada Lab Gizi:

> “Piringmu sudah memiliki makanan pokok dan lauk. Yuk, cari sayuran dan buah!”

## D. Lencana khusus ilmuwan

| Lencana | Syarat usulan |
|---|---|
| Ilmuwan Pemula | Menyelesaikan eksperimen pertama |
| Peneliti Cilik | Menyelesaikan lima lab berbeda |
| Ahli Matematika | Menyelesaikan lima tantangan matematika |
| Sahabat Alam | Menyelesaikan tantangan lingkungan |
| Penjelajah Antariksa | Menyelesaikan tantangan tata surya |
| Dokter Cilik | Menyelesaikan tantangan tubuh manusia |
| Arsitek Hebat | Menyelesaikan tantangan geometri dan denah |
| Detektif Andal | Menyelesaikan investigasi |
| Profesor Koko | Menyelesaikan seluruh kelompok eksperimen |

Saya menyarankan lencana tersebut menjadi koleksi pencapaian tersendiri agar tidak mengganggu sistem bintang pembelian kostum.

## E. Mode Perbandingan Eksperimen

Anak bisa menyimpan dua kondisi percobaan dan membandingkannya.

Misalnya:

- Dua tabung dengan tinggi berbeda.
- Dua tanaman dengan pencahayaan berbeda.
- Dua rangkaian listrik.
- Dua benda dengan massa berbeda.
- Dua planet dengan gravitasi berbeda.
- Dua campuran warna.
- Dua denah dengan skala berbeda.

Fitur ini penting untuk membantu anak memahami hubungan sebab dan akibat.

---

# 8. Dampak terhadap ukuran APK dan performa

Karena kita akan menambahkan banyak ilustrasi serta objek 3D, saya menyarankan beberapa prinsip teknis agar aplikasi tetap nyaman digunakan di HP.

| Komponen | Pendekatan |
|---|---|
| Bangun ruang | Geometri dibuat melalui kode, tanpa menyimpan model terpisah untuk setiap ukuran |
| Model organ manusia | Ilustrasi 2.5D berlapis atau model 3D ringan sesuai kebutuhan |
| Animasi benda | Canvas, CSS transform, dan WebGL |
| Ilustrasi | WebP transparan terkompresi |
| Audio eksperimen | Efek suara pendek dan sintesis audio lokal |
| Model 3D kompleks | GLB teroptimasi jika diperlukan |
| Mesin 3D | Satu mesin bersama untuk beberapa lab |
| Pemuatan | Modul visual diaktifkan ketika lab dibuka |
| Performa HP | Pilihan kualitas otomatis, hemat, dan tinggi |
| Kompatibilitas | Android, web, dan persiapan iOS |
| Koneksi | Seluruh fungsi pembelajaran utama tetap offline |

Saya tidak ingin setiap lab memiliki salinan mesin 3D sendiri karena akan memboroskan ukuran APK dan memori.

Target ukuran akhir perlu diukur setelah aset selesai dibuat. Saya belum menetapkan angka pasti karena kualitas visual dan performa perangkat tetap perlu diuji melalui hasil build nyata.

---

# 9. Rencana alur kerja setelah diskusi selesai

```text
                  ANDA
                    │
            Menetapkan konsep
                    │
       ┌────────────┴────────────┐
       │                         │
     CODEX                  GEMINI APP
       │                         │
    Visual                    Rumus
    Animasi                   Logika
    Aset                      Materi
    Model 3D                  Tantangan
    Audio                     Progres
       │                         │
       └────────────┬────────────┘
                    │
               Integrasi
               Gemini App
                    │
               AUDIT CODEX
                    │
            Laporan perbaikan
                    │
               Gemini App
                    │
                   AGY
                    │
               Rebuild APK
                    │
            MuMu dan Xiaomi
                    │
               Audit akhir
                    │
             Distribusi rilis
```

Setelah konsep disepakati, saya akan menyiapkan tiga dokumen pekerjaan.

1. **Spesifikasi visual dan animasi Codex**, termasuk daftar aset, komponen, dan mekanisme interaksi.
2. **Prompt eksekusi lengkap Gemini App**, termasuk seluruh revisi, rumus, integrasi, materi, serta larangan menimpa aset yang sedang saya kerjakan.
3. **Prompt AGY untuk rebuild dan pengujian**, termasuk pemeriksaan aset, instalasi pembaruan, data profil, performa, dan distribusi.

---

# 10. Yang ingin saya diskusikan dengan Anda sekarang

Dari seluruh usulan tersebut, ada tiga keputusan desain yang menurut saya cukup penting sebelum kita mulai produksi aset.

### ① Jumlah Lab

| Pilihan | Cakupan |
|---|---|
| **A — 32 Lab** | 17 lab lama diperbarui dan seluruh 15 lab tambahan diterapkan. |
| B — 29 Lab | Beberapa lab yang berdekatan digabung sebagai tab dalam satu lab. |
| C — Lebih dari 32 Lab | Materi yang terlalu luas dipisahkan lagi menjadi lab tersendiri. |

Saya merekomendasikan **A**, dengan satu mesin bersama untuk materi yang memiliki mekanisme serupa.

### ② Gaya visual eksperimen

| Pilihan | Konsep |
|---|---|
| A | Seluruhnya menggunakan ilustrasi 2.5D seperti Koko |
| B | Seluruhnya menggunakan visual 3D |
| **C** | Kombinasi ilustrasi 2.5D, animasi, dan objek 3D interaktif sesuai materi |

Saya merekomendasikan **C**.

Bangun ruang, tata surya, serta objek yang perlu diamati dari banyak sudut menggunakan 3D. Pancaindra, makanan, karakter, dan sebagian proses biologis menggunakan ilustrasi 2.5D berlapis yang lebih ringan dan mudah dipahami.

### ③ Sistem hadiah Lab

| Pilihan | Mekanisme |
|---|---|
| A | Hanya menyelesaikan Misi Harian |
| B | Mendapatkan bintang seperti mengerjakan soal |
| **C** | Mendapatkan progres eksperimen, lencana, dan bonus bintang terbatas saat pertama kali menyelesaikan tantangan |

Saya merekomendasikan **C**, dengan pembatasan agar anak tidak bisa mengumpulkan bintang tanpa batas hanya dengan mengulangi eksperimen yang sama.

**Rekomendasi keseluruhan saya adalah 32 Lab, visual kombinasi 2.5D dan 3D, serta sistem pencapaian ilmuwan dengan bonus bintang terbatas.**

Saya juga ingin mengetahui apakah ada materi dari sekolah, eksperimen tertentu, atau jenis permainan lain yang ingin Anda tambahkan di luar 15 lab tersebut. Kita masih berada pada tahap yang tepat untuk memperluas konsep sebelum saya mulai membuat aset dan memberikan prompt eksekusi kepada Gemini App serta AGY.
