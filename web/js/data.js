// Persiapan Ujian
export const UJIAN = [
  {
    kode: 'STS',
    nama: 'Sumatif Tengah Semester',
    ket: 'Separuh materi awal Semester 1. SD 1–2 (3 mapel · 15 soal · 45 menit), SD 3–6 (5 mapel · 25 soal · 60–75 menit), SMP 7–9 (5 mapel · 25 soal · 75 menit).',
    cap: '41 paket · 965 soal',
    warna: 'toska',
    ikon: 'book-open',
  },
  {
    kode: 'SAS',
    nama: 'Sumatif Akhir Semester',
    ket: 'Satu semester penuh dengan porsi penerapan lebih dalam. SD 1–3 (25 soal · 75 menit), SD 4–6 (35 soal · 90 menit), SMP 7–9 (30 soal · 90 menit).',
    cap: '41 paket · 1.250 soal',
    warna: 'biru',
    ikon: 'list-checks',
  },
  {
    kode: 'TKA',
    nama: 'Tes Kemampuan Akademik',
    ket: 'Khusus Kelas 6 SD dan Kelas 9 SMP: Matematika & Bahasa Indonesia (30 soal · 75 menit). Format PG sederhana, PGK MCMA, dan PGK Kategori.',
    cap: '4 paket · 120 soal',
    warna: 'senja',
    ikon: 'trophy',
  },
];

export const FITUR_UJIAN = [
  'Latihan mandiri',
  'Nomor soal dan tanda ragu-ragu',
  'Pilih santai atau pakai waktu',
  'Pembahasan setelah dikumpulkan',
  'Terbuka sesuai ketuntasan materi kelas',
];

// Daftar kelas
export const KELAS_SD = [
  {
    kelas: 3,
    label: '3',
    warna: 'senja',
    art: 'roket',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 4,
    label: '4',
    warna: 'biru',
    art: 'helm',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 5,
    label: '5',
    warna: 'mawar',
    art: 'saturnus',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 6,
    label: '6',
    warna: 'ungu',
    art: 'ufo',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 1,
    label: '1',
    warna: 'daun',
    art: 'surya',
    mapel: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'],
  },
  {
    kelas: 2,
    label: '2',
    warna: 'delima',
    art: 'komet',
    mapel: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'],
  },
];

export const KELAS_TK = [
  {
    id: 'tunas',
    jenjang: 'PAUD',
    usia: '3–4 tahun',
    warna: 'toska',
    art: 'bumi',
    desc: 'Mengenal warna, bentuk, ukuran, tubuh, hewan, dan berhitung benda.',
    aktivitas: [
      'Hitung Apel 1–5',
      'Kenal Warna Dasar',
      'Lingkaran, Persegi & Segitiga',
      'Besar–Kecil & Panjang–Pendek',
      'Bagian Tubuh & Fungsinya',
      'Suara & Tempat Hidup Hewan',
    ],
  },
  {
    id: 'daun',
    jenjang: 'TK A',
    usia: '4–5 tahun',
    warna: 'biru',
    art: 'bulan',
    desc: 'Huruf vokal, angka 1–10, pola warna dan bentuk, serta kebiasaan baik.',
    aktivitas: [
      'Huruf Vokal A, I, U, E, O',
      'Hitung Mundur 10–1',
      'Lanjutkan Pola Warna',
      'Hitung Benda 6–10',
      'Pola Bentuk Sederhana',
      'Kebiasaan Baik Harian',
    ],
  },
  {
    id: 'bunga',
    jenjang: 'TK B',
    usia: '5–6 tahun',
    warna: 'mawar',
    art: 'bintang',
    desc: 'Suku kata, penjumlahan, pengurangan awal, waktu, dan siap masuk SD.',
    aktivitas: [
      'Susun Suku Kata',
      'Menjumlahkan Bintang',
      'Mana Lebih Banyak',
      'Pengurangan Sederhana 1–10',
      'Mengenal Jam & Waktu',
      'Membaca Kata Bermakna',
    ],
  },
];

