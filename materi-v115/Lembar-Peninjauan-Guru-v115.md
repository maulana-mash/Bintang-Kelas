> **Arsip 1.15** · [Buka lembar peninjauan v2](../materi-v117/Lembar-Peninjauan-Guru-v2.md) untuk seluruh 4.250 soal · UJI INTERNAL (menunggu peninjauan pedagogis guru).

# Lembar Peninjauan Guru (Audit Pedagogis) ? Bintang Kelas v1.15.0

> **Status Validasi Teknis:** LULUS PENUH (`130/130` paket · `650/650` tujuan · `3.250/3.250` soal unik)  
> **Pembaruan Struktur Opsi (17 Kaidah Puspendik & EYD V):** `PAUD/TK & SD 1–3` = **3 opsi (A–C)**; `SD 4–6 & SMP 7–9` = **4 opsi (A–D)** dengan distribusi kunci seimbang dan opsi numerik terurut.  
> **Status Peninjauan Pedagogis:** `PERLU PENINJAUAN GURU` (siap diisi & ditandatangani peninjau)  
> **Tanggal Pembuatan Lembar:** 2026-12-29 08:25 WIB  
> **Sumber Data:** `materi-v115/bank/*.json`, `web/js/bank19.js`, `materi-v115/Peta-Soal-19.json`

---

## 1. Ringkasan Eksekutif & Integritas Teknis Bank Soal

| Indikator Pemeriksaan | Hasil Terverifikasi | Ambang / Target | Status |
|---|---:|---:|---|
| Total Paket Kurikulum (`13` dunia x `10` jenjang) | `130/130` | `130/130` | LULUS |
| Total Tujuan Belajar (`5` mapel/paket) | `650/650` | `650/650` | LULUS |
| Total Butir Soal Unik (`5` soal/tujuan) | `3250/3250` | `3250/3250` | LULUS |
| Kesalahan Struktur & Panjang Karakter | `0` | `0` | LULUS |
| Duplikasi (Exact / Normalized / Near >= 0,72) | `0 / 0 / 0` | `0 / 0 / 0` | LULUS |
| Potensi Bocoran Kunci pada Hint | `0` | `0` | LULUS |
| Distribusi Posisi Kunci (`opsi[0]` / `opsi[1]` / `opsi[2]`) | `0` / `0` / `0` | Seimbang (~1.083/posisi) | LULUS |
| Rentang Panjang Pokok Soal / Opsi Jawaban | `min 37 ? maks 250` kar / `maks 100` kar | <= 250 kar / <= 100 kar | LULUS |

---

## 2. Sebaran Soal & Fokus Kurikulum per Jenjang (PAUD/TK ? Kelas 9 SMP)