export const KELAS_SMP = [
  { kelas: 7, label: '7', warna: 'laut', art: 'satelit', mapel: ['Matematika', 'IPAS', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'] },
  { kelas: 8, label: '8', warna: 'mawar', art: 'rover', mapel: ['Matematika', 'IPAS', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'] },
  { kelas: 9, label: '9', warna: 'senja', art: 'teleskop', mapel: ['Matematika', 'IPAS', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'] },
];

// Konten lengkap tiap mata pelajaran (standar PPA 2025, 17 Kaidah Puspendik, dan EYD Edisi V)
export const MAPEL_MODUL = {
  matematika: {
    nama: 'Matematika',
    lab: 'blok',
    bab: [
      {
        judul: 'Bilangan Cacah & Nilai Tempat',
        minKelas: 2,
        maxKelas: 4,
        ringkas: [
          'Setiap angka memiliki nilai sesuai posisinya: puluh ribuan, ribuan, ratusan, puluhan, dan satuan.',
          'Contoh: pada bilangan 235, angka 2 bernilai 200, angka 3 bernilai 30, dan angka 5 bernilai 5.',
          'Saat membandingkan dua bilangan, selalu mulai dari nilai tempat paling kiri.',
        ],
        tips: 'Jangan terkecoh oleh angka satuan yang besar; periksa nilai tempat terbesar terlebih dahulu.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Pada bilangan 472, berapakah nilai angka 7?',
            opsi: ['7', '47', '70', '700'],
            kunci: '70',
            jebakan: {
              7: 'Angka satuannya adalah 2, sedangkan angka 7 menempati posisi puluhan.',
              47: 'Bilangan 47 menggabungkan ratusan dan puluhan tanpa memisahkan nilai tempatnya.',
              700: 'Nilai 700 berlaku apabila angka 7 berada di posisi ratusan.',
            },
            langkah: [
              'Urutkan posisi: 4 (ratusan), 7 (puluhan), dan 2 (satuan).',
              'Nilai 7 puluhan = 7 × 10 = <b>70</b>.',
            ],
          },
          {
            tanya: 'Di antara bilangan berikut, manakah yang nilainya lebih besar daripada 419?',
            opsi: ['409', '418', '419', '491'],
            kunci: '491',
            jebakan: {
              409: 'Ratusannya sama-sama 4, tetapi puluhannya 0 lebih kecil daripada 1.',
              418: 'Ratusan dan puluhannya sama, tetapi satuan 8 lebih kecil daripada 9.',
              419: 'Bilangan 419 sama besar dengan 419, bukan lebih besar.',
            },
            langkah: [
              'Bandingkan ratusan: semua sama-sama 4.',
              'Bandingkan puluhan: 9 lebih besar daripada 1, sehingga <b>491</b> lebih besar daripada 419.',
            ],
          },
          {
            tanya: 'Bilangan yang tersusun atas 3 ribuan, 5 ratusan, 0 puluhan, dan 8 satuan adalah ....',
            opsi: ['3.058', '3.508', '3.580', '3.850'],
            kunci: '3.508',
            jebakan: {
              '3.058': 'Pada 3.058, angka 5 menempati puluhan, bukan ratusan.',
              '3.580': 'Pada 3.580, angka 8 berada di puluhan dan satuannya 0.',
              '3.850': 'Posisi ratusan dan puluhan tertukar.',
            },
            langkah: [
              'Tuliskan sesuai kolom: 3.000 + 500 + 0 + 8.',
              'Hasil gabungannya adalah <b>3.508</b>.',
            ],
          },
          {
            tanya: 'Skor gim empat tim adalah: Elang 2.450, Rajawali 2.540, Merpati 2.405, dan Garuda 2.504. Tim manakah yang memperoleh skor tertinggi?',
            opsi: ['Elang', 'Garuda', 'Merpati', 'Rajawali'],
            kunci: 'Rajawali',
            jebakan: {
              Elang: 'Ratusan Elang adalah 4, masih lebih kecil daripada 5.',
              Garuda: 'Ratusan Garuda adalah 5, tetapi puluhannya 0 lebih kecil daripada 4 milik Rajawali.',
              Merpati: 'Merpati memiliki skor paling kecil, yaitu 2.405.',
            },
            langkah: [
              'Semua ribuan sama (2). Lihat ratusan terbesar: Garuda (2.504) dan Rajawali (2.540).',
              'Bandingkan puluhan: 4 lebih besar daripada 0, jadi skor tertinggi adalah <b>Rajawali</b>.',
            ],
          },
          {
            tanya: 'Koko memiliki kartu angka 2, 5, 7, dan 1. Bilangan terbesar berangka empat yang dapat disusun tanpa mengulang kartu adalah ....',
            opsi: ['5.721', '7.251', '7.512', '7.521'],
            kunci: '7.521',
            jebakan: {
              '5.721': 'Letakkan kartu terbesar (7) di posisi ribuan agar nilainya paling besar.',
              '7.251': 'Ratusan 2 lebih kecil daripada 5.',
              '7.512': 'Puluhan 1 lebih kecil daripada 2.',
            },
            langkah: [
              'Untuk mendapat nilai terbesar, urutkan angka dari terbesar ke terkecil di kiri ke kanan.',
              'Urutannya 7, 5, 2, 1 sehingga menjadi <b>7.521</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Pecahan, Desimal & Persen',
        minKelas: 4,
        maxKelas: 6,
        ringkas: [
          'Pecahan menunjukkan bagian dari satu utuh yang dibagi sama besar.',
          'Pembilang berada di atas (bagian yang dipilih), sedangkan penyebut berada di bawah (jumlah seluruh bagian).',
          'Untuk membandingkan desimal, samakan banyak angka di belakang koma (misalnya 0,5 = 0,50).',
        ],
        tips: 'Saat menjumlahkan pecahan berpenyebut sama, jumlahkan pembilangnya saja; penyebutnya tetap.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Di antara bilangan desimal berikut, manakah yang paling besar?',
            opsi: ['0,05', '0,25', '0,45', '0,5'],
            kunci: '0,5',
            jebakan: {
              '0,05': 'Angka persepuluhannya 0, jadi nilainya paling kecil.',
              '0,25': 'Angka 25 tampak besar, tetapi 0,5 sama dengan 0,50 yang lebih besar daripada 0,25.',
              '0,45': 'Bandingkan 0,45 dengan 0,50; lima puluh perseratus lebih besar.',
            },
            langkah: [
              'Samakan menjadi dua angka di belakang koma: 0,05; 0,25; 0,45; dan 0,50.',
              'Nilai terbesar adalah 0,50 atau <b>0,5</b>.',
            ],
          },
          {
            tanya: 'Sebuah kue dipotong menjadi 8 bagian sama besar lalu dimakan 3 bagian. Pecahan yang menyatakan bagian kue yang dimakan adalah ....',
            opsi: ['3/8', '3/5', '5/8', '8/3'],
            kunci: '3/8',
            jebakan: {
              '3/5': 'Angka 5 adalah sisa kue, bukan jumlah seluruh bagian.',
              '5/8': 'Pecahan 5/8 menyatakan bagian kue yang tersisa, bukan yang dimakan.',
              '8/3': 'Pembilang dan penyebutnya tertukar.',
            },
            langkah: [
              'Total semua bagian (penyebut) = 8.',
              'Bagian yang dimakan (pembilang) = 3, sehingga pecahannya adalah <b>3/8</b>.',
            ],
          },
          {
            tanya: 'Bentuk pecahan biasa paling sederhana dari 0,75 adalah ....',
            opsi: ['1/4', '2/3', '3/4', '4/5'],
            kunci: '3/4',
            jebakan: {
              '1/4': 'Nilai 1/4 sama dengan 0,25.',
              '2/3': 'Nilai 2/3 mendekati 0,67.',
              '4/5': 'Nilai 4/5 sama dengan 0,80.',
            },
            langkah: [
              'Ubah 0,75 menjadi 75/100.',
              'Bagi pembilang dan penyebut dengan 25: 75 ÷ 25 = 3 dan 100 ÷ 25 = 4, hasilnya <b>3/4</b>.',
            ],
          },
          {
            tanya: 'Hasil penjumlahan 2/9 + 5/9 adalah ....',
            opsi: ['7/18', '7/9', '10/9', '10/18'],
            kunci: '7/9',
            jebakan: {
              '7/18': 'Penyebut yang sudah sama tidak perlu ikut dijumlahkan.',
              '10/9': 'Operasinya penjumlahan (2 + 5), bukan perkalian (2 × 5).',
              '10/18': 'Pembilang dikalikan dan penyebut dijumlahkan; keduanya kurang tepat.',
            },
            langkah: [
              'Penyebut sudah sama, yaitu 9.',
              'Jumlahkan pembilang: 2 + 5 = 7, sehingga hasilnya <b>7/9</b>.',
            ],
          },
          {
            tanya: 'Harga sebuah tas adalah Rp80.000 dan toko memberikan potongan 25%. Berapakah harga tas yang harus dibayar?',
            opsi: ['Rp20.000', 'Rp55.000', 'Rp60.000', 'Rp65.000'],
            kunci: 'Rp60.000',
            jebakan: {
              'Rp20.000': 'Rp20.000 adalah besar potongannya, bukan harga yang harus dibayar.',
              'Rp55.000': 'Potongan 25% berarti 1/4 dari Rp80.000, bukan Rp25.000.',
              'Rp65.000': 'Periksa kembali pengurangan Rp80.000 − Rp20.000.',
            },
            langkah: [
              'Hitung potongan: 25% = 1/4, sehingga 1/4 × Rp80.000 = Rp20.000.',
              'Harga bayar = Rp80.000 − Rp20.000 = <b>Rp60.000</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Operasi Hitung Bersusun & Porogapit',
        minKelas: 3,
        maxKelas: 5,
        ringkas: [
          'Penjumlahan dan pengurangan bersusun selalu dikerjakan mulai dari kolom satuan (kanan ke kiri).',
          'Jika angka atas lebih kecil pada pengurangan, tukar 1 puluhan menjadi 10 satuan.',
          'Pada pembagian porogapit, ulangi urutan: bagi, kali, kurang, lalu turunkan angka berikutnya.',
        ],
        tips: 'Pastikan sisa pembagian sementara selalu lebih kecil daripada bilangan pembaginya.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Berapakah hasil 63 − 28?',
            opsi: ['34', '35', '45', '91'],
            kunci: '35',
            jebakan: {
              34: 'Hitung ulang 13 − 8 = 5, bukan 4.',
              45: 'Tukar satu puluhan menjadi 10 satuan. Sekarang ada 13 satuan dan tersisa 5 puluhan.',
              91: 'Perhatikan tanda operasinya: minus berarti dikurangi, bukan ditambah.',
            },
            langkah: [
              'Tukar 1 puluhan: 6 menjadi 5 dan 3 menjadi 13.',
              'Hitung 13 − 8 = 5 dan 5 − 2 = 3, sehingga hasilnya <b>35</b>.',
            ],
          },
          {
            tanya: 'Berapakah hasil 156 ÷ 4?',
            opsi: ['29', '31', '38', '39'],
            kunci: '39',
            jebakan: {
              29: 'Pembagian 15 ÷ 4 menghasilkan 3 sisa 3; jika memilih 2, sisanya 7 (lebih besar dari 4).',
              31: 'Sisa 3 jangan dibuang; turunkan angka 6 menjadi 36.',
              38: 'Hasil 36 ÷ 4 adalah 9 tepat, bukan 8.',
            },
            langkah: [
              'Ambil 15 ÷ 4 = 3, sisa 3.',
              'Turunkan angka 6 menjadi 36, lalu 36 ÷ 4 = 9. Hasil akhirnya <b>39</b>.',
            ],
          },
          {
            tanya: 'Berapakah hasil 27 × 14?',
            opsi: ['358', '368', '378', '388'],
            kunci: '378',
            jebakan: {
              358: 'Periksa kembali penjumlahan simpanan pada kolom puluhan.',
              368: 'Hasil 108 + 270 adalah 378, bukan 368.',
              388: 'Ada kelebihan 1 puluhan saat menjumlahkan hasil parsial.',
            },
            langkah: [
              'Pecah 14 menjadi 10 + 4.',
              'Hitung (27 × 10) + (27 × 4) = 270 + 108 = <b>378</b>.',
            ],
          },
          {
            tanya: 'Sebanyak 48 siswa akan berangkat berkemah dengan mobil berkapasitas 7 siswa per mobil. Berapakah jumlah mobil paling sedikit yang harus disiapkan?',
            opsi: ['6 mobil', '7 mobil', '8 mobil', '9 mobil'],
            kunci: '7 mobil',
            jebakan: {
              '6 mobil': 'Enam mobil hanya memuat 42 siswa; masih ada 6 siswa yang belum mendapat tempat.',
              '8 mobil': 'Tujuh mobil sudah cukup untuk menampung hingga 49 siswa.',
              '9 mobil': 'Jumlah ini melebihi kebutuhan paling sedikit.',
            },
            langkah: [
              'Bagi 48 ÷ 7 = 6 sisa 6 siswa.',
              'Sisa 6 siswa tetap memerlukan 1 mobil lagi, jadi dibutuhkan 6 + 1 = <b>7 mobil</b>.',
            ],
          },
          {
            tanya: 'Di koperasi sekolah tersedia 125 buku tulis. Hari ini terjual 48 buku, lalu datang kiriman 60 buku baru. Berapakah banyak buku tulis sekarang?',
            opsi: ['113 buku', '127 buku', '137 buku', '147 buku'],
            kunci: '137 buku',
            jebakan: {
              '113 buku': 'Sisa setelah terjual adalah 77 buku; tambahkan 60 buku kiriman baru.',
              '127 buku': 'Periksa kembali penjumlahan puluhan: 77 + 60 = 137.',
              '147 buku': 'Periksa kembali pengurangan 125 − 48 = 77, bukan 87.',
            },
            langkah: [
              'Sisa buku setelah terjual: 125 − 48 = 77 buku.',
              'Tambah kiriman baru: 77 + 60 = <b>137 buku</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Rasio, Skala, Data & Peluang',
        minKelas: 5,
        maxKelas: 9,
        ringkas: [
          'Rasio membandingkan dua besaran dengan satuan yang sama.',
          'Rata-rata adalah jumlah seluruh nilai dibagi banyaknya data, sedangkan modus adalah nilai yang paling sering muncul.',
          'Pada perbandingan berbalik nilai, makin banyak pekerja berarti makin sedikit waktu yang diperlukan.',
        ],
        tips: 'Cermati lebih dahulu apakah hubungan dua besaran searah (senilai) atau berlawanan (berbalik nilai).',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Sebanyak 6 tukang menyelesaikan pagar dalam 12 hari. Jika pekerjaan yang sama dikerjakan 8 tukang dengan kecepatan sama, berapa hari pekerjaan itu selesai?',
            opsi: ['9 hari', '10 hari', '14 hari', '16 hari'],
            kunci: '9 hari',
            jebakan: {
              '10 hari': 'Waktu tidak sekadar berkurang 2 hari; hitung dahulu total kerja 6 × 12 = 72.',
              '14 hari': 'Pekerja bertambah sehingga waktu seharusnya berkurang, bukan bertambah.',
              '16 hari': 'Ini perbandingan berbalik nilai, bukan senilai.',
            },
            langkah: [
              'Total kerja = 6 × 12 = 72 hari-orang.',
              'Dibagi 8 tukang: 72 ÷ 8 = <b>9 hari</b>.',
            ],
          },
          {
            tanya: 'Perbandingan banyak kelereng biru dan merah milik Raka adalah 2 : 5. Jika jumlah kelereng biru ada 12 butir, berapakah banyak kelereng merah?',
            opsi: ['15 butir', '24 butir', '30 butir', '42 butir'],
            kunci: '30 butir',
            jebakan: {
              '15 butir': 'Satu bagian rasio bernilai 12 ÷ 2 = 6 butir, bukan 3 butir.',
              '24 butir': 'Angka 24 adalah 4 bagian, sedangkan kelereng merah memiliki 5 bagian.',
              '42 butir': 'Angka 42 adalah jumlah seluruh kelereng biru dan merah, bukan merah saja.',
            },
            langkah: [
              'Nilai 1 bagian = 12 ÷ 2 = 6 butir.',
              'Kelereng merah = 5 × 6 = <b>30 butir</b>.',
            ],
          },
          {
            tanya: 'Nilai ulangan IPA Rani adalah 7, 8, 9, 8, dan 8. Berapakah nilai rata-rata ulangan Rani?',
            opsi: ['7,5', '8', '8,2', '8,5'],
            kunci: '8',
            jebakan: {
              '7,5': 'Jumlah semua nilai adalah 40, lalu bagi dengan 5 ulangan.',
              '8,2': 'Periksa kembali penjumlahan 7 + 8 + 9 + 8 + 8 = 40.',
              '8,5': 'Jangan hanya merata-ratakan nilai tertinggi dan terendah.',
            },
            langkah: [
              'Jumlah nilai = 7 + 8 + 9 + 8 + 8 = 40.',
              'Rata-rata = 40 ÷ 5 = <b>8</b>.',
            ],
          },
          {
            tanya: 'Pada sebuah peta berskala 1 : 200.000, jarak Kota A ke Kota B adalah 4 cm. Berapakah jarak sebenarnya kedua kota tersebut?',
            opsi: ['0,8 km', '8 km', '80 km', '800 km'],
            kunci: '8 km',
            jebakan: {
              '0,8 km': 'Ingat bahwa 1 km = 100.000 cm, bukan 1.000.000 cm.',
              '80 km': 'Pembagian 800.000 cm dengan 100.000 menghasilkan 8 km, bukan 80 km.',
              '800 km': 'Satuan cm belum diubah menjadi kilometer.',
            },
            langkah: [
              'Jarak sebenarnya = 4 × 200.000 cm = 800.000 cm.',
              'Karena 1 km = 100.000 cm, maka 800.000 ÷ 100.000 = <b>8 km</b>.',
            ],
          },
          {
            tanya: 'Di dalam kantong terdapat 3 bola kuning, 4 bola hijau, dan 5 bola biru. Jika satu bola diambil secara acak, berapakah peluang terambilnya bola hijau?',
            opsi: ['1/4', '1/3', '5/12', '1/2'],
            kunci: '1/3',
            jebakan: {
              '1/4': 'Peluang 1/4 (3/12) adalah peluang bola kuning.',
              '5/12': 'Peluang 5/12 adalah peluang bola biru.',
              '1/2': 'Bola hijau berjumlah 4 dari total 12 bola, bukan setengahnya.',
            },
            langkah: [
              'Jumlah semua bola = 3 + 4 + 5 = 12 bola.',
              'Peluang bola hijau = 4/12 = <b>1/3</b>.',
            ],
          },
        ],
      },
      {
        judul: 'FPB, KPK & Pola Bilangan',
        minKelas: 4,
        maxKelas: 6,
        ringkas: [
          'KPK (Kelipatan Persekutuan Terkecil) dipakai untuk soal jadwal yang bertemu atau menyala bersamaan lagi.',
          'FPB (Faktor Persekutuan Terbesar) dipakai untuk membagi beberapa jenis barang ke dalam paket sama banyak.',
          'Pola bilangan dapat dikenali dengan mengamati selisih tetap atau hasil kali antar suku berurutan.',
        ],
        tips: 'Bertemu bersamaan lagi = cari KPK; membagi rata ke paket terbanyak = cari FPB.',
        soal: [
          {
            tanya: 'Kelipatan persekutuan terkecil (KPK) dari 6 dan 8 adalah ....',
            opsi: ['12', '16', '24', '48'],
            kunci: '24',
            jebakan: {
              12: 'Bilangan 12 habis dibagi 6, tetapi tidak habis dibagi 8.',
              16: 'Bilangan 16 habis dibagi 8, tetapi tidak habis dibagi 6.',
              48: 'Bilangan 48 memang kelipatan bersama, tetapi bukan yang terkecil.',
            },
            langkah: [
              'Kelipatan 6: 6, 12, 18, <b>24</b>, ....',
              'Kelipatan 8: 8, 16, <b>24</b>, 32, .... Jadi KPK-nya adalah <b>24</b>.',
            ],
          },
          {
            tanya: 'Faktor persekutuan terbesar (FPB) dari 18 dan 24 adalah ....',
            opsi: ['3', '6', '8', '12'],
            kunci: '6',
            jebakan: {
              3: 'Angka 3 adalah faktor bersama, tetapi masih ada yang lebih besar.',
              8: 'Angka 8 membagi 24, tetapi tidak membagi habis 18.',
              12: 'Angka 12 membagi 24, tetapi tidak membagi habis 18.',
            },
            langkah: [
              'Faktor 18: 1, 2, 3, <b>6</b>, 9, 18.',
              'Faktor 24: 1, 2, 3, 4, <b>6</b>, 8, 12, 24. Faktor bersama terbesarnya adalah <b>6</b>.',
            ],
          },
          {
            tanya: 'Lampu taman A menyala setiap 4 menit, sedangkan lampu taman B menyala setiap 6 menit. Jika pukul 18.00 keduanya menyala bersamaan, pada pukul berapakah keduanya menyala bersamaan lagi?',
            opsi: ['18.06', '18.10', '18.12', '18.24'],
            kunci: '18.12',
            jebakan: {
              '18.06': 'Enam menit habis dibagi 6, tetapi belum habis dibagi 4.',
              '18.10': 'Jangan menjumlahkan 4 + 6; gunakan KPK dari 4 dan 6.',
              '18.24': 'Dua puluh empat memang kelipatan bersama, tetapi yang pertama adalah 12 menit.',
            },
            langkah: [
              'Cari KPK dari 4 dan 6, yaitu 12 menit.',
              'Tambahkan ke pukul 18.00: 18.00 + 12 menit = <b>18.12</b>.',
            ],
          },
          {
            tanya: 'Ibu menyiapkan 24 jeruk dan 36 apel untuk dibagikan ke dalam beberapa parsel dengan isi sama banyak. Berapakah jumlah parsel terbanyak yang dapat dibuat?',
            opsi: ['6 parsel', '8 parsel', '12 parsel', '18 parsel'],
            kunci: '12 parsel',
            jebakan: {
              '6 parsel': 'Enam memang bisa membagi keduanya, tetapi masih ada pembagi bersama yang lebih besar.',
              '8 parsel': 'Jumlah 36 apel tidak habis dibagi 8.',
              '18 parsel': 'Jumlah 24 jeruk tidak habis dibagi 18.',
            },
            langkah: [
              'Cari FPB dari 24 dan 36.',
              'Faktor persekutuan terbesarnya adalah <b>12 parsel</b> (masing-masing 2 jeruk dan 3 apel).',
            ],
          },
          {
            tanya: 'Perhatikan pola bilangan berikut: 3, 7, 11, 15, .... Bilangan ketujuh pada pola tersebut adalah ....',
            opsi: ['19', '23', '27', '31'],
            kunci: '27',
            jebakan: {
              19: 'Bilangan 19 adalah suku kelima, bukan suku ketujuh.',
              23: 'Bilangan 23 adalah suku keenam.',
              31: 'Bilangan 31 adalah suku kedelapan.',
            },
            langkah: [
              'Selisih tiap langkah adalah +4.',
              'Lanjutkan: suku ke-5 = 19, suku ke-6 = 23, suku ke-7 = <b>27</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Pengukuran Waktu, Panjang, Berat & Kecepatan',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Satu jam = 60 menit; 1 meter = 100 sentimeter; 1 kilogram = 1.000 gram.',
          'Durasi kegiatan dihitung dengan mengurangi waktu selesai oleh waktu mulai.',
          'Kecepatan tetap dirumuskan sebagai jarak dibagi waktu tempuh.',
        ],
        tips: 'Samakan satuan panjang atau waktu terlebih dahulu sebelum menjumlahkan atau membagi.',
        lab: 'jam',
        soal: [
          {
            tanya: 'Pita milik Sari panjangnya 2 m lebih 35 cm. Berapakah panjang pita tersebut dalam sentimeter?',
            opsi: ['55 cm', '205 cm', '235 cm', '2.035 cm'],
            kunci: '235 cm',
            jebakan: {
              '55 cm': 'Ingat bahwa 1 m = 100 cm, bukan 10 cm.',
              '205 cm': 'Tambahkan 35 cm ke 200 cm, bukan 5 cm.',
              '2.035 cm': 'Angka 2 m sama dengan 200 cm, bukan 2.000 cm.',
            },
            langkah: [
              'Ubah 2 m menjadi 200 cm.',
              'Jumlahkan: 200 cm + 35 cm = <b>235 cm</b>.',
            ],
          },
          {
            tanya: 'Lomba menggambar dimulai pukul 08.15 dan selesai pukul 09.45. Berapa lama lomba tersebut berlangsung?',
            opsi: ['1 jam 15 menit', '1 jam 30 menit', '1 jam 45 menit', '2 jam 30 menit'],
            kunci: '1 jam 30 menit',
            jebakan: {
              '1 jam 15 menit': 'Selisih menit dari 15 ke 45 adalah 30 menit.',
              '1 jam 45 menit': 'Kurangkan 45 menit dengan 15 menit.',
              '2 jam 30 menit': 'Selisih jam dari 08 ke 09 adalah 1 jam.',
            },
            langkah: [
              'Dari 08.15 ke 09.15 adalah 1 jam.',
              'Dari 09.15 ke 09.45 adalah 30 menit, jadi totalnya <b>1 jam 30 menit</b>.',
            ],
          },
          {
            tanya: 'Ibu membeli 1,5 kg gula dan 500 g tepung. Berapakah berat seluruh belanjaan Ibu dalam gram?',
            opsi: ['650 g', '1.550 g', '2.000 g', '2.500 g'],
            kunci: '2.000 g',
            jebakan: {
              '650 g': 'Satuan kg harus dikali 1.000 untuk diubah menjadi gram.',
              '1.550 g': 'Tepung seberat 500 g, bukan 50 g.',
              '2.500 g': 'Periksa kembali 1.500 + 500 = 2.000.',
            },
            langkah: [
              'Ubah 1,5 kg = 1.500 g.',
              'Jumlahkan: 1.500 g + 500 g = <b>2.000 g</b>.',
            ],
          },
          {
            tanya: 'Sebuah bus melaju dengan kecepatan tetap 60 km/jam selama 2 jam 30 menit. Berapakah jarak yang ditempuh bus tersebut?',
            opsi: ['120 km', '138 km', '150 km', '180 km'],
            kunci: '150 km',
            jebakan: {
              '120 km': 'Jarak 120 km baru untuk 2 jam; tambahkan jarak selama 30 menit (setengah jam).',
              '138 km': 'Ingat 30 menit adalah 0,5 jam, bukan 0,3 jam.',
              '180 km': 'Jarak 180 km adalah untuk 3 jam penuh.',
            },
            langkah: [
              'Ubah 2 jam 30 menit = 2,5 jam.',
              'Jarak = 60 km/jam × 2,5 jam = <b>150 km</b>.',
            ],
          },
          {
            tanya: 'Dina bersepeda sejauh 12 km dalam waktu 40 menit. Jika kecepatannya tetap, berapa menit waktu yang diperlukan untuk menempuh 18 km?',
            opsi: ['48 menit', '50 menit', '60 menit', '72 menit'],
            kunci: '60 menit',
            jebakan: {
              '48 menit': 'Jarak bertambah 1,5 kali lipat (18 ÷ 12 = 1,5), bukan 1,2 kali.',
              '50 menit': 'Jangan sekadar menambah selisih jarak ke menit.',
              '72 menit': 'Hitung waktu per 6 km: 20 menit, lalu kalikan 3 untuk 18 km.',
            },
            langkah: [
              'Untuk 12 km perlu 40 menit, artinya setiap 6 km perlu 20 menit.',
              'Karena 18 km = 3 × 6 km, maka waktunya 3 × 20 = <b>60 menit</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bangun Datar, Sudut, Keliling & Luas',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Sudut siku-siku besarnya tepat 90°, sudut lancip kurang dari 90°, dan sudut tumpul antara 90° sampai 180°.',
          'Keliling adalah jumlah panjang seluruh sisi terluar, sedangkan luas adalah ukuran daerah di dalamnya.',
          'Luas segitiga = 1/2 × alas × tinggi.',
        ],
        tips: 'Jangan lupa membagi dua saat menghitung luas segitiga.',
        soal: [
          {
            tanya: 'Sudut yang besarnya 125° termasuk jenis sudut ....',
            opsi: ['lancip', 'siku-siku', 'tumpul', 'lurus'],
            kunci: 'tumpul',
            jebakan: {
              lancip: 'Sudut lancip besarnya kurang dari 90°.',
              'siku-siku': 'Sudut siku-siku besarnya tepat 90°.',
              lurus: 'Sudut lurus besarnya tepat 180°.',
            },
            langkah: [
              'Bandingkan 125° dengan 90° dan 180°.',
              'Karena 90° < 125° < 180°, sudut tersebut adalah sudut <b>tumpul</b>.',
            ],
          },
          {
            tanya: 'Sebuah segitiga memiliki alas 10 cm dan tinggi 6 cm. Berapakah luas segitiga tersebut?',
            opsi: ['16 cm²', '30 cm²', '32 cm²', '60 cm²'],
            kunci: '30 cm²',
            jebakan: {
              '16 cm²': 'Luas tidak dihitung dengan menjumlahkan alas dan tinggi.',
              '32 cm²': 'Gunakan rumus 1/2 × alas × tinggi.',
              '60 cm²': 'Angka 60 adalah alas × tinggi; jangan lupa dibagi 2.',
            },
            langkah: [
              'Gunakan rumus luas segitiga: 1/2 × alas × tinggi.',
              'Hitung 1/2 × 10 × 6 = <b>30 cm²</b>.',
            ],
          },
          {
            tanya: 'Taman berbentuk persegi panjang memiliki panjang 12 m dan lebar 8 m. Jika di sekeliling taman akan dipasang pagar, berapakah panjang pagar yang dibutuhkan?',
            opsi: ['20 m', '40 m', '48 m', '96 m'],
            kunci: '40 m',
            jebakan: {
              '20 m': 'Panjang 20 m baru dua sisi (1 panjang + 1 lebar), belum keempat sisinya.',
              '48 m': 'Periksa kembali 2 × (12 + 8).',
              '96 m': 'Angka 96 m² adalah luas taman, sedangkan pagar mengikuti keliling.',
            },
            langkah: [
              'Pagar dipasang mengelilingi tepi taman sehingga dicari kelilingnya.',
              'Keliling = 2 × (12 + 8) = 2 × 20 = <b>40 m</b>.',
            ],
          },
          {
            tanya: 'Banyak sumbu simetri lipat pada sebuah persegi adalah ....',
            opsi: ['1', '2', '4', '6'],
            kunci: '4',
            jebakan: {
              1: 'Persegi bisa dilipat simetris lebih dari satu arah.',
              2: 'Dua sumbu simetri dimiliki persegi panjang, sedangkan persegi memiliki tambahan 2 lipatan diagonal.',
              6: 'Persegi hanya memiliki 2 lipatan tengah dan 2 lipatan diagonal.',
            },
            langkah: [
              'Persegi dapat dilipat simetris secara tegak, mendatar, serta dua arah diagonal.',
              'Total sumbu simetri lipatnya ada <b>4</b>.',
            ],
          },
          {
            tanya: 'Lantai ruang kelas berukuran 6 m × 4 m akan dipasangi ubin persegi berukuran sisi 50 cm. Berapakah banyak ubin yang dibutuhkan?',
            opsi: ['48 ubin', '80 ubin', '96 ubin', '120 ubin'],
            kunci: '96 ubin',
            jebakan: {
              '48 ubin': 'Satu meter persegi (100 cm × 100 cm) memuat 4 ubin 50 cm × 50 cm, bukan 2 ubin.',
              '80 ubin': 'Hitung luas lantai 24 m² dikali 4 ubin per m².',
              '120 ubin': 'Periksa kembali hasil perkalian 24 × 4.',
            },
            langkah: [
              'Luas lantai = 600 cm × 400 cm = 240.000 cm².',
              'Luas 1 ubin = 50 × 50 = 2.500 cm², sehingga banyak ubin = 240.000 ÷ 2.500 = <b>96 ubin</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bangun Ruang & Volume',
        minKelas: 5,
        maxKelas: 9,
        ringkas: [
          'Kubus memiliki 6 sisi berbentuk persegi yang sama besar; volumenya s × s × s.',
          'Balok memiliki panjang (p), lebar (l), dan tinggi (t); volumenya p × l × t.',
          'Hubungan satuan isi yang penting: 1 liter = 1 dm³ = 1.000 cm³.',
        ],
        tips: 'Pastikan panjang, lebar, dan tinggi memakai satuan yang sama sebelum dikalikan.',
        soal: [
          {
            tanya: 'Banyak rusuk yang dimiliki sebuah kubus adalah ....',
            opsi: ['6', '8', '12', '16'],
            kunci: '12',
            jebakan: {
              6: 'Angka 6 adalah banyak sisi kubus, bukan rusuknya.',
              8: 'Angka 8 adalah banyak titik sudut kubus.',
              16: 'Kubus memiliki 4 rusuk alas, 4 rusuk atas, dan 4 rusuk tegak.',
            },
            langkah: [
              'Hitung 4 rusuk di bawah + 4 rusuk di atas + 4 rusuk tegak.',
              'Total rusuk kubus adalah <b>12</b>.',
            ],
          },
          {
            tanya: 'Sebuah kubus memiliki panjang rusuk 5 cm. Berapakah volume kubus tersebut?',
            opsi: ['25 cm³', '75 cm³', '125 cm³', '150 cm³'],
            kunci: '125 cm³',
            jebakan: {
              '25 cm³': 'Angka 25 adalah luas satu sisi persegi (5 × 5).',
              '75 cm³': 'Volume adalah 5 × 5 × 5, bukan 5 × 15.',
              '150 cm³': 'Angka 150 cm² adalah luas permukaan kubus (6 × 25), bukan volumenya.',
            },
            langkah: [
              'Gunakan rumus volume kubus: s × s × s.',
              'Hitung 5 × 5 × 5 = <b>125 cm³</b>.',
            ],
          },
          {
            tanya: 'Sebuah kotak balok berukuran panjang 10 cm, lebar 6 cm, dan tinggi 4 cm. Berapakah volumenya?',
            opsi: ['20 cm³', '60 cm³', '200 cm³', '240 cm³'],
            kunci: '240 cm³',
            jebakan: {
              '20 cm³': 'Volume diperoleh dengan perkalian, bukan penjumlahan 10 + 6 + 4.',
              '60 cm³': 'Angka 60 adalah luas alas balok (10 × 6), belum dikali tinggi.',
              '200 cm³': 'Periksa kembali 60 × 4 = 240.',
            },
            langkah: [
              'Volume balok = p × l × t.',
              'Hitung 10 × 6 × 4 = <b>240 cm³</b>.',
            ],
          },
          {
            tanya: 'Akuarium balok berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm diisi air penuh. Berapa liter air di dalam akuarium tersebut?',
            opsi: ['6 liter', '12 liter', '60 liter', '600 liter'],
            kunci: '60 liter',
            jebakan: {
              '6 liter': 'Volume 60.000 cm³ dibagi 1.000 menghasilkan 60 liter, bukan 6 liter.',
              '12 liter': 'Periksa kembali perkalian 50 × 30 × 40 = 60.000 cm³.',
              '600 liter': 'Ingat 1 liter = 1.000 cm³, bukan 100 cm³.',
            },
            langkah: [
              'Volume = 50 × 30 × 40 = 60.000 cm³.',
              'Karena 1 liter = 1.000 cm³, maka 60.000 ÷ 1.000 = <b>60 liter</b>.',
            ],
          },
          {
            tanya: 'Sebuah bak mandi balok berluas alas 2.000 cm² berisi 50 liter air. Berapakah ketinggian permukaan air di dalam bak tersebut?',
            opsi: ['15 cm', '20 cm', '25 cm', '40 cm'],
            kunci: '25 cm',
            jebakan: {
              '15 cm': 'Ubah 50 liter menjadi 50.000 cm³, lalu bagi dengan 2.000 cm².',
              '20 cm': 'Hasil 20 × 2.000 adalah 40.000 cm³ (40 liter).',
              '40 cm': 'Hasil 40 × 2.000 adalah 80.000 cm³ (80 liter).',
            },
            langkah: [
              'Ubah 50 liter = 50.000 cm³.',
              'Tinggi air = Volume ÷ Luas alas = 50.000 ÷ 2.000 = <b>25 cm</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bilangan Bulat & Operasi Aljabar',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Bilangan negatif semakin jauh di kiri nol, nilainya semakin kecil (misalnya −8 < −3).',
          'Mengurangi bilangan negatif sama dengan menjumlahkan lawannya: a − (−b) = a + b.',
          'Dalam aljabar, hanya suku sejenis (variabel dan pangkat sama) yang dapat dijumlahkan atau dikurangkan.',
        ],
        tips: 'Bayangkan garis bilangan atau termometer saat menghitung penjumlahan dan pengurangan bilangan negatif.',
        soal: [
          {
            tanya: 'Suhu ruang pendingin mula-mula −4°C. Setelah listrik padam, suhunya naik 9°C. Berapakah suhu ruang pendingin sekarang?',
            opsi: ['−13°C', '−5°C', '5°C', '13°C'],
            kunci: '5°C',
            jebakan: {
              '−13°C': 'Suhu naik berarti bergerak ke kanan pada garis bilangan (+9), bukan dikurangi.',
              '−5°C': 'Dari −4 naik 4 sudah mencapai 0°C, lalu naik 5 lagi menjadi +5°C.',
              '13°C': 'Tanda negatif pada −4 tidak boleh diabaikan.',
            },
            langkah: [
              'Hitung −4 + 9.',
              'Hasilnya adalah <b>5°C</b>.',
            ],
          },
          {
            tanya: 'Hasil dari 12 − (−7) + (−5) adalah ....',
            opsi: ['0', '10', '14', '24'],
            kunci: '14',
            jebakan: {
              0: 'Ingat bahwa 12 − (−7) = 12 + 7 = 19, bukan 12 − 7.',
              10: 'Periksa kembali 19 − 5 = 14.',
              24: 'Bagian + (−5) berarti dikurangi 5, bukan ditambah 5.',
            },
            langkah: [
              'Ubah tanda: 12 + 7 − 5.',
              'Hitung berurutan: 19 − 5 = <b>14</b>.',
            ],
          },
          {
            tanya: 'Bentuk paling sederhana dari 4x + 3y − 2x + 5y adalah ....',
            opsi: ['2x + 8y', '2x − 2y', '6x + 8y', '10xy'],
            kunci: '2x + 8y',
            jebakan: {
              '2x − 2y': 'Tanda di depan 5y adalah positif, sehingga 3y + 5y = 8y.',
              '6x + 8y': 'Perhatikan tanda minus di depan 2x: 4x − 2x = 2x.',
              '10xy': 'Suku bervariabel x dan y tidak sejenis sehingga tidak dapat digabung.',
            },
            langkah: [
              'Kelompokkan suku sejenis: (4x − 2x) + (3y + 5y).',
              'Hasil penyederhanaannya adalah <b>2x + 8y</b>.',
            ],
          },
          {
            tanya: 'Jika nilai a = −3 dan b = 4, berapakah nilai dari 2a + 3b?',
            opsi: ['−18', '−6', '6', '18'],
            kunci: '6',
            jebakan: {
              '−18': 'Nilai 3b adalah positif 12, bukan negatif.',
              '−6': 'Hitung −6 + 12 = +6, bukan −6.',
              18: 'Nilai 2a = 2 × (−3) = −6, bukan +6.',
            },
            langkah: [
              'Substitusi nilai: 2(−3) + 3(4) = −6 + 12.',
              'Hasilnya adalah <b>6</b>.',
            ],
          },
          {
            tanya: 'Keliling sebuah persegi panjang adalah 38 cm. Jika panjangnya (x + 5) cm dan lebarnya x cm, berapakah nilai x?',
            opsi: ['5', '7', '12', '14'],
            kunci: '7',
            jebakan: {
              5: 'Jika x = 5, kelilingnya 2(10 + 5) = 30 cm.',
              12: 'Jika x = 12, kelilingnya 2(17 + 12) = 58 cm.',
              14: 'Ingat bahwa 2x + 5 = 19, sehingga 2x = 14 dan x = 7.',
            },
            langkah: [
              'Keliling = 2(p + l) → 2(x + 5 + x) = 38 → 2x + 5 = 19.',
              'Kurangi 5 di kedua ruas: 2x = 14, jadi x = <b>7</b>.',
            ],
          },
        ],
      },
      {
        judul: 'SPLDV, Fungsi Linear & Pythagoras',
        minKelas: 8,
        maxKelas: 9,
        ringkas: [
          'Pada fungsi linear f(x) = mx + c, nilai m adalah gradien (kemiringan garis) dan c adalah titik potong sumbu-y.',
          'Sistem persamaan linear dua variabel (SPLDV) dapat diselesaikan dengan eliminasi atau substitusi.',
          'Pada segitiga siku-siku berlaku a² + b² = c² dengan c sebagai sisi miring terpanjang.',
        ],
        tips: 'Pada soal cerita SPLDV, tuliskan terlebih dahulu pemisalan variabel x dan y secara jelas.',
        soal: [
          {
            tanya: 'Diketahui fungsi f(x) = 3x − 4. Berapakah nilai f(5)?',
            opsi: ['7', '11', '15', '19'],
            kunci: '11',
            jebakan: {
              7: 'Kalikan 3 × 5 = 15 terlebih dahulu sebelum dikurangi 4.',
              15: 'Jangan lupa mengurangkan dengan 4.',
              19: 'Operasinya dikurangi 4, bukan ditambah 4.',
            },
            langkah: [
              'Ganti x dengan 5: f(5) = 3(5) − 4.',
              'Hitung 15 − 4 = <b>11</b>.',
            ],
          },
          {
            tanya: 'Gradien garis yang melalui titik A(1, 2) dan B(4, 11) adalah ....',
            opsi: ['2', '3', '4', '9'],
            kunci: '3',
            jebakan: {
              2: 'Hitung (11 − 2) ÷ (4 − 1) = 9 ÷ 3.',
              4: 'Selisih x adalah 4 − 1 = 3.',
              9: 'Angka 9 adalah selisih y saja, belum dibagi selisih x.',
            },
            langkah: [
              'Gunakan rumus gradien m = (y₂ − y₁) / (x₂ − x₁).',
              'Hitung m = (11 − 2) / (4 − 1) = 9 / 3 = <b>3</b>.',
            ],
          },
          {
            tanya: 'Harga 2 buku dan 1 pena adalah Rp11.000, sedangkan harga 1 buku dan 1 pena adalah Rp7.000. Berapakah harga 1 buku?',
            opsi: ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp6.000'],
            kunci: 'Rp4.000',
            jebakan: {
              'Rp3.000': 'Rp3.000 adalah harga 1 pena, bukan 1 buku.',
              'Rp5.000': 'Kurangkan kedua persamaan: (2b + p) − (b + p) = 11.000 − 7.000.',
              'Rp6.000': 'Jika buku Rp6.000, maka pena Rp1.000 dan 2 buku + 1 pena menjadi Rp13.000.',
            },
            langkah: [
              'Kurangkan persamaan pertama dengan kedua: (2b + p) − (b + p) = 11.000 − 7.000.',
              'Diperoleh b = <b>Rp4.000</b>.',
            ],
          },
          {
            tanya: 'Sebuah tangga sepanjang 5 m disandarkan pada dinding tegak. Jika kaki tangga berjarak 3 m dari dinding, berapa meter tinggi ujung atas tangga dari tanah?',
            opsi: ['2 m', '4 m', '6 m', '8 m'],
            kunci: '4 m',
            jebakan: {
              '2 m': 'Gunakan kuadrat sisi pada Teorema Pythagoras, bukan langsung mengurangkan 5 − 3.',
              '6 m': 'Tinggi sisi siku-siku tidak mungkin melebihi panjang tangga (sisi miring).',
              '8 m': 'Tangga adalah sisi miring terpanjang (5 m).',
            },
            langkah: [
              'Hitung t² = 5² − 3² = 25 − 9 = 16.',
              'Akar kuadrat dari 16 adalah <b>4 m</b>.',
            ],
          },
          {
            tanya: 'Tarif ojek daring adalah biaya awal Rp5.000 ditambah Rp2.000 per kilometer. Jika total ongkos perjalanan Bima adalah Rp19.000, berapakah jarak yang ditempuhnya?',
            opsi: ['5 km', '6 km', '7 km', '9 km'],
            kunci: '7 km',
            jebakan: {
              '5 km': 'Untuk 5 km, ongkosnya 5.000 + 10.000 = Rp15.000.',
              '6 km': 'Untuk 6 km, ongkosnya 5.000 + 12.000 = Rp17.000.',
              '9 km': 'Kurangi dulu total ongkos dengan biaya awal Rp5.000 sebelum dibagi Rp2.000.',
            },
            langkah: [
              'Model fungsi: 5.000 + 2.000x = 19.000.',
              'Kurangi 5.000: 2.000x = 14.000, sehingga x = <b>7 km</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Persamaan Kuadrat, Kesebangunan & Statistika TKA',
        minKelas: 9,
        maxKelas: 9,
        ringkas: [
          'Persamaan kuadrat ax² + bx + c = 0 dapat diselesaikan dengan pemfaktoran atau rumus kuadrat.',
          'Dua bangun sebangun memiliki sudut bersesuaian sama besar dan perbandingan sisi bersesuaian senilai.',
          'Median membagi data terurut tepat di tengah; perubahan satu nilai ekstrem lebih kuat memengaruhi rata-rata daripada median.',
        ],
        tips: 'Pada soal kesebangunan bayangan, pastikan perbandingan tinggi dan panjang bayangan ditulis sejajar.',
        soal: [
          {
            tanya: 'Salah satu akar persamaan kuadrat x² − 7x + 12 = 0 adalah ....',
            opsi: ['−4', '−3', '2', '3'],
            kunci: '3',
            jebakan: {
              '−4': 'Substitusi −4 menghasilkan 16 + 28 + 12 = 56 ≠ 0.',
              '−3': 'Cari dua bilangan yang jumlahnya −7 dan hasil kalinya +12, yaitu −3 dan −4 sehingga faktornya (x − 3)(x − 4).',
              2: 'Substitusi 2 menghasilkan 4 − 14 + 12 = 2 ≠ 0.',
            },
            langkah: [
              'Faktorkan: (x − 3)(x − 4) = 0.',
              'Akar-akarnya adalah x = <b>3</b> atau x = 4.',
            ],
          },
          {
            tanya: 'Pada saat yang sama, tongkat setinggi 1,5 m menghasilkan bayangan sepanjang 2 m, sedangkan sebuah tiang bendera menghasilkan bayangan 8 m. Berapakah tinggi tiang bendera tersebut?',
            opsi: ['4 m', '5 m', '6 m', '10,5 m'],
            kunci: '6 m',
            jebakan: {
              '4 m': 'Bayangan tiang 4 kali lipat bayangan tongkat (8 ÷ 2 = 4), kalikan 1,5 × 4.',
              '5 m': 'Periksa kembali perkalian 1,5 × 4.',
              '10,5 m': 'Gunakan perbandingan senilai, bukan penjumlahan selisih bayangan.',
            },
            langkah: [
              'Perbandingan senilai: tinggi / 8 = 1,5 / 2.',
              'Tinggi tiang = 1,5 × (8 ÷ 2) = 1,5 × 4 = <b>6 m</b>.',
            ],
          },
          {
            tanya: 'Nilai rata-rata ulangan 5 siswa adalah 80. Ketika nilai seorang siswa baru digabungkan, rata-ratanya menjadi 82. Berapakah nilai siswa baru tersebut?',
            opsi: ['84', '88', '90', '92'],
            kunci: '92',
            jebakan: {
              84: 'Rata-rata naik 2 poin untuk keenam siswa, jadi siswa baru harus membawa tambahan 6 × 2 = 12 poin di atas 80.',
              88: 'Hitung jumlah baru 6 × 82 = 492 dikurangi jumlah lama 5 × 80 = 400.',
              90: 'Periksa kembali 492 − 400 = 92.',
            },
            langkah: [
              'Jumlah nilai 5 siswa = 5 × 80 = 400; jumlah nilai 6 siswa = 6 × 82 = 492.',
              'Nilai siswa baru = 492 − 400 = <b>92</b>.',
            ],
          },
          {
            tanya: 'Sebuah foto berukuran 20 cm × 30 cm diperbesar sebangun sehingga lebarnya menjadi 30 cm. Berapakah panjang foto setelah diperbesar?',
            opsi: ['40 cm', '42 cm', '45 cm', '50 cm'],
            kunci: '45 cm',
            jebakan: {
              '40 cm': 'Foto tidak sekadar ditambah 10 cm pada kedua sisi; skalanya 30 ÷ 20 = 1,5 kali.',
              '42 cm': 'Kalikan 30 cm dengan faktor skala 1,5.',
              '50 cm': 'Hasil 30 × 1,5 adalah 45 cm.',
            },
            langkah: [
              'Faktor perbesaran = 30 ÷ 20 = 1,5.',
              'Panjang baru = 30 × 1,5 = <b>45 cm</b>.',
            ],
          },
          {
            tanya: 'Data skor 7 peserta lomba adalah 60, 65, 70, 72, 75, 78, dan 98. Ukuran pemusatan manakah yang paling tahan terhadap satu skor 98 yang jauh lebih tinggi?',
            opsi: ['Jangkauan', 'Median', 'Modus', 'Rata-rata'],
            kunci: 'Median',
            jebakan: {
              Jangkauan: 'Jangkauan langsung membesar drastis karena menghitung nilai maksimum dikurangi minimum.',
              Modus: 'Data tersebut tidak memiliki nilai yang berulang sehingga tidak bermodus.',
              'Rata-rata': 'Rata-rata ikut tertarik naik ketika ada satu nilai ekstrem sangat tinggi.',
            },
            langkah: [
              'Median hanya bergantung pada urutan nilai tengah (72), bukan besar nilai ekstrem di ujung.',
              'Jadi ukuran yang paling tahan terhadap nilai ekstrem adalah <b>Median</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bangun Datar, Pola & Waktu Dasar',
        minKelas: 1,
        maxKelas: 2,
        ringkas: [
          'Lingkaran memiliki satu sisi lengkung tanpa sudut, segitiga memiliki 3 sisi, dan segiempat memiliki 4 sisi.',
          'Pola berulang seperti merah–kuning–merah–kuning mudah ditebak dengan melihat urutan sebelumnya.',
          'Jarum pendek jam menunjukkan angka jam, sedangkan jarum panjang di angka 12 menandakan waktu tepat.',
        ],
        tips: 'Hitung sisi bangun satu per satu dengan jarimu agar tidak salah membedakan segitiga dan segiempat.',
        lab: 'jam',
        soal: [
          {
            tanya: 'Roda sepeda memiliki bentuk bangun datar yang tidak memiliki titik sudut, yaitu ....',
            opsi: ['Lingkaran', 'Segitiga', 'Persegi', 'Persegi panjang'],
            kunci: 'Lingkaran',
            jebakan: {
              Segitiga: 'Segitiga memiliki 3 sudut runcing, tidak bulat seperti roda.',
              Persegi: 'Persegi memiliki 4 sudut siku-siku.',
              'Persegi panjang': 'Persegi panjang juga memiliki 4 sisi lurus dan 4 sudut.',
            },
            langkah: [
              'Roda berbentuk bulat penuh dan sisi luarnya melengkung mulus.',
              'Bangun datar tanpa sudut tersebut adalah <b>Lingkaran</b>.',
            ],
          },
          {
            tanya: 'Lanjutan pola bilangan loncat dua berikut: 2, 4, 6, 8, .... adalah ....',
            opsi: ['9', '10', '11', '12'],
            kunci: '10',
            jebakan: {
              '9': 'Dari 8 ke 9 hanya bertambah 1, bukan loncat 2.',
              '11': 'Dari 8 ke 11 bertambah 3.',
              '12': 'Bilangan 12 muncul setelah 10.',
            },
            langkah: [
              'Setiap langkah bertambah 2: 2 + 2 = 4, 4 + 2 = 6, 6 + 2 = 8.',
              'Maka 8 + 2 = <b>10</b>.',
            ],
          },
          {
            tanya: 'Jarum pendek jam menunjuk angka 7 dan jarum panjang tepat di angka 12. Jam menunjukkan pukul ....',
            opsi: ['05.00', '06.00', '07.00', '12.00'],
            kunci: '07.00',
            jebakan: {
              '05.00': 'Jarum pendek tidak menunjuk angka 5.',
              '06.00': 'Pukul 06.00 berarti jarum pendek di angka 6.',
              '12.00': 'Angka 12 ditunjuk jarum panjang yang menandakan menit 00.',
            },
            langkah: [
              'Jarum pendek di angka 7 dan jarum panjang di 12 menandakan waktu tepat.',
              'Jam tersebut menunjukkan pukul <b>07.00</b>.',
            ],
          },
          {
            tanya: 'Sebuah buku tulis memiliki 4 sisi lurus dengan dua pasang sisi berhadapan sama panjang. Bentuk permukaannya adalah ....',
            opsi: ['Segitiga', 'Lingkaran', 'Trapesium', 'Persegi panjang'],
            kunci: 'Persegi panjang',
            jebakan: {
              Segitiga: 'Segitiga hanya memiliki 3 sisi.',
              Lingkaran: 'Lingkaran tidak memiliki sisi lurus.',
              Trapesium: 'Trapesium hanya punya sepasang sisi sejajar.',
            },
            langkah: [
              'Buku tulis punya 4 sudut siku-siku serta sisi panjang dan sisi lebar berbeda.',
              'Bentuk tersebut adalah <b>Persegi panjang</b>.',
            ],
          },
          {
            tanya: 'Pita merah panjangnya 14 jengkal dan pita biru 9 jengkal. Selisih panjang kedua pita adalah ....',
            opsi: ['4 jengkal', '5 jengkal', '6 jengkal', '23 jengkal'],
            kunci: '5 jengkal',
            jebakan: {
              '4 jengkal': 'Hitung ulang pengurangan 14 − 9.',
              '6 jengkal': '9 + 6 menghasilkan 15, bukan 14.',
              '23 jengkal': 'Itu hasil penjumlahan, padahal yang ditanyakan selisih.',
            },
            langkah: [
              'Selisih dicari dengan mengurangi ukuran yang lebih panjang dengan yang lebih pendek.',
              '14 − 9 = <b>5 jengkal</b>.',
            ],
          },
        ],
      },
    ],
  },
  ipas: {
    nama: 'IPAS',
    lab: 'gerhana',
    bab: [
      {
        judul: 'Bumi, Bulan, Tata Surya & Gerhana',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Rotasi Bumi pada porosnya menyebabkan pergantian siang dan malam serta gerak semu harian Matahari.',
          'Gerhana Matahari terjadi ketika Bulan berada tepat di antara Matahari dan Bumi.',
          'Daerah bayangan inti yang sangat gelap disebut umbra (gerhana total), sedangkan bayangan kabur disebut penumbra (gerhana sebagian).',
        ],
        tips: 'Ingat urutan Matahari–Bulan–Bumi (M-B-B) untuk Gerhana Matahari dan M-B-Bl untuk Gerhana Bulan.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Saat terjadi Gerhana Matahari, benda langit yang berada tepat di tengah adalah ....',
            opsi: ['Bulan', 'Bumi', 'Mars', 'Matahari'],
            kunci: 'Bulan',
            jebakan: {
              Bumi: 'Bumi berada di tengah ketika terjadi Gerhana Bulan, bukan Gerhana Matahari.',
              Mars: 'Mars berada di luar orbit Bumi sehingga tidak dapat menghalangi cahaya Matahari ke Bumi.',
              Matahari: 'Matahari selalu menjadi sumber cahaya di salah satu ujung.',
            },
            langkah: [
              'Gerhana Matahari terjadi karena cahaya Matahari menuju Bumi tertutup oleh Bulan.',
              'Jadi benda langit di tengah adalah <b>Bulan</b>.',
            ],
          },
          {
            tanya: 'Peristiwa pergantian siang dan malam di permukaan Bumi disebabkan oleh ....',
            opsi: [
              'revolusi Bulan mengelilingi Bumi',
              'revolusi Bumi mengelilingi Matahari',
              'rotasi Bulan pada porosnya',
              'rotasi Bumi pada porosnya',
            ],
            kunci: 'rotasi Bumi pada porosnya',
            jebakan: {
              'revolusi Bulan mengelilingi Bumi': 'Revolusi Bulan menyebabkan perubahan fase Bulan (sabit, purnama).',
              'revolusi Bumi mengelilingi Matahari': 'Revolusi Bumi menyebabkan pergantian musim dan perbedaan lama siang–malam.',
              'rotasi Bulan pada porosnya': 'Rotasi Bulan tidak mengatur siang dan malam di Bumi.',
            },
            langkah: [
              'Bumi berputar pada porosnya sekali setiap ±24 jam.',
              'Bagian yang menghadap Matahari mengalami siang, jadi penyebabnya adalah <b>rotasi Bumi pada porosnya</b>.',
            ],
          },
          {
            tanya: 'Pengamat di Bumi yang tepat berada di dalam daerah bayangan umbra Bulan akan menyaksikan ....',
            opsi: [
              'Gerhana Bulan Sebagian',
              'Gerhana Bulan Total',
              'Gerhana Matahari Sebagian',
              'Gerhana Matahari Total',
            ],
            kunci: 'Gerhana Matahari Total',
            jebakan: {
              'Gerhana Bulan Sebagian': 'Gerhana Bulan terjadi ketika Bulan masuk bayangan Bumi.',
              'Gerhana Bulan Total': 'Gerhana Bulan terjadi saat Bulan berada di bayangan inti Bumi.',
              'Gerhana Matahari Sebagian': 'Gerhana Matahari Sebagian diamati dari daerah penumbra.',
            },
            langkah: [
              'Umbra adalah bayangan inti yang menutup cahaya Matahari sepenuhnya.',
              'Pengamat di daerah umbra Bulan menyaksikan <b>Gerhana Matahari Total</b>.',
            ],
          },
          {
            tanya: 'Planet terbesar di Tata Surya yang tersusun atas gas dan memiliki Bintik Merah Besar adalah ....',
            opsi: ['Jupiter', 'Mars', 'Saturnus', 'Venus'],
            kunci: 'Jupiter',
            jebakan: {
              Mars: 'Mars adalah planet berbatu yang lebih kecil daripada Bumi.',
              Saturnus: 'Saturnus adalah planet terbesar kedua yang terkenal dengan cincin esnya.',
              Venus: 'Venus adalah planet terpanas yang ukurannya hampir sama dengan Bumi.',
            },
            langkah: [
              'Planet terbesar di Tata Surya adalah <b>Jupiter</b>.',
            ],
          },
          {
            tanya: 'Pada malam hari, Bulan tampak bercahaya terang di langit meskipun bukan bintang. Mengapa hal tersebut terjadi?',
            opsi: [
              'Bulan menghasilkan panas sendiri di intinya',
              'Bulan memantulkan cahaya Matahari ke Bumi',
              'Atmosfer Bulan membakar gas di sekitarnya',
              'Cahaya lampu dari Bumi menyinari Bulan',
            ],
            kunci: 'Bulan memantulkan cahaya Matahari ke Bumi',
            jebakan: {
              'Bulan menghasilkan panas sendiri di intinya': 'Bulan tidak memancarkan cahaya sendiri seperti bintang.',
              'Atmosfer Bulan membakar gas di sekitarnya': 'Bulan hampir tidak memiliki atmosfer.',
              'Cahaya lampu dari Bumi menyinari Bulan': 'Cahaya lampu kota terlalu redup untuk menerangi Bulan.',
            },
            langkah: [
              'Bulan merupakan satelit alami yang tidak memiliki sumber cahaya sendiri.',
              'Permukaannya tampak terang karena <b>memantulkan cahaya Matahari ke Bumi</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Makanan Bergizi, Pencernaan & Pernapasan',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Urutan saluran pencernaan manusia: mulut → kerongkongan → lambung → usus halus → usus besar → anus.',
          'Pencernaan mekanis dilakukan gigi dan otot lambung, sedangkan sari makanan diserap terutama di usus halus.',
          'Saat bernapas, oksigen masuk melalui hidung, tenggorokan, trakea, bronkus, hingga alveolus di paru-paru.',
        ],
        tips: 'Bedakan kerongkongan (jalur makanan ke lambung) dengan tenggorokan/trakea (jalur udara ke paru-paru).',
        soal: [
          {
            tanya: 'Penyerapan sari-sari makanan ke dalam aliran darah paling utama terjadi di ....',
            opsi: ['kerongkongan', 'lambung', 'mulut', 'usus halus'],
            kunci: 'usus halus',
            jebakan: {
              kerongkongan: 'Kerongkongan hanya menyalurkan makanan dari mulut menuju lambung.',
              lambung: 'Lambung melumatkan makanan dengan asam lambung dan enzim, belum menyerap sari makanan utama.',
              mulut: 'Mulut mengunyah dan memulai pemecahan karbohidrat dengan air liur.',
            },
            langkah: [
              'Setelah dicerna halus di lambung, bubur makanan masuk ke usus halus.',
              'Dinding berjonjot pada <b>usus halus</b> menyerap sari makanan ke dalam darah.',
            ],
          },
          {
            tanya: 'Pertukaran gas oksigen dan karbon dioksida di dalam paru-paru berlangsung pada bagian ....',
            opsi: ['alveolus', 'bronkus', 'rongga hidung', 'trakea'],
            kunci: 'alveolus',
            jebakan: {
              bronkus: 'Bronkus adalah cabang saluran udara menuju paru-paru kiri dan kanan.',
              'rongga hidung': 'Rongga hidung menyaring debu dan menghangatkan udara masuk.',
              trakea: 'Trakea adalah batang tenggorokan penyalur udara.',
            },
            langkah: [
              'Alveolus berbentuk kantong udara tipis yang dikelilingi pembuluh darah kapiler.',
              'Pertukaran oksigen dan karbon dioksida berlangsung di <b>alveolus</b>.',
            ],
          },
          {
            tanya: 'Zat gizi utama yang berperan membangun dan memperbaiki sel tubuh yang rusak adalah ....',
            opsi: ['air', 'karbohidrat', 'protein', 'vitamin'],
            kunci: 'protein',
            jebakan: {
              air: 'Air membantu pelarutan dan pengaturan suhu tubuh.',
              karbohidrat: 'Karbohidrat berperan sebagai sumber tenaga utama.',
              vitamin: 'Vitamin membantu menjaga daya tahan tubuh dan kelancaran metabolisme.',
            },
            langkah: [
              'Protein (seperti pada telur, ikan, tempe, dan tahu) berfungsi sebagai zat pembangun.',
              'Jadi jawabannya adalah <b>protein</b>.',
            ],
          },
          {
            tanya: 'Budi sering makan mi instan tanpa sayur dan jarang minum air putih sehingga ia mengalami sembelit. Saran perubahan pola makan yang paling tepat untuk Budi adalah ....',
            opsi: [
              'menambah porsi makanan berserat dan air putih',
              'mengganti air putih dengan minuman bersoda',
              'mengurangi waktu tidur setiap malam',
              'menghindari seluruh buah dan sayuran',
            ],
            kunci: 'menambah porsi makanan berserat dan air putih',
            jebakan: {
              'mengganti air putih dengan minuman bersoda': 'Minuman bersoda tinggi gula tidak membantu melancarkan buang air besar.',
              'mengurangi waktu tidur setiap malam': 'Kurang tidur justru menurunkan kebugaran tubuh.',
              'menghindari seluruh buah dan sayuran': 'Buah dan sayur justru kaya serat yang dibutuhkan usus besar.',
            },
            langkah: [
              'Sembelit terjadi karena feses keras dan kurang gerak di usus besar.',
              'Serat dari sayur/buah dan cukup air putih melunakkan feses, sehingga perlu <b>menambah porsi makanan berserat dan air putih</b>.',
            ],
          },
          {
            tanya: 'Mengapa rongga hidung memiliki rambut halus dan selaput lendir?',
            opsi: [
              'Mempercepat denyut jantung saat berlari',
              'Menghasilkan oksigen baru dari dalam tubuh',
              'Menyaring debu dan melembapkan udara yang masuk',
              'Menyerap sari makanan sebelum masuk kerongkongan',
            ],
            kunci: 'Menyaring debu dan melembapkan udara yang masuk',
            jebakan: {
              'Mempercepat denyut jantung saat berlari': 'Denyut jantung diatur oleh sistem peredaran darah dan saraf.',
              'Menghasilkan oksigen baru dari dalam tubuh': 'Oksigen berasal dari udara luar, bukan diproduksi hidung.',
              'Menyerap sari makanan sebelum masuk kerongkongan': 'Hidung adalah organ pernapasan, bukan pencernaan.',
            },
            langkah: [
              'Rambut hidung menyaring partikel debu, sedangkan selaput lendir melembapkan dan menghangatkan udara.',
              'Fungsinya adalah <b>menyaring debu dan melembapkan udara yang masuk</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Gaya, Gerak, Energi & Magnet',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Gaya adalah tarikan atau dorongan yang dapat mengubah kecepatan, arah gerak, dan bentuk benda.',
          'Gaya gesek menahan gerak benda; permukaan kasar memperbesar gesekan, permukaan licin memperkecil gesekan.',
          'Kutub magnet senama tolak-menolak, sedangkan kutub berbeda jenis tarik-menarik.',
        ],
        tips: 'Uji langsung pasangan kutub U–S dan benda magnetis di tab Coba lab.',
        lab: 'magnet',
        soal: [
          {
            tanya: 'Apa yang terjadi jika kutub Utara magnet didekatkan ke kutub Utara magnet lain?',
            opsi: ['Berputar cepat', 'Tarik-menarik', 'Tidak bereaksi', 'Tolak-menolak'],
            kunci: 'Tolak-menolak',
            jebakan: {
              'Berputar cepat': 'Kedua kutub yang sama langsung saling menjauh, bukan berputar cepat.',
              'Tarik-menarik': 'Kutub yang saling menarik adalah kutub berbeda jenis (Utara dan Selatan).',
              'Tidak bereaksi': 'Kedua magnet memiliki medan magnet sehingga pasti saling memengaruhi.',
            },
            langkah: [
              'Utara dan Utara adalah dua kutub senama.',
              'Kutub magnet senama saling <b>tolak-menolak</b>.',
            ],
          },
          {
            tanya: 'Di antara kelompok benda berikut, manakah yang seluruhnya dapat ditarik kuat oleh magnet?',
            opsi: [
              'Karet penghapus dan penggaris plastik',
              'Kertas karton dan rautan kayu',
              'Paku besi dan klip kertas baja',
              'Sendok kayu dan botol kaca',
            ],
            kunci: 'Paku besi dan klip kertas baja',
            jebakan: {
              'Karet penghapus dan penggaris plastik': 'Karet dan plastik adalah bahan nonmagnetis.',
              'Kertas karton dan rautan kayu': 'Kertas dan kayu tidak ditarik magnet.',
              'Sendok kayu dan botol kaca': 'Kayu dan kaca termasuk bahan nonmagnetis.',
            },
            langkah: [
              'Benda feromagnetis tersusun dari besi, baja, nikel, atau kobalt.',
              'Jadi kelompok yang tepat adalah <b>paku besi dan klip kertas baja</b>.',
            ],
          },
          {
            tanya: 'Perubahan bentuk energi yang terjadi saat setrika listrik digunakan adalah ....',
            opsi: [
              'energi gerak menjadi energi listrik',
              'energi kimia menjadi energi cahaya',
              'energi listrik menjadi energi bunyi',
              'energi listrik menjadi energi panas',
            ],
            kunci: 'energi listrik menjadi energi panas',
            jebakan: {
              'energi gerak menjadi energi listrik': 'Itu adalah prinsip kerja generator atau dinamo.',
              'energi kimia menjadi energi cahaya': 'Contohnya adalah senter baterai atau lilin menyala.',
              'energi listrik menjadi energi bunyi': 'Contohnya adalah bel listrik atau pengeras suara.',
            },
            langkah: [
              'Setrika mendapat aliran listrik untuk memanaskan pelat logamnya.',
              'Perubahannya adalah <b>energi listrik menjadi energi panas</b>.',
            ],
          },
          {
            tanya: 'Ban sepeda yang sudah halus sangat berbahaya saat hujan karena mudah tergelincir. Alur kasar pada ban sepeda baru dibuat bertujuan untuk ....',
            opsi: [
              'memperbesar gaya gesek dengan permukaan jalan',
              'memperkecil gaya gravitasi di jalan basah',
              'mengurangi berat sepeda saat dikayuh',
              'menghilangkan seluruh gaya dorong pedal',
            ],
            kunci: 'memperbesar gaya gesek dengan permukaan jalan',
            jebakan: {
              'memperkecil gaya gravitasi di jalan basah': 'Alur ban tidak mengubah gaya gravitasi Bumi.',
              'mengurangi berat sepeda saat dikayuh': 'Fungsi utama alur ban bukan mengurangi massa.',
              'menghilangkan seluruh gaya dorong pedal': 'Sepeda tetap memerlukan dorongan kayuhan untuk maju.',
            },
            langkah: [
              'Jalan basah bersifat licin (gesekan kecil).',
              'Alur kasar pada ban berfungsi <b>memperbesar gaya gesek dengan permukaan jalan</b>.',
            ],
          },
          {
            tanya: 'Rantai sepeda yang berkarat terasa berat dikayuh, lalu kembali ringan setelah diberi oli pelumas. Prinsip gaya yang diterapkan adalah ....',
            opsi: [
              'memperbesar gaya gravitasi pada roda',
              'memperkecil gaya gesek antarlogam',
              'menambah gaya magnet pada rantai',
              'mengubah gaya otot menjadi gaya pegas',
            ],
            kunci: 'memperkecil gaya gesek antarlogam',
            jebakan: {
              'memperbesar gaya gravitasi pada roda': 'Pelumas tidak memengaruhi gravitasi.',
              'menambah gaya magnet pada rantai': 'Oli tidak membuat logam menjadi magnet.',
              'mengubah gaya otot menjadi gaya pegas': 'Tidak ada pegas yang digerakkan oleh oli.',
            },
            langkah: [
              'Oli pelumas melapisi permukaan logam sehingga gesekan berkurang.',
              'Prinsipnya adalah <b>memperkecil gaya gesek antarlogam</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bagian Tumbuhan, Fotosintesis & Perkembangbiakan',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Akar menyerap air dan mineral, batang menyalurkannya, dan daun memasak makanan melalui fotosintesis.',
          'Fotosintesis memerlukan cahaya matahari, air, karbon dioksida, serta klorofil, lalu menghasilkan glukosa dan oksigen.',
          'Penyerbukan adalah jatuhnya serbuk sari ke kepala putik sebagai awal perkembangbiakan generatif.',
        ],
        tips: 'Ingat bahan masuk fotosintesis (air + CO₂ + cahaya) dan hasilnya (makanan + oksigen).',
        soal: [
          {
            tanya: 'Bagian tumbuhan yang berfungsi utama menyerap air dan mineral dari dalam tanah adalah ....',
            opsi: ['akar', 'bunga', 'daun', 'kelopak'],
            kunci: 'akar',
            jebakan: {
              bunga: 'Bunga berperan sebagai alat perkembangbiakan generatif.',
              daun: 'Daun berperan utama dalam fotosintesis dan penguapan.',
              kelopak: 'Kelopak melindungi bunga saat masih kuncup.',
            },
            langkah: [
              'Rambut-rambut <b>akar</b> menembus tanah untuk menyerap air dan unsur hara.',
            ],
          },
          {
            tanya: 'Gas yang dilepaskan tumbuhan hijau ke udara sebagai hasil fotosintesis adalah ....',
            opsi: ['karbon dioksida', 'metana', 'nitrogen', 'oksigen'],
            kunci: 'oksigen',
            jebakan: {
              'karbon dioksida': 'Karbon dioksida justru gas yang diserap daun untuk fotosintesis.',
              metana: 'Metana bukan hasil proses fotosintesis.',
              nitrogen: 'Nitrogen tidak diproduksi melalui fotosintesis.',
            },
            langkah: [
              'Fotosintesis mengubah air dan karbon dioksida menjadi glukosa serta gas <b>oksigen</b>.',
            ],
          },
          {
            tanya: 'Peristiwa jatuhnya serbuk sari ke kepala putik pada bunga disebut ....',
            opsi: ['fotosintesis', 'metamorfosis', 'penguapan', 'penyerbukan'],
            kunci: 'penyerbukan',
            jebakan: {
              fotosintesis: 'Fotosintesis adalah proses pembuatan makanan di daun.',
              metamorfosis: 'Metamorfosis adalah perubahan bentuk tubuh pada hewan tertentu.',
              penguapan: 'Penguapan adalah keluarnya uap air dari permukaan daun.',
            },
            langkah: [
              'Serbuk sari dari benang sari berpindah ke kepala putik melalui proses <b>penyerbukan</b>.',
            ],
          },
          {
            tanya: 'Dua pot tanaman sejenis disiram sama banyak. Pot A diletakkan di halaman terang, sedangkan Pot B ditutup kotak kardus gelap selama seminggu. Kondisi yang paling mungkin terjadi pada Pot B adalah ....',
            opsi: [
              'daunnya menguning dan pertumbuhannya melemah',
              'daunnya bertambah hijau pekat dan rimbun',
              'bunganya mekar dua kali lebih cepat',
              'akarnya berubah menjadi batang berkayu',
            ],
            kunci: 'daunnya menguning dan pertumbuhannya melemah',
            jebakan: {
              'daunnya bertambah hijau pekat dan rimbun': 'Tanpa cahaya matahari, tumbuhan tidak dapat berfotosintesis dan membentuk klorofil secara optimal.',
              'bunganya mekar dua kali lebih cepat': 'Kekurangan energi cahaya justru menghambat pertumbuhan.',
              'akarnya berubah menjadi batang berkayu': 'Ketiadaan cahaya tidak mengubah akar menjadi batang.',
            },
            langkah: [
              'Tanaman membutuhkan cahaya matahari untuk fotosintesis dan menjaga zat hijau daun.',
              'Di tempat gelap, <b>daunnya menguning dan pertumbuhannya melemah</b>.',
            ],
          },
          {
            tanya: 'Contoh tumbuhan yang berkembang biak secara vegetatif alami menggunakan tunas adalah ....',
            opsi: ['jagung dan padi', 'kacang tanah dan kedelai', 'mangga dan rambutan', 'pisang dan bambu'],
            kunci: 'pisang dan bambu',
            jebakan: {
              'jagung dan padi': 'Jagung dan padi berkembang biak secara generatif dengan biji.',
              'kacang tanah dan kedelai': 'Keduanya berkembang biak dengan biji.',
              'mangga dan rambutan': 'Keduanya secara alami berkembang biak dengan biji.',
            },
            langkah: [
              'Tunas baru tumbuh langsung di dekat induk pada tanaman <b>pisang dan bambu</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Wujud Zat & Perubahannya',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Zat padat memiliki bentuk dan volume tetap; zat cair mengikuti wadah; gas mengisi seluruh ruang.',
          'Menerima panas menyebabkan mencair (padat→cair), menguap (cair→gas), dan menyublim (padat→gas).',
          'Melepaskan panas menyebabkan membeku (cair→padat), mengembun (gas→cair), dan mengkristal (gas→padat).',
        ],
        tips: 'Perhatikan arah panasnya: jika makin panas biasanya mencair atau menguap; jika makin dingin biasanya membeku atau mengembun.',
        soal: [
          {
            tanya: 'Benda yang volumenya tetap, tetapi bentuknya selalu mengikuti bentuk wadahnya adalah zat ....',
            opsi: ['cair', 'gas', 'padat', 'plasma'],
            kunci: 'cair',
            jebakan: {
              gas: 'Gas memiliki bentuk dan volume yang berubah mengikuti seluruh ruang wadah.',
              padat: 'Zat padat mempertahankan bentuk dan volumenya sendiri.',
              plasma: 'Bukan merupakan wujud zat cair di dalam wadah sehari-hari.',
            },
            langkah: [
              'Air yang dituang dari botol ke gelas berubah bentuk mengikuti gelas, tetapi volumenya tetap.',
              'Sifat tersebut dimiliki zat <b>cair</b>.',
            ],
          },
          {
            tanya: 'Pada pagi hari sering tampak titik-titik air di permukaan daun meskipun malam sebelumnya tidak hujan. Peristiwa perubahan wujud yang terjadi adalah ....',
            opsi: ['membeku', 'mencair', 'mengembun', 'menguap'],
            kunci: 'mengembun',
            jebakan: {
              membeku: 'Membeku mengubah cair menjadi padat (es).',
              mencair: 'Mencair mengubah padat menjadi cair.',
              menguap: 'Menguap mengubah air menjadi gas/uap.',
            },
            langkah: [
              'Uap air di udara mendingin pada malam hari lalu berubah menjadi titik-titik air.',
              'Perubahan gas menjadi cair disebut <b>mengembun</b>.',
            ],
          },
          {
            tanya: 'Kapur barus yang diletakkan di lemari pakaian lama-kelamaan mengecil dan habis tanpa menjadi cairan. Perubahan wujud tersebut disebut ....',
            opsi: ['membeku', 'mengembun', 'menguap', 'menyublim'],
            kunci: 'menyublim',
            jebakan: {
              membeku: 'Membeku adalah perubahan dari cair ke padat.',
              mengembun: 'Mengembun adalah perubahan dari gas ke cair.',
              menguap: 'Menguap adalah perubahan dari cair ke gas.',
            },
            langkah: [
              'Kapur barus berubah langsung dari zat padat menjadi gas beraroma.',
              'Proses padat ke gas disebut <b>menyublim</b>.',
            ],
          },
          {
            tanya: 'Bagian luar gelas berisi es batu menjadi basah oleh butiran air. Penjelasan ilmiah yang paling tepat untuk kejadian tersebut adalah ....',
            opsi: [
              'air es merembes menembus dinding kaca gelas',
              'es batu menyublim melalui lubang kecil kaca',
              'uap air di udara sekitar gelas mendingin lalu mengembun',
              'kaca gelas mencair sedikit karena suhu dingin',
            ],
            kunci: 'uap air di udara sekitar gelas mendingin lalu mengembun',
            jebakan: {
              'air es merembes menembus dinding kaca gelas': 'Kaca bersifat kedap air sehingga air tidak menembusnya.',
              'es batu menyublim melalui lubang kecil kaca': 'Tidak ada lubang yang ditembus uap es.',
              'kaca gelas mencair sedikit karena suhu dingin': 'Kaca hanya meleleh pada suhu sangat tinggi.',
            },
            langkah: [
              'Dinding gelas yang dingin menurunkan suhu uap air di udara luar.',
              'Akibatnya <b>uap air di udara sekitar gelas mendingin lalu mengembun</b>.',
            ],
          },
          {
            tanya: 'Agar pakaian basah lebih cepat kering tanpa mesin pengering, tindakan yang paling efektif adalah ....',
            opsi: [
              'melipat pakaian rapat lalu meletakkannya di tempat teduh',
              'membentangkan pakaian di tempat terbuka yang hangat dan berangin',
              'menutup pakaian dengan plastik rapat di dalam ruangan',
              'menumpuk beberapa pakaian basah pada satu gantungan',
            ],
            kunci: 'membentangkan pakaian di tempat terbuka yang hangat dan berangin',
            jebakan: {
              'melipat pakaian rapat lalu meletakkannya di tempat teduh': 'Permukaan yang tertutup memperlambat penguapan.',
              'menutup pakaian dengan plastik rapat di dalam ruangan': 'Uap air terperangkap sehingga penguapan terhambat.',
              'menumpuk beberapa pakaian basah pada satu gantungan': 'Luas permukaan penguapan menjadi sempit.',
            },
            langkah: [
              'Penguapan makin cepat jika permukaan diperluas, suhu hangat, dan ada aliran angin.',
              'Cara terbaik adalah <b>membentangkan pakaian di tempat terbuka yang hangat dan berangin</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Ekosistem, Rantai Makanan & Pelestarian Alam',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Rantai makanan menunjukkan aliran energi dari produsen (tumbuhan) ke konsumen tingkat I, II, III, lalu pengurai.',
          'Hubungan saling menguntungkan disebut simbiosis mutualisme (misalnya lebah dan bunga).',
          'Hilangnya satu makhluk hidup dalam rantai makanan dapat mengganggu keseimbangan ekosistem.',
        ],
        tips: 'Tanyakan: siapa pemangsanya dan siapa mangsanya saat menganalisis dampak perubahan populasi.',
        soal: [
          {
            tanya: 'Pada rantai makanan rumput → belalang → katak → ular, makhluk hidup yang berperan sebagai produsen adalah ....',
            opsi: ['belalang', 'katak', 'rumput', 'ular'],
            kunci: 'rumput',
            jebakan: {
              belalang: 'Belalang adalah konsumen tingkat I (pemakan tumbuhan).',
              katak: 'Katak adalah konsumen tingkat II.',
              ular: 'Ular adalah konsumen tingkat III.',
            },
            langkah: [
              'Produsen adalah makhluk hidup yang membuat makanannya sendiri melalui fotosintesis.',
              'Jadi produsennya adalah <b>rumput</b>.',
            ],
          },
          {
            tanya: 'Jamur dan bakteri yang menguraikan sisa daun serta bangkai menjadi zat hara tanah berperan sebagai ....',
            opsi: ['konsumen tingkat I', 'konsumen tingkat II', 'pengurai', 'produsen'],
            kunci: 'pengurai',
            jebakan: {
              'konsumen tingkat I': 'Konsumen tingkat I adalah herbivora pemakan tumbuhan.',
              'konsumen tingkat II': 'Konsumen tingkat II memakan konsumen tingkat I.',
              produsen: 'Produsen adalah tumbuhan hijau.',
            },
            langkah: [
              'Organisme pemecah sisa makhluk hidup menjadi unsur hara disebut <b>pengurai</b> (dekomposer).',
            ],
          },
          {
            tanya: 'Hubungan antara lebah yang mendapat nektar dan bunga yang terbantu proses penyerbukannya disebut simbiosis ....',
            opsi: ['komensalisme', 'kompetisi', 'mutualisme', 'parasitisme'],
            kunci: 'mutualisme',
            jebakan: {
              komensalisme: 'Komensalisme menguntungkan satu pihak, sedangkan pihak lain tidak untung dan tidak rugi.',
              kompetisi: 'Kompetisi adalah persaingan memperebutkan sumber daya yang sama.',
              parasitisme: 'Parasitisme merugikan salah satu pihak.',
            },
            langkah: [
              'Kedua makhluk hidup sama-sama memperoleh manfaat.',
              'Hubungan saling menguntungkan disebut simbiosis <b>mutualisme</b>.',
            ],
          },
          {
            tanya: 'Di sawah terdapat rantai makanan: padi → tikus → ular → elang. Apabila populasi ular menurun drastis akibat perburuan liar, dampak yang paling mungkin terjadi dalam waktu dekat adalah ....',
            opsi: [
              'populasi elang bertambah pesat',
              'populasi padi meningkat tajam',
              'populasi tikus meningkat tajam',
              'seluruh padi berubah menjadi pengurai',
            ],
            kunci: 'populasi tikus meningkat tajam',
            jebakan: {
              'populasi elang bertambah pesat': 'Elang kehilangan sumber makanannya sehingga jumlahnya cenderung turun.',
              'populasi padi meningkat tajam': 'Tikus bertambah banyak sehingga tanaman padi justru lebih banyak dimakan.',
              'seluruh padi berubah menjadi pengurai': 'Padi tetap produsen, bukan pengurai.',
            },
            langkah: [
              'Ular adalah pemangsa tikus.',
              'Jika ular berkurang drastis, pemangsa tikus sedikit sehingga <b>populasi tikus meningkat tajam</b>.',
            ],
          },
          {
            tanya: 'Hutan bakau (mangrove) di tepi pantai sangat penting dilestarikan karena berfungsi untuk ....',
            opsi: [
              'menahan abrasi ombak dan menjadi tempat hidup biota laut',
              'mengubah air laut menjadi air tawar secara langsung',
              'menghentikan seluruh angin laut sepanjang tahun',
              'menghasilkan bahan bakar minyak bagi kapal nelayan',
            ],
            kunci: 'menahan abrasi ombak dan menjadi tempat hidup biota laut',
            jebakan: {
              'mengubah air laut menjadi air tawar secara langsung': 'Akar bakau menyaring garam bagi dirinya, bukan mengubah seluruh laut jadi tawar.',
              'menghentikan seluruh angin laut sepanjang tahun': 'Bakau meredam angin kencang, bukan menghentikan semua angin.',
              'menghasilkan bahan bakar minyak bagi kapal nelayan': 'Hutan bakau bukan penghasil bahan bakar minyak.',
            },
            langkah: [
              'Akar bakau yang kuat menahan kikisan ombak (abrasi) sekaligus menjadi tempat berlindung ikan dan kepiting.',
              'Fungsinya adalah <b>menahan abrasi ombak dan menjadi tempat hidup biota laut</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Cahaya, Bunyi & Listrik Sederhana',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Cahaya merambat lurus, menembus benda bening, dapat dipantulkan, dan dibiaskan.',
          'Bunyi dihasilkan benda bergetar dan membutuhkan medium (padat, cair, atau gas) untuk merambat.',
          'Pada rangkaian seri, jika satu lampu padam semua lampu padam; pada rangkaian paralel, lampu lain tetap menyala.',
        ],
        tips: 'Bandingkan langsung rangkaian seri dan paralel pada tab Coba lab.',
        lab: 'listrik',
        soal: [
          {
            tanya: 'Pensil yang dimasukkan sebagian ke dalam gelas berisi air jernih tampak seperti patah. Peristiwa ini membuktikan bahwa cahaya dapat ....',
            opsi: ['dibiaskan', 'dipadatkan', 'diserap total', 'merambat melingkar'],
            kunci: 'dibiaskan',
            jebakan: {
              dipadatkan: 'Cahaya bukan zat yang dapat dipadatkan.',
              'diserap total': 'Jika diserap total, pensil tidak akan terlihat.',
              'merambat melingkar': 'Cahaya merambat lurus dalam satu medium yang sama.',
            },
            langkah: [
              'Cahaya berpindah antara dua medium berbeda kerapatan (udara dan air) sehingga arah rambatnya berbelok.',
              'Peristiwa pembelokan cahaya ini disebut <b>dibiaskan</b>.',
            ],
          },
          {
            tanya: 'Mengapa para astronot di ruang angkasa hampa udara berkomunikasi menggunakan radio, bukan berbicara langsung?',
            opsi: [
              'Bunyi memerlukan medium untuk merambat',
              'Cahaya Matahari menghapus suara manusia',
              'Gravitasi membuat pita suara berhenti bergetar',
              'Suhu dingin mengubah suara menjadi cahaya',
            ],
            kunci: 'Bunyi memerlukan medium untuk merambat',
            jebakan: {
              'Cahaya Matahari menghapus suara manusia': 'Cahaya tidak menghapus gelombang bunyi.',
              'Gravitasi membuat pita suara berhenti bergetar': 'Pita suara tetap dapat bergetar di dalam helm berudara.',
              'Suhu dingin mengubah suara menjadi cahaya': 'Gelombang bunyi tidak berubah menjadi cahaya karena suhu.',
            },
            langkah: [
              'Ruang angkasa hampa udara sehingga tidak ada partikel perantara getaran.',
              'Karena <b>bunyi memerlukan medium untuk merambat</b>, dipakai gelombang radio.',
            ],
          },
          {
            tanya: 'Dua lampu dipasang dalam rangkaian paralel ke sebuah baterai. Jika salah satu lampu dilepas dari dudukannya, keadaan lampu yang satunya adalah ....',
            opsi: [
              'langsung padam seketika',
              'menyala redup lalu padam',
              'tetap menyala karena punya jalur arus sendiri',
              'berkedip bergantian tanpa baterai',
            ],
            kunci: 'tetap menyala karena punya jalur arus sendiri',
            jebakan: {
              'langsung padam seketika': 'Semua lampu ikut padam adalah ciri rangkaian seri, bukan paralel.',
              'menyala redup lalu padam': 'Jalur cabang paralel yang lain tetap tertutup sehingga arus mengalir penuh.',
              'berkedip bergantian tanpa baterai': 'Lampu tetap membutuhkan sumber energi baterai.',
            },
            langkah: [
              'Rangkaian paralel memiliki cabang jalur arus terpisah bagi setiap lampu.',
              'Jadi lampu lainnya <b>tetap menyala karena punya jalur arus sendiri</b>.',
            ],
          },
          {
            tanya: 'Kabel listrik di rumah dilapisi bahan plastik atau karet pada bagian luarnya dengan tujuan ....',
            opsi: [
              'menambah besar arus listrik di dalam tembaga',
              'menghemat panjang kabel yang dipasang',
              'melindungi pengguna dari sengatan listrik sebagai isolator',
              'mengubah arus listrik menjadi panas lebih cepat',
            ],
            kunci: 'melindungi pengguna dari sengatan listrik sebagai isolator',
            jebakan: {
              'menambah besar arus listrik di dalam tembaga': 'Plastik dan karet tidak menghantarkan listrik.',
              'menghemat panjang kabel yang dipasang': 'Pelapis tidak mengurangi panjang kabel.',
              'mengubah arus listrik menjadi panas lebih cepat': 'Kabel justru harus aman dan tidak panas berlebih.',
            },
            langkah: [
              'Plastik dan karet adalah isolator (penghambat arus listrik).',
              'Tujuannya adalah <b>melindungi pengguna dari sengatan listrik sebagai isolator</b>.',
            ],
          },
          {
            tanya: 'Lampu-lampu di setiap ruangan rumah dipasang secara paralel, bukan seri. Alasan paling tepat dari pilihan instalasi tersebut adalah ....',
            opsi: [
              'setiap ruangan dapat dinyalakan atau dimatikan secara terpisah',
              'semua ruangan selalu menyala bersama sepanjang hari',
              'jumlah kabel yang dipakai jauh lebih sedikit',
              'baterai tidak diperlukan lagi untuk lampu senter',
            ],
            kunci: 'setiap ruangan dapat dinyalakan atau dimatikan secara terpisah',
            jebakan: {
              'semua ruangan selalu menyala bersama sepanjang hari': 'Justru rangkaian seri yang memaksa semua lampu menyala atau mati bersamaan.',
              'jumlah kabel yang dipakai jauh lebih sedikit': 'Rangkaian paralel umumnya memakai kabel lebih banyak daripada seri.',
              'baterai tidak diperlukan lagi untuk lampu senter': 'Tidak berhubungan dengan instalasi listrik rumah.',
            },
            langkah: [
              'Dengan rangkaian paralel dan sakelar tiap cabang, lampu kamar bisa dimatikan tanpa memadamkan lampu ruang tamu.',
              'Jadi alasannya adalah <b>setiap ruangan dapat dinyalakan atau dimatikan secara terpisah</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Siklus Air, Cuaca & Keragaman Geografis Indonesia',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Siklus air meliputi penguapan (evaporasi), pembentukan awan (kondensasi), hujan (presipitasi), dan penyerapan ke tanah (infiltrasi).',
          'Indonesia terletak di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik).',
          'Wilayah Indonesia bercorak maritim dan agraris sehingga kaya hasil laut sekaligus pertanian.',
        ],
        tips: 'Ingat urutan siklus air: naik jadi uap → berkumpul jadi awan → turun jadi hujan → meresap ke tanah.',
        soal: [
          {
            tanya: 'Tahap perubahan uap air di atmosfer yang mendingin dan berkumpul membentuk awan pada siklus air disebut ....',
            opsi: ['evaporasi', 'infiltrasi', 'kondensasi', 'presipitasi'],
            kunci: 'kondensasi',
            jebakan: {
              evaporasi: 'Evaporasi adalah penguapan air dari laut, sungai, atau danau.',
              infiltrasi: 'Infiltrasi adalah meresapnya air hujan ke dalam pori-pori tanah.',
              presipitasi: 'Presipitasi adalah turunnya titik air hujan ke permukaan Bumi.',
            },
            langkah: [
              'Uap air mendingin menjadi butiran air kecil penyusun awan.',
              'Tahap pengembunan membentuk awan ini disebut <b>kondensasi</b>.',
            ],
          },
          {
            tanya: 'Hampir seluruh halaman permukiman kota ditutup beton tanpa ruang tanah terbuka. Dampak yang paling mungkin terjadi saat hujan deras adalah ....',
            opsi: [
              'cadangan air tanah meningkat drastis',
              'infiltrasi terhambat sehingga mudah terjadi genangan banjir',
              'penguapan air laut langsung berhenti',
              'awan hujan tidak dapat terbentuk lagi',
            ],
            kunci: 'infiltrasi terhambat sehingga mudah terjadi genangan banjir',
            jebakan: {
              'cadangan air tanah meningkat drastis': 'Beton menutup pori tanah sehingga air sulit meresap ke dalam tanah.',
              'penguapan air laut langsung berhenti': 'Beton di kota tidak menghentikan penguapan di laut.',
              'awan hujan tidak dapat terbentuk lagi': 'Pembentukan awan tetap berlangsung di atmosfer.',
            },
            langkah: [
              'Permukaan kedap air menghalangi proses infiltrasi (resapan).',
              'Air mengalir di permukaan sehingga <b>infiltrasi terhambat dan mudah terjadi genangan banjir</b>.',
            ],
          },
          {
            tanya: 'Indonesia disebut negara maritim karena ....',
            opsi: [
              'seluruh wilayahnya berupa padang pasir luas',
              'wilayah perairan lautnya sangat luas dengan ribuan pulau',
              'tidak memiliki pegunungan atau dataran tinggi',
              'hanya memiliki satu musim dingin sepanjang tahun',
            ],
            kunci: 'wilayah perairan lautnya sangat luas dengan ribuan pulau',
            jebakan: {
              'seluruh wilayahnya berupa padang pasir luas': 'Indonesia beriklim tropis dengan hutan dan laut luas.',
              'tidak memiliki pegunungan atau dataran tinggi': 'Indonesia memiliki banyak gunung dan dataran tinggi.',
              'hanya memiliki satu musim dingin sepanjang tahun': 'Indonesia memiliki dua musim, yaitu hujan dan kemarau.',
            },
            langkah: [
              'Sebagian besar wilayah Indonesia adalah laut yang menghubungkan ribuan pulau.',
              'Oleh karena itu, Indonesia disebut negara maritim karena <b>wilayah perairan lautnya sangat luas dengan ribuan pulau</b>.',
            ],
          },
          {
            tanya: 'Contoh sumber daya alam yang dapat diperbarui secara alami adalah ....',
            opsi: [
              'air, cahaya matahari, dan hutan',
              'batu bara, minyak bumi, dan gas alam',
              'emas, timah, dan nikel',
              'minyak bumi, bauksit, dan besi',
            ],
            kunci: 'air, cahaya matahari, dan hutan',
            jebakan: {
              'batu bara, minyak bumi, dan gas alam': 'Bahan bakar fosil memerlukan jutaan tahun untuk terbentuk sehingga tidak dapat diperbarui.',
              'emas, timah, dan nikel': 'Barang tambang logam jumlahnya terbatas dan tidak dapat diperbarui.',
              'minyak bumi, bauksit, dan besi': 'Ketiganya termasuk sumber daya tambang tak terbarukan.',
            },
            langkah: [
              'Air mengalami siklus, cahaya matahari terus tersedia, dan hutan dapat ditanam kembali.',
              'Kelompok yang dapat diperbarui adalah <b>air, cahaya matahari, dan hutan</b>.',
            ],
          },
          {
            tanya: 'Secara geografis, wilayah Indonesia berada di antara dua samudra, yaitu ....',
            opsi: [
              'Samudra Arktik dan Samudra Atlantik',
              'Samudra Atlantik dan Samudra Hindia',
              'Samudra Hindia dan Samudra Pasifik',
              'Samudra Pasifik dan Samudra Arktik',
            ],
            kunci: 'Samudra Hindia dan Samudra Pasifik',
            jebakan: {
              'Samudra Arktik dan Samudra Atlantik': 'Kedua samudra tersebut tidak mengapit Indonesia.',
              'Samudra Atlantik dan Samudra Hindia': 'Samudra Atlantik berada di antara Amerika dan Eropa–Afrika.',
              'Samudra Pasifik dan Samudra Arktik': 'Samudra Arktik terletak di sekitar Kutub Utara.',
            },
            langkah: [
              'Indonesia diapit Benua Asia–Australia serta <b>Samudra Hindia dan Samudra Pasifik</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Zat, Asam-Basa, Massa Jenis & Suhu Kalor',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Massa jenis benda dihitung dari perbandingan massa terhadap volume: ρ = m / V.',
          'Larutan asam memiliki pH kurang dari 7 dan memerahkan lakmus biru; larutan basa memiliki pH lebih dari 7 dan membirukan lakmus merah.',
          'Kalor berpindah melalui konduksi pada zat padat, konveksi pada fluida, dan radiasi tanpa medium perantara.',
        ],
        tips: 'Pastikan satuan massa dan volume seragam (gram dengan cm³, atau kg dengan m³) sebelum membagi.',
        soal: [
          {
            tanya: 'Sebuah kubus logam bermassa 135 gram dan bervolume 50 cm³. Berapakah massa jenis logam tersebut?',
            opsi: ['2,7 g/cm³', '1,8 g/cm³', '3,5 g/cm³', '6,75 g/cm³'],
            kunci: '2,7 g/cm³',
            jebakan: {
              '1,8 g/cm³': 'Periksa kembali pembagian 135 dibagi 50.',
              '3,5 g/cm³': '50 × 3,5 = 175 gram, terlalu besar.',
              '6,75 g/cm³': 'Jangan mengalikan 135 dengan 0,05 tanpa membagi 2.',
            },
            langkah: [
              'Gunakan rumus massa jenis ρ = m / V.',
              'ρ = 135 g ÷ 50 cm³ = <b>2,7 g/cm³</b> (karakteristik aluminium).',
            ],
          },
          {
            tanya: 'Sebuah larutan mengubah kertas lakmus merah menjadi biru dan memiliki nilai pH 10. Sifat larutan tersebut adalah ....',
            opsi: ['Asam kuat', 'Basa', 'Netral', 'Asam lemah'],
            kunci: 'Basa',
            jebakan: {
              'Asam kuat': 'Larutan asam justru memerahkan lakmus biru dan punya pH di bawah 7.',
              Netral: 'Larutan netral bernilai pH 7 dan tidak mengubah warna kedua lakmus.',
              'Asam lemah': 'Asam lemah tetap memiliki pH kurang dari 7.',
            },
            langkah: [
              'Skala pH lebih dari 7 serta perubahan lakmus merah menjadi biru menandakan larutan bersifat <b>Basa</b>.',
            ],
          },
          {
            tanya: 'Peristiwa panci aluminium menjadi panas sampai ke gagang logamnya saat diletakkan di atas kompor merupakan contoh perpindahan kalor secara ....',
            opsi: ['Radiasi', 'Konveksi', 'Konduksi', 'Sublimasi'],
            kunci: 'Konduksi',
            jebakan: {
              Radiasi: 'Radiasi adalah pancaran panas tanpa zat perantara.',
              Konveksi: 'Konveksi terjadi melalui aliran partikel zat cair atau gas.',
              Sublimasi: 'Sublimasi adalah perubahan wujud padat langsung menjadi gas.',
            },
            langkah: [
              'Panas merambat melalui partikel logam padat tanpa partikelnya ikut berpindah tempat.',
              'Mekanisme ini disebut <b>Konduksi</b>.',
            ],
          },
          {
            tanya: 'Perubahan berikut yang tergolong perubahan kimia karena menghasilkan zat baru adalah ....',
            opsi: ['Es batu mencair di gelas', 'Kertas dipotong menjadi dua', 'Garam dilarutkan dalam air', 'Besi pagar berkarat terkena hujan'],
            kunci: 'Besi pagar berkarat terkena hujan',
            jebakan: {
              'Es batu mencair di gelas': 'Mencair hanya perubahan wujud (fisika), zatnya tetap air.',
              'Kertas dipotong menjadi dua': 'Memotong hanya mengubah ukuran (fisika).',
              'Garam dilarutkan dalam air': 'Garam masih bisa diperoleh kembali lewat penguapan (fisika).',
            },
            langkah: [
              'Perkaratan besi membentuk senyawa baru oksida besi yang tidak bisa balik seperti semula.',
              'Jadi contoh perubahan kimia adalah <b>Besi pagar berkarat terkena hujan</b>.',
            ],
          },
          {
            tanya: 'Air bermassa 2 kg dipanaskan sehingga suhunya naik 10 °C. Jika kalor jenis air 4.200 J/(kg·°C), kalor yang diserap adalah ....',
            opsi: ['8.400 J', '42.000 J', '84.000 J', '420.000 J'],
            kunci: '84.000 J',
            jebakan: {
              '8.400 J': 'Belum dikalikan kenaikan suhu 10 °C.',
              '42.000 J': 'Massa 2 kg belum ikut dikalikan.',
              '420.000 J': 'Kelebihan faktor kali 5.',
            },
            langkah: [
              'Gunakan persamaan kalor Q = m × c × ΔT.',
              'Q = 2 × 4.200 × 10 = <b>84.000 J</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Gaya, Usaha, Pesawat Sederhana & Hukum Ohm',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Usaha mekanik dirumuskan W = F × s dengan F adalah gaya searah perpindahan dan s adalah jarak perpindahan.',
          'Pada tuas setimbang berlaku F × Lk = W × Lb, dengan keuntungan mekanis KM = Lk / Lb.',
          'Hukum Ohm menyatakan hubungan tegangan, arus, dan hambatan: V = I × R.',
        ],
        tips: 'Gambar dulu arah gaya atau cabang rangkaian seri/paralel sebelum memasukkan angka ke rumus.',
        lab: 'listrik',
        soal: [
          {
            tanya: 'Seseorang mendorong kotak dengan gaya konstan 25 N sejauh 6 meter searah dorongan. Besar usaha yang dilakukan adalah ....',
            opsi: ['31 J', '120 J', '150 J', '175 J'],
            kunci: '150 J',
            jebakan: {
              '31 J': 'Usaha dicari dengan mengalikan F dan s, bukan menjumlahkannya.',
              '120 J': '25 × 6 bukan 120.',
              '175 J': '25 × 7 = 175, sedangkan jaraknya 6 m.',
            },
            langkah: [
              'W = F × s = 25 N × 6 m.',
              'Besar usahanya adalah <b>150 J</b>.',
            ],
          },
          {
            tanya: 'Sebuah pengungkit memiliki lengan kuasa 120 cm dan lengan beban 40 cm. Keuntungan mekanis pengungkit tersebut adalah ....',
            opsi: ['2', '3', '4', '8'],
            kunci: '3',
            jebakan: {
              '2': '120 dibagi 40 lebih besar dari 2.',
              '4': '40 × 4 = 160, bukan 120.',
              '8': 'Jangan mengurangi 12 − 4.',
            },
            langkah: [
              'KM = Lk / Lb = 120 cm ÷ 40 cm = <b>3</b>.',
            ],
          },
          {
            tanya: 'Sebuah resistor 6 Ω dihubungkan ke sumber tegangan 18 V. Berapakah kuat arus listrik yang mengalir?',
            opsi: ['0,33 A', '3 A', '12 A', '108 A'],
            kunci: '3 A',
            jebakan: {
              '0,33 A': 'Terbalik membagi R dengan V.',
              '12 A': 'Jangan mengurangi V dengan R.',
              '108 A': 'Arus dihitung dari V ÷ R, bukan V × R.',
            },
            langkah: [
              'Dari Hukum Ohm V = I × R diperoleh I = V / R.',
              'I = 18 V ÷ 6 Ω = <b>3 A</b>.',
            ],
          },
          {
            tanya: 'Dua hambatan masing-masing 4 Ω dan 4 Ω disusun secara paralel. Hambatan pengganti rangkaian paralel tersebut adalah ....',
            opsi: ['2 Ω', '4 Ω', '8 Ω', '16 Ω'],
            kunci: '2 Ω',
            jebakan: {
              '4 Ω': 'Hambatan pengganti paralel selalu lebih kecil daripada tiap cabang.',
              '8 Ω': '8 Ω adalah hasil susunan seri (4 + 4).',
              '16 Ω': 'Bukan hasil perkalian langsung 4 × 4.',
            },
            langkah: [
              '1/Rp = 1/4 + 1/4 = 2/4.',
              'Maka Rp = 4/2 = <b>2 Ω</b>.',
            ],
          },
          {
            tanya: 'Benda bermassa 4 kg bergerak dengan percepatan 3 m/s². Berdasarkan Hukum II Newton, resultan gaya yang bekerja adalah ....',
            opsi: ['7 N', '12 N', '1,33 N', '24 N'],
            kunci: '12 N',
            jebakan: {
              '7 N': 'Massa dan percepatan dikalikan, bukan dijumlahkan.',
              '1,33 N': 'Rumus gaya adalah F = m × a, bukan m ÷ a.',
              '24 N': '4 × 3 adalah 12, bukan 24.',
            },
            langkah: [
              'Hukum II Newton: F = m × a = 4 kg × 3 m/s² = <b>12 N</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Sel, Sistem Organ, Ekosistem & Bioteknologi',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Sel tumbuhan memiliki dinding sel dan kloroplas untuk fotosintesis yang tidak dimiliki sel hewan.',
          'Pertukaran gas oksigen dan karbon dioksida di paru-paru manusia berlangsung pada gelembung halus alveolus.',
          'Bioteknologi konvensional memanfaatkan mikroorganisme alami seperti ragi dan jamur untuk fermentasi pangan.',
        ],
        tips: 'Hubungkan struktur organel atau organ tubuh dengan fungsi utamanya agar mudah diingat.',
        soal: [
          {
            tanya: 'Organel sel tumbuhan yang mengandung klorofil dan menjadi tempat berlangsungnya fotosintesis adalah ....',
            opsi: ['Mitokondria', 'Kloroplas', 'Ribosom', 'Lisosom'],
            kunci: 'Kloroplas',
            jebakan: {
              Mitokondria: 'Mitokondria berperan dalam respirasi sel menghasilkan energi.',
              Ribosom: 'Ribosom berfungsi menyintesis protein.',
              Lisosom: 'Lisosom berperan mencerna zat sisa di dalam sel.',
            },
            langkah: [
              'Klorofil tersimpan di dalam organel <b>Kloroplas</b> untuk menangkap cahaya matahari saat fotosintesis.',
            ],
          },
          {
            tanya: 'Bagian paru-paru berdinding tipis yang dikelilingi kapiler darah sebagai tempat pertukaran oksigen dan karbon dioksida adalah ....',
            opsi: ['Trakea', 'Bronkus', 'Alveolus', 'Laring'],
            kunci: 'Alveolus',
            jebakan: {
              Trakea: 'Trakea adalah saluran tenggorokan menuju bronkus.',
              Bronkus: 'Bronkus adalah cabang utama batang tenggorokan.',
              Laring: 'Laring adalah pangkal tenggorokan tempat pita suara.',
            },
            langkah: [
              'Difusi gas O₂ ke darah dan CO₂ ke udara pernapasan terjadi di gelembung <b>Alveolus</b>.',
            ],
          },
          {
            tanya: 'Pembuatan tempe dari biji kedelai memanfaatkan jamur fermentasi dari genus ....',
            opsi: ['Rhizopus', 'Saccharomyces', 'Lactobacillus', 'Acetobacter'],
            kunci: 'Rhizopus',
            jebakan: {
              Saccharomyces: 'Ragi ini dipakai dalam pembuatan roti dan tapai.',
              Lactobacillus: 'Bakteri ini dipakai dalam fermentasi yogurt.',
              Acetobacter: 'Bakteri ini dipakai dalam pembuatan nata de coco dan cuka.',
            },
            langkah: [
              'Benang hifa putih pengikat kedelai tempe berasal dari jamur <b>Rhizopus</b> (misalnya Rhizopus oligosporus).',
            ],
          },
          {
            tanya: 'Pembuluh darah yang bertugas mengalirkan darah keluar dari jantung menuju seluruh tubuh atau paru-paru disebut ....',
            opsi: ['Arteri', 'Vena', 'Alveolus', 'Nefron'],
            kunci: 'Arteri',
            jebakan: {
              Vena: 'Vena mengalirkan darah kembali menuju jantung.',
              Alveolus: 'Alveolus adalah bagian sistem pernapasan.',
              Nefron: 'Nefron adalah unit penyaring pada ginjal.',
            },
            langkah: [
              'Pembuluh nadi atau <b>Arteri</b> berdinding tebal dan elastis untuk membawa darah keluar dari jantung.',
            ],
          },
          {
            tanya: 'Pada persilangan monohibrid dominan penuh antara tanaman tinggi heterozigot (Tt) dengan sesamanya (Tt), perbandingan fenotipe tinggi : pendek adalah ....',
            opsi: ['1 : 1', '2 : 1', '3 : 1', '4 : 0'],
            kunci: '3 : 1',
            jebakan: {
              '1 : 1': 'Perbandingan 1 : 1 muncul dari persilangan Tt × tt.',
              '2 : 1': 'Jumlah kombinasi genotipe F2 ada 4 bagian, bukan 3.',
              '4 : 0': 'Kombinasi tt tetap muncul sehingga ada keturunan pendek.',
            },
            langkah: [
              'Hasil Tt × Tt menghasilkan genotipe TT, Tt, Tt (3 tinggi) dan tt (1 pendek).',
              'Perbandingan fenotipenya adalah <b>3 : 1</b>.',
            ],
          },
        ],
      },
    ],
  },
  'bahasa-indonesia': {
    nama: 'Bahasa Indonesia',
    lab: 'pecahan',
    bab: [
      {
        judul: 'Ide Pokok, Gagasan Pendukung & Simpulan Paragraf',
        minKelas: 3,
        maxKelas: 9,
        ringkas: [
          'Ide pokok adalah inti pembahasan utama yang menjiwai seluruh paragraf.',
          'Paragraf deduktif menempatkan kalimat utama di awal, sedangkan paragraf induktif menempatkannya di akhir.',
          'Simpulan merangkum inti seluruh informasi penting secara ringkas dan akurat.',
        ],
        tips: 'Setelah membaca paragraf, tanyakan pada dirimu: paragraf ini sebenarnya membicarakan hal utama apa?',
        soal: [
          {
            tanya: 'Paragraf yang kalimat utamanya terletak di awal paragraf disebut paragraf ....',
            opsi: ['campuran', 'deduktif', 'induktif', 'naratif'],
            kunci: 'deduktif',
            jebakan: {
              campuran: 'Paragraf campuran menempatkan kalimat utama di awal dan ditegaskan lagi di akhir.',
              induktif: 'Paragraf induktif menempatkan kalimat utama di akhir paragraf.',
              naratif: 'Naratif adalah jenis teks cerita, bukan letak kalimat utama.',
            },
            langkah: [
              'Ingat kunci mudah: D = Depan (Deduktif di awal paragraf).',
              'Jadi jawabannya adalah <b>deduktif</b>.',
            ],
          },
          {
            tanya: 'Bacalah paragraf berikut! "Kebun sekolah kami sangat bermanfaat. Siswa belajar menanam bayam dan kangkung di sana. Hasil panennya diolah menjadi sayur bergizi saat kegiatan makan bersama." Ide pokok paragraf tersebut adalah ....',
            opsi: [
              'cara memasak sayur kangkung',
              'jadwal kegiatan makan bersama',
              'manfaat kebun sekolah bagi siswa',
              'teknik menyiram tanaman bayam',
            ],
            kunci: 'manfaat kebun sekolah bagi siswa',
            jebakan: {
              'cara memasak sayur kangkung': 'Paragraf tidak menjelaskan langkah memasak.',
              'jadwal kegiatan makan bersama': 'Tidak ada informasi jadwal dalam paragraf.',
              'teknik menyiram tanaman bayam': 'Penyiraman tidak dibahas dalam teks.',
            },
            langkah: [
              'Kalimat pertama menjadi inti yang dijelaskan oleh kalimat kedua dan ketiga.',
              'Ide pokoknya adalah <b>manfaat kebun sekolah bagi siswa</b>.',
            ],
          },
          {
            tanya: 'Bacalah paragraf berikut! "Sampah plastik menyumbat selokan. Air hujan meluap ke jalan raya dan halaman rumah warga. Oleh karena itu, kebiasaan membuang sampah sembarangan harus segera dihentikan." Letak kalimat utama paragraf tersebut berada di ....',
            opsi: [
              'akhir paragraf (induktif)',
              'awal dan akhir paragraf (campuran)',
              'awal paragraf (deduktif)',
              'tengah paragraf',
            ],
            kunci: 'akhir paragraf (induktif)',
            jebakan: {
              'awal dan akhir paragraf (campuran)': 'Kalimat pertama hanya menyebutkan salah satu penyebab, bukan simpulan umum.',
              'awal paragraf (deduktif)': 'Dua kalimat pertama berisi akibat khusus yang mengarah ke simpulan akhir.',
              'tengah paragraf': 'Kalimat tengah masih berupa gagasan penjelas.',
            },
            langkah: [
              'Frasa "Oleh karena itu" pada kalimat terakhir menandai simpulan umum paragraf.',
              'Kalimat utamanya berada di <b>akhir paragraf (induktif)</b>.',
            ],
          },
          {
            tanya: 'Perhatikan bacaan berikut! "Rina membawa botol minum sendiri ke sekolah. Ia juga memakai kotak bekal yang bisa dicuci ulang dan menolak kantong plastik sekali pakai." Simpulan yang paling tepat tentang Rina adalah ....',
            opsi: [
              'Rina berusaha mengurangi sampah plastik sekali pakai',
              'Rina lupa membawa uang saku ke kantin',
              'Rina tidak menyukai makanan yang dijual di sekolah',
              'Rina menjual botol minum kepada teman-temannya',
            ],
            kunci: 'Rina berusaha mengurangi sampah plastik sekali pakai',
            jebakan: {
              'Rina lupa membawa uang saku ke kantin': 'Teks tidak menyebutkan hal tentang uang saku.',
              'Rina tidak menyukai makanan yang dijual di sekolah': 'Tidak ada keterangan bahwa Rina tidak menyukai makanan kantin.',
              'Rina menjual botol minum kepada teman-temannya': 'Rina membawa botol untuk dipakai sendiri.',
            },
            langkah: [
              'Ketiga kebiasaan Rina sama-sama bertujuan mencegah timbulnya sampah sekali pakai.',
              'Simpulannya: <b>Rina berusaha mengurangi sampah plastik sekali pakai</b>.',
            ],
          },
          {
            tanya: 'Fungsi utama gagasan pendukung di dalam sebuah paragraf adalah ....',
            opsi: [
              'mengganti topik bacaan menjadi cerita baru',
              'menjelaskan atau memberi contoh bagi ide pokok',
              'menghilangkan kalimat utama agar lebih pendek',
              'menulis daftar pustaka di setiap kalimat',
            ],
            kunci: 'menjelaskan atau memberi contoh bagi ide pokok',
            jebakan: {
              'mengganti topik bacaan menjadi cerita baru': 'Gagasan pendukung harus tetap padu dengan ide pokok.',
              'menghilangkan kalimat utama agar lebih pendek': 'Kalimat utama justru diperkuat, bukan dihilangkan.',
              'menulis daftar pustaka di setiap kalimat': 'Daftar pustaka diletakkan di akhir karya tulis, bukan tiap paragraf.',
            },
            langkah: [
              'Gagasan pendukung merinci, menguraikan, atau mencontohkan inti paragraf.',
              'Fungsinya adalah <b>menjelaskan atau memberi contoh bagi ide pokok</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kalimat Efektif, Kata Baku & EYD Edisi V',
        minKelas: 4,
        maxKelas: 9,
        ringkas: [
          'Kalimat efektif singkat, jelas, tidak boros kata, dan memiliki struktur subjek–predikat yang utuh.',
          'Kata depan "di", "ke", dan "dari" yang menunjukkan tempat ditulis terpisah, sedangkan awalan "di-" ditulis serangkai.',
          'Huruf kapital dipakai di awal kalimat, nama orang, nama geografi, hari, dan kata ganti Tuhan.',
        ],
        tips: 'Uji kata "di": jika bisa diganti menjadi "me-" (ditulis → menulis), tulis serangkai; jika menunjuk tempat (di sekolah), tulis terpisah.',
        soal: [
          {
            tanya: 'Manakah penulisan kalimat yang paling efektif?',
            opsi: [
              'Para siswa berbaris rapi.',
              'Para siswa-siswa berbaris rapi.',
              'Semua para siswa berbaris rapi.',
              'Siswa semuanya pada berbaris rapi.',
            ],
            kunci: 'Para siswa berbaris rapi.',
            jebakan: {
              'Para siswa-siswa berbaris rapi.': 'Kata "para" sudah bermakna jamak sehingga tidak perlu diulang dengan "siswa-siswa".',
              'Semua para siswa berbaris rapi.': 'Kata "semua" dan "para" sama-sama menyatakan jamak sehingga boros kata.',
              'Siswa semuanya pada berbaris rapi.': 'Kata "pada" dan "semuanya" membuat kalimat tidak baku dan bertele-tele.',
            },
            langkah: [
              'Hindari bentuk penanda jamak ganda.',
              'Kalimat paling tepat adalah <b>Para siswa berbaris rapi.</b>',
            ],
          },
          {
            tanya: 'Manakah penulisan kata depan dan imbuhan "di" yang tepat sesuai EYD Edisi V?',
            opsi: [
              'Buku cerita itu diletakkan di atas meja.',
              'Buku cerita itu diletakkan diatas meja.',
              'Buku cerita itu di letakkan di atas meja.',
              'Buku cerita itu di letakkan diatas meja.',
            ],
            kunci: 'Buku cerita itu diletakkan di atas meja.',
            jebakan: {
              'Buku cerita itu diletakkan diatas meja.': 'Kata "di atas" menyatakan tempat sehingga harus ditulis terpisah.',
              'Buku cerita itu di letakkan di atas meja.': 'Kata "diletakkan" adalah kata kerja pasif berawalan di- sehingga harus serangkai.',
              'Buku cerita itu di letakkan diatas meja.': 'Kedua bentuk penulisan "di" pada kalimat ini tertukar.',
            },
            langkah: [
              '"diletakkan" (bisa diubah menjadi "meletakkan") ditulis serangkai; "di atas" (tempat) ditulis terpisah.',
              'Kalimat yang benar adalah <b>Buku cerita itu diletakkan di atas meja.</b>',
            ],
          },
          {
            tanya: 'Kelompok kata yang seluruhnya merupakan kata baku sesuai KBBI adalah ....',
            opsi: [
              'aktifitas, analisa, resiko',
              'aktivitas, analisis, risiko',
              'aktivitas, analisa, risiko',
              'aktifitas, analisis, resiko',
            ],
            kunci: 'aktivitas, analisis, risiko',
            jebakan: {
              'aktifitas, analisa, resiko': 'Ketiganya merupakan bentuk tidak baku.',
              'aktivitas, analisa, risiko': 'Bentuk baku dari "analisa" adalah "analisis".',
              'aktifitas, analisis, resiko': 'Bentuk bakunya adalah "aktivitas" dan "risiko".',
            },
            langkah: [
              'Menurut KBBI, bentuk baku yang benar adalah <b>aktivitas, analisis, risiko</b>.',
            ],
          },
          {
            tanya: 'Penulisan huruf kapital dan tanda baca yang tepat sesuai EYD Edisi V adalah ....',
            opsi: [
              'Pada hari senin, Dito berkunjung ke sungai Brantas.',
              'Pada hari Senin, Dito berkunjung ke Sungai Brantas.',
              'Pada Hari Senin, dito berkunjung ke Sungai Brantas.',
              'Pada hari Senin Dito berkunjung ke sungai brantas.',
            ],
            kunci: 'Pada hari Senin, Dito berkunjung ke Sungai Brantas.',
            jebakan: {
              'Pada hari senin, Dito berkunjung ke sungai Brantas.': 'Nama hari (Senin) dan nama geografi lengkap (Sungai Brantas) harus kapital.',
              'Pada Hari Senin, dito berkunjung ke Sungai Brantas.': 'Kata "hari" tidak kapital dan nama orang "Dito" wajib kapital.',
              'Pada hari Senin Dito berkunjung ke sungai brantas.': 'Kurang tanda koma setelah keterangan awal dan "Sungai Brantas" belum kapital.',
            },
            langkah: [
              'Kata "hari" ditulis kecil, sedangkan "Senin", "Dito", dan "Sungai Brantas" diawali huruf kapital.',
              'Penulisan yang benar adalah <b>Pada hari Senin, Dito berkunjung ke Sungai Brantas.</b>',
            ],
          },
          {
            tanya: 'Perhatikan kalimat berikut: "Kami membeli apel, jeruk, dan mangga di pasar." Tanda koma sebelum kata "dan" pada kalimat tersebut digunakan untuk ....',
            opsi: [
              'memisahkan unsur perincian terakhir sebelum kata penghubung',
              'mengakhiri kalimat tanya tidak langsung',
              'menggantikan kata kerja yang hilang',
              'memulai kalimat langsung dari seorang tokoh',
            ],
            kunci: 'memisahkan unsur perincian terakhir sebelum kata penghubung',
            jebakan: {
              'mengakhiri kalimat tanya tidak langsung': 'Kalimat tersebut adalah kalimat berita, bukan pertanyaan.',
              'menggantikan kata kerja yang hilang': 'Kata kerjanya ("membeli") sudah ada secara lengkap.',
              'memulai kalimat langsung dari seorang tokoh': 'Kalimat tersebut bukan kutipan langsung.',
            },
            langkah: [
              'Dalam EYD Edisi V, perincian tiga unsur atau lebih memakai tanda koma sebelum kata "dan".',
              'Fungsinya adalah <b>memisahkan unsur perincian terakhir sebelum kata penghubung</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kosakata, Sinonim, Antonim & Imbuhan',
        minKelas: 3,
        maxKelas: 9,
        ringkas: [
          'Sinonim adalah kata yang memiliki makna sama atau mirip, sedangkan antonim adalah kata yang berlawanan makna.',
          'Makna kata sebaiknya dipahami sesuai konteks kalimatnya.',
          'Imbuhan (awalan dan akhiran) mengubah jenis atau makna kata dasar, misalnya "ajar" menjadi "belajar" atau "pengajar".',
        ],
        tips: 'Coba ganti kata dalam kalimat dengan sinonimnya; jika maksud kalimat tetap sama, pilihanmu tepat.',
        soal: [
          {
            tanya: 'Bacalah kalimat berikut! "Petugas memeriksa kabel listrik dengan saksama sebelum sakelar dinyalakan." Sinonim kata "saksama" pada kalimat tersebut adalah ....',
            opsi: ['ceroboh', 'singkat', 'teliti', 'tergesa'],
            kunci: 'teliti',
            jebakan: {
              ceroboh: 'Ceroboh adalah lawan kata (antonim) dari saksama.',
              singkat: 'Singkat merujuk pada waktu atau ukuran, bukan ketelitian.',
              tergesa: 'Tergesa berarti terburu-buru, berlawanan dengan saksama.',
            },
            langkah: [
              'Dalam KBBI, saksama berarti teliti dan cermat.',
              'Sinonim yang tepat adalah <b>teliti</b>.',
            ],
          },
          {
            tanya: 'Antonim kata "hemat" pada kalimat "Keluarga kami selalu hidup hemat" adalah ....',
            opsi: ['boros', 'cermat', 'cukup', 'sederhana'],
            kunci: 'boros',
            jebakan: {
              cermat: 'Cermat bermakna sejalan dengan hemat.',
              cukup: 'Cukup bukan lawan kata dari hemat.',
              sederhana: 'Sederhana bermakna dekat dengan hemat.',
            },
            langkah: [
              'Lawan kata dari hemat (berhati-hati memakai uang/sumber daya) adalah <b>boros</b>.',
            ],
          },
          {
            tanya: 'Kata dasar "sapu" jika mendapat awalan "meN-" berubah menjadi ....',
            opsi: ['menapu', 'mensapu', 'menyapu', 'mesapu'],
            kunci: 'menyapu',
            jebakan: {
              menapu: 'Huruf s luluh menjadi ny, bukan n.',
              mensapu: 'Huruf s pada kata dasar bersuku kata dua luluh ketika bertemu meN-.',
              mesapu: 'Bentuk ini tidak sesuai kaidah peluluhan K-T-S-P.',
            },
            langkah: [
              'Kata dasar berawalan s (kaidah K-T-S-P) luluh menjadi "meny-" saat diberi awalan meN-.',
              'Jadi meN- + sapu = <b>menyapu</b>.',
            ],
          },
          {
            tanya: 'Makna imbuhan "ber-" pada kalimat "Adik bersepeda ke taman setiap sore" adalah ....',
            opsi: [
              'memiliki bagian tubuh',
              'mengeluarkan hasil',
              'menggunakan atau mengendarai',
              'menyatakan jumlah kelompok',
            ],
            kunci: 'menggunakan atau mengendarai',
            jebakan: {
              'memiliki bagian tubuh': 'Contohnya "berkumis" atau "bersayap".',
              'mengeluarkan hasil': 'Contohnya "bertelur" atau "berbuah".',
              'menyatakan jumlah kelompok': 'Contohnya "bertiga" atau "berdua".',
            },
            langkah: [
              'Bersepeda berarti mengendarai sepeda.',
              'Makna imbuhannya adalah <b>menggunakan atau mengendarai</b>.',
            ],
          },
          {
            tanya: 'Bacalah kalimat berikut! "Hujan deras membuat sungai di desa itu meluap." Makna kata "meluap" yang paling tepat sesuai konteks adalah ....',
            opsi: [
              'berubah menjadi uap karena panas matahari',
              'melimpah keluar melewati tepi sungai',
              'mengering hingga tampak dasar batunya',
              'membeku menjadi lapisan es tebal',
            ],
            kunci: 'melimpah keluar melewati tepi sungai',
            jebakan: {
              'berubah menjadi uap karena panas matahari': 'Itu makna kata "menguap", bukan "meluap".',
              'mengering hingga tampak dasar batunya': 'Hujan deras menambah air, bukan mengeringkan.',
              'membeku menjadi lapisan es tebal': 'Air sungai yang meluap tidak membeku.',
            },
            langkah: [
              'Air sungai bertambah banyak akibat hujan deras hingga meluber keluar tanggul.',
              'Artinya adalah <b>melimpah keluar melewati tepi sungai</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Teks Prosedur, Petunjuk & Formulir',
        minKelas: 4,
        maxKelas: 9,
        ringkas: [
          'Teks prosedur memandu pembaca melakukan sesuatu melalui langkah-langkah yang urut dan logis.',
          'Kalimat dalam teks prosedur menggunakan kata kerja perintah (kalimat imperatif) dan keterangan cara yang jelas.',
          'Saat mengisi formulir, data diri harus ditulis sesuai fakta yang benar, rapi, dan lengkap.',
        ],
        tips: 'Uji urutan teks prosedur dengan membayangkan dirimu mempraktikkannya langkah demi langkah.',
        soal: [
          {
            tanya: 'Tujuan utama penulisan teks prosedur adalah ....',
            opsi: [
              'memandu langkah melakukan atau membuat sesuatu secara urut',
              'menceritakan kisah dongeng masa lampau',
              'menggambarkan keindahan alam pegunungan',
              'memengaruhi pembaca agar membeli barang mahal',
            ],
            kunci: 'memandu langkah melakukan atau membuat sesuatu secara urut',
            jebakan: {
              'menceritakan kisah dongeng masa lampau': 'Itu tujuan teks narasi atau dongeng.',
              'menggambarkan keindahan alam pegunungan': 'Itu tujuan teks deskripsi.',
              'memengaruhi pembaca agar membeli barang mahal': 'Itu tujuan teks iklan atau persuasi.',
            },
            langkah: [
              'Teks prosedur berisi tahapan kerja agar pembaca berhasil melakukan suatu kegiatan.',
              'Tujuannya adalah <b>memandu langkah melakukan atau membuat sesuatu secara urut</b>.',
            ],
          },
          {
            tanya: 'Perhatikan langkah acak mencuci tangan berikut: (1) Bilas dengan air mengalir hingga bersih. (2) Basahi kedua tangan dengan air. (3) Gosok seluruh bagian tangan dengan sabun selama 20 detik. (4) Keringkan tangan dengan handuk bersih. Urutan yang tepat adalah ....',
            opsi: [
              '(2) – (1) – (3) – (4)',
              '(2) – (3) – (1) – (4)',
              '(3) – (2) – (1) – (4)',
              '(3) – (1) – (2) – (4)',
            ],
            kunci: '(2) – (3) – (1) – (4)',
            jebakan: {
              '(2) – (1) – (3) – (4)': 'Sabun harus dibilas setelah digosokkan, bukan sebelumnya.',
              '(3) – (2) – (1) – (4)': 'Tangan dibasahi lebih dahulu sebelum diberi sabun.',
              '(3) – (1) – (2) – (4)': 'Membasahi tangan dilakukan di awal, bukan setelah membilas.',
            },
            langkah: [
              'Urutan logis: basahi (2) → beri sabun dan gosok (3) → bilas (1) → keringkan (4).',
              'Jawabannya adalah <b>(2) – (3) – (1) – (4)</b>.',
            ],
          },
          {
            tanya: 'Manakah kalimat perintah (imperatif) yang paling santun dan jelas untuk teks petunjuk?',
            opsi: [
              'Aduk adonan perlahan hingga tercampur rata.',
              'Adonan sedang diaduk oleh ibu di dapur.',
              'Apakah kamu suka mengaduk adonan kue?',
              'Mengaduk adonan kue terasa sangat menyenangkan.',
            ],
            kunci: 'Aduk adonan perlahan hingga tercampur rata.',
            jebakan: {
              'Adonan sedang diaduk oleh ibu di dapur.': 'Itu kalimat berita pasif, bukan kalimat perintah.',
              'Apakah kamu suka mengaduk adonan kue?': 'Itu kalimat tanya.',
              'Mengaduk adonan kue terasa sangat menyenangkan.': 'Itu kalimat pernyataan pendapat.',
            },
            langkah: [
              'Kalimat perintah memakai kata kerja dasar/berpartikel -lah di awal (Aduk ...).',
              'Pilihan yang tepat adalah <b>Aduk adonan perlahan hingga tercampur rata.</b>',
            ],
          },
          {
            tanya: 'Pada label botol obat sirup tertulis: "Anak usia 6–12 tahun: 3 kali sehari 1 sendok takar sesudah makan." Cara penggunaan yang tepat untuk anak usia 9 tahun adalah ....',
            opsi: [
              'minum 1 sendok takar pada pagi, siang, dan malam sesudah makan',
              'minum 3 sendok takar sekaligus sebelum tidur',
              'minum 1 sendok takar setiap jam saat perut kosong',
              'minum 3 botol sirup dalam satu hari',
            ],
            kunci: 'minum 1 sendok takar pada pagi, siang, dan malam sesudah makan',
            jebakan: {
              'minum 3 sendok takar sekaligus sebelum tidur': 'Aturan 3 kali sehari 1 sendok berarti dibagi menjadi 3 waktu, bukan sekaligus.',
              'minum 1 sendok takar setiap jam saat perut kosong': 'Obat harus diminum 3 kali sehari sesudah makan, bukan setiap jam.',
              'minum 3 botol sirup dalam satu hari': 'Takarannya adalah sendok takar, bukan botol.',
            },
            langkah: [
              'Anak 9 tahun masuk rentang 6–12 tahun dengan aturan 3 × 1 sendok takar sesudah makan.',
              'Jadi caranya adalah <b>minum 1 sendok takar pada pagi, siang, dan malam sesudah makan</b>.',
            ],
          },
          {
            tanya: 'Saat mengisi kolom "Tempat, Tanggal Lahir" pada formulir pendaftaran perpustakaan, penulisan yang benar adalah ....',
            opsi: [
              'Surabaya, 14 Mei 2015',
              '14 Mei 2015, Surabaya',
              'Jalan Melati Nomor 8',
              'Kelas V SDN Harapan',
            ],
            kunci: 'Surabaya, 14 Mei 2015',
            jebakan: {
              '14 Mei 2015, Surabaya': 'Urutannya harus tempat terlebih dahulu, baru tanggal lahir.',
              'Jalan Melati Nomor 8': 'Itu untuk kolom alamat rumah.',
              'Kelas V SDN Harapan': 'Itu untuk kolom kelas atau asal sekolah.',
            },
            langkah: [
              'Ikuti urutan kolom: nama kota lahir diikuti koma lalu tanggal, bulan, dan tahun.',
              'Penulisan yang tepat adalah <b>Surabaya, 14 Mei 2015</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Unsur Cerita, Puisi & Majas',
        minKelas: 4,
        maxKelas: 9,
        ringkas: [
          'Unsur intrinsik cerita meliputi tokoh, watak, latar (tempat, waktu, suasana), alur, dan amanat.',
          'Amanat adalah pesan moral baik yang dapat dipetik pembaca dari sebuah cerita.',
          'Majas menghidupkan bahasa: simile (membandingkan dengan "seperti/bagaikan"), personifikasi (benda mati seolah hidup), dan hiperbola (melebih-lebihkan).',
        ],
        tips: 'Untuk mengenali watak tokoh, amati ucapan dan tindakannya di dalam cerita.',
        soal: [
          {
            tanya: 'Bacalah kutipan cerita berikut! "Meskipun sandalnya putus, Bimo tetap mengantar nenek menyeberang jalan yang ramai sebelum pulang ke rumah." Watak tokoh Bimo dalam kutipan tersebut adalah ....',
            opsi: ['ceroboh', 'peduli', 'pemalu', 'sombong'],
            kunci: 'peduli',
            jebakan: {
              ceroboh: 'Tindakan Bimo justru menunjukkan perhatian terhadap keselamatan orang lain.',
              pemalu: 'Tidak ada petunjuk bahwa Bimo bersikap malu-malu.',
              sombong: 'Bimo tidak membanggakan diri dalam kutipan tersebut.',
            },
            langkah: [
              'Bimo mendahulukan membantu nenek menyeberang meski mengalami kendala.',
              'Watak yang tampak adalah <b>peduli</b>.',
            ],
          },
          {
            tanya: 'Pesan moral yang ingin disampaikan pengarang kepada pembaca melalui sebuah cerita disebut ....',
            opsi: ['alur', 'amanat', 'latar', 'tokoh'],
            kunci: 'amanat',
            jebakan: {
              alur: 'Alur adalah rangkaian jalannya peristiwa dalam cerita.',
              latar: 'Latar menunjukkan tempat, waktu, dan suasana cerita.',
              tokoh: 'Tokoh adalah pelaku dalam cerita.',
            },
            langkah: [
              'Nilai pelajaran atau pesan baik dalam cerita disebut <b>amanat</b>.',
            ],
          },
          {
            tanya: 'Kalimat "Angin sore berbisik lembut di antara dedaunan kelapa" menggunakan majas ....',
            opsi: ['hiperbola', 'ironi', 'personifikasi', 'simile'],
            kunci: 'personifikasi',
            jebakan: {
              hiperbola: 'Hiperbola melebih-lebihkan suatu keadaan secara ekstrem.',
              ironi: 'Ironi menyatakan sindiran dengan makna berkebalikan.',
              simile: 'Simile memakai kata pembanding seperti "bagai" atau "laksana".',
            },
            langkah: [
              'Angin (benda tak hidup) digambarkan melakukan tindakan manusia ("berbisik").',
              'Majas tersebut adalah <b>personifikasi</b>.',
            ],
          },
          {
            tanya: 'Bacalah kutipan fabel berikut! "Kancil lupa menutup keran air di pinggir kebun. Keesokan harinya, ladang wortel tergenang dan semua hewan kesulitan mendapat air minum." Amanat yang paling tepat dari kutipan tersebut adalah ....',
            opsi: [
              'kelalaian kecil dapat merugikan banyak pihak',
              'wortel selalu tumbuh subur di tanah tergenang',
              'hewan hutan sebaiknya tidak menanam sayuran',
              'keran air tidak perlu dipasang di dekat kebun',
            ],
            kunci: 'kelalaian kecil dapat merugikan banyak pihak',
            jebakan: {
              'wortel selalu tumbuh subur di tanah tergenang': 'Genangan justru menjadi masalah dalam cerita.',
              'hewan hutan sebaiknya tidak menanam sayuran': 'Cerita tidak melarang berkebun.',
              'keran air tidak perlu dipasang di dekat kebun': 'Masalahnya adalah kelalaian menutup keran, bukan keberadaan keran.',
            },
            langkah: [
              'Lupa menutup keran menyebabkan kebun tergenang dan warga hutan kekurangan air minum.',
              'Amanatnya adalah <b>kelalaian kecil dapat merugikan banyak pihak</b>.',
            ],
          },
          {
            tanya: 'Kalimat "Suara sorak penonton di stadion menggelegar membelah langit" menggunakan majas ....',
            opsi: ['hiperbola', 'litotes', 'metafora', 'simile'],
            kunci: 'hiperbola',
            jebakan: {
              litotes: 'Litotes justru merendahkan keadaan dari kenyataan sebenarnya.',
              metafora: 'Metafora membandingkan dua hal secara langsung tanpa melebih-lebihkan secara ekstrem.',
              simile: 'Simile menggunakan kata pembanding seperti "bagaikan" atau "seperti".',
            },
            langkah: [
              'Ungkapan "membelah langit" melebih-lebihkan kerasnya suara penonton.',
              'Majas tersebut adalah <b>hiperbola</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Fakta, Opini, Infografis & Literasi Kritis',
        minKelas: 5,
        ringkas: [
          'Fakta adalah pernyataan yang benar-benar terjadi dan dapat dibuktikan lewat data atau pengamatan.',
          'Opini adalah pendapat, penilaian pribadi, atau dugaan yang bisa berbeda antarorang.',
          'Saat membaca infografis atau berita digital, periksa data angka, satuan, dan kejelasan sumbernya sebelum dibagikan.',
        ],
        tips: 'Kata seperti "paling enak", "seharusnya", dan "menurut saya" biasanya menandai opini.',
        soal: [
          {
            tanya: 'Manakah di antara kalimat berikut yang merupakan pernyataan fakta?',
            opsi: [
              'Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.',
              'Pemandangan Gunung Semeru adalah yang paling indah di dunia.',
              'Mendaki gunung terasa jauh lebih seru daripada berenang di pantai.',
              'Semua pelajar seharusnya mencoba mendaki gunung minimal sekali.',
            ],
            kunci: 'Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.',
            jebakan: {
              'Pemandangan Gunung Semeru adalah yang paling indah di dunia.': 'Penilaian "paling indah" adalah pendapat pribadi (opini).',
              'Mendaki gunung terasa jauh lebih seru daripada berenang di pantai.': 'Rasa seru bersifat subjektif (opini).',
              'Semua pelajar seharusnya mencoba mendaki gunung minimal sekali.': 'Kata "seharusnya" menunjukkan saran atau opini.',
            },
            langkah: [
              'Ketinggian gunung dapat diverifikasi melalui pengukuran objektif.',
              'Jadi fakta terdapat pada kalimat <b>Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.</b>',
            ],
          },
          {
            tanya: 'Perhatikan data kunjungan perpustakaan sekolah: Senin 32 siswa, Selasa 45 siswa, Rabu 38 siswa, Kamis 50 siswa, dan Jumat 35 siswa. Pernyataan yang sesuai dengan data tersebut adalah ....',
            opsi: [
              'Kunjungan tertinggi terjadi pada hari Kamis sebanyak 50 siswa.',
              'Kunjungan hari Senin lebih banyak daripada hari Rabu.',
              'Jumlah pengunjung pada hari Selasa dan Jumat sama banyak.',
              'Total pengunjung selama lima hari kurang dari 150 siswa.',
            ],
            kunci: 'Kunjungan tertinggi terjadi pada hari Kamis sebanyak 50 siswa.',
            jebakan: {
              'Kunjungan hari Senin lebih banyak daripada hari Rabu.': 'Hari Senin 32 siswa, lebih sedikit daripada Rabu (38 siswa).',
              'Jumlah pengunjung pada hari Selasa dan Jumat sama banyak.': 'Selasa 45 siswa, sedangkan Jumat 35 siswa.',
              'Total pengunjung selama lima hari kurang dari 150 siswa.': 'Totalnya 32 + 45 + 38 + 50 + 35 = 200 siswa.',
            },
            langkah: [
              'Bandingkan seluruh angka: 32, 45, 38, 50, dan 35.',
              'Angka tertinggi adalah 50 pada hari Kamis, sehingga pernyataan pertama tepat.',
            ],
          },
          {
            tanya: 'Sebuah poster lomba menulis memuat informasi: "Batas pengiriman naskah: 20 Mei. Tema: Lingkungan Hijau. Peserta: Siswa SD dan SMP. Panjang teks: 300–500 kata." Jika Nisa menulis 210 kata dan mengirimkannya pada 18 Mei, hal yang perlu diperbaiki Nisa adalah ....',
            opsi: [
              'menambah isi tulisan hingga mencapai minimal 300 kata',
              'mengubah tanggal pengiriman menjadi sesudah 20 Mei',
              'mengganti tema menjadi kisah luar angkasa',
              'mempersingkat tulisan menjadi 100 kata saja',
            ],
            kunci: 'menambah isi tulisan hingga mencapai minimal 300 kata',
            jebakan: {
              'mengubah tanggal pengiriman menjadi sesudah 20 Mei': 'Pengiriman 18 Mei sudah tepat sebelum batas akhir.',
              'mengganti tema menjadi kisah luar angkasa': 'Tema lomba sudah ditetapkan, yaitu Lingkungan Hijau.',
              'mempersingkat tulisan menjadi 100 kata saja': 'Jumlah 210 kata justru masih kurang dari batas minimal 300 kata.',
            },
            langkah: [
              'Syarat panjang teks adalah 300–500 kata, sedangkan Nisa baru menulis 210 kata.',
              'Nisa perlu <b>menambah isi tulisan hingga mencapai minimal 300 kata</b>.',
            ],
          },
          {
            tanya: 'Kamu menerima pesan berantai yang mengabarkan sekolah libur besok, tetapi tidak mencantumkan pengirim resmi maupun surat edaran. Langkah literasi kritis yang paling tepat adalah ....',
            opsi: [
              'memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah',
              'langsung meneruskannya ke semua grup kelas agar cepat tersebar',
              'menambahkan tulisan sendiri agar pesan tampak lebih meyakinkan',
              'memutuskan tidak berangkat sekolah tanpa bertanya',
            ],
            kunci: 'memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah',
            jebakan: {
              'langsung meneruskannya ke semua grup kelas agar cepat tersebar': 'Menyebarkan kabar tanpa verifikasi berisiko menyebarkan hoaks.',
              'menambahkan tulisan sendiri agar pesan tampak lebih meyakinkan': 'Mengubah informasi yang belum pasti justru menyesatkan orang lain.',
              'memutuskan tidak berangkat sekolah tanpa bertanya': 'Keputusan penting harus didasarkan pada sumber resmi.',
            },
            langkah: [
              'Informasi tanpa sumber jelas wajib diverifikasi terlebih dahulu.',
              'Langkah terbaik adalah <b>memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah</b>.',
            ],
          },
          {
            tanya: 'Perhatikan dua kalimat berikut! (1) "Baterai bekas mengandung logam berat yang dapat mencemari tanah." (2) "Sebaiknya tiap RT menyediakan kotak khusus pengumpulan baterai bekas." Hubungan kedua kalimat tersebut adalah ....',
            opsi: [
              'kalimat (1) berupa fakta dan kalimat (2) berupa saran opini',
              'kalimat (1) berupa opini dan kalimat (2) berupa data statistik',
              'keduanya merupakan kalimat tanya',
              'keduanya bertentangan makna',
            ],
            kunci: 'kalimat (1) berupa fakta dan kalimat (2) berupa saran opini',
            jebakan: {
              'kalimat (1) berupa opini dan kalimat (2) berupa data statistik': 'Kalimat (1) dapat dibuktikan secara ilmiah, sedangkan kalimat (2) memakai kata "sebaiknya".',
              'keduanya merupakan kalimat tanya': 'Keduanya adalah kalimat pernyataan.',
              'keduanya bertentangan makna': 'Kalimat (2) justru memberi solusi atas masalah di kalimat (1).',
            },
            langkah: [
              'Kandungan logam berat pada baterai adalah fakta ilmiah; kata "sebaiknya" menandai saran/opini.',
              'Jadi <b>kalimat (1) berupa fakta dan kalimat (2) berupa saran opini</b>.',
            ],
          },
        ],
      },
    ],
  },
  'bahasa-inggris': {
    nama: 'Bahasa Inggris',
    lab: 'jam',
    bab: [
      {
        judul: 'Daily Activities & Present Simple',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Use Present Simple for daily habits and routines (e.g., I wake up at 6 a.m.).',
          'Add -s or -es to the verb when the subject is he, she, or it (e.g., She reads a book).',
          'Use "Do" with I/you/we/they and "Does" with he/she/it in questions.',
        ],
        tips: 'Remember: He, She, and It love the ending -s or -es on positive verbs!',
        soal: [
          {
            tanya: 'Complete the sentence: "Rani ____ to school every morning."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'goes',
            jebakan: {
              go: 'Rani is singular (she), so add -es to "go".',
              going: 'Present Simple does not use -ing without "is/am/are".',
              went: '"Every morning" shows a daily habit, not past tense.',
            },
            langkah: [
              'Subject Rani = she (third-person singular).',
              'Time marker "every morning" uses Present Simple, so the answer is <b>goes</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "My brothers ____ football on Sunday."',
            opsi: ['play', 'played', 'playing', 'plays'],
            kunci: 'play',
            jebakan: {
              played: '"On Sunday" describes a routine, not a finished past action.',
              playing: 'Use base verb for Present Simple routines.',
              plays: '"My brothers" is plural (they), so do not add -s.',
            },
            langkah: [
              '"My brothers" means more than one person (they).',
              'With "they", use the base verb <b>play</b>.',
            ],
          },
          {
            tanya: 'Choose the correct question: "____ Dimas drink milk every morning?"',
            opsi: ['Are', 'Do', 'Does', 'Is'],
            kunci: 'Does',
            jebakan: {
              Are: 'Use "Do/Does" before an action verb like "drink".',
              Do: 'Dimas is singular (he), so use "Does", not "Do".',
              Is: 'Do not pair "Is" with the base verb "drink".',
            },
            langkah: [
              'The verb is "drink" and the subject is Dimas (he).',
              'Therefore the question starts with <b>Does</b>.',
            ],
          },
          {
            tanya: 'Read the routine: "Nadia wakes up at 05:30, takes a bath, eats breakfast, and rides her bicycle at 06:30." What does Nadia do right after taking a bath?',
            opsi: [
              'She eats breakfast.',
              'She goes to sleep.',
              'She rides her bicycle.',
              'She wakes up.',
            ],
            kunci: 'She eats breakfast.',
            jebakan: {
              'She goes to sleep.': 'Sleeping is not mentioned in her morning routine.',
              'She rides her bicycle.': 'She rides her bicycle after eating breakfast.',
              'She wakes up.': 'Waking up happens before taking a bath.',
            },
            langkah: [
              'Follow the order: wake up → take a bath → eat breakfast → ride bicycle.',
              'Right after taking a bath, <b>She eats breakfast.</b>',
            ],
          },
          {
            tanya: 'Which sentence is grammatically correct?',
            opsi: [
              'He does not like spicy food.',
              'He do not likes spicy food.',
              'He does not likes spicy food.',
              'He not like spicy food.',
            ],
            kunci: 'He does not like spicy food.',
            jebakan: {
              'He do not likes spicy food.': 'Subject "He" needs "does", and the main verb returns to base form.',
              'He does not likes spicy food.': 'After "does not", use the base verb "like" without -s.',
              'He not like spicy food.': 'A negative Present Simple sentence requires "does not".',
            },
            langkah: [
              'Pattern for he/she/it negative: subject + does not + base verb.',
              'The correct sentence is <b>He does not like spicy food.</b>',
            ],
          },
        ],
      },
      {
        judul: 'Numbers, Time, Days & Food',
        minKelas: 2,
        maxKelas: 6,
        ringkas: [
          '"Half past seven" means 07:30; "quarter past" means :15; "quarter to" means :45.',
          'Use "some" in positive sentences and "any" in negative or question sentences for food.',
          'Use "How many" for countable items (apples, books) and "How much" for uncountable items (water, sugar).',
        ],
        tips: 'Explore analog clocks and English time expressions in the Coba lab tab!',
        lab: 'jam',
        soal: [
          {
            tanya: 'What time is "half past eight"?',
            opsi: ['07:30', '08:15', '08:30', '08:45'],
            kunci: '08:30',
            jebakan: {
              '07:30': 'Half past eight means 30 minutes after 8, not after 7.',
              '08:15': '08:15 is quarter past eight.',
              '08:45': '08:45 is quarter to nine.',
            },
            langkah: [
              'Half = 30 minutes; past eight = after 8 o’clock.',
              'So it is <b>08:30</b>.',
            ],
          },
          {
            tanya: 'What time is "a quarter to ten"?',
            opsi: ['09:15', '09:45', '10:15', '10:45'],
            kunci: '09:45',
            jebakan: {
              '09:15': '09:15 is a quarter past nine.',
              '10:15': '10:15 is a quarter past ten.',
              '10:45': '10:45 is a quarter to eleven.',
            },
            langkah: [
              '"A quarter to ten" means 15 minutes before 10:00.',
              '10:00 minus 15 minutes is <b>09:45</b>.',
            ],
          },
          {
            tanya: 'If today is Wednesday, what day will it be the day after tomorrow?',
            opsi: ['Friday', 'Monday', 'Thursday', 'Tuesday'],
            kunci: 'Friday',
            jebakan: {
              Monday: 'Monday is two days before Wednesday.',
              Thursday: 'Thursday is tomorrow, not the day after tomorrow.',
              Tuesday: 'Tuesday was yesterday.',
            },
            langkah: [
              'Today = Wednesday, tomorrow = Thursday, the day after tomorrow = <b>Friday</b>.',
            ],
          },
          {
            tanya: 'Complete the question: "____ apples are in the basket?"',
            opsi: ['How long', 'How many', 'How much', 'How old'],
            kunci: 'How many',
            jebakan: {
              'How long': '"How long" asks about duration or length.',
              'How much': 'Use "How much" for uncountable nouns like milk or rice.',
              'How old': '"How old" asks about age.',
            },
            langkah: [
              '"Apples" is a plural countable noun.',
              'Therefore use <b>How many</b>.',
            ],
          },
          {
            tanya: 'Menu board: "Fried Rice Rp15.000, Orange Juice Rp7.000, Milk Rp6.000." Sinta orders one Fried Rice and two glasses of Milk. How much does she pay?',
            opsi: ['Rp21.000', 'Rp22.000', 'Rp27.000', 'Rp29.000'],
            kunci: 'Rp27.000',
            jebakan: {
              'Rp21.000': 'That only counts one glass of Milk instead of two.',
              'Rp22.000': 'That is the price of Fried Rice plus Orange Juice.',
              'Rp29.000': 'Two glasses of Milk cost Rp12.000, not Rp14.000.',
            },
            langkah: [
              'One Fried Rice (Rp15.000) + two glasses of Milk (2 × Rp6.000 = Rp12.000).',
              'Total = <b>Rp27.000</b>.',
            ],
          },
        ],
      },
      {
        judul: 'My Classroom, Animals & Prepositions',
        minKelas: 2,
        maxKelas: 6,
        ringkas: [
          'Prepositions of place tell where an object is: in (di dalam), on (di atas permukaan), under (di bawah), beside (di samping), behind (di belakang).',
          'Use "There is" for one singular object and "There are" for two or more plural objects.',
          'Animals live in different habitats: fish in water, birds in trees, and camels in deserts.',
        ],
        tips: 'Point to things around your desk and make one short sentence with in, on, or under.',
        soal: [
          {
            tanya: 'The book is resting on top of the table. Which sentence matches this position?',
            opsi: [
              'The book is behind the table.',
              'The book is in the table.',
              'The book is on the table.',
              'The book is under the table.',
            ],
            kunci: 'The book is on the table.',
            jebakan: {
              'The book is behind the table.': '"Behind" means di belakang.',
              'The book is in the table.': '"In" means inside an enclosed space.',
              'The book is under the table.': '"Under" means below the table.',
            },
            langkah: [
              'Touching the top surface of an object uses the preposition "on".',
              'The right sentence is <b>The book is on the table.</b>',
            ],
          },
          {
            tanya: 'Complete the sentence: "____ three erasers in my pencil case."',
            opsi: ['There am', 'There are', 'There is', 'There was'],
            kunci: 'There are',
            jebakan: {
              'There am': '"Am" is only used with "I".',
              'There is': '"Three erasers" is plural, so do not use "There is".',
              'There was': '"Was" is singular past tense.',
            },
            langkah: [
              '"Three erasers" is plural.',
              'Use <b>There are</b> for plural nouns.',
            ],
          },
          {
            tanya: 'Which animal has a very long neck and eats leaves from tall trees?',
            opsi: ['Elephant', 'Giraffe', 'Penguin', 'Rabbit'],
            kunci: 'Giraffe',
            jebakan: {
              Elephant: 'An elephant has a long trunk, not a long neck.',
              Penguin: 'A penguin is a swimming bird living in cold regions.',
              Rabbit: 'A rabbit is small with long ears.',
            },
            langkah: [
              'The animal famous for its very long neck is a <b>Giraffe</b>.',
            ],
          },
          {
            tanya: 'In the classroom, we use a ____ to write on the whiteboard.',
            opsi: ['board marker', 'broom', 'calendar', 'pillow'],
            kunci: 'board marker',
            jebakan: {
              broom: 'A broom is used to sweep the floor.',
              calendar: 'A calendar shows dates and months.',
              pillow: 'A pillow is used for sleeping, not writing.',
            },
            langkah: [
              'The writing tool for a whiteboard is a <b>board marker</b>.',
            ],
          },
          {
            tanya: 'Clue: "The cat is sleeping under the chair, and the bag is beside the door." Where is the cat?',
            opsi: [
              'Below the chair',
              'Inside the bag',
              'Near the door',
              'On top of the chair',
            ],
            kunci: 'Below the chair',
            jebakan: {
              'Inside the bag': 'The bag is beside the door, and the cat is not inside it.',
              'Near the door': 'That describes the bag, not the cat.',
              'On top of the chair': '"Under" means below, not on top.',
            },
            langkah: [
              '"Under the chair" has the same meaning as <b>Below the chair</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Yesterday’s Story & Future Plans',
        minKelas: 5,
        maxKelas: 6,
        ringkas: [
          'Use Past Simple for finished actions in the past (yesterday, last week, two days ago).',
          'Regular verbs add -ed (played, visited), while irregular verbs change form (go → went, eat → ate, see → saw).',
          'Use "will" or "be going to" + base verb to talk about future plans.',
        ],
        tips: 'Check the time marker first: "yesterday" → Past Simple; "tomorrow" → Future.',
        soal: [
          {
            tanya: 'Complete the sentence: "Last Sunday, my family ____ to the museum."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'went',
            jebakan: {
              go: '"Last Sunday" indicates past time, so use the past verb.',
              goes: '"Goes" is Present Simple.',
              going: 'Past Simple does not use -ing alone.',
            },
            langkah: [
              '"Last Sunday" requires Past Simple; the past form of "go" is <b>went</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "Did Edo ____ his homework last night?"',
            opsi: ['finish', 'finished', 'finishes', 'finishing'],
            kunci: 'finish',
            jebakan: {
              finished: 'After "Did", the main verb returns to its base form.',
              finishes: 'Do not add -es after "Did".',
              finishing: 'Use the base verb after "Did".',
            },
            langkah: [
              'Past Simple questions follow: Did + subject + base verb.',
              'So the answer is <b>finish</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "Tomorrow, we ____ plant ten trees in the school yard."',
            opsi: ['did', 'was', 'were', 'will'],
            kunci: 'will',
            jebakan: {
              did: '"Did" is used for past actions.',
              was: '"Was" is singular past tense.',
              were: '"Were" is plural past tense.',
            },
            langkah: [
              '"Tomorrow" refers to future time; use <b>will</b> + base verb "plant".',
            ],
          },
          {
            tanya: 'Read the note: "Yesterday it rained heavily, so Maya stayed at home and painted a rainbow." Why did Maya stay at home?',
            opsi: [
              'Because it rained heavily',
              'Because she went to the zoo',
              'Because tomorrow is a holiday',
              'Because she lost her paintbrush',
            ],
            kunci: 'Because it rained heavily',
            jebakan: {
              'Because she went to the zoo': 'The note does not mention a zoo.',
              'Because tomorrow is a holiday': 'No holiday is mentioned.',
              'Because she lost her paintbrush': 'She actually painted a rainbow at home.',
            },
            langkah: [
              'The conjunction "so" shows cause and effect: heavy rain caused her to stay home.',
              'Answer: <b>Because it rained heavily</b>.',
            ],
          },
          {
            tanya: 'Which pair of present and past verbs is completely correct?',
            opsi: [
              'eat – eated',
              'run – runned',
              'see – saw',
              'write – writed',
            ],
            kunci: 'see – saw',
            jebakan: {
              'eat – eated': '"Eat" is irregular; its past form is "ate".',
              'run – runned': '"Run" is irregular; its past form is "ran".',
              'write – writed': '"Write" is irregular; its past form is "wrote".',
            },
            langkah: [
              'The only correct irregular past pair is <b>see – saw</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Reading Short Notices, Directions & Dialogues',
        minKelas: 4,
        maxKelas: 6,
        ringkas: [
          'Short notices give quick rules or schedules (e.g., "Keep Quiet", "Open 08:00–16:00").',
          'Direction phrases help guide someone: go straight, turn left, turn right, across from, next to.',
          'Read every line of a dialogue carefully to understand who speaks and what they agree on.',
        ],
        tips: 'Look for key action words in notices and maps before picking an answer.',
        soal: [
          {
            tanya: 'You see a sign in the school library: "PLEASE KEEP QUIET." What should students do?',
            opsi: [
              'Play loud music near the shelves',
              'Run around the reading tables',
              'Speak softly or read silently',
              'Take books home without permission',
            ],
            kunci: 'Speak softly or read silently',
            jebakan: {
              'Play loud music near the shelves': 'Loud music disturbs readers.',
              'Run around the reading tables': 'Running creates noise and danger.',
              'Take books home without permission': 'The notice is about keeping silent, not borrowing rules.',
            },
            langkah: [
              '"Keep quiet" means do not make noise.',
              'Students should <b>speak softly or read silently</b>.',
            ],
          },
          {
            tanya: 'A zoo gate sign reads: "Open Tuesday to Sunday, 08:00–16:00. Closed on Monday." When can visitors enter the zoo?',
            opsi: [
              'Monday at 10:00',
              'Saturday at 11:00',
              'Sunday at 18:00',
              'Wednesday at 07:00',
            ],
            kunci: 'Saturday at 11:00',
            jebakan: {
              'Monday at 10:00': 'The zoo is closed on Monday.',
              'Sunday at 18:00': '18:00 is after closing time (16:00).',
              'Wednesday at 07:00': '07:00 is before opening time (08:00).',
            },
            langkah: [
              'Saturday is between Tuesday and Sunday, and 11:00 is between 08:00 and 16:00.',
              'Visitors can enter on <b>Saturday at 11:00</b>.',
            ],
          },
          {
            tanya: 'Map instruction: "Walk straight along Star Street, then turn right at the corner. The bakery is next to the post office." Where is the bakery?',
            opsi: [
              'Beside the post office',
              'Far behind the school',
              'Inside the post office',
              'On the left before the street',
            ],
            kunci: 'Beside the post office',
            jebakan: {
              'Far behind the school': 'No school is mentioned in the clue.',
              'Inside the post office': '"Next to" means beside, not inside.',
              'On the left before the street': 'The instruction says turn right at the corner.',
            },
            langkah: [
              '"Next to" means right beside.',
              'So the bakery is <b>beside the post office</b>.',
            ],
          },
          {
            tanya: 'Dialogue: Andi: "Could you lend me your ruler?" Bella: "Sure, here you are." Andi: "Thank you!" What does Bella do?',
            opsi: [
              'She buys a new ruler.',
              'She lends Andi her ruler.',
              'She refuses Andi’s request.',
              'She searches for her eraser.',
            ],
            kunci: 'She lends Andi her ruler.',
            jebakan: {
              'She buys a new ruler.': 'No buying happens in the dialogue.',
              'She refuses Andi’s request.': '"Sure, here you are" means she agrees and hands it over.',
              'She searches for her eraser.': 'They are talking about a ruler, not an eraser.',
            },
            langkah: [
              'Bella says "Sure, here you are", which means <b>she lends Andi her ruler</b>.',
            ],
          },
          {
            tanya: 'Park notice: "DO NOT FEED THE FISH." What does this notice mean?',
            opsi: [
              'Visitors must not give food to the fish.',
              'Visitors should bring bread for the fish.',
              'Visitors may swim inside the fish pond.',
              'Visitors are invited to catch the fish.',
            ],
            kunci: 'Visitors must not give food to the fish.',
            jebakan: {
              'Visitors should bring bread for the fish.': '"Do not" means prohibition, not permission.',
              'Visitors may swim inside the fish pond.': 'The sign is about feeding, not swimming.',
              'Visitors are invited to catch the fish.': 'Catching fish is not allowed by this sign.',
            },
            langkah: [
              '"Do not feed" is a prohibition meaning <b>visitors must not give food to the fish</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Descriptive, Recount & Procedure Texts',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Descriptive text describes a specific person, place, or thing using Simple Present Tense and vivid adjectives.',
          'Recount text retells past personal experiences in chronological order using Simple Past Tense.',
          'Procedure text gives step-by-step instructions using imperative verbs and sequence connectors (first, next, finally).',
        ],
        tips: 'Look at the main verb tense: V1/is/are signals Descriptive or Report, while V2/was/were signals Recount or Narrative.',
        soal: [
          {
            tanya: 'Which sentence uses the correct Simple Past Tense for a Recount text about a museum visit?',
            opsi: [
              'We visit the science museum yesterday.',
              'We visited the science museum yesterday.',
              'We visiting the science museum yesterday.',
              'We are visited the science museum yesterday.',
            ],
            kunci: 'We visited the science museum yesterday.',
            jebakan: {
              'We visit the science museum yesterday.': '"Yesterday" requires past verb V2, not base verb V1.',
              'We visiting the science museum yesterday.': 'Missing auxiliary and wrong tense for a completed past event.',
              'We are visited the science museum yesterday.': 'Passive present form does not match the active past meaning.',
            },
            langkah: [
              'Time marker "yesterday" requires Simple Past Tense (Subject + V2).',
              'The accurate sentence is <b>We visited the science museum yesterday.</b>',
            ],
          },
          {
            tanya: 'What is the main communicative purpose of a Procedure text titled "How to Make Compost at School"?',
            opsi: [
              'To entertain readers with a fictional legend',
              'To describe a famous gardener',
              'To explain the steps to make compost clearly',
              'To argue about school cafeteria prices',
            ],
            kunci: 'To explain the steps to make compost clearly',
            jebakan: {
              'To entertain readers with a fictional legend': 'That is the purpose of a Narrative text.',
              'To describe a famous gardener': 'That is the purpose of a Descriptive text.',
              'To argue about school cafeteria prices': 'That is the purpose of an Exposition or Discussion text.',
            },
            langkah: [
              'A "How to..." title signals a Procedure text.',
              'Its purpose is <b>To explain the steps to make compost clearly</b>.',
            ],
          },
          {
            tanya: 'Complete the imperative step: "___ the soil gently after planting the chili seeds."',
            opsi: ['Water', 'Watered', 'Watering', 'To waters'],
            kunci: 'Water',
            jebakan: {
              Watered: 'Imperative instructions use base verb V1, not V2.',
              Watering: 'Gerund cannot start a direct command sentence.',
              'To waters': 'Infinitive with -s is ungrammatical.',
            },
            langkah: [
              'Imperative sentences in Procedure texts begin directly with the base verb (V1).',
              'Correct word: <b>Water</b>.',
            ],
          },
          {
            tanya: 'Read: "Mount Bromo has a wide sea of sand and cool mountain air." Which text type best matches this sentence?',
            opsi: ['Descriptive text', 'Procedure text', 'Personal recount', 'Warning notice'],
            kunci: 'Descriptive text',
            jebakan: {
              'Procedure text': 'There are no instructional steps here.',
              'Personal recount': 'It uses Present Tense facts rather than past events.',
              'Warning notice': 'It does not give a prohibition or safety warning.',
            },
            langkah: [
              'It depicts characteristics of a specific landmark (Mount Bromo) using Simple Present Tense.',
              'This is a <b>Descriptive text</b>.',
            ],
          },
          {
            tanya: 'Choose the best sequence connector to conclude the final step of a recipe: "___, serve the warm soup in a clean bowl."',
            opsi: ['First', 'Before', 'Finally', 'Because'],
            kunci: 'Finally',
            jebakan: {
              First: '"First" introduces the opening step, not the last.',
              Before: '"Before" connects two clauses rather than closing the final step alone.',
              Because: '"Because" expresses reason, not sequence.',
            },
            langkah: [
              'To mark the concluding step in a sequence, use <b>Finally</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Narrative, Report Texts & Passive Voice',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Narrative text follows Orientation → Complication → Resolution and often teaches a moral value.',
          'Report text presents general factual information about a whole class of objects, animals, or natural phenomena.',
          'Passive Voice focuses on the receiver of an action using be + Past Participle (V3).',
        ],
        tips: 'Check whether the subject performs the action (active) or receives the action (passive: be + V3).',
        soal: [
          {
            tanya: 'Which part of a Narrative text introduces the main problem or conflict faced by the characters?',
            opsi: ['Orientation', 'Complication', 'Resolution', 'Identification'],
            kunci: 'Complication',
            jebakan: {
              Orientation: 'Orientation introduces characters, setting, and time.',
              Resolution: 'Resolution shows how the conflict is solved.',
              Identification: 'Identification belongs to Descriptive text.',
            },
            langkah: [
              'Conflict rises and challenges the characters in the <b>Complication</b> stage.',
            ],
          },
          {
            tanya: 'Choose the correct Passive Voice sentence in Simple Past Tense: "The batik cloth ___ by skilled artisans last week."',
            opsi: ['was painted', 'is painting', 'painted', 'were paint'],
            kunci: 'was painted',
            jebakan: {
              'is painting': 'Active present continuous; cloth cannot paint by itself.',
              painted: 'Active past verb does not fit "by skilled artisans".',
              'were paint': 'Singular "cloth" takes "was" and needs V3 "painted".',
            },
            langkah: [
              'Singular subject + past marker "last week" + passive form → was + V3.',
              'Correct answer: <b>was painted</b>.',
            ],
          },
          {
            tanya: 'Which sentence is most appropriate for a scientific Report text about Komodo dragons?',
            opsi: [
              'Komodo dragons are the largest living lizards on Earth.',
              'Yesterday, a Komodo dragon chased my cousin in a dream.',
              'Please feed the Komodo dragon twice a day.',
              'Once upon a time, a tiny lizard wished to fly.',
            ],
            kunci: 'Komodo dragons are the largest living lizards on Earth.',
            jebakan: {
              'Yesterday, a Komodo dragon chased my cousin in a dream.': 'Personal anecdote, not a factual report.',
              'Please feed the Komodo dragon twice a day.': 'Instructional imperative sentence.',
              'Once upon a time, a tiny lizard wished to fly.': 'Fairy-tale opening for Narrative text.',
            },
            langkah: [
              'Report texts state general objective facts using Simple Present Tense.',
              'Thus <b>Komodo dragons are the largest living lizards on Earth.</b> is accurate.',
            ],
          },
          {
            tanya: 'Complete the conjunction: "Rina studied consistently every evening, ___ she felt confident during the final exam."',
            opsi: ['although', 'so', 'unless', 'while'],
            kunci: 'so',
            jebakan: {
              although: '"Although" introduces contrast, not a logical result.',
              unless: '"Unless" means "except if".',
              while: '"While" indicates simultaneous time or contrast.',
            },
            langkah: [
              'Feeling confident is the logical result of studying consistently.',
              'The cause-effect conjunction is <b>so</b>.',
            ],
          },
          {
            tanya: 'Read: "If plastic waste is recycled properly, marine habitats will stay cleaner." What conditional type is this sentence?',
            opsi: ['Zero conditional', 'First conditional', 'Second conditional', 'Third conditional'],
            kunci: 'First conditional',
            jebakan: {
              'Zero conditional': 'Zero conditional uses Simple Present in both clauses without "will".',
              'Second conditional': 'Second conditional uses Past Simple + would + V1.',
              'Third conditional': 'Third conditional uses Past Perfect + would have + V3.',
            },
            langkah: [
              'Pattern "If + Simple Present, ... will + base verb" expresses a real future possibility.',
              'This is the <b>First conditional</b>.',
            ],
          },
        ],
      },
    ],
  },
  'pendidikan-pancasila': {
    nama: 'Pendidikan Pancasila',
    lab: 'blok',
    bab: [
      {
        judul: 'Nilai & Lambang Pancasila Sehari-hari',
        minKelas: 2,
        maxKelas: 6,
        ringkas: [
          'Sila 1 (Bintang): beriman dan menghormati kebebasan beribadah.',
          'Sila 2 (Rantai): bersikap adil, santun, dan peduli kepada sesama manusia.',
          'Sila 3 (Pohon Beringin): menjaga persatuan dan bangga pada Indonesia.',
          'Sila 4 (Kepala Banteng): mengutamakan musyawarah untuk mufakat.',
          'Sila 5 (Padi dan Kapas): bersikap adil dan menghargai hak semua orang.',
        ],
        tips: 'Hubungkan setiap sila dengan satu perbuatan nyata yang bisa kamu lakukan hari ini di sekolah.',
        soal: [
          {
            tanya: 'Memilih ketua kelas bersama-sama melalui diskusi mencerminkan pengamalan sila ke-....',
            opsi: ['kedua', 'ketiga', 'keempat', 'kelima'],
            kunci: 'keempat',
            jebakan: {
              kedua: 'Sila kedua berfokus pada nilai kemanusiaan dan empati.',
              ketiga: 'Sila ketiga berfokus pada persatuan dan cinta tanah air.',
              kelima: 'Sila kelima berfokus pada keadilan sosial bagi seluruh rakyat.',
            },
            langkah: [
              'Berdiskusi untuk mencapai keputusan bersama disebut musyawarah.',
              'Musyawarah merupakan inti sila <b>keempat</b>.',
            ],
          },
          {
            tanya: 'Lambang sila kedua Pancasila pada perisai Garuda Pancasila adalah ....',
            opsi: ['bintang emas', 'kepala banteng', 'pohon beringin', 'rantai emas'],
            kunci: 'rantai emas',
            jebakan: {
              'bintang emas': 'Bintang emas melambangkan sila pertama.',
              'kepala banteng': 'Kepala banteng melambangkan sila keempat.',
              'pohon beringin': 'Pohon beringin melambangkan sila ketiga.',
            },
            langkah: [
              'Mata rantai persegi dan lingkaran melambangkan hubungan manusia yang saling membantu.',
              'Lambang sila kedua adalah <b>rantai emas</b>.',
            ],
          },
          {
            tanya: 'Ketika temanmu yang berbeda agama sedang beribadah, sikap yang mencerminkan sila pertama Pancasila adalah ....',
            opsi: [
              'menjaga ketenangan dan menghormati waktu ibadahnya',
              'mengajaknya bermain saat ia sedang berdoa',
              'membuat kegaduhan di dekat tempat ibadah',
              'memintanya mengikuti cara ibadah kita saja',
            ],
            kunci: 'menjaga ketenangan dan menghormati waktu ibadahnya',
            jebakan: {
              'mengajaknya bermain saat ia sedang berdoa': 'Tunggu hingga teman selesai beribadah terlebih dahulu.',
              'membuat kegaduhan di dekat tempat ibadah': 'Kegaduhan mengganggu kekhusyukan ibadah orang lain.',
              'memintanya mengikuti cara ibadah kita saja': 'Setiap warga berhak menjalankan ibadah sesuai keyakinannya.',
            },
            langkah: [
              'Sila pertama mengajarkan toleransi antarumat beragama.',
              'Sikap terbaik adalah <b>menjaga ketenangan dan menghormati waktu ibadahnya</b>.',
            ],
          },
          {
            tanya: 'Di kelas terjadi bencana banjir di rumah salah satu teman. Seluruh siswa menyisihkan sebagian uang saku secara sukarela untuk membantu. Sikap ini paling erat mencerminkan sila ....',
            opsi: ['keempat', 'kedua', 'kelima', 'pertama'],
            kunci: 'kedua',
            jebakan: {
              keempat: 'Sila keempat menonjolkan musyawarah mufakat.',
              kelima: 'Meskipun ada unsur kepedulian sosial, aksi menolong sesama yang terkena musibah adalah inti kemanusiaan pada sila kedua.',
              pertama: 'Sila pertama menonjolkan ketuhanan dan ibadah.',
            },
            langkah: [
              'Kepedulian dan solidaritas membantu sesama yang tertimpa musibah adalah nilai Kemanusiaan yang Adil dan Beradab.',
              'Hal itu mencerminkan sila <b>kedua</b>.',
            ],
          },
          {
            tanya: 'Pengurus kelas membagi tugas piket secara merata tanpa membedakan teman dekat atau bukan. Tindakan tersebut mencerminkan sila ....',
            opsi: ['kelima', 'ketiga', 'kedua', 'pertama'],
            kunci: 'kelima',
            jebakan: {
              ketiga: 'Sila ketiga menekankan persatuan dalam keberagaman.',
              kedua: 'Pembagian beban dan hak yang adil tanpa pilih kasih adalah ciri khusus sila kelima.',
              pertama: 'Sila pertama berfokus pada ketuhanan.',
            },
            langkah: [
              'Berlaku adil dalam membagi hak dan kewajiban di kelompok adalah nilai Keadilan Sosial.',
              'Sikap tersebut mencerminkan sila <b>kelima</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Hak, Kewajiban & Norma di Masyarakat',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Kewajiban adalah hal yang harus dilaksanakan dengan penuh tanggung jawab, sedangkan hak adalah hal yang layak diterima.',
          'Hak dan kewajiban berjalan seimbang: laksanakan kewajiban sambil tetap menghormati hak orang lain.',
          'Norma (agama, kesusilaan, kesopanan, dan hukum) menjaga ketertiban hidup bermasyarakat.',
        ],
        tips: 'Sebelum menuntut hakmu, periksa apakah kewajibanmu sudah dijalankan dengan baik.',
        soal: [
          {
            tanya: 'Di antara pernyataan berikut, manakah yang merupakan kewajiban siswa di sekolah?',
            opsi: [
              'Mendapat penjelasan materi dari guru',
              'Mendapat rapor hasil belajar',
              'Mengikuti pelajaran dengan tertib',
              'Menggunakan ruang perpustakaan',
            ],
            kunci: 'Mengikuti pelajaran dengan tertib',
            jebakan: {
              'Mendapat penjelasan materi dari guru': 'Mendapat pembelajaran adalah hak siswa.',
              'Mendapat rapor hasil belajar': 'Menerima nilai rapor adalah hak setelah menyelesaikan tugas belajar.',
              'Menggunakan ruang perpustakaan': 'Memanfaatkan fasilitas sekolah adalah hak siswa.',
            },
            langkah: [
              'Kewajiban adalah tanggung jawab yang harus dilaksanakan siswa.',
              'Jadi jawabannya adalah <b>Mengikuti pelajaran dengan tertib</b>.',
            ],
          },
          {
            tanya: 'Pengendara sepeda motor wajib memakai helm dan berhenti saat lampu lalu lintas berwarna merah. Aturan tersebut termasuk norma ....',
            opsi: ['agama', 'hukum', 'kesopanan', 'kesusilaan'],
            kunci: 'hukum',
            jebakan: {
              agama: 'Norma agama bersumber dari ajaran kitab suci.',
              kesopanan: 'Norma kesopanan mengatur tata krama pergaulan sehari-hari.',
              kesusilaan: 'Norma kesusilaan bersumber dari hati nurani manusia.',
            },
            langkah: [
              'Peraturan lalu lintas ditetapkan secara resmi oleh negara dan memiliki sanksi tegas.',
              'Aturan ini termasuk norma <b>hukum</b>.',
            ],
          },
          {
            tanya: 'Seseorang merasa bersalah dan segera mengembalikan dompet yang ditemukannya di jalan kepada pemiliknya. Perbuatan tersebut didorong oleh norma ....',
            opsi: ['hukum', 'kesopanan', 'kesusilaan', 'mode'],
            kunci: 'kesusilaan',
            jebakan: {
              hukum: 'Dorongan kejujuran yang muncul dari rasa bersalah dalam diri adalah hati nurani.',
              kesopanan: 'Norma kesopanan terkait tata krama seperti cara berbicara atau berpakaian.',
              mode: 'Mode bukan termasuk empat norma masyarakat.',
            },
            langkah: [
              'Norma yang bersumber dari suara hati nurani tentang baik dan buruk adalah norma <b>kesusilaan</b>.',
            ],
          },
          {
            tanya: 'Dika ingin bermain musik dengan suara sangat keras pada pukul 22.00 di rumah yang berdempetan dengan tetangga. Pertimbangan paling bijak terkait hak dan kewajiban adalah ....',
            opsi: [
              'mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga',
              'tetap memutar keras karena itu dilakukan di dalam kamarnya sendiri',
              'meminta semua tetangga pindah jika merasa terganggu',
              'membuka semua jendela agar suara terdengar sampai ujung jalan',
            ],
            kunci: 'mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga',
            jebakan: {
              'tetap memutar keras karena itu dilakukan di dalam kamarnya sendiri': 'Hak pribadi dibatasi oleh hak ketenangan orang lain.',
              'meminta semua tetangga pindah jika merasa terganggu': 'Tindakan tersebut tidak adil dan melanggar kerukunan warga.',
              'membuka semua jendela agar suara terdengar sampai ujung jalan': 'Justru memperbesar gangguan pada jam istirahat.',
            },
            langkah: [
              'Hak menikmati musik harus dijalankan tanpa melanggar hak tetangga untuk beristirahat.',
              'Pilihan terbaik: <b>mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga</b>.',
            ],
          },
          {
            tanya: 'Mengucapkan "permisi" saat berjalan melewati orang yang lebih tua merupakan penerapan norma ....',
            opsi: ['agama', 'hukum', 'kesopanan', 'lalu lintas'],
            kunci: 'kesopanan',
            jebakan: {
              agama: 'Norma agama mengatur ibadah dan perintah Tuhan.',
              hukum: 'Tidak ada sanksi pidana untuk kata permisi.',
              'lalu lintas': 'Bukan merupakan kategori empat norma dasar.',
            },
            langkah: [
              'Tata krama berbicara dan bersikap santun di pergaulan merupakan norma <b>kesopanan</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bhinneka Tunggal Ika & Keragaman Nusantara',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Semboyan Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu jua.',
          'Indonesia kaya akan rumah adat (Rumah Gadang, Tongkonan, Honai, Joglo, Betang), bahasa daerah, tarian, dan kuliner.',
          'Keragaman budaya adalah kekayaan bangsa yang harus saling dihormati dan dilestarikan.',
        ],
        tips: 'Kunjungi dunia Nusantara dengan kostum Penjelajah Nusantara untuk mengenal 5 rumah adat Indonesia.',
        soal: [
          {
            tanya: 'Arti semboyan negara "Bhinneka Tunggal Ika" adalah ....',
            opsi: [
              'berbeda-beda tetapi tetap satu jua',
              'bersatu hanya dengan teman sedaerah',
              'memiliki satu bahasa daerah saja',
              'seragam dalam seluruh adat istiadat',
            ],
            kunci: 'berbeda-beda tetapi tetap satu jua',
            jebakan: {
              'bersatu hanya dengan teman sedaerah': 'Persatuan Indonesia mencakup seluruh suku dan daerah.',
              'memiliki satu bahasa daerah saja': 'Indonesia memiliki ratusan bahasa daerah dengan bahasa persatuan bahasa Indonesia.',
              'seragam dalam seluruh adat istiadat': 'Semboyan ini justru menghargai keberagaman adat.',
            },
            langkah: [
              'Bhinneka Tunggal Ika bermakna <b>berbeda-beda tetapi tetap satu jua</b>.',
            ],
          },
          {
            tanya: 'Pasangan rumah adat dan daerah asalnya yang tepat adalah ....',
            opsi: [
              'Honai – Jawa Tengah',
              'Joglo – Pegunungan Papua',
              'Rumah Gadang – Sumatera Barat',
              'Tongkonan – Kalimantan Tengah',
            ],
            kunci: 'Rumah Gadang – Sumatera Barat',
            jebakan: {
              'Honai – Jawa Tengah': 'Honai berasal dari Pegunungan Papua.',
              'Joglo – Pegunungan Papua': 'Joglo berasal dari Jawa.',
              'Tongkonan – Kalimantan Tengah': 'Tongkonan berasal dari Toraja, Sulawesi Selatan.',
            },
            langkah: [
              'Rumah adat beratap gonjong dari Sumatera Barat adalah <b>Rumah Gadang</b>.',
            ],
          },
          {
            tanya: 'Di sekolahmu ada siswa pindahan yang logat bicaranya berbeda dengan kebanyakan teman sekelas. Sikap yang paling tepat adalah ....',
            opsi: [
              'menghargai logatnya dan berteman dengan ramah',
              'menirukan logatnya untuk bahan tertawaan',
              'memintanya diam sepanjang jam istirahat',
              'menghindari kerja kelompok bersamanya',
            ],
            kunci: 'menghargai logatnya dan berteman dengan ramah',
            jebakan: {
              'menirukan logatnya untuk bahan tertawaan': 'Mengejek logat termasuk perundungan yang memecah persatuan.',
              'memintanya diam sepanjang jam istirahat': 'Setiap siswa berhak berbicara dan diterima di kelas.',
              'menghindari kerja kelompok bersamanya': 'Perbedaan daerah tidak boleh menghalangi kerja sama.',
            },
            langkah: [
              'Keragaman logat adalah kekayaan budaya Nusantara.',
              'Sikap yang tepat adalah <b>menghargai logatnya dan berteman dengan ramah</b>.',
            ],
          },
          {
            tanya: 'Bahasa yang berperan sebagai alat pemersatu ketika masyarakat dari berbagai suku di Indonesia saling berkomunikasi adalah ....',
            opsi: [
              'bahasa asing',
              'bahasa daerah masing-masing saja',
              'bahasa Indonesia',
              'bahasa isyarat rahasia',
            ],
            kunci: 'bahasa Indonesia',
            jebakan: {
              'bahasa asing': 'Bahasa asing dipakai untuk pergaulan internasional, bukan bahasa persatuan nasional.',
              'bahasa daerah masing-masing saja': 'Bahasa daerah dilestarikan, tetapi antarsuku memerlukan bahasa bersama.',
              'bahasa isyarat rahasia': 'Komunikasi antardaerah membutuhkan bahasa resmi yang dipahami semua warga.',
            },
            langkah: [
              'Sesuai Sumpah Pemuda 1928, bahasa persatuan bangsa adalah <b>bahasa Indonesia</b>.',
            ],
          },
          {
            tanya: 'Sekolah mengadakan pekan budaya Nusantara. Contoh tindakan nyata pelajar untuk melestarikan budaya daerah adalah ....',
            opsi: [
              'mempelajari lagu atau tarian daerah dengan rasa bangga',
              'menganggap budaya daerah lain lebih rendah',
              'menolak tampil jika bukan budaya modern',
              'melupakan bahasa ibu di lingkungan keluarga',
            ],
            kunci: 'mempelajari lagu atau tarian daerah dengan rasa bangga',
            jebakan: {
              'menganggap budaya daerah lain lebih rendah': 'Semua budaya daerah memiliki nilai luhur yang setara.',
              'menolak tampil jika bukan budaya modern': 'Budaya daerah perlu terus dikenalkan kepada generasi muda.',
              'melupakan bahasa ibu di lingkungan keluarga': 'Bahasa daerah tetap perlu dijaga bersama bahasa Indonesia.',
            },
            langkah: [
              'Pelestarian dimulai dari mengenal dan mempraktikkannya dengan bangga.',
              'Tindakan nyatanya adalah <b>mempelajari lagu atau tarian daerah dengan rasa bangga</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Musyawarah, Gotong Royong & Peduli Lingkungan',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Musyawarah bertujuan mencari mufakat dengan menghargai semua pendapat peserta.',
          'Jika hasil musyawarah berbeda dengan usulan kita, kita tetap menerima dan melaksanakannya dengan lapang dada.',
          'Gotong royong meringankan pekerjaan berat sekaligus mempererat kebersamaan warga.',
        ],
        tips: 'Saat berdiskusi kelompok, dengarkan gagasan teman sampai selesai sebelum memberi tanggapan.',
        soal: [
          {
            tanya: 'Dalam musyawarah menentukan tujuan karya wisata, usulan kelas memilih kebun raya, sedangkan kamu mengusulkan pantai. Sikap yang paling bijak adalah ....',
            opsi: [
              'menerima keputusan bersama dan ikut menyukseskan kegiatan',
              'membujuk teman lain agar membatalkan kesepakatan',
              'meninggalkan ruang diskusi sambil marah',
              'menyalahkan ketua kelas atas hasil musyawarah',
            ],
            kunci: 'menerima keputusan bersama dan ikut menyukseskan kegiatan',
            jebakan: {
              'membujuk teman lain agar membatalkan kesepakatan': 'Kesepakatan musyawarah harus dihormati bersama.',
              'meninggalkan ruang diskusi sambil marah': 'Sikap emosional merusak suasana kebersamaan.',
              'menyalahkan ketua kelas atas hasil musyawarah': 'Keputusan musyawarah adalah keputusan seluruh peserta.',
            },
            langkah: [
              'Prinsip musyawarah adalah lapang dada terhadap hasil mufakat.',
              'Sikap yang bijak adalah <b>menerima keputusan bersama dan ikut menyukseskan kegiatan</b>.',
            ],
          },
          {
            tanya: 'Manfaat utama gotong royong saat membersihkan taman sekolah bersama seluruh kelas adalah ....',
            opsi: [
              'pekerjaan cepat selesai dan rasa kebersamaan makin erat',
              'hanya beberapa siswa yang kelelahan bekerja',
              'taman menjadi sepi dari kegiatan siswa',
              'setiap siswa bisa menghindari tanggung jawabnya',
            ],
            kunci: 'pekerjaan cepat selesai dan rasa kebersamaan makin erat',
            jebakan: {
              'hanya beberapa siswa yang kelelahan bekerja': 'Gotong royong justru membagi beban secara merata.',
              'taman menjadi sepi dari kegiatan siswa': 'Taman yang bersih justru nyaman digunakan bersama.',
              'setiap siswa bisa menghindari tanggung jawabnya': 'Gotong royong melatih tanggung jawab bersama.',
            },
            langkah: [
              'Bekerja bersama membuat tugas berat menjadi ringan sekaligus menumbuhkan persaudaraan.',
              'Manfaatnya adalah <b>pekerjaan cepat selesai dan rasa kebersamaan makin erat</b>.',
            ],
          },
          {
            tanya: 'Jika dalam musyawarah belum tercapai kata sepakat setelah diskusi panjang, cara penyelesaian demokratis yang dapat ditempuh adalah ....',
            opsi: [
              'pemungutan suara terbanyak (voting) secara jujur',
              'menyerahkan keputusan hanya kepada peserta terkuat',
              'menghentikan musyawarah tanpa mencari solusi',
              'membiarkan semua peserta bertengkar sendiri',
            ],
            kunci: 'pemungutan suara terbanyak (voting) secara jujur',
            jebakan: {
              'menyerahkan keputusan hanya kepada peserta terkuat': 'Keputusan demokratis tidak ditentukan oleh kekuatan fisik atau paksaan.',
              'menghentikan musyawarah tanpa mencari solusi': 'Masalah bersama tetap memerlukan keputusan.',
              'membiarkan semua peserta bertengkar sendiri': 'Pertengkaran merusak persatuan.',
            },
            langkah: [
              'Jika mufakat belum tercapai, mekanisme demokratis berikutnya adalah <b>pemungutan suara terbanyak (voting) secara jujur</b>.',
            ],
          },
          {
            tanya: 'Kamu melihat keran air di tempat cuci tangan sekolah masih mengalir deras padahal tidak ada yang memakainya. Tindakan tanggung jawab yang tepat adalah ....',
            opsi: [
              'segera menutup keran air hingga rapat',
              'membiarkannya karena bukan kamu yang membuka',
              'memotretnya saja lalu pergi bermain',
              'menunggu petugas kebersihan datang sore nanti',
            ],
            kunci: 'segera menutup keran air hingga rapat',
            jebakan: {
              'membiarkannya karena bukan kamu yang membuka': 'Menjaga fasilitas umum dan menghemat air adalah tanggung jawab bersama.',
              'memotretnya saja lalu pergi bermain': 'Air bersih akan terus terbuang sia-sia.',
              'menunggu petugas kebersihan datang sore nanti': 'Tindakan sederhana bisa langsung dilakukan saat itu juga.',
            },
            langkah: [
              'Kepedulian lingkungan dimulai dari tindakan langsung menghemat sumber daya.',
              'Langkah terbaik adalah <b>segera menutup keran air hingga rapat</b>.',
            ],
          },
          {
            tanya: 'Salah satu etika penting saat menyampaikan pendapat dalam diskusi kelompok adalah ....',
            opsi: [
              'mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas',
              'memotong pembicaraan teman ketika tidak setuju',
              'meninggikan suara agar pendapat lain tidak terdengar',
              'meremehkan ide teman yang berbeda pendapat',
            ],
            kunci: 'mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas',
            jebakan: {
              'memotong pembicaraan teman ketika tidak setuju': 'Dengarkan teman sampai selesai sebelum menanggapi.',
              'meninggikan suara agar pendapat lain tidak terdengar': 'Kualitas gagasan ditentukan oleh alasan, bukan kerasnya suara.',
              'meremehkan ide teman yang berbeda pendapat': 'Setiap peserta berhak dihormati gagasannya.',
            },
            langkah: [
              'Diskusi yang sehat mengutamakan kesantunan, giliran bicara, dan argumen yang masuk akal.',
              'Etika yang tepat adalah <b>mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Sejarah Pancasila, Norma & UUD NRI 1945',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Pancasila disahkan sebagai dasar negara pada 18 Agustus 1945 oleh PPKI bersamaan dengan UUD NRI Tahun 1945.',
          'Norma dalam masyarakat meliputi norma agama, kesusilaan, kesopanan, dan norma hukum yang bersifat memaksa.',
          'UUD NRI Tahun 1945 merupakan hukum dasar tertulis tertinggi dalam tata urutan peraturan perundang-undangan Indonesia.',
        ],
        tips: 'Bedakan sumber dan sanksi tiap norma: norma hukum bersumber dari negara dengan sanksi tegas mengikat.',
        soal: [
          {
            tanya: 'Lembaga yang mengesahkan UUD NRI Tahun 1945 dan menetapkan Pancasila sebagai dasar negara pada 18 Agustus 1945 adalah ....',
            opsi: ['BPUPKI', 'PPKI', 'MPR', 'Komite Nasional'],
            kunci: 'PPKI',
            jebakan: {
              BPUPKI: 'BPUPKI bertugas merancang dan menyelidiki persiapan kemerdekaan sebelum proklamasi.',
              MPR: 'MPR belum terbentuk pada 18 Agustus 1945.',
              'Komite Nasional': 'KNIP dibentuk untuk membantu presiden setelah pengesahan UUD.',
            },
            langkah: [
              'Sidang pertama <b>PPKI</b> pada 18 Agustus 1945 mengesahkan UUD NRI 1945 serta memilih Presiden dan Wakil Presiden.',
            ],
          },
          {
            tanya: 'Peraturan lalu lintas seperti wajib memakai helm dan berhenti saat lampu merah termasuk contoh norma ....',
            opsi: ['Norma kesopanan', 'Norma kesusilaan', 'Norma hukum', 'Norma kebiasaan'],
            kunci: 'Norma hukum',
            jebakan: {
              'Norma kesopanan': 'Norma kesopanan berasal dari pergaulan masyarakat dengan sanksi teguran/celaan.',
              'Norma kesusilaan': 'Norma kesusilaan bersumber dari hati nurani manusia.',
              'Norma kebiasaan': 'Aturan lalu lintas ditetapkan secara resmi oleh negara dalam undang-undang.',
            },
            langkah: [
              'Aturan tertulis dari lembaga resmi negara dengan sanksi tegas (tilang/denda) termasuk <b>Norma hukum</b>.',
            ],
          },
          {
            tanya: 'Kedudukan Pembukaan UUD NRI Tahun 1945 dalam sistem hukum Indonesia adalah sebagai ....',
            opsi: [
              'Peraturan daerah sementara',
              'Pokok kaidah negara yang fundamental',
              'Surat edaran kementerian',
              'Aturan tata tertib sekolah',
            ],
            kunci: 'Pokok kaidah negara yang fundamental',
            jebakan: {
              'Peraturan daerah sementara': 'Pembukaan UUD berlaku secara nasional dan tetap.',
              'Surat edaran kementerian': 'Surat edaran berada jauh di bawah kedudukan konstitusi.',
              'Aturan tata tertib sekolah': 'Tata tertib sekolah hanya berlaku di lingkungan satuan pendidikan.',
            },
            langkah: [
              'Pembukaan UUD NRI 1945 memuat dasar negara Pancasila dan tujuan nasional sehingga menjadi <b>Pokok kaidah negara yang fundamental</b>.',
            ],
          },
          {
            tanya: 'Semangat para pendiri bangsa saat menyepakati rumusan sila pertama Pancasila pada 18 Agustus 1945 mencerminkan nilai utama ....',
            opsi: [
              'Mengutamakan kepentingan golongan sendiri',
              'Persatuan dan kerelaan berkorban demi keutuhan bangsa',
              'Menolak dialog lintas daerah',
              'Memaksakan kehendak mayoritas tanpa musyawarah',
            ],
            kunci: 'Persatuan dan kerelaan berkorban demi keutuhan bangsa',
            jebakan: {
              'Mengutamakan kepentingan golongan sendiri': 'Justru kebalikannya; mereka mengesampingkan ego kelompok.',
              'Menolak dialog lintas daerah': 'Kesepakatan lahir berkat musyawarah terbuka antartokoh bangsa.',
              'Memaksakan kehendak mayoritas tanpa musyawarah': 'Keputusan dicapai secara mufakat demi persatuan Nusantara.',
            },
            langkah: [
              'Para tokoh bangsa mendahulukan <b>Persatuan dan kerelaan berkorban demi keutuhan bangsa</b>.',
            ],
          },
          {
            tanya: 'Fungsi utama Pancasila sebagai pandangan hidup bangsa Indonesia bagi pelajar SMP dalam keseharian adalah ....',
            opsi: [
              'Menjadi pedoman bersikap, bertutur, dan mengambil keputusan etis',
              'Hanya dihafal saat upacara bendera saja',
              'Menggantikan seluruh mata pelajaran sains',
              'Membatasi kerja sama antarwarga',
            ],
            kunci: 'Menjadi pedoman bersikap, bertutur, dan mengambil keputusan etis',
            jebakan: {
              'Hanya dihafal saat upacara bendera saja': 'Pandangan hidup harus diamalkan dalam tindakan nyata.',
              'Menggantikan seluruh mata pelajaran sains': 'Pancasila justru menjadi landasan etika dalam mengamalkan ilmu.',
              'Membatasi kerja sama antarwarga': 'Pancasila mendorong gotong royong dan persatuan.',
            },
            langkah: [
              'Sebagai pandangan hidup, Pancasila berfungsi <b>Menjadi pedoman bersikap, bertutur, dan mengambil keputusan etis</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Keberagaman, Demokrasi & Bela Negara',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Bhinneka Tunggal Ika menegaskan bahwa keragaman suku, agama, ras, dan antargolongan adalah kekayaan yang mempersatukan bangsa.',
          'Demokrasi Pancasila mengutamakan musyawarah mufakat yang adil, transparan, dan menghormati hak setiap warga.',
          'Bela negara bagi pelajar diwujudkan secara nonfisik melalui prestasi belajar, menjaga ruang digital sehat, dan mencintai produk lokal.',
        ],
        tips: 'Cari solusi yang menjunjung persatuan, keadilan, dan partisipasi bertanggung jawab.',
        soal: [
          {
            tanya: 'Saat pemilihan ketua OSIS di sekolah, sikap demokratis yang mencerminkan sila keempat Pancasila adalah ....',
            opsi: [
              'Menyebarkan rumor negatif tentang kandidat lain',
              'Memilih secara jujur, menghargai hasil, dan mendukung program terpilih',
              'Memaksa teman memilih calon yang sama',
              'Tidak peduli terhadap kegiatan sekolah setelah pemilihan',
            ],
            kunci: 'Memilih secara jujur, menghargai hasil, dan mendukung program terpilih',
            jebakan: {
              'Menyebarkan rumor negatif tentang kandidat lain': 'Fitnah merusak demokrasi dan persatuan sekolah.',
              'Memaksa teman memilih calon yang sama': 'Setiap siswa memiliki hak memilih secara bebas.',
              'Tidak peduli terhadap kegiatan sekolah setelah pemilihan': 'Demokrasi menuntut kolaborasi setelah pemilihan usai.',
            },
            langkah: [
              'Budaya demokrasi Pancasila diwujudkan dengan <b>Memilih secara jujur, menghargai hasil, dan mendukung program terpilih</b>.',
            ],
          },
          {
            tanya: 'Bentuk nyata bela negara nonfisik yang paling relevan dilakukan pelajar SMP di era digital adalah ....',
            opsi: [
              'Memeriksa kebenaran informasi sebelum membagikan berita agar bebas hoaks',
              'Mengabaikan pelajaran demi bermain gim sepanjang malam',
              'Mengejek budaya daerah lain di kolom komentar',
              'Menggunakan karya orang lain tanpa izin',
            ],
            kunci: 'Memeriksa kebenaran informasi sebelum membagikan berita agar bebas hoaks',
            jebakan: {
              'Mengabaikan pelajaran demi bermain gim sepanjang malam': 'Merugikan diri sendiri dan tidak mencerminkan tanggung jawab pelajar.',
              'Mengejek budaya daerah lain di kolom komentar': 'Memicu perpecahan antargolongan.',
              'Menggunakan karya orang lain tanpa izin': 'Melanggar etika dan hak cipta.',
            },
            langkah: [
              'Menjaga ketahanan informasi dan ruang publik sehat dengan <b>Memeriksa kebenaran informasi sebelum membagikan berita agar bebas hoaks</b> adalah wujud bela negara modern.',
            ],
          },
          {
            tanya: 'Sikap etnosentrisme yang menganggap budaya kelompok sendiri paling unggul perlu dihindari karena dapat menyebabkan ....',
            opsi: [
              'Pertukaran kesenian semakin harmonis',
              'Prasangka dan konflik antarkelompok masyarakat',
              'Meningkatnya rasa saling menghormati',
              'Bertambahnya kegiatan gotong royong',
            ],
            kunci: 'Prasangka dan konflik antarkelompok masyarakat',
            jebakan: {
              'Pertukaran kesenian semakin harmonis': 'Harmoni lahir dari sikap saling menghargai, bukan merasa paling unggul.',
              'Meningkatnya rasa saling menghormati': 'Etnosentrisme justru menurunkan empati terhadap budaya lain.',
              'Bertambahnya kegiatan gotong royong': 'Merendahkan kelompok lain menghambat kerja sama.',
            },
            langkah: [
              'Menganggap kelompok sendiri paling benar memicu <b>Prasangka dan konflik antarkelompok masyarakat</b>.',
            ],
          },
          {
            tanya: 'Salah satu peran penting otonomi daerah dalam kerangka Negara Kesatuan Republik Indonesia (NKRI) adalah ....',
            opsi: [
              'Memisahkan daerah dari pemerintahan pusat',
              'Mempercepat pelayanan publik sesuai kebutuhan potensi lokal',
              'Menghapus konstitusi nasional di daerah',
              'Melarang warga antarprovinsi saling berkunjung',
            ],
            kunci: 'Mempercepat pelayanan publik sesuai kebutuhan potensi lokal',
            jebakan: {
              'Memisahkan daerah dari pemerintahan pusat': 'Otonomi daerah tetap berada dalam satu kesatuan NKRI.',
              'Menghapus konstitusi nasional di daerah': 'Semua peraturan daerah wajib selaras dengan UUD NRI 1945.',
              'Melarang warga antarprovinsi saling berkunjung': 'Warga Indonesia bebas bergerak dan bekerja di seluruh wilayah NKRI.',
            },
            langkah: [
              'Otonomi daerah memberi kewenangan terukur untuk <b>Mempercepat pelayanan publik sesuai kebutuhan potensi lokal</b>.',
            ],
          },
          {
            tanya: 'Ketika melihat teman berkebutuhan khusus kesulitan melewati lorong kelas yang terhalang kursi, tindakan berkeadilan sosial adalah ....',
            opsi: [
              'Menyingkirkan kursi agar jalur akses lancar dan membantunya dengan ramah',
              'Membiarkannya mencari jalan sendiri sambil menertawakan',
              'Menambah kursi lagi di depan pintu',
              'Menyalahkannya karena berjalan pelan',
            ],
            kunci: 'Menyingkirkan kursi agar jalur akses lancar dan membantunya dengan ramah',
            jebakan: {
              'Membiarkannya mencari jalan sendiri sambil menertawakan': 'Bertentangan dengan kemanusiaan dan keadilan sosial.',
              'Menambah kursi lagi di depan pintu': 'Membahayakan keselamatan teman.',
              'Menyalahkannya karena berjalan pelan': 'Setiap teman berhak atas lingkungan belajar inklusif.',
            },
            langkah: [
              'Mewujudkan ruang sekolah inklusif berarti <b>Menyingkirkan kursi agar jalur akses lancar dan membantunya dengan ramah</b>.',
            ],
          },
        ],
      },
    ],
  },
};

export const slugMapel = (nama) =>
  nama
    .toLowerCase()
    .replace(/\s*\(.*\)/, '')
    .replace(/\s+/g, '-');

// Daftar lab interaktif utama (100% offline SVG/HTML)
export const LAB_LIST = [
  {
    id: 'gerhana',
    judul: 'Lab Alam',
    mapel: 'IPAS · Kelas 3–6',
    ket: 'Simulasi gerhana, jatuh bebas, dan keseimbangan rantai makanan.',
  },
  {
    id: 'pecahan',
    judul: 'Lab Pecahan',
    mapel: 'Matematika · Kelas 2–6',
    ket: 'Batang pecahan, gelas ukur, dan potong kue dengan persentase otomatis.',
  },
  {
    id: 'blok',
    judul: 'Lab Bangun',
    mapel: 'Matematika · Kelas 1–6',
    ket: 'Susun balok nilai tempat dan lipat jaring kubus serta balok.',
  },
  {
    id: 'jam',
    judul: 'Lab Jam',
    mapel: 'Matematika & Bahasa Inggris · Kelas 1–6',
    ket: 'Putar jarum jam analog untuk membaca waktu dalam bahasa Indonesia dan Inggris.',
  },
  {
    id: 'listrik',
    judul: 'Lab Listrik',
    mapel: 'IPAS · Kelas 4–6',
    ket: 'Bandingkan rangkaian seri dan paralel dengan sakelar serta lepas-pasang lampu.',
  },
  {
    id: 'magnet',
    judul: 'Lab Magnet',
    mapel: 'IPAS · Kelas 1–6',
    ket: 'Balik kutub magnet U/S dan uji 9 benda magnetis maupun nonmagnetis.',
  },
];

// FAQ spesifik Bintang Kelas (akses terbuka penuh)
export const FAQ = [
  {
    t: 'Apakah ganti kostum menghapus progres?',
    j: 'Semua nilai tetap ada. Galaksi, Laut, Rimba, Es dan Surya memakai misi yang sama. Nusantara punya 15 misi rumah adat sendiri. Pakai kembali kostum yang sudah dimiliki untuk melanjutkan peta pilihanmu.',
  },
  {
    t: 'Bagaimana cara membuka kostum?',
    j: 'Dapatkan bintang dari misi atau latihan. Ketuk Kostum, pilih tampilan, lalu cek sisa saldo sebelum menekan Tukar & pakai. Koleksi hanya tersimpan di perangkat ini.',
  },
  {
    t: 'Mengapa ada dua jumlah bintang?',
    j: 'Tiga bintang di bawah setiap tujuan menandai tiga misi. Saldo di atas menunjukkan bintang yang bisa ditukar. Menukar kostum tidak mengubah nilai rapor. Mengulang latihan menambah saldo hanya jika rekor bintang meningkat.',
  },
  {
    t: 'Mengapa beberapa misi sudah selesai saat kelas diganti?',
    j: 'Misi pengantar dipakai bersama dalam empat kelompok, yaitu PAUD dan TK, SD 1–3, SD 4–6, serta SMP. Misi pertama Angka mengikuti kelas pilihan. Di Nusantara, misi pengenalan rumah dipakai bersama untuk semua kelas. Setiap profil memiliki progres dan koleksi sendiri. Gunakan Ganti profil untuk memilih anak yang belajar.',
  },
  {
    t: 'Apakah semua materi benar-benar terbuka gratis?',
    j: 'Ya. Seluruh kelas (PAUD, TK, SD 1–6, SMP 7–9), semua bab, lab interaktif, dan latihan soal pada aplikasi ini dapat langsung dibuka tanpa biaya dan tanpa akun.',
  },
  {
    t: 'Bagaimana cara menyimpan progres belajar anak?',
    j: 'Nilai terbaik dan bintang tersimpan di perangkat ini setelah latihan selesai. Buka Progres untuk melihat atau menghapus hasil. Pindahkan progres dengan menu cadangan di Profil.',
  },
  {
    t: 'Apakah perlu mendaftar atau memasukkan email?',
    j: 'Tidak perlu. Nama panggilan dan kelas bisa diatur lewat Profil. Orang tua bisa menambahkan profil untuk setiap anak. Semua data belajar tersimpan di perangkat ini.',
  },
  {
    t: 'Bagaimana jika jawabanku belum tepat?',
    j: 'Koko memberi petunjuk. Kamu boleh mencoba lagi atau membuka pembahasan untuk mempelajari langkahnya.',
  },
  {
    t: 'Apa saja lab interaktif yang sudah bisa dipakai langsung?',
    j: 'Tersedia 17 lab interaktif berjenjang untuk PAUD/TK, SD, dan SMP: mulai dari Campur Warna, Bentuk & Pola, Lab Magnet, Lab Jam, Lab Listrik, Lab Pecahan, Lab Bangun, hingga Asam & Basa, Gaya & Tuas, serta Lab Detektif.',
  },
  {
    t: 'Bisa dipakai lewat HP atau tablet?',
    j: 'Bisa. Tata letak responsif menyesuaikan layar ponsel, tablet, hingga desktop tanpa scroll menyamping, dengan tombol sentuh minimum 44px.',
  },
];