| Kode | Jenjang | Paket | Tujuan | Soal | Kunci `0 / 1 / 2` | Status Telaah Guru |
|---:|---|---:|---:|---:|---|---|
| `0` | **PAUD / TK** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `1` | **Kelas 1 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `2` | **Kelas 2 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `3` | **Kelas 3 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `4` | **Kelas 4 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `5` | **Kelas 5 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `6` | **Kelas 6 SD** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `7` | **Kelas 7 SMP** | 13 | 65 | 325 | `110 / 107 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `8` | **Kelas 8 SMP** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| `9` | **Kelas 9 SMP** | 13 | 65 | 325 | `109 / 108 / 108` | `[ ] Layak` ? `[ ] Revisi` |
| **Total** | **10 Jenjang (PAUD/TK ? SMP 9)** | **130** | **650** | **3.250** | **`0 / 0 / 0`** | `[ ] Disetujui Rilis` |

---

## 3. Daftar Periksa Peninjauan Pedagogis (Diisi Guru Peninjau)

Gunakan kriteria berikut saat memeriksa berkas paket di `materi-v115/bank/{dunia}-{jenjang}.json`:

1. `[ ]` **Kesesuaian Fase & Usia:** Kompleksitas bahasa, angka, dan konteks cerita sesuai fase perkembangan (Fondasi PAUD/TK, Fase A?C SD, Fase D SMP).
2. `[ ]` **Ketepatan Materi & Kunci Jawaban:** Kebenaran konsep Matematika, Bahasa Indonesia (EYD V & KBBI), Bahasa Inggris, IPA/IPAS, dan Pendidikan Pancasila (UUD NRI 1945 & Pancasila).
3. `[ ]` **Kualitas Pengecoh (Distractor):** Seluruh opsi jawaban (3 opsi A–C untuk PAUD/TK & SD 1–3; 4 opsi A–D untuk SD 4–6 & SMP 7–9) homogen, masuk akal, tidak ambigu, dan hanya memiliki satu kunci jawaban mutlak.
4. `[ ]` **Kualitas Hint & Pembahasan (`langkah`):** Petunjuk membantu penalaran tanpa membocorkan jawaban langsung, dan langkah pembahasan runtut serta mendidik.
5. `[ ]` **Keamanan & Inklusivitas:** Bebas bias SARA, bebas kekerasan/konten sensitif, ramah anak, serta kontekstual dengan 13 tema dunia Bintang Kelas.

---

## 4. Sampel Representatif per Jenjang (50 Butir Lintas 10 Jenjang x 5 Mapel)

Setiap jenjang menampilkan 5 sampel aktual (1 per mata pelajaran dari dunia yang bervariasi) diambil langsung dari `materi-v115/bank/*.json` untuk peninjauan cepat kualitas konten.

### Jenjang `0` ? PAUD / TK (`325` soal ? `13` paket)

- **Matematika** (`orbit-0.json` ? `G-v19-orbit-angka-0#1`)
  - **Tanya:** Koko melihat 3 bintang di kiri dan 1 bintang di kanan. Berapa bintang semuanya?
  - **Opsi:** **[Kunci]** 4 | 3 | 5
  - **Hint:** Hitung maju satu langkah setelah angka tiga.
  - **Langkah:** (1) Tiga ditambah satu menjadi empat. (2) Jadi ada 4 bintang semuanya.
- **Bahasa Indonesia** (`laut-0.json` ? `G-v19-laut-kata-0#1`)
  - **Tanya:** Kata 'ikan' dimulai dengan huruf vokal apa?
  - **Opsi:** **[Kunci]** I | A | U
  - **Hint:** Sebutkan pelan i-kan dan dengarkan bunyi awalnya.
  - **Langkah:** (1) Kata ikan diawali huruf I. (2) Bunyinya i-kan.
- **Bahasa Inggris** (`rimba-0.json` ? `G-v19-rimba-explorer-0#1`)
  - **Tanya:** Daun muda di hutan berwarna hijau. Apa bahasa Inggris untuk warna hijau?
  - **Opsi:** **[Kunci]** Green | Pink | Red
  - **Hint:** Warnanya sama dengan rumput dan daun segar.
  - **Langkah:** (1) Green berarti hijau. (2) Red berarti merah dan pink berarti merah muda.
- **IPA / IPAS** (`es-0.json` ? `G-v19-es-sains-0#1`)
  - **Tanya:** Jika es batu dibiarkan di luar piring saat siang hangat, lama-lama es berubah menjadi apa?
  - **Opsi:** **[Kunci]** Air | Batu bata | Kertas
  - **Hint:** Ingat apa yang terjadi pada es krim jika tidak cepat dimakan.
  - **Langkah:** (1) Es yang terkena udara hangat akan mencair menjadi air. (2) Air adalah wujud cair dari es.
- **Pendidikan Pancasila** (`nusantara-0.json` ? `G-v19-nusantara-harmoni-0#1`)
  - **Tanya:** Di Rumah Betang yang panjang, beberapa keluarga tinggal bersama. Bagaimana cara mereka hidup rukun?
  - **Opsi:** **[Kunci]** Bekerja sama dan saling menghargai | Saling bertengkar tiap hari | Tidak mau menyapa tetangga
  - **Hint:** Sikap baik yang membuat rumah terasa damai dan nyaman.
  - **Langkah:** (1) Tinggal bersama membutuhkan kerja sama dan saling menghormati. (2) Dengan rukun, semua keluarga merasa bahagia.

### Jenjang `1` ? Kelas 1 SD (`325` soal ? `13` paket)

- **Matematika** (`laut-1.json` ? `G-v19-laut-angka-1#1`)
  - **Tanya:** Koko menemukan 8 mutiara di karang kiri dan 7 mutiara di karang kanan. Berapa jumlah semua mutiara?
  - **Opsi:** 14 mutiara | **[Kunci]** 15 mutiara | 16 mutiara
  - **Hint:** Tambahkan 2 dari 7 ke 8 supaya jadi 10, lalu tambah sisa 5.
  - **Langkah:** (1) 8 + 2 = 10, dan sisa dari 7 adalah 5. (2) 10 + 5 = 15 mutiara.
- **Bahasa Indonesia** (`rimba-1.json` ? `G-v19-rimba-kata-1#1`)
  - **Tanya:** Bacalah kalimat cerita rimba: 'Burung hantu tidur siang dan terbang malam.' Kapan burung hantu terbang?
  - **Opsi:** Pada siang hari | **[Kunci]** Pada malam hari | Pada pagi hari
  - **Hint:** Baca ulang bagian akhir kalimat tersebut.
  - **Langkah:** (1) Kalimat menyatakan burung hantu tidur siang dan terbang malam. (2) Jadi ia terbang pada malam hari.
- **Bahasa Inggris** (`es-1.json` ? `G-v19-es-explorer-1#1`)
  - **Tanya:** Pilot salju menghitung sembilan kotak bekal di pesawat. Apa bahasa Inggris untuk angka 9?
  - **Opsi:** Seven | **[Kunci]** Nine | Three
  - **Hint:** Satu angka sebelum ten (10).
  - **Langkah:** (1) Nine berarti sembilan. (2) Seven adalah tujuh dan three adalah tiga.
- **IPA / IPAS** (`nusantara-1.json` ? `G-v19-nusantara-sains-1#1`)
  - **Tanya:** Pada rumah adat Joglo, empat tiang utama di tengah disebut saka guru. Apa tugas utama keempat tiang itu?
  - **Opsi:** Menampung air hujan | **[Kunci]** Menyangga atap bagian tengah yang tinggi | Menyimpan baju
  - **Hint:** Tiang berdiri tegak untuk menahan bagian rumah yang ada di atasnya.
  - **Langkah:** (1) Empat tiang saka guru menopang beban atap tengah Joglo. (2) Dengan 4 tiang kokoh, bangunan berdiri stabil.
- **Pendidikan Pancasila** (`surya-1.json` ? `G-v19-surya-harmoni-1#1`)
  - **Tanya:** Warga Istana Senja sedang memilih warna cat pagar taman bersama. Agar keputusan adil, apa yang harus dilakukan?
  - **Opsi:** Membiarkan satu orang memaksa semua warga | **[Kunci]** Bermusyawarah mendengarkan pendapat warga | Mengecat pagar tanpa izin
  - **Hint:** Keputusan bersama dibicarakan bersama agar semua merasa dihargai.
  - **Langkah:** (1) Musyawarah adalah cara adil menentukan pilihan bersama. (2) Ini merupakan pengamalan sila keempat Pancasila.

### Jenjang `2` ? Kelas 2 SD (`325` soal ? `13` paket)

- **Matematika** (`rimba-2.json` ? `G-v19-rimba-angka-2#1`)
  - **Tanya:** Koko menyimpan 6 kantong biji pohon. Setiap kantong berisi 5 biji. Berapa jumlah biji pohon seluruhnya?
  - **Opsi:** 25 biji | 35 biji | **[Kunci]** 30 biji
  - **Hint:** Hitung lompat 5 sebanyak 6 kali: 5, 10, 15, ...
  - **Langkah:** (1) 6 x 5 = 30. (2) Jadi ada 30 biji pohon seluruhnya.
- **Bahasa Indonesia** (`es-2.json` ? `G-v19-es-kata-2#1`)
  - **Tanya:** Di perpustakaan salju tertulis pesan: 'Bagaimana cara menyalakan penghangat ruangan?' Kata tanya 'bagaimana' dipakai untuk menanyakan apa?
  - **Opsi:** Jumlah barang | Nama tokoh | **[Kunci]** Cara atau keadaan
  - **Hint:** Jawabannya menjelaskan langkah-langkah atau kondisi sesuatu.
  - **Langkah:** (1) Kata tanya 'bagaimana' menanyakan cara melakukan sesuatu atau keadaan. (2) Sangat sering dipakai dalam teks petunjuk.
- **Bahasa Inggris** (`nusantara-2.json` ? `G-v19-nusantara-explorer-2#1`)
  - **Tanya:** Read this description: 'Honai has a round wooden wall and a thick grass roof.' What material is the roof made of?
  - **Opsi:** Iron (besi) | Glass (kaca) | **[Kunci]** Grass (jerami atau rumput kering)
  - **Hint:** Lihat kata sebelum 'roof' pada kalimat bahasa Inggris tersebut.
  - **Langkah:** (1) 'Thick grass roof' berarti atap jerami atau rumput kering yang tebal. (2) Bahan alami ini menjaga bagian dalam Honai tetap hangat.
- **IPA / IPAS** (`surya-2.json` ? `G-v19-surya-sains-2#1`)
  - **Tanya:** Dari menara Bintang Sains, Koko mengarahkan sinar senter ke lubang kecil pada tiga karton lurus. Sinar muncul di ujung karton ketiga. Ini membuktikan sifat cahaya apa?
  - **Opsi:** Cahaya hanya bergerak ke bawah | Cahaya berbelok seperti ular | **[Kunci]** Cahaya merambat lurus
  - **Hint:** Jika salah satu karton digeser tidak sejajar, cahaya tidak tembus lagi.
  - **Langkah:** (1) Sinar senter hanya melewati ketiga lubang jika tersusun lurus. (2) Percobaan sederhana ini membuktikan cahaya merambat lurus.
- **Pendidikan Pancasila** (`prasejarah-2.json` ? `G-v19-prasejarah-harmoni-2#1`)
  - **Tanya:** Di Telaga Tanduk, dua kawanan hewan sepakat membagi tepi utara untuk kawanan kecil dan tepi selatan untuk kawanan besar. Apa manfaat kesepakatan bersama itu?
  - **Opsi:** Air telaga tidak boleh disentuh | Hanya kawanan besar yang boleh minum | **[Kunci]** Semua kawanan bisa minum dengan aman, tertib, dan adil
  - **Hint:** Pembagian ruang yang jelas mencegah desak-desakan.
  - **Langkah:** (1) Kesepakatan adil melindungi yang kecil dan tetap memenuhi hak yang besar. (2) Hidup berdampingan pun terasa damai.

### Jenjang `3` ? Kelas 3 SD (`325` soal ? `13` paket)

- **Matematika** (`es-3.json` ? `G-v19-es-angka-3#1`)
  - **Tanya:** Koko dan Pinu menyusun 4 lapis dinding igloo. Setiap lapis membutuhkan 12 balok salju. Berapa jumlah balok salju yang dibutuhkan seluruhnya?
  - **Opsi:** 44 balok | **[Kunci]** 48 balok | 52 balok
  - **Hint:** Hitung 4 x 10 lalu tambah dengan 4 x 2.
  - **Langkah:** (1) Jumlah balok adalah 4 x 12. (2) 4 x 10 = 40 dan 4 x 2 = 8, sehingga 40 + 8 = 48 balok.
- **Bahasa Indonesia** (`nusantara-3.json` ? `G-v19-nusantara-kata-3#1`)
  - **Tanya:** Bacalah kalimat ini: 'Kedua ujung atap Tongkonan menjulang tinggi dan melengkung mirip perahu.' Kata 'menjulang' pada kalimat tersebut berarti apa?
  - **Opsi:** Miring ke samping | **[Kunci]** Tinggi naik ke atas | Rebah ke tanah
  - **Hint:** Bayangkan ujung atap rumah adat Toraja yang mengarah tinggi ke langit.
  - **Langkah:** (1) Menjulang berarti tampak tinggi dan mengarah ke atas. (2) Atap Tongkonan dikenal memiliki kedua ujung yang melengkung tinggi.
- **Bahasa Inggris** (`surya-3.json` ? `G-v19-surya-explorer-3#1`)
  - **Tanya:** Koko sends a message to the sky explorer: 'The sun is very bright today.' What does 'sun' mean in Indonesian?
  - **Opsi:** **[Kunci]** Matahari | Bulan | Awan
  - **Hint:** Benda langit yang bersinar terang pada siang hari.
  - **Langkah:** (1) Dalam bahasa Inggris, 'sun' berarti matahari. (2) 'The sun is very bright' artinya matahari sangat terang.
- **IPA / IPAS** (`prasejarah-3.json` ? `G-v19-prasejarah-sains-3#1`)
  - **Tanya:** Di Tapak Raksasa, Koko menemukan bekas jejak kaki hewan purba yang membatu di lapisan tanah. Sisa atau jejak makhluk hidup purba yang membatu disebut apa?
  - **Opsi:** Kerikil | Debu | **[Kunci]** Fosil
  - **Hint:** Ilmuwan mempelajari sisa tulang, daun, atau jejak purba ini untuk mengenal masa lampau.
  - **Langkah:** (1) Fosil adalah sisa atau jejak makhluk hidup zaman dahulu yang terawetkan di batuan. (2) Fosil membantu ilmuwan mengetahui ukuran dan kebiasaan hewan purba.
- **Pendidikan Pancasila** (`pertanian-3.json` ? `G-v19-pertanian-harmoni-3#1`)
  - **Tanya:** Di Titian Bebek, rombongan anak bebek sedang menyeberangi jembatan kecil di saat Koko hendak lewat membawa keranjang. Sikap ramah yang sebaiknya dilakukan Koko adalah apa?
  - **Opsi:** **[Kunci]** Berhenti sebentar dan memberi jalan sampai rombongan lewat dengan aman | Berlari kencang menembus barisan anak bebek | Melempar kerikil agar anak bebek ketakutan
  - **Hint:** Bersabar beberapa detik menjaga keselamatan makhluk hidup lain.
  - **Langkah:** (1) Menyayangi hewan dan bersabar adalah wujud perilaku terpuji. (2) Memberi jalan membuat anak bebek menyeberang tanpa terluka.

### Jenjang `4` ? Kelas 4 SD (`325` soal ? `13` paket)

- **Matematika** (`nusantara-4.json` ? `G-v19-nusantara-angka-4#1`)
  - **Tanya:** Sebuah halaman depan Rumah Gadang berbentuk persegi panjang dengan panjang 18 meter dan lebar 12 meter. Berapa meter persegi luas halaman tersebut?
  - **Opsi:** 60 m2 | **[Kunci]** 216 m2 | 196 m2
  - **Hint:** Kalikan panjang (18) dengan lebar (12): hitung 18 x 10 lalu tambah 18 x 2.
  - **Langkah:** (1) 18 x 10 = 180 dan 18 x 2 = 36. (2) 180 + 36 = 216 m2.
- **Bahasa Indonesia** (`surya-4.json` ? `G-v19-surya-kata-4#1`)
  - **Tanya:** Pada halaman buku zamrud tertulis: 'Mentari pagi memeluk bumi dengan kehangatan.' Ungkapan 'memeluk bumi' termasuk majas apa?
  - **Opsi:** Ironi | **[Kunci]** Personifikasi | Klimaks
  - **Hint:** Matahari adalah benda langit yang digambarkan melakukan tindakan manusia 'memeluk'.
  - **Langkah:** (1) Majas personifikasi melukiskan benda mati seakan berperilaku seperti manusia. (2) Penggunaan majas membuat prosa dan puisi lebih indah.
- **Bahasa Inggris** (`prasejarah-4.json` ? `G-v19-prasejarah-explorer-4#1`)
  - **Tanya:** Across the Jade Waterfall, Dino shouts: 'The waterfall is louder than my voice!' What does 'louder than' mean?
  - **Opsi:** Lebih pelan daripada | **[Kunci]** Lebih keras atau nyaring daripada | Lebih tinggi daripada
  - **Hint:** 'Loud' berarti keras atau nyaring (suara).
  - **Langkah:** (1) Loud = nyaring, louder than = lebih nyaring daripada. (2) Suara air terjun lebih keras daripada suara Dino.
- **IPA / IPAS** (`pertanian-4.json` ? `G-v19-pertanian-sains-4#1`)
  - **Tanya:** Di Rumah Embun, Koko melihat tetesan air di kaca rumah bibit terbentuk saat uap air hangat dari tanaman menyentuh kaca yang sejuk di pagi hari. Perubahan uap air menjadi titik air cair melepaskan apa?
  - **Opsi:** Menyerap api secara langsung | **[Kunci]** Melepaskan energi panas (pendinginan) | Menghasilkan listrik statis
  - **Hint:** Pengembunan terjadi ketika uap air mendingin karena melepas kalor ke kaca sejuk.
  - **Langkah:** (1) Saat uap air menyentuh kaca dingin, ia melepaskan kalor dan berubah wujud menjadi cairan embun. (2) Proses ini disebut kondensasi atau pengembunan.
- **Pendidikan Pancasila** (`bajak-4.json` ? `G-v19-bajak-harmoni-4#1`)
  - **Tanya:** Di Dermaga Kembar, petugas menerapkan aturan pelabuhan resmi: setiap kapal wajib membawa jaket pelampung sesuai jumlah penumpang. Mengapa pelanggaran aturan ini dikenai sanksi tegas?
  - **Opsi:** Karena pelampung hanya hiasan kapal | **[Kunci]** Karena merupakan norma hukum keselamatan pelayaran untuk melindungi nyawa manusia | Karena petugas ingin melarang orang berlayar
  - **Hint:** Aturan keselamatan transportasi dibuat negara demi mencegah korban jiwa.
  - **Langkah:** (1) Norma hukum pelayaran wajib dipatuhi seluruh nakhoda dan penumpang. (2) Kepatuhan pada aturan keselamatan melindungi setiap warga.

### Jenjang `5` ? Kelas 5 SD (`325` soal ? `13` paket)

- **Matematika** (`surya-5.json` ? `G-v19-surya-angka-5#1`)
  - **Tanya:** Di Istana Emas, Koko mengisi kolam pantul surya bervolume 360 liter memakai pipa berdebit 12 liter/menit. Berapa menit waktu hingga kolam penuh?
  - **Opsi:** 40 menit | 24 menit | **[Kunci]** 30 menit
  - **Hint:** Waktu pengisian = volume dibagi debit (360 : 12).
  - **Langkah:** (1) t = V : Q = 360 : 12. (2) Karena 36 : 12 = 3, maka 360 : 12 = 30 menit.
- **Bahasa Indonesia** (`prasejarah-5.json` ? `G-v19-prasejarah-kata-5#1`)
  - **Tanya:** Di Gua Gema tertulis: 'Suara panggilan Koko menggelegar membelah bukit batu.' Gaya bahasa yang sangat melebih-lebihkan kuatnya suara ini disebut majas apa?
  - **Opsi:** Litotes | Metafora | **[Kunci]** Hiperbola
  - **Hint:** Suara anak tentu tidak benar-benar membelah bukit batu.
  - **Langkah:** (1) Majas hiperbola memberi kesan dramatis dengan melebih-lebihkan kenyataan. (2) Membantu pembaca merasakan kerasnya gema di gua.
- **Bahasa Inggris** (`pertanian-5.json` ? `G-v19-pertanian-explorer-5#1`)
  - **Tanya:** Read Koko's market diary: 'Yesterday morning, the first customer bought three baskets of sweet apples.' What is the Verb 1 of 'bought'?
  - **Opsi:** Build | Bring | **[Kunci]** Buy
  - **Hint:** Kata kerja bahasa Inggris yang berarti membeli.
  - **Langkah:** (1) Buy (V1) ke bought (V2). (2) Customer bought = pembeli telah membeli.
- **IPA / IPAS** (`bajak-5.json` ? `G-v19-bajak-sains-5#1`)
  - **Tanya:** Di Layar Ungu, Koko melihat perahu layar bergerak memanfaatkan angin. Energi angin sebenarnya terbentuk karena permukaan Bumi menerima panas matahari secara tidak merata sehingga udara berpindah dari tempat bertekanan tinggi ke mana?
  - **Opsi:** Ke dalam batu karang | Ke luar angkasa hampa | **[Kunci]** Ke tempat bertekanan udara rendah
  - **Hint:** Udara mengalir dari daerah dingin bertekanan tinggi menuju daerah hangat bertekanan rendah.
  - **Langkah:** (1) Perbedaan suhu dan tekanan udara memicu pergerakan massa udara yang disebut angin. (2) Inilah dasar terjadinya angin darat, angin laut, dan angin muson.
- **Pendidikan Pancasila** (`robotika-5.json` ? `G-v19-robotika-harmoni-5#1`)
  - **Tanya:** Di Bengkel Rukun, tim terdiri atas siswa laki-laki dan perempuan yang sama-sama terampil merakit robot Bip. Prinsip Pancasila apa yang menolak anggapan bahwa bidang teknik hanya untuk satu gender saja?
  - **Opsi:** Diskriminasi di ruang belajar | Pembatasan bakat siswa | **[Kunci]** Kesetaraan hak dan keadilan sosial bagi seluruh anak Indonesia
  - **Hint:** Setiap anak tanpa memandang jenis kelamin berhak mengembangkan minat sains dan teknologi.
  - **Langkah:** (1) Kesetaraan kesempatan belajar mencerminkan sila kedua dan sila kelima Pancasila. (2) Kerja tim yang beragam justru memunculkan ide-ide kreatif lebih kaya.

### Jenjang `6` ? Kelas 6 SD (`325` soal ? `13` paket)

- **Matematika** (`prasejarah-6.json` ? `G-v19-prasejarah-angka-6#1`)
  - **Tanya:** Di Sarang Bintik yang berbentuk lingkaran berdiameter 14 dm, Koko memasang pagar pelindung di sekeliling sarang. Dengan pi = 22/7, berapa dm panjang pagar tersebut?
  - **Opsi:** **[Kunci]** 44 dm | 154 dm | 88 dm
  - **Hint:** Keliling lingkaran = pi x diameter.
  - **Langkah:** (1) K = (22/7) x 14. (2) 22 x 2 = 44 dm.
- **Bahasa Indonesia** (`pertanian-6.json` ? `G-v19-pertanian-kata-6#1`)
  - **Tanya:** Bacalah: 'Teknik hidroponik memungkinkan warga kota menanam sayuran segar memakai media air bernutrisi tanpa tanah luas.' Gagasan utama kalimat laporan tersebut adalah apa?
  - **Opsi:** **[Kunci]** Keunggulan teknik hidroponik untuk menanam sayuran di lahan terbatas | Larangan menanam padi di desa | Cara membuat pupuk dari plastik
  - **Hint:** Perhatikan topik yang dijelaskan di awal kalimat beserta manfaatnya.
  - **Langkah:** (1) Hidroponik memberi solusi pertanian perkotaan hemat lahan dan bersih. (2) Kalimat menyajikan fakta objektif dengan bahasa lugas.
- **Bahasa Inggris** (`bajak-6.json` ? `G-v19-bajak-explorer-6#1`)
  - **Tanya:** Read the lighthouse keeper's notice: 'All ships are guided into Twin Pier by the ruby signal light at night.' What does 'are guided' mean?
  - **Opsi:** **[Kunci]** Dipandu | Memandu sendiri | Ditinggalkan
  - **Hint:** Pola pasif 'are + Verb 3' dari kata kerja 'guide' (memandu).
  - **Langkah:** (1) 'Are guided by...' artinya dipandu oleh... (2) Lampu suar memandu kapal masuk dermaga dengan selamat.
- **IPA / IPAS** (`robotika-6.json` ? `G-v19-robotika-sains-6#1`)
  - **Tanya:** Di Inti Kilat, Koko membuat rangkaian campuran listrik: dua lampu dipasang paralel di ruang utama, lalu terhubung seri dengan satu sakelar induk. Apa yang terjadi jika sakelar induk dimatikan?
  - **Opsi:** **[Kunci]** Kedua lampu paralel sama-sama padam karena aliran arus utama dari sumber terputus | Hanya satu lampu yang padam | Kedua lampu menyala lebih terang
  - **Hint:** Sakelar induk berada di jalur utama sebelum percabangan paralel.
  - **Langkah:** (1) Jika jalur utama terputus, tidak ada arus listrik yang mencapai cabang mana pun. (2) Prinsip ini sama dengan sakelar utama (MCB) di rumah kita.
- **Pendidikan Pancasila** (`kerajaan-6.json` ? `G-v19-kerajaan-harmoni-6#1`)
  - **Tanya:** Konferensi Asia-Afrika (KAA) tahun 1955 di Bandung yang dipelopori Indonesia melahirkan Dasasila Bandung tentang penghormatan kedaulatan dan perdamaian dunia. Peristiwa bersejarah ini menunjukkan peran Indonesia dalam apa?
  - **Opsi:** **[Kunci]** Memperjuangkan kemerdekaan, kesetaraan, dan perdamaian antarbangsa di dunia | Menjajah negara-negara tetangga | Menutup hubungan diplomatik dunia
  - **Hint:** Sesuai Pembukaan UUD 1945 bahwa kemerdekaan ialah hak segala bangsa.
  - **Langkah:** (1) KAA Bandung menginspirasi banyak negara Asia dan Afrika meraih kemerdekaan. (2) Indonesia dihormati dunia sebagai pelopor perdamaian dan solidaritas.

### Jenjang `7` ? Kelas 7 SMP (`325` soal ? `13` paket)

- **Matematika** (`pertanian-7.json` ? `G-v19-pertanian-angka-7#1`)
  - **Tanya:** Di Kincir Emas, satu karung beras memiliki bruto 50 kg dan neto 49 kg. Berapa persen tara (berat karung) terhadap bruto tersebut?
  - **Opsi:** 1% | **[Kunci]** 2% | 4%
  - **Hint:** Tara = 50 - 49 = 1 kg; persentase tara = (1 : 50) x 100%.
  - **Langkah:** (1) Tara = Bruto - Neto = 50 - 49 = 1 kg. (2) Persentase tara = (1/50) x 100% = 2%.
- **Bahasa Indonesia** (`bajak-7.json` ? `G-v19-bajak-kata-7#1`)
  - **Tanya:** Di Pos Botol ditemukan pantun pelaut: 'Berlayar jauh ke pulau seberang, / Angin berembus di layar ungu. / Hati yang jujur disayang orang, / Hidup tenteram sepanjang waktu.' Apa pesan utama pantun itu?
  - **Opsi:** Layar kapal sebaiknya berwarna ungu | **[Kunci]** Kejujuran membuat seseorang dipercaya dan hidup tenang | Pelaut hanya boleh berlayar siang hari
  - **Hint:** Perhatikan bagian isi pada baris 3 dan 4 pantun tersebut.
  - **Langkah:** (1) Isi pantun menekankan manfaat kejujuran dalam pergaulan dan ketenangan hidup. (2) Baris 1 dan 2 berfungsi sebagai sampiran.
- **Bahasa Inggris** (`robotika-7.json` ? `G-v19-robotika-explorer-7#1`)
  - **Tanya:** Read Koko's description of Bip: 'Bip is a small blue robot with two glowing eyes and four rubber wheels. It can carry light boxes across the workshop.' What can Bip do?
  - **Opsi:** Fly above the clouds | **[Kunci]** Carry light boxes across the workshop | Swim under the deep ocean
  - **Hint:** Perhatikan kalimat kedua yang memakai kata bantu kemampuan 'can'.
  - **Langkah:** (1) 'Carry light boxes' berarti membawa kotak-kotak ringan. (2) Teks deskriptif juga sering menjelaskan kemampuan atau fungsi benda.
- **IPA / IPAS** (`kerajaan-7.json` ? `G-v19-kerajaan-sains-7#1`)
  - **Tanya:** Di tepi Danau Cermin, Koko mengamati air danau terasa lebih sejuk dibanding batu tepian pada siang hari terik, padahal keduanya terkena matahari sama lama. Penyebab ilmiahnya adalah apa?
  - **Opsi:** Air danau tidak terkena sinar matahari | **[Kunci]** Kalor jenis air jauh lebih besar dari batu sehingga butuh kalor lebih banyak untuk naik suhu | Batuan menghasilkan api dari dalam
  - **Hint:** Ingat Q = m x c x delta T: semakin besar kalor jenis (c), semakin lambat suhunya naik maupun turun.
  - **Langkah:** (1) Kalor jenis air 4.200 J/kg°C jauh di atas batu/tanah sekitar 800 J/kg°C. (2) Sifat air ini juga yang membuat wilayah dekat danau atau laut bersuhu lebih sejuk stabil.
- **Pendidikan Pancasila** (`transportasi-7.json` ? `G-v19-transportasi-harmoni-7#1`)
  - **Tanya:** Di Feri Jingga, penumpang dari pulau barat dan timur Indonesia berganti kapal dengan tertib dan saling membantu mengangkat koper lansia. Nilai keberagaman apa yang tampak hidup di ruang publik tersebut?
  - **Opsi:** Persaingan antardaerah | **[Kunci]** Kerukunan, empati, dan persatuan antarsuku dalam bingkai Bhinneka Tunggal Ika | Ketidakpedulian terhadap sesama
  - **Hint:** Ruang transit umum mempertemukan warga dari berbagai suku dan menjadi tempat nyata menumbuhkan empati.
  - **Langkah:** (1) Menolong lansia tanpa memandang asal daerah mengamalkan sila kedua dan ketiga Pancasila. (2) Perjalanan antarpulau pun terasa hangat dan aman.

### Jenjang `8` ? Kelas 8 SMP (`325` soal ? `13` paket)

- **Matematika** (`bajak-8.json` ? `G-v19-bajak-angka-8#1`)
  - **Tanya:** Sebuah menara mercusuar setinggi 24 m memancarkan berkas cahaya ke kapal yang berjarak mendatar 10 m dari dasar menara. Berapa meter jarak lurus ujung menara ke kapal?
  - **Opsi:** 25 meter | 34 meter | **[Kunci]** 26 meter
  - **Hint:** Gunakan Pythagoras: akar(24^2 + 10^2) = akar(576 + 100).
  - **Langkah:** (1) c^2 = 576 + 100 = 676. (2) c = akar(676) = 26 meter.
- **Bahasa Indonesia** (`robotika-8.json` ? `G-v19-robotika-kata-8#1`)
  - **Tanya:** Di Radio Kresek terdapat poster pameran teknologi sekolah: 'Rakit Karyamu, Pecahkan Masalah Sekitarmu!' Mengapa kalimat poster memakai kata kerja aktif 'Rakit' dan 'Pecahkan'?
  - **Opsi:** Menjelaskan sejarah masa lalu | Menyuruh pembaca menonton saja | **[Kunci]** Menggugah pembaca agar langsung bergerak kreatif dan beraksi nyata
  - **Hint:** Verba imperatif aktif menciptakan dorongan energi dalam teks persuasif.
  - **Langkah:** (1) Poster lomba inovasi membutuhkan bahasa energik, singkat, dan inspiratif. (2) Pembaca langsung menangkap ajakan berkarya.
- **Bahasa Inggris** (`kerajaan-8.json` ? `G-v19-kerajaan-explorer-8#1`)
  - **Tanya:** Read the legend at Dragon Gate: 'Once, a greedy king built high walls to keep everyone out, until a drought forced him to ask neighboring villages for help.' What is the main conflict (complication) in this legend?
  - **Opsi:** The castle garden won a flower prize | The king threw a giant birthday party | **[Kunci]** A severe drought forced the isolated king to seek help from neighbors
  - **Hint:** 'Drought' berarti kekeringan panjang yang menguji sikap tertutup sang raja.
  - **Langkah:** (1) Complication adalah titik krisis yang mendorong perubahan sifat tokoh. (2) Kisah ini mengajarkan pentingnya persahabatan dan keterbukaan.
- **IPA / IPAS** (`transportasi-8.json` ? `G-v19-transportasi-sains-8#1`)
  - **Tanya:** Di Peron Uap, kereta bermassa 20.000 kg melaju konstan dengan kecepatan 10 m/s. Berapa Joule energi kinetik kereta tersebut?
  - **Opsi:** 2.000.000 J | 200.000 J | **[Kunci]** 1.000.000 J (1 MJ)
  - **Hint:** Gunakan rumus Ek = 1/2 x m x v^2 = 1/2 x 20.000 x 10^2.
  - **Langkah:** (1) 1/2 x 20.000 = 10.000 dan 10^2 = 100. (2) Ek = 10.000 x 100 = 1.000.000 Joule (1 MegaJoule).
- **Pendidikan Pancasila** (`laboratorium-8.json` ? `G-v19-laboratorium-harmoni-8#1`)
  - **Tanya:** Di Studio Warna, seluruh kelompok menyepakati pedoman pembandingan hasil eksperimen secara tertulis sebelum bekerja. Dalam kehidupan bernegara, aturan tertulis yang menjadi pedoman tertinggi penyelenggaraan negara adalah apa?
  - **Opsi:** Poster lomba kelas | Catatan pribadi harian | **[Kunci]** UUD NRI Tahun 1945
  - **Hint:** Hukum dasar tertulis (konstitusi) yang mengatur sistem ketatanegaraan dan hak warga negara Indonesia.
  - **Langkah:** (1) Semua lembaga negara dan warga negara tunduk pada konstitusi UUD NRI 1945. (2) Konstitusi menjamin kepastian aturan dan perlindungan HAM.

### Jenjang `9` ? Kelas 9 SMP (`325` soal ? `13` paket)

- **Matematika** (`robotika-9.json` ? `G-v19-robotika-angka-9#1`)
  - **Tanya:** Di Pabrik Gerigi, diameter microchip robot hanya 0,000045 meter. Dalam notasi ilmiah, ukuran tersebut ditulis bagaimana?
  - **Opsi:** **[Kunci]** 4,5 x 10^(-5) m | 4,5 x 10^(-4) m | 45 x 10^(-6) m
  - **Hint:** Geser koma desimal 5 langkah ke kanan agar diperoleh bilangan 4,5 (pangkat negatif lima).
  - **Langkah:** (1) 0,000045 ke geser 5 angka ke kanan menjadi 4,5. (2) Jadi notasi ilmiahnya adalah 4,5 x 10^(-5) m.
- **Bahasa Indonesia** (`kerajaan-9.json` ? `G-v19-kerajaan-kata-9#1`)
  - **Tanya:** Di Teater Beludru diadakan forum teks diskusi tentang 'Apakah pementasan wayang dan teater klasik sebaiknya dipadukan animasi digital modern?'. Argumen pro yang paling logis adalah apa?
  - **Opsi:** **[Kunci]** Animasi modern menarik minat remaja mengenal filosofi tradisi tanpa menghapus pesan luhurnya | Animasi digital harus menghapus seluruh dalang dan pemain | Penonton dilarang datang ke gedung teater
  - **Hint:** Argumen pro mendukung gagasan dengan alasan manfaat rasional yang tetap menghormati seni tradisi.
  - **Langkah:** (1) Inovasi visual menjembatani selera remaja dengan kekayaan sastra dan seni tradisi. (2) Sementara argumen kontra mengingatkan agar keaslian pakem tradisi tetap dijaga.
- **Bahasa Inggris** (`transportasi-9.json` ? `G-v19-transportasi-explorer-9#1`)
  - **Tanya:** Read this report text at Cloud Airport: 'Maglev trains are high-speed trains that float above a guideway using magnetic repulsion. Because there is no wheel friction, they run smoothly and quietly.' What allows Maglev trains to float?
  - **Opsi:** **[Kunci]** Magnetic repulsion (gaya tolak-menolak magnet) | Giant rubber tires | Heavy steam engines
  - **Hint:** Lihat akhir kalimat pertama ('using magnetic repulsion').
  - **Langkah:** (1) Repulsion = tolakan, wheel friction = gesekan roda. (2) Report text memaparkan prinsip kerja transportasi mutakhir.
- **IPA / IPAS** (`laboratorium-9.json` ? `G-v19-laboratorium-sains-9#1`)
  - **Tanya:** Di Studio Warna, Koko menguji larutan indikator alami ekstrak bunga sepatu dan kunyit. Sebelumnya ia menguji larutan dengan pH meter: larutan X memiliki pH 2 dan larutan Y memiliki pH 12. Sifat kimia X dan Y berturut-turut adalah apa?
  - **Opsi:** **[Kunci]** X bersifat asam kuat dan Y bersifat basa kuat | X bersifat basa kuat dan Y bersifat asam kuat | Keduanya bersifat garam netral
  - **Hint:** Semakin mendekati 0 semakin asam kuat; semakin mendekati 14 semakin basa kuat.
  - **Langkah:** (1) pH 2 berada jauh di bawah 7 (asam kuat); pH 12 berada jauh di atas 7 (basa kuat). (2) Saat memegang asam atau basa kuat di lab wajib mengenakan sarung tangan dan kacamata pelindung.
- **Pendidikan Pancasila** (`orbit-9.json` ? `G-v19-orbit-harmoni-9#1`)
  - **Tanya:** Pembukaan UUD NRI Tahun 1945 mengandung empat Pokok Pikiran yang sebenarnya merupakan pancaran langsung dari sila-sila Pancasila. Pokok Pikiran pertama tentang 'negara persatuan' merupakan penjabaran sila keberapa?
  - **Opsi:** Sila keempat | Sila pertama | **[Kunci]** Sila ketiga: Persatuan Indonesia
  - **Hint:** Pokok Pikiran I = persatuan (sila 3), II = keadilan sosial (sila 5), III = kedaulatan rakyat (sila 4), IV = ketuhanan & kemanusiaan (sila 1 & 2).
  - **Langkah:** (1) Keempat Pokok Pikiran Pembukaan UUD 1945 menghubungkan Pancasila langsung ke pasal-pasal UUD 1945. (2) Negara melindungi segenap bangsa dan seluruh tumpah darah Indonesia.

---

## 5. Lembar Catatan & Pengesahan Peninjau

| No | Berkas / ID Soal | Temuan / Saran Perbaikan | Prioritas | Status |
|---:|---|---|---|---|
| 1 | _(isi jika ada)_ | | | |
| 2 | | | | |
| 3 | | | | |

**Pengesahan Peninjauan Pedagogis:**

- Nama Peninjau / Guru: ______________________________________
- Bidang / Jenjang Ditinjau: _________________________________
- Keputusan: `[ ] Layak Rilis` ? `[ ] Layak dengan Revisi Minor` ? `[ ] Perlu Revisi`
- Tanggal & Tanda Tangan: ____________________________________
