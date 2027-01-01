// Bintang Kelas v2.2.0 — Bagian A: Modul Fokus Matematika (40) & IPAS / IPA (40)
// Ekspor: MODUL_PART_A_220 (Object map { [id]: modul }) & globalThis.KokoModulPartA220
// 100% teks mendalam bergaya buku teks ramah anak + inline SVG prosedural tajam (0 gambar raster baru, EYD V).
import { MODUL_VISUALS_220 } from './modulVisuals220.js';

const V220A = MODUL_VISUALS_220;

export const MODUL_PART_A_220 = {
  // A. MATEMATIKA (40 MODUL FOKUS)
  'mat-12-berhitung-10': {
    id: 'mat-12-berhitung-10',
    mapel: 'matematika',
    kelas: [1],
    judul: 'Berhitung & Mengenal Bilangan 1–10',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 12 },
    labRef: 'paud-hitung',
    keywords: ['berhitung', 'bilangan 1 sampai 10', 'lebih banyak', 'lebih sedikit', 'sahabat 10', 'pasangan bilangan', 'menghitung benda', 'urutan angka'],
    visual: {
      svg: V220A.svgNumberLine('Garis Bilangan 0 sampai 10: Lompat Maju untuk Menghitung', 0, 10, [
        { from: 0, to: 4, label: '4 kelereng', color: '#2563eb' },
        { from: 4, to: 9, label: '+ 5 kelereng lagi', color: '#0f766e' },
      ], 'Mulai dari 4 lalu melompat 5 langkah ke kanan membawa kita tepat ke angka 9'),
      caption: 'Garis bilangan membantu mata melihat urutan angka dan jarak lompatan.',
      alt: 'Garis bilangan dari 0 sampai 10 dengan busur lompatan dari 0 ke 4 lalu dari 4 ke 9.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menghitung Benda Satu per Satu dengan Tertib',
        isi: [
          'Bayangkan kamu sedang menata kelereng di atas meja. Agar tidak ada kelereng yang terlewat atau terhitung dua kali, sentuh dan geser setiap kelereng satu per satu sambil menyebut bilangannya secara berurutan: satu, dua, tiga, sampai sepuluh.',
          'Angka terakhir yang kamu ucapkan menyatakan jumlah seluruh benda dalam kelompok itu. Inilah alasan mengapa cara menunjuk yang rapi jauh lebih penting daripada sekadar menghafal urutan angka cepat-cepat.',
          'Selain menghitung, kita juga bisa membandingkan dua tumpukan benda: kelompok yang lebih panjang barisannya disebut lebih banyak, sedangkan yang lebih pendek disebut lebih sedikit. Jika barisannya persis berpasangan tanpa sisa, jumlahnya sama banyak.'
        ],
        poin: [
          'Satu benda hanya boleh disentuh dan disebut satu kali (korespondensi satu-satu).',
          'Bilangan 0 artinya kelompok itu kosong atau tidak ada benda sama sekali.',
          'Makin ke kanan pada garis bilangan (0 → 10), nilai bilangannya makin besar.',
          'Memasangkan benda dua kelompok satu lawan satu memudahkan kita melihat mana yang lebih banyak.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Sahabat 10: Pasangan Ajaib yang Jumlahnya Sepuluh',
        isi: [
          'Tangan kita memiliki 10 jari—5 di kiri dan 5 di kanan. Mengenal pasangan dua angka yang jika digabung menghasilkan 10 (disebut Sahabat 10) akan membuatmu sangat cepat berhitung hingga kelas atas nanti.'
        ],
        visual: {
          svg: V220A.svgRatioBars('Pasangan Sahabat 10 dengan Balok Satuan', [
            { label: '7 + 3 = 10', units: 7, color: '#2563eb', note: '+ 3 kotak lagi = 10' },
            { label: '6 + 4 = 10', units: 6, color: '#0f766e', note: '+ 4 kotak lagi = 10' },
            { label: '8 + 2 = 10', units: 8, color: '#d97706', note: '+ 2 kotak lagi = 10' },
          ], 'Setiap pasangan bilangan Sahabat 10 selalu melengkapi hingga tepat 10'),
          caption: 'Visual balok satuan memperlihatkan pasangan bilangan pembentuk 10.',
          alt: 'Tiga baris balok satuan menunjukkan kombinasi 7+3, 6+4, dan 8+2 yang semuanya berjumlah 10.',
        },
        poin: [
          'Pasangan Sahabat 10: (1 dan 9), (2 dan 8), (3 dan 7), (4 dan 6), serta (5 dan 5).',
          'Cobalah melipat sebagian jarimu: jumlah jari yang berdiri ditambah jari yang terlipat selalu sama dengan 10.'
        ],
        tabel: {
          headers: ['Angka Pertama', 'Pasangan Sahabat 10', 'Kalimat Penjumlahan'],
          rows: [
            ['1', '9', '1 + 9 = 10'],
            ['2', '8', '2 + 8 = 10'],
            ['3', '7', '3 + 7 = 10'],
            ['4', '6', '4 + 6 = 10'],
            ['5', '5', '5 + 5 = 10'],
          ],
        },
        rumus: [
          { label: 'Hitung Maju', teks: 'Mulai dari angka lebih besar → lanjut hitung sisanya' },
          { label: 'Sahabat 10', teks: 'a + b = 10  (contoh: 6 + 4 = 10)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Sehari-Hari & Latihan Pikir',
        isi: [
          'Saat membantu ibu menyiapkan piring di meja makan, menghitung satu per satu memastikan setiap anggota keluarga mendapat piring lengkap. Latih juga pikiranmu: jika ada 10 kue di toples dan 3 kue dimakan, ingat Sahabat 10—pasangan 3 adalah 7, jadi tersisa 7 kue!'
        ],
        poin: [
          'Latihan pikir: di kotak pensil ada 4 pensil merah dan 6 pensil biru. Tanpa menghitung dari 1, berapa seluruh pensil? (Ingat Sahabat 10: 4 + 6 = 10!)',
          'Bandingkan 8 stiker bintang dengan 5 stiker bulan: 8 lebih banyak 3 buah daripada 5.'
        ],
        contohAnalog: {
          tanya: 'Rafi menaruh 4 mobil mainan di rak atas dan 5 mobil mainan di rak bawah. Berapa jumlah seluruh mobil mainan Rafi?',
          langkah: [
            'Simpan angka yang lebih besar di kepala, yaitu 5 mobil di rak bawah.',
            'Angkat 4 jari untuk mewakili mobil di rak atas.',
            'Lanjutkan hitung maju setelah 5 sambil menurunkan satu jari tiap hitungan: 6, 7, 8, 9.',
            'Angka terakhir yang disebut adalah 9.'
          ],
          hasil: 'Jumlah seluruh mobil mainan Rafi adalah 9 buah.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Agar Hitungan Tidak Melompat atau Ganda',
        isi: [
          'Kesalahan paling umum saat berhitung adalah mulut menyebut angka lebih cepat daripada jari yang menunjuk benda.'
        ],
        poin: [
          'Beri tanda coret tipis atau geser benda yang sudah dihitung agar tidak terhitung dua kali.',
          'Jangan memulai hitungan mundur dari angka yang sama saat melompat di garis bilangan—lompatan pertama mulai dari garis ke garis berikutnya.',
          'Periksa kembali apakah yang ditanya jumlah seluruhnya atau selisih (lebih banyak berapa).'
        ],
      },
    ],
    ringkasCepat: [
      'Sentuh satu benda untuk satu ucapan angka agar tidak ada yang terlewat atau dihitung ganda.',
      'Bilangan 0 menunjukkan kelompok kosong; makin ke kanan di garis bilangan, nilai makin besar.',
      'Hafalkan lima pasang Sahabat 10: 1+9, 2+8, 3+7, 4+6, dan 5+5.',
      'Simpan angka terbesar lalu hitung maju agar penjumlahan jauh lebih cepat dan teliti.'
    ],
  },
  'mat-21-konkret-1-20': {
    id: 'mat-21-konkret-1-20',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Penjumlahan & Pengurangan Konkret 1–20',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 21 },
    labRef: 'paud-hitung',
    keywords: ['penjumlahan 1 sampai 20', 'pengurangan 1 sampai 20', 'melengkapi sepuluh', 'hitung maju', 'hitung mundur', 'sisa benda', 'jembatan sepuluh'],
    visual: {
      svg: V220A.svgNumberLine('Strategi Jembatan 10 pada 8 + 5 = 13', 0, 16, [
        { from: 8, to: 10, label: '+2 (ke 10)', color: '#2563eb' },
        { from: 10, to: 13, label: '+3 (sisa dari 5)', color: '#0f766e' },
      ], 'Pecah 5 menjadi 2 + 3 → lengkapi 8 + 2 = 10, lalu 10 + 3 = 13'),
      caption: 'Melengkapi angka 10 dahulu membuat penjumlahan melewati 10 terasa sangat mudah.',
      alt: 'Garis bilangan 0 hingga 16 memperlihatkan lompatan dari 8 ke 10 (+2) lalu dari 10 ke 13 (+3).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Strategi Jembatan 10 Jauh Lebih Mudah?',
        isi: [
          'Ketika jumlah benda melewati 10—seperti 8 + 5 atau 15 − 7—jari kedua tangan kita tidak cukup lagi jika dihitung satu per satu dari awal. Di sinilah strategi Jembatan 10 (Make Ten) bekerja seperti jalan pintas yang cerdas.',
          'Angka 10 sangat ramah: menambahkan 10 dengan angka satuan apa pun langsung terlihat hasilnya (10 + 3 = 13, 10 + 6 = 16). Jadi, saat menjumlahkan dua angka, cukup ambil sebagian kecil dari angka kedua untuk melengkapi angka pertama menjadi 10, lalu tambahkan sisanya.',
          'Sebaliknya pada pengurangan, kita bisa melompat mundur ke angka 10 terlebih dahulu, lalu melompat mundur lagi sesuai sisa pengurangnya.',
          "Bayangkan kamu menyusun permen di kotak isi 10 lubang (ten-frame): saat ada 8 permen dan datang 5 permen lagi, cukup isi 2 lubang kosong agar kotak pertama penuh 10, lalu 3 permen sisanya diletakkan di luar sehingga langsung terbaca 13!"
        ],
        poin: [
          'Penjumlahan berarti menggabungkan dua kelompok sehingga jumlahnya bertambah.',
          'Pengurangan berarti mengambil, memakan, memberikan, atau mencari selisih sehingga jumlahnya berkurang.',
          'Pecah bilangan kedua sesuai kebutuhan menuju 10: misalnya pada 9 + 6, angka 9 hanya butuh 1 untuk jadi 10, maka 6 dipecah jadi 1 + 5.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Dua Jurus Lewat 10: Tambah ke 10 & Kurang ke 10',
        isi: [
          'Ikuti dua langkah pendek ini setiap kali hasil penjumlahan lebih dari 10 atau pengurangan melewati angka 10.'
        ],
        visual: {
          svg: V220A.svgNumberLine('Strategi Turun ke 10 pada Pengurangan 14 − 6 = 8', 4, 16, [
            { from: 14, to: 10, label: '−4 (turun ke 10)', color: '#dc2626' },
            { from: 10, to: 8, label: '−2 (sisa dari 6)', color: '#7c3aed' },
          ], 'Pecah 6 menjadi 4 + 2 → 14 − 4 = 10, lalu 10 − 2 = 8'),
          caption: 'Pada pengurangan lewat 10, kurangi dulu satuannya agar mendarat tepat di 10.',
          alt: 'Garis bilangan 4 sampai 16 memperlihatkan lompatan mundur dari 14 ke 10 (-4) lalu ke 8 (-2).',
        },
        poin: [
          'Jurus Tambah Lewat 10: cari berapa kurangnya menuju 10, pecah angka kedua, jumlahkan ke 10, lalu tambah sisanya.',
          'Jurus Kurang Lewat 10: buang dulu angka satuannya agar jadi 10, lalu kurangi 10 dengan sisa pengurangnya.'
        ],
        tabel: {
          headers: ["Operasi Lewat 10", "Cara Memecah Angka", "Langkah ke 10", "Hasil Akhir"],
          rows: [
            ["8 + 5", "5 = 2 + 3", "(8 + 2) + 3 = 10 + 3", "13"],
            ["9 + 7", "7 = 1 + 6", "(9 + 1) + 6 = 10 + 6", "16"],
            ["14 − 6", "6 = 4 + 2", "(14 − 4) − 2 = 10 − 2", "8"],
            ["17 − 9", "9 = 7 + 2", "(17 − 7) − 2 = 10 − 2", "8"],
          ],
        },
        rumus: [
          { label: 'Tambah Lewat 10', teks: '7 + 6 = (7 + 3) + 3 = 10 + 3 = 13' },
          { label: 'Kurang Lewat 10', teks: '15 − 8 = (15 − 5) − 3 = 10 − 3 = 7' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Soal Cerita & Latihan Pikir',
        isi: [
          'Dalam kehidupan sehari-hari, soal cerita jarang menulis tanda + atau − secara langsung. Kamu perlu membaca ceritanya seperti detektif: apakah bendanya bertambah atau berkurang?'
        ],
        poin: [
          'Kata petunjuk TAMBAH (+): membeli lagi, diberi, datang lagi, digabung, seluruhnya.',
          'Kata petunjuk KURANG (−): dimakan, pecah, diberikan, terbang, sisa, selisih.',
          'Latihan pikir cepat: 13 − 5 bisa dikerjakan dengan 13 − 3 = 10, lalu 10 − 2 = 8.'
        ],
        contohAnalog: {
          tanya: 'Di kebun sekolah ada 16 pot bunga melati. Sebanyak 7 pot dipindahkan ke teras kelas. Berapa pot bunga melati yang masih berada di kebun?',
          langkah: [
            'Karena pot dipindahkan dari kebun, operasi yang tepat adalah pengurangan: 16 − 7.',
            'Pecah pengurang 7 menjadi 6 + 1 (mengambil 6 agar 16 turun tepat ke 10).',
            'Langkah pertama: 16 − 6 = 10.',
            'Langkah kedua: 10 − 1 = 9. Cek balik: 9 + 7 = 16 (cocok!).'
          ],
          hasil: 'Masih ada 9 pot bunga melati di kebun sekolah.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Keliru Memilih Tambah atau Kurang',
        isi: [
          'Anak sering langsung menjumlahkan semua angka yang terlihat tanpa membaca akhir kalimat cerita.'
        ],
        poin: [
          'Kata "selisih" atau "berapa lebihnya" selalu berarti PENGURANGAN (angka besar dikurangi angka kecil), bukan penjumlahan.',
          'Selalu uji hasil pengurangan dengan penjumlahan balik: jika 16 − 7 = 9, pastikan 9 + 7 benar-benar 16.',
          'Saat memecah angka untuk Jembatan 10, pastikan dua pecahannya jika dijumlahkan kembali sama dengan angka semula.'
        ],
      },
    ],
    ringkasCepat: [
      'Gunakan Jembatan 10: lengkapi angka pertama menjadi 10, lalu tambahkan sisa pecahannya.',
      'Pada pengurangan lewat 10, kurangi dulu satuannya agar turun ke 10, lalu kurangi dengan sisanya.',
      'Baca kata kunci cerita: "diberi/datang" → tambah (+); "dimakan/sisa/selisih" → kurang (−).',
      'Biasakan cek balik hasil pengurangan dengan penjumlahan agar jawaban 100% akurat.'
    ],
  },
  'mat-11a-bangun-datar-dasar': {
    id: 'mat-11a-bangun-datar-dasar',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Bangun Datar Dasar: Lingkaran, Segitiga & Segiempat',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 11 },
    labRef: 'paud-bentuk',
    keywords: ['bangun datar dasar', 'lingkaran', 'segitiga', 'segiempat', 'persegi', 'persegi panjang', 'sisi dan sudut', 'bentuk benda'],
    visual: {
      svg: V220A.svgShapes2D('Empat Bangun Datar Dasar di Sekitar Kita', 'basic', 'Hitung jumlah garis tepi (sisi) dan pojok runcing (sudut) untuk mengenali setiap bentuk'),
      caption: 'Setiap bangun datar punya ciri khas jumlah sisi dan titik sudutnya sendiri.',
      alt: 'Empat bangun datar dasar berwarna: lingkaran, segitiga, persegi, dan persegi panjang beserta jumlah sisi dan sudutnya.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenali Bentuk dari Sisi dan Pojoknya',
        isi: [
          'Coba lihat sekeliling kamarmu: roda sepeda, penggaris segitiga, saputangan, dan permukaan buku tulis semuanya memiliki bentuk permukaan datar yang disebut bangun datar.',
          'Cara paling jitu mengenali bangun datar bukan dari warnanya atau besar-kecilnya, melainkan dari dua ciri utama: berapa banyak garis tepinya (sisi) dan berapa banyak pojoknya (titik sudut).',
          'Lingkaran istimewa karena hanya memiliki 1 sisi lengkung yang menyambung mulus tanpa pojok sama sekali. Segitiga selalu punya 3 sisi lurus dan 3 pojok, sedangkan segiempat punya 4 sisi lurus dan 4 pojok.',
          "Cobalah meraba tepi buku tulismu dengan jari: kamu melewati 4 sisi lurus dan 4 sudut siku-siku dengan dua sisi lebih panjang (persegi panjang), lalu bandingkan dengan tutup toples bulat yang mulus tanpa satu pojok pun (lingkaran)."
        ],
        poin: [
          'Lingkaran: 1 sisi lengkung, 0 titik sudut (contoh: uang koin, tutup gelas, roda).',
          'Segitiga: 3 sisi lurus, 3 titik sudut (contoh: potongan pizza, rambu lalu lintas tertentu).',
          'Persegi: 4 sisi lurus yang SEMUANYA sama panjang dan 4 pojok siku-siku (contoh: ubin lantai, papan catur).',
          'Persegi panjang: 4 sisi lurus dengan 2 sisi panjang sama dan 2 sisi lebar sama (contoh: pintu, papan tulis, buku).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Ciri Empat Bangun Datar Dasar',
        isi: [
          'Gunakan tabel pembanding ini untuk membedakan persegi dengan persegi panjang, serta segitiga dengan lingkaran secara cepat.'
        ],
        tabel: {
          headers: ['Nama Bangun', 'Jumlah Sisi', 'Jumlah Sudut', 'Contoh Benda Nyata'],
          rows: [
            ['Lingkaran', '1 sisi lengkung', '0', 'Koin logam, jam dinding bulat'],
            ['Segitiga', '3 sisi lurus', '3', 'Gantungan baju, layar perahu'],
            ['Persegi', '4 sisi sama panjang', '4', 'Sapu tangan, ubin keramik'],
            ['Persegi Panjang', '4 sisi (2 pasang sama)', '4', 'Buku tulis, daun pintu'],
          ],
        },
        poin: [
          'Jika sebuah persegi diputar miring seperti layang-layang kecil, bentuknya TETAP persegi selama keempat sisinya sama panjang dan pojoknya tegak lurus.',
          'Segitiga tetap disebut segitiga walaupun bentuknya ramping, lebar, atau ujungnya menghadap ke bawah.'
        ],
        rumus: [
          { label: 'Kelompok Segiempat', teks: 'Semua bangun bersisi 4 (persegi, persegi panjang, trapesium)' },
          { label: 'Ciri Pembeda', teks: 'Cek jumlah sisi → cek apakah lurus/lengkung → cek panjang sisi' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan di Rumah & Latihan Pikir',
        isi: [
          'Kita juga bisa menyusun bangun datar kecil menjadi gambar baru seperti rumah atau perahu (tangram): atap rumah dari segitiga, dinding dari persegi, dan pintu dari persegi panjang.'
        ],
        poin: [
          'Latihan pikir: selembar kertas persegi dilipat diagonal (dari pojok ke pojok berlawanan) lalu digunting. Bangun apa yang terbentuk? Dua buah segitiga!',
          'Amati uang kertas: memiliki 4 sisi lurus dengan sisi atas-bawah lebih panjang dari sisi kiri-kanan, jadi bentuknya persegi panjang.'
        ],
        contohAnalog: {
          tanya: 'Nadia membuat gambar roket dari kertas lipat: 1 segitiga untuk ujung atas, 1 persegi panjang untuk badan roket, dan 2 lingkaran kecil untuk jendela. Berapa jumlah seluruh bangun yang memiliki 3 sisi atau lebih?',
          langkah: [
            'Periksa jumlah sisi tiap bentuk: segitiga = 3 sisi, persegi panjang = 4 sisi, lingkaran = 1 sisi lengkung.',
            'Pilih bentuk yang memiliki 3 sisi atau lebih: 1 segitiga + 1 persegi panjang.',
            'Lingkaran tidak ikut dihitung karena hanya memiliki 1 sisi lengkung.',
            'Jumlahkan: 1 + 1 = 2 bangun.'
          ],
          hasil: 'Ada 2 bangun yang memiliki 3 sisi atau lebih (segitiga dan persegi panjang).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Bentuk Datar dengan Benda Ruang',
        isi: [
          'Perhatikan perbedaan antara permukaan yang datar (2D) dan benda yang bervolume/bisa dipegang isinya (3D).'
        ],
        poin: [
          'Bola sepak berbentuk bangun ruang bola, sedangkan bayangan atau gambar koin tipis di kertas berbentuk lingkaran.',
          'Jangan terkecoh posisi miring: segitiga yang terbalik atau persegi yang diputar 45° tidak berubah namanya.',
          'Pastikan membedakan persegi (keempat sisi sama panjang) dan persegi panjang (dua sisi lebih panjang dari dua sisi lainnya).'
        ],
      },
    ],
    ringkasCepat: [
      'Kenali bangun datar dari jumlah sisi dan titik sudutnya, bukan dari warna atau posisi miringnya.',
      'Lingkaran bersisi 1 lengkung tanpa sudut; segitiga punya 3 sisi lurus dan 3 sudut.',
      'Persegi memiliki 4 sisi sama panjang, sedangkan persegi panjang punya 2 pasang sisi sama panjang.',
      'Dua bangun datar kecil bisa digabung atau dilipat membentuk bangun datar baru.'
    ],
  },
  'mat-11b-pola-gambar-bilangan': {
    id: 'mat-11b-pola-gambar-bilangan',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Pola Gambar & Pola Bilangan Dasar',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 11 },
    labRef: 'paud-bentuk',
    keywords: ['pola gambar', 'pola berulang', 'pola bilangan dasar', 'melanjutkan pola', 'loncat dua', 'loncat lima', 'inti pola', 'deret gambar'],
    visual: {
      svg: V220A.svgFlowSteps('Menemukan Inti Pola Berulang (A – B – C)', [
        { head: 'Inti 1', line1: '●  ▲  ■', line2: 'Biru-Hijau-Oren', line3: 'Paket ke-1' },
        { head: 'Inti 2', line1: '●  ▲  ■', line2: 'Ulang sama persis', line3: 'Paket ke-2' },
        { head: 'Inti 3', line1: '●  ▲  ?', line2: 'Setelah ▲ pasti ■', line3: 'Jawaban: ■' },
      ], 'Cari bagian pendek yang diulang terus-menerus (Inti Pola), lalu cocokkan posisinya'),
      caption: 'Mengelompokkan deret ke dalam paket inti membuat pola panjang mudah ditebak.',
      alt: 'Diagram tiga kotak yang memperlihatkan pola berulang lingkaran-segitiga-persegi untuk menebak bentuk yang kosong.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Pola dan Bagaimana Menemukan Aturannya?',
        isi: [
          'Pola adalah susunan gambar, warna, gerakan, atau bilangan yang tertata rapi mengikuti aturan tertentu sehingga kita bisa menebak bagian berikutnya dengan pasti.',
          'Kamu sebenarnya melihat pola setiap hari: belang zebra (hitam–putih–hitam–putih), lampu lalu lintas, hingga susunan lantai keramik yang selang-seling. Pada pola gambar berulang, rahasianya adalah menemukan satu paket kecil yang terus diulang, disebut Inti Pola.',
          'Pada pola bilangan dasar, kita memperhatikan loncatan antar angka yang berdekatan: apakah selalu bertambah tetap (misalnya loncat +2: 2, 4, 6, 8) atau berkurang tetap (misalnya mundur −2: 12, 10, 8, 6).',
          "Sama seperti ketukan tepuk tangan \"prok–prok–tok, prok–prok–tok\" saat bernyanyi, pola selalu memiliki irama berulang yang bisa kita dengarkan atau tandai batas paketnya agar mudah ditebak."
        ],
        poin: [
          'Pola AB–AB: 2 benda bergantian (contoh: apel, jeruk, apel, jeruk).',
          'Pola ABC–ABC: 3 benda berurutan lalu kembali ke awal.',
          'Pola AAB–AAB: benda pertama muncul dua kali sebelum berganti benda kedua.',
          'Pola bilangan loncat tetap: hitung selisih antara angka ke-1 dan ke-2, lalu uji apakah selisih ke angka ke-3 sama.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Pola Bilangan Loncat +2, +3, dan +5 di Garis Bilangan',
        isi: [
          'Membayangkan katak melompat dengan jarak langkah yang selalu sama membantu kita melihat aturan pola bilangan secara langsung.'
        ],
        visual: {
          svg: V220A.svgNumberLine('Pola Bilangan Loncat +3: 2, 5, 8, 11, 14', 0, 16, [
            { from: 2, to: 5, label: '+3', color: '#2563eb' },
            { from: 5, to: 8, label: '+3', color: '#0f766e' },
            { from: 8, to: 11, label: '+3', color: '#2563eb' },
            { from: 11, to: 14, label: '+3', color: '#0f766e' },
          ], 'Setiap langkah selalu bertambah 3 → setelah 11 pasti 11 + 3 = 14'),
          caption: 'Loncatan seragam pada garis bilangan memastikan aturan pola tidak meleset.',
          alt: 'Garis bilangan 0 sampai 16 menunjukkan empat busur lompatan +3 berturut-turut dari 2 ke 5, 8, 11, dan 14.',
        },
        poin: [
          'Langkah 1: Cek pola minimal pada dua pasang pertama agar yakin aturannya konsisten.',
          'Langkah 2: Tandai batas setiap Inti Pola dengan garis tegak (|) untuk pola gambar.',
          'Langkah 3: Hitung maju jika bilangan membesar, atau hitung mundur jika bilangan mengecil.'
        ],
        tabel: {
          headers: ["Jenis Pola Dasar", "Aturan Inti", "Contoh Deret", "Lanjutan"],
          rows: [
            ["Pola Gambar AB", "2 bentuk bergantian", "● ▲ ● ▲ ● ___", "▲"],
            ["Pola Gambar AAB", "Bentuk pertama 2× lalu ganti", "■ ■ ● ■ ■ ● ■ ___", "■ (kedua)"],
            ["Pola Loncat +2", "Selalu bertambah 2", "3, 5, 7, 9, ___", "11"],
            ["Pola Loncat +5", "Selalu bertambah 5", "5, 10, 15, 20, ___", "25"],
            ["Pola Mundur −3", "Selalu berkurang 3", "18, 15, 12, 9, ___", "6"],
          ],
        },
        rumus: [
          { label: 'Pola Gambar', teks: 'Beri huruf A, B, C → cari blok berulang (AB, ABC, AAB)' },
          { label: 'Pola Bilangan', teks: 'Loncatan = angka sesudah − angka sebelum' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Merangkai Manik-Manik & Latihan Pikir',
        isi: [
          'Saat membuat gelang manik-manik warna-warni atau menyusun kursi bernomor, pola membantu kita menyiapkan jumlah warna dan angka yang tepat tanpa salah urut.'
        ],
        poin: [
          'Latihan pikir gambar: ★ ★ ● ★ ★ ● ★ ★ ___ → inti polanya (★ ★ ●), jadi setelah dua bintang pasti ●.',
          'Latihan pikir bilangan: 19, 16, 13, ___, 7 → selalu berkurang 3, jadi 13 − 3 = 10 (cek: 10 − 3 = 7, cocok!).'
        ],
        contohAnalog: {
          tanya: 'Bima menempel stiker berpola: daun, bunga, bunga, daun, bunga, bunga, daun, ___, ___. Dua stiker apakah yang harus ditempel berikutnya?',
          langkah: [
            'Beri kode huruf: daun = A, bunga = B.',
            'Susunannya menjadi: A, B, B | A, B, B | A, ___, ___.',
            'Inti pola yang terus diulang adalah satu paket isi 3 gambar: (daun, bunga, bunga).',
            'Karena paket ketiga baru berisi "daun" (A), maka dua tempat kosong berikutnya adalah B dan B.'
          ],
          hasil: 'Dua stiker berikutnya adalah bunga, bunga.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Hanya Melihat Satu Gambar Terakhir!',
        isi: [
          'Kesalahan tersering adalah menebak hanya dari 1 simbol tepat di sebelah kotak kosong tanpa melihat apakah ada simbol yang muncul ganda.'
        ],
        poin: [
          'Pada pola AAB (misal: merah, merah, biru), setelah satu merah belum tentu biru—bisa jadi merah yang kedua!',
          'Pada pola bilangan yang bagian kosongnya di tengah, selalu cek juga apakah jawabanmu menyambung mulus ke angka SESUDAH kotak kosong.',
          'Jangan lupa memeriksa apakah pola bilangan bergerak naik (+) atau turun (−).'
        ],
      },
    ],
    ringkasCepat: [
      'Pola gambar diselesaikan dengan menandai Inti Pola (paket terkecil yang selalu berulang).',
      'Memberi label huruf (AB, ABC, AAB) mencegah kesalahan pada gambar yang muncul dua kali berturut-turut.',
      'Pola bilangan dasar memiliki loncatan tetap (+ atau −) antar bilangan yang bersebelahan.',
      'Selalu uji jawaban pada bagian sesudah kotak kosong agar seluruh deret konsisten.'
    ],
  },
  'mat-11c-membaca-jam-dasar': {
    id: 'mat-11c-membaca-jam-dasar',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Membaca Jam Analog & Urutan Waktu Dasar',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 11 },
    labRef: 'paud-jam',
    keywords: ['jam analog', 'jarum pendek', 'jarum panjang', 'pukul tepat', 'setengah jam', 'nama hari', 'nama bulan', 'membaca jam'],
    visual: {
      svg: V220A.svgClockFace('Membaca Jam Tepat (:00) dan Setengah Jam (:30)', [
        { h: 7, m: 0, label: 'Pukul 07.00 (Tepat)' },
        { h: 9, m: 30, label: 'Pukul 09.30 (Setengah 10)' },
        { h: 3, m: 15, label: 'Pukul 03.15 (Seperempat)' },
      ]),
      caption: 'Perhatikan panjang jarum: jarum pendek menunjuk jam, jarum panjang menunjuk menit.',
      alt: 'Tiga jam analog memperlihatkan pukul 07.00, 09.30, dan 03.15 dengan jarum pendek merah dan jarum panjang biru.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dua Jarum Jam yang Memiliki Tugas Berbeda',
        isi: [
          'Jam dinding analog memiliki angka 1 sampai 12 yang melingkar dan dua jarum utama dengan panjang berbeda. Jarum PENDEK bergerak pelan dan bertugas menunjuk angka JAM, sedangkan jarum PANJANG bergerak lebih cepat untuk menunjuk MENIT.',
          'Saat jarum panjang berdiri tegak menunjuk angka 12, artinya menit masih nol (00)—kita membacanya pukul tepat. Misalnya jarum pendek di 7 dan jarum panjang di 12 dibaca pukul 07.00.',
          'Saat jarum panjang bergerak setengah putaran ke bawah (angka 6), sudah berlalu 30 menit. Karena sudah setengah jalan menuju jam berikutnya, jarum pendek ikut bergeser tepat di TENGAH-TENGAH antara dua angka jam!'
        ],
        poin: [
          'Jarum panjang di angka 12 → menit 00 (pukul tepat).',
          'Jarum panjang di angka 3 → lewat 15 menit (seperempat jam).',
          'Jarum panjang di angka 6 → lewat 30 menit (setengah jam).',
          'Satu minggu terdiri atas 7 hari berurutan: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Aturan Loncat 5 Menit & Hubungan Satuan Waktu',
        isi: [
          'Setiap kali jarum panjang berpindah dari satu angka besar ke angka berikutnya (misal dari 12 ke 1, lalu ke 2), waktu bertambah 5 menit. Jadi angka 6 bernilai 6 × 5 = 30 menit.'
        ],
        tabel: {
          headers: ['Posisi Jarum Panjang', 'Nilai Menit', 'Cara Membaca (contoh jam 4)'],
          rows: [
            ['Angka 12', '00 menit', 'Pukul 04.00 (pukul empat tepat)'],
            ['Angka 3', '15 menit', 'Pukul 04.15 (empat lewat seperempat)'],
            ['Angka 6', '30 menit', 'Pukul 04.30 (empat lewat tiga puluh / setengah lima)'],
            ['Angka 9', '45 menit', 'Pukul 04.45 (lima kurang seperempat)'],
          ],
        },
        poin: [
          '1 hari = 24 jam (12 jam siang/pagi + 12 jam sore/malam).',
          '1 jam = 60 menit; setengah jam = 30 menit; 1 tahun = 12 bulan.'
        ],
        rumus: [
          { label: 'Menit Jarum Panjang', teks: 'Menit = angka ditunjuk jarum panjang × 5' },
          { label: 'Konversi Dasar', teks: '1 jam = 60 menit · 1 minggu = 7 hari · 1 tahun = 12 bulan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Jadwal Harian & Latihan Pikir',
        isi: [
          'Membaca jam membantu kita tahu kapan waktunya berangkat sekolah, istirahat, bermain, dan tidur tepat waktu.'
        ],
        poin: [
          'Latihan pikir jam: jarum pendek tepat di tengah antara angka 2 dan 3, jarum panjang menunjuk angka 6. Pukul berapakah itu? Pukul 02.30 (sudah melewati 2, belum sampai 3).',
          'Latihan pikir hari: jika hari ini Rabu, 2 hari lagi adalah Jumat, dan kemarin adalah Selasa.'
        ],
        contohAnalog: {
          tanya: 'Laras mulai berlatih piano saat jarum pendek di angka 4 dan jarum panjang di angka 12. Ia berlatih selama 1 jam. Di angka berapa posisi kedua jarum saat Laras selesai berlatih?',
          langkah: [
            'Waktu mulai: jarum pendek di 4 dan jarum panjang di 12 = pukul 04.00.',
            'Lama berlatih 1 jam artinya jarum panjang berputar satu lingkaran penuh kembali ke angka 12.',
            'Jarum pendek maju 1 angka dari 4 menjadi 5.',
            'Waktu selesai menjadi pukul 05.00.'
          ],
          hasil: 'Jarum pendek menunjuk angka 5 dan jarum panjang menunjuk angka 12 (pukul 05.00).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Jarum Pendek & Jarum Panjang!',
        isi: [
          'Dua kesalahan klasik anak kelas 1–2 saat melihat jam analog adalah tertukar jarum dan salah membaca jarum pendek yang berada di tengah dua angka.'
        ],
        poin: [
          'Ingat: kata "JAM" pendek (3 huruf) → jarum PENDEK; kata "MENIT" lebih panjang (5 huruf) → jarum PANJANG.',
          'Jika jarum pendek berada di antara angka 8 dan 9 (saat menit 30), jamnya masih 08.30—ambil angka yang SUDAH dilewati (lebih kecil), bukan angka 9.',
          'Dalam bahasa Indonesia, pukul 08.30 disebut "setengah sembilan" (menuju 9), jangan ditulis 09.30!'
        ],
      },
    ],
    ringkasCepat: [
      'Jarum pendek menunjuk JAM (kata pendek), jarum panjang menunjuk MENIT (kata panjang).',
      'Jarum panjang di 12 berarti :00 (tepat), di 3 berarti :15, dan di 6 berarti :30 (setengah jam).',
      'Saat jarum pendek di antara dua angka, baca angka yang sudah dilewati terlebih dahulu.',
      '1 jam = 60 menit, 1 hari = 24 jam, 1 minggu = 7 hari, dan 1 tahun = 12 bulan.'
    ],
  },
  'mat-13-puluhan-satuan': {
    id: 'mat-13-puluhan-satuan',
    mapel: 'matematika',
    kelas: [2],
    judul: 'Puluhan dan Satuan pada Bilangan Dua Angka',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 13 },
    labRef: 'sd-nilai',
    keywords: ['puluhan', 'satuan', 'bilangan dua angka', 'mengelompokkan sepuluh', 'bentuk panjang', 'nilai tempat kelas 2', 'ikat sepuluh'],
    visual: {
      svg: V220A.svgPlaceValue('Mengurai Bilangan 47 Menjadi Puluhan dan Satuan', [
        { place: 'PULUHAN (Kiri)', digit: '4', value: '4 ikat sepuluh = 40', color: '#1d4ed8' },
        { place: 'SATUAN (Kanan)', digit: '7', value: '7 benda lepas = 7', color: '#0f766e' },
      ], '47 = 4 puluhan + 7 satuan = 40 + 7 (dibaca empat puluh tujuh)'),
      caption: 'Angka di sebelah kiri adalah jumlah ikat sepuluh (puluhan), angka kanan adalah sisanya (satuan).',
      alt: 'Dua kotak nilai tempat untuk angka 47 menunjukkan 4 pada kolom puluhan bernilai 40 dan 7 pada kolom satuan bernilai 7.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengikat Sepuluh Lidi Menjadi Satu Puluhan',
        isi: [
          'Bayangkan kamu punya 47 batang sedotan di meja. Menghitungnya satu per satu mudah membuat lupa. Cara cerdasnya: ikat setiap 10 sedotan dengan karet gelang menjadi 1 ikat besar. Dari 47 sedotan, kamu akan mendapat 4 ikat puluhan dan 7 sedotan lepas.',
          'Sistem bilangan kita bekerja persis seperti ikatan sedotan itu! Setiap angka pada bilangan dua digit mempunyai "rumah" tetap: rumah sebelah kiri adalah PULUHAN (bernilai kelipatan 10), sedangkan rumah sebelah kanan adalah SATUAN (bernilai 0–9).',
          'Inilah sebabnya angka 3 pada 38 (nilainya 30) sangat berbeda besarnya dengan angka 3 pada 83 (nilainya hanya 3), walaupun lambang angkanya sama.'
        ],
        poin: [
          '1 puluhan sama dengan 10 satuan; 5 puluhan sama dengan 50 satuan.',
          'Rumah kiri = Puluhan; rumah kanan = Satuan.',
          'Bentuk panjang memecah bilangan sesuai nilai masing-masing rumahnya, misalnya 64 = 60 + 4.',
          'Untuk membandingkan dua bilangan dua angka, lihat dulu rumah PULUHAN-nya. Jika sama, baru lihat SATUAN-nya.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Cara Cepat Menyusun & Membandingkan Puluhan–Satuan',
        isi: [
          'Mengubah bilangan ke bentuk puluhan dan satuan juga memudahkan penjumlahan tanpa bingung: gabungkan puluhan dengan puluhan, satuan dengan satuan.'
        ],
        tabel: {
          headers: ['Bilangan', 'Puluhan', 'Satuan', 'Bentuk Panjang'],
          rows: [
            ['29', '2 (nilai 20)', '9 (nilai 9)', '20 + 9'],
            ['50', '5 (nilai 50)', '0 (nilai 0)', '50 + 0'],
            ['74', '7 (nilai 70)', '4 (nilai 4)', '70 + 4'],
            ['91', '9 (nilai 90)', '1 (nilai 1)', '90 + 1'],
          ],
        },
        poin: [
          'Jika jumlah satuan mencapai 10 atau lebih (misal 13 satuan), ikat 10-nya lalu pindahkan 1 puluhan ke kolom kiri!',
          'Contoh: 3 puluhan + 14 satuan = 3 puluhan + (1 puluhan + 4 satuan) = 4 puluhan + 4 satuan = 44.'
        ],
        rumus: [
          { label: 'Bentuk Panjang', teks: 'ab = (a × 10) + b  →  68 = 60 + 8' },
          { label: 'Tukar 10 Satuan', teks: '10 satuan = 1 puluhan (simpan ke kiri)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Menghitung Paket Barang & Latihan Pikir',
        isi: [
          'Di toko alat tulis, pensil sering dikemas 10 batang per kotak agar penjual cepat menghitung stok. Jika ada 5 kotak penuh dan 6 batang eceran, tanpa menghitung satu-satu kita langsung tahu jumlahnya 56 batang.'
        ],
        poin: [
          'Latihan pikir: manakah yang lebih besar, 58 atau 62? Bandingkan puluhannya dulu: 6 puluhan > 5 puluhan, jadi 62 lebih besar (tidak perlu tertipu angka 8 di belakang!).',
          'Berapa nilai 4 puluhan + 12 satuan? Pindahkan 10 satuan jadi 1 puluhan → 5 puluhan + 2 satuan = 52.'
        ],
        contohAnalog: {
          tanya: 'Bu Sari membuat 6 kantong kue kering berisi 10 kue setiap kantong, ditambah 8 kue di piring. Berapa jumlah seluruh kue kering Bu Sari?',
          langkah: [
            'Setiap kantong berisi 10 kue, artinya 1 kantong = 1 puluhan.',
            '6 kantong = 6 puluhan = 60 kue.',
            '8 kue di piring = 8 satuan.',
            'Gabungkan bentuk panjangnya: 60 + 8 = 68 kue.'
          ],
          hasil: 'Jumlah seluruh kue kering Bu Sari adalah 68 buah.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Kiri–Kanan dan Jangan Lupa Angka Nol',
        isi: [
          'Anak kelas 2 kadang membaca soal "3 satuan dan 5 puluhan" lalu langsung menulis 35 karena mengikuti urutan teks.'
        ],
        poin: [
          'Selalu baca nama rumahnya! "3 satuan dan 5 puluhan" tetap berarti 5 di kiri dan 3 di kanan = 53, BUKAN 35.',
          'Jika satuannya kosong (seperti 6 puluhan dan 0 satuan), angka 0 WAJIB ditulis menjadi 60—jangan hanya menulis 6.',
          'Bedakan "angka puluhan" (hanya 1 digit, misal 6) dengan "nilai angka puluhan" (misal 60).'
        ],
      },
    ],
    ringkasCepat: [
      'Satu puluhan adalah satu ikatan berisi 10 satuan.',
      'Pada bilangan dua angka, digit kiri selalu puluhan dan digit kanan selalu satuan.',
      'Jika satuan mencapai ≥ 10, ikat 10 satuan menjadi 1 puluhan tambahan di sebelah kiri.',
      'Saat membandingkan dua bilangan, cek kolom puluhan terlebih dahulu sebelum satuan.'
    ],
  },
  'mat-0-nilai-tempat': {
    id: 'mat-0-nilai-tempat',
    mapel: 'matematika',
    kelas: [2, 3, 4],
    judul: 'Bilangan Cacah & Nilai Tempat sampai Ratusan Ribu',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 0 },
    labRef: 'sd-nilai',
    keywords: ['bilangan cacah', 'nilai tempat', 'nilai angka', 'ribuan', 'puluh ribuan', 'ratusan', 'bentuk panjang', 'membandingkan bilangan'],
    visual: {
      svg: V220A.svgPlaceValue('Peta Nilai Tempat Bilangan 48.265', [
        { place: 'Puluh Ribuan', digit: '4', value: '40.000', color: '#7c3aed' },
        { place: 'Ribuan', digit: '8', value: '8.000', color: '#1d4ed8' },
        { place: 'Ratusan', digit: '2', value: '200', color: '#0f766e' },
        { place: 'Puluhan', digit: '6', value: '60', color: '#d97706' },
        { place: 'Satuan', digit: '5', value: '5', color: '#be123c' },
      ], 'Setiap geser 1 kolom ke KIRI, nilai tempat menjadi 10× lebih besar'),
      caption: 'Tanda titik pemisah ribuan diletakkan setiap 3 angka dari kanan agar mudah dibaca.',
      alt: 'Lima kotak nilai tempat untuk bilangan 48.265: 40.000, 8.000, 200, 60, dan 5.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Posisi Angka Menentukan Nilainya?',
        isi: [
          'Sistem bilangan kita adalah sistem basis sepuluh (desimal). Setiap kali sebuah angka bergeser satu kolom ke sebelah kiri, nilainya melompat menjadi 10 kali lebih besar: satuan (1) → puluhan (10) → ratusan (100) → ribuan (1.000) → puluh ribuan (10.000) → ratus ribuan (100.000).',
          'Supaya mata tidak lelah membaca deretan angka panjang, aturan penulisan di Indonesia memberi tanda titik (.) sebagai pemisah setiap 3 angka dari kanan. Jadi 48265 ditulis 48.265 dan dibaca "empat puluh delapan ribu dua ratus enam puluh lima".',
          'Memahami nilai tempat membuatmu mudah mengurai bilangan, membulatkan harga belanja, dan menghitung selisih nilai dua angka yang sama di posisi berbeda.'
        ],
        poin: [
          'Nilai TEMPAT adalah nama posisinya (misal: ratusan, ribuan).',
          'Nilai ANGKA adalah besar bilangan yang diwakilinya (misal: angka 7 di tempat ribuan bernilai 7.000).',
          'Angka 0 berfungsi sebagai penjaga kursi kosong agar angka di kirinya tidak bergeser turun tempatnya.',
          'Saat membandingkan dua bilangan, periksa dulu jumlah digitnya; jika sama banyak, bandingkan dari angka paling KIRI.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Bentuk Panjang & Tanda Pembanding (<, >, =)',
        isi: [
          'Mengubah bilangan ke bentuk panjang memperlihatkan kontribusi setiap digit secara transparan. Untuk mengingat tanda pembanding, bayangkan mulut buaya yang selalu terbuka menghadap angka lebih besar.'
        ],
        tabel: {
          headers: ['Simbol', 'Dibaca', 'Contoh Benar', 'Alasan'],
          rows: [
            ['<', 'lebih kecil dari', '3.890 < 4.102', 'Ribuan 3 < 4'],
            ['>', 'lebih besar dari', '12.450 > 12.399', 'Ribuan sama (12), ratusan 4 > 3'],
            ['=', 'sama dengan', '5.040 = 5.000 + 40', 'Nilai kedua sisi identik'],
          ],
        },
        poin: [
          'Bentuk panjang: 35.408 = 30.000 + 5.000 + 400 + 0 + 8.',
          'Pembulatan ke ratusan terdekat: lihat angka puluhan (jika ≥ 5 bulatkan naik, jika < 5 bulatkan turun).'
        ],
        rumus: [
          { label: 'Bentuk Panjang', teks: '35.408 = 30.000 + 5.000 + 400 + 8' },
          { label: 'Selisih Nilai Angka', teks: 'Nilai angka posisi kiri − nilai angka posisi kanan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Membaca Harga & Latihan Pikir',
        isi: [
          'Saat melihat label harga buku Rp24.500 dan Rp24.050 di koperasi, pemahaman nilai tempat langsung mencegahmu keliru membaca mana yang lebih murah.'
        ],
        poin: [
          'Latihan pikir: pada bilangan 63.612, angka 6 muncul dua kali. Yang kiri bernilai 60.000 dan yang kanan bernilai 600, sehingga selisih nilainya 60.000 − 600 = 59.400.',
          'Urutkan dari terkecil: 7.405, 7.045, 7.450 → cek ratusan dan puluhan: 7.045 < 7.405 < 7.450.'
        ],
        contohAnalog: {
          tanya: 'Pada nomor tiket pameran 52.820, berapakah selisih nilai kedua angka 2 yang terdapat pada bilangan tersebut?',
          langkah: [
            'Tentukan nilai tempat angka 2 pertama (di kiri): menempati posisi ribuan → nilainya 2 × 1.000 = 2.000.',
            'Tentukan nilai tempat angka 2 kedua (di kanan): menempati posisi puluhan → nilainya 2 × 10 = 20.',
            'Hitung selisihnya dengan mengurangkan nilai besar dengan nilai kecil: 2.000 − 20.',
            'Hasilnya 1.980 (cek balik: 1.980 + 20 = 2.000).'
          ],
          hasil: 'Selisih nilai kedua angka 2 tersebut adalah 1.980.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar "Nilai Tempat" dengan "Nilai Angka"',
        isi: [
          'Ini jebakan soal paling sering di kelas 3 dan 4! Baca kata terakhir pertanyaan dengan teliti sebelum menjawab.'
        ],
        poin: [
          'Jika ditanya "nilai TEMPAT angka 8 pada 18.400", jawabannya adalah "ribuan" (berupa kata), BUKAN 8.000.',
          'Jika ditanya "nilai ANGKA 8 pada 18.400", jawabannya baru "8.000" (berupa bilangan).',
          'Saat menuliskan bilangan seperti "dua puluh ribu tujuh puluh lima", jangan lupa angka nol pada ratusan: tulis 20.075, bukan 20.75.'
        ],
      },
    ],
    ringkasCepat: [
      'Tiap geser 1 tempat ke kiri berarti nilai menjadi 10× lipat (satuan → puluhan → ratusan → ribuan → dst.).',
      'Bedakan nilai tempat (nama posisi seperti ribuan) dan nilai angka (besar nilainya seperti 8.000).',
      'Bandingkan dua bilangan dengan cek jumlah digit dulu, lalu cek dari digit paling kiri.',
      'Angka 0 wajib ditulis sebagai penjaga posisi kosong agar nilai bilangan tidak berubah.'
    ],
  },
  'mat-14-perkalian-penjumlahan': {
    id: 'mat-14-perkalian-penjumlahan',
    mapel: 'matematika',
    kelas: [3],
    judul: 'Perkalian sebagai Penjumlahan Berulang',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 14 },
    labRef: 'paud-hitung',
    keywords: ['perkalian', 'penjumlahan berulang', 'kelompok sama', 'sifat komutatif', 'tabel perkalian', 'matriks array', 'perkalian nol'],
    visual: {
      svg: V220A.svgRatioBars('Makna 4 × 6 = 4 Kelompok Masing-Masing Isi 6', [
        { label: 'Kelompok 1', units: 6, color: '#2563eb', note: '6' },
        { label: 'Kelompok 2', units: 6, color: '#0f766e', note: '+ 6 = 12' },
        { label: 'Kelompok 3', units: 6, color: '#7c3aed', note: '+ 6 = 18' },
        { label: 'Kelompok 4', units: 6, color: '#d97706', note: '+ 6 = 24' },
      ], '4 × 6 = 6 + 6 + 6 + 6 = 24 (4 wadah, tiap wadah berisi 6 benda)'),
      caption: 'Perkalian mempercepat penjumlahan bilangan yang sama secara berulang.',
      alt: 'Empat baris balok masing-masing berisi 6 satuan yang memperlihatkan 4 kali 6 sama dengan 6+6+6+6=24.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Membutuhkan Perkalian?',
        isi: [
          'Bayangkan kamu harus menghitung jumlah roda dari 7 becak. Menulis 3 + 3 + 3 + 3 + 3 + 3 + 3 sangat panjang dan rawan salah hitung. Perkalian lahir sebagai cara ringkas untuk menuliskan penjumlahan berulang dari kelompok-kelompok yang isinya SAMA banyak.',
          'Dalam konvensi matematika Indonesia, a × b berarti "a kali mengambil b" atau ada a kelompok dengan masing-masing isi b. Contohnya, resep obat bertuliskan 3 × 1 tablet artinya minum 1 tablet sebanyak 3 kali sehari (1 + 1 + 1), bukan minum 3 tablet sekaligus!',
          'Walau ceritanya berbeda, hasil perkalian memiliki sifat komutatif (pertukaran): 4 × 6 = 24 dan 6 × 4 juga = 24. Sifat ini sangat membantu saat menghafal tabel perkalian.'
        ],
        poin: [
          'a × b = b + b + … + b (sebanyak a suku).',
          'Sifat komutatif: a × b = b × a (hasil akhirnya selalu sama).',
          'Sifat identitas angka 1: bilangan apa pun dikali 1 hasilnya tetap bilangan itu sendiri (9 × 1 = 9).',
          'Sifat angka 0: bilangan apa pun dikali 0 hasilnya selalu 0 (0 kantong isi berapa pun = 0).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Trik Memecah Perkalian Besar (Sifat Distributif)',
        isi: [
          'Lupa hasil 7 × 8? Tidak perlu panik! Pecah salah satu bilangan menjadi pasangan kecil yang kamu hafal, misalnya 8 = 5 + 3, lalu jumlahkan hasil perkaliannya.'
        ],
        tabel: {
          headers: ['Perkalian', 'Pecah Bilangan', 'Hitung Bertahap', 'Hasil'],
          rows: [
            ['6 × 7', '7 = 5 + 2', '(6 × 5) + (6 × 2) = 30 + 12', '42'],
            ['7 × 8', '8 = 5 + 3', '(7 × 5) + (7 × 3) = 35 + 21', '56'],
            ['9 × 6', '9 = 10 − 1', '(10 × 6) − (1 × 6) = 60 − 6', '54'],
          ],
        },
        poin: [
          'Perkalian 10 paling mudah: cukup tambah satu angka 0 di belakang bilangan bulat (7 × 10 = 70).',
          'Perkalian 5 selalu berakhiran 0 (jika dikali genap) atau 5 (jika dikali ganjil).'
        ],
        rumus: [
          { label: 'Definisi', teks: 'a × b = b + b + … + b (sebanyak a kali)' },
          { label: 'Pecah Cepat', teks: 'a × (b + c) = (a × b) + (a × c)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan di Kebun & Latihan Pikir',
        isi: [
          'Di kebun, tanaman sering ditanam rapi dalam baris dan kolom (susunan array). Jika ada 5 baris pohon mangga dan tiap baris terdiri atas 8 pohon, kita tinggal menghitung 5 × 8 = 40 pohon.'
        ],
        poin: [
          'Latihan pikir: ubah 7 + 7 + 7 + 7 + 7 menjadi bentuk perkalian! Ada 5 angka tujuh → 5 × 7 = 35.',
          'Jika 4 × 9 = 36, berapa 5 × 9? Cukup tambah satu 9 lagi: 36 + 9 = 45.'
        ],
        contohAnalog: {
          tanya: 'Bu Rina menyusun kue bolu ke dalam 6 kotak. Setiap kotak berisi 8 potong kue bolu. Berapa potong kue bolu seluruhnya?',
          langkah: [
            'Kenali banyaknya kelompok (wadah): 6 kotak.',
            'Kenali isi tiap kelompok: 8 potong kue per kotak.',
            'Tuliskan kalimat perkaliannya: 6 × 8 = 8 + 8 + 8 + 8 + 8 + 8.',
            'Hitung cepat dengan memecah 8 = 5 + 3: (6 × 5) + (6 × 3) = 30 + 18 = 48.'
          ],
          hasil: 'Jumlah seluruh kue bolu adalah 48 potong.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Perkalian dengan Penjumlahan & Cek Angka 0',
        isi: [
          'Tiga kesalahan kecil ini sering menyusup saat anak mengerjakan soal dengan terburu-buru.'
        ],
        poin: [
          '5 × 3 = 15 (tiga dijumlahkan 5 kali), BUKAN 5 + 3 = 8!',
          '9 × 0 = 0, BUKAN 9! Angka 9 baru tetap 9 jika dikali 1 atau ditambah 0.',
          'Pada soal bentuk penjumlahan berulang, perhatikan posisinya: 4 + 4 + 4 (ada 3 angka empat) ditulis 3 × 4, bukan 4 × 3.'
        ],
      },
    ],
    ringkasCepat: [
      'Perkalian a × b adalah penjumlahan berulang bilangan b sebanyak a kali.',
      'Hasil perkalian bersifat komutatif (a × b = b × a), sehingga urutan pengali bebas dibalik saat menghitung.',
      'Bilangan dikali 1 tetap sama; bilangan dikali 0 selalu menghasilkan 0.',
      'Gunakan trik memecah bilangan (seperti 8 = 5 + 3) jika lupa hafalan perkalian besar.'
    ],
  },
  'mat-2-hitung-bersusun': {
    id: 'mat-2-hitung-bersusun',
    mapel: 'matematika',
    kelas: [3, 4, 5],
    judul: 'Operasi Hitung Bersusun & Pembagian Porogapit',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 2 },
    labRef: 'sd-nilai',
    keywords: ['hitung bersusun', 'porogapit', 'penjumlahan menyimpan', 'pengurangan meminjam', 'perkalian bersusun', 'pembagian bersusun', 'operasi campuran', 'urutan operasi'],
    visual: {
      svg: V220A.svgFlowSteps('Empat Langkah Berulang Pembagian Porogapit (Ba–Ka–Ku–Tu)', [
        { head: '1. BAGI', line1: 'Bagi angka kiri', line2: 'tulis hasil di atas', line3: 'Ba' },
        { head: '2. KALI', line1: 'Kalikan hasil atas', line2: 'dengan pembagi', line3: 'Ka' },
        { head: '3. KURANG', line1: 'Kurangkan ke bawah', line2: 'cek sisa < pembagi', line3: 'Ku' },
        { head: '4. TURUN', line1: 'Turunkan 1 digit', line2: 'ulangi dari langkah 1', line3: 'Tu' },
      ], 'Hafalkan irama Ba–Ka–Ku–Tu (Bagi → Kali → Kurang → Turun) sampai semua digit habis'),
      caption: 'Porogapit adalah siklus 4 langkah berulang yang memecah pembagian besar menjadi pembagian kecil.',
      alt: 'Diagram alur 4 langkah porogapit: Bagi, Kali, Kurang, Turun secara berurutan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Keteraturan Kolom Nilai Tempat & Prioritas Operasi',
        isi: [
          'Ketika bilangan mencapai ratusan atau ribuan, kita menyusunnya secara vertikal (bersusun) agar satuan lurus dengan satuan, puluhan lurus dengan puluhan, dan ratusan lurus dengan ratusan. Tanpa kolom yang lurus, angka puluhan bisa salah dijumlahkan dengan satuan.',
          'Pada penjumlahan bersusun, jika jumlah satu kolom mencapai 10 atau lebih, tulis angka satuannya dan "simpan" puluhannya ke kolom sebelah kiri. Pada pengurangan bersusun, jika digit atas lebih kecil dari digit bawah, kita "pinjam" 1 dari kolom kiri (yang bernilai 10 di kolom saat ini).',
          'Pada perkalian bersusun dua digit, hasil baris kedua WAJIB digeser satu kolom ke kiri karena sebenarnya kita sedang mengalikan dengan PULUHAN (berakhiran 0). Adapun pembagian bersusun (porogapit) bekerja dari kiri ke kanan.'
        ],
        poin: [
          'Penjumlahan, pengurangan, dan perkalian bersusun selalu dikerjakan dari KANAN (satuan) ke kiri.',
          'Pembagian porogapit selalu dikerjakan dari KIRI (nilai tempat terbesar) ke kanan.',
          'Urutan operasi hitung campuran (KaBaTaKu): (1) Tanda Kurung, (2) Kali & Bagi setara dari kiri, (3) Tambah & Kurang setara dari kiri.',
          'Simpanan pada perkalian ditambahkan SETELAH mengalikan digit berikutnya, bukan sebelumnya.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Panduan Urutan Operasi Campuran & Cek Pembagian',
        isi: [
          'Pembagian yang tepat selalu dapat diuji balik memakai perkalian. Gunakan tabel prioritas ini agar tidak terjebak operasi campuran.'
        ],
        tabel: {
          headers: ['Prioritas', 'Operasi', 'Aturan Pengerjaan', 'Contoh'],
          rows: [
            ['1 (Tertinggi)', 'Tanda Kurung ( )', 'Kerjakan isi kurung paling dulu', '(6 + 4) × 3 = 10 × 3 = 30'],
            ['2 (Tengah)', 'Kali (×) & Bagi (÷)', 'Setara → kerjakan dari KIRI ke kanan', '24 ÷ 6 × 2 = 4 × 2 = 8'],
            ['3 (Terakhir)', 'Tambah (+) & Kurang (−)', 'Setara → kerjakan dari KIRI ke kanan', '20 − 8 + 5 = 12 + 5 = 17'],
          ],
        },
        poin: [
          'Uji hasil porogapit: (Hasil × Pembagi) + Sisa harus sama persis dengan bilangan yang dibagi.',
          'Jika digit yang baru diturunkan masih lebih kecil dari pembagi, tulis angka 0 di atas sebelum menurunkan digit berikutnya!'
        ],
        rumus: [
          { label: 'Siklus Porogapit', teks: 'Bagi → Kali → Kurang → Turun 1 digit' },
          { label: 'Cek Pembagian', teks: 'Bilangan dibagi = (Hasil × Pembagi) + Sisa' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Porogapit Berangka Nol di Tengah & Latihan Pikir',
        isi: [
          'Kasus paling menantang di porogapit adalah saat muncul angka 0 di tengah hasil bagi. Mari kita telusuri langkah demi langkah pada 824 ÷ 4.'
        ],
        poin: [
          'Latihan pikir operasi campuran: 15 + 4 × 6 = 15 + 24 = 39 (kerjakan 4 × 6 dahulu, bukan 19 × 6!).',
          'Latihan pikir pengurangan meminjam lewat nol: 400 − 137 = (399 − 137) + 1 = 262 + 1 = 263 (trik bebas pinjam berantai!).'
        ],
        contohAnalog: {
          tanya: 'Sebuah pabrik roti mengemas 824 donat secara merata ke dalam 4 kotak besar. Berapa donat isi setiap kotak besar?',
          langkah: [
            'Susun porogapit 824 ÷ 4. Mulai dari digit paling kiri (ratusan): 8 ÷ 4 = 2. Tulis 2 di atas, lalu 2 × 4 = 8, sisa 8 − 8 = 0.',
            'Turunkan 1 digit berikutnya, yaitu 2. Cek: 2 ÷ 4 tidak cukup (hasil 0). WAJIB tulis 0 di atas sehingga hasil sementara 20!',
            'Turunkan digit terakhir, yaitu 4, sehingga terbentuk 24.',
            'Bagi 24 ÷ 4 = 6. Tulis 6 di atas → hasil akhir 206. Cek balik: 206 × 4 = 824 (tepat!).'
          ],
          hasil: 'Setiap kotak besar berisi 206 donat.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Jebakan Klasik Hitung Bersusun',
        isi: [
          'Hampir 80% salah hitung bersusun berasal dari tiga kelalaian kecil berikut.'
        ],
        poin: [
          'Lupa menulis angka 0 di atas saat digit yang diturunkan di porogapit lebih kecil dari pembagi (misal 824 ÷ 4 sering salah ditulis 26 padahal seharusnya 206).',
          'Lupa menggeser baris kedua ke kiri saat perkalian bersusun dua digit (misal 24 × 13: baris 24 × 10 harus sejajar puluhan = 240, bukan 24).',
          'Mengerjakan penjumlahan sebelum perkalian pada soal tanpa kurung, atau mengerjakan 20 − 8 + 5 dari kanan menjadi 20 − 13.'
        ],
      },
    ],
    ringkasCepat: [
      'Luruskan kolom nilai tempat; tambah, kurang, dan kali mulai dari kanan, sedangkan porogapit mulai dari kiri.',
      'Gunakan siklus porogapit Ba–Ka–Ku–Tu dan wajib tulis 0 di atas jika digit turun tidak cukup dibagi.',
      'Ikuti prioritas KaBaTaKu: Kurung → Kali/Bagi (dari kiri) → Tambah/Kurang (dari kiri).',
      'Selalu uji balik hasil porogapit dengan mengalikan hasil bagi dan pembaginya.'
    ],
  },
  'mat-1a-pecahan-biasa': {
    id: 'mat-1a-pecahan-biasa',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Pecahan Biasa, Membandingkan & Operasi Pecahan',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 1 },
    labRef: 'sd-pecahan',
    keywords: ['pecahan biasa', 'pembilang', 'penyebut', 'pecahan campuran', 'menyamakan penyebut', 'penjumlahan pecahan', 'perkalian pecahan', 'pembagian pecahan'],
    visual: {
      svg: V220A.svgFractionPie('Membandingkan Besar Bagian Pecahan Biasa', [
        { num: 1, den: 2, label: '1/2', sub: '1 dari 2 potong besar', color: '#2563eb' },
        { num: 3, den: 4, label: '3/4', sub: '3 dari 4 potong sedang', color: '#0f766e' },
        { num: 5, den: 8, label: '5/8', sub: '5 dari 8 potong kecil', color: '#7c3aed' },
      ], 'Makin besar penyebut (banyak potongan), ukuran 1 potongannya justru makin kecil'),
      caption: 'Visual potongan lingkaran menunjukkan 3/4 (6/8) lebih besar dari 5/8 dan 1/2 (4/8).',
      alt: 'Tiga diagram lingkaran pecahan menunjukkan 1/2, 3/4, dan 5/8 terarsir.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Arti Pembilang, Penyebut, dan Mengapa Penyebut Harus Sama',
        isi: [
          'Bayangkan sebuah martabak dipotong menjadi 8 bagian yang SAMA besar, lalu kamu memakan 3 potong. Bagian yang kamu makan ditulis 3/8. Angka atas (3) disebut PEMBILANG (banyak bagian yang diambil), sedangkan angka bawah (8) disebut PENYEBUT (banyak seluruh potongan sama besar).',
          'Mengapa kita tidak boleh langsung menjumlahkan 1/2 + 1/4 menjadi 2/6? Karena ukuran potongan "setengah" dan "seperempat" BERBEDA! Sebelum dijumlahkan atau dikurangkan, kita wajib menyamakan ukuran potongannya terlebih dahulu menggunakan KPK penyebut (1/2 = 2/4, sehingga 2/4 + 1/4 = 3/4).',
          'Jika pembilang lebih besar dari penyebut (seperti 7/4), pecahan itu bernilai lebih dari 1 utuh dan dapat ditulis sebagai pecahan campuran: 7 ÷ 4 = 1 sisa 3, ditulis 1 3/4.'
        ],
        poin: [
          'Pecahan hanya sah jika seluruh potongan dibagi SAMA besar.',
          'Jika pembilang sama (misal 1/3 vs 1/5), pecahan berpenyebut lebih kecil justru lebih besar (1/3 > 1/5).',
          'Penjumlahan & pengurangan pecahan WAJIB menyamakan penyebut lewat KPK, lalu hanya pembilangnya yang dioperasikan.',
          'Perkalian pecahan TIDAK perlu menyamakan penyebut: langsung kali atas dengan atas, bawah dengan bawah.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Empat Operasi Pecahan Biasa & Campuran',
        isi: [
          'Gunakan tabel ringkas ini agar kamu tidak mencampuradukkan aturan tambah/kurang dengan aturan kali/bagi pecahan.'
        ],
        tabel: {
          headers: ['Operasi', 'Perlu Samakan Penyebut?', 'Cara Kerja', 'Contoh'],
          rows: [
            ['Tambah (+)', 'YA (pakai KPK)', 'Samakan penyebut → jumlahkan pembilang', '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2'],
            ['Kurang (−)', 'YA (pakai KPK)', 'Samakan penyebut → kurangkan pembilang', '3/4 − 1/3 = 9/12 − 4/12 = 5/12'],
            ['Kali (×)', 'TIDAK', '(a × c) / (b × d) — coret silang dulu bila bisa', '2/3 × 3/5 = 6/15 = 2/5'],
            ['Bagi (÷)', 'TIDAK', 'Ubah jadi kali, BALIK pecahan kedua', '3/4 ÷ 3/8 = 3/4 × 8/3 = 2'],
          ],
        },
        poin: [
          'Untuk mengubah pecahan campuran a b/c ke pecahan biasa: ((a × c) + b) / c.',
          'Pada pembagian pecahan, ingat slogan: "Tetap – Ubah Kali – Balik" (pecahan pertama tetap, ÷ jadi ×, pecahan kedua dibalik).'
        ],
        rumus: [
          { label: 'Tambah/Kurang', teks: 'a/b ± c/d = (ad ± bc) / (bd)  (lebih rapi pakai KPK)' },
          { label: 'Kali & Bagi', teks: '(a/b) × (c/d) = ac/bd  ·  (a/b) ÷ (c/d) = (a/b) × (d/c)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Resep Memasak & Latihan Pikir',
        isi: [
          'Resep kue sering memakai takaran pecahan seperti 2/3 gelas susu dan 1/4 gelas minyak. Menyamakan penyebut membantu kita mengetahui total cairan yang dipakai.'
        ],
        poin: [
          'Latihan pikir membandingkan: mana lebih besar, 3/5 atau 5/8? Gunakan uji kali silang: 3 × 8 = 24 vs 5 × 5 = 25 → karena 24 < 25, maka 3/5 < 5/8.',
          'Latihan pikir pembagian: pita 3/2 meter dipotong sepanjang 1/4 meter → (3/2) ÷ (1/4) = (3/2) × (4/1) = 6 potongan.'
        ],
        contohAnalog: {
          tanya: 'Kakak memakai 2/3 liter air untuk menyiram bunga mawar dan 1/4 liter air untuk bunga anggrek. Berapa liter seluruh air yang dipakai kakak?',
          langkah: [
            'Tentukan operasi: penjumlahan 2/3 + 1/4.',
            'Cari KPK dari penyebut 3 dan 4, yaitu 12.',
            'Ubah kedua pecahan ke penyebut 12: 2/3 = (2×4)/(3×4) = 8/12, dan 1/4 = (1×3)/(4×3) = 3/12.',
            'Jumlahkan pembilangnya saja: (8 + 3)/12 = 11/12 liter (sudah paling sederhana).'
          ],
          hasil: 'Kakak memakai seluruhnya 11/12 liter air.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Paling Sering pada Operasi Pecahan',
        isi: [
          'Cek tiga jebakan berikut setiap kali mengerjakan operasi pecahan.'
        ],
        poin: [
          'JANGAN pernah menjumlahkan penyebut: 1/4 + 1/4 = 2/4 (= 1/2), BUKAN 2/8!',
          'Pada pembagian pecahan (a/b) ÷ (c/d), yang dibalik HANYA pecahan KEDUA (pembaginya), bukan pecahan pertama.',
          'Selalu sederhanakan jawaban akhir sampai pembilang dan penyebut tidak bisa dibagi lagi (FPB = 1).'
        ],
      },
    ],
    ringkasCepat: [
      'Pembilang (atas) = bagian yang diambil; penyebut (bawah) = jumlah seluruh potongan sama besar.',
      'Tambah dan kurang pecahan wajib menyamakan penyebut lewat KPK, lalu operasikan pembilangnya saja.',
      'Perkalian pecahan langsung atas × atas dan bawah × bawah; pembagian dibalik pecahan keduanya lalu dikali.',
      'Sederhanakan selalu hasil akhir dan cek apakah bisa ditulis sebagai pecahan campuran.'
    ],
  },
  'mat-1b-desimal-nilai-tempat': {
    id: 'mat-1b-desimal-nilai-tempat',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Bilangan Desimal & Nilai Tempat Persepuluhan–Perseribuan',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 1 },
    labRef: 'sd-pecahan',
    keywords: ['desimal', 'nilai tempat desimal', 'persepuluhan', 'perseratusan', 'perseribuan', 'tanda koma', 'operasi desimal', 'membandingkan desimal'],
    visual: {
      svg: V220A.svgPlaceValue('Nilai Tempat Bilangan Desimal 3,475', [
        { place: 'Satuan', digit: '3', value: '3 utuh', color: '#1d4ed8' },
        { comma: true },
        { place: 'Persepuluhan', digit: '4', value: '4/10 = 0,4', color: '#0f766e' },
        { place: 'Perseratusan', digit: '7', value: '7/100 = 0,07', color: '#d97706' },
        { place: 'Perseribuan', digit: '5', value: '5/1000 = 0,005', color: '#7c3aed' },
      ], 'Setiap geser 1 langkah ke KANAN koma, nilai dibagi 10 (1/10 → 1/100 → 1/1.000)'),
      caption: 'Tanda koma memisahkan bagian utuh di kiri dan bagian pecahan persepuluhan di kanan.',
      alt: 'Diagram nilai tempat desimal 3,475 menampilkan satuan 3, tanda koma, persepuluhan 4, perseratusan 7, dan perseribuan 5.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Desimal adalah Pecahan Berpenyebut 10, 100, atau 1.000',
        isi: [
          'Bilangan desimal sebenarnya bukan jenis angka asing—ia hanyalah cara singkat menulis pecahan yang penyebutnya 10, 100, 1.000, dan seterusnya tanpa garis per! Tanda koma (,) menjadi batas tegas antara bilangan utuh di kiri dan pecahan di kanan.',
          'Satu angka di belakang koma berarti penyebutnya 10 (persepuluhan, misal 0,4 = 4/10). Dua angka di belakang koma berarti penyebutnya 100 (perseratusan, misal 0,25 = 25/100). Tiga angka berarti penyebutnya 1.000 (perseribuan).',
          'Menambahkan angka nol di ujung paling KANAN desimal TIDAK mengubah nilainya: 0,5 = 0,50 = 0,500 (sama-sama bernilai setengah!). Trik ini sangat berguna saat membandingkan atau mengurangkan desimal.'
        ],
        poin: [
          '1 angka di belakang koma = persepuluhan (÷ 10); 2 angka = perseratusan (÷ 100); 3 angka = perseribuan (÷ 1.000).',
          '0,6 = 0,60 = 0,600 (nol di ekor kanan boleh ditambah untuk menyamakan panjang digit).',
          'Menambah atau mengurangkan desimal WAJIB meluruskan tanda koma secara vertikal.',
          'Untuk membandingkan 0,45 dan 0,5, samakan jumlah angka di belakang koma menjadi 0,45 vs 0,50 → jelas 0,5 lebih besar!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Aturan Operasi & Perkalian Desimal dengan 10, 100, 1.000',
        isi: [
          'Mengalikan atau membagi desimal dengan 10, 100, atau 1.000 cukup dengan menggeser tanda koma tanpa perlu bersusun panjang.'
        ],
        tabel: {
          headers: ['Operasi', 'Aturan Tanda Koma', 'Contoh'],
          rows: [
            ['Tambah / Kurang', 'Luruskan tanda koma sejajar ke bawah', '2,40 + 0,75 = 3,15'],
            ['Kali 10 / 100 / 1.000', 'Geser koma ke KANAN 1 / 2 / 3 langkah', '1,38 × 100 = 138'],
            ['Bagi 10 / 100 / 1.000', 'Geser koma ke KIRI 1 / 2 / 3 langkah', '45,6 ÷ 100 = 0,456'],
            ['Kali dua desimal', 'Kali seperti bulat, lalu jumlahkan banyak angka belakang koma', '0,4 × 0,12 → 4×12=48 (3 desimal) = 0,048'],
          ],
        },
        poin: [
          'Saat membagi dengan desimal (misal 6 ÷ 0,2), kalikan kedua bilangan dengan 10 agar pembagi jadi bulat: 60 ÷ 2 = 30.',
          'Cara membaca yang tepat: 0,25 dibaca "nol koma dua lima", bukan "nol koma dua puluh lima".'
        ],
        rumus: [
          { label: 'Desimal ke Pecahan', teks: '0,ab = ab / 100  →  0,35 = 35/100 = 7/20' },
          { label: 'Hitung Koma Perkalian', teks: 'Banyak angka belakang koma hasil = total dari kedua faktor' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Timbangan Digital & Latihan Pikir',
        isi: [
          'Di pasar buah modern atau pengukur tinggi badan, angka hampir selalu tampil dalam bentuk desimal seperti 1,45 m atau 2,35 kg. Kemampuan menjumlahkan dan membandingkan desimal langsung dipakai setiap hari.'
        ],
        poin: [
          'Latihan pikir membandingkan: urutkan 0,7; 0,68; 0,705 dari terbesar → ubah ke 3 desimal: 0,700; 0,680; 0,705 → urutan: 0,705 > 0,7 > 0,68.',
          'Latihan pikir pengurangan: 5 − 1,75 = 5,00 − 1,75 = 3,25 (tulis 5 sebagai 5,00 agar koma lurus).'
        ],
        contohAnalog: {
          tanya: 'Ayah membeli 2,4 kg mangga dan 1,75 kg duku. Berapa kilogram berat seluruh buah yang dibeli ayah?',
          langkah: [
            'Samakan banyaknya angka di belakang koma: 2,4 ditulis menjadi 2,40.',
            'Susun ke bawah dengan tanda koma lurus: 2,40 + 1,75.',
            'Jumlahkan dari kanan: perseratusan 0 + 5 = 5; persepuluhan 4 + 7 = 11 (tulis 1, simpan 1 ke satuan); satuan 2 + 1 + 1 = 4.',
            'Letakkan tanda koma lurus ke bawah sehingga menjadi 4,15.'
          ],
          hasil: 'Berat seluruh buah yang dibeli ayah adalah 4,15 kg.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan "Lebih Banyak Angka Berarti Lebih Besar"',
        isi: [
          'Banyak siswa keliru mengira 0,35 lebih besar daripada 0,4 hanya karena 35 terlihat lebih besar daripada 4.'
        ],
        poin: [
          'SALAH mengira 0,35 > 0,4! Padankan jadi 2 desimal: 0,35 vs 0,40 → jelas 0,40 (0,4) lebih besar.',
          'Jangan meluruskan digit paling kanan saat menjumlahkan desimal (seperti 2,4 + 1,75)—yang wajib lurus adalah TANDA KOMA-nya.',
          'Jangan lupa menyisipkan angka 0 di depan hasil perkalian desimal jika digitnya kurang (misal 0,2 × 0,3 = 0,06, bukan 0,6).'
        ],
      },
    ],
    ringkasCepat: [
      'Digit kanan koma berturut-turut bernilai persepuluhan (1/10), perseratusan (1/100), dan perseribuan (1/1.000).',
      'Menambah nol di ujung kanan desimal (0,4 = 0,40) tidak mengubah nilainya dan memudahkan perbandingan.',
      'Tambah dan kurang desimal wajib meluruskan tanda koma; perkalian menghitung total angka di belakang koma.',
      'Kali 10/100/1.000 geser koma ke kanan; bagi 10/100/1.000 geser koma ke kiri.'
    ],
  },
  'mat-1c-persen-konversi': {
    id: 'mat-1c-persen-konversi',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Persen & Konversi Pecahan ↔ Desimal ↔ Persen',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 1 },
    labRef: 'sd-pecahan',
    keywords: ['persen', 'perseratus', 'konversi pecahan desimal persen', 'diskon', 'potongan harga', 'mengubah ke persen', 'tabel konversi'],
    visual: {
      svg: V220A.svgRatioBars('Tiga Wajah untuk Satu Nilai yang Sama (Pecahan = Desimal = Persen)', [
        { label: '1/4 = 0,25 = 25%', units: 2, color: '#2563eb', note: '25 dari 100 kotak' },
        { label: '1/2 = 0,50 = 50%', units: 5, color: '#0f766e', note: '50 dari 100 kotak' },
        { label: '3/4 = 0,75 = 75%', units: 7, color: '#7c3aed', note: '75 dari 100 kotak' },
        { label: '4/4 = 1,00 = 100%', units: 10, color: '#d97706', note: '100% penuh utuh' },
      ], 'Persen (%) artinya "per seratus" — 100% selalu berarti 1 bagian utuh penuh'),
      caption: 'Pecahan, desimal, dan persen hanyalah tiga cara berbeda menulis bagian yang sama.',
      alt: 'Empat balok proporsional yang menunjukkan kesetaraan 1/4=25%, 1/2=50%, 3/4=75%, dan 1=100%.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Arti Tanda Persen (%) dalam Kehidupan Nyata?',
        isi: [
          'Kata "persen" berasal dari bahasa Latin per centum yang artinya "per seratus". Ketika baterai ponselmu tertulis 75%, artinya jika kapasitas baterai penuh dibagi menjadi 100 kotak kecil, sebanyak 75 kotak masih terisi daya (75/100 = 3/4).',
          'Persen sangat populer di toko, laporan cuaca, dan rapor karena semua besaran langsung disamakan ke standar 100 sehingga sangat mudah dibandingkan sekilas—kita langsung tahu diskon 30% lebih besar daripada diskon 25%.',
          'Pecahan biasa, desimal, dan persen adalah "tiga baju berbeda untuk orang yang sama". Kamu bisa berpindah di antara ketiganya kapan saja memakai aturan kali atau bagi 100.',
          "Bayangkan papan cokelat besar dipotong menjadi tepat 100 kotak kecil seragam: 25 kotak berarti 25% (seperempat papan), 50 kotak berarti 50% (separuh papan), dan 100 kotak berarti 100% (1 papan utuh)."
        ],
        poin: [
          'a% berarti a/100 (contoh: 40% = 40/100 = 2/5 = 0,4).',
          '100% = 100/100 = 1 bagian utuh; 50% = setengah; 25% = seperempat.',
          'Mengubah pecahan atau desimal ke persen: kalikan dengan 100% (atau ubah penyebut menjadi 100).',
          'Mengubah persen ke desimal: bagi 100 (geser koma 2 langkah ke kiri, misal 8% = 0,08).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Konversi Wajib Hafal & Rumus Diskon',
        isi: [
          'Menghafal pasangan pecahan–desimal–persen utama di bawah ini akan menghemat banyak waktu saat ujian STS, SAS, maupun TKA.'
        ],
        tabel: {
          headers: ['Pecahan Biasa', 'Penyebut 100', 'Desimal', 'Persen'],
          rows: [
            ['1/2', '50/100', '0,5', '50%'],
            ['1/4', '25/100', '0,25', '25%'],
            ['3/4', '75/100', '0,75', '75%'],
            ['1/5', '20/100', '0,2', '20%'],
            ['1/8', '12,5/100', '0,125', '12,5%'],
          ],
        },
        poin: [
          'Cari penyebut sahabat 100: 2 × 50, 4 × 25, 5 × 20, 10 × 10, 20 × 5, 25 × 4, 50 × 2.',
          'Menghitung persentase dari suatu bilangan: a% dari N = (a/100) × N.',
          'Harga setelah diskon d% = Harga Awal − Diskon = (100% − d%) × Harga Awal.'
        ],
        rumus: [
          { label: 'Ke Persen', teks: 'Pecahan × 100%  ·  Desimal × 100% (geser koma 2 kanan)' },
          { label: 'Diskon Belanja', teks: 'Potongan = (%Diskon ÷ 100) × Harga Awal' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Diskon Toko Buku & Latihan Pikir',
        isi: [
          'Saat melihat spanduk "Diskon 20%", kita bisa menghitung potongan harganya dalam hitungan detik memakai patokan 10% (cukup hilangkan satu angka nol di belakang!).'
        ],
        poin: [
          'Trik cepat 10%: 10% dari Rp80.000 = Rp8.000 → maka 20% = 2 × Rp8.000 = Rp16.000, dan 5% = setengah dari Rp8.000 = Rp4.000.',
          'Latihan pikir konversi: ubah 3/20 ke persen → kalikan atas-bawah dengan 5 → 15/100 = 15%.'
        ],
        contohAnalog: {
          tanya: 'Sebuah tas sekolah berharga Rp150.000 mendapat diskon 20%. Berapa rupiah harga tas yang harus dibayar setelah diskon?',
          langkah: [
            "Hitung besar potongan diskon 20% dari harga awal Rp150.000: (20 ÷ 100) × 150.000 = 20 × 1.500 = Rp30.000.",
            "Kurangkan harga awal dengan besar diskon: Rp150.000 − Rp30.000 = Rp120.000.",
            "Verifikasi dengan cara cepat persentase bayar (100% − 20% = 80%): (80 ÷ 100) × 150.000 = Rp120.000.",
            "Pastikan jawaban sesuai pertanyaan soal: yang ditanya adalah harga bayar setelah diskon, yaitu Rp120.000."
          ],
          hasil: 'Harga tas sekolah yang harus dibayar adalah Rp120.000.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Persen Satu Digit & Pertanyaan "Harga Bayar vs Diskon"',
        isi: [
          'Dua kesalahan ini sangat sering memotong nilai pada soal persen.'
        ],
        poin: [
          '5% ditulis sebagai desimal 0,05 (geser koma 2 langkah ke kiri), BUKAN 0,5! Karena 0,5 = 50%.',
          'Baca pertanyaan diskon baik-baik: apakah yang ditanya "besar potongan harganya" (Rp30.000) atau "harga yang harus dibayar" (Rp120.000)?',
          'Pada pecahan yang penyebutnya bukan faktor 100 (seperti 3/8), kalikan 3 × 100 = 300 lalu bagi 8 = 37,5%.'
        ],
      },
    ],
    ringkasCepat: [
      'Persen (%) berarti per seratus; 100% selalu menyatakan satu bagian utuh penuh.',
      'Ubah pecahan/desimal ke persen dengan × 100%; ubah persen ke desimal dengan ÷ 100 (geser koma 2 kiri).',
      'Hafalkan konversi inti: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, dan 1/8 = 12,5%.',
      'Bedakan besar potongan diskon dengan harga akhir yang harus dibayar setelah dikurangi diskon.'
    ],
  },
  'mat-16-pecahan-senilai': {
    id: 'mat-16-pecahan-senilai',
    mapel: 'matematika',
    kelas: [5],
    judul: 'Pecahan Senilai & Menyederhanakan Pecahan',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 16 },
    labRef: 'sd-pecahan',
    keywords: ['pecahan senilai', 'menyederhanakan pecahan', 'fpb pecahan', 'uji kali silang', 'bentuk paling sederhana', 'pembilang penyebut'],
    visual: {
      svg: V220A.svgFractionPie('Tiga Pecahan Berbeda Angka tetapi Sama Besar (Senilai)', [
        { num: 1, den: 2, label: '1/2', sub: 'Asal', color: '#2563eb' },
        { num: 2, den: 4, label: '2/4', sub: '× 2 atas & bawah', color: '#0f766e' },
        { num: 4, den: 8, label: '4/8', sub: '× 4 atas & bawah', color: '#7c3aed' },
      ], '1/2 = 2/4 = 4/8 karena luas daerah terarsirnya persis sama besar'),
      caption: 'Memotong kue menjadi bagian lebih kecil tidak mengubah banyaknya kue yang kamu makan.',
      alt: 'Tiga lingkaran pecahan memperlihatkan 1/2, 2/4, dan 4/8 memiliki daerah arsir tepat setengah lingkaran.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Sama Besar Bagiannya, Berbeda Nama Pecahannya',
        isi: [
          'Ambil dua batang cokelat berukuran sama. Batang pertama dipotong jadi 2 bagian lalu kamu makan 1 potong (1/2). Batang kedua dipotong jadi 6 bagian lalu kamu makan 3 potong (3/6). Apakah jumlah cokelat yang kamu makan sama banyak? Ya, persis sama setengah batang!',
          'Pecahan-pecahan yang melambangkan besar bagian yang sama disebut PECAHAN SENILAI. Secara matematis, kita mengalikan pecahan dengan bentuk lain dari angka 1 (seperti 2/2, 3/3, atau 4/4) sehingga nilainya tidak berubah.',
          'Sebaliknya, menyederhanakan pecahan berarti mengecilkan angka pembilang dan penyebut dengan membagi keduanya oleh angka yang SAMA hingga tidak bisa dibagi lagi (paling cepat membagi langsung dengan FPB keduanya).'
        ],
        poin: [
          'Pecahan senilai diperoleh dengan MENGALI atau MEMBAGI pembilang dan penyebut oleh bilangan bulat positif yang sama.',
          'Pecahan disebut paling sederhana apabila FPB dari pembilang dan penyebutnya adalah 1.',
          'Untuk menguji apakah a/b senilai dengan c/d, cek hasil kali silangnya: jika a × d = b × c, maka keduanya PASTI senilai.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Aturan Pecahan Senilai, Uji Silang & Penyederhanaan',
        isi: [
          'Gunakan dua jalur ini: perkalian untuk mencari pecahan senilai berangka lebih besar, dan pembagian FPB untuk mencari bentuk paling sederhana.'
        ],
        tabel: {
          headers: ['Tujuan', 'Operasi Atas & Bawah', 'Contoh'],
          rows: [
            ['Cari pecahan senilai', 'Kali angka yang sama (× n)', '2/3 = (2×4)/(3×4) = 8/12'],
            ['Sederhanakan bertahap', 'Bagi 2, 3, atau 5 berulang', '18/24 ÷2 → 9/12 ÷3 → 3/4'],
            ['Sederhanakan 1 langkah', 'Bagi langsung dengan FPB', '18/24 ÷6 → 3/4 (FPB = 6)'],
            ['Uji senilai (kali silang)', 'Cek a × d = b × c', '3/5 dan 9/15 → 3×15 = 5×9 = 45 (YA)'],
          ],
        },
        poin: [
          'Ciri habis dibagi 2: angka terakhir genap; habis dibagi 5: berakhiran 0 atau 5; habis dibagi 3: jumlah semua digitnya kelipatan 3.'
        ],
        rumus: [
          { label: 'Pecahan Senilai', teks: 'a/b = (a × n)/(b × n) = (a ÷ k)/(b ÷ k)  (n, k ≠ 0)' },
          { label: 'Uji Silang', teks: 'a/b = c/d  jika dan hanya jika  a × d = b × c' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Melengkapi Pecahan & Latihan Pikir',
        isi: [
          'Saat menyederhanakan skor kuis atau perbandingan resep, bentuk paling sederhana membuat angka jauh lebih enak dibaca.'
        ],
        poin: [
          'Latihan pikir melengkapi titik-titik: 3/7 = …/28. Karena penyebut 7 dikali 4 menjadi 28, pembilang 3 juga dikali 4 → 12/28.',
          'Latihan pikir uji cepat: apakah 4/6 senilai dengan 10/15? Cek silang: 4 × 15 = 60 dan 6 × 10 = 60 → YA, keduanya senilai dengan 2/3!'
        ],
        contohAnalog: {
          tanya: 'Dari 42 bibit cabai yang ditanam kelompok kelas 5, sebanyak 28 bibit sudah bertunas. Tuliskan bagian bibit yang sudah bertunas dalam bentuk pecahan paling sederhana.',
          langkah: [
            'Tuliskan pecahan awalnya: 28/42.',
            'Cari FPB dari 28 dan 42: faktorisasi 28 = 2² × 7 dan 42 = 2 × 3 × 7 → FPB = 2 × 7 = 14.',
            'Bagi pembilang dan penyebut dengan 14: (28 ÷ 14)/(42 ÷ 14) = 2/3.',
            'Periksa: FPB(2, 3) = 1, jadi 2/3 sudah paling sederhana.'
          ],
          hasil: 'Bagian bibit cabai yang sudah bertunas adalah 2/3 bagian.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Dilarang Menambah atau Mengurang Atas dan Bawah!',
        isi: [
          'Kesalahan konsep terbesar pada pecahan senilai adalah mengira menambah angka sama ke atas dan bawah menghasilkan pecahan yang sama.'
        ],
        poin: [
          '1/2 TIDAK senilai dengan (1+2)/(2+2) = 3/4! Hanya operasi KALI (×) dan BAGI (÷) yang menjaga nilai pecahan tetap sama.',
          'Jangan berhenti menyederhanakan di tengah jalan: 12/18 = 6/9 belum paling sederhana karena masih bisa dibagi 3 lagi menjadi 2/3.',
          'Pastikan pembilang dan penyebut dibagi dengan angka yang SAMA persis.'
        ],
      },
    ],
    ringkasCepat: [
      'Pecahan senilai dibuat dengan mengali atau membagi pembilang dan penyebut oleh bilangan yang sama (bukan 0).',
      'Menambah atau mengurangkan atas dan bawah dengan angka sama MERUSAK nilai pecahan.',
      'Cara tercepat menyederhanakan pecahan adalah membagi pembilang dan penyebut langsung dengan FPB-nya.',
      'Uji kali silang (a × d = b × c) memastikan dua pecahan benar-benar senilai.'
    ],
  },
  'mat-4a-fpb-kpk': {
    id: 'mat-4a-fpb-kpk',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Faktorisasi Prima, FPB & KPK',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 4 },
    keywords: ['fpb', 'kpk', 'faktorisasi prima', 'bilangan prima', 'pohon faktor', 'faktor persekutuan terbesar', 'kelipatan persekutuan terkecil', 'jadwal bersamaan'],
    visual: {
      svg: V220A.svgFactorTree('Pohon Faktor Prima 24 dan 36 untuk Mencari FPB & KPK', 'Dari 24 = 2³ × 3 dan 36 = 2² × 3² → FPB = 2² × 3 = 12 · KPK = 2³ × 3² = 72'),
      caption: 'Lingkaran hijau adalah bilangan prima (ujung cabang pohon faktor yang tak bisa dibagi lagi).',
      alt: 'Dua pohon faktor prima berdampingan untuk bilangan 24 dan 36 menghasilkan FPB 12 dan KPK 72.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Bilangan Prima Seperti Batu Bata Pembangun Angka?',
        isi: [
          'Bilangan prima adalah bilangan asli lebih dari 1 yang hanya memiliki tepat dua faktor: 1 dan dirinya sendiri, yaitu 2, 3, 5, 7, 11, 13, 17, 19, dan seterusnya. Setiap bilangan komposit (seperti 24 atau 36) dapat dipecah menjadi perkalian bilangan-bilangan prima unik seperti menyusun balok Lego.',
          'FPB (Faktor Persekutuan Terbesar) dipakai saat kita ingin MEMBAGI beberapa jenis barang ke dalam paket-paket sebanyak mungkin secara sama rata tanpa sisa. Hasil FPB selalu lebih kecil atau sama dengan bilangan terkecilnya.',
          'KPK (Kelipatan Persekutuan Terkecil) dipakai saat dua atau tiga kejadian berulang dengan selang waktu berbeda (seperti lampu berkedip atau jadwal latihan) lalu kita mencari kapan mereka bertemu BERSAMAAN lagi. Hasil KPK selalu lebih besar atau sama dengan bilangan terbesarnya.'
        ],
        poin: [
          'Bilangan prima terkecil sekaligus satu-satunya bilangan prima genap adalah 2.',
          'Kata kunci FPB: dibagikan sama rata, jumlah paket/keranjang terbanyak, potongan terpanjang tanpa sisa.',
          'Kata kunci KPK: bersama-sama lagi, berbarengan, serentak, setiap … hari/menit sekali.',
          'Hubungan istimewa dua bilangan a dan b: FPB(a, b) × KPK(a, b) = a × b.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Aturan Emas Pangkat Faktorisasi Prima (FPB vs KPK)',
        isi: [
          'Setelah menulis faktorisasi prima kedua bilangan dalam bentuk pangkat, ikuti perbedaan tegas antara FPB dan KPK di tabel berikut.'
        ],
        tabel: {
          headers: ['Aspek', 'FPB (Faktor Persekutuan Terbesar)', 'KPK (Kelipatan Persekutuan Terkecil)'],
          rows: [
            ['Faktor prima yang diambil', 'HANYA yang SAMA di semua bilangan', 'SEMUA faktor prima yang muncul'],
            ['Pangkat yang dipilih', 'Pangkat TERKECIL', 'Pangkat TERBESAR'],
            ['Contoh: 24 (2³×3) & 36 (2²×3²)', '2² × 3 = 4 × 3 = 12', '2³ × 3² = 8 × 9 = 72'],
            ['Contoh soal cerita', 'Membagi 24 jeruk & 36 apel ke paket', 'Bus A tiap 24 mnt, Bus B tiap 36 mnt'],
          ],
        },
        poin: [
          'Jika tidak ada faktor prima yang sama (misal 8 dan 15), maka FPB = 1 dan KPK = hasil kali keduanya (120).',
          'Selalu mulai membagi pohon faktor dari prima terkecil (2, lalu 3, 5, 7, …) agar tidak ada faktor terlewat.'
        ],
        rumus: [
          { label: 'FPB', teks: 'Faktor prima SAMA saja → pilih PANGKAT TERKECIL' },
          { label: 'KPK', teks: 'SEMUA faktor prima → pilih PANGKAT TERBESAR' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Jadwal & Paket Hadiah + Latihan Pikir',
        isi: [
          'Selain untuk soal cerita jadwal dan pembagian bingkisan, FPB digunakan untuk menyederhanakan pecahan, sedangkan KPK digunakan untuk menyamakan penyebut pecahan!'
        ],
        poin: [
          'Latihan pikir FPB: 30 buku dan 45 pensil dibagi rata ke paket terbanyak → FPB(30, 45) = 15 paket (isi tiap paket: 2 buku & 3 pensil).',
          'Latihan pikir uji hubungan: jika FPB(12, 18) = 6, maka KPK = (12 × 18) ÷ 6 = 36.'
        ],
        contohAnalog: {
          tanya: 'Lampu taman A menyala setiap 8 detik sekali dan lampu taman B menyala setiap 12 detik sekali. Pada detik ke-0 keduanya menyala bersamaan. Pada detik ke berapa keduanya menyala bersamaan lagi untuk pertama kalinya?',
          langkah: [
            'Karena mencari waktu menyala bersamaan berikutnya, kita gunakan KPK dari 8 dan 12.',
            'Buat faktorisasi prima: 8 = 2³ dan 12 = 2² × 3.',
            'Ambil semua faktor prima (2 dan 3) dengan pangkat terbesar: KPK = 2³ × 3 = 8 × 3 = 24.',
            'Cek kelipatan: 8 (8, 16, 24) dan 12 (12, 24) bertemu pertama kali di 24.'
          ],
          hasil: 'Kedua lampu taman menyala bersamaan lagi pada detik ke-24.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Angka 1 Bukan Bilangan Prima & Jangan Tertukar Pangkat!',
        isi: [
          'Tiga miskonsepsi ini paling sering membuat jawaban FPB dan KPK tertukar.'
        ],
        poin: [
          'Angka 1 BUKAN bilangan prima karena hanya memiliki 1 faktor (dirinya sendiri), padahal bilangan prima wajib punya tepat 2 faktor.',
          'Angka 9 dan 15 juga BUKAN prima (9 = 3 × 3, 15 = 3 × 5)—jangan mengira semua bilangan ganjil adalah prima!',
          'Ingat kebalikan kata: FPB berakhiran "TerBESAR" tetapi memilih pangkat terKECIL; KPK berakhiran "TerKECIL" tetapi memilih pangkat terBESAR.'
        ],
      },
    ],
    ringkasCepat: [
      'Bilangan prima mulai dari 2, 3, 5, 7, 11, 13, … (angka 1 bukan bilangan prima).',
      'FPB mengambil faktor prima yang sama saja dengan pangkat terkecil (untuk soal membagi sama rata).',
      'KPK mengambil semua faktor prima dengan pangkat terbesar (untuk soal bertemu bersamaan lagi).',
      'Cek jawaban: FPB ≤ bilangan terkecil, KPK ≥ bilangan terbesar, dan FPB × KPK = a × b.'
    ],
  },
  'mat-4b-pola-barisan': {
    id: 'mat-4b-pola-barisan',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Pola & Barisan Bilangan (Aritmetika, Geometri & Bertingkat)',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 4 },
    keywords: ['pola bilangan', 'barisan bilangan', 'barisan aritmetika', 'barisan geometri', 'beda tetap', 'pola bertingkat', 'bilangan persegi', 'suku ke-n'],
    visual: {
      svg: V220A.svgCompareCards('Empat Jenis Pola Bilangan yang Sering Muncul', [
        { badge: 'Beda Tetap', head: 'Aritmetika (+ / −)', line1: '4, 9, 14, 19, 24 (+5)', line2: 'Selisih dua suku berurutan selalu sama' },
        { badge: 'Rasio Tetap', head: 'Geometri (× / ÷)', line1: '3, 6, 12, 24, 48 (×2)', line2: 'Tiap suku dikali/dibagi angka tetap' },
        { badge: 'Bertingkat', head: 'Selisih Berubah Teratur', line1: '2, 5, 10, 17, 26 (+3,+5,+7,+9)', line2: 'Selisihnya membentuk pola baru (+2)' },
        { badge: 'Khusus', head: 'Persegi & Fibonacci', line1: '1, 4, 9, 16, 25 (n²)', line2: 'Fibonacci: 1, 1, 2, 3, 5, 8 (jumlah 2 kiri)' },
      ], 'Langkah pertama membaca pola bilangan: tulis panah selisih atau pengali di antara tiap pasangan angka'),
      caption: 'Mengenali keempat keluarga pola bilangan membuat soal deret angka langsung terbaca.',
      alt: 'Empat kartu perbandingan jenis pola bilangan: aritmetika, geometri, bertingkat, serta persegi dan Fibonacci.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Cara Detektif Membaca Rahasia Barisan Bilangan',
        isi: [
          'Barisan bilangan adalah sederet angka yang disusun menurut aturan tertentu. Setiap angka di dalam barisan disebut SUKU: angka pertama disebut suku ke-1 (U₁), angka kedua suku ke-2 (U₂), dan seterusnya.',
          'Bagaimana cara cepat menemukan aturan sebuah barisan? Selalu mulai dengan menghitung SELISIH antara dua suku berdekatan (U₂ − U₁, U₃ − U₂, U₄ − U₃). Jika selisihnya konstan, itu barisan aritmetika. Jika selisihnya ikut bertambah teratur, itu pola bertingkat!',
          'Jika angkanya melonjak sangat cepat atau menyusut drastis (seperti 2, 6, 18, 54 atau 80, 40, 20, 10), segera uji PERKALIAN atau PEMBAGIAN antar suku (barisan geometri).'
        ],
        poin: [
          'Barisan aritmetika: tiap langkah ditambah/dikurangi beda tetap b (rumus Uₙ = a + (n − 1) × b).',
          'Barisan geometri: tiap langkah dikali/dibagi rasio tetap r.',
          'Pola bilangan persegi: 1², 2², 3², 4², 5² = 1, 4, 9, 16, 25.',
          'Pola bilangan segitiga: 1, 3, 6, 10, 15 (selisihnya +2, +3, +4, +5; rumus n(n + 1) ÷ 2).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Suku ke-n untuk Menebak Posisi Jauh Tanpa Mengurut Manual',
        isi: [
          'Jika soal menanyakan suku ke-20 dari barisan 5, 8, 11, 14, …, menulis satu per satu sampai 20 suku terlalu lama. Rumus suku ke-n langsung melompat ke target!'
        ],
        visual: {
          svg: V220A.svgFlowSteps('Alur Menentukan Suku ke-10 dari 5, 8, 11, 14, …', [
            { head: 'Suku awal (a)', line1: 'a = 5', line2: 'Angka pertama', line3: 'U₁ = 5' },
            { head: 'Cari beda (b)', line1: '8 − 5 = 3', line2: '11 − 8 = 3 (tetap)', line3: 'b = +3' },
            { head: 'Hitung lompatan', line1: 'Ke suku ke-10', line2: 'butuh 10 − 1 = 9', line3: '9 lompatan' },
            { head: 'Hasil U₁₀', line1: '5 + (9 × 3)', line2: '= 5 + 27', line3: '= 32' },
          ], 'Mengapa (n − 1)? Karena dari suku ke-1 ke suku ke-10 hanya ada 9 kali lompatan, bukan 10!'),
          caption: 'Memahami arti (n − 1) sebagai banyaknya lompatan membuat rumus mudah diingat seumur hidup.',
          alt: 'Diagram 4 langkah mencari suku ke-10 dari barisan 5, 8, 11, 14 dengan hasil 32.',
        },
        poin: [
          'Pada pola selang-seling (larik ganda), pisahkan suku ganjil (ke-1, 3, 5) dan suku genap (ke-2, 4, 6) menjadi dua barisan terpisah.',
          'Pada barisan Fibonacci, suku berikutnya adalah jumlah tepat DUA suku sebelumnya.'
        ],
        tabel: {
          headers: ["Jenis Barisan", "Ciri Antar Suku", "Rumus / Pola", "Contoh"],
          rows: [
            ["Aritmetika", "Beda (selisih) tetap (+ / −)", "Uₙ = a + (n − 1) × b", "5, 8, 11, 14 (+3)"],
            ["Geometri", "Rasio (pengali) tetap (× / ÷)", "Uₙ = a × rⁿ⁻¹", "3, 6, 12, 24 (×2)"],
            ["Bertingkat", "Selisihnya membentuk pola baru", "Cek selisih tingkat 1 & 2", "2, 5, 10, 17 (+3,+5,+7)"],
            ["Persegi & Segitiga", "Luas persegi / tumpukan bola", "n²  ·  n(n + 1) ÷ 2", "1, 4, 9, 16 · 1, 3, 6, 10"],
            ["Fibonacci", "Jumlah 2 suku sebelumnya", "Uₙ = Uₙ₋₁ + Uₙ₋₂", "1, 1, 2, 3, 5, 8, 13"],
          ],
        },
        rumus: [
          { label: 'Suku ke-n Aritmetika', teks: 'Uₙ = a + (n − 1) × b' },
          { label: 'Pola Persegi & Segitiga', teks: 'Persegi: Uₙ = n²  ·  Segitiga: Uₙ = n × (n + 1) ÷ 2' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Susunan Kursi Aula & Latihan Pikir',
        isi: [
          'Di gedung teater atau stadion, tiap baris kursi ke belakang biasanya bertambah 2 atau 4 kursi agar pandangan penonton lebih luas—itu adalah penerapan nyata barisan aritmetika.'
        ],
        poin: [
          'Latihan pikir bertingkat: 3, 6, 11, 18, 27, ___ → cek selisihnya: +3, +5, +7, +9 → selisih berikutnya +11 → 27 + 11 = 38.',
          'Latihan pikir geometri: 2, 6, 18, 54, ___ → selalu × 3 → 54 × 3 = 162.'
        ],
        contohAnalog: {
          tanya: 'Di aula pertunjukan, baris pertama memiliki 12 kursi, baris kedua 15 kursi, baris ketiga 18 kursi, dan seterusnya selalu bertambah tetap. Berapa banyak kursi pada baris ke-9?',
          langkah: [
            'Tentukan suku pertama: a = 12 kursi.',
            'Tentukan beda tetap tiap baris: b = 15 − 12 = 3 (cek: 18 − 15 = 3, cocok).',
            'Dari baris ke-1 ke baris ke-9 ada (9 − 1) = 8 kali penambahan.',
            'Hitung U₉ = 12 + (8 × 3) = 12 + 24 = 36 kursi.'
          ],
          hasil: 'Pada baris ke-9 terdapat 36 kursi.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Mengalikan b dengan n Langsung!',
        isi: [
          'Kesalahan paling sering pada barisan aritmetika adalah lupa mengurangkan 1 pada banyaknya lompatan.'
        ],
        poin: [
          'Dari suku ke-1 ke suku ke-9 hanya ada 8 lompatan (9 − 1), BUKAN 9 lompatan! Mengalikan 12 + 9×3 memberi suku ke-10, bukan ke-9.',
          'Jangan berhenti mengecek hanya pada 2 angka pertama: 1, 2, 4 bisa dikira +1 lalu salah, padahal ×2 (1, 2, 4, 8) atau bertingkat (+1, +2, +3 → 1, 2, 4, 7). Wajib cek minimal 3–4 suku!',
          'Pada barisan menurun (misal 50, 44, 38), bedanya negatif (−6), sehingga makin ke kanan makin kecil.'
        ],
      },
    ],
    ringkasCepat: [
      'Cek dulu selisih antar suku berdekatan; jika melonjak tajam, uji rasio perkalian atau pembagian.',
      'Rumus suku ke-n aritmetika Uₙ = a + (n − 1) × b karena dari suku ke-1 ke suku ke-n ada (n − 1) lompatan.',
      'Kenali pola khusus: bertingkat (selisihnya berpola), persegi (n²), segitiga, dan Fibonacci.',
      'Selalu verifikasi aturan pola pada minimal 3 pasangan suku agar tidak salah tebak.'
    ],
  },
  'mat-5a-satuan-panjang-berat-waktu': {
    id: 'mat-5a-satuan-panjang-berat-waktu',
    mapel: 'matematika',
    kelas: [3, 4, 5, 6],
    judul: 'Satuan Panjang, Berat, Volume & Durasi Waktu',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 5 },
    labRef: 'sd-takaran',
    keywords: ['satuan panjang', 'satuan berat', 'tangga satuan', 'konversi satuan', 'kilometer', 'kilogram', 'ton kuintal', 'durasi waktu', 'liter'],
    visual: {
      svg: V220A.svgUnitStairs('Tangga Satuan Panjang (km sampai mm)', ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], 'Turun 1 tangga: × 10', 'Naik 1 tangga: ÷ 10', 'Tangga satuan berat memakai pola sama: kg → hg(ons) → dag → g → dg → cg → mg'),
      caption: 'Hitung jumlah lompatan tangga untuk menentukan berapa nol yang ditambah atau digeser.',
      alt: 'Tangga tujuh anak tangga dari km hingga mm dengan panah merah turun kali 10 dan panah hijau naik bagi 10.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Memakai Tangga Satuan Baku?',
        isi: [
          'Dahulu orang mengukur panjang dengan jengkal tangan atau langkah kaki, padahal jengkal anak berbeda dengan jengkal orang dewasa. Karena itu seluruh dunia memakai sistem metrik baku berbasis 10 (km–mm untuk panjang, kg–mg untuk berat/massa, dan liter untuk volume cair).',
          'Bayangkan tangga 7 anak tangga: setiap turun 1 tangga ke satuan lebih kecil, angkanya menjadi 10 kali lebih banyak (× 10) karena dibutuhkan lebih banyak potongan kecil untuk panjang yang sama. Sebaliknya, setiap naik 1 tangga, angkanya dibagi 10 (÷ 10).',
          'Khusus satuan WAKTU, basisnya BUKAN 10 melainkan 60! Inilah sebabnya 1 jam = 60 menit dan 1 menit = 60 detik—kita tidak boleh mengurangkan jam dan menit seperti angka desimal biasa.'
        ],
        poin: [
          'Panjang: 1 km = 1.000 m; 1 m = 100 cm; 1 cm = 10 mm.',
          'Berat khusus: 1 ton = 1.000 kg; 1 kuintal = 100 kg; 1 kg = 10 ons (hg) = 1.000 gram.',
          'Volume penting: 1 liter = 1 dm³ = 1.000 mL = 1.000 cm³ (cc).',
          'Waktu: 1 jam = 60 menit = 3.600 detik; 1 hari = 24 jam; 1 abad = 100 tahun; 1 windu = 8 tahun; 1 dasawarsa = 10 tahun.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Konversi Penting & Cara Meminjam 60 Menit',
        isi: [
          'Jika operasi melibatkan satuan berbeda (misal 2,5 m + 80 cm), samakan dulu seluruhnya ke satuan yang diminta pada jawaban akhir.'
        ],
        tabel: {
          headers: ['Besaran', 'Konversi Sering Dipakai', 'Tips Cepat'],
          rows: [
            ['Panjang', '1 km = 1.000 m = 100.000 cm', 'km → m turun 3 tangga (× 1.000)'],
            ['Berat', '1 ton = 10 kuintal = 1.000 kg', '1 kg = 10 ons = 1.000 g'],
            ['Volume', '1 m³ = 1.000 liter · 1 liter = 1.000 mL', 'Tangga kubik (³): tiap tangga ×/÷ 1.000'],
            ['Waktu', '1 jam = 60 mnt · 1 mnt = 60 dtk', 'Pinjam 1 jam = tambah +60 menit'],
          ],
        },
        poin: [
          'Menghitung durasi waktu = Waktu Selesai − Waktu Mulai (pisahkan kolom jam dan kolom menit).',
          'Jika menit selesai < menit mulai, pinjam 1 jam dari kolom jam lalu tambahkan 60 ke kolom menit!'
        ],
        rumus: [
          { label: 'Durasi Waktu', teks: 'Durasi = Waktu Selesai − Waktu Mulai (1 jam = 60 menit)' },
          { label: 'Tangga Luas & Volume', teks: 'Pangkat ² tiap tangga ×/÷ 100  ·  Pangkat ³ tiap tangga ×/÷ 1.000' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Menghitung Durasi Belajar & Latihan Pikir',
        isi: [
          'Menghitung lama kegiatan yang melewati pergantian jam (misalnya mulai 08.45 selesai 10.20) paling aman dilakukan dengan meminjam 60 menit atau melompat ke jam bulat 09.00 dulu.'
        ],
        poin: [
          'Latihan pikir berat: truk mengangkut 1,5 ton beras dan 4 kuintal gula → 1.500 kg + 400 kg = 1.900 kg.',
          'Latihan pikir waktu: 2,5 jam = 2 jam + (0,5 × 60 menit) = 2 jam 30 menit (BUKAN 2 jam 50 menit!).'
        ],
        contohAnalog: {
          tanya: 'Lomba melukis dimulai pukul 08.40 dan berakhir pukul 11.15. Berapa jam dan berapa menit lama lomba melukis tersebut?',
          langkah: [
            'Susun pengurangan waktu: 11 jam 15 menit − 08 jam 40 menit.',
            'Karena 15 menit < 40 menit, pinjam 1 jam dari 11 jam → 11 jam 15 menit berubah menjadi 10 jam (15 + 60) menit = 10 jam 75 menit.',
            'Kurangkan kolom menit: 75 − 40 = 35 menit.',
            'Kurangkan kolom jam: 10 − 8 = 2 jam.'
          ],
          hasil: 'Lama lomba melukis adalah 2 jam 35 menit (atau 155 menit).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Desimal Jam & Pinjam 100 pada Menit',
        isi: [
          'Dua kesalahan ini hampir selalu muncul di soal pengukuran kelas 4–6.'
        ],
        poin: [
          '1,5 jam BUKAN 1 jam 50 menit! 0,5 jam = setengah dari 60 menit = 30 menit (1,5 jam = 1 jam 30 menit).',
          'Saat meminjam 1 jam ke kolom menit, tambahkan +60 menit, BUKAN +100 menit!',
          'Jangan lupa beda tangga pangkat: m → cm dikali 100, tetapi m² → cm² dikali 10.000, dan m³ → cm³ dikali 1.000.000.'
        ],
      },
    ],
    ringkasCepat: [
      'Tangga satuan panjang & berat berbasis 10: turun 1 tangga × 10, naik 1 tangga ÷ 10.',
      'Ingat konversi baku: 1 ton = 1.000 kg, 1 kuintal = 100 kg, 1 liter = 1 dm³ = 1.000 mL.',
      'Satuan waktu berbasis 60: saat meminjam 1 jam, kolom menit bertambah +60 menit.',
      'Selalu ubah desimal jam ke menit dengan mengalikan bagian desimalnya dengan 60.'
    ],
  },
  'mat-5b-kecepatan-jarak-waktu': {
    id: 'mat-5b-kecepatan-jarak-waktu',
    mapel: 'matematika',
    kelas: [5, 6],
    judul: 'Kecepatan, Jarak, Waktu & Debit Air',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 5 },
    labRef: 'sd-jam',
    keywords: ['kecepatan', 'jarak', 'waktu tempuh', 'segitiga jkw', 'debit', 'volume air', 'km per jam', 'berpapasan'],
    visual: {
      svg: V220A.svgTriangleFormula('Segitiga Rumus J–K–W (Jarak, Kecepatan, Waktu)', 'J', 'K', 'W', [
        'Tutup J →  Jarak (J) = K × W',
        'Tutup K →  Kecepatan (K) = J ÷ W',
        'Tutup W →  Waktu (W) = J ÷ K',
      ], 'Sama persis dengan Debit (D), Volume (V), Waktu (W): V di atas, D dan W di bawah!'),
      caption: 'Tutup huruf yang ingin dicari pada segitiga: bersampingan berarti kali (×), atas-bawah berarti bagi (÷).',
      alt: 'Segitiga rumus J di atas serta K dan W di bawah beserta tiga rumus turunan jarak, kecepatan, dan waktu.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Arti Kecepatan 60 km/jam dan Debit 15 liter/menit?',
        isi: [
          'Kecepatan menyatakan seberapa jauh jarak yang ditempuh dalam setiap 1 satuan waktu. Jika sepeda motor melaju dengan kecepatan 60 km/jam, artinya dalam 1 jam ia menempuh 60 km, dalam 2 jam menempuh 120 km, dan dalam setengah jam menempuh 30 km.',
          'Konsep yang kembar persis dengan kecepatan adalah DEBIT air. Jika keran kamar mandi memiliki debit 15 liter/menit, artinya setiap 1 menit mengalir 15 liter air—sehingga dalam 4 menit bak terisi 60 liter air.',
          'Kunci sukses semua soal kecepatan dan debit adalah MENYAMAKAN SATUAN terlebih dahulu! Jika jarak dalam km dan kecepatan dalam km/jam, maka waktu WAJIB dalam jam (jangan dibiarkan menit!).',
          "Amati jarum speedometer saat dibonceng orang tua: jika jarum menunjuk 40 km/jam secara stabil, bayangkan setiap 1 jam perjalanan kamu menempuh 40 km, dan dalam setengah jam kamu menempuh tepat 20 km."
        ],
        poin: [
          'Jarak (J) berada di puncak segitiga karena jarak didapat dari perkalian kecepatan × waktu.',
          'Volume (V) berada di puncak segitiga debit karena volume didapat dari perkalian debit × waktu.',
          'Waktu tiba = Waktu berangkat + Waktu tempuh (tambahkan juga waktu istirahat jika ada!).',
          'Dua kendaraan saling mendekat (berpapasan): jumlahkan kecepatan keduanya → W_papasan = Jarak total ÷ (K₁ + K₂).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Konversi Waktu ke Pecahan Jam & Rumus Debit',
        isi: [
          'Mengubah menit menjadi pecahan jam mencegah kesalahan hitung desimal berulang.'
        ],
        tabel: {
          headers: ['Menit', 'Pecahan Jam', 'Desimal Jam', 'Contoh Jarak pada 60 km/jam'],
          rows: [
            ['15 menit', '1/4 jam', '0,25 jam', '15 km'],
            ['20 menit', '1/3 jam', '— (pakai 1/3)', '20 km'],
            ['30 menit', '1/2 jam', '0,5 jam', '30 km'],
            ['45 menit', '3/4 jam', '0,75 jam', '45 km'],
          ],
        },
        poin: [
          'Kecepatan rata-rata perjalanan dua tahap = (Jarak total) ÷ (Waktu total), BUKAN rata-rata dua angka kecepatannya.',
          'Konversi kecepatan umum: 36 km/jam = 10 m/detik (bagi 3,6 untuk mengubah km/jam ke m/detik).'
        ],
        rumus: [
          { label: 'Segitiga JKW', teks: 'J = K × W   ·   K = J ÷ W   ·   W = J ÷ K' },
          { label: 'Segitiga Debit VDW', teks: 'V = D × W   ·   D = V ÷ W   ·   W = V ÷ D' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Perjalanan Kereta & Pengisian Bak Air',
        isi: [
          'Setiap kali merencanakan keberangkatan agar tidak terlambat sampai di sekolah atau stasiun, kita menggunakan perhitungan waktu tempuh J ÷ K.'
        ],
        poin: [
          'Latihan pikir debit: selang berdebit 12 liter/menit mengisi tangki 180 liter → W = 180 ÷ 12 = 15 menit.',
          'Latihan pikir berpapasan: jarak dua kota 150 km; mobil A (40 km/jam) & mobil B (60 km/jam) berangkat bersamaan → W = 150 ÷ (40 + 60) = 1,5 jam = 1 jam 30 menit.'
        ],
        contohAnalog: {
          tanya: 'Paman mengendarai mobil dari kota P ke kota Q sejauh 135 km dengan kecepatan rata-rata 60 km/jam. Jika paman berangkat pukul 07.30 tanpa berhenti, pukul berapa paman tiba di kota Q?',
          langkah: [
            'Hitung waktu tempuh: W = J ÷ K = 135 ÷ 60.',
            'Sederhanakan: 135/60 = 2 sisa 15/60 = 2 1/4 jam.',
            'Ubah 1/4 jam ke menit: 1/4 × 60 = 15 menit → waktu tempuh = 2 jam 15 menit.',
            'Tambahkan ke waktu berangkat: 07.30 + 02.15 = 09.45.'
          ],
          hasil: 'Paman tiba di kota Q pada pukul 09.45.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Waspadai Satuan Berbeda & Desimal 2,25 Jam',
        isi: [
          'Kesalahan paling fatal pada bab kecepatan adalah langsung membagi angka tanpa mengecek satuannya.'
        ],
        poin: [
          '2,25 jam = 2 jam 15 menit (0,25 × 60 = 15), BUKAN 2 jam 25 menit!',
          'Jika jarak tertulis dalam meter (misal 1.500 m) sedangkan kecepatan dalam km/jam, ubah dulu 1.500 m = 1,5 km.',
          'Pada soal debit, cek apakah volume dalam liter (dm³) atau m³ (1 m³ = 1.000 liter) dan waktu dalam menit atau detik.'
        ],
      },
    ],
    ringkasCepat: [
      'Ingat Segitiga JKW (J di puncak) dan Segitiga Debit VDW (V di puncak).',
      'Wajib samakan satuan jarak–kecepatan–waktu (misal km, km/jam, jam) sebelum mulai menghitung.',
      'Ubah menit ke pecahan jam (15 mnt = 1/4 jam, 30 mnt = 1/2 jam, 45 mnt = 3/4 jam) agar hitungan akurat.',
      'Waktu tiba = waktu berangkat + waktu tempuh (+ waktu istirahat bila ada).'
    ],
  },
  'mat-6a-jenis-besar-sudut': {
    id: 'mat-6a-jenis-besar-sudut',
    mapel: 'matematika',
    kelas: [3, 4, 5, 6],
    judul: 'Jenis, Besar & Pengukuran Sudut',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 6 },
    labRef: 'sd-datar',
    keywords: ['sudut', 'sudut lancip', 'sudut siku-siku', 'sudut tumpul', 'sudut lurus', 'busur derajat', 'jumlah sudut segitiga', 'sudut jarum jam'],
    visual: {
      svg: V220A.svgAngles('Empat Jenis Sudut Utama Berdasarkan Besarnya'),
      caption: 'Besar sudut ditentukan oleh lebar bukaan kedua kaki sudut, bukan panjang garis kakinya.',
      alt: 'Empat kartu sudut berwarna menampilkan sudut lancip (<90°), siku-siku (=90°), tumpul (90°-180°), dan lurus (=180°).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Sudut dan Bagaimana Mengukurnya?',
        isi: [
          'Ketika dua sinar garis bertemu di satu pangkal yang sama, terbentuklah SUDUT. Titik pertemuan disebut titik sudut, sedangkan kedua garisnya disebut kaki sudut. Bayangkan pintu yang dibuka: makin lebar pintu terbuka, makin besar sudutnya!',
          'Satuan baku untuk mengukur besar bukaan sudut adalah DERAJAT (°) yang diukur memakai busur derajat. Satu putaran penuh sebuah lingkaran bernilai 360°, sehingga setengah putaran (garis lurus) bernilai 180°, dan seperempat putaran (pojok kertas) bernilai 90° (siku-siku).',
          'Setiap bangun datar memiliki jumlah sudut dalam yang tetap: jumlah ketiga sudut segitiga SELALU 180°, sedangkan jumlah keempat sudut segiempat (persegi, trapesium, jajar genjang, layang-layang) SELALU 360°.'
        ],
        poin: [
          'Sudut lancip: lebih dari 0° dan kurang dari 90° (terlihat runcing).',
          'Sudut siku-siku: tepat 90° (tegak lurus seperti huruf L, ditandai kotak kecil di pojok).',
          'Sudut tumpul: lebih dari 90° dan kurang dari 180° (terbuka lebar).',
          'Sudut lurus: tepat 180°; sudut refleks: antara 180° dan 360°; satu putaran penuh = 360°.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Hubungan Sudut Berpelurus, Berpenyiku & Jam Analog',
        isi: [
          'Tanpa busur derajat pun, kita bisa menghitung sudut yang belum diketahui memakai sifat sudut bangun datar dan jam analog.'
        ],
        tabel: {
          headers: ['Sifat Sudut', 'Jumlah Total', 'Rumus Mencari Sudut Sisa'],
          rows: [
            ['Dua sudut berpenyiku', '90°', 'Sudut B = 90° − Sudut A'],
            ['Dua sudut berpelurus', '180°', 'Sudut B = 180° − Sudut A'],
            ['Sudut dalam Segitiga', '180°', '∠C = 180° − (∠A + ∠B)'],
            ['Sudut dalam Segiempat', '360°', '∠D = 360° − (∠A + ∠B + ∠C)'],
            ['Tiap 1 angka di Jam', '30° (360° ÷ 12)', 'Pukul 04.00 → 4 × 30° = 120°'],
          ],
        },
        poin: [
          'Pada segitiga sama sisi, ketiga sudutnya sama besar: 180° ÷ 3 = 60°.',
          'Pada segitiga sama kaki, dua sudut di bagian kaki selalu sama besar.'
        ],
        rumus: [
          { label: 'Segitiga & Segiempat', teks: 'Σ∠ Segitiga = 180°   ·   Σ∠ Segiempat = 360°' },
          { label: 'Sudut Jam Tepat', teks: '1 langkah angka jam = 360° ÷ 12 = 30°' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Busur Derajat, Jam & Latihan Pikir',
        isi: [
          'Saat menggunakan busur derajat, letakkan pusat busur tepat di titik sudut, sejajarkan satu kaki sudut pada garis 0°, lalu baca skala yang dimulai dari angka 0° tersebut (bukan dari 180°!).'
        ],
        poin: [
          'Latihan pikir jam: sudut terkecil jarum jam pada pukul 05.00 adalah 5 × 30° = 150° (sudut tumpul).',
          'Latihan pikir berpelurus: jika dua sudut membentuk garis lurus dan salah satunya 65°, sudut sebelahnya adalah 180° − 65° = 115°.'
        ],
        contohAnalog: {
          tanya: 'Pada segitiga PQR, besar ∠P = 54° dan ∠Q = 76°. Berapakah besar ∠R dan termasuk jenis sudut apakah ∠R?',
          langkah: [
            'Ingat sifat wajib segitiga: ∠P + ∠Q + ∠R = 180°.',
            'Jumlahkan dua sudut yang sudah diketahui: 54° + 76° = 130°.',
            'Kurangkan 180° dengan hasil jumlah tadi: ∠R = 180° − 130° = 50°.',
            'Karena 50° kurang dari 90°, maka ∠R adalah sudut lancip.'
          ],
          hasil: 'Besar ∠R adalah 50° dan termasuk sudut lancip.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Panjang Kaki Tidak Mengubah Besar Sudut!',
        isi: [
          'Dua kesalahan ini sering mengecoh siswa saat melihat gambar sudut di buku atau layar.'
        ],
        poin: [
          'Sudut 45° berkaki pendek dan sudut 45° berkaki sangat panjang memiliki besar sudut yang SAMA (tetap 45°)!',
          'Saat membaca busur derajat yang memiliki skala dalam dan skala luar, pastikan kamu membaca deret angka yang mulai dari 0° di kaki pertama, agar sudut lancip 50° tidak salah terbaca 130°.',
          'Pada jam pukul 08.00, jarak jarum lewat kanan 8 angka (240°), tetapi sudut TERKECIL-nya lewat kiri hanya 4 angka = 4 × 30° = 120°.'
        ],
      },
    ],
    ringkasCepat: [
      'Lancip (< 90°), siku-siku (= 90°), tumpul (90°–180°), lurus (= 180°), satu putaran penuh (= 360°).',
      'Jumlah sudut dalam segitiga selalu 180° dan segiempat selalu 360°.',
      'Pada jam analog, jarak antar 1 angka besar adalah 30° (360° ÷ 12).',
      'Besar sudut hanya bergantung pada lebar bukaannya, bukan panjang kaki sudut.'
    ],
  },
  'mat-6b-keliling-luas-bangun': {
    id: 'mat-6b-keliling-luas-bangun',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Keliling & Luas Bangun Datar (Segitiga, Trapesium, Lingkaran)',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 6 },
    labRef: 'sd-datar',
    keywords: ['keliling bangun datar', 'luas bangun datar', 'luas segitiga', 'luas trapesium', 'luas jajar genjang', 'luas lingkaran', 'belah ketupat', 'bangun gabungan'],
    visual: {
      svg: V220A.svgShapes2D('Rumus Luas Empat Bangun Datar Utama & Garis Tingginya', 'all', 'Tinggi (t) SELALU tegak lurus (90°) terhadap alas—bukan sisi miringnya!'),
      caption: 'Garis putus-putus merah menunjukkan tinggi (t) yang tegak lurus alas serta jari-jari (r) lingkaran.',
      alt: 'Empat bangun datar: segitiga, trapesium, jajar genjang, dan lingkaran lengkap dengan tanda alas, tinggi, jari-jari, dan rumus luasnya.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Mana Rumus Luas Segitiga, Trapesium & Lingkaran Berasal?',
        isi: [
          'Semua rumus luas bangun datar sebenarnya lahir dari persegi panjang (panjang × lebar)! Coba potong sebuah persegi panjang menurut garis diagonalnya—kamu mendapat tepat DUA segitiga sama besar, sehingga luas 1 segitiga = 1/2 × alas × tinggi.',
          'Jika kamu memotong ujung segitiga di sisi jajar genjang lalu memindahkannya ke sisi seberang, jajar genjang berubah menjadi persegi panjang utuh (L = alas × tinggi). Demikian pula dua trapesium identik yang ditempel terbalik membentuk jajar genjang beralas (a + b), sehingga luas 1 trapesium = 1/2 × (a + b) × t.',
          'Untuk lingkaran, perbandingan keliling terhadap diameternya selalu menghasilkan bilangan istimewa π (pi): pakai 22/7 jika jari-jari (r) atau diameter (d) kelipatan 7, dan pakai 3,14 untuk bilangan lainnya.'
        ],
        poin: [
          'KELILING bangun apa pun = jumlahkan seluruh panjang sisi bagian TEPI LUAR-nya saja.',
          'LUAS menyatakan banyaknya petak satuan persegi (cm², m²) yang menutupi seluruh permukaan bagian dalam.',
          'Diameter lingkaran d = 2 × r, sehingga jari-jari r = d ÷ 2.',
          'Bangun datar gabungan: hitung luas dengan membelahnya menjadi 2–3 bangun sederhana, lalu jumlahkan.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Kumpulan Lengkap Rumus Keliling & Luas Bangun Datar',
        isi: [
          'Gunakan tabel referensi ini untuk mengecek rumus dan memilih nilai π yang paling praktis.'
        ],
        tabel: {
          headers: ['Bangun Datar', 'Rumus Luas (L)', 'Rumus Keliling (K)'],
          rows: [
            ['Segitiga', '½ × alas × tinggi', 'sisi₁ + sisi₂ + sisi₃'],
            ['Jajar Genjang', 'alas × tinggi', '2 × (alas + sisi miring)'],
            ['Trapesium', '½ × (sisi atas a + sisi bawah b) × t', 'Jumlah 4 sisi tepi'],
            ['Belah Ketupat / Layang-Layang', '½ × d₁ × d₂', 'Jumlah 4 sisi tepi'],
            ['Lingkaran', 'π × r × r (πr²)', '2 × π × r  atau  π × d'],
          ],
        },
        poin: [
          'Gunakan π = 22/7 jika r atau d adalah 7, 14, 21, 28, 35, 3,5, dst.',
          'Gunakan π = 3,14 jika r atau d bukan kelipatan 7 (misal 10, 20, 5).'
        ],
        rumus: [
          { label: 'Trapesium & Segitiga', teks: 'L_trap = ½ × (a + b) × t   ·   L_segitiga = ½ × a × t' },
          { label: 'Lingkaran', teks: 'L = π × r²   ·   K = π × d = 2 × π × r  (d = 2r)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Taman Berbentuk Trapesium & Latihan Pikir',
        isi: [
          'Di lapangan, petak sawah atau taman sekolah sering berbentuk trapesium atau gabungan persegi panjang + setengah lingkaran.'
        ],
        poin: [
          'Latihan pikir lingkaran: kolam berdiameter 14 m → jari-jari r = 14 ÷ 2 = 7 m → Luas = (22/7) × 7 × 7 = 154 m².',
          'Latihan pikir keliling setengah lingkaran tertutup: K = (½ × π × d) + d (jangan lupa menambahkan garis diameternya!).'
        ],
        contohAnalog: {
          tanya: 'Halaman baca berbentuk trapesium memiliki dua sisi sejajar sepanjang 11 m dan 19 m, serta jarak tegak lurus (tinggi) antara kedua sisi tersebut 8 m. Berapa m² luas halaman baca itu?',
          langkah: [
            'Catat unsur yang diketahui: sisi sejajar a = 11 m, b = 19 m, dan tinggi t = 8 m.',
            'Jumlahkan kedua sisi sejajar dulu: a + b = 11 + 19 = 30 m.',
            'Substitusikan ke rumus trapesium: L = ½ × (a + b) × t = ½ × 30 × 8.',
            'Hitung mudah: ½ × 30 = 15, lalu 15 × 8 = 120 m².'
          ],
          hasil: 'Luas halaman baca berbentuk trapesium itu adalah 120 m².',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Jebakan Klasik Bangun Datar',
        isi: [
          'Banyak jawaban meleset bukan karena lupa rumus, melainkan salah memasukkan angkanya.'
        ],
        poin: [
          'JANGAN memasukkan panjang SISI MIRING sebagai tinggi pada segitiga, trapesium, atau jajar genjang! Tinggi selalu tegak lurus (90°) terhadap alas.',
          'Pada soal lingkaran yang memberi DIAMETER (d = 20 cm), bagi dua dulu menjadi r = 10 cm sebelum menghitung L = π × r²!',
          'Pada keliling bangun gabungan, garis pemisah di BAGIAN DALAM tidak ikut dijumlahkan—hitung garis tepi terluarnya saja.'
        ],
      },
    ],
    ringkasCepat: [
      'Keliling = jumlah seluruh sisi luar; Luas = ukuran permukaan dalam (bersatuan persegi, seperti cm²).',
      'Tinggi (t) pada segitiga, jajar genjang, dan trapesium selalu garis tegak lurus (90°), bukan sisi miring.',
      'Pada lingkaran: r = d ÷ 2; pilih π = 22/7 untuk kelipatan 7 dan π = 3,14 untuk lainnya.',
      'Bangun gabungan dipecah menjadi bangun sederhana untuk mencari luas, dan dijumlahkan tepi luarnya untuk keliling.'
    ],
  },
  'mat-15-keliling-luas': {
    id: 'mat-15-keliling-luas',
    mapel: 'matematika',
    kelas: [4],
    judul: 'Keliling & Luas Persegi serta Persegi Panjang',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 15 },
    labRef: 'sd-datar',
    keywords: ['keliling persegi', 'luas persegi', 'keliling persegi panjang', 'luas persegi panjang', 'mencari sisi', 'petak satuan', 'akar kuadrat'],
    visual: {
      svg: V220A.svgCompareCards('Bedakan Pagar di Tepi (Keliling) vs Ubin di Dalam (Luas)', [
        { badge: 'Persegi (s = 6 cm)', head: '4 Sisi Sama', line1: 'Keliling = 4 × 6 = 24 cm', line2: 'Luas = 6 × 6 = 36 cm²' },
        { badge: 'Persegi Panjang', head: 'p = 9 cm, l = 4 cm', line1: 'Keliling = 2 × (9 + 4) = 26 cm', line2: 'Luas = 9 × 4 = 36 cm²' },
      ], 'Perhatikan! Luas bisa sama (36 cm²), tetapi kelilingnya berbeda (24 cm vs 26 cm)!'),
      caption: 'Keliling dihitung mengelilingi tepi luar (cm), sedangkan luas menghitung isi petak persegi (cm²).',
      alt: 'Dua kartu perbandingan persegi bersisi 6 cm dan persegi panjang 9x4 cm dengan keliling berbeda namun luas sama.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Analogi Pagar Kebun (Keliling) vs Pemasangan Keramik (Luas)',
        isi: [
          'Bayangkan kamu memiliki kebun sayur berbentuk persegi panjang. Jika kamu ingin memasang PAGAR kawat mengelilingi seluruh tepi kebun, panjang kawat yang dibutuhkan disebut KELILING (bersatuan meter atau cm).',
          'Sekarang bayangkan kamu ingin menutup seluruh lantai teras dengan UBIN keramik 1 m × 1 m. Banyaknya ubin yang menutupi seluruh permukaan lantai itu disebut LUAS (bersatuan m² atau cm²).',
          'Karena persegi punya 4 sisi sama panjang, kelilingnya cukup 4 × s dan luasnya s × s (s²). Pada persegi panjang, terdapat 2 panjang dan 2 lebar, sehingga keliling = 2 × (p + l) dan luas = p × l.'
        ],
        poin: [
          'Keliling persegi: K = 4 × s  →  rumus balik mencari sisi: s = K ÷ 4.',
          'Luas persegi: L = s × s = s²  →  rumus balik mencari sisi: s = √L.',
          'Keliling persegi panjang: K = 2 × (p + l)  →  setengah keliling = p + l = K ÷ 2.',
          'Luas persegi panjang: L = p × l  →  rumus balik: p = L ÷ l atau l = L ÷ p.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Maju & Rumus Balik Mencari Panjang Sisi',
        isi: [
          'Soal kelas 4 sering membalik pertanyaan: diketahui keliling atau luasnya, lalu kamu diminta mencari panjang sisi atau lebarnya.'
        ],
        tabel: {
          headers: ['Bangun', 'Rumus Maju', 'Rumus Balik Mencari Sisi'],
          rows: [
            ['Persegi (Keliling)', 'K = 4 × s', 's = K ÷ 4'],
            ['Persegi (Luas)', 'L = s × s', 's = √L (cari angka yang dikali dirinya = L)'],
            ['Persegi Panjang (Keliling)', 'K = 2 × (p + l)', 'l = (K ÷ 2) − p   atau   p = (K ÷ 2) − l'],
            ['Persegi Panjang (Luas)', 'L = p × l', 'l = L ÷ p   atau   p = L ÷ l'],
          ],
        },
        poin: [
          'Hafalkan kuadrat dasar untuk akar luas persegi: 4²=16, 5²=25, 6²=36, 7²=49, 8²=64, 9²=81, 10²=100, 12²=144.'
        ],
        rumus: [
          { label: 'Persegi', teks: 'K = 4s · L = s² · s = K ÷ 4 = √L' },
          { label: 'Persegi Panjang', teks: 'K = 2(p + l) · L = p × l · p + l = K ÷ 2' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Mencari Lebar Lapangan & Latihan Pikir',
        isi: [
          'Saat diketahui keliling dan panjang sebuah persegi panjang, langkah pertama yang paling aman adalah membagi keliling dengan 2 untuk mendapatkan jumlah (p + l).'
        ],
        poin: [
          'Latihan pikir akar: luas papan catur persegi adalah 81 dm². Berapa kelilingnya? Cari s = √81 = 9 dm, lalu K = 4 × 9 = 36 dm.',
          'Latihan pikir jumlah ubin: lantai 4 m × 3 m (luas 12 m² = 120.000 cm²) dipasang ubin 40 cm × 40 cm (1.600 cm²) → 120.000 ÷ 1.600 = 75 ubin.'
        ],
        contohAnalog: {
          tanya: 'Sebuah lapangan bulu tangkis mini berbentuk persegi panjang memiliki keliling 44 m dan panjang 14 m. Berapa meter lebar lapangan tersebut dan berapa m² luasnya?',
          langkah: [
            'Cari setengah keliling (jumlah panjang + lebar): p + l = K ÷ 2 = 44 ÷ 2 = 22 m.',
            'Kurangkan dengan panjang yang diketahui: l = 22 − 14 = 8 m.',
            'Cek balik keliling: 2 × (14 + 8) = 2 × 22 = 44 m (tepat!).',
            'Hitung luasnya: L = p × l = 14 × 8 = 112 m².'
          ],
          hasil: 'Lebar lapangan adalah 8 m dan luasnya 112 m².',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Membagi Keliling dengan 2 Dahulu!',
        isi: [
          'Tiga kekeliruan berikut paling sering terjadi saat mencari lebar atau menghitung keliling persegi panjang.'
        ],
        poin: [
          'JANGAN langsung menghitung K − p (44 − 14 = 30)! Keliling mengandung DUA panjang dan DUA lebar, jadi bagi 2 dulu (44 ÷ 2 = 22) baru kurangi panjang.',
          'Pada K = 2 × (p + l), jumlahkan p + l di dalam kurung dulu baru dikali 2—jangan hanya mengalikan 2 × p lalu ditambah l.',
          'Periksa satuan akhir: keliling memakai cm/m, sedangkan luas wajib memakai pangkat dua (cm²/m²).'
        ],
      },
    ],
    ringkasCepat: [
      'Keliling adalah panjang tepi luar (satuan cm/m); luas adalah banyaknya petak isi dalam (satuan cm²/m²).',
      'Persegi: K = 4 × s dan L = s × s; mencari sisi dari luas memakai akar kuadrat s = √L.',
      'Persegi panjang: K = 2 × (p + l) dan L = p × l; untuk mencari lebar dari keliling, hitung (K ÷ 2) − p.',
      'Dua bangun bisa memiliki luas sama tetapi kelilingnya berbeda.'
    ],
  },
  'mat-7-bangun-ruang-volume': {
    id: 'mat-7-bangun-ruang-volume',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Bangun Ruang Sisi Datar: Jaring-Jaring, Luas Permukaan & Volume',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 7 },
    labRef: 'sd-jaring',
    keywords: ['bangun ruang', 'kubus', 'balok', 'prisma segitiga', 'limas', 'jaring-jaring', 'luas permukaan', 'volume bangun ruang', 'rusuk titik sudut'],
    visual: {
      svg: V220A.svgSolids3D('Empat Bangun Ruang Sisi Datar Utama (Kubus, Balok, Prisma, Limas)', 'poly', 'Semua bangun tegak beratap sama (kubus, balok, prisma) berpola: V = Luas Alas × tinggi; Limas berpuncak lancip = ⅓ × L_alas × t'),
      caption: 'Kenali pola besarnya: prisma/balok/kubus = L_alas × t, sedangkan limas berpuncak lancip selalu ada faktor ⅓.',
      alt: 'Proyeksi tiga dimensi kubus, balok, prisma segitiga, dan limas beserta rumus volumenya.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Konsep 3D: Kerangka Rusuk, Pembungkus (LP), dan Isi (Volume)',
        isi: [
          'Agar tidak bingung membedakan rumus bangun ruang, bayangkan sebuah akuarium kaca berbentuk balok. Panjang kawat penyangga tepi-tepinya adalah PANJANG RUSUK. Luas kaca yang dipakai menutup semua sisinya adalah LUAS PERMUKAAN (LP, yang terlihat jelas saat bangun dibuka menjadi jaring-jaring). Banyak air yang bisa dituang ke dalamnya adalah VOLUME.',
          'Rumus volume sebenarnya hanya punya DUA keluarga besar: bangun yang alas dan tutupnya sama persis (kubus, balok, prisma) memakai V = Luas Alas × tinggi. Bangun yang mengerucut ke satu titik puncak lancip (limas) selalu tepat 1/3-nya: V = 1/3 × Luas Alas × tinggi!',
          'Jaring-jaring bangun ruang adalah pola 2D ketika semua sisi bangun ruang dibelah pada rusuknya lalu direbahkan datar—saat dilipat kembali tidak boleh ada sisi yang bertumpuk atau berlubang.'
        ],
        poin: [
          'Kubus & Balok sama-sama memiliki 6 sisi, 12 rusuk, dan 8 titik sudut.',
          'Prisma segitiga memiliki 5 sisi (2 segitiga alas-tutup + 3 persegi panjang tegak), 9 rusuk, dan 6 titik sudut.',
          'Limas segiempat memiliki 5 sisi (1 alas segiempat + 4 segitiga tegak), 8 rusuk, dan 5 titik sudut.',
          'Konversi liter wajib: 1 liter = 1 dm³ = 1.000 cm³.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Volume, Luas Permukaan & Panjang Kerangka Rusuk',
        isi: [
          'Gunakan tabel ini untuk memilih rumus yang sesuai dengan pertanyaan (kerangka, pembungkus, atau isi).'
        ],
        tabel: {
          headers: ['Bangun Ruang', 'Volume (V)', 'Luas Permukaan (LP)', 'Unsur (Sisi / Rusuk / Sudut)'],
          rows: [
            ['Kubus (rusuk s)', 's × s × s = s³', '6 × s²', '6 / 12 / 8'],
            ['Balok (p, l, t)', 'p × l × t', '2 × (pl + pt + lt)', '6 / 12 / 8'],
            ['Prisma Segitiga', 'L_alas × t_prisma', '2 × L_alas + (K_alas × t)', '5 / 9 / 6'],
            ['Limas Segiempat', '⅓ × L_alas × t_limas', 'L_alas + jumlah L_segitiga tegak', '5 / 8 / 5'],
          ],
        },
        poin: [
          'Panjang total kawat kerangka kubus = 12 × s; kerangka balok = 4 × (p + l + t).',
          'Mencari rusuk kubus dari volume: s = ∛V (misal ∛125 = 5, ∛216 = 6, ∛343 = 7, ∛512 = 8, ∛729 = 9, ∛1.000 = 10).'
        ],
        rumus: [
          { label: 'Pola Umum Volume', teks: 'Prisma/Balok: V = L_alas × t  ·  Limas: V = ⅓ × L_alas × t' },
          { label: 'Wadah Tanpa Tutup', teks: 'LP balok tanpa tutup = (p × l) + 2(p × t) + 2(l × t)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Mengisi Akuarium & Latihan Pikir',
        isi: [
          'Di rumah, ukuran akuarium sering ditulis dalam cm (misal 60 × 30 × 40 cm), tetapi saat membeli air atau pompa kita membutuhkannya dalam LITER. Cukup bagi hasil cm³ dengan 1.000!'
        ],
        poin: [
          'Latihan pikir kubus: panjang kawat kerangka kubus 84 cm → panjang 1 rusuk s = 84 ÷ 12 = 7 cm → V = 7³ = 343 cm³.',
          'Latihan pikir limas: alas persegi s = 9 cm dan tinggi limas 10 cm → V = ⅓ × (9 × 9) × 10 = 270 cm³.'
        ],
        contohAnalog: {
          tanya: 'Sebuah akuarium berbentuk balok berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm diisi air sampai 3/4 bagian tingginya. Berapa liter air di dalam akuarium tersebut?',
          langkah: [
            'Hitung tinggi air di dalam akuarium: t_air = (3/4) × 40 cm = 30 cm.',
            'Hitung volume air dalam cm³: V = p × l × t_air = 50 × 30 × 30 = 45.000 cm³.',
            'Konversikan cm³ ke liter (1 liter = 1.000 cm³): 45.000 ÷ 1.000 = 45 liter.'
          ],
          hasil: 'Banyak air di dalam akuarium adalah 45 liter.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Cek Tutup Wadah, Faktor 1/3, dan Konversi Liter',
        isi: [
          'Perhatikan detail kecil pada teks soal agar tidak kehilangan angka dengan sia-sia.'
        ],
        poin: [
          'Untuk soal luas permukaan kolam renang, akuarium, atau kotak TANPA TUTUP, jangan hitung sisi atas (untuk kubus hanya 5 × s², bukan 6 × s²).',
          'Pada limas, bedakan tinggi limas (tegak lurus dari puncak ke pusat alas, untuk VOLUME) dengan tinggi sisi tegak segitiga (miring di permukaan, untuk LUAS PERMUKAAN).',
          'Hati-hati konversi volume: 1 m³ = 1.000 liter, sedangkan 1.000 cm³ = 1 liter (jangan dikali/bagi 100!).'
        ],
      },
    ],
    ringkasCepat: [
      'Kerangka = jumlah panjang rusuk; Luas Permukaan = luas pembungkus/jaring-jaring; Volume = isi (satuan kubik/liter).',
      'Bangun tegak (kubus, balok, prisma) bervolume L_alas × t; limas berpuncak lancip bervolume ⅓ × L_alas × t.',
      'Konversi wajib: 1 liter = 1 dm³ = 1.000 cm³ dan 1 m³ = 1.000 liter.',
      'Cek apakah wadah bertutup atau tanpa tutup sebelum menghitung luas permukaan.'
    ],
  },
  'mat-7b-tabung-kerucut-bola': {
    id: 'mat-7b-tabung-kerucut-bola',
    mapel: 'matematika',
    kelas: [6, 7, 8, 9],
    judul: 'Bangun Ruang Sisi Lengkung: Tabung, Kerucut & Bola',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 7 },
    labRef: 'smp-ruang',
    keywords: ['tabung', 'kerucut', 'bola', 'bangun ruang sisi lengkung', 'selimut tabung', 'garis pelukis', 'volume tabung', 'volume kerucut', 'volume bola'],
    visual: {
      svg: V220A.svgSolids3D('Tiga Bangun Ruang Sisi Lengkung: Tabung, Kerucut & Bola', 'curved', 'Jika jari-jari dan tinggi sama: Volume Kerucut = ⅓ Volume Tabung · Volume Setengah Bola = ⅔ Volume Tabung'),
      caption: 'Ketiga bangun sisi lengkung saling berhubungan erat lewat jari-jari (r) dan bilangan π.',
      alt: 'Proyeksi tiga dimensi tabung, kerucut, dan bola lengkap dengan jari-jari r, tinggi t, dan rumus volumenya.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Keajaiban Perbandingan 1 : 2 : 3 pada Kerucut, Bola & Tabung',
        isi: [
          'Kaleng minuman (tabung), topi ulang tahun (kerucut), dan bola basket (bola) adalah tiga bangun ruang sisi lengkung yang paling sering kita jumpai. Karena alas atau penampangnya melingkar, seluruh rumusnya selalu melibatkan jari-jari (r) dan π (22/7 atau 3,14).',
          'Tabung sebenarnya seperti "prisma beralas lingkaran": selimutnya jika dibuka rata berbentuk persegi panjang selebar keliling lingkaran (2πr) dan setinggi t! Oleh karena itu, luas selimut tabung = 2πrt dan volumenya = Luas Alas × t = πr²t.',
          'Percobaan penuangan air membuktikan: dibutuhkan tepat 3 kerucut penuh air untuk mengisi 1 tabung berjari-jari dan bertinggi sama! Itu sebabnya volume kerucut = 1/3 πr²t. Adapun garis miring di sisi luar kerucut disebut garis pelukis (s) yang selalu memenuhi Pythagoras: s² = r² + t².'
        ],
        poin: [
          'Tabung memiliki 3 sisi (alas, tutup lingkaran, dan 1 selimut melengkung), 2 rusuk lengkung, 0 titik sudut.',
          'Kerucut memiliki 2 sisi (1 alas lingkaran + 1 selimut), 1 rusuk lengkung, dan 1 titik puncak.',
          'Bola hanya memiliki 1 sisi lengkung penuh, 0 rusuk, dan 0 titik sudut.',
          'Luas permukaan bola penuh = 4 × luas lingkarannya (4πr²); belahan bola pejal (padat) = 3πr² (2πr² kubah + πr² bidang datar).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Volume & Luas Permukaan Sisi Lengkung',
        isi: [
          'Perhatikan perbedaan antara luas SELIMUT saja (seperti label kaleng atau topi tanpa alas) dan luas PERMUKAAN TOTAL.'
        ],
        tabel: {
          headers: ['Bangun', 'Volume (V)', 'Luas Selimut', 'Luas Permukaan Total'],
          rows: [
            ['Tabung', 'π × r² × t', '2 × π × r × t', '2 × π × r × (r + t)'],
            ['Kerucut', '⅓ × π × r² × t', 'π × r × s', 'π × r × (r + s)'],
            ['Bola', '4/3 × π × r³', '—', '4 × π × r²'],
            ['Setengah Bola Pejal', '2/3 × π × r³', '2 × π × r² (kubah)', '3 × π × r² (kubah + alas)'],
          ],
        },
        poin: [
          'Hubungan garis pelukis kerucut (s), jari-jari (r), dan tinggi (t): s = √(r² + t²).',
          'Pilih π = 22/7 jika r atau t kelipatan 7; gunakan π = 3,14 jika r bukan kelipatan 7.'
        ],
        rumus: [
          { label: 'Garis Pelukis Kerucut', teks: 's² = r² + t²   →   s = √(r² + t²)' },
          { label: 'Rasio Volume (t = 2r)', teks: 'V_kerucut : V_bola : V_tabung = 1 : 2 : 3' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Drum Minyak & Topi Kerucut + Latihan Pikir',
        isi: [
          'Saat menghitung kapasitas tangki air silinder atau luas kertas karton pembuat topi kerucut, langkah paling aman adalah selalu memastikan apakah yang diketahui jari-jari (r) atau diameter (d).'
        ],
        poin: [
          'Latihan pikir topi kerucut: jari-jari r = 7 cm dan tinggi t = 24 cm → cari garis pelukis dulu: s = √(7² + 24²) = √625 = 25 cm → luas kertas topi (selimut saja) = (22/7) × 7 × 25 = 550 cm².',
          'Latihan pikir bola: bola berjari-jari 3 cm memiliki luas 4π(3²) = 36π cm² dan volume (4/3)π(3³) = 36π cm³.'
        ],
        contohAnalog: {
          tanya: 'Sebuah drum air berbentuk tabung berdiameter 28 cm dan tinggi 50 cm diisi penuh air. Berapa liter volume air di dalam drum tersebut?',
          langkah: [
            'Ubah diameter menjadi jari-jari: r = 28 ÷ 2 = 14 cm (kelipatan 7 → pilih π = 22/7).',
            'Hitung volume tabung: V = π × r² × t = (22/7) × 14 × 14 × 50.',
            'Sederhanakan 14 ÷ 7 = 2 → V = 22 × 2 × 14 × 50 = 44 × 700 = 30.800 cm³.',
            'Ubah cm³ ke liter (÷ 1.000): 30.800 ÷ 1.000 = 30,8 liter.'
          ],
          hasil: 'Volume air di dalam drum tersebut adalah 30,8 liter.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Empat Kesalahan Klasik Tabung, Kerucut & Bola',
        isi: [
          'Periksa empat detail ini sebelum mengunci jawaban soal sisi lengkung.'
        ],
        poin: [
          'JANGAN memasukkan diameter (d) langsung ke r²! Jika d = 28 cm, r-nya 14 cm.',
          'Pada luas selimut kerucut (πrs), pakai garis pelukis MIRING (s), bukan tinggi tegak (t)! Sebaliknya pada volume kerucut, pakai tinggi tegak (t).',
          'Setengah bola PEJAL (padat seperti semangka dibelah) luas permukaannya 3πr² karena ada lingkaran bekas potongan, sedangkan setengah bola BERONGGA (mangkuk tipis) luas luarnya hanya 2πr².',
          'Tabung tanpa tutup (seperti gelas) luasnya πr² + 2πrt, bukan 2πr² + 2πrt.'
        ],
      },
    ],
    ringkasCepat: [
      'Tabung: V = πr²t, LP = 2πr(r + t); luas selimutnya 2πrt seperti persegi panjang selebar keliling alas.',
      'Kerucut: V = ⅓πr²t, luas selimut = πrs dengan s = √(r² + t²).',
      'Bola: V = (4/3)πr³ dan LP = 4πr²; setengah bola pejal memiliki luas permukaan 3πr².',
      'Selalu bagi diameter dengan 2 untuk mendapat jari-jari (r) sebelum memasukkan ke rumus.'
    ],
  },
  'mat-3a-rasio-perbandingan': {
    id: 'mat-3a-rasio-perbandingan',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Rasio & Perbandingan (Senilai & Berbalik Nilai)',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 3 },
    keywords: ['rasio', 'perbandingan', 'perbandingan senilai', 'perbandingan berbalik nilai', 'bentuk sederhana rasio', 'selisih perbandingan', 'jumlah perbandingan', 'proporsi'],
    visual: {
      svg: V220A.svgRatioBars('Model Balok Rasio 3 : 5 (Jumlah 8 Bagian, Selisih 2 Bagian)', [
        { label: 'Kelereng Adi (3)', units: 3, color: '#2563eb', note: '3 × 6 = 18 butir' },
        { label: 'Kelereng Budi (5)', units: 5, color: '#0f766e', note: '5 × 6 = 30 butir' },
      ], 'Jika jumlah seluruh kelereng = 48 butir → 8 kotak = 48 → 1 kotak bernilai 48 ÷ 8 = 6 butir'),
      caption: 'Model balok rasio memperlihatkan langsung nilai 1 bagian (satuan) tanpa menghafal rumus rumit.',
      alt: 'Dua baris balok rasio: Adi 3 kotak biru dan Budi 5 kotak hijau, dengan total 8 kotak setara 48 butir.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Bedanya Rasio, Perbandingan Senilai, dan Berbalik Nilai?',
        isi: [
          'Rasio (a : b) membandingkan dua besaran dalam satuan yang sama dan disederhanakan sampai habis (dibagi FPB-nya). Contohnya, resep sirup 1 gelas konsentrat : 4 gelas air artinya setiap 1 bagian sirup selalu dipasangkan dengan 4 bagian air—jika sirupnya 3 gelas, airnya 12 gelas agar rasanya tetap pas.',
          'PERBANDINGAN SENILAI terjadi saat satu besaran naik, besaran pasangannya ikut NAIK dengan kelipatan sama (contoh: makin banyak buku dibeli → makin besar harga; makin jauh jarak → makin banyak bensin).',
          'PERBANDINGAN BERBALIK NILAI terjadi saat satu besaran naik, besaran pasangannya justru TURUN (contoh: makin banyak pekerja → makin SINGKAT hari kerja; makin cepat melaju → makin SINGKAT waktu tempuh; makin banyak ternak → makin CEPAT pakan habis).'
        ],
        poin: [
          'Rasio 20 cm : 1 m WAJIB disamakan satuannya dulu → 20 cm : 100 cm = 1 : 5.',
          'Urutan penyebutan rasio tidak boleh terbalik: "laki-laki : perempuan = 2 : 3" berbeda arti dengan 3 : 2.',
          'Model 1 kotak (metode unit): cari dulu nilai 1 bagian dari jumlah atau selisih yang diketahui, lalu kalikan dengan jumlah bagian yang ditanya.',
          'Pada berbalik nilai, hasil KALI kedua besaran selalu tetap konstan (x₁ × y₁ = x₂ × y₂).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Strategi Cepat Senilai vs Berbalik Nilai & Rumus Rasio',
        isi: [
          'Sebelum menulis hitungan, selalu uji dengan logika sehari-hari: "Kalau A makin besar, apakah B makin besar (senilai) atau makin kecil (berbalik nilai)?"'
        ],
        visual: {
          svg: V220A.svgCompareCards('Membedakan Perbandingan Senilai vs Berbalik Nilai', [
            { badge: 'SENILAI', head: 'Naik ↔ Naik (Bagi Tetap)', line1: 'x₁ / y₁ = x₂ / y₂  (kali silang)', line2: 'Contoh: jumlah barang & harga, liter & jarak' },
            { badge: 'BERBALIK NILAI', head: 'Naik ↔ Turun (Kali Tetap)', line1: 'x₁ × y₁ = x₂ × y₂  (kali lurus!)', line2: 'Contoh: pekerja & hari, kecepatan & waktu' },
          ], 'Uji logika 2 detik sebelum menghitung agar tidak pernah salah pilih kali silang atau kali lurus!'),
          caption: 'Senilai menggunakan perbandingan sejajar (kali silang), sedangkan berbalik nilai menggunakan hasil kali tetap (kali lurus).',
          alt: 'Dua kartu membandingkan rumus dan contoh perbandingan senilai versus perbandingan berbalik nilai.',
        },
        poin: [
          'Diketahui jumlah (A + B): nilai A = [rasio A ÷ (rasio A + rasio B)] × Jumlah.',
          'Diketahui selisih (B − A): nilai A = [rasio A ÷ (rasio B − rasio A)] × Selisih.'
        ],
        tabel: {
          headers: ["Jenis Soal Rasio", "Ciri & Rumus Utama", "Contoh Singkat"],
          rows: [
            ["Sederhanakan Rasio", "Samakan satuan dulu, lalu bagi FPB", "30 cm : 1,2 m = 30 : 120 = 1 : 4"],
            ["Diketahui Jumlah (A + B)", "Nilai A = [a ÷ (a + b)] × Jumlah", "A:B = 3:5, jumlah 48 → A = 3/8 × 48 = 18"],
            ["Diketahui Selisih (B − A)", "Nilai A = [a ÷ (b − a)] × Selisih", "A:B = 3:7, selisih 16 → A = 3/4 × 16 = 12"],
            ["Perbandingan Senilai", "Naik ↔ Naik → x₁/y₁ = x₂/y₂", "4 L untuk 48 km → 7 L untuk 84 km"],
            ["Perbandingan Berbalik Nilai", "Naik ↔ Turun → x₁ × y₁ = x₂ × y₂", "6 pekerja 12 hari → 9 pekerja 8 hari"],
          ],
        },
        rumus: [
          { label: 'Rasio Jumlah/Selisih', teks: 'Nilai Dicari = (Rasio Dicari ÷ Rasio Diketahui) × Nilai Diketahui' },
          { label: 'Senilai vs Berbalik', teks: 'Senilai: x₁/y₁ = x₂/y₂   ·   Berbalik Nilai: x₁ × y₁ = x₂ × y₂' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Proyek Pekerja & Resep + Latihan Pikir',
        isi: [
          'Soal pekerja dan lama hari selesai adalah soal klasik perbandingan berbalik nilai. Semakin banyak tenaga kerja, semakin cepat pekerjaan rampung.'
        ],
        poin: [
          'Latihan pikir selisih rasio: perbandingan umur Dina : Tono = 3 : 7 dan selisih umur mereka 16 tahun → selisih rasio = 7 − 3 = 4 bagian = 16 tahun → 1 bagian = 4 tahun → umur Dina = 3 × 4 = 12 tahun.',
          'Latihan pikir senilai: 4 liter bensin menempuh 48 km → 1 liter = 12 km → 7 liter menempuh 7 × 12 = 84 km.'
        ],
        contohAnalog: {
          tanya: 'Pengecatan gedung perpustakaan dapat diselesaikan oleh 6 pekerja dalam waktu 12 hari. Jika pimpinan ingin pekerjaan selesai dalam 8 hari dengan kecepatan kerja sama, berapa jumlah pekerja yang dibutuhkan?',
          langkah: [
            'Uji logika: waktu dipercepat (turun dari 12 hari ke 8 hari) → pekerja harus LEBIH BANYAK → ini Perbandingan BERBALIK NILAI.',
            'Gunakan hasil kali tetap: pekerja₁ × hari₁ = pekerja₂ × hari₂.',
            'Substitusi angka: 6 × 12 = p × 8 → 72 = 8p.',
            'Bagi kedua ruas dengan 8: p = 72 ÷ 8 = 9 pekerja (butuh tambahan 3 pekerja).'
          ],
          hasil: 'Dibutuhkan seluruhnya 9 pekerja agar selesai dalam 8 hari.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Pakai Kali Silang pada Soal Pekerja & Cek "Tambahan Pekerja"',
        isi: [
          'Tiga jebakan ini sering membuat siswa keliru meski sudah paham rumusnya.'
        ],
        poin: [
          'Jika memakai kali silang (senilai) pada soal 6 pekerja 12 hari → 8 hari, akan muncul jawaban 4 pekerja—itu TIDAK masuk akal! Selalu cek apakah jawabanmu logis.',
          'Baca akhir pertanyaan: apakah yang ditanya "total pekerja yang dibutuhkan" (9 orang) atau "TAMBAHAN pekerja yang perlu ditambah" (9 − 6 = 3 orang)?',
          'Jangan lupa menyamakan satuan sebelum menyederhanakan rasio (misal 45 menit : 2 jam = 45 : 120 = 3 : 8).'
        ],
      },
    ],
    ringkasCepat: [
      'Rasio membandingkan besaran bersatuan sama dalam bentuk paling sederhana; urutan tidak boleh tertukar.',
      'Model balok/1 bagian mempermudah soal jumlah dan selisih rasio: cari nilai 1 bagian terlebih dahulu.',
      'Perbandingan senilai: naik–naik (x₁/y₁ = x₂/y₂); berbalik nilai: naik–turun (x₁ × y₁ = x₂ × y₂).',
      'Selalu uji kewajaran jawaban dan bedakan total pekerja dengan tambahan pekerja.'
    ],
  },
  'mat-3b-skala-denah': {
    id: 'mat-3b-skala-denah',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Skala, Peta & Denah',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 3 },
    labRef: 'smp-denah',
    keywords: ['skala', 'skala peta', 'denah', 'jarak peta', 'jarak sebenarnya', 'ukuran denah', 'luas sebenarnya', 'faktor skala'],
    visual: {
      svg: V220A.svgMapScale('Membaca Peta Berskala 1 : 50.000', '1 : 50.000', '4 cm', '2 km (200.000 cm)', 'Sekolah', 'Perpustakaan'),
      caption: 'Pada skala 1 : 50.000, setiap 1 cm di peta mewakili 50.000 cm (= 500 m = 0,5 km) di dunia nyata.',
      alt: 'Peta bergrid kompas Utara menampilkan jarak peta 4 cm antara Sekolah dan Perpustakaan pada skala 1:50.000 setara jarak sebenarnya 2 km.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Arti Skala 1 : 50.000 pada Peta dan Denah?',
        isi: [
          'Tidak mungkin kita menggambar jalan tol sepanjang 50 km dengan ukuran asli di selembar buku tulis. Karena itu, pembuat peta dan arsitek mengecilkan seluruh ukuran secara seragam memakai SKALA.',
          'Skala 1 : 50.000 selalu dibaca dalam satuan SENTIMETER (cm): setiap 1 cm pada peta mewakili 50.000 cm pada keadaan sebenarnya. Karena 1 km = 100.000 cm, maka 50.000 cm sama dengan 0,5 km (500 meter).',
          'Makin KECIL angka penyebut skalanya (misal 1 : 200 untuk denah rumah vs 1 : 2.000.000 untuk peta provinsi), gambar di kertas makin besar dan makin detail.',
          "Bayangkan maket rumah mini di pameran properti yang dibuat 100 kali lebih kecil daripada rumah aslinya: setiap 1 cm tembok maket mewakili 100 cm (1 meter) tembok nyata—itulah cara kerja skala 1 : 100 pada denah!"
        ],
        poin: [
          'Skala adalah perbandingan tanpa satuan antara Jarak Peta (JP) dan Jarak Sebenarnya (JS) setelah keduanya dijadikan cm.',
          'Konversi wajib skala peta: 1 km = 100.000 cm (tambah/buang 5 angka nol).',
          'Konversi wajib denah rumah: 1 m = 100 cm (tambah/buang 2 angka nol).',
          'Untuk mencari LUAS SEBENARNYA dari denah, ubah dulu panjang dan lebar masing-masing ke ukuran sebenarnya, BARU dikalikan!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Segitiga Rumus Skala & Langkah Menghitung Luas Denah',
        isi: [
          'Seperti segitiga JKW, letakkan Jarak Peta (JP) di puncak segitiga, lalu Skala (S) dan Jarak Sebenarnya (JS) di bagian bawah.'
        ],
        visual: {
          svg: V220A.svgTriangleFormula('Segitiga Rumus Skala (JP – S – JS)', 'JP', 'S', 'JS', [
            'Skala (S) = JP ÷ JS  (jadikan 1 : n)',
            'Jarak Peta (JP) = Skala × JS (ubah JS ke cm)',
            'Jarak Sebenarnya (JS) = JP ÷ Skala (ubah ke m/km)',
          ], 'Ingat: Skala 1 : n artinya JS = JP × n (dalam cm), lalu bagi 100 untuk m atau 100.000 untuk km'),
          caption: 'JP selalu berada di atas; untuk mencari JS tinggal kalikan JP dengan angka pembanding n.',
          alt: 'Segitiga rumus skala dengan JP di puncak dan S serta JS di dasar beserta tiga rumus turunannya.',
        },
        poin: [
          'Cara cepat JS (skala 1 : n): kalikan JP × n (cm), lalu ubah ke meter (÷ 100) atau kilometer (÷ 100.000).',
          'Cara cepat JP (skala 1 : n): ubah JS ke cm dulu, lalu bagi dengan n.'
        ],
        tabel: {
          headers: ["Contoh Skala", "Arti 1 cm di Gambar", "Setara di Dunia Nyata", "Penggunaan Umum"],
          rows: [
            ["1 : 100", "100 cm", "1 meter", "Denah ruang kelas & rumah tinggal"],
            ["1 : 250", "250 cm", "2,5 meter", "Denah halaman & kebun sekolah"],
            ["1 : 50.000", "50.000 cm", "500 m = 0,5 km", "Peta kecamatan / topografi"],
            ["1 : 1.000.000", "1.000.000 cm", "10 km", "Peta provinsi / pulau"],
          ],
        },
        rumus: [
          { label: 'Tiga Rumus Skala', teks: 'S = JP : JS   ·   JP = JS_cm ÷ n   ·   JS_cm = JP × n' },
          { label: 'Luas Sebenarnya', teks: 'L_asli = p_asli × l_asli  (= L_denah × n²)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Denah Taman & Jarak Peta + Latihan Pikir',
        isi: [
          'Arsitek menggunakan denah berskala 1 : 100 atau 1 : 200 untuk menghitung luas lantai rumah sebelum membeli keramik dan cat.'
        ],
        poin: [
          'Latihan pikir peta: jarak 2 kota 45 km, skala 1 : 1.500.000 → JS = 4.500.000 cm → JP = 4.500.000 ÷ 1.500.000 = 3 cm.',
          'Latihan pikir mencari skala: JP = 5 cm dan JS = 20 km (= 2.000.000 cm) → Skala = 5 : 2.000.000 = 1 : 400.000.'
        ],
        contohAnalog: {
          tanya: 'Pada denah berskala 1 : 250, sebuah kebun sekolah berbentuk persegi panjang berukuran 8 cm × 6 cm. Berapa m² luas kebun sekolah sebenarnya?',
          langkah: [
            'Ubah panjang denah ke ukuran asli: p_asli = 8 × 250 = 2.000 cm = 20 m.',
            'Ubah lebar denah ke ukuran asli: l_asli = 6 × 250 = 1.500 cm = 15 m.',
            'Kalikan panjang asli dengan lebar asli: L_asli = 20 m × 15 m = 300 m².',
            'Cek logika: jangan kalikan luas denah (48 cm²) dengan 250 saja, karena faktor skalanya bekerja pada panjang DAN lebar (250 × 250)!'
          ],
          hasil: 'Luas kebun sekolah sebenarnya adalah 300 m².',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Dua Jebakan Paling Mematikan pada Soal Skala',
        isi: [
          'Hampir semua salah hitung skala berasal dari lupa nol konversi dan keliru menghitung luas.'
        ],
        poin: [
          'JANGAN lupa 1 km = 100.000 cm (5 buah nol), BUKAN 1.000 cm! Jika lupa 2 nol, jarak 12 km bisa meleset jadi 1.200 km.',
          'Pada soal LUAS DENAH, JANGAN langsung mengalikan luas denah dengan skala n! Wajib cari p_asli dan l_asli dulu, lalu kalikan (skala dikuadratkan: n²).',
          'Pastikan penulisan skala selalu dimulai dengan angka 1 di depan (1 : n), bukan 2 : 500.000.'
        ],
      },
    ],
    ringkasCepat: [
      'Skala 1 : n berarti 1 cm pada peta/denah mewakili n cm pada keadaan sebenarnya.',
      'Wajib samakan satuan ke cm (1 m = 100 cm; 1 km = 100.000 cm) sebelum membandingkan atau membagi.',
      'JS (cm) = JP × n, sedangkan JP = JS (cm) ÷ n.',
      'Untuk luas sebenarnya, ubah panjang dan lebar ke meter sebenarnya dulu sebelum dikalikan.'
    ],
  },
  'mat-3c-statistika-data': {
    id: 'mat-3c-statistika-data',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Statistika & Pengolahan Data (Diagram, Mean, Median, Modus)',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 3 },
    labRef: 'smp-statistik',
    keywords: ['statistika', 'pengolahan data', 'rata-rata', 'mean', 'median', 'modus', 'diagram batang', 'diagram garis', 'tabel frekuensi'],
    visual: {
      svg: V220A.svgBarChart('Data Nilai Ulangan Harian 5 Siswa & Garis Rata-Rata (Mean)', ['Ayu', 'Budi', 'Citra', 'Doni', 'Eka'], [70, 80, 90, 80, 100], '', 84, 'Jumlah = 420 · Mean = 420 ÷ 5 = 84 · Median (urut: 70,80,80,90,100) = 80 · Modus = 80'),
      caption: 'Garis merah putus-putus menunjukkan rata-rata (mean), yaitu titik imbang bila seluruh nilai dibagi merata.',
      alt: 'Diagram batang lima siswa dengan nilai 70, 80, 90, 80, 100 serta garis rata-rata putus-putus pada nilai 84.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Ukuran Pemusatan Data: Mean, Median, dan Modus',
        isi: [
          'Statistika membantu kita merangkum puluhan data mentah menjadi satu angka perwakilan yang mudah dimengerti. Ada tiga ukuran pemusatan utama yang punya fungsi berbeda: Mean, Median, dan Modus.',
          'MEAN (rata-rata) bekerja seperti membagi rata: bayangkan 5 anak membawa kelereng berbeda lalu semua dikumpulkan ke satu mangkuk dan dibagi sama rata untuk 5 anak. MEDIAN adalah data yang berdiri tepat di TENGAH setelah barisan data diurutkan dari terkecil ke terbesar. MODUS adalah data yang paling SERING muncul (frekuensi tertinggi).',
          'Selain tabel frekuensi, data disajikan dalam diagram batang (membandingkan kategori), diagram garis (melihat kenaikan/penurunan dari waktu ke waktu), dan diagram lingkaran (melihat porsi persen atau derajat dari 360°).'
        ],
        poin: [
          'Mean = Jumlah seluruh nilai data ÷ Banyaknya data (Σx ÷ n).',
          'Median WAJIB dicari SETELAH data diurutkan dari terkecil ke terbesar.',
          'Modus sangat berguna untuk data kategori (misal ukuran sepatu paling laris di toko).',
          'Pada diagram lingkaran: 1 lingkaran penuh = 100% = 360° (setiap 1% = 3,6°; sudut siku-siku 90° = 25%).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Mean Tabel Frekuensi, Median Ganjil/Genap & Diagram',
        isi: [
          'Saat data disajikan dalam tabel frekuensi, jangan hanya menjumlahkan kolom nilai—kalikan dulu setiap nilai dengan frekuensinya!'
        ],
        tabel: {
          headers: ['Ukuran', 'Rumus / Aturan', 'Kapan Paling Cocok?'],
          rows: [
            ['Mean (Rata-Rata)', 'Σ(nilai × frekuensi) ÷ Σfrekuensi', 'Data merata tanpa nilai ekstrem'],
            ['Median (n ganjil)', 'Data urutan ke-(n + 1) ÷ 2', 'Ada nilai ekstrem/pencilan'],
            ['Median (n genap)', 'Rata-rata 2 data tengah: (data ke-n/2 + data ke-(n/2+1)) ÷ 2', 'Jumlah data genap terurut'],
            ['Modus', 'Nilai dengan frekuensi paling besar', 'Mencari pilihan paling populer'],
          ],
        },
        poin: [
          'Rumus balik jumlah data: Jumlah seluruh data = Mean × Banyak data (sangat berguna untuk soal rata-rata gabungan!).',
          'Nilai kategori pada diagram lingkaran = (Derajat kategori ÷ 360°) × Total data.'
        ],
        rumus: [
          { label: 'Mean & Jumlah Total', teks: 'Mean = Σ(f × x) ÷ Σf   ·   Jumlah Total = Mean × n' },
          { label: 'Diagram Lingkaran', teks: 'Jumlah Bagian = (Persen ÷ 100%) × Total = (Sudut ÷ 360°) × Total' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Rata-Rata Gabungan & Latihan Pikir',
        isi: [
          'Soal paling sering di kelas 6–8 adalah menghitung nilai anak susulan ketika rata-rata kelas berubah setelah anak tersebut ikut ujian.'
        ],
        poin: [
          'Latihan pikir median genap: data 6, 9, 5, 8, 7, 10 → urutkan dulu: 5, 6, 7, 8, 9, 10 → dua data tengah 7 dan 8 → Median = (7 + 8) ÷ 2 = 7,5.',
          'Latihan pikir diagram lingkaran: dari 80 siswa, sudut olahraga renang 90° → jumlah siswa = (90/360) × 80 = 1/4 × 80 = 20 siswa.'
        ],
        contohAnalog: {
          tanya: 'Nilai rata-rata ulangan IPA dari 7 siswa adalah 78. Setelah Tino ikut ulangan susulan, rata-rata 8 siswa tersebut naik menjadi 80. Berapakah nilai ulangan Tino?',
          langkah: [
            'Hitung jumlah total nilai 7 siswa mula-mula: 7 × 78 = 546.',
            'Hitung jumlah total nilai 8 siswa (termasuk Tino): 8 × 80 = 640.',
            'Kurangkan total baru dengan total lama untuk mendapat nilai Tino: 640 − 546 = 94.',
            'Cek kewajaran: karena rata-rata naik, nilai Tino pasti lebih tinggi dari 80 (94 sangat wajar!).'
          ],
          hasil: 'Nilai ulangan IPA Tino adalah 94.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Kesalahan Terbanyak pada Mean, Median & Modus',
        isi: [
          'Cek ulang tiga hal berikut setiap kali mengerjakan soal statistika.'
        ],
        poin: [
          'JANGAN mengambil angka tengah sebelum data diurutkan! Data acak 10, 4, 9, 5, 6 mediannya 6 (bukan 9).',
          'Pada tabel frekuensi, MODUS adalah NILAI-nya (misal nilai 80), BUKAN frekuensinya (misal 9 siswa)!',
          'Untuk rata-rata gabungan dua kelompok berbeda jumlah siswanya, JANGAN sekadar (mean₁ + mean₂) ÷ 2—wajib hitung (Total₁ + Total₂) ÷ (n₁ + n₂).'
        ],
      },
    ],
    ringkasCepat: [
      'Mean = jumlah seluruh data ÷ banyak data; Total data = Mean × banyak data.',
      'Median adalah nilai tengah setelah data diurutkan (jika banyak data genap, rata-ratakan dua data tengah).',
      'Modus adalah nilai/kategori yang memiliki frekuensi terbanyak (bukan angka frekuensinya).',
      'Pada diagram lingkaran, 1 lingkaran penuh = 100% = 360° (sudut siku-siku 90° = 25%).'
    ],
  },
  'mat-3d-peluang-ruang-sampel': {
    id: 'mat-3d-peluang-ruang-sampel',
    mapel: 'matematika',
    kelas: [7, 8, 9],
    judul: 'Peluang, Ruang Sampel & Diagram Pohon',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 3 },
    labRef: 'smp-peluang',
    keywords: ['peluang', 'ruang sampel', 'titik sampel', 'diagram pohon', 'frekuensi harapan', 'peluang komplemen', 'dadu koin', 'peluang empirik'],
    visual: {
      svg: V220A.svgProbTree('Ruang Sampel Dadu (6), Koin (2) & Diagram Pohon 2 Koin (4)', 'Peluang Teoretis P(A) = n(A) ÷ n(S) selalu berada di antara 0 (mustahil) dan 1 (pasti)'),
      caption: 'Diagram pohon memastikan tidak ada pasangan hasil percobaan yang terlewat saat menghitung n(S).',
      alt: 'Tiga panel peluang: enam sisi dadu, dua sisi koin Angka dan Gambar, serta diagram pohon pelemparan dua koin.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengukur Kemungkinan Kejadian: Ruang Sampel & Peluang',
        isi: [
          'Saat kamu melempar sebuah dadu bersisi enam, kamu tidak bisa menebak pasti angka berapa yang muncul, tetapi kamu tahu seluruh hasil yang mungkin terjadi: {1, 2, 3, 4, 5, 6}. Kumpulan semua kemungkinan hasil ini disebut RUANG SAMPEL (S), dan banyak anggotanya ditulis n(S) = 6.',
          'PELUANG TEORETIS suatu kejadian A adalah perbandingan antara banyak hasil yang diharapkan n(A) terhadap seluruh kemungkinan n(S). Misalnya, kejadian muncul mata dadu genap {2, 4, 6} memiliki n(A) = 3, sehingga P(genap) = 3/6 = 1/2.',
          'Nilai peluang selalu berkisar dari 0 sampai 1: P = 0 berarti kejadian mustahil (misal muncul mata dadu 7 pada dadu normal), sedangkan P = 1 berarti kejadian pasti terjadi.',
          "Bayangkan roda undian berputar yang dibagi 8 juring sama besar—3 juring berwarna hijau dan 5 juring biru. Tanpa perlu mencobanya, kita langsung tahu peluang berhenti di hijau adalah 3/8 (lebih kecil dari biru 5/8) karena proporsi juringnya lebih sedikit."
        ],
        poin: [
          'Ruang sampel 1 koin: n(S) = 2; 2 koin: 2 × 2 = 4; 3 koin: 2³ = 8.',
          'Ruang sampel 1 dadu: n(S) = 6; 2 dadu: 6 × 6 = 36; 1 koin + 1 dadu: 2 × 6 = 12.',
          'Peluang komplemen (bukan A): P(A\') = 1 − P(A) — sangat cepat untuk menghitung "minimal 1 muncul gambar".',
          'Frekuensi Harapan (Fh) memperkirakan berapa kali kejadian A muncul jika percobaan diulang N kali: Fh = P(A) × N.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Peluang Teoretis, Empirik, Komplemen & Frekuensi Harapan',
        isi: [
          'Bedakan peluang teoretis (dari hitungan ruang sampel ideal) dengan peluang empirik (dari hasil percobaan nyata).'
        ],
        tabel: {
          headers: ['Konsep', 'Rumus', 'Contoh Singkat'],
          rows: [
            ['Peluang Teoretis', 'P(A) = n(A) ÷ n(S)', 'Dadu prima {2,3,5}: 3/6 = 1/2'],
            ['Peluang Empirik', 'P_emp = f(A) ÷ N_percobaan', '14 kali Angka dari 25 lemparan = 14/25'],
            ['Peluang Komplemen', 'P(bukan A) = 1 − P(A)', 'P(hujan) = 0,3 → P(tidak hujan) = 0,7'],
            ['Frekuensi Harapan', 'Fh = P(A) × N', 'Lempar dadu 120×: Fh(genap) = ½ × 120 = 60×'],
          ],
        },
        poin: [
          'Pada dua dadu (36 pasangan), urutan penting: (2, 5) BERBEDA dengan (5, 2) sehingga jumlah 7 punya 6 pasangan: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1).'
        ],
        rumus: [
          { label: 'Peluang & Komplemen', teks: 'P(A) = n(A) ÷ n(S)   ·   0 ≤ P(A) ≤ 1   ·   P(A\') = 1 − P(A)' },
          { label: 'Frekuensi Harapan', teks: 'Fh(A) = P(A) × Banyak Percobaan (N)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Undian Bola Berwarna & Dua Dadu + Latihan Pikir',
        isi: [
          'Peluang dipakai dalam prakiraan cuaca, undian kuis kelas, hingga analisis permainan papan.'
        ],
        poin: [
          'Latihan pikir 2 dadu: peluang muncul jumlah mata dadu 9 adalah {(3,6),(4,5),(5,4),(6,3)} → n(A) = 4 → P = 4/36 = 1/9.',
          'Latihan pikir 1 koin & 1 dadu: n(S) = 2 × 6 = 12; muncul (Gambar, bilangan > 4) yaitu (G,5) dan (G,6) → P = 2/12 = 1/6.'
        ],
        contohAnalog: {
          tanya: 'Di dalam sebuah kantong terdapat 5 bola merah, 4 bola biru, dan 6 bola hijau. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola BUKAN merah? Jika pengambilan berulang (dengan pengembalian) dilakukan 60 kali, berapa frekuensi harapan terambil bola bukan merah?',
          langkah: [
            'Hitung ruang sampel seluruh bola: n(S) = 5 + 4 + 6 = 15 bola.',
            'Banyak bola bukan merah (biru + hijau): n(A) = 4 + 6 = 10 bola.',
            'Hitung peluangnya: P(bukan merah) = 10/15 = 2/3 (sama dengan 1 − 5/15 = 10/15).',
            'Hitung frekuensi harapan untuk N = 60 kali: Fh = (2/3) × 60 = 40 kali.'
          ],
          hasil: 'Peluang terambil bola bukan merah adalah 2/3 dengan frekuensi harapan 40 kali.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Peluang Tidak Pernah Lebih dari 1 & Jangan Lupa Urutan 2 Dadu!',
        isi: [
          'Periksa tiga kesalahan umum yang sering muncul pada soal peluang SMP.'
        ],
        poin: [
          'Jika hasil hitungan peluangmu lebih dari 1 (misal 6/4) atau negatif, PASTI ada yang terbalik antara n(A) dan n(S)!',
          'Pada pelemparan 2 dadu, pasangan (1, 4) dan (4, 1) dihitung sebagai DUA titik sampel berbeda karena dadu pertama dan dadu kedua berbeda.',
          'Angka 1 BUKAN bilangan prima—pada sebuah dadu, mata dadu prima hanya {2, 3, 5} (3 sisi, bukan 4!).'
        ],
      },
    ],
    ringkasCepat: [
      'Peluang teoretis P(A) = n(A) ÷ n(S) selalu bernilai di antara 0 (mustahil) dan 1 (pasti).',
      'Gunakan diagram pohon atau tabel agar tidak salah menghitung ruang sampel n(S) pada 2 koin/2 dadu.',
      'Peluang komplemen P(bukan A) = 1 − P(A), dan Frekuensi Harapan Fh = P(A) × N.',
      'Pada pelemparan 2 dadu (n(S) = 36), pasangan berbeda urutan seperti (2,5) dan (5,2) dihitung terpisah.'
    ],
  },
  'mat-17-ratarata-median': {
    id: 'mat-17-ratarata-median',
    mapel: 'matematika',
    kelas: [6],
    judul: 'Rata-Rata (Mean) dan Median Data Kelas 6',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 17 },
    labRef: 'smp-statistik',
    keywords: ['rata-rata kelas 6', 'mean kelas 6', 'median data genap', 'median data ganjil', 'nilai tengah', 'urutkan data', 'data tunggal'],
    visual: {
      svg: V220A.svgBarChart('Langkah Cepat Mencari Mean & Median 6 Data Terurut', ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'], [6, 7, 7, 9, 10, 11], '', 8.3, 'Urut: 6, 7, [7, 9], 10, 11 → Dua tengah: (7 + 9) ÷ 2 = 8 (Median) · Mean = 50 ÷ 6 ≈ 8,33'),
      caption: 'Untuk 6 data (genap), median adalah rata-rata data ke-3 dan data ke-4 setelah diurutkan.',
      alt: 'Diagram batang 6 data terurut (6, 7, 7, 9, 10, 11) yang memperlihatkan median di tengah data ke-3 dan ke-4.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kapan Mean dan Median Memberi Cerita yang Berbeda?',
        isi: [
          'Misalkan lima temanmu mencatat waktu membaca harian (dalam menit): 15, 20, 20, 25, dan 120 menit (ada satu anak yang sangat lama membaca). Rata-ratanya melonjak jadi 40 menit—padahal empat dari lima anak hanya membaca ≤ 25 menit! Sementara mediannya tepat 20 menit.',
          'Itulah sebabnya di kelas 6 kita mempelajari KEDUANYA: Mean (rata-rata) peka terhadap setiap nilai termasuk nilai yang sangat besar/kecil, sedangkan Median (nilai tengah setelah diurutkan) tetap stabil mewakili bagian tengah kelompok.',
          'Kunci utama mencari median hanya satu: URUTKAN data dulu dari paling kecil ke paling besar, lalu coret berpasangan dari ujung kiri dan ujung kanan hingga tersisa 1 angka (data ganjil) atau 2 angka di tengah (data genap).'
        ],
        poin: [
          'Mean = (jumlah semua angka) ÷ (banyak angka).',
          'Median data GANJIL = 1 angka persis di tengah barisan terurut.',
          'Median data GENAP = jumlah 2 angka tengah dibagi 2.',
          'Jika data muncul berulang (misal angka 8 ada 3 kali), WAJIB ditulis lengkap 8, 8, 8 saat mengurutkan!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Teknik Coret Ujung & Rumus Posisi Tengah',
        isi: [
          'Saat data banyak (misal 15 atau 20 angka dalam tabel), gunakan rumus urutan posisi agar lebih cepat daripada menulis seluruh barisan.'
        ],
        tabel: {
          headers: ['Banyak Data (n)', 'Jenis', 'Posisi Median', 'Contoh (n)'],
          rows: [
            ['n = 7', 'Ganjil', 'Data ke-(7 + 1) ÷ 2 = data ke-4', 'Urutan ke-4'],
            ['n = 11', 'Ganjil', 'Data ke-(11 + 1) ÷ 2 = data ke-6', 'Urutan ke-6'],
            ['n = 8', 'Genap', 'Rata-rata data ke-4 & ke-5', '(d₄ + d₅) ÷ 2'],
            ['n = 20', 'Genap', 'Rata-rata data ke-10 & ke-11', '(d₁₀ + d₁₁) ÷ 2'],
          ],
        },
        poin: [
          'Untuk tabel frekuensi, buat kolom "Frekuensi Kumulatif" (jumlahkan frekuensi dari atas ke bawah) untuk melacak posisi data ke-k dengan instan.'
        ],
        rumus: [
          { label: 'Mean', teks: 'Mean = (x₁ + x₂ + … + xₙ) ÷ n' },
          { label: 'Median Genap', teks: 'Median = (Data ke-(n/2) + Data ke-(n/2 + 1)) ÷ 2' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Data Genap Acak & Latihan Pikir',
        isi: [
          'Uji ketelitianmu dengan mengurutkan seluruh angka dan menghitung ulang jumlah datanya sebelum menentukan median.'
        ],
        poin: [
          'Latihan pikir: 4 anak punya tinggi rata-rata 142 cm → jumlah tinggi mereka = 4 × 142 = 568 cm.',
          'Latihan pikir: data 70, 85, 80, 75, 90 → urutkan: 70, 75, 80, 85, 90 → Mean = 400 ÷ 5 = 80 dan Median = 80 (keduanya sama karena datanya simetris!).'
        ],
        contohAnalog: {
          tanya: 'Catat hasil panen mangga (dalam kg) selama 8 hari: 14, 18, 12, 20, 15, 18, 13, 18. Tentukan mean (rata-rata) dan median dari data tersebut.',
          langkah: [
            'Hitung jumlah seluruh data: 14 + 18 + 12 + 20 + 15 + 18 + 13 + 18 = 128 kg.',
            'Hitung Mean: 128 ÷ 8 = 16 kg.',
            'Urutkan ke-8 data dari terkecil ke terbesar: 12, 13, 14, 15, 18, 18, 18, 20 (cek total tetap 8 angka!).',
            'Karena n = 8 (genap), ambil data ke-4 (15) dan ke-5 (18): Median = (15 + 18) ÷ 2 = 33 ÷ 2 = 16,5 kg.'
          ],
          hasil: 'Mean = 16 kg dan Median = 16,5 kg.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menghapus Angka Kembar Saat Mengurutkan!',
        isi: [
          'Dua kesalahan klasik kelas 6 saat mencari median adalah lupa mengurutkan dan menyingkat angka yang muncul berkali-kali.'
        ],
        poin: [
          'Angka 18 yang muncul 3 kali WAJIB tetap ditulis 18, 18, 18—kalau ditulis sekali saja, banyak data berubah dan median pasti meleset!',
          'Hitung ulang banyak angka setelah diurutkan agar yakin tidak ada data yang tertinggal.',
          'Median data genap boleh berupa bilangan desimal koma lima (seperti 16,5) walaupun seluruh data aslinya bilangan bulat.'
        ],
      },
    ],
    ringkasCepat: [
      'Mean = jumlah seluruh data ÷ banyak data; cocok saat data tersebar merata.',
      'Median = nilai tengah setelah data diurutkan lengkap (termasuk semua angka yang kembar).',
      'Data ganjil punya 1 nilai tengah; data genap merata-ratakan 2 nilai tengahnya.',
      'Selalu hitung ulang jumlah item setelah mengurutkan agar tidak ada data terlewat.'
    ],
  },
  'mat-14b-pembagian-dasar': {
    id: 'mat-14b-pembagian-dasar',
    mapel: 'matematika',
    kelas: [3],
    judul: 'Pembagian sebagai Pengurangan Berulang & Bagi Rata',
    durasiMenit: 6,
    labRef: 'paud-hitung',
    keywords: ['pembagian dasar', 'pengurangan berulang', 'bagi rata', 'kebalikan perkalian', 'sisa pembagian', 'bagi satu', 'pembagian kelas 3'],
    visual: {
      svg: vis220Counters('Bagi Rata 12 Kue ke 3 Piring → Tiap Piring Mendapat 4 Kue', 3, 4, '12 ÷ 3 = 4  ↔  12 − 3 − 3 − 3 − 3 = 0 (4 kali kurangi 3)  ↔  3 × 4 = 12'),
      caption: 'Pembagian adalah kebalikan langsung dari perkalian—membagi benda sama banyak atau mengurangi terus sampai habis (0).',
      alt: 'Tiga piring kelompok berisi masing-masing 4 lingkaran menggambarkan 12 dibagi 3 sama dengan 4',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dua Wajah Pembagian: Bagi Rata & Pengurangan Berulang',
        isi: [
          'Jika perkalian menggabungkan beberapa kelompok sama banyak, maka pembagian melakukan kebalikannya: memecah satu kumpulan besar menjadi kelompok-kelompok yang adil sama banyak! Misalnya 12 biskuit dibagikan rata kepada 3 anak → tiap anak mendapat 4 biskuit (12 ÷ 3 = 4).',
          'Kamu juga bisa melihat 12 ÷ 3 sebagai pengurangan berulang: dari 12 biskuit, ambil 3 terus-menerus sampai habis (12 − 3 − 3 − 3 − 3 = 0). Karena kita mengambil sebanyak 4 kali, maka 12 ÷ 3 = 4!',
          "Bayangkan kamu membawa 12 potong kue lalu membaginya satu per satu secara adil ke 3 piring teman sampai habis. Setiap kali kamu menaruh 1 kue ke tiap piring, jumlah kue berkurang 3 (12 − 3 − 3 − 3 − 3 = 0). Karena terjadi 4 kali pengurangan penuh, tiap teman mendapat tepat 4 potong kue!"
        ],
        poin: [
          'Setiap kalimat perkalian melahirkan 2 kalimat pembagian: karena 4 × 6 = 24, maka 24 ÷ 4 = 6 dan 24 ÷ 6 = 4.',
          'Bilangan dibagi 1 hasilnya tetap dirinya sendiri (9 ÷ 1 = 9).',
          'Bilangan dibagi dirinya sendiri hasilnya 1 (9 ÷ 9 = 1, asal bukan 0).'
        ],
        tabel: {
          headers: ['Fakta Perkalian', 'Pembagian 1', 'Pembagian 2'],
          rows: [
            ['3 × 7 = 21', '21 ÷ 3 = 7', '21 ÷ 7 = 3'],
            ['5 × 8 = 40', '40 ÷ 5 = 8', '40 ÷ 8 = 5'],
            ['6 × 9 = 54', '54 ÷ 6 = 9', '54 ÷ 9 = 6'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Kilat Menghitung Pembagian Menggunakan Perkalian',
        isi: [
          'Cara tercepat menjawab 32 ÷ 4 adalah bertanya balik: "4 dikali berapa ya supaya hasilnya 32?" Jawabannya 8, maka 32 ÷ 4 = 8!'
        ],
        poin: [
          'Jika tidak habis dibagi (misalnya 14 ÷ 4), cari kelipatan 4 terbesar yang ≤ 14 yaitu 12 (= 4 × 3), sehingga hasilnya 3 sisa 2.',
          'Sisa pembagian wajib selalu lebih kecil daripada bilangan pembaginya.'
        ],
        rumus: [
          { label: 'Hubungan Kebalikan', teks: 'a ÷ b = c   jika dan hanya jika   b × c = a' },
          { label: 'Pengurangan Berulang', teks: '15 ÷ 5 = 3  karena  15 − 5 − 5 − 5 = 0  (3 kali)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Membagi Kelereng Sama Banyak',
        isi: [
          'Terapkan hubungan kebalikan perkalian dan pengurangan berulang pada cerita sehari-hari.'
        ],
        poin: [
          'Latihan pikir sisa: 23 pensil dimasukkan ke kotak isi 5 pensil. Kotak penuh = 4 kotak (20 pensil) dan masih tersisa 3 pensil.'
        ],
        contohAnalog: {
          tanya: 'Bu Guru mempunyai 36 penghapus yang dibagikan sama banyak kepada 9 siswa. Berapa penghapus yang diterima setiap siswa?',
          langkah: [
            "Tuliskan kalimat pembagian dari cerita bagi rata: 36 ÷ 9 = …",
            "Ubah ke pertanyaan perkalian balik yang mudah diingat: 9 × berapa = 36?",
            "Dari tabel perkalian 9, diketahui 9 × 4 = 36 sehingga 36 ÷ 9 = 4.",
            "Cek balik hasilnya: 4 penghapus × 9 siswa = 36 penghapus (pas tanpa sisa!)."
          ],
          hasil: 'Setiap siswa menerima 4 buah penghapus.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Pembagian TIDAK Bisa Dibalik & Tidak Boleh Membagi dengan Nol!',
        isi: [
          'Berbeda dari perkalian, urutan pada pembagian tidak boleh ditukar.'
        ],
        poin: [
          '12 ÷ 3 = 4, tetapi 3 ÷ 12 BUKAN 4! Bilangan yang dibagi (jumlah total) wajib berada di depan tanda ÷.',
          '0 ÷ 5 = 0 (tidak punya permen dibagi ke 5 anak → tiap anak dapat 0), tetapi 5 ÷ 0 TIDAK TERDEFINISI (dilarang membagi dengan 0!).',
          "Pada pembagian bersisa (misalnya 14 ÷ 4 = 3 sisa 2), nilai sisa WAJIB lebih kecil daripada pembaginya (2 < 4)—jika sisa ≥ pembagi, berarti masih bisa dibagi lagi!"
        ],
      },
    ],
    ringkasCepat: [
      'Pembagian berarti membagi sama rata atau mengurangi bilangan secara berulang sampai habis (0).',
      'Pembagian adalah kebalikan perkalian: a ÷ b = c sama artinya dengan b × c = a.',
      'Bilangan dibagi 1 = dirinya sendiri; bilangan bukan nol dibagi dirinya sendiri = 1.',
      'Urutan pembagian tidak boleh dibalik, dan pembagian dengan angka 0 tidak terdefinisi.'
    ],
  },
  'mat-18-plsv': {
    id: 'mat-18-plsv',
    mapel: 'matematika',
    kelas: [7],
    judul: 'Persamaan Linear Satu Variabel (PLSV)',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 18 },
    labRef: 'smp-aljabar',
    keywords: ['plsv', 'persamaan linear satu variabel', 'kedua ruas', 'timbangan persamaan', 'ekuivalen', 'mencari nilai x', 'pertidaksamaan linear'],
    visual: {
      svg: V220A.svgFlowSteps('Prinsip Timbangan Seimbang Menyelesaikan 3x − 4 = 11', [
        { head: 'Soal Awal', line1: '3x − 4 = 11', line2: 'Kiri = Kanan', line3: 'Seimbang' },
        { head: 'Tambah 4', line1: '3x − 4 + 4 = 11 + 4', line2: 'Lawan −4 adalah +4', line3: '3x = 15' },
        { head: 'Bagi 3', line1: '3x ÷ 3 = 15 ÷ 3', line2: 'Lawan ×3 adalah ÷3', line3: 'x = 5' },
        { head: 'Uji Balik', line1: '3(5) − 4 = ?', line2: '15 − 4 = 11', line3: 'Cocok 100%!' },
      ], 'Apa pun operasi yang dilakukan pada ruas KIRI wajib dilakukan SAMA PERSIS pada ruas KANAN'),
      caption: 'PLSV bekerja seperti timbangan dua lengan: lakukan operasi kebalikan di kedua ruas secara adil.',
      alt: 'Diagram 4 langkah menyelesaikan persamaan 3x kurang 4 sama dengan 11 hingga mendapatkan x sama dengan 5 dan uji baliknya.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Analogi Timbangan Keadilan di Kedua Ruas Persamaan',
        isi: [
          'Persamaan Linear Satu Variabel (PLSV) adalah kalimat matematika terbuka bertanda sama dengan (=) yang hanya memuat satu jenis variabel berpangkat satu, misalnya 4x − 7 = 17. Tujuan kita adalah menemukan nilai x yang membuat ruas kiri dan ruas kanan benar-benar sama besar.',
          'Bayangkan tanda "=" sebagai titik tumpu TIMBANGAN dua piringan. Jika kamu menambah 7 kg di piringan kiri, piringan kanan WAJIB ditambah 7 kg juga agar tetap seimbang. Jika piringan kiri dibagi 4, piringan kanan juga dibagi 4.',
          'Trik populer "pindah ruas berubah tanda" sebenarnya hanyalah cara singkat dari prinsip adil menambah/mengurang lawan di kedua ruas!'
        ],
        poin: [
          'Operasi kebalikan: (+) lawannya (−); (×) lawannya (÷).',
          'Kumpulkan seluruh suku bervariabel x di satu ruas (biasanya kiri) dan semua konstanta angka di ruas seberang.',
          'Jika soal mengandung pecahan (misal x/3 + 2 = 5), kalikan seluruh persamaan dengan KPK penyebut agar pecahannya lenyap seketika.',
          'Keunggulan utama PLSV: kamu SELALU bisa menguji jawabanmu 100% benar dengan memasukkan kembali nilai x ke soal awal!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Urutan Sistematis Menyelesaikan PLSV & Catatan PtLSV',
        isi: [
          'Ikuti urutan 4 tahap ini untuk menyelesaikan PLSV sesulit apa pun, termasuk yang memakai tanda kurung atau variabel di kedua ruas.'
        ],
        tabel: {
          headers: ['Tahap', 'Tindakan', 'Contoh pada 5x − 6 = 2x + 9'],
          rows: [
            ['1. Buka kurung/pecahan', 'Distributif / kali KPK penyebut', '(sudah terbuka)'],
            ['2. Kumpulkan variabel x', 'Kurangi 2x pada kedua ruas', '5x − 2x − 6 = 9 → 3x − 6 = 9'],
            ['3. Kumpulkan konstanta', 'Tambahkan 6 pada kedua ruas', '3x = 9 + 6 → 3x = 15'],
            ['4. Isolasi x & cek balik', 'Bagi kedua ruas dengan koefisien x', 'x = 15 ÷ 3 = 5 (cek: 19 = 19 ✓)'],
          ],
        },
        poin: [
          'Catatan khusus Pertidaksamaan (PtLSV: <, >, ≤, ≥): bila kedua ruas dikali atau dibagi BILANGAN NEGATIF, arah tanda pertidaksamaan WAJIB DIBALIK (misal −2x < 10 → x > −5).'
        ],
        rumus: [
          { label: 'Bentuk Baku PLSV', teks: 'ax + b = c   →   x = (c − b) ÷ a   (a ≠ 0)' },
          { label: 'Uji Kebenaran', teks: 'Substitusi nilai x ke ruas kiri & kanan → harus sama!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Model Soal Cerita Keliling & Latihan Pikir',
        isi: [
          'PLSV sangat hebat untuk memecahkan teka-teki umur, harga barang, atau ukuran persegi panjang yang diketahui kelilingnya.'
        ],
        poin: [
          'Latihan pikir kurung: 2(x + 4) = 18 → bagi 2 dulu kedua ruas (x + 4 = 9) → x = 5! (Lebih singkat daripada menjabarkan!).',
          'Latihan pikir kalimat: "Tiga kali suatu bilangan ditambah 5 hasilnya 26" → 3x + 5 = 26 → 3x = 21 → x = 7.'
        ],
        contohAnalog: {
          tanya: 'Panjang sebuah taman persegi panjang adalah (2x + 3) meter dan lebarnya (x − 1) meter. Jika keliling taman tersebut 46 meter, berapakah nilai x dan berapa meter panjang taman sebenarnya?',
          langkah: [
            'Gunakan rumus keliling persegi panjang: 2 × (p + l) = 46 → bagi 2 kedua ruas → p + l = 23.',
            'Substitusi p dan l: (2x + 3) + (x − 1) = 23.',
            'Gabungkan suku sejenis: 3x + 2 = 23 → kurangi 2 kedua ruas → 3x = 21 → x = 7.',
            'Hitung panjang sebenarnya: p = 2(7) + 3 = 14 + 3 = 17 m (dan lebar = 7 − 1 = 6 m; cek keliling 2 × (17 + 6) = 46 m ✓).'
          ],
          hasil: 'Nilai x = 7 dan panjang taman sebenarnya adalah 17 meter.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Perubahan Tanda Pindah Ruas vs Pembagian Koefisien Negatif',
        isi: [
          'Dua jebakan tanda berikut sering membuat jawaban PLSV keliru di langkah terakhir.'
        ],
        poin: [
          'Saat membagi kedua ruas dengan koefisien negatif (misal −4x = 20 → x = 20 ÷ (−4) = −5), tanda negatif pada angka −4 TETAP ikut sebagai pembagi—jangan berubah jadi +4!',
          'Ketika suku melompati tanda "=" lewat penjumlahan/pengurangan, tandanya wajib berlawanan (+ jadi −, − jadi +).',
          'Selalu baca kembali apakah soal menanyakan nilai x saja atau nilai ekspresi lanjutan seperti (2x + 3).'
        ],
      },
    ],
    ringkasCepat: [
      'Prinsip timbangan PLSV: operasi di ruas kiri dan kanan harus selalu sama persis agar persamaan tetap ekuivalen.',
      'Kumpulkan variabel x di satu ruas dan konstanta di ruas seberang, lalu bagi dengan koefisien x.',
      'Bila membagi/mengali pertidaksamaan dengan bilangan negatif, arah tanda (<, >, ≤, ≥) wajib dibalik.',
      'Biasakan menguji nilai x kembali ke persamaan awal untuk memastikan ruas kiri = ruas kanan.'
    ],
  },
  'mat-19-pythagoras': {
    id: 'mat-19-pythagoras',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'Teorema Pythagoras & Tripel Pythagoras',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 19 },
    labRef: 'smp-koordinat',
    keywords: ['teorema pythagoras', 'hipotenusa', 'sisi miring', 'segitiga siku-siku', 'tripel pythagoras', 'akar kuadrat', 'sisi tegak'],
    visual: {
      svg: V220A.svgRightTriangle('Teorema Pythagoras pada Segitiga Siku-Siku (c² = a² + b²)', 'a = 6 cm', 'b = 8 cm', 'c = 10 cm', 'Kuadrat sisi miring = jumlah kuadrat dua sisi siku-siku: 10² = 6² + 8² (100 = 36 + 64)'),
      caption: 'Sisi miring (hipotenusa, c) selalu terletak tepat di seberang sudut siku-siku 90° dan merupakan sisi terpanjang.',
      alt: 'Segitiga siku-siku dengan sisi tegak a=6 cm, alas b=8 cm, dan sisi miring c=10 cm disertai daftar empat tripel Pythagoras utama.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Geometri Kuadrat Sisi pada Segitiga Siku-Siku',
        isi: [
          'Bayangkan kamu menempelkan tiga buah ubin persegi tepat di masing-masing sisi sebuah segitiga siku-siku: persegi seluas a² di sisi tegak, persegi seluas b² di sisi alas, dan persegi terbesar seluas c² di sisi miring (hipotenusa). Teorema Pythagoras membuktikan bahwa luas persegi terbesar SELALU tepat sama dengan gabungan luas dua persegi kecil: c² = a² + b²!',
          'Aturan ini HANYA berlaku pada segitiga siku-siku (ada sudut 90°). Jika c² > a² + b² maka segitiganya tumpul, dan jika c² < a² + b² maka segitiganya lancip.',
          'Menghafal 4 Tripel Pythagoras primitif beserta kelipatannya (seperti 3–4–5 → 6–8–10 → 9–12–15) membuatmu bisa menjawab banyak soal Pythagoras dalam 3 detik tanpa perlu menghitung akar panjang!'
        ],
        poin: [
          'Mencari sisi miring (terpanjang, c) → DIJUMLAHKAN: c = √(a² + b²).',
          'Mencari salah satu sisi siku-siku (pendek, a atau b) → DIKURANGKAN: a = √(c² − b²).',
          'Empat tripel primitif wajib hafal: (3, 4, 5), (5, 12, 13), (7, 24, 25), dan (8, 15, 17).',
          'Segitiga siku-siku istimewa: sudut 45°–45°–90° bersisi 1 : 1 : √2; sudut 30°–60°–90° bersisi 1 : √3 : 2.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tiga Bentuk Rumus Pythagoras & Tabel Tripel Kelipatan',
        isi: [
          'Sebelum memilih tambah (+) atau kurang (−), tunjuk dulu mana sisi miringnya (tepat di depan tanda siku-siku).'
        ],
        tabel: {
          headers: ['Tripel Primitif', 'Kelipatan ×2', 'Kelipatan ×3', 'Kelipatan ×4'],
          rows: [
            ['3 – 4 – 5', '6 – 8 – 10', '9 – 12 – 15', '12 – 16 – 20'],
            ['5 – 12 – 13', '10 – 24 – 26', '15 – 36 – 39', '20 – 48 – 52'],
            ['8 – 15 – 17', '16 – 30 – 34', '24 – 45 – 51', '—'],
            ['7 – 24 – 25', '14 – 48 – 50', '—', '—'],
          ],
        },
        poin: [
          'Uji jenis segitiga (c = sisi terpanjang): c² = a² + b² (Siku-siku), c² < a² + b² (Lancip), c² > a² + b² (Tumpul).'
        ],
        rumus: [
          { label: 'Cari Sisi Miring (c)', teks: 'c = √(a² + b²)' },
          { label: 'Cari Sisi Siku-Siku', teks: 'a = √(c² − b²)   ·   b = √(c² − a²)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Tangga Bersandar di Dinding & Latihan Pikir',
        isi: [
          'Tukang bangunan menggunakan perbandingan 3–4–5 dengan tali meteran untuk memastikan sudut tembok rumah benar-benar tegak lurus 90°!'
        ],
        poin: [
          'Latihan pikir cepat tripel: sisi siku-siku 15 cm dan 20 cm → bagi 5 jadi (3, 4) → pasangan tripelnya 5 → kali 5 = 25 cm!',
          'Latihan pikir jenis segitiga: panjang sisi 6, 8, 11 → cek 11² = 121 vs 6² + 8² = 100 → karena 121 > 100, ini segitiga TUMPUL.'
        ],
        contohAnalog: {
          tanya: 'Sebuah tangga sepanjang 13 meter disandarkan miring pada dinding tegak. Jarak kaki tangga ke dasar dinding adalah 5 meter. Berapa meter tinggi ujung atas tangga dari tanah?',
          langkah: [
            'Gambar segitiga siku-sikunya: tangga yang miring adalah hipotenusa c = 13 m, dan jarak dasar dinding adalah b = 5 m.',
            'Karena yang dicari adalah sisi tegak (bukan sisi miring), gunakan pengurangan: a² = c² − b².',
            'Hitung kuadratnya: a² = 13² − 5² = 169 − 25 = 144.',
            'Tarik akar kuadrat pada langkah terakhir: a = √144 = 12 meter (cocok dengan tripel 5–12–13!).'
          ],
          hasil: 'Tinggi ujung atas tangga dari tanah adalah 12 meter.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Kesalahan Terbesar pada Teorema Pythagoras',
        isi: [
          'Periksa tiga titik rawan ini sebelum menuliskan jawaban akhirmu.'
        ],
        poin: [
          'JANGAN lupa menarik akar (√) di langkah akhir! Pada tangga di atas, 144 adalah a², bukan panjang a—jawabannya √144 = 12 m.',
          'JANGAN menjumlahkan kuadrat ketika yang dicari adalah sisi tegak/alas (selalu kurangkan c² − sisi lain² agar hasilnya lebih pendek dari sisi miring!).',
          'Sisi miring TIDAK selalu diberi huruf c di soal—selalu lihat gambar mana yang berada di seberang sudut 90°.'
        ],
      },
    ],
    ringkasCepat: [
      'Teorema Pythagoras berlaku pada segitiga siku-siku: c² = a² + b² dengan c sebagai sisi miring di depan sudut 90°.',
      'Mencari sisi miring memakai penjumlahan √(a² + b²); mencari sisi siku-siku memakai pengurangan √(c² − b²).',
      'Hafalkan 4 tripel primitif: (3,4,5), (5,12,13), (8,15,17), (7,24,25) beserta kelipatannya.',
      'Selalu tarik akar kuadrat di akhir perhitungan dan pastikan sisi miring selalu paling panjang.'
    ],
  },
  'mat-20-persamaan-kuadrat': {
    id: 'mat-20-persamaan-kuadrat',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Persamaan Kuadrat: Pemfaktoran & Rumus ABC',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 20 },
    labRef: 'smp-aljabar',
    keywords: ['persamaan kuadrat', 'pemfaktoran kuadrat', 'akar persamaan kuadrat', 'rumus abc', 'rumus kuadrat', 'selisih kuadrat', 'jumlah hasil kali akar'],
    visual: {
      svg: V220A.svgFlowSteps('Tiga Jalan Menemukan Akar Persamaan Kuadrat ax² + bx + c = 0', [
        { head: '1. Bentuk Baku', line1: 'Pindah semua ke kiri', line2: 'ruas kanan wajib 0', line3: 'ax² + bx + c = 0' },
        { head: '2. Pemfaktoran', line1: 'Cari p + q = b', line2: 'dan p × q = c', line3: '(x + p)(x + q) = 0' },
        { head: '3. Rumus ABC', line1: 'Saat sulit difaktor', line2: 'x = (−b ± √D)/2a', line3: 'D = b² − 4ac' },
        { head: '4. Uji Akar', line1: 'Cek x₁ + x₂ = −b/a', line2: 'Cek x₁ · x₂ = c/a', line3: 'Pasti cocok!' },
      ], 'Sifat perkalian nol: jika (x − 4)(x + 2) = 0, maka x − 4 = 0 (x = 4) ATAU x + 2 = 0 (x = −2)'),
      caption: 'Semua persamaan kuadrat diawali dengan merapikan ruas kanan menjadi 0 sebelum difaktorkan atau memakai rumus ABC.',
      alt: 'Diagram 4 langkah menyelesaikan persamaan kuadrat dari bentuk baku, pemfaktoran, rumus ABC, hingga uji jumlah dan hasil kali akar.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Akar Persamaan Kuadrat dan Mengapa Bisa Ada Dua?',
        isi: [
          'Persamaan kuadrat adalah persamaan berderajat dua dengan bentuk umum ax² + bx + c = 0 (a ≠ 0). Karena pangkat tertingginya dua, sebuah persamaan kuadrat bisa memiliki hingga DUA nilai x yang memenuhinya (disebut akar-akar x₁ dan x₂).',
          'Rahasia pemfaktoran bergantung pada Sifat Perkalian Nol: jika dua kotak dikalikan menghasilkan nol (A × B = 0), maka salah satu kotak PASTI bernilai nol! Itulah sebabnya kita selalu menolkan ruas kanan terlebih dahulu, lalu mengubah bentuk penjumlahan menjadi perkalian dua faktor (x + p)(x + q) = 0.',
          'Jika pemfaktoran sulit ditebak karena akarnya pecahan atau berbentuk akar (irasional), Rumus Kuadrat (Rumus ABC) selalu siap menyelesaikan persamaan kuadrat apa pun secara pasti.'
        ],
        poin: [
          'Bentuk 1 (c = 0): ax² + bx = 0 → keluarkan x → x(ax + b) = 0 (salah satu akarnya PASTI x = 0!).',
          'Bentuk 2 (b = 0): x² − k² = 0 → selisih dua kuadrat → (x + k)(x − k) = 0 → x = ±k.',
          'Bentuk 3 (a = 1): x² + bx + c = 0 → cari dua bilangan p & q yang jumlahnya b dan hasil kalinya c.',
          'Rumus jumlah & hasil kali akar (Vieta): x₁ + x₂ = −b/a dan x₁ × x₂ = c/a.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tiga Pola Pemfaktoran Cepat & Rumus Kuadrat (ABC)',
        isi: [
          'Kenali pola persamaanmu dulu dalam 3 detik—sering kali kamu tidak perlu memakai rumus panjang.'
        ],
        tabel: {
          headers: ['Pola Persamaan', 'Cara Pemfaktoran', 'Contoh & Akar'],
          rows: [
            ['ax² + bx = 0 (tanpa c)', 'Keluarkan FPB & x', '2x² − 10x = 0 → 2x(x − 5) = 0 → x = 0 atau x = 5'],
            ['x² − k² = 0 (selisih kuadrat)', '(x + k)(x − k) = 0', 'x² − 49 = 0 → (x + 7)(x − 7) = 0 → x = −7 atau 7'],
            ['x² + bx + c = 0', 'p + q = b dan p × q = c', 'x² − 2x − 15 = 0 → (x − 5)(x + 3) = 0 → x = 5 atau −3'],
            ['Umum ax² + bx + c = 0', 'x₁,₂ = (−b ± √(b² − 4ac)) ÷ (2a)', 'Berlaku untuk seluruh persamaan kuadrat'],
          ],
        },
        poin: [
          'Menyusun persamaan kuadrat baru dari akar x₁ dan x₂: x² − (x₁ + x₂)x + (x₁ · x₂) = 0.'
        ],
        rumus: [
          { label: 'Rumus Kuadrat (ABC)', teks: 'x₁,₂ = (−b ± √(b² − 4ac)) ÷ (2a)' },
          { label: 'Rumus Vieta', teks: 'x₁ + x₂ = −b/a   ·   x₁ × x₂ = c/a' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Luas Kebun & Pemfaktoran + Latihan Pikir',
        isi: [
          'Dalam soal cerita luas persegi panjang, karena panjang dan lebar tidak mungkin negatif, pilih hanya akar yang bernilai positif.'
        ],
        poin: [
          'Latihan pikir Vieta: pada 2x² − 10x + 6 = 0, tanpa mencari akarnya kita langsung tahu x₁ + x₂ = −(−10)/2 = 5 dan x₁ · x₂ = 6/2 = 3.',
          'Latihan pikir bentuk a ≠ 1: 2x² + 5x − 3 = 0 → cari p × q = 2×(−3) = −6 dan p + q = 5 → (+6 dan −1) → (2x − 1)(x + 3) = 0 → x = 1/2 atau −3.'
        ],
        contohAnalog: {
          tanya: 'Tentukan akar-akar persamaan kuadrat x² − 5x − 24 = 0, lalu periksa hasilnya dengan rumus Vieta.',
          langkah: [
            'Kenali koefisien: a = 1, b = −5, c = −24 (ruas kanan sudah 0).',
            'Cari dua bilangan bulat yang jika dikalikan = −24 dan jika dijumlahkan = −5.',
            'Pasangan yang memenuhi adalah −8 dan +3 karena (−8) × 3 = −24 dan (−8) + 3 = −5.',
            'Tulis faktornya: (x − 8)(x + 3) = 0 → x − 8 = 0 (x₁ = 8) atau x + 3 = 0 (x₂ = −3).',
            'Uji Vieta: x₁ + x₂ = 8 + (−3) = 5 = −(−5)/1 ✓ dan x₁ · x₂ = 8 × (−3) = −24 = c/a ✓.'
          ],
          hasil: 'Akar-akar persamaan kuadrat tersebut adalah x = 8 atau x = −3.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Hilangkan Akar x = 0 dan Jangan Lupa Ganti Tanda Faktor!',
        isi: [
          'Tiga kesalahan klasik berikut paling sering muncul pada ujian persamaan kuadrat kelas 9.'
        ],
        poin: [
          'Pada x² = 6x, JANGAN membagi kedua ruas dengan x menjadi x = 6! Cara itu menghilangkan akar x = 0. Pindahkan ke kiri: x² − 6x = 0 → x(x − 6) = 0 → x = 0 atau x = 6.',
          'Dari faktor (x − 8)(x + 3) = 0, akarnya adalah x = +8 dan x = −3 (tanda BERBALIK saat keluar dari kurung!).',
          'Pada rumus ABC, hati-hati tanda −b jika b negatif: jika b = −5, maka −b = −(−5) = +5.'
        ],
      },
    ],
    ringkasCepat: [
      'Langkah pertama persamaan kuadrat: rapikan ruas kanan menjadi 0 dalam bentuk ax² + bx + c = 0.',
      'Pemfaktoran memanfaatkan sifat perkalian nol: cari p + q = b dan p × q = c (untuk a = 1).',
      'Rumus ABC x = (−b ± √(b² − 4ac))/(2a) menyelesaikan semua persamaan kuadrat secara pasti.',
      'Gunakan uji cepat Vieta (x₁ + x₂ = −b/a dan x₁ · x₂ = c/a) dan jangan pernah membagi persamaan dengan x.'
    ],
  },
  'mat-8a-bilangan-bulat': {
    id: 'mat-8a-bilangan-bulat',
    mapel: 'matematika',
    kelas: [6, 7, 8],
    judul: 'Bilangan Bulat, Garis Bilangan & Operasi Bilangan Negatif',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 8 },
    labRef: 'smp-aljabar',
    keywords: ['bilangan bulat', 'bilangan negatif', 'garis bilangan', 'operasi negatif', 'lawan bilangan', 'suhu di bawah nol', 'perkalian tanda', 'nilai mutlak'],
    visual: {
      svg: V220A.svgNumberLine('Operasi Bilangan Bulat: (−3) + 7 = 4 dan 4 − 9 = −5', -6, 6, [
        { from: -3, to: 4, label: '+7 (geser kanan)', color: '#0f766e' },
        { from: 4, to: -5, label: '−9 (geser kiri)', color: '#dc2626' },
      ], 'Makin ke KIRI nilainya makin KECIL (−8 < −3)! Tambah = geser kanan, Kurang = geser kiri'),
      caption: 'Garis bilangan memperjelas mengapa −5 lebih kecil daripada −2 dan mengapa mengurangi negatif menjadi positif.',
      alt: 'Garis bilangan dari -6 sampai 6 menunjukkan lompatan dari -3 ke 4 (+7) dan dari 4 ke -5 (-9).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Ada Bilangan Negatif dan Bagaimana Cara Membacanya?',
        isi: [
          'Coba lihat termometer ruang pendingin (−4 °C), kedalaman kapal selam (−120 m di bawah permukaan laut), atau lantai parkir bawah tanah (B2 = −2). Semua posisi yang berada "di bawah nol" dinyatakan dengan BILANGAN BULAT NEGATIF.',
          'Pada garis bilangan mendatar, angka 0 berdiri di tengah, bilangan positif melangkah ke kanan (1, 2, 3, …), dan bilangan negatif melangkah ke kiri (−1, −2, −3, …). Semakin ke kiri posisinya, semakin KECIL nilainya! Jadi suhu −10 °C jauh lebih dingin (lebih kecil) daripada −2 °C.',
          'Saat menjumlahkan dua bilangan berbeda tanda, anggap positif sebagai "uang di dompet" dan negatif sebagai "utang": punya uang 7 dan utang 10 tersisa utang 3 (7 + (−10) = −3).'
        ],
        poin: [
          'Mengurangi suatu bilangan sama artinya dengan menambah lawannya: a − (−b) = a + b (dua tanda minus berdekatan melebur jadi +!).',
          'Menambah bilangan negatif sama dengan mengurang: a + (−b) = a − b.',
          'Perkalian & pembagian tanda: Tanda SAMA → Positif (+); Tanda BERBEDA → Negatif (−).',
          'Selisih suhu/ketinggian = Suhu Tinggi − Suhu Rendah (selalu gunakan tanda kurung saat mengurangkan negatif!).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Aturan Tanda Penjumlahan, Pengurangan, Perkalian & Pembagian',
        isi: [
          'Jangan mencampur aturan tanda penjumlahan dengan aturan tanda perkalian! Perhatikan perbedaan tegas di tabel ini.'
        ],
        tabel: {
          headers: ['Operasi', 'Aturan Tanda', 'Contoh'],
          rows: [
            ['a − (−b)', 'Dua tanda (−) bertemu langsung → (+)', '5 − (−4) = 5 + 4 = 9'],
            ['(−a) + (−b)', 'Utang tambah utang → hasil tetap (−)', '(−6) + (−5) = −11'],
            ['(+) × (+) atau (−) × (−)', 'Tanda SAMA → hasil POSITIF (+)', '(−4) × (−3) = +12'],
            ['(+) × (−) atau (−) × (+)', 'Tanda BEDA → hasil NEGATIF (−)', '(−18) ÷ 6 = −3'],
          ],
        },
        poin: [
          'Pada pangkat bilangan negatif, perhatikan kurung: (−3)² = (−3) × (−3) = +9, sedangkan −3² = −(3 × 3) = −9!',
          'Prioritas operasi tetap berlaku: Kurung → Pangkat → Kali/Bagi → Tambah/Kurang.'
        ],
        rumus: [
          { label: 'Pengurangan Negatif', teks: 'a − (−b) = a + b   ·   a + (−b) = a − b' },
          { label: 'Kali / Bagi Tanda', teks: 'Sama (+)  ·  Beda (−)   [contoh: (−) ÷ (−) = (+)]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Suhu Lemari Es & Skor Kuis + Latihan Pikir',
        isi: [
          'Soal suhu kulkas dan sistem skor lomba (+4 benar, −2 salah, −1 tidak dijawab) adalah penerapan paling sering bilangan bulat.'
        ],
        poin: [
          'Latihan pikir suhu: suhu awal daging −6 °C, setelah dikeluarkan naik 14 °C → −6 + 14 = +8 °C.',
          'Latihan pikir operasi campuran: (−12) + 20 ÷ (−4) − (−3) = −12 + (−5) + 3 = −17 + 3 = −14.'
        ],
        contohAnalog: {
          tanya: 'Dalam lomba sains terdiri atas 30 soal, jawaban benar mendapat skor +4, salah mendapat −2, dan tidak dijawab −1. Jika Rani menjawab benar 21 soal, salah 6 soal, dan sisanya tidak dijawab, berapakah total skor Rani?',
          langkah: [
            'Hitung banyak soal yang tidak dijawab: 30 − (21 + 6) = 30 − 27 = 3 soal.',
            'Hitung skor masing-masing: Benar = 21 × 4 = 84; Salah = 6 × (−2) = −12; Kosong = 3 × (−1) = −3.',
            'Jumlahkan seluruh skor: 84 + (−12) + (−3) = 84 − 12 − 3.',
            'Hitung berurutan: 84 − 12 = 72, lalu 72 − 3 = 69.'
          ],
          hasil: 'Total skor Rani dalam lomba sains adalah 69.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Empat Kesalahan Klasik Bilangan Negatif',
        isi: [
          'Hampir semua kekeliruan di kelas 7 berasal dari empat jebakan tanda ini.'
        ],
        poin: [
          'JANGAN mengira (−5) + (−3) = +8! Aturan "min ketemu min jadi plus" berlaku untuk PERKALIAN (−5 × −3 = +15) atau tanda yang BERDAMPINGAN langsung (5 − (−3) = 8), BUKAN penjumlahan dua bilangan negatif!',
          '−12 lebih KECIL daripada −4 (karena −12 lebih jauh di kiri garis bilangan).',
          'Selisih antara suhu 18 °C dan −5 °C adalah 18 − (−5) = 18 + 5 = 23 °C, BUKAN 18 − 5 = 13 °C.',
          'Bedakan (−2)⁴ = +16 dengan −2⁴ = −16.'
        ],
      },
    ],
    ringkasCepat: [
      'Di garis bilangan, makin ke kiri makin kecil (−10 < −2 < 0 < 3).',
      'a − (−b) = a + b dan a + (−b) = a − b; jumlah dua bilangan negatif tetap negatif.',
      'Pada perkalian/pembagian: tanda sama menghasilkan (+), tanda berbeda menghasilkan (−).',
      'Selalu gunakan kurung saat menyubstitusi bilangan negatif agar tanda minus tidak hilang.'
    ],
  },
  'mat-8b-bentuk-aljabar': {
    id: 'mat-8b-bentuk-aljabar',
    mapel: 'matematika',
    kelas: [7, 8, 9],
    judul: 'Bentuk & Operasi Aljabar (Suku Sejenis & Distributif)',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 8 },
    labRef: 'smp-aljabar',
    keywords: ['bentuk aljabar', 'variabel', 'koefisien', 'konstanta', 'suku sejenis', 'sifat distributif', 'menyederhanakan aljabar', 'perkalian aljabar'],
    visual: {
      svg: V220A.svgCompareCards('Anatomi Bentuk Aljabar:  5x² − 3x + 7', [
        { badge: 'Variabel', head: 'Huruf Pengganti (x)', line1: 'Melambangkan bilangan yang belum diketahui', line2: 'Bisa diganti angka apa saja saat evaluasi' },
        { badge: 'Koefisien', head: 'Angka di Depan Huruf', line1: 'Koefisien x² adalah 5', line2: 'Koefisien x adalah −3 (tanda ikut!)' },
        { badge: 'Konstanta', head: 'Bilangan Tetap (+7)', line1: 'Berdiri sendiri tanpa menempel variabel', line2: 'Nilainya selalu tetap = 7' },
        { badge: 'Suku Sejenis', head: 'Variabel & Pangkat Sama', line1: '4x dan −9x SEJENIS → bisa digabung (−5x)', line2: '4x dan 4x² TIDAK sejenis (pangkat beda!)' },
      ], 'Aturan emas: HANYA suku sejenis yang boleh dijumlahkan atau dikurangkan!'),
      caption: 'Membedakan variabel, koefisien (beserta tandanya!), konstanta, dan suku sejenis adalah kunci aljabar SMP.',
      alt: 'Empat kartu anatomi bentuk aljabar 5x kuadrat kurang 3x tambah 7 yang menjelaskan variabel, koefisien, konstanta, dan suku sejenis.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Aljabar Adalah Bahasa Kotak Misteri yang Ringkas',
        isi: [
          'Bayangkan kamu membeli 3 kardus pensil (jumlah isi tiap kardus belum tahu, kita sebut x) ditambah 4 pensil eceran. Secara aljabar, seluruh pensilmu cukup ditulis 3x + 4. Huruf x itulah VARIABEL.',
          'Mengapa 3x + 2y tidak boleh digabung menjadi 5xy? Sama seperti 3 apel + 2 jeruk tetap "3 apel dan 2 jeruk" (tidak berubah menjadi 5 apel-jeruk!). Penjumlahan dan pengurangan aljabar HANYA menggabungkan SUKU SEJENIS, yaitu suku yang memiliki variabel DAN pangkat yang persis sama.',
          'Untuk membuka tanda kurung pada perkalian seperti 3(2x − 5), gunakan Sifat Distributif (pelangi): angka di luar kurung WAJIB dikalikan ke SETIAP suku di dalam kurung satu per satu.'
        ],
        poin: [
          'Tanda tambah (+) atau kurang (−) di depan suatu suku adalah MILIK suku tersebut (pada 4x − 7y, koefisien y adalah −7, bukan 7!).',
          'x berarti 1x dan −x berarti −1x (angka 1 tidak perlu ditulis di depan variabel).',
          'Perkalian boleh dilakukan antar suku berbeda: 3x × 4y = 12xy, dan x × x = x².',
          'Perkalian dua kurung (a + b)(c + d) = ac + ad + bc + bd (kalikan semua pasangan!).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Sifat Distributif & Tiga Identitas Aljabar Penting',
        isi: [
          'Tiga pola perkalian khusus di bawah ini akan terus terpakai hingga kelas 9 dan SMA.'
        ],
        tabel: {
          headers: ['Pola Operasi', 'Hasil Jabaran', 'Contoh'],
          rows: [
            ['Distributif Tunggal', 'a(b + c) = ab + ac', '−2(3x − 4) = −6x + 8'],
            ['Kuadrat Jumlah', '(a + b)² = a² + 2ab + b²', '(x + 3)² = x² + 6x + 9'],
            ['Kuadrat Selisih', '(a − b)² = a² − 2ab + b²', '(x − 5)² = x² − 10x + 25'],
            ['Selisih Dua Kuadrat', '(a + b)(a − b) = a² − b²', '(x + 4)(x − 4) = x² − 16'],
          ],
        },
        poin: [
          'Saat mengurangkan bentuk aljabar dalam kurung, tanda minus di depan kurung MEMBALIK semua tanda di dalamnya: −(2x − 5) = −2x + 5!'
        ],
        rumus: [
          { label: 'Distributif Negatif', teks: '−a(b − c) = −ab + ac  (ingat: (−) × (−) = (+))' },
          { label: 'Kuadrat Suku Dua', teks: '(a ± b)² = a² ± 2ab + b²  (ada suku tengah 2ab!)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menyederhanakan Ekspresi Bertanda Kurung & Latihan Pikir',
        isi: [
          'Ketika menyederhanakan ekspresi panjang, kerjakan dalam dua tahap rapi: (1) buka semua kurung lewat sifat distributif, lalu (2) dekatkan dan gabungkan suku-suku yang sejenis.'
        ],
        poin: [
          'Latihan pikir substitusi: jika x = −2, nilai 3x² − 4x adalah 3(−2)² − 4(−2) = 3(4) + 8 = 20.',
          'Latihan pikir pengurangan kalimat: "Kurangkan 2x − 3 DARI 5x + 1" artinya (5x + 1) − (2x − 3) = 3x + 4 (perhatikan urutan kata "dari"!).'
        ],
        contohAnalog: {
          tanya: 'Sederhanakan bentuk aljabar: 4(2x − 3y) − 3(x − 5y).',
          langkah: [
            'Buka kurung pertama dengan mengalikan 4 ke setiap suku: 4 × 2x = 8x dan 4 × (−3y) = −12y → 8x − 12y.',
            'Buka kurung kedua dengan mengalikan −3 (tandanya ikut!) ke setiap suku: (−3) × x = −3x dan (−3) × (−5y) = +15y.',
            'Gabungkan hasilnya: 8x − 12y − 3x + 15y.',
            'Kelompokkan suku sejenis: (8x − 3x) + (−12y + 15y) = 5x + 3y.'
          ],
          hasil: 'Bentuk paling sederhananya adalah 5x + 3y.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Kesalahan Terbanyak di Aljabar SMP',
        isi: [
          'Hindari tiga jebakan ini agar langkah aljabarmu mulus.'
        ],
        poin: [
          '(x + 3)² BUKAN x² + 9! Kamu kehilangan suku tengah 2 × x × 3 = 6x. Hasil yang benar adalah x² + 6x + 9.',
          'Saat membuka −3(x − 5y), suku kedua menjadi +15y (karena negatif × negatif = positif), BUKAN −15y!',
          'JANGAN menggabungkan 5x + 3 menjadi 8x, atau 2x² + 3x menjadi 5x³—hanya suku berpangkat sama yang boleh dijumlahkan.'
        ],
      },
    ],
    ringkasCepat: [
      'Tanda (+ atau −) di depan suku selalu melekat pada koefisien suku tersebut.',
      'Penjumlahan dan pengurangan hanya berlaku untuk suku sejenis (variabel dan pangkat persis sama).',
      'Sifat distributif mengalikan faktor luar ke SEMUA suku dalam kurung, termasuk tanda minusnya.',
      'Ingat identitas (a + b)² = a² + 2ab + b² dan (a + b)(a − b) = a² − b².'
    ],
  },
  'mat-9a-fungsi-linear-gradien': {
    id: 'mat-9a-fungsi-linear-gradien',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'Fungsi Linear, Gradien & Persamaan Garis Lurus',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 9 },
    labRef: 'smp-koordinat',
    keywords: ['fungsi linear', 'gradien', 'kemiringan garis', 'persamaan garis lurus', 'sejajar', 'tegak lurus', 'y mx c', 'titik potong sumbu'],
    visual: {
      svg: V220A.svgCoordGrid('Membaca Gradien (m = Δy ÷ Δx) dan Titik Potong Sumbu Y (c)', 'linear', 'Garis y = mx + c naik ke kanan bila m > 0, turun ke kanan bila m < 0, dan datar bila m = 0'),
      caption: 'Gradien mengukur seberapa curam sebuah garis miring: setiap bergeser Δx ke kanan, garis naik/turun Δy.',
      alt: 'Bidang koordinat Kartesius menampilkan garis lurus dengan kenaikan vertikal delta y sama dengan 2 dan horizontal delta x sama dengan 2.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Gradien Seperti Kemiringan Tangga: Naik Dibagi Mendatar',
        isi: [
          'Bayangkan dua tanjakan jalan: tanjakan A naik 1 meter setiap 4 meter mendatar, sedangkan tanjakan B naik 3 meter setiap 4 meter mendatar. Tanjakan B jauh lebih curam! Angka yang mengukur kecuraman garis lurus dalam matematika disebut GRADIEN (m).',
          'Gradien selalu dihitung sebagai perbandingan perubahan vertikal (naik/turun, Δy) dibagi perubahan horizontal (kanan/kiri, Δx). Membaca grafik dari KIRI ke KANAN: jika garis menanjak, gradiennya POSITIF (+); jika menurun, gradiennya NEGATIF (−).',
          'Bentuk paling ramah dari persamaan garis lurus adalah y = mx + c. Dari bentuk ini kamu langsung bisa membaca dua rahasia sekaligus tanpa menghitung: m adalah gradiennya, dan (0, c) adalah titik potong garis pada sumbu tegak Y!'
        ],
        poin: [
          'Gradien melalui dua titik (x₁, y₁) dan (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).',
          'Dari bentuk implisit ax + by + c = 0, gradiennya m = −a ÷ b (pastikan a dan b di ruas yang SAMA!).',
          'Dua garis SEJAJAR (∥) memiliki gradien SAMA: m₁ = m₂.',
          'Dua garis TEGAK LURUS (⊥) hasil kali gradiennya −1: m₁ × m₂ = −1 (balik pecahan dan ubah tandanya!).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tiga Rumus Inti Gradien & Menyusun Persamaan Garis',
        isi: [
          'Pilih rumus di tabel sesuai data yang tersedia di soal (satu titik + gradien, atau dua titik).'
        ],
        tabel: {
          headers: ['Situasi Soal', 'Rumus yang Dipakai', 'Contoh'],
          rows: [
            ['Bentuk y = mx + c', 'm langsung koefisien x', 'y = −3x + 5 → m = −3, potong Y di (0, 5)'],
            ['Bentuk ax + by = c', 'm = −a ÷ b', '2x + 4y = 8 → m = −2/4 = −1/2'],
            ['Melalui 2 titik', 'm = (y₂ − y₁) ÷ (x₂ − x₁)', '(1, 2) & (4, 11) → m = (11−2)/(4−1) = 3'],
            ['Susun garis (1 titik & m)', 'y − y₁ = m(x − x₁)', 'Lewat (2, 5), m = 3 → y − 5 = 3(x − 2) → y = 3x − 1'],
          ],
        },
        poin: [
          'Mencari gradien tegak lurus sekejap: jika m₁ = 2/3, maka m₂ = −3/2 (dibalik + ganti tanda). Jika m₁ = −4, maka m₂ = +1/4.'
        ],
        rumus: [
          { label: 'Gradien & Garis', teks: 'm = (y₂ − y₁) ÷ (x₂ − x₁)   ·   y − y₁ = m(x − x₁)' },
          { label: 'Hubungan 2 Garis', teks: 'Sejajar: m₁ = m₂   ·   Tegak Lurus: m₁ × m₂ = −1' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Tarif Taksi Linear & Latihan Pikir',
        isi: [
          'Fungsi linear f(x) = mx + c memodelkan tarif taksi atau tagihan air: c adalah biaya buka pintu/abonemen awal, sedangkan m adalah tarif per kilometer atau per m³.'
        ],
        poin: [
          'Latihan pikir tegak lurus: garis g memiliki persamaan y = (1/2)x − 3 → m₁ = 1/2 → garis yang tegak lurus g bergradien m₂ = −2.',
          'Latihan pikir fungsi linear: jika f(x) = 4x − 5 dan f(a) = 19 → 4a − 5 = 19 → 4a = 24 → a = 6.'
        ],
        contohAnalog: {
          tanya: 'Tentukan persamaan garis lurus yang melalui titik (3, 4) dan sejajar dengan garis 2x − y + 7 = 0.',
          langkah: [
            'Cari gradien garis acuan 2x − y + 7 = 0: ubah ke bentuk y = 2x + 7 (atau pakai −a/b = −2/(−1) = 2), jadi m₁ = 2.',
            'Karena kedua garis SEJAJAR, gradien garis baru sama: m₂ = 2.',
            'Masukkan titik (x₁, y₁) = (3, 4) dan m = 2 ke y − y₁ = m(x − x₁): y − 4 = 2(x − 3).',
            'Jabarkan dan rapikan: y − 4 = 2x − 6 → y = 2x − 2.'
          ],
          hasil: 'Persamaan garis lurus tersebut adalah y = 2x − 2 (atau 2x − y − 2 = 0).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Terbalik Δx/Δy dan Cek Posisi a & b!',
        isi: [
          'Tiga kesalahan ini paling sering terjadi saat mencari gradien.'
        ],
        poin: [
          'Gradien adalah Δy dibagi Δx (TEGAK ÷ MENDATAR), BUKAN Δx ÷ Δy! Urutan pengurangan titiknya juga harus konsisten: (y₂ − y₁)/(x₂ − x₁).',
          'Rumus m = −a/b HANYA berlaku jika x dan y berada di RUAS YANG SAMA (ax + by = c). Jika sudah berbentuk y = ax + c, gradiennya langsung +a, bukan −a!',
          'Garis mendatar (y = 5) gradiennya 0, sedangkan garis tegak lurus vertikal (x = 5) gradiennya tak terdefinisi.'
        ],
      },
    ],
    ringkasCepat: [
      'Gradien m = Δy ÷ Δx mengukur kemiringan garis; m > 0 naik ke kanan dan m < 0 turun ke kanan.',
      'Pada y = mx + c, m adalah gradien dan (0, c) titik potong sumbu Y; pada ax + by + c = 0, m = −a/b.',
      'Dua garis sejajar memiliki m₁ = m₂; dua garis tegak lurus memenuhi m₁ × m₂ = −1.',
      'Persamaan garis melalui (x₁, y₁) bergradien m disusun dengan y − y₁ = m(x − x₁).'
    ],
  },
  'mat-9b-spldv': {
    id: 'mat-9b-spldv',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'Sistem Persamaan Linear Dua Variabel (SPLDV)',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 9 },
    labRef: 'smp-aljabar',
    keywords: ['spldv', 'sistem persamaan linear dua variabel', 'metode eliminasi', 'metode substitusi', 'metode gabungan', 'titik potong dua garis', 'harga satuan'],
    visual: {
      svg: V220A.svgFlowSteps('Strategi Metode Gabungan SPLDV (Eliminasi → Substitusi → Cek)', [
        { head: '1. Modelkan', line1: 'Misalkan x & y', line2: 'Tulis 2 persamaan', line3: 'ax + by = c' },
        { head: '2. Eliminasi', line1: 'Samakan koefisien', line2: 'Tambah / Kurang', line3: '1 huruf lenyap' },
        { head: '3. Substitusi', line1: 'Masukkan nilai x', line2: 'ke persamaan pendek', line3: 'Dapat nilai y' },
        { head: '4. Uji & Jawab', line1: 'Cek di pers. ke-2', line2: 'Hitung ekspresi', line3: 'mis. 2x + 3y' },
      ], 'Jika tanda koefisien sama → KURANGKAN (−) · Jika tanda berlawanan (+ dan −) → JUMLAHKAN (+)'),
      caption: 'Metode gabungan (eliminasi satu variabel lalu substitusi) adalah cara tercepat menyelesaikan SPLDV.',
      alt: 'Diagram 4 tahap metode gabungan SPLDV: Modelkan, Eliminasi, Substitusi, serta Uji dan Jawab.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dua Petunjuk untuk Membuka Dua Kunci Misteri (x dan y)',
        isi: [
          'Jika kamu tahu "2 buku + 1 pulpen = Rp11.000", kamu belum bisa memastikan harga satu buku karena ada banyak kemungkinan. Tetapi begitu kamu mendapat petunjuk kedua—misalnya "1 buku + 1 pulpen = Rp7.000"—selisih keduanya langsung membongkar bahwa 1 buku = Rp4.000 dan 1 pulpen = Rp3.000!',
          'Itulah hakikat SPLDV (Sistem Persamaan Linear Dua Variabel): dua persamaan linear dengan dua variabel yang saling melengkapi untuk menemukan tepat satu pasangan solusi (x, y). Secara grafik, pasangan (x, y) adalah TITIK POTONG kedua garis lurus tersebut.',
          'Ada tiga cara populer: Substitusi (mengganti satu huruf dengan ekspresi huruf lain), Eliminasi (menyamakan koefisien lalu menghapus satu huruf), dan Metode Gabungan (eliminasi dulu lalu substitusi) yang paling cepat dan minim salah hitung.'
        ],
        poin: [
          'Gunakan substitusi langsung jika salah satu persamaan sudah sederhana (misal y = 2x + 1 atau x = y − 3).',
          'Gunakan eliminasi jika kedua persamaan berbentuk ax + by = c.',
          'Aturan tanda eliminasi: tanda SAMA (+ dengan +, atau − dengan −) → KURANGKAN; tanda BEDA (+ dengan −) → TAMBAHKAN!',
          'Selalu uji pasangan (x, y) pada persamaan yang TIDAK dipakai saat substitusi untuk jaminan 100% akurat.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Pemilihan Metode Tercepat & Pola Soal Cerita SPLDV',
        isi: [
          'Kenali bentuk soal SPLDV agar kamu memilih teknik paling ringkas.'
        ],
        tabel: {
          headers: ['Bentuk Persamaan', 'Metode Terbaik', 'Langkah Kunci'],
          rows: [
            ['y = 3x − 2 dan 2x + y = 13', 'Substitusi', 'Ganti y pada pers. ke-2 dengan (3x − 2)'],
            ['3x + 2y = 16 dan 3x − y = 7', 'Eliminasi langsung', 'Koefisien x sudah sama (3) → langsung kurangkan!'],
            ['2x + 3y = 19 dan 5x − 2y = 0', 'Gabungan', 'Kali pers.1 (×2) & pers.2 (×3) agar y jadi ±6, lalu TAMBAH'],
            ['Soal tiket / parkir (roda 2 & 4)', 'Modelkan dulu', 'Pers.1: jumlah kendaraan (x + y) · Pers.2: jumlah roda (2x + 4y)'],
          ],
        },
        poin: [
          'Saat mengalikan sebuah persamaan untuk menyamakan koefisien, WAJIB mengalikan SEMUA suku termasuk angka di ruas kanan!'
        ],
        rumus: [
          { label: 'Bentuk Umum', teks: 'a₁x + b₁y = c₁   dan   a₂x + b₂y = c₂' },
          { label: 'Aturan Eliminasi', teks: 'Tanda koefisien SAMA → (−)  ·  Tanda BEDA → (+)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Parkir Kendaraan & Toko Alat Tulis + Latihan Pikir',
        isi: [
          'Soal parkir motor-mobil (menghitung total kendaraan dan total roda) dan paket belanja koperasi adalah dua bintang utama SPLDV.'
        ],
        poin: [
          'Latihan pikir cepat: jika x + y = 12 dan x − y = 4, langsung jumlahkan keduanya → 2x = 16 → x = 8 dan y = 4!',
          'Latihan pikir parkir: 25 kendaraan (motor x, mobil y) beroda 70 → x + y = 25 (×2 → 2x + 2y = 50) dan 2x + 4y = 70 → kurangkan → 2y = 20 → y = 10 mobil, x = 15 motor.'
        ],
        contohAnalog: {
          tanya: 'Di koperasi sekolah, harga 3 buku tulis dan 2 pensil adalah Rp17.000, sedangkan harga 2 buku tulis dan 4 pensil adalah Rp18.000. Berapakah harga 1 buku tulis dan 1 pensil?',
          langkah: [
            'Misalkan harga 1 buku tulis = b dan 1 pensil = p. Persamaan (1): 3b + 2p = 17.000; Persamaan (2): 2b + 4p = 18.000.',
            'Eliminasi p: kalikan Persamaan (1) dengan 2 agar koefisien p sama-sama 4 → 6b + 4p = 34.000.',
            'Kurangkan dengan Persamaan (2): (6b + 4p) − (2b + 4p) = 34.000 − 18.000 → 4b = 16.000 → b = Rp4.000.',
            'Substitusi b = 4.000 ke Persamaan (1): 3(4.000) + 2p = 17.000 → 12.000 + 2p = 17.000 → 2p = 5.000 → p = Rp2.500.',
            'Cek ke Persamaan (2): 2(4.000) + 4(2.500) = 8.000 + 10.000 = 18.000 (cocok!). Harga 1 buku + 1 pensil = Rp4.000 + Rp2.500 = Rp6.500.'
          ],
          hasil: 'Harga 1 buku tulis Rp4.000 dan 1 pensil Rp2.500 (jumlah keduanya Rp6.500).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Mengalikan Ruas Kanan & Cek Pertanyaan Akhir!',
        isi: [
          'Tiga kelalaian berikut paling sering membatalkan jawaban SPLDV yang hampir benar.'
        ],
        poin: [
          'Saat mengalikan 3b + 2p = 17.000 dengan 2, ruas kanan juga WAJIB dikali 2 menjadi 34.000 (jangan tertinggal tetap 17.000!).',
          'Hati-hati mengurangkan suku bertanda minus saat eliminasi: 2y − (−3y) = 5y, BUKAN −y.',
          'Setelah ketemu x dan y, baca lagi akhir pertanyaan! Sering kali yang ditanya adalah nilai 2x + 3y atau selisih x − y, bukan hanya nilai x.'
        ],
      },
    ],
    ringkasCepat: [
      'SPLDV menyelesaikan 2 variabel sekaligus menggunakan 2 persamaan linear yang saling berkaitan.',
      'Metode gabungan (eliminasi satu variabel lalu substitusi) paling cepat dan rapi untuk bentuk baku.',
      'Aturan eliminasi: koefisien bertanda sama dikurangkan (−), bertanda berbeda ditambahkan (+).',
      'Selalu uji pasangan (x, y) ke persamaan satunya dan periksa ekspresi akhir yang ditanyakan soal.'
    ],
  },
  'mat-9c-pythagoras-jarak': {
    id: 'mat-9c-pythagoras-jarak',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'Aplikasi Pythagoras: Jarak Dua Titik, Diagonal & Arah Mata Angin',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 9 },
    labRef: 'smp-koordinat',
    keywords: ['jarak dua titik', 'diagonal persegi panjang', 'diagonal ruang balok', 'arah mata angin', 'aplikasi pythagoras', 'segitiga istimewa', 'koordinat jarak'],
    visual: {
      svg: V220A.svgCompareCards('Empat Penerapan Nyata Teorema Pythagoras di Soal SMP', [
        { badge: 'Koordinat', head: 'Jarak Dua Titik A & B', line1: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', line2: 'Contoh: (1,2) ke (7,10) → √(6² + 8²) = 10' },
        { badge: 'Mata Angin', head: 'Kapal / Pesawat Berbelok', line1: 'Utara–Selatan ⊥ Timur–Barat (90°)', line2: 'Cari selisih U–S dan T–B lalu Pythagoras' },
        { badge: 'Diagonal 2D', head: 'Persegi & Persegi Panjang', line1: 'Persegi sisi s → diagonal = s√2', line2: 'Persegi panjang → d = √(p² + l²)' },
        { badge: 'Diagonal 3D', head: 'Diagonal Ruang Balok/Kubus', line1: 'Kubus rusuk s → diag. ruang = s√3', line2: 'Balok → d_ruang = √(p² + l² + t²)' },
      ], 'Setiap lintasan tegak lurus (kanan–atas, timur–utara, p–l–t) dapat dihitung jarak terpendeknya dengan Pythagoras'),
      caption: 'Rumus jarak koordinat, mata angin, dan diagonal ruang balok semuanya turunan langsung dari Pythagoras.',
      alt: 'Empat kartu aplikasi Pythagoras untuk jarak dua titik koordinat, arah mata angin, diagonal bidang, dan diagonal ruang.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menghubungkan Peta Koordinat, Arah Kompas, dan Ruang 3D',
        isi: [
          'Pythagoras tidak hanya hidup di atas segitiga kertas—setiap kali dua arah bergerak saling tegak lurus 90°, terbentuk segitiga siku-siku tersembunyi! Contohnya, di bidang koordinat Kartesius, perpindahan mendatar (Δx) dan tegak (Δy) selalu membentuk sudut siku-siku, sehingga jarak lurus terpendek antara dua titik langsung memakai √(Δx² + Δy²).',
          'Hal sama berlaku pada navigasi kapal atau perjalanan darat: arah Utara–Selatan selalu tegak lurus terhadap Timur–Barat. Jika sebuah kapal berlayar ke Timur 12 km lalu berbelok ke Utara 16 km, jarak langsungnya ke pelabuhan asal adalah √(12² + 16²) = 20 km!',
          'Di dalam bangun ruang balok (p × l × t), memakai Pythagoras dua kali menghasilkan rumus diagonal ruang yang sangat indah: d_ruang = √(p² + l² + t²).'
        ],
        poin: [
          'Jarak dua titik A(x₁, y₁) dan B(x₂, y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²).',
          'Untuk kapal yang berbelok beberapa kali, gabungkan dulu arah berlawanan (Timur dikurangi Barat; Utara dikurangi Selatan) sebelum memakai Pythagoras.',
          'Diagonal bidang kubus = s√2; diagonal ruang kubus = s√3.',
          'Pada belah ketupat dengan diagonal d₁ dan d₂, panjang sisi miring luarnya = √((½d₁)² + (½d₂)²).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Cepat Aplikasi Pythagoras & Sudut Istimewa 30°–45°–60°',
        isi: [
          'Perbandingan sisi segitiga istimewa memungkinkan kita mencari panjang sisi hanya dari 1 sisi + 1 sudut.'
        ],
        tabel: {
          headers: ['Penerapan', 'Rumus Langsung', 'Contoh Singkat'],
          rows: [
            ['Jarak 2 titik', 'd = √(Δx² + Δy²)', '(-2, 1) ke (2, 4) → Δx=4, Δy=3 → d = 5'],
            ['Diagonal ruang balok', 'd = √(p² + l² + t²)', 'Balok 12×4×3 → √(144+16+9) = √169 = 13'],
            ['Segitiga 45°–45°–90°', 'sisi : sisi : miring = 1 : 1 : √2', 'Sisi 8 cm → miring = 8√2 cm'],
            ['Segitiga 30°–60°–90°', 'depan 30° : depan 60° : miring = 1 : √3 : 2', 'Miring 14 cm → depan 30° = 7, depan 60° = 7√3'],
          ],
        },
        poin: [
          'Pada segitiga 30°–60°–90°, sisi terpendek selalu di depan sudut terkecil (30°), dan sisi miring selalu tepat 2× sisi terpendek.'
        ],
        rumus: [
          { label: 'Jarak Koordinat', teks: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)' },
          { label: 'Diagonal Ruang Balok', teks: 'd_ruang = √(p² + l² + t²)   ·   Kubus = s√3' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Navigasi Kapal & Latihan Pikir',
        isi: [
          'Menggambar sketsa panah mata angin (U atas, S bawah, T kanan, B kiri) selama 5 detik akan menyelamatkanmu dari salah tanda.'
        ],
        poin: [
          'Latihan pikir belah ketupat: diagonal 16 cm dan 12 cm → setengah diagonalnya 8 cm dan 6 cm → sisi luar = √(8² + 6²) = 10 cm → keliling = 4 × 10 = 40 cm.',
          'Latihan pikir koordinat: jarak P(−3, 2) ke Q(5, 17) → Δx = 5 − (−3) = 8, Δy = 17 − 2 = 15 → d = √(8² + 15²) = 17 satuan.'
        ],
        contohAnalog: {
          tanya: 'Sebuah perahu nelayan berlayar dari dermaga ke arah Utara sejauh 18 km, lalu berbelok ke Timur sejauh 15 km, kemudian berbelok ke Selatan sejauh 10 km. Berapa km jarak terpendek perahu tersebut dari dermaga?',
          langkah: [
            'Gabungkan perjalanan arah vertikal (Utara dan Selatan berlawanan): 18 km Utara − 10 km Selatan = 8 km ke Utara.',
            'Catat perjalanan arah mendatar: 15 km ke Timur.',
            'Karena Utara dan Timur tegak lurus 90°, jarak terpendek adalah sisi miring: d = √(8² + 15²).',
            'Hitung: √(64 + 225) = √289 = 17 km (sesuai tripel 8–15–17!).'
          ],
          hasil: 'Jarak terpendek perahu dari dermaga adalah 17 km.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Waspadai Diagonal Penuh Belah Ketupat & Pengurangan Koordinat Negatif',
        isi: [
          'Dua kesalahan ini paling sering muncul di soal terapan Pythagoras kelas 8–9.'
        ],
        poin: [
          'Pada belah ketupat, kedua diagonal berpotongan di TENGAH-TENGAH—jadi WAJIB dibagi 2 dulu (½d₁ dan ½d₂) sebelum dimasukkan ke Pythagoras!',
          'Pada jarak dua titik dengan koordinat negatif, perhatikan pengurangannya: dari x = −3 ke x = 5 jaraknya 5 − (−3) = 8 satuan, BUKAN 5 − 3 = 2.',
          'Jika kapal bergerak ke Utara lalu Selatan, keduanya saling MENGURANGI—jangan langsung menjumlahkan 18 + 10!'
        ],
      },
    ],
    ringkasCepat: [
      'Jarak dua titik koordinat memakai Pythagoras: d = √((x₂ − x₁)² + (y₂ − y₁)²).',
      'Pada soal mata angin, kurangkan dulu arah yang berlawanan (U–S dan T–B) lalu cari sisi miringnya.',
      'Diagonal ruang balok = √(p² + l² + t²); kubus berdiagonal bidang s√2 dan diagonal ruang s√3.',
      'Ingat rasio sudut istimewa: 45°–45°–90° (1 : 1 : √2) dan 30°–60°–90° (1 : √3 : 2).'
    ],
  },
  'mat-10a-persamaan-kuadrat-diskriminan': {
    id: 'mat-10a-persamaan-kuadrat-diskriminan',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Fungsi Kuadrat, Diskriminan & Grafik Parabola',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 10 },
    labRef: 'smp-aljabar',
    keywords: ['diskriminan', 'fungsi kuadrat', 'grafik parabola', 'sumbu simetri', 'titik puncak', 'nilai optimum', 'jenis akar kuadrat', 'parabola terbuka'],
    visual: {
      svg: V220A.svgCoordGrid('Grafik Parabola Fungsi Kuadrat & Arti Diskriminan (D = b² − 4ac)', 'parabola', 'a > 0 parabola terbuka ke ATAS (punya nilai minimum) · a < 0 terbuka ke BAWAH (punya nilai maksimum)'),
      caption: 'Nilai diskriminan D langsung memberi tahu berapa banyak titik potong parabola terhadap sumbu X.',
      alt: 'Grafik parabola di bidang koordinat menunjukkan dua titik potong sumbu X, titik puncak, dan tiga kriteria diskriminan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Bentuk Lintasan Bola (Parabola) dari Koefisien a, b, c',
        isi: [
          'Ketika kamu melempar bola basket ke ring atau air mancur menyemprot ke udara, lintasannya melengkung simetris membentuk PARABOLA—itulah grafik fungsi kuadrat f(x) = ax² + bx + c!',
          'Setiap koefisien memberi petunjuk visual langsung: tanda a menentukan arah bukaan (a > 0 tersenyum terbuka ke atas; a < 0 cemberut terbuka ke bawah). Nilai c langsung menunjukkan titik potong parabola pada sumbu tegak Y di (0, c).',
          'Sementara DISKRIMINAN D = b² − 4ac bertindak seperti "alat deteksi akar": tanpa harus mencari akarnya, kita langsung tahu apakah parabola memotong sumbu X di 2 titik (D > 0), menyinggung di 1 titik (D = 0), atau melayang tidak menyentuh sumbu X sama sekali (D < 0).'
        ],
        poin: [
          'D > 0 → dua akar real berbeda (parabola memotong sumbu X di 2 titik).',
          'D = 0 → satu akar real kembar (parabola menyinggung sumbu X tepat di titik puncaknya).',
          'D < 0 → tidak punya akar real (parabola tidak memotong sumbu X).',
          'Sumbu simetri x_p = −b / (2a) membelah parabola menjadi dua belahan cermin yang persis sama.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Diskriminan, Sumbu Simetri & Titik Puncak (Optimum)',
        isi: [
          'Untuk mencari nilai maksimum/minimum (y_p), cara termudah adalah menghitung x_p = −b/(2a) dulu lalu memasukkan x_p ke rumus f(x)!'
        ],
        tabel: {
          headers: ['Unsur Parabola', 'Rumus', 'Makna'],
          rows: [
            ['Diskriminan (D)', 'D = b² − 4ac', 'Menentukan banyak akar / titik potong sumbu X'],
            ['Sumbu Simetri (x_p)', 'x_p = −b ÷ (2a)', 'Garis cermin vertikal & absis titik puncak'],
            ['Nilai Optimum (y_p)', 'y_p = f(x_p) = −D ÷ (4a)', 'Tinggi maksimum (a < 0) atau minimum (a > 0)'],
            ['Titik Potong Sumbu Y', '(0, c)', 'Nilai fungsi saat x = 0'],
          ],
        },
        poin: [
          'Jika a > 0 maka y_p adalah nilai MINIMUM; jika a < 0 maka y_p adalah nilai MAKSIMUM (seperti tinggi puncak roket/bola).'
        ],
        rumus: [
          { label: 'Diskriminan', teks: 'D = b² − 4ac   (D > 0: 2 akar · D = 0: kembar · D < 0: 0 akar real)' },
          { label: 'Titik Puncak', teks: 'P(x_p, y_p) dengan x_p = −b ÷ (2a) dan y_p = f(x_p)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Tinggi Maksimum Lemparan Bola & Latihan Pikir',
        isi: [
          'Fisika gerak peluru menggunakan fungsi kuadrat h(t) = −5t² + v₀t untuk menentukan kapan bola mencapai puncak tertinggi dan berapa tingginya.'
        ],
        poin: [
          'Latihan pikir diskriminan: cek jenis akar x² − 6x + 9 = 0 → D = (−6)² − 4(1)(9) = 36 − 36 = 0 → punya 1 akar kembar (x = 3).',
          'Latihan pikir mencari k agar akar kembar: x² + 8x + k = 0 → D = 0 → 64 − 4(1)(k) = 0 → k = 16.'
        ],
        contohAnalog: {
          tanya: 'Tinggi sebuah bola mainan (dalam meter) setelah t detik dilempar ke atas memenuhi fungsi h(t) = −5t² + 20t + 2. Pada detik ke berapa bola mencapai tinggi maksimum dan berapa meter tinggi maksimumnya?',
          langkah: [
            'Identifikasi koefisien: a = −5 (negatif → parabola terbuka ke bawah, punya nilai MAKSIMUM), b = 20, c = 2.',
            'Hitung waktu mencapai puncak (sumbu simetri): t_p = −b ÷ (2a) = −20 ÷ (2 × (−5)) = −20 ÷ (−10) = 2 detik.',
            'Substitusikan t = 2 ke fungsi h(t): h(2) = −5(2²) + 20(2) + 2 = −5(4) + 40 + 2 = −20 + 42 = 22 meter.',
            'Cek dengan rumus −D/(4a): D = 20² − 4(−5)(2) = 440 → y_p = −440 / (−20) = 22 meter (identik!).'
          ],
          hasil: 'Bola mencapai tinggi maksimum 22 meter pada detik ke-2.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Tanda Negatif pada 4ac dan Kuadrat (−b)²!',
        isi: [
          'Dua kesalahan tanda ini paling sering mengacaukan nilai diskriminan dan titik puncak.'
        ],
        poin: [
          'b² SELALU positif/nol! Jika b = −6, maka b² = (−6)² = +36, BUKAN −36.',
          'Jika a atau c bernilai negatif, −4ac berubah menjadi POSITIF (+): contoh a = 1, c = −5 → −4(1)(−5) = +20.',
          'Ingat rumus sumbu simetri memakai −b/(2a) (ada angka 2 di penyebut), jangan tertukar dengan jumlah akar −b/a!'
        ],
      },
    ],
    ringkasCepat: [
      'Diskriminan D = b² − 4ac membedakan 2 akar real (D > 0), 1 akar kembar (D = 0), atau tanpa akar real (D < 0).',
      'Tanda a menentukan bukaan parabola: a > 0 terbuka ke atas (minimum), a < 0 terbuka ke bawah (maksimum).',
      'Sumbu simetri berada di x_p = −b/(2a) dan nilai optimumnya y_p = f(x_p) = −D/(4a).',
      'Substitusi x_p langsung ke f(x) adalah cara teraman dan paling minim salah tanda untuk mencari y_p.'
    ],
  },
  'mat-10b-kesebangunan-kongruen': {
    id: 'mat-10b-kesebangunan-kongruen',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Kesebangunan & Kekongruenan Bangun Datar',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 10 },
    labRef: 'sd-datar',
    keywords: ['kesebangunan', 'sebangun', 'kekongruenan', 'kongruen', 'sisi bersesuaian', 'sudut bersesuaian', 'bayangan pohon', 'foto dan bingkai'],
    visual: {
      svg: V220A.svgCompareCards('Perbedaan Tegas Kongruen (≅) vs Sebangun (~)', [
        { badge: 'KONGRUEN (≅)', head: 'Sama Bentuk & Sama Ukuran', line1: '• Sudut bersesuaian SAMA besar', line2: '• Sisi bersesuaian SAMA panjang (rasio 1 : 1)' },
        { badge: 'SEBANGUN (~)', head: 'Sama Bentuk, Ukuran Proporsional', line1: '• Sudut bersesuaian SAMA besar', line2: '• Rasio sisi bersesuaian SENILAI (a₁/a₂ = b₁/b₂)' },
      ], 'Analogi: Dua uang koin Rp1.000 adalah KONGRUEN · Foto asli & hasil zoom-in tanpa gepeng adalah SEBANGUN'),
      caption: 'Semua bangun yang kongruen pasti sebangun, tetapi bangun yang sebangun belum tentu kongruen.',
      alt: 'Dua kartu membandingkan syarat kekongruenan (sama bentuk dan ukuran) versus kesebangunan (sama bentuk dan sisi proporsional).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Analogi Foto Zoom-In (Sebangun) vs Kembar Identik (Kongruen)',
        isi: [
          'Jika kamu mencetak dua pasfoto ukuran 3 × 4 cm dari file yang sama, keduanya memiliki bentuk DAN ukuran persis identik—bisa ditumpuk tanpa ada bagian tersisa. Itulah KEKONGRUENAN (lambang ≅).',
          'Sekarang bayangkan foto 3 × 4 cm tadi diperbesar 2× menjadi 6 × 8 cm. Bentuk wajahnya tetap proporsional (tidak gepeng!) karena panjang dan lebarnya dikalikan faktor yang sama (2×), dan sudut-sudut pojoknya tetap 90°. Itulah KESEBANGUNAN (lambang ~).',
          'Kesebangunan sangat bermanfaat di dunia nyata: kita bisa mengukur tinggi menara atau pohon raksasa tanpa memanjatnya, cukup dengan membandingkan panjang bayangan pohon dan panjang bayangan tongkat yang berdiri di saat matahari yang sama!'
        ],
        poin: [
          'Syarat 2 bangun KONGRUEN: sudut bersesuaian sama besar DAN sisi bersesuaian sama panjang.',
          'Syarat 2 bangun SEBANGUN: sudut bersesuaian sama besar DAN perbandingan sisi bersesuaian senilai.',
          'Khusus SEGITIGA, cukup terpenuhi salah satu syarat (3 pasang sudut sama besar S–S–S, atau 3 pasang sisi sebanding) maka keduanya PASTI sebangun!',
          'Pada segitiga bertingkat sejajar (segitiga kecil di dalam segitiga besar): bandingkan sisi segitiga KECIL dengan sisi TOTAL segitiga BESAR.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Empat Pola Soal Kesebangunan Wajib Kuasai di Kelas 9',
        isi: [
          'Empat pola perbandingan di bawah ini mencakup hampir seluruh soal kesebangunan ujian kelas 9 dan TKA.'
        ],
        tabel: {
          headers: ['Pola Soal', 'Proporsi Sisi Bersesuaian', 'Catatan Penting'],
          rows: [
            ['Bayangan Pohon & Tongkat', 'T_pohon / T_tongkat = B_pohon / B_tongkat', 'Satuan tinggi & bayangan harus konsisten'],
            ['Segitiga Sejajar Bertumpuk', 'atas / (atas + bawah) = alas_kecil / alas_besar', 'Penyebut adalah sisi PENUH, bukan bagian bawah saja!'],
            ['Foto & Karton Bingkai', 'L_foto / L_karton = T_foto / T_karton', 'Hitung sisa karton di bawah: T_karton − T_foto − sisa_atas'],
            ['Segitiga Siku-Siku Bergaris Tinggi', 'AD² = BD × DC · AB² = BD × BC', 'Segitiga besar & dua sub-segitiganya saling sebangun'],
          ],
        },
        poin: [
          'Syarat kekongruenan segitiga: SSS (sisi-sisi-sisi), SAS (sisi-sudut apit-sisi), ASA (sudut-sisi-sudut), atau AAS.'
        ],
        rumus: [
          { label: 'Proporsi Sebangun', teks: 'a₁ / a₂ = b₁ / b₂ = c₁ / c₂  (sisi bersesuaian sebanding)' },
          { label: 'Bayangan Matahari', teks: 'Tinggi Objek / Bayangan Objek = Tinggi Patokan / Bayangan Patokan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Mengukur Tinggi Tiang Bendera & Bingkai Foto + Latihan Pikir',
        isi: [
          'Kunci menyelesaikan semua soal kesebangunan adalah memasangkan sisi-sisi yang SAMA POSISI-nya (alas dengan alas, tinggi dengan tinggi, sisi di depan sudut bertanda sama).'
        ],
        poin: [
          'Latihan pikir bingkai: foto 20 × 30 cm ditempel pada karton sebangun berlebar 24 cm (sisa kiri-kanan 2 cm) → 20/24 = 30/T_karton → T_karton = 36 cm (sisa atas+bawah = 6 cm).',
          'Latihan pikir skala luas sebangun: jika perbandingan sisi dua segitiga sebangun 2 : 3, maka perbandingan luasnya adalah 2² : 3² = 4 : 9.'
        ],
        contohAnalog: {
          tanya: 'Pada pagi hari yang cerah, sebuah tongkat setinggi 1,5 m yang berdiri tegak menghasilkan bayangan sepanjang 2 m. Pada saat bersamaan, sebuah tiang lampu memiliki bayangan sepanjang 10 m. Berapa meter tinggi tiang lampu tersebut?',
          langkah: [
            'Karena sudut sinar matahari sama, segitiga (tiang–bayangan) sebangun dengan segitiga (tongkat–bayangan).',
            'Susun perbandingan sisi bersesuaian (tinggi/tinggi = bayangan/bayangan): T_tiang / 1,5 = 10 / 2.',
            'Sederhanakan ruas kanan: 10 ÷ 2 = 5 (bayangan tiang 5 kali lipat bayangan tongkat).',
            'Kalikan silang: T_tiang = 5 × 1,5 = 7,5 meter.'
          ],
          hasil: 'Tinggi tiang lampu tersebut adalah 7,5 meter.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Sisi Tidak Bersesuaian & Segitiga Bertumpuk!',
        isi: [
          'Dua kesalahan berikut adalah penyebab utama keliru pada bab kesebangunan.'
        ],
        poin: [
          'Pada segitiga sejajar bertumpuk (puncak A, garis sejajar DE di tengah, alas BC), perbandingan alas DE/BC = AD/AB (AD dibanding sisi PENUH AD + DB), BUKAN AD/DB!',
          'Jika dua segitiga diputar/dicerminkan, JANGAN langsung membandingkan kiri dengan kiri—cocokkan dulu sudut-sudut yang bertanda sama, lalu pasangkan sisi di DEPAN sudut yang sama.',
          'Semua persegi pasti saling sebangun dan semua segitiga sama sisi pasti saling sebangun, tetapi dua persegi panjang sembarang BELUM TENTU sebangun!'
        ],
      },
    ],
    ringkasCepat: [
      'Kongruen (≅): bentuk dan ukuran persis sama; Sebangun (~): bentuk sama, sudut sama, dan rasio sisi bersesuaian senilai.',
      'Pasangkan sisi bersesuaian berdasarkan sudut yang sama besar, bukan sekadar posisi gambar kiri/kanan.',
      'Pada segitiga sejajar bertumpuk, selalu bandingkan sisi segitiga kecil terhadap sisi PENUH segitiga besar.',
      'Kesebangunan memudahkan pengukuran tinggi pohon/menara menggunakan rasio panjang bayangan.'
    ],
  },
  'mat-10c-statistika-lanjutan': {
    id: 'mat-10c-statistika-lanjutan',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Statistika Lanjutan: Kuartil, Jangkauan & Analisis Data TKA',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 10 },
    labRef: 'smp-statistik',
    keywords: ['kuartil', 'jangkauan', 'jangkauan interkuartil', 'simpangan kuartil', 'statistika lanjutan', 'analisis data tka', 'diagram garis tren', 'penyebaran data'],
    visual: {
      svg: V220A.svgLineChart('Tren Suhu Rata-Rata Harian (Analisis Data & Jangkauan)', ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], [26, 28, 27, 30, 32, 31, 29], '°', 'Urut: 26, [27], 28, [29], 30, [31], 32 → Q₁ = 27 · Q₂ = 29 · Q₃ = 31 · Jangkauan = 32 − 26 = 6°'),
      caption: 'Kuartil membagi data terurut menjadi 4 bagian sama banyak sehingga pola sebaran data terbaca utuh.',
      alt: 'Diagram garis suhu harian Senin sampai Minggu dari 26 hingga 32 derajat beserta nilai kuartil Q1, Q2, Q3, dan jangkauan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Ukuran Pemusatan Saja Belum Cukup? Kenali Ukuran Penyebaran!',
        isi: [
          'Bayangkan dua pelari memiliki rata-rata waktu lari 100 m yang sama persis, yaitu 14 detik. Pelari A waktunya konsisten (13,8; 14,0; 14,2), sedangkan pelari B naik-turun tajam (11,5; 14,0; 16,5). Untuk melihat seberapa merata atau menyebarnya data, statistika kelas 9 menambahkan UKURAN PENYEBARAN: Jangkauan dan Kuartil!',
          'JANGKAUAN (Range) adalah selisih data terbesar dan data terkecil (x_maks − x_min). Makin kecil jangkauan, makin seragam datanya.',
          'KUARTIL membagi deretan data yang SUDAH DIURUTKAN menjadi 4 potongan sama banyak dengan 3 sekat: Q₂ adalah Median (tengah seluruh data), Q₁ adalah Kuartil Bawah (median separuh data kiri), dan Q₃ adalah Kuartil Atas (median separuh data kanan).'
        ],
        poin: [
          'Jangkauan (R) = Nilai Maksimum − Nilai Minimum.',
          'Kuartil Tengah (Q₂) = Median seluruh data terurut.',
          'Jangkauan Interkuartil (IQR / H) = Q₃ − Q₁ (mengukur sebaran 50% data bagian tengah, tahan terhadap nilai pencilan!).',
          'Simpangan Kuartil (Qd) = ½ × (Q₃ − Q₁).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Langkah Cepat Menentukan Q₁, Q₂, Q₃, Jangkauan & Membaca Data TKA',
        isi: [
          'Setelah data diurutkan dari terkecil ke terbesar, belah dua tepat di Q₂ untuk menemukan Q₁ (tengah belahan kiri) dan Q₃ (tengah belahan kanan).'
        ],
        tabel: {
          headers: ['Ukuran Penyebaran', 'Rumus', 'Makna'],
          rows: [
            ['Jangkauan (Range)', 'R = x_maks − x_min', 'Lebar sebaran seluruh data'],
            ['Kuartil Q₁, Q₂, Q₃', 'Q₂ = median total · Q₁ = median kiri · Q₃ = median kanan', 'Membagi data menjadi 4 kelompok 25%'],
            ['Jangkauan Interkuartil (H)', 'H = Q₃ − Q₁', 'Lebar sebaran 50% data tengah'],
            ['Simpangan Kuartil (Qd)', 'Qd = ½ × (Q₃ − Q₁)', 'Setengah dari jangkauan interkuartil'],
          ],
        },
        poin: [
          'Pada soal TKA berbasis grafik/tabel, selalu cek dulu: (1) satuan sumbu, (2) apakah data berubah bentuk (persen vs jumlah orang), dan (3) bandingkan perubahan relatif terhadap nilai awal.'
        ],
        rumus: [
          { label: 'Jangkauan & IQR', teks: 'R = x_maks − x_min   ·   IQR (H) = Q₃ − Q₁' },
          { label: 'Simpangan Kuartil', teks: 'Qd = ½ × (Q₃ − Q₁)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Q₁, Q₂, Q₃ & Simpangan Kuartil + Latihan Pikir',
        isi: [
          'Latih ketelitian pembagian dua belahan data pada jumlah data ganjil dan genap.'
        ],
        poin: [
          'Latihan pikir persentase kenaikan TKA: penjualan naik dari 40 unit menjadi 50 unit → persentase kenaikan = [(50 − 40) ÷ 40] × 100% = 25% (pembaginya nilai AWAL 40, bukan 50!).',
          'Latihan pikir kuartil genap (n = 8): 4, 6, 7, 8 | 10, 12, 13, 15 → Q₂ = (8+10)/2 = 9; Q₁ = (6+7)/2 = 6,5; Q₃ = (12+13)/2 = 12,5.'
        ],
        contohAnalog: {
          tanya: 'Diketahui data skor 9 peserta panahan yang sudah terurut: 62, 65, 68, 72, 75, 78, 82, 86, 90. Tentukan jangkauan, kuartil bawah (Q₁), kuartil atas (Q₃), dan simpangan kuartilnya.',
          langkah: [
            'Hitung Jangkauan: R = 90 − 62 = 28.',
            'Temukan Median (Q₂) dari 9 data (data ke-5): Q₂ = 75.',
            'Pisahkan 4 data di kiri Q₂: {62, 65, 68, 72} → mediannya Q₁ = (65 + 68) ÷ 2 = 66,5.',
            'Pisahkan 4 data di kanan Q₂: {78, 82, 86, 90} → mediannya Q₃ = (82 + 86) ÷ 2 = 84.',
            'Hitung Simpangan Kuartil: Qd = ½ × (Q₃ − Q₁) = ½ × (84 − 66,5) = ½ × 17,5 = 8,75.'
          ],
          hasil: 'Jangkauan = 28, Q₁ = 66,5, Q₃ = 84, dan Simpangan Kuartil Qd = 8,75.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Jangkauan Interkuartil dengan Simpangan Kuartil!',
        isi: [
          'Tiga detail ini sering membuat siswa kehilangan poin di soal statistika kelas 9.'
        ],
        poin: [
          'Jangkauan Interkuartil (H = Q₃ − Q₁) TIDAK dibagi 2, sedangkan SIMPANGAN Kuartil (Qd = ½(Q₃ − Q₁)) WAJIB dibagi 2!',
          'Sama seperti median, kuartil WAJIB dihitung setelah data diurutkan lengkap termasuk angka kembar.',
          'Saat menghitung persentase kenaikan atau penurunan data grafik, penyebutnya selalu NILAI AWAL, bukan nilai akhir.'
        ],
      },
    ],
    ringkasCepat: [
      'Jangkauan (x_maks − x_min) mengukur lebar sebaran seluruh data; makin kecil makin seragam.',
      'Kuartil membagi data terurut jadi 4 bagian sama banyak: Q₂ (median), Q₁ (median kiri), dan Q₃ (median kanan).',
      'Jangkauan interkuartil H = Q₃ − Q₁, sedangkan simpangan kuartil Qd = ½ × (Q₃ − Q₁).',
      'Pada analisis grafik TKA, selalu cek satuan sumbu dan gunakan nilai awal saat menghitung persentase perubahan.'
    ],
  },
  'mat-22-transformasi-koordinat': {
    id: 'mat-22-transformasi-koordinat',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'Koordinat Kartesius & Transformasi Geometri',
    durasiMenit: 8,
    labRef: 'smp-koordinat',
    keywords: ['koordinat kartesius', 'kuadran', 'transformasi geometri', 'refleksi pencerminan', 'translasi pergeseran', 'rotasi perputaran', 'dilatasi perbesaran'],
    visual: {
      svg: V220A.svgCoordGrid('Pencerminan (Refleksi) & Empat Jenis Transformasi pada Bidang Kartesius', 'transform', 'Refleksi, Translasi, dan Rotasi menjaga ukuran tetap KONGRUEN; Dilatasi mengubah ukuran menjadi SEBANGUN'),
      caption: 'Refleksi terhadap sumbu Y membalik tanda x menjadi −x sambil mempertahankan nilai y tetap sama.',
      alt: 'Bidang koordinat Kartesius menampilkan segitiga asli di kuadran I dan bayangan refleksinya terhadap sumbu Y di kuadran II beserta tabel aturan transformasi.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Gerakan Geometri di Peta Koordinat (x, y)',
        isi: [
          'Bidang Kartesius bekerja seperti peta alamat kota dengan dua jalan utama yang saling tegak lurus: sumbu mendatar X (absis) dan sumbu tegak Y (ordinat), yang membagi bidang menjadi 4 wilayah bernama Kuadran I (+,+), II (−,+), III (−,−), dan IV (+,−).',
          'Transformasi geometri memindahkan atau mengubah bangun pada bidang Kartesius dengan 4 cara teratur: (1) Translasi (digeser lurus tanpa berputar), (2) Refleksi (dicerminkan seperti bercermin di kaca), (3) Rotasi (diputar mengelilingi titik pusat), dan (4) Dilatasi (diperbesar/diperkecil dengan faktor skala k).',
          'Saat membaca atau menggambar titik (x, y), selalu berjalan MENDATAR dulu sepanjang sumbu X (kanan +, kiri −), baru naik/turun sepanjang sumbu Y (atas +, bawah −).'
        ],
        poin: [
          'Translasi (a, b): geser x sejauh a dan y sejauh b → (x + a, y + b).',
          'Refleksi sumbu X: y berbalik tanda → (x, −y); Refleksi sumbu Y: x berbalik tanda → (−x, y).',
          'Rotasi 180° pusat O(0, 0): kedua koordinat berbalik tanda → (−x, −y).',
          'Dilatasi pusat O(0, 0) faktor skala k: kalikan keduanya dengan k → (k·x, k·y).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Rumus Bayangan Titik A(x, y)',
        isi: [
          'Simpan peta rumus transformasi ini untuk menghitung koordinat bayangan A\' dengan akurat.'
        ],
        tabel: {
          headers: ['Jenis Transformasi', 'Bayangan A\'(x\', y\')', 'Contoh untuk A(3, −2)'],
          rows: [
            ['Translasi T(a, b)', '(x + a, y + b)', 'T(4, 5) → (7, 3)'],
            ['Refleksi sumbu X', '(x, −y)', '(3, 2)'],
            ['Refleksi sumbu Y', '(−x, y)', '(−3, −2)'],
            ['Refleksi garis y = x', '(y, x) (tukar posisi)', '(−2, 3)'],
            ['Rotasi 90° berlawanan jam (O)', '(−y, x)', '(2, 3)'],
            ['Rotasi 180° (O)', '(−x, −y)', '(−3, 2)'],
            ['Dilatasi pusat O, skala k', '(kx, ky)', 'k = 3 → (9, −6)'],
          ],
        },
        poin: [
          'Refleksi garis vertikal x = h: bayangannya (2h − x, y); garis horizontal y = k: bayangannya (x, 2k − y).'
        ],
        rumus: [
          { label: 'Refleksi Sumbu', teks: 'Sumbu X: (x, −y)  ·  Sumbu Y: (−x, y)  ·  Garis x = h: (2h − x, y)' },
          { label: 'Translasi & Dilatasi', teks: 'T(a, b): (x + a, y + b)  ·  D[O, k]: (kx, ky)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Animasi Game 2D & Transformasi Beruntun + Latihan Pikir',
        isi: [
          'Setiap kali karakter dalam gim video bergerak ke kanan (translasi), berbalik arah (refleksi), berputar (rotasi), atau membesar saat mengambil bintang (dilatasi), komputer persis menghitung rumus koordinat ini!'
        ],
        poin: [
          'Latihan pikir kuadran: titik (−4, −7) memiliki x negatif dan y negatif → terletak di Kuadran III.',
          'Latihan pikir jarak ke sumbu: titik (5, −8) berjarak 8 satuan dari sumbu X (lihat |y|) dan 5 satuan dari sumbu Y (lihat |x|).'
        ],
        contohAnalog: {
          tanya: 'Titik P(4, −3) direfleksikan terhadap sumbu Y menghasilkan P\', kemudian P\' ditranslasikan oleh T(6, 5) menghasilkan P". Tentukan koordinat P"!',
          langkah: [
            'Langkah 1 (Refleksi terhadap sumbu Y): aturan (−x, y) membalik tanda absis saja.',
            'Dari P(4, −3) diperoleh P\'(−4, −3).',
            'Langkah 2 (Translasi T(6, 5)): tambahkan +6 pada x dan +5 pada y.',
            'Diperoleh P"(−4 + 6, −3 + 5) = P"(2, 2).'
          ],
          hasil: 'Koordinat bayangan akhirnya adalah P"(2, 2).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Absis–Ordinat & Arah Rotasi Positif!',
        isi: [
          'Tiga kesalahan kecil ini sering membalik hasil transformasi.'
        ],
        poin: [
          'Ingat: refleksi terhadap sumbu X mengubah tanda Y (bukan X!); refleksi terhadap sumbu Y mengubah tanda X.',
          'Arah rotasi POSITIF (+90°) dalam matematika adalah BERLAWANAN arah jarum jam, sedangkan searah jarum jam bertanda negatif (−90°).',
          'Jarak sebuah titik (x, y) ke sumbu X adalah |y| (bukan |x|!), dan jarak selalu bernilai positif.'
        ],
      },
    ],
    ringkasCepat: [
      'Koordinat (x, y) selalu membaca mendatar X dulu lalu tegak Y; 4 kuadran berurut berlawanan jarum jam.',
      'Refleksi sumbu X → (x, −y), sumbu Y → (−x, y); Translasi T(a, b) → (x + a, y + b).',
      'Rotasi 180° pusat O → (−x, −y); Dilatasi pusat O skala k → (kx, ky).',
      'Translasi, refleksi, dan rotasi mempertahankan ukuran (kongruen), sedangkan dilatasi mengubah ukuran (sebangun).'
    ],
  },

  // B. IPAS & IPA (41 MODUL FOKUS)
  'g1-ipas-1a-cuci-tangan': {
    id: 'g1-ipas-1a-cuci-tangan',
    mapel: 'ipas',
    kelas: [1, 2, 3],
    judul: 'Cuci Tangan 6 Langkah Pakai Sabun Bersama Koko',
    durasiMenit: 5,
    keywords: ['cuci tangan', '6 langkah cuci tangan', 'sabun', 'kuman', 'hidup bersih', 'air mengalir', 'kebersihan diri', 'ctps'],
    visual: {
      svg: V220A.svgFlowSteps('Ringkasan 6 Langkah Cuci Tangan Pakai Sabun (CTPS)', [
        { head: '1. Basahi', line1: 'Air mengalir', line2: 'Seluruh tangan', line3: 'Bersih awal' },
        { head: '2. Sabuni', line1: 'Busa sabun', line2: 'Secukupnya', line3: 'Ratakan' },
        { head: '3–4. Gosok', line1: 'Telapak & sela', line2: 'Punggung & jempol', line3: '≥ 20 detik' },
        { head: '5–6. Bilas', line1: 'Air bersih', line2: 'Keringkan handuk', line3: 'Tangan higienis' },
      ], 'Cuci tangan dengan sabun minimal 20 detik mampu membersihkan kuman yang menempel'),
      caption: 'Ikuti urutan 6 langkah cuci tangan Koko memakai sabun dan air mengalir.',
      alt: 'Diagram alur enam langkah cuci tangan pakai sabun dari membasahi tangan hingga mengeringkan dengan handuk bersih.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Harus Mencuci Tangan Pakai Sabun?',
        isi: [
          'Setiap hari tangan kita menyentuh banyak benda: meja kelas, gagang pintu, mainan, uang, bola, dan tanah di halaman. Di benda-benda tersebut dapat menempel kuman sangat kecil yang tidak terlihat oleh mata.',
          'Jika kita langsung makan atau mengucek mata dengan tangan yang belum dicuci, kuman dapat masuk ke dalam tubuh dan membuat perut sakit atau badan demam.',
          'Air saja belum cukup kuat melepas kotoran berminyak dan kuman. Sabun membantu mengangkat kuman seperti magnet lembut agar terbawa hanyut bersama air mengalir.'
        ],
        poin: [
          'Gunakan air bersih yang mengalir dan sabun cair atau sabun batang yang bersih.',
          'Lama menggosok seluruh bagian tangan sebaiknya minimal 20 detik (kira-kira selama menyanyikan lagu "Selamat Ulang Tahun" dua kali).',
          'Keringkan tangan dengan handuk bersih atau tisu kering agar kuman baru tidak mudah menempel kembali.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Urutan 6 Langkah & Waktu Penting Mencuci Tangan',
        isi: [
          'Mengikuti 6 langkah berurutan membuat seluruh bagian tangan—bukan cuma telapak—benar-benar bersih dari kuman, termasuk sela-sela jari dan ibu jari yang sering terlupa.'
        ],
        poin: [
          'Langkah 1–2: Basahi tangan dengan air mengalir, lalu ambil sabun secukupnya.',
          'Langkah 3–4: Gosok telapak, punggung tangan, sela jari, dan kedua ibu jari ≥ 20 detik.',
          'Langkah 5–6: Bilas busa sampai bersih, lalu keringkan dengan handuk atau tisu kering.'
        ],
        tabel: {
          headers: ['Tahap / Waktu', 'Gerakan & Tujuan'],
          rows: [
            ['Langkah 1 & 2', 'Basahi tangan dengan air mengalir, lalu ambil sabun secukupnya hingga berbusa.'],
            ['Langkah 3 & 4', 'Gosok kedua telapak, punggung tangan, sela jari, buku-buku jari, dan kedua ibu jari (≥ 20 detik).'],
            ['Langkah 5 & 6', 'Bilas sampai seluruh busa sabun hilang, lalu keringkan memakai handuk bersih.'],
            ['Sebelum makan', 'Mencegah kuman berpindah dari tangan langsung ke makanan dan mulut.'],
            ['Sesudah dari toilet', 'Wajib selalu dilakukan untuk menjaga kesehatan diri dan keluarga.'],
            ['Sesudah bermain / batuk', 'Membersihkan debu, tanah, serta kuman setelah bermain di luar atau memegang hewan.'],
          ],
        },
      },
      {
        id: 'contoh',
        judul: 'Kebiasaan Hebat Sebelum Makan Bekal',
        isi: [
          'Lihat bagaimana Koko membiasakan cuci tangan yang benar saat jam istirahat di sekolah:'
        ],
        poin: [
          'Biasakan antre tertib di wastafel dan tidak bermain cipratan air bersama teman.',
          'Matikan keran rapat-rapat setelah selesai membilas agar air bersih tetap hemat.'
        ],
        contohAnalog: {
          tanya: 'Setelah selesai bermain lempar bola di lapangan, bel istirahat berbunyi. Koko ingin makan roti bekalnya. Apa urutan kebiasaan bersih yang tepat dilakukan Koko?',
          langkah: [
            'Berjalan menuju wastafel dan membuka keran air secukupnya (tidak membuang air).',
            'Membasahi kedua tangan, menekan sabun hingga berbusa, lalu menggosok telapak, sela jari, punggung tangan, dan ibu jari selama ≥ 20 detik.',
            'Membilas seluruh busa di bawah air mengalir sampai bersih, lalu mematikan keran dengan rapat.',
            'Mengeringkan tangan dengan lap/handuk bersih, baru mengambil roti bekalnya untuk dimakan.'
          ],
          hasil: 'Tangan Koko bersih, bebas kuman, hemat air, dan roti bekal aman dimakan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kebiasaan Salah yang Sering Terjadi',
        isi: [
          'Perhatikan hal-hal kecil berikut supaya cuci tanganmu benar-benar efektif:'
        ],
        poin: [
          'Hanya mencelupkan tangan sebentar ke air tanpa sabun — kuman dan minyak belum hilang!',
          'Melupakan sela-sela jari, punggung tangan, ujung kuku, dan ibu jari saat menggosok.',
          'Mengeringkan tangan bersih di baju kotor atau lap yang sudah sangat basah dan jarang dicuci.',
          'Membiarkan keran terus mengalir kencang saat sedang menyabuni tangan (memboroskan air bersih).'
        ],
      },
    ],
    ringkasCepat: [
      'Air mengalir + sabun membantu mengangkat kuman yang tak terlihat mata.',
      'Urutan 6 langkah: basahi → sabuni → gosok telapak → sela & ibu jari → bilas → keringkan.',
      'Gosok tangan minimal 20 detik dan matikan keran saat menyabuni.',
      'Waktu wajib: sebelum makan, sesudah dari toilet, sesudah bermain, dan sesudah batuk/bersin.'
    ],
  },
  'g1-ipas-12-tubuh-indra': {
    id: 'g1-ipas-12-tubuh-indra',
    mapel: 'ipas',
    kelas: [1, 2],
    judul: 'Anggota Tubuh, Pancaindra & Kebiasaan Hidup Bersih',
    durasiMenit: 7,
    labRef: 'sd-indra',
    keywords: ['pancaindra', 'anggota tubuh', 'mata penglihatan', 'telinga pendengaran', 'hidung penciuman', 'lidah pengecap', 'kulit peraba', 'hidup bersih'],
    visual: {
      svg: V220A.svgCompareCards('Lima Pancaindra Tubuh Kita dan Tugas Hebatnya', [
        { badge: 'Mata & Telinga', head: 'Lihat & Dengar', line1: 'Mata: bentuk, warna, terang–gelap', line2: 'Telinga: suara pelan, keras, musik' },
        { badge: 'Hidung', head: 'Indra Penciuman', line1: 'Mencium bau harum bunga & aroma masakan', line2: 'Juga menjadi pintu masuk udara napas' },
        { badge: 'Lidah', head: 'Indra Pengecap', line1: 'Merasakan manis, asin, asam, dan pahit', line2: 'Membantu mengaduk makanan saat mengunyah' },
        { badge: 'Kulit', head: 'Indra Peraba', line1: 'Merasakan halus, kasar, panas, dan dingin', line2: 'Melindungi seluruh bagian dalam tubuh' },
      ], 'Kelima pancaindra bekerja bersama-sama mengirim informasi ke otak agar kita aman dan nyaman'),
      caption: 'Setiap pancaindra memiliki tugas khusus yang saling melengkapi.',
      alt: 'Empat kartu berwarna menjelaskan fungsi mata, telinga, hidung, lidah, dan kulit sebagai pancaindra.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Lima Detektif Kecil di Tubuh Kita: Pancaindra',
        isi: [
          'Setiap pagi saat kamu bangun, bagaimana kamu tahu matahari sudah terbit, ibu sedang memasak nasi goreng, dan air mandi terasa hangat? Itu semua berkat lima alat pengenal hebat di tubuh kita yang disebut PANCAINDRA ("panca" berarti lima)!',
          'Mata melihat warna dan bentuk, telinga mendengar bunyi, hidung mencium bau, lidah mengecap rasa makanan, dan kulit meraba permukaan kasar–halus serta suhu panas–dingin.',
          'Karena tubuh kita bekerja setiap hari, kita wajib menjaganya lewat kebiasaan hidup bersih: mencuci tangan pakai sabun sebelum makan, menggosok gigi dua kali sehari, mandi teratur, dan memotong kuku agar kuman tidak masuk ke tubuh.',
          "Bayangkan pancaindra seperti lima jendela rumah yang menghubungkan otak kita dengan dunia luar: tanpa jendela-jendela ini, kita tidak tahu apakah sup masih terlalu panas, apakah jalan sedang ramai kendaraan, atau kapan bel sekolah berbunyi."
        ],
        poin: [
          'Mata adalah indra penglihatan; baca buku di tempat terang dengan jarak sekitar 30 cm.',
          'Telinga adalah indra pendengaran; hindari suara terlalu keras dan jangan mengorek telinga dengan benda tajam.',
          'Hidung mencium bau sekaligus menyaring debu dari udara menggunakan bulu hidung.',
          'Lidah mengecap rasa manis, asin, asam, pahit, dan gurih; kulit meraba tekstur dan suhu.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Pancaindra & Cara Merawatnya',
        isi: [
          'Cocokkan setiap indra dengan rangsangan yang dikenalinya serta cara merawatnya setiap hari.'
        ],
        tabel: {
          headers: ['Pancaindra', 'Rangsangan yang Dikenali', 'Cara Merawat yang Benar'],
          rows: [
            ['Mata', 'Cahaya, warna, bentuk, ukuran', 'Baca di tempat terang, batasi layar, makan sayur wortel'],
            ['Telinga', 'Bunyi keras, pelan, tinggi, rendah', 'Bersihkan daun telinga lembut, hindari suara memekakkan'],
            ['Hidung', 'Bau harum, amis, sangit, busuk', 'Tutup hidung saat berdebu, bersihkan dengan lembut'],
            ['Lidah', 'Rasa manis, asin, asam, pahit', 'Tidak makan terlalu panas, sikat lidah perlahan'],
            ['Kulit', 'Halus, kasar, panas, dingin, nyeri', 'Mandi pakai sabun 2× sehari, cuci tangan setelah bermain'],
          ],
        },
        poin: [
          'Langkah cuci tangan bersih: basahi air mengalir → pakai sabun → gosok telapak, punggung tangan, sela jari, dan kuku minimal 20 detik → bilas hingga bersih.'
        ],
        rumus: [
          { label: 'Aturan Gosok Gigi', teks: '2× sehari: pagi sesudah sarapan & malam sebelum tidur' },
          { label: 'Jarak Baca Sehat', teks: '± 30 cm di ruangan cukup cahaya sambil duduk tegak' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Kerja Sama Pancaindra & Latihan Pikir',
        isi: [
          'Saat menyantap sup hangat buatan ibu, beberapa indra bekerja sekaligus: mata melihat warna wortel oranye, hidung mencium aroma sedap, kulit bibir merasakan hangat, dan lidah mengecap rasa gurih.'
        ],
        poin: [
          'Latihan pikir: saat lampu padam di malam hari dan kita meraba mencari sakelar dinding, indra apa yang bekerja? Kulit (indra peraba)!',
          'Latihan pikir hidup bersih: mengapa kita harus menggosok gigi SEBELUM tidur? Agar sisa makanan manis tidak diubah bakteri menjadi asam yang merusak gigi sepanjang malam.'
        ],
        contohAnalog: {
          tanya: 'Ketika berada di ruang tamu dengan mata tertutup, Dika mencium aroma roti panggang dari dapur dan mendengar bunyi oven berdenting. Dua pancaindra apakah yang digunakan Dika?',
          langkah: [
            "Perhatikan petunjuk pertama: \"mencium aroma roti panggang\" → mengenali bau adalah tugas HIDUNG (indra penciuman).",
            "Perhatikan petunjuk kedua: \"mendengar bunyi oven berdenting\" → menangkap suara adalah tugas TELINGA (indra pendengaran).",
            "Periksa kondisi mata: karena mata Dika tertutup, indra penglihatan tidak digunakan pada momen tersebut.",
            "Simpulkan kedua indra yang bekerja sama: hidung dan telinga."
          ],
          hasil: 'Dika menggunakan hidung (penciuman) dan telinga (pendengaran).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kebiasaan Sehari-Hari yang Merusak Pancaindra',
        isi: [
          'Beberapa kebiasaan kecil tampak sepele tetapi bisa melukai indra kita bila diulang terus-menerus.'
        ],
        poin: [
          'Jangan membaca sambil tiduran atau terlalu dekat dengan layar ponsel karena membuat otot mata cepat lelah.',
          'Jangan memasukkan jari kotor ke mulut atau mengucek mata sebelum mencuci tangan—kuman mudah menyebabkan sakit mata dan sakit perut.',
          'Jangan membersihkan bagian dalam telinga memakai tusuk gigi atau benda keras karena dapat melukai gendang telinga.'
        ],
      },
    ],
    ringkasCepat: [
      'Pancaindra terdiri atas 5 indra: mata (lihat), telinga (dengar), hidung (cium), lidah (kecap), dan kulit (raba).',
      'Jaga kebersihan tubuh dengan mandi 2× sehari, cuci tangan pakai sabun, dan gosok gigi sesudah sarapan serta sebelum tidur.',
      'Lindungi mata dengan membaca di tempat terang berjarak ±30 cm sambil duduk tegak.',
      'Hindari mengucek mata dengan tangan kotor, suara terlalu keras, dan memasukkan benda tajam ke telinga.'
    ],
  },
  'g1-ipas-12-makhluk-lingkungan': {
    id: 'g1-ipas-12-makhluk-lingkungan',
    mapel: 'ipas',
    kelas: [1, 2],
    judul: 'Hewan, Tumbuhan & Merawat Lingkungan Sekitar',
    durasiMenit: 7,
    labRef: 'paud-tanaman',
    keywords: ['makhluk hidup', 'benda tak hidup', 'hewan peliharaan', 'merawat tumbuhan', 'ciri makhluk hidup', 'lingkungan bersih', 'memilah sampah'],
    visual: {
      svg: V220A.svgCompareCards('Membedakan Makhluk Hidup vs Benda Tak Hidup', [
        { badge: 'Makhluk Hidup', head: 'Manusia, Hewan & Tumbuhan', line1: '• Bernapas, butuh makan/minum', line2: '• Tumbuh besar, bergerak, berkembang biak' },
        { badge: 'Benda Tak Hidup', head: 'Batu, Meja, Mobil, Boneka', line1: '• Tidak bernapas & tidak butuh makanan', line2: '• Tidak tumbuh sendiri dan tidak beranak' },
      ], 'Hati-hati! Mobil mainan bisa bergerak karena baterai, tetapi ia BUKAN makhluk hidup karena tidak tumbuh dan tidak bernapas'),
      caption: 'Semua makhluk hidup memenuhi ciri bernapas, membutuhkan nutrisi, tumbuh, dan berkembang biak.',
      alt: 'Dua kartu perbandingan ciri makhluk hidup (manusia, hewan, tumbuhan) dan benda tak hidup (batu, meja, mobil).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bagaimana Cara Membedakan Makhluk Hidup dan Benda Mati?',
        isi: [
          'Di halaman rumah kita melihat kucing, pohon jambu, kupu-kupu, pot tanah liat, batu kerikil, dan sepeda. Kucing, pohon jambu, dan kupu-kupu adalah MAKHLUK HIDUP; sedangkan pot, batu, dan sepeda adalah BENDA TAK HIDUP.',
          'Mengapa tumbuhan yang tidak berjalan seperti kucing tetap termasuk makhluk hidup? Karena tumbuhan juga bernapas, membutuhkan air dan cahaya matahari untuk membuat makanannya, tumbuh makin tinggi dari biji menjadi pohon, dan menghasilkan biji/tunas baru!',
          'Agar hewan, tumbuhan, dan kita semua tetap sehat, lingkungan sekitar harus dirawat: siram tanaman teratur, beri makan dan kandang bersih untuk hewan peliharaan, serta buang sampah pada tempatnya.'
        ],
        poin: [
          'Ciri makhluk hidup: bernapas, memerlukan makan/air, tumbuh besar, bergerak, peka terhadap rangsang, dan berkembang biak.',
          'Hewan dikelompokkan berdasarkan tempat hidupnya: darat (kucing, sapi), air (ikan, paus), dan darat-air (katak, kura-kura).',
          'Tumbuhan memberi kita udara segar (oksigen), tempat teduh, buah, dan sayur.',
          'Memilah sampah organik (sisa daun/buah → kompos) dan anorganik (plastik/kaleng → daur ulang) menjaga lingkungan tetap bersih.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Cara Bijak Merawat Tanaman, Hewan & Lingkungan Rumah',
        isi: [
          'Ikuti tabel perawatan sederhana ini agar tumbuhan subur dan rumah bebas sarang penyakit.'
        ],
        tabel: {
          headers: ['Objek Rawatan', 'Kebutuhan Utama', 'Tindakan Rutin Anak'],
          rows: [
            ['Tanaman pot / kebun', 'Air, cahaya matahari, tanah subur', 'Siram pagi/sore secukupnya, cabut rumput liar'],
            ['Hewan peliharaan', 'Makan, air bersih, tempat teduh', 'Beri makan teratur, bersihkan kandang, sayangi'],
            ['Lingkungan rumah', 'Kebersihan udara & saluran air', 'Buang sampah di tempatnya, tutup genangan air'],
          ],
        },
        poin: [
          'Tanaman yang diletakkan di lemari gelap tanpa cahaya akan layu dan pucat karena tidak bisa memasak makanan.',
          'Genangan air di kaleng bekas dapat menjadi sarang jentik nyamuk pembawa penyakit.'
        ],
        rumus: [
          { label: 'Uji Makhluk Hidup', teks: 'Cek: Bernapas? Makan/Air? Tumbuh? Berkembang biak?' },
          { label: '2 Jenis Sampah', teks: 'Organik (daun/sisa buah → kompos) · Anorganik (plastik/botol → daur ulang)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan di Taman Sekolah & Latihan Pikir',
        isi: [
          'Amati benda-benda di kelasmu: papan tulis dari kayu berasal dari pohon, tetapi setelah ditebang dan dibuat menjadi papan tulis ia menjadi benda tak hidup karena tidak lagi tumbuh atau bernapas.'
        ],
        poin: [
          'Latihan pikir: burung terbang dengan sayap, ikan berenang dengan sirip, kucing berjalan dengan kaki—bagaimana tumbuhan bergerak? Akarnya tumbuh mencari air dan batangnya condong ke arah cahaya matahari!',
          'Latihan pikir lingkungan: selokan tersumbat sampah plastik saat hujan deras dapat menyebabkan banjir.'
        ],
        contohAnalog: {
          tanya: 'Di teras rumah ada pot bunga mawar, ayam kampung, sepeda mini, robot baterai, dan ember plastik. Kelompokkan mana yang termasuk makhluk hidup dan jelaskan mengapa robot baterai tidak termasuk!',
          langkah: [
            'Periksa ciri makhluk hidup (bernapas, makan/air, tumbuh, berkembang biak) pada kelima benda.',
            'Bunga mawar (tumbuhan) dan ayam kampung (hewan) memenuhi seluruh ciri makhluk hidup.',
            'Sepeda mini dan ember plastik jelas benda tak hidup.',
            'Robot baterai memang bisa berjalan karena energi baterai, tetapi ia tidak bernapas, tidak tumbuh membesar, dan tidak berkembang biak → termasuk benda tak hidup.'
          ],
          hasil: 'Makhluk hidup: bunga mawar dan ayam kampung. Robot baterai adalah benda tak hidup.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertipu Benda Bergerak seperti Robot, Awan, atau Mobil!',
        isi: [
          'Anak kelas 1–2 sering mengira apa pun yang bergerak adalah makhluk hidup, sedangkan tumbuhan yang diam dianggap benda mati.'
        ],
        poin: [
          'Bergerak saja BELUM cukup menjadi makhluk hidup: mobil, kipas angin, air sungai, dan awan bergerak oleh mesin atau angin, bukan hidup.',
          'Tumbuhan adalah makhluk hidup sejati walaupun tidak berpindah tempat seperti hewan.',
          'Menyiram tanaman terlalu banyak sampai pot tergenang lama juga bisa membuat akarnya membusuk—siram secukupnya saja.'
        ],
      },
    ],
    ringkasCepat: [
      'Makhluk hidup (manusia, hewan, tumbuhan) bernapas, butuh makan/air, tumbuh, dan berkembang biak.',
      'Benda bergerak oleh mesin atau angin (mobil, robot, awan) tetap benda tak hidup.',
      'Rawat tanaman dengan air dan sinar matahari cukup; rawat hewan dengan pakan dan kandang bersih.',
      'Buang dan pilah sampah organik serta anorganik agar lingkungan bebas penyakit dan banjir.'
    ],
  },
  'ipas-0a-tata-surya': {
    id: 'ipas-0a-tata-surya',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Tata Surya, Susunan Planet & Gerak Bumi',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 0 },
    labRef: 'sd-surya',
    keywords: ['tata surya', 'susunan planet', 'rotasi bumi', 'revolusi bumi', 'planet dalam', 'planet luar', 'sabuk asteroid', 'siang dan malam'],
    visual: {
      svg: vis220SolarSystem('Susunan 8 Planet Mengelilingi Matahari & Sabuk Asteroid'),
      caption: 'Kedelapan planet mengorbit Matahari pada lintasan elipsnya; Sabuk Asteroid memisahkan 4 planet berbatu (dalam) dan 4 raksasa gas/es (luar).',
      alt: 'Diagram tata surya menampilkan Matahari, empat planet dalam berbatu, garis sabuk asteroid, dan empat planet luar',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Keluarga Besar Tata Surya & Dua Gerakan Penting Bumi',
        isi: [
          'Tata surya adalah keluarga besar benda langit dengan Matahari (bintang yang memancarkan cahaya sendiri) sebagai pusatnya, dikelilingi 8 planet yang tidak memancarkan cahaya sendiri. Urutannya dari yang paling dekat Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
          'Bumi kita melakukan DUA gerakan sekaligus tanpa pernah berhenti! Pertama, ROTASI (berputar pada porosnya seperti gasing selama ±24 jam) yang menyebabkan pergantian siang–malam dan perbedaan zona waktu. Kedua, REVOLUSI (mengelilingi Matahari selama 365¼ hari = 1 tahun) yang bersama kemiringan poros Bumi 23,5° menyebabkan pergantian musim dan rasi bintang!',
          "Bayangkan gasing yang berputar cepat di tempat sambil meluncur mengelilingi lingkaran besar di lantai: putaran pada porosnya sendiri adalah ROTASI (menghasilkan siang-malam), sedangkan perjalanan mengelilingi Matahari adalah REVOLUSI (menghasilkan pergantian musim dan 1 tahun kalender)."
        ],
        poin: [
          'Planet Dalam (berbatu, kecil, padat): Merkurius, Venus, Bumi, Mars.',
          'Planet Luar (raksasa gas/es, bercincin tipis/tebal, banyak satelit): Jupiter, Saturnus, Uranus, Neptunus.',
          'Fakta unik: Venus adalah planet TERPANAS (efek rumah kaca tebal CO₂), Jupiter planet TERBESAR, Saturnus terkenal dengan cincin es/batu paling jelas, Mars dijuluki Planet Merah.'
        ],
        tabel: {
          headers: ['Gerak Bumi', 'Lama 1 Putaran', 'Akibat yang Dapat Kita Amati'],
          rows: [
            ['Rotasi (berputar pada poros)', '±24 jam (1 hari)', 'Siang & malam, gerak semu harian Matahari (Timur→Barat), perbedaan waktu WIB/WITA/WIT'],
            ['Revolusi (mengelilingi Matahari)', '365¼ hari (1 tahun)', 'Pergantian musim, perbedaan lama siang–malam, penanggalan Masehi (tahun kabisat 366 hari)'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Jembatan Keledai 8 Planet & Beda Meteoroid–Meteor–Meteorit',
        isi: [
          'Ingat urutan 8 planet dengan kalimat lucu: "Me-Ve-Bu-Ma Ju-Sa-U-Nep" (Merkurius, Venus, Bumi, Mars — Jupiter, Saturnus, Uranus, Neptunus).'
        ],
        poin: [
          'Komet ("bintang berekor"): terbuat dari es dan debu; ekornya selalu menjauhi Matahari karena tiupan angin surya.',
          'Meteoroid (batu di luar angkasa) → Meteor (terbakar berpijar di atmosfer Bumi, "bintang jatuh") → Meteorit (sisa batuan yang jatuh sampai tanah).'
        ],
        rumus: [
          { label: 'Urutan Planet', teks: 'Merkurius · Venus · Bumi · Mars | (Asteroid) | Jupiter · Saturnus · Uranus · Neptunus' },
          { label: 'Rotasi vs Revolusi', teks: 'Rotasi = 24 jam (siang–malam)   ·   Revolusi = 365¼ hari (musim & kalender Masehi)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Membedakan Akibat Rotasi dan Revolusi Bumi',
        isi: [
          'Uji pemahamanmu dengan mengelompokkan peristiwa langit yang kita alami sehari-hari.'
        ],
        poin: [
          'Latihan pikir tahun kabisat: Karena revolusi Bumi butuh 365¼ hari, sisa ¼ hari dikumpulkan setiap 4 tahun menjadi 1 hari penuh (4 × ¼ = 1 hari) yang ditambahkan pada 29 Februari!'
        ],
        contohAnalog: {
          tanya: 'Ketika di Surabaya (WIB) menunjukkan pukul 07.00 pagi, di Jayapura (WIT) sudah pukul 09.00 pagi. Gerakan Bumi manakah yang menyebabkan perbedaan waktu tersebut, dan mengapa Matahari seolah terbit di Timur?',
          langkah: [
            "Kenali ciri peristiwanya: perbedaan jam antara Surabaya (07.00 WIB) dan Jayapura (09.00 WIT) terjadi setiap hari dalam siklus 24 jam.",
            "Siklus harian disebabkan oleh ROTASI Bumi pada porosnya selama 24 jam (360° ÷ 24 jam = 15° bujur per selisih 1 jam).",
            "Bumi berotasi dari arah Barat ke Timur sehingga wilayah Timur (Papua) menghadap Matahari 2 jam lebih awal dibanding Jawa.",
            "Akibat rotasi Barat → Timur pula, Matahari tampak seolah terbit di Timur dan tenggelam di Barat (gerak semu harian)."
          ],
          hasil: 'Disebabkan oleh Rotasi Bumi dari Barat ke Timur.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Umum: Planet Terpanas Bukan Merkurius!',
        isi: [
          'Dua fakta ini sering menjebak saat ujian IPA SD.'
        ],
        poin: [
          'Meski Merkurius paling dekat Matahari, planet TERPANAS adalah VENUS karena atmosfer karbon dioksidanya sangat tebal memerangkap panas!',
          'Matahari TIDAK berputar mengelilingi Bumi! Pergerakan Matahari dari Timur ke Barat setiap hari hanyalah gerak semu harian akibat rotasi Bumi dari Barat ke Timur.',
          "Pergantian 4 musim di negara subtropis BUKAN karena Bumi mendekat atau menjauh dari Matahari, melainkan karena kemiringan poros Bumi 23,5° selama berevolusi!"
        ],
      },
    ],
    ringkasCepat: [
      'Matahari adalah bintang pusat tata surya; 8 planet terbagi oleh Sabuk Asteroid menjadi 4 planet dalam dan 4 planet luar.',
      'Rotasi Bumi (±24 jam) menyebabkan siang–malam, gerak semu harian Matahari, dan perbedaan zona waktu.',
      'Revolusi Bumi (365¼ hari) beserta kemiringan poros 23,5° menyebabkan pergantian musim dan kalender Masehi.',
      'Venus adalah planet terpanas, Jupiter terbesar, dan Saturnus memiliki cincin paling mencolok.'
    ],
  },
  'ipas-0b-fase-bulan-gerhana': {
    id: 'ipas-0b-fase-bulan-gerhana',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Fase Bulan, Pasang Surut & Gerhana Matahari–Bulan',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 0 },
    labRef: 'sd-gerhana',
    keywords: ['fase bulan', 'gerhana matahari', 'gerhana bulan', 'umbra', 'penumbra', 'bulan purnama', 'bulan baru', 'pasang surut'],
    visual: {
      svg: V220A.svgEclipse('Posisi Garis Lurus Gerhana Matahari (M–B–Bu) vs Gerhana Bulan (M–Bu–B)'),
      caption: 'Kunci cepat membedakan gerhana: lihat benda mana yang berada tepat di TENGAH menghalangi cahaya Matahari!',
      alt: 'Diagram dua baris memperlihatkan gerhana matahari saat Bulan di tengah dan gerhana bulan saat Bumi di tengah lengkap dengan bayangan umbra dan penumbra.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Bentuk Bulan Tampak Berubah-Ubah & Terjadi Gerhana?',
        isi: [
          'Bulan adalah satelit alami Bumi yang TIDAK memancarkan cahaya sendiri—cahaya terang Bulan di malam hari sebenarnya adalah pantulan sinar Matahari! Karena Bulan berevolusi mengelilingi Bumi selama ±29,5 hari (1 bulan sinodis), sudut bagian terang Bulan yang menghadap kita berubah teratur: Bulan Baru (gelap) → Sabit → Perbani Awal (separuh) → Cembung → Purnama (penuh) → kembali ke Sabit.',
          'Terkadang Matahari, Bumi, dan Bulan berdiri tepat satu garis lurus sehingga bayangan satu benda menutupi benda lain—itulah GERHANA. Bayangan inti yang sangat gelap disebut UMBRA, sedangkan bayangan tepi yang agak samar disebut PENUMBRA.',
          'Selain fase dan gerhana, tarikan gravitasi Bulan dan Matahari terhadap air laut Bumi menyebabkan pasang naik dan pasang surut air laut (pasang tertinggi/pasang purnama terjadi saat Bulan Baru dan Purnama).'
        ],
        poin: [
          'Wajah Bulan yang menghadap Bumi selalu sama karena kala rotasi Bulan SAMA dengan kala revolusinya terhadap Bumi (±27,3 hari sideris).',
          'GERHANA MATAHARI: Bulan di tengah (Matahari – Bulan – Bumi), terjadi pada SIANG hari saat fase Bulan Baru.',
          'GERHANA BULAN: Bumi di tengah (Matahari – Bumi – Bulan), terjadi pada MALAM hari saat fase Bulan Purnama.',
          'Gerhana Bulan berlangsung lebih lama (bisa >1 jam) dibanding gerhana Matahari total (hanya beberapa menit) karena ukuran bayangan Bumi jauh lebih lebar daripada Bulan.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Perbandingan Gerhana Matahari vs Gerhana Bulan & Jenisnya',
        isi: [
          'Bandingkan kedua gerhana secara berdampingan agar tidak pernah tertukar lagi.'
        ],
        tabel: {
          headers: ['Aspek', 'Gerhana Matahari', 'Gerhana Bulan'],
          rows: [
            ['Urutan posisi lurus', 'Matahari – BULAN – Bumi', 'Matahari – BUMI – Bulan'],
            ['Fase Bulan & waktu', 'Bulan Baru · Siang hari', 'Bulan Purnama · Malam hari'],
            ['Benda yang tertutup', 'Cahaya Matahari terhalang Bulan', 'Bulan masuk ke bayangan Bumi'],
            ['Jenis gerhana', 'Total (umbra), Sebagian (penumbra), Cincin (Bulan di titik terjauh)', 'Total (seluruh di umbra, merah tembaga), Sebagian, Penumbra'],
          ],
        },
        poin: [
          'Gerhana Matahari Cincin terjadi saat Bulan berada di titik terjauh dari Bumi (apogee) sehingga tampak lebih kecil dan menyisakan cincin terang di tepi Matahari.'
        ],
        rumus: [
          { label: 'Hafalan Posisi', teks: 'Gerhana MATAHARI: Bulan di tengah (M–Bu–B salah → M–Bulan–Bumi!)' },
          { label: 'Hafalan Posisi', teks: 'Gerhana BULAN: Bumi di tengah (Matahari – Bumi – Bulan)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Keselamatan Mengamati Gerhana & Latihan Pikir',
        isi: [
          'Melihat Gerhana Bulan dengan mata telanjang sangat aman karena kita hanya melihat cahaya pantulan redup. Sebaliknya, menatap Gerhana Matahari langsung tanpa kacamata khusus berfilter ISO 12312-2 dapat merusak retina mata secara permanen!'
        ],
        poin: [
          'Latihan pikir: mengapa gerhana tidak terjadi setiap bulan pada setiap Purnama dan Bulan Baru? Karena bidang orbit Bulan miring sekitar 5° terhadap orbit Bumi, sehingga bayangannya biasanya meleset ke atas atau bawah!',
          'Latihan pikir kalender: bulan Ramadan/Syawal pada kalender Hijriah selalu dimulai dari pengamatan hilal (bulan sabit tipis pertama setelah Bulan Baru).'
        ],
        contohAnalog: {
          tanya: 'Pada suatu malam saat Bulan Purnama, Bulan perlahan tampak gelap lalu berubah kemerahan selama hampir satu jam. Gerhana apa yang terjadi dan di bagian bayangan mana Bulan berada?',
          langkah: [
            'Perhatikan dua petunjuk kunci: terjadi pada MALAM hari dan saat fase BULAN PURNAMA.',
            'Artinya Bumi berada tepat di antara Matahari dan Bulan (Matahari – Bumi – Bulan) → ini adalah GERHANA BULAN.',
            'Karena seluruh piringan Bulan tertutup dan tampak merah tembaga (pembiasan cahaya atmosfer Bumi), Bulan masuk penuh ke daerah bayangan inti gelap, yaitu UMBRA Bumi.'
          ],
          hasil: 'Peristiwa itu adalah Gerhana Bulan Total dan Bulan berada di dalam bayangan umbra Bumi.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Urutan Gerhana & Jangan Menatap Gerhana Matahari!',
        isi: [
          'Dua kesalahan ini sering terjadi di ujian maupun praktik pengamatan.'
        ],
        poin: [
          'Ingat: nama gerhana adalah benda yang GELAP/TERTUTUP! Saat Matahari yang tertutup (oleh Bulan di tengah) = Gerhana Matahari; saat Bulan yang tertutup (oleh bayangan Bumi di tengah) = Gerhana Bulan.',
          'Kacamata hitam biasa TIDAK aman untuk menatap Gerhana Matahari—gunakan kacamata gerhana bersertifikat atau proyektor lubang jarum (pinhole).',
          'Bedakan Umbra (bayangan inti gelap → gerhana total) dengan Penumbra (bayangan kabur → gerhana sebagian).'
        ],
      },
    ],
    ringkasCepat: [
      'Bulan memantulkan cahaya Matahari; revolusi Bulan (±29,5 hari) memunculkan fase Baru, Sabit, Perbani, Cembung, dan Purnama.',
      'Gerhana Matahari (M–Bulan–Bumi) terjadi siang hari saat Bulan Baru; Gerhana Bulan (M–Bumi–Bulan) malam hari saat Purnama.',
      'Umbra adalah bayangan inti gelap (gerhana total), sedangkan penumbra adalah bayangan tepi samar (sebagian).',
      'Mengamati Gerhana Matahari wajib memakai kacamata filter khusus atau proyeksi lubang jarum demi keselamatan mata.'
    ],
  },
  'ipas-1a-gizi-seimbang': {
    id: 'ipas-1a-gizi-seimbang',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Makanan Bergizi Seimbang (Isi Piringku)',
    durasiMenit: 6,
    babRef: { mapel: 'ipas', index: 1 },
    labRef: 'sd-gizi',
    keywords: ['gizi seimbang', 'isi piringku', 'karbohidrat', 'protein', 'lemak', 'vitamin dan mineral', 'serat pangan', 'air putih'],
    visual: {
      svg: vis220PlateGizi('Panduan Isi Piringku — Komposisi Gizi Seimbang'),
      caption: 'Separuh piring diisi sayur dan buah (kaya vitamin & serat), separuh lainnya diisi makanan pokok dan lauk berprotein.',
      alt: 'Diagram piring gizi seimbang terbagi menjadi makanan pokok, sayuran, lauk-pauk, dan buah-buahan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Tugas Besar Zat Gizi: Tenaga, Pembangun & Pengatur',
        isi: [
          'Tubuh kita seperti mobil sekaligus rumah yang terus tumbuh: ia butuh bahan bakar untuk bergerak (Zat Tenaga), batu bata untuk tumbuh tinggi dan memperbaiki luka (Zat Pembangun), serta pengawas agar semua mesin bekerja lancar dan kebal penyakit (Zat Pengatur).',
          'Tidak ada satu jenis makanan pun yang memuat seluruh zat gizi lengkap seorang diri! Karena itulah pedoman "Isi Piringku" mengajak kita makan beraneka ragam: ⅓ piring makanan pokok (nasi/jagung/kentang), ⅓ piring sayuran, ⅙ piring lauk berprotein (ikan/telur/tempe/tahu), ⅙ piring buah-buahan, ditambah cukup air putih.',
          "Bayangkan tubuhmu seperti sebuah rumah yang sedang dibangun sekaligus dipakai beraktivitas setiap hari: kamu memerlukan bahan bakar (karbohidrat & lemak), batu bata pembangun dinding (protein), serta penjaga kesehatan (vitamin, mineral, serat, dan air putih)."
        ],
        poin: [
          'Karbohidrat & Lemak = Zat Tenaga (sumber energi utama untuk belajar dan bermain).',
          'Protein (hewani & nabati) = Zat Pembangun (membangun otot, sel baru, dan membantu pertumbuhan).',
          'Vitamin, Mineral & Air = Zat Pengatur (menjaga daya tahan tubuh, tulang kuat, dan melancarkan metabolisme).'
        ],
        tabel: {
          headers: ['Zat Gizi', 'Fungsi Utama', 'Contoh Makanan'],
          rows: [
            ['Karbohidrat', 'Sumber tenaga cepat', 'Nasi, roti gandum, ubi, jagung, kentang'],
            ['Protein', 'Pertumbuhan & perbaikan sel rusak', 'Ikan, telur, ayam, tahu, tempe, kacang'],
            ['Lemak Sehat', 'Cadangan energi & pelarut vitamin A,D,E,K', 'Alpukat, kacang-kacangan, minyak ikan'],
            ['Vitamin & Mineral', 'Daya tahan tubuh, kesehatan mata & tulang', 'Wortel (Vit A), jeruk (Vit C), susu/teri (Kalsium)'],
            ['Serat & Air', 'Melancarkan pencernaan & menjaga suhu tubuh', 'Bayam, pepaya, apel, 6–8 gelas air putih'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Mengingat Fungsi Vitamin Penting & Empat Pilar Gizi Seimbang',
        isi: [
          'Selain komposisi piring, gizi seimbang berdiri di atas 4 pilar: makan beraneka ragam, perilaku hidup bersih, aktif berolahraga, dan memantau berat badan secara teratur.'
        ],
        poin: [
          'Vitamin A → menjaga kesehatan mata (wortel, pepaya); Vitamin C → menjaga gusi & daya tahan (jeruk, jambu biji).',
          'Vitamin D + Kalsium → menguatkan tulang dan gigi (sinar matahari pagi, ikan, susu).',
          'Zat besi (bayam, hati, daging) → mencegah anemia (kurang darah) agar tidak mudah pusing dan lemas.'
        ],
        rumus: [
          { label: 'Porsi Isi Piringku', teks: '½ Piring (Sayur ⅓ + Buah ⅙)  +  ½ Piring (Makanan Pokok ⅓ + Lauk ⅙)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Menyusun Bekal Sekolah Bergizi Seimbang',
        isi: [
          'Ayo evaluasi menu bekal makan siang agar seluruh kelompok gizi terpenuhi.'
        ],
        poin: [
          'Latihan pikir: Jika seseorang hanya makan mi instan + nasi putih saja, zat gizi yang berlebih adalah karbohidrat, sedangkan protein, serat, dan vitaminnya sangat kurang!'
        ],
        contohAnalog: {
          tanya: 'Menu makan siang Bima terdiri atas nasi merah, ikan kembung goreng, tumis bayam wortel, dan potongan buah pepaya serta air putih. Identifikasi fungsi tiap makanan dalam menu tersebut!',
          langkah: [
            'Nasi merah = sumber karbohidrat (zat tenaga) dan serat.',
            'Ikan kembung = sumber protein hewani dan lemak sehat (zat pembangun sel).',
            'Tumis bayam wortel & buah pepaya = sumber vitamin A, C, zat besi, dan serat (zat pengatur & pelancar pencernaan).',
            'Air putih = membantu melarutkan zat gizi dan mencegah dehidrasi.'
          ],
          hasil: 'Menu Bima sudah memenuhi keempat kelompok Isi Piringku secara seimbang.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Waspadai Gula, Garam & Lemak Berlebih pada Jajanan Kemasan',
        isi: [
          'Makanan yang rasanya sangat gurih atau terlalu manis sering kali rendah serat dan vitamin.'
        ],
        poin: [
          'Terlalu banyak minuman manis kemasan dapat memicu kerusakan gigi dan kelebihan berat badan.',
          'Membiasakan sarapan bergizi sebelum sekolah membantu otak lebih fokus dan tidak mudah mengantuk di kelas.',
          "Minum air putih matang 6–8 gelas per hari tidak dapat digantikan oleh teh kemasan manis atau minuman bersoda, karena gula berlebih justru membuat tubuh cepat haus kembali."
        ],
      },
    ],
    ringkasCepat: [
      'Zat gizi dibagi menjadi zat tenaga (karbohidrat, lemak), pembangun (protein), dan pengatur (vitamin, mineral, air).',
      'Pedoman Isi Piringku: separuh piring sayur & buah, separuh lagi makanan pokok & lauk pauk.',
      'Protein nabati (tahu, tempe, kacang) sama pentingnya dengan protein hewani (ikan, telur, daging).',
      'Lengkapi pola makan sehat dengan air putih cukup, cuci tangan, dan gerak aktif setiap hari.'
    ],
  },
  'ipas-1b-sistem-pencernaan': {
    id: 'ipas-1b-sistem-pencernaan',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Sistem Pencernaan Manusia: Organ, Mekanis & Kimiawi',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 1 },
    labRef: 'sd-cerna',
    keywords: ['sistem pencernaan', 'mulut amilase', 'kerongkongan peristaltik', 'lambung pepsin hcl', 'usus halus penyerapan', 'usus besar', 'pencernaan mekanis kimiawi'],
    visual: {
      svg: V220A.svgFlowSteps('Perjalanan Makanan Sepanjang Saluran Pencernaan Manusia', [
        { head: 'Mulut', line1: 'Gigi (mekanis)', line2: 'Amilase (kimiawi)', line3: 'Pati → Gula' },
        { head: 'Kerongkongan', line1: 'Gerak peristaltik', line2: 'Meremas turun', line3: 'Ke lambung' },
        { head: 'Lambung', line1: 'Asam HCl & Enzim', line2: 'Pepsin → protein', line3: 'Bunuh kuman' },
        { head: 'Usus Halus', line1: 'Cerna tuntas +', line2: 'SERAP sari gizi', line3: 'Lewat jonjot vili' },
        { head: 'Usus Besar', line1: 'Serap AIR sisa', line2: 'Bentuk feses', line3: 'Keluar via anus' },
      ], 'Ingat perbedaan kunci: Usus HALUS menyerap SARI MAKANAN · Usus BESAR menyerap AIR'),
      caption: 'Lima stasiun utama mengubah sepotong roti menjadi sari makanan yang siap masuk ke darah.',
      alt: 'Diagram alur 5 tahap saluran pencernaan: Mulut, Kerongkongan, Lambung, Usus Halus, dan Usus Besar.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dua Cara Tubuh Memecah Makanan: Mekanis & Kimiawi',
        isi: [
          'Sepotong nasi dan ayam goreng terlalu besar untuk masuk langsung ke pembuluh darah. Sistem pencernaan bekerja seperti pabrik pengolahan super canggih sepanjang ±9 meter yang memecah makanan menjadi molekul super kecil agar bisa diserap sel tubuh.',
          'Proses pemecahan berjalan lewat DUA cara: (1) PENCERNAAN MEKANIS (menghancurkan ukuran makanan secara fisik—seperti gigi mengunyah di mulut dan otot lambung mengaduk), serta (2) PENCERNAAN KIMIAWI (mengubah susunan zat memakai bantuan ENZIM dan asam lambung).',
          'Cobalah mengunyah nasi putih perlahan 20 kali—lama-lama terasa agak manis! Itu bukti nyata enzim AMILASE (ptialin) di air liur sedang mengubah zat tepung (amilum) menjadi gula sederhana langsung di mulutmu!'
        ],
        poin: [
          'Kerongkongan (esofagus) mendorong makanan turun dengan gerakan meremas otomatis bernama GERAK PERISTALTIK (tidak bergantung gravitasi).',
          'Lambung menghasilkan HCl (membunuh kuman & mengasamkan makanan), Pepsin (memecah protein jadi pepton), dan Renin (mengendapkan protein susu).',
          'Usus halus dibantu cairan empedu dari HATI (mengemulsikan lemak) dan enzim dari PANKREAS, lalu sari makanan diserap dinding berlipat (vili) ke darah.',
          'Usus besar menyerap sisa air dan dibantu bakteri baik E. coli untuk membusukkan sisa makanan menjadi feses.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Organ, Enzim Penting & Tugas Spesifiknya',
        isi: [
          'Hafalkan pasangan organ dan enzim utamanya melalui tabel ringkas ini.'
        ],
        tabel: {
          headers: ['Organ', 'Proses Mekanis', 'Proses Kimiawi / Fungsi Kunci'],
          rows: [
            ['Mulut', 'Gigi mengunyah, lidah mengaduk', 'Enzim Amilase (ptialin): amilum → gula (maltosa)'],
            ['Kerongkongan', 'Gerak peristaltik meremas', 'Menyalurkan bolus ke lambung (tidak ada enzim)'],
            ['Lambung', 'Otot dinding lambung mengaduk', 'HCl (bunuh kuman), Pepsin (protein → pepton), Renin'],
            ['Usus Halus', 'Gerak segmentasi & peristaltik', 'Enzim pankreas + empedu (lemak) + PENYERAPAN SARI GIZI'],
            ['Usus Besar', 'Mendorong sisa ke rektum', 'PENYERAPAN AIR + pembusukan oleh bakteri E. coli'],
          ],
        },
        poin: [
          'Hati (menghasilkan empedu) dan Pankreas (menghasilkan amilase, tripsin, lipase) adalah KELENJAR PENCERNAAN—makanan tidak lewat di dalamnya, tetapi cairannya dialirkan ke usus 12 jari.'
        ],
        rumus: [
          { label: 'Urutan Saluran', teks: 'Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Anus' },
          { label: 'Fokus Serapan', teks: 'Usus HALUS serap sari makanan (vili)  ·  Usus BESAR serap air' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menjaga Kesehatan Pencernaan & Latihan Pikir',
        isi: [
          'Mengunyah makanan dengan tenang, makan teratur, mencuci tangan, dan cukup sayur-buah (serat) mencegah gangguan seperti maag, diare, dan sembelit (konstipasi).'
        ],
        poin: [
          'Latihan pikir: saat seseorang kurang makan serat (sayur/buah) dan kurang minum air, usus besar menyerap terlalu banyak air dari sisa makanan sehingga feses keras—gangguan apakah itu? Sembelit (konstipasi)!',
          'Latihan pikir: mengapa makan tidak teratur dan terlalu pedas memicu sakit maag? Karena asam lambung (HCl) mengiritasi dinding lambung yang kosong.'
        ],
        contohAnalog: {
          tanya: 'Seorang siswa menyantap sebutir telur rebus yang kaya protein. Di organ manakah protein mulai dipecah secara kimiawi oleh enzim, dan di organ manakah sari protein tersebut akhirnya diserap masuk ke peredaran darah?',
          langkah: [
            'Di mulut hanya ada enzim amilase yang memecah zat tepung (karbohidrat), bukan protein.',
            'Protein PERTAMA KALI dipecah secara kimiawi di LAMBUNG oleh enzim PEPSIN menjadi pepton (dibantu suasana asam HCl).',
            'Selanjutnya pemecahan protein dituntaskan di USUS HALUS (enzim tripsin) lalu seluruh sari makanan diserap masuk ke pembuluh darah melalui vili usus halus.'
          ],
          hasil: 'Protein mulai dicerna secara kimiawi di lambung (enzim pepsin) dan diserap ke darah di usus halus.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Kerongkongan vs Tenggorokan dan Usus Halus vs Besar!',
        isi: [
          'Tiga kekeliruan ini adalah jebakan paling sering pada soal pencernaan SD dan SMP.'
        ],
        poin: [
          'KERONGKONGAN (esofagus) = saluran MAKANAN; TENGGOROKAN (trakea) = saluran UDARA pernapasan! Jangan terbalik.',
          'Penyerapan sari makanan terjadi di USUS HALUS, sedangkan USUS BESAR hanya menyerap sisa AIR dan garam mineral.',
          'Makanan TIDAK masuk ke dalam hati atau pankreas—keduanya hanya mengirim cairan empedu dan enzim ke usus halus.'
        ],
      },
    ],
    ringkasCepat: [
      'Urutan saluran pencernaan: Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Anus.',
      'Pencernaan mekanis menghancurkan fisik (gigi, peristaltik); kimiawi memakai enzim (amilase di mulut, pepsin & HCl di lambung).',
      'Usus halus menyelesaikan pencernaan (dibantu empedu hati & enzim pankreas) serta menyerap sari makanan; usus besar menyerap air.',
      'Bedakan kerongkongan (makanan) dengan tenggorokan (udara), dan cegah sembelit dengan serat serta air cukup.'
    ],
  },
  'ipas-1c-sistem-pernapasan': {
    id: 'ipas-1c-sistem-pernapasan',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Sistem Pernapasan Manusia, Alveolus & Diafragma',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 1 },
    labRef: 'sd-napas',
    keywords: ['sistem pernapasan', 'alveolus', 'diafragma', 'trakea tenggorokan', 'bronkus bronkiolus', 'pertukaran oksigen', 'pernapasan perut', 'pernapasan dada'],
    visual: {
      svg: V220A.svgFlowSteps('Alur Masuknya Udara Pernapasan hingga Pertukaran Gas di Alveolus', [
        { head: 'Hidung', line1: 'Saring debu (bulu)', line2: 'Hangatkan &', line3: 'Lembapkan udara' },
        { head: 'Faring–Laring', line1: 'Persimpangan &', line2: 'Kotak suara', line3: 'Katup epiglotis' },
        { head: 'Trakea', line1: 'Tenggorokan', line2: 'Cincin tulang rawan', line3: 'Silia sapu debu' },
        { head: 'Bronkus', line1: 'Cabang ke paru', line2: 'Kanan & kiri →', line3: 'Bronkiolus halus' },
        { head: 'Alveolus', line1: 'Gelembung tipis', line2: 'O₂ masuk darah', line3: 'CO₂ keluar napas' },
      ], 'Saat menarik napas (inspirasi): Diafragma BERKONTRAKSI (mendatar turun) → rongga dada membesar → udara masuk!'),
      caption: 'Udara disaring dan dihangatkan di hidung sebelum mencapai jutaan gelembung alveolus di paru-paru.',
      alt: 'Diagram 5 tahap aliran udara pernapasan dari Hidung, Faring-Laring, Trakea, Bronkus, sampai pertukaran O2 dan CO2 di Alveolus.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Bernapas Lewat Hidung & Apa yang Terjadi di Alveolus?',
        isi: [
          'Setiap detik tanpa kamu sadari, tubuhmu menghirup udara kaya OKSIGEN (O₂) yang dibutuhkan sel untuk membakar sari makanan menjadi energi, lalu mengembuskan KARBON DIOKSIDA (CO₂) dan uap air sebagai gas sisa. Coba hembuskan napas ke cermin—embun yang muncul membuktikan napas kita mengeluarkan uap air!',
          'Bernapas lewat HIDUNG jauh lebih sehat daripada lewat mulut karena hidung memiliki tiga alat otomatis: (1) rambut hidung menyaring debu kasar, (2) selaput lendir menangkap kuman & melembapkan udara, serta (3) pembuluh darah kapiler menghangatkan udara dingin.',
          'Di ujung cabang paru-paru terdapat jutaan gelembung mikroskopis berdinding sangat tipis bernama ALVEOLUS yang dikelilingi kapiler darah. Di sinilah "tukar guling" gas berlangsung: O₂ berpindah masuk ke darah, sedangkan CO₂ keluar untuk diembuskan!'
        ],
        poin: [
          'Urutan jalan napas: Hidung → Faring → Laring → Trakea (tenggorokan) → Bronkus → Bronkiolus → Alveolus.',
          'Katup epiglotis di pangkal tenggorokan otomatis menutup saat kita menelan makanan agar tidak tersedak.',
          'Pernapasan DADA digerakkan oleh otot antartulang rusuk; pernapasan PERUT digerakkan oleh otot sekat rongga dada bernama DIAFRAGMA.',
          'Alat pernapasan hewan berbeda-beda: ikan (insang), serangga (trakea), cacing tanah (kulit basah), burung (paru-paru + pundi udara), katak dewasa (paru-paru + kulit).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Mekanisme Menarik Napas (Inspirasi) vs Mengembuskan Napas (Ekspirasi)',
        isi: [
          'Udara selalu mengalir dari tekanan TINGGI ke tekanan RENDAH. Perhatikan bagaimana gerakan otot rusuk dan diafragma mengubah ruang paru-paru.'
        ],
        tabel: {
          headers: ['Tahap Napas', 'Otot Rusuk / Diafragma', 'Volume Rongga Dada', 'Tekanan & Arah Udara'],
          rows: [
            ['Inspirasi (Tarik Napas)', 'Berkontraksi (rusuk naik, diafragma MENDATAR)', 'MEMBESAR', 'Tekanan turun → Udara MASUK ke paru'],
            ['Ekspirasi (Embus Napas)', 'Berelaksasi (rusuk turun, diafragma MELENGKUNG naik)', 'MENGECIL', 'Tekanan naik → Udara KELUAR dari paru'],
          ],
        },
        poin: [
          'Saat berlari cepat, frekuensi napas meningkat karena sel otot butuh lebih banyak O₂ untuk menghasilkan energi ekstra.'
        ],
        rumus: [
          { label: 'Pertukaran Alveolus', teks: 'O₂ (udara paru) → Darah   ·   CO₂ (darah) → Diembuskan keluar' },
          { label: 'Kunci Diafragma', teks: 'Tarik napas = Kontraksi (DATAR)  ·  Embus napas = Relaksasi (LENGKUNG)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menjaga Kesehatan Paru-Paru & Latihan Pikir',
        isi: [
          'Asap rokok, debu jalanan, dan polusi kendaraan merusak silia (rambut getar pembersih) di trakea serta mengganggu elastisitas alveolus.'
        ],
        poin: [
          'Latihan pikir: mengapa kita sering tersedak jika makan sambil tertawa atau berbicara? Karena katup epiglotis terbuka untuk aliran udara suara tepat saat makanan lewat, sehingga makanan nyasar ke tenggorokan!',
          'Latihan pikir hewan: mengapa kulit cacing tanah selalu lembap dan berlendir? Karena oksigen harus larut dulu di permukaan kulit basahnya agar bisa masuk ke pembuluh darah.'
        ],
        contohAnalog: {
          tanya: 'Pada model paru-paru botol plastik dengan membran karet di bagian bawah sebagai diafragma, apa yang terjadi pada dua balon kecil di dalam botol ketika membran karet ditarik ke bawah (mendatar)?',
          langkah: [
            'Menarik membran karet ke bawah meniru DIAFRAGMA yang BERKONTRAKSI (mendatar) saat menarik napas.',
            'Ruang (volume) di dalam botol membesar, sehingga tekanan udara di dalam botol menjadi lebih rendah daripada udara luar.',
            'Akibat perbedaan tekanan, udara luar mengalir masuk melalui sedotan (trakea) dan membuat kedua balon (paru-paru) MENGEMBANG.'
          ],
          hasil: 'Kedua balon di dalam botol mengembang, meniru proses inspirasi (menarik napas) pada pernapasan perut.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Terbalik Arah Diafragma Saat Menarik Napas!',
        isi: [
          'Banyak siswa mengira saat menarik napas diafragma melengkung ke atas, padahal justru sebaliknya.'
        ],
        poin: [
          'Saat MENARIK napas, rongga dada harus LEBIH LUAS—jadi diafragma turun/MENDATAR (berkontraksi), BUKAN naik melengkung!',
          'Pertukaran O₂ dan CO₂ terjadi di ALVEOLUS, bukan di trakea atau bronkus.',
          'Udara yang kita embuskan BUKAN 100% CO₂—ia mengandung lebih banyak CO₂ dan uap air daripada udara yang dihirup, tetapi tetap masih ada nitrogen dan sisa oksigen.'
        ],
      },
    ],
    ringkasCepat: [
      'Alur udara: Hidung (saring, hangat, lembap) → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus.',
      'Alveolus adalah tempat pertukaran oksigen (O₂ masuk ke darah) dan karbon dioksida (CO₂ keluar dari darah).',
      'Menarik napas (inspirasi): diafragma kontraksi mendatar → dada membesar → tekanan turun → udara masuk.',
      'Jaga kesehatan paru dengan menghindari asap rokok, memakai masker di tempat berdebu, dan rajin berolahraga.'
    ],
  },
  'ipas-2a-gaya-gerak': {
    id: 'ipas-2a-gaya-gerak',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Gaya & Pengaruhnya terhadap Gerak Benda',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 2 },
    labRef: 'sd-gravitasi',
    keywords: ['gaya', 'gaya gesek', 'gaya gravitasi', 'gaya otot', 'gaya pegas', 'dorongan tarikan', 'pengaruh gaya', 'gerak benda'],
    visual: {
      svg: V220A.svgCompareCards('Lima Pengaruh Gaya (Dorongan / Tarikan) pada Benda', [
        { badge: 'Diam → Gerak', head: 'Menggerakkan Benda', line1: 'Menendang bola diam atau mendorong meja', line2: 'Gaya otot memulai gerakan benda' },
        { badge: 'Gerak → Diam', head: 'Menghentikan Benda', line1: 'Menekan rem sepeda & kiper menangkap bola', line2: 'Gaya gesek rem melawan arah laju roda' },
        { badge: 'Ubah Arah/Laju', head: 'Membelokkan & Ubah Laju', line1: 'Memukul kok bulu tangkis atau mengayuh lebih cepat', line2: 'Arah gerak berubah mengikuti arah dorongan' },
        { badge: 'Ubah Bentuk', head: 'Mengubah Bentuk Benda', line1: 'Membentuk plastisin, meremas kaleng, menekan per', line2: 'Gaya pegas mengembalikan bentuk benda elastis' },
      ], 'Satuan gaya adalah Newton (N), diukur dengan alat neraca pegas (dinamometer)'),
      caption: 'Gaya tidak dapat dilihat langsung wujudnya, tetapi kita bisa mengamati pengaruh nyatanya pada benda.',
      alt: 'Empat kartu pengaruh gaya terhadap benda: menggerakkan, menghentikan, mengubah arah dan kecepatan, serta mengubah bentuk.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Gaya dan Mengapa Gaya Gesek Bisa Menguntungkan Sekaligus Merugikan?',
        isi: [
          'Setiap kali kamu mendorong pintu, menarik tas roda, melempar bola, atau meremas spons, kamu sedang memberikan GAYA—yaitu tarikan atau dorongan yang dapat mengubah gerak maupun bentuk benda.',
          'Di sekitar kita bekerja berbagai jenis gaya: gaya OTOT (tenaga makhluk hidup), gaya GESEK (terjadi saat dua permukaan bersentuhan dan SELALU menghambat gerak), gaya GRAVITASI (tarikan Bumi ke arah pusat Bumi sehingga benda jatuh ke bawah), gaya PEGAS (pada karet ketapel & per), serta gaya magnet dan listrik statis.',
          'Gaya gesek sering dianggap pengganggu, padahal tanpa gaya gesek kita akan terpeleset terus-menerus dan sepeda tidak bisa direm! Karena itu manusia sengaja MEMPERBESAR gaya gesek pada ban dan sol sepatu (dibuat beralur), dan sengaja MEMPERKECIL gaya gesek pada rantai sepeda dan engsel pintu (diberi oli/pelumas atau dipasang roda).'
        ],
        poin: [
          'Permukaan KASAR → gaya gesek BESAR (benda lambat bergerak, tidak licin).',
          'Permukaan LICIN / diberi pelumas / diberi roda → gaya gesek KECIL (benda meluncur mudah).',
          'Gaya gravitasi menarik semua benda ke bawah; parasut memperlambat jatuh bukan karena menghilangkan gravitasi, melainkan karena hambatan udara (gesekan udara) yang sangat luas!',
          'Gaya pegas muncul saat benda elastis (karet, busur panah, pegas) diregangkan atau ditekan.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Jenis Gaya Sehari-Hari & Cara Mengatur Gaya Gesek',
        isi: [
          'Kenali jenis gaya beserta contoh nyata dan cara mengatur besar kecilnya gaya gesek.'
        ],
        tabel: {
          headers: ['Jenis Gaya', 'Penyebab', 'Contoh Sehari-Hari'],
          rows: [
            ['Gaya Otot', 'Kontraksi otot manusia/hewan', 'Mengangkat buku, mengayuh sepeda, kuda menarik delman'],
            ['Gaya Gesek', 'Sentuhan 2 permukaan benda', 'Rem sepeda, alas sepatu beralur, kotak diseret di karpet'],
            ['Gaya Gravitasi', 'Tarikan massa Bumi', 'Buah jatuh dari pohon, air mengalir ke tempat rendah'],
            ['Gaya Pegas', 'Sifat elastis bahan lentur', 'Ketapel, busur panah, trampolin, sokbreker motor'],
            ['Gaya Listrik Statis', 'Muatan listrik pada benda digosok', 'Penggaris plastik digosok rambut menarik potongan kertas'],
          ],
        },
        poin: [
          'Cara memperbesar gesekan: membuat alur pada ban, memakai pul pada sepatu bola, menambah tekstur kasar.',
          'Cara memperkecil gesekan: memberi oli/pelumas, memasang roda atau bantalan peluru (bearing), menghaluskan permukaan.'
        ],
        rumus: [
          { label: 'Satuan & Alat Ukur', teks: 'Satuan gaya = Newton (N)  ·  Alat ukur = Dinamometer (neraca pegas)' },
          { label: 'Arah Gaya Gesek', teks: 'SELALU berlawanan dengan arah gerak (atau kecenderungan gerak) benda' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Desain Sepatu & Ketapel + Latihan Pikir',
        isi: [
          'Perancang kendaraan balap membuat bentuk mobil melandai (aerodinamis) untuk memperkecil gaya gesek udara, sekaligus memakai ban khusus agar cengkeraman gesek di aspal tetap kuat saat menikung.'
        ],
        poin: [
          'Latihan pikir: saat kamu melempar bola ke atas, bola melambat lalu berhenti sejenak dan jatuh kembali ke tangan—gaya apakah yang menariknya turun? Gaya gravitasi Bumi!',
          'Latihan pikir: mengapa mendorong lemari berat di lantai keramik licin jauh lebih ringan daripada di karpet tebal? Karena permukaan keramik lebih halus sehingga gaya geseknya jauh lebih kecil.'
        ],
        contohAnalog: {
          tanya: 'Ban sepeda yang sudah gundul (halus) terasa sangat licin saat direm di jalan basah, sehingga bengkel menggantinya dengan ban baru yang beralur dalam. Jelaskan alasan fisika di balik penggantian ban tersebut!',
          langkah: [
            'Saat sepeda melaju di jalan basah, lapisan air memperkecil gaya gesek antara ban dan aspal.',
            'Ban gundul memiliki permukaan halus sehingga gaya geseknya terlalu kecil untuk menahan laju roda.',
            'Alur dalam pada ban baru memperkasar kontak permukaan dan menyalurkan air keluar, sehingga GAYA GESEK membesar.',
            'Dengan gaya gesek cukup besar, sepeda dapat mengerem pakem dan tidak mudah tergelincir.'
          ],
          hasil: 'Ban beralur memperbesar gaya gesek terhadap jalan sehingga sepeda tidak licin dan aman direm.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Gaya Gesek Tidak Selalu Merugikan & Gravitasi Tetap Bekerja pada Parasut!',
        isi: [
          'Luruskan dua miskonsepsi umum ini agar pemahaman gaya makin tajam.'
        ],
        poin: [
          'JANGAN mengira gaya gesek selalu buruk! Tanpa gaya gesek, kita tidak bisa berjalan, menulis dengan pensil, menyalakan korek api, atau mengerem mobil.',
          'Benda berat dan ringan di ruang hampa jatuh bersamaan; kertas datar jatuh lebih lambat daripada kertas diremas HANYA karena gesekan udaranya lebih besar, bukan karena gravitasinya hilang.',
          'Gaya pegas hanya terjadi pada benda elastis—plastisin yang penyok dan tidak kembali lagi adalah perubahan bentuk plastis, bukan gaya pegas.'
        ],
      },
    ],
    ringkasCepat: [
      'Gaya adalah tarikan atau dorongan (satuan Newton) yang mengubah gerak, arah, kecepatan, atau bentuk benda.',
      'Jenis gaya utama: otot, gesek, gravitasi, pegas, magnet, dan listrik.',
      'Gaya gesek selalu berlawanan arah gerak; diperbesar lewat alur/permukaan kasar dan diperkecil lewat roda/pelumas.',
      'Gaya gravitasi menarik semua benda ke pusat Bumi; hambatan udara memperlambat benda berpenampang lebar.'
    ],
  },
  'ipas-2b-energi-perubahan': {
    id: 'ipas-2b-energi-perubahan',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Bentuk Energi, Perubahan Energi & Energi Alternatif',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 2 },
    labRef: 'sd-listrik',
    keywords: ['bentuk energi', 'perubahan energi', 'transformasi energi', 'energi alternatif', 'energi terbarukan', 'panel surya', 'energi kimia', 'hemat energi'],
    visual: {
      svg: V220A.svgFlowSteps('Contoh Rantai Perubahan Bentuk Energi di Sekitar Kita', [
        { head: 'Senter', line1: 'Kimia (baterai)', line2: '→ Listrik', line3: '→ Cahaya + Panas' },
        { head: 'Kipas Angin', line1: 'Listrik (PLN)', line2: '→ Motor putar', line3: '→ Energi Gerak' },
        { head: 'Panel Surya', line1: 'Cahaya Matahari', line2: '→ Sel surya', line3: '→ Energi Listrik' },
        { head: 'Tubuh Kita', line1: 'Kimia (makanan)', line2: '→ Sel otot', line3: '→ Gerak + Panas' },
      ], 'Hukum Kekekalan Energi: Energi tidak dapat diciptakan atau dimusnahkan, hanya BERUBAH BENTUK!'),
      caption: 'Semua alat rumah tangga bekerja dengan mengubah satu bentuk energi menjadi bentuk energi lain yang kita butuhkan.',
      alt: 'Empat kotak transformasi energi: senter, kipas angin, panel surya, dan tubuh manusia.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Energi Tidak Pernah Hilang—Ia Hanya Berganti Wujud!',
        isi: [
          'Energi adalah kemampuan untuk melakukan usaha atau kerja. Tanpa energi, kipas tidak berputar, lampu tidak menyala, dan tubuh kita pun lemas tidak sanggup berlari. Matahari adalah sumber energi panas dan cahaya terbesar di Bumi.',
          'Rahasia besar alam semesta adalah Hukum Kekekalan Energi: energi tidak bisa muncul dari ketiadaan dan tidak bisa lenyap begitu saja, ia selalu BERUBAH BENTUK (transformasi energi). Contohnya, saat menyetrika baju, energi listrik berubah menjadi energi panas; saat menyalakan radio, energi listrik berubah menjadi energi bunyi.',
          'Bahan bakar fosil (bensin, batu bara, gas alam) jumlahnya terbatas dan menghasilkan polusi. Oleh karena itu, manusia mengembangkan ENERGI ALTERNATIF (terbarukan) yang bersih dan tidak cepat habis: tenaga surya (panel surya), angin (kincir PLTB), air (PLTA), panas bumi (geotermal), dan biomassa/biogas.'
        ],
        poin: [
          'Bentuk energi utama: panas (termal), cahaya, gerak (kinetik), potensial, bunyi, listrik, dan kimia (makanan, baterai, bensin).',
          'Energi tak terbarukan (fosil): minyak bumi, batu bara, gas alam — butuh jutaan tahun untuk terbentuk kembali.',
          'Energi terbarukan (alternatif): matahari, angin, aliran air, panas bumi, biomassa — ramah lingkungan dan terus tersedia.',
          'Menghemat energi di rumah (mematikan lampu & keran tak dipakai, memaksimalkan ventilasi siang hari) mengurangi polusi sekaligus tagihan listrik.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Transformasi Energi Alat Rumah Tangga & Pembangkit Listrik',
        isi: [
          'Identifikasi energi MASUK (sumbernya) dan energi KELUAR (hasil utamanya) pada setiap alat berikut.'
        ],
        tabel: {
          headers: ['Alat / Pembangkit', 'Energi Masuk (Awal)', 'Energi Keluar (Utama)'],
          rows: [
            ['Setrika, penanak nasi, oven', 'Energi Listrik', 'Energi Panas'],
            ['Blender, kipas, mesin cuci', 'Energi Listrik', 'Energi Gerak'],
            ['Lampu LED, televisi', 'Energi Listrik', 'Energi Cahaya (+ Bunyi pada TV)'],
            ['Kompor gas / Mobil bensin', 'Energi Kimia (gas/bensin)', 'Energi Panas / Energi Gerak'],
            ['PLTA / PLTB (Air / Angin)', 'Energi Gerak (air/angin)', 'Energi Listrik (via turbin & generator)'],
            ['Panel Surya (PLTS)', 'Energi Cahaya Matahari', 'Energi Listrik'],
          ],
        },
        poin: [
          'Pada televisi dan ponsel, energi listrik berubah menjadi cahaya, bunyi, dan sedikit panas.'
        ],
        rumus: [
          { label: 'Pola Pembacaan', teks: 'Energi Sumber (Awal)  →  [Alat Pengubah]  →  Energi Hasil (Manfaat)' },
          { label: 'Prinsip Generator', teks: 'Turbin berputar (Energi Gerak)  →  Generator  →  Energi Listrik' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan PLTA, Biogas & Latihan Pikir',
        isi: [
          'Di desa peternakan sapi, kotoran ternak dapat difermentasi dalam tangki tertutup menghasilkan gas metana (biogas)—energi kimia alternatif ramah lingkungan untuk menyalakan kompor masak!'
        ],
        poin: [
          'Latihan pikir: saat kamu menggosok kedua telapak tangan dengan cepat di pagi yang dingin, tangan menjadi hangat. Perubahan energi apa itu? Energi gerak → energi panas!',
          'Latihan pikir: pada jam dinding baterai, perubahan energinya adalah energi kimia (baterai) → listrik → gerak (jarum jam).'
        ],
        contohAnalog: {
          tanya: 'Di atap sekolah dipasang panel surya untuk menyalakan lampu taman di malam hari dengan bantuan aki penyimpanan. Urutkan perubahan energi dari siang hingga lampu taman menyala di malam hari!',
          langkah: [
            'Pada siang hari, panel surya menangkap energi CAHAYA MATAHARI lalu mengubahnya menjadi energi LISTRIK.',
            'Listrik disimpan di dalam aki dalam bentuk energi KIMIA.',
            'Saat malam hari sakelar menyala, energi KIMIA di aki diubah kembali menjadi energi LISTRIK.',
            'Lampu taman mengubah energi LISTRIK tersebut menjadi energi CAHAYA (dan sedikit panas).'
          ],
          hasil: 'Cahaya matahari → listrik → kimia (aki) → listrik → cahaya.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Sumber Energi pada Baterai vs Stopkontak!',
        isi: [
          'Kesalahan kecil ini sering muncul saat menentukan energi awal sebuah alat elektronik.'
        ],
        poin: [
          'Alat bertenaga BATERAI (senter, mainan remote, jam dinding) energi awalnya adalah ENERGI KIMIA (di dalam baterai), baru berubah jadi listrik → cahaya/gerak.',
          'Alat yang dicolokkan langsung ke stopkontak PLN (setrika, kipas dinding) energi awalnya langsung ENERGI LISTRIK.',
          'Panel surya memanfaatkan energi CAHAYA matahari (efek fotovoltaik), bukan sekadar panasnya.'
        ],
      },
    ],
    ringkasCepat: [
      'Energi tidak dapat diciptakan atau dimusnahkan, hanya berubah dari satu bentuk ke bentuk lainnya.',
      'Kenali alat rumah tangga dari energi masuk → keluar (setrika: listrik → panas; blender: listrik → gerak; senter: kimia → listrik → cahaya).',
      'Energi alternatif terbarukan meliputi surya, angin, air, panas bumi, dan biomassa/biogas.',
      'Hemat energi setiap hari dengan mematikan perangkat tak terpakai dan memanfaatkan cahaya alami.'
    ],
  },
  'ipas-2c-sifat-magnet': {
    id: 'ipas-2c-sifat-magnet',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Sifat, Kutub, Medan & Cara Membuat Magnet',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 2 },
    labRef: 'sd-magnet',
    keywords: ['magnet', 'kutub utara', 'kutub selatan', 'tarik menarik', 'tolak menolak', 'feromagnetik', 'membuat magnet', 'kompas'],
    visual: {
      svg: V220A.svgMagnetField('Aturan Interaksi Kutub Magnet (Berbeda Tarik-Menarik · Senama Tolak-Menolak)'),
      caption: 'Gaya magnet terkuat berada di kedua ujung kutubnya (Utara dan Selatan).',
      alt: 'Diagram dua kotak memperlihatkan magnet kutub berbeda (S-U) saling tarik-menarik dan kutub senama (U-U) saling tolak-menolak.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Magnet Menarik Besi Tetapi Tidak Menarik Plastik atau Emas?',
        isi: [
          'Magnet adalah benda yang memiliki kemampuan menarik logam tertentu (benda MAGNETIK) berkat susunan magnet-magnet kecil (domain magnet) di dalamnya yang searah. Bahan yang ditarik sangat kuat disebut FEROMAGNETIK—cukup hafal empat logam utamanya: BESI, BAJA, NIKEL, dan KOBALT.',
          'Benda seperti kayu, plastik, karet, kaca, kertas, bahkan logam seperti aluminium, tembaga, dan emas TIDAK ditarik magnet (nonmagnetik / paramagnetik–diamagnetik lemah).',
          'Setiap magnet selalu punya DUA kutub tak terpisahkan: Kutub Utara (U/N) dan Kutub Selatan (S). Jika sebuah magnet batang dipatahkan menjadi dua, tiap patahan langsung membentuk kutub Utara dan Selatan baru! Gaya tarik magnet dapat menembus benda tipis nonmagnetik seperti kertas, kaca, dan plastik tipis.'
        ],
        poin: [
          'Kutub SENAMA (U–U atau S–S) saling TOLAK-MENOLAK; kutub BERBEDA (U–S) saling TARIK-MENARIK.',
          'Gaya magnet terkuat terletak di kedua KUTUB-nya, sedangkan bagian tengah batang magnet gaya tariknya paling lemah.',
          'Magnet yang digantung bebas selalu menunjuk arah Utara–Selatan Bumi (prinsip kerja KOMPAS!).',
          'Daerah di sekitar magnet yang masih dipengaruhi gaya magnet disebut MEDAN MAGNET (bisa dilihat memakai taburan serbuk besi).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tiga Cara Membuat Magnet Buatan & Cara Menghilangkan Sifat Magnet',
        isi: [
          'Sebatang paku besi biasa dapat diubah menjadi magnet lewat tiga cara praktis berikut.'
        ],
        tabel: {
          headers: ['Cara Membuat Magnet', 'Langkah Singkat', 'Sifat Kemagnetan'],
          rows: [
            ['1. Menggosok', 'Gosok paku dengan 1 kutub magnet SEARAH berulang (jangan bolak-balik!)', 'Ujung terakhir digosok jadi kutub BERLAWANAN dengan penggosok'],
            ['2. Induksi (Mendekatkan)', 'Dekatkan paku besi ke magnet kuat tanpa perlu menggosok', 'Sementara; ujung paku dekat U menjadi S'],
            ['3. Elektromagnet (Arus listrik)', 'Lilitkan kabel tembaga ke paku besi lalu sambung ke baterai (DC)', 'Sementara; makin banyak lilitan/baterai makin kuat; padam saat arus putus'],
          ],
        },
        poin: [
          'Tiga cara MENGHILANGKAN sifat magnet: (1) dipanaskan/dibakar hingga merah, (2) dipukul-pukul/dijatuhkan berulang, dan (3) dialiri arus listrik bolak-balik (AC).'
        ],
        rumus: [
          { label: '4 Logam Feromagnetik', teks: 'Besi · Baja · Nikel · Kobalt  (baja → magnet permanen; besi → sementara)' },
          { label: 'Pemanfaatan Magnet', teks: 'Kompas · Pintu kulkas · Bel listrik · Speaker · Motor listrik · Kereta Maglev' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Elektromagnet & Menentukan Kutub Gosokan + Latihan Pikir',
        isi: [
          'Di tempat daur ulang besi tua, derek raksasa memakai ELEKTROMAGNET agar dapat menghidupkan gaya tarik untuk mengangkat mobil besi, lalu mematikan arusnya supaya besi otomatis jatuh di tempat tujuan!'
        ],
        poin: [
          'Latihan pikir: mengapa peniti yang diletakkan di atas selembar kertas tetap ikut bergeser saat magnet digerakkan di bawah kertas? Karena gaya magnet dapat menembus penghalang tipis nonmagnetik.',
          'Latihan pikir: jika paku baja digosok searah terus-menerus, sifat magnetnya bertahan lebih lama daripada paku besi lunak.'
        ],
        contohAnalog: {
          tanya: 'Rian ingin membuat elektromagnet dari paku besi besar, kawat tembaga, dan baterai. Saat dicoba, paku hanya mampu mengangkat 3 klip kertas. Sebutkan dua cara mudah agar elektromagnet Rian dapat mengangkat lebih banyak klip kertas!',
          langkah: [
            'Ingat dua faktor utama penguat gaya magnet pada elektromagnet.',
            'Cara pertama: PERBANYAK jumlah lilitan kawat tembaga pada paku besi (semakin rapat dan banyak lilitannya, medan magnet makin kuat).',
            'Cara kedua: TAMBAH jumlah baterai (memperbesar arus listrik yang mengalir di kumparan).'
          ],
          hasil: 'Perbanyak jumlah lilitan kawat pada paku dan/atau tambah jumlah baterai agar arus listrik lebih besar.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menggosok Bolak-Balik & Tidak Semua Logam Ditarik Magnet!',
        isi: [
          'Tiga miskonsepsi berikut paling sering menjebak di ujian IPA SD dan SMP.'
        ],
        poin: [
          'TIDAK semua logam ditarik magnet! Aluminium (kaleng soda), tembaga (kabel), emas, dan perak TIDAK menempel pada magnet.',
          'Saat membuat magnet dengan cara menggosok, arah gosokan WAJIB SEARAH (angkat saat kembali)—menggosok bolak-balik justru mengacak magnet elementer sehingga gagal jadi magnet!',
          'Memotong magnet menjadi dua TIDAK menghasilkan kutub Utara sendirian—setiap potongan selalu punya U dan S baru.'
        ],
      },
    ],
    ringkasCepat: [
      'Kutub magnet senama tolak-menolak (U–U, S–S) dan kutub berbeda tarik-menarik (U–S); gaya terkuat ada di kedua kutub.',
      'Bahan feromagnetik (ditarik kuat): besi, baja, nikel, kobalt; kayu, plastik, aluminium, dan emas tidak ditarik magnet.',
      'Tiga cara membuat magnet: menggosok searah, induksi, dan elektromagnet (lilitan berarus DC).',
      'Sifat kemagnetan melemah/hilang bila dipanaskan, dipukul berulang, atau dialiri arus bolak-balik (AC).'
    ],
  },
  'ipas-3a-bagian-tumbuhan': {
    id: 'ipas-3a-bagian-tumbuhan',
    mapel: 'ipas',
    kelas: [3, 4, 5],
    judul: 'Bagian & Fungsi Organ Tumbuhan (Akar, Batang, Daun, Bunga)',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 3 },
    labRef: 'paud-tanaman',
    keywords: ['bagian tumbuhan', 'akar tunggang serabut', 'batang xilem floem', 'fungsi daun', 'bagian bunga', 'putik benang sari', 'biji buah'],
    visual: {
      svg: V220A.svgCompareCards('Empat Organ Utama Tumbuhan dan Perannya Masing-Masing', [
        { badge: '1. AKAR', head: 'Penyerap & Penopang', line1: 'Menyerap air & mineral + menambatkan tanaman', line2: 'Akar tunggang (mangga/dikotil) · Serabut (padi/monokotil)' },
        { badge: '2. BATANG', head: 'Jalan Raya Pengangkut', line1: 'XILEM angkut air dari akar → ke daun', line2: 'FLOEM edarkan hasil fotosintesis dari daun → seluruh tubuh' },
        { badge: '3. DAUN', head: 'Dapur Fotosintesis', line1: 'Memasak makanan (klorofil) + bernapas (stomata)', line2: 'Tulang daun: menyirip, menjari, sejajar, melengkung' },
        { badge: '4. BUNGA & BUAH', head: 'Alat Berkembang Biak', line1: 'Benang sari (jantan) + Putik (betina) → penyerbukan', line2: 'Buah melindungi biji sebagai calon tanaman baru' },
      ], 'Hafalan cepat pembuluh batang: Xilem = air (bawah ke atas) · Floem = Food/makanan (daun ke seluruh tubuh)'),
      caption: 'Akar, batang, daun, dan bunga bekerja seperti satu tim kompak agar tumbuhan bisa hidup dan berketurunan.',
      alt: 'Empat kartu fungsi organ tumbuhan: akar, batang (xilem dan floem), daun, serta bunga dan buah.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Analogi Kota Kecil pada Tubuh Tumbuhan',
        isi: [
          'Bayangkan sebatang pohon mangga seperti sebuah kota hidup: AKAR di bawah tanah adalah pipa penyedot air sekaligus fondasi kuat penahan badai. BATANG adalah jalan tol bertingkat yang menopang cabang dan mengalirkan barang ke atas dan ke bawah.',
          'Di dalam batang terdapat dua jalur khusus yang TIDAK boleh tertukar: pembuluh XILEM mengangkut air dan garam mineral dari akar naik ke daun, sedangkan pembuluh FLOEM mengedarkan sari makanan (glukosa hasil fotosintesis) dari daun ke seluruh bagian tumbuhan.',
          'DAUN adalah dapur tempat memasak makanan sekaligus tempat penguapan (transpirasi) lewat pori-pori kecil bernama stomata. Sementara BUNGA adalah alat perkembangbiakan berwarna indah agar serangga datang membantu penyerbukan hingga terbentuk BUAH dan BIJI.'
        ],
        poin: [
          'Akar tunggang (1 akar utama besar menghujam dalam): mangga, kacang, wortel (umumnya tumbuhan dikotil/biji berkeping dua).',
          'Akar serabut (halus menyebar seperti sapu): padi, jagung, kelapa, rumput (umumnya monokotil/biji berkeping satu).',
          'Beberapa tumbuhan menyimpan cadangan makanan di organ khusus: wortel & singkong (akar), kentang & tebu (batang), bayam (daun).',
          'Bagian bunga sempurna: kelopak (melindungi kuncup), mahkota (menarik serangga), benang sari (kelamin jantan, penghasil serbuk sari), dan putik (kelamin betina).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Perbedaan Ciri Tumbuhan Dikotil vs Monokotil',
        isi: [
          'Cukup melihat bentuk tulang daun atau akarnya, kamu bisa langsung menebak kelompok sebuah tumbuhan!'
        ],
        tabel: {
          headers: ['Organ', 'Monokotil (Biji 1 Keping)', 'Dikotil (Biji 2 Keping)'],
          rows: [
            ['Akar', 'Serabut', 'Tunggang'],
            ['Batang', 'Tidak bercabang, tanpa kambium', 'Bercabang, berkambium (bisa membesar)'],
            ['Tulang Daun', 'Sejajar atau melengkung', 'Menyirip atau menjari'],
            ['Contoh', 'Padi, jagung, kelapa, pisang', 'Mangga, jambu, kacang tanah, cabai'],
          ],
        },
        poin: [
          'Tulang daun menyirip (mangga, jambu), menjari (singkong, pepaya), sejajar (padi, jagung), melengkung (sirih, eceng gondok).'
        ],
        rumus: [
          { label: 'Pembuluh Batang', teks: 'Xilem: Akar → Daun (Air & Mineral)  ·  Floem: Daun → Seluruh Tubuh (Makanan)' },
          { label: 'Kelamin Bunga', teks: 'Benang Sari = Jantan (serbuk sari)  ·  Putik = Betina (bakal biji)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Percobaan Seledri Berwarna & Latihan Pikir',
        isi: [
          'Jika kamu merendam pangkal batang seledri putih ke dalam gelas berisi air pewarna makanan merah, dalam beberapa jam garis-garis merah naik sampai ke daun—itulah bukti langsung kerja pembuluh XILEM!'
        ],
        poin: [
          'Latihan pikir: mengapa pohon bakau di pantai berlumpur memiliki akar napas yang mencuat ke atas air? Karena tanah berlumpur miskin oksigen sehingga akar butuh mengambil oksigen langsung dari udara!',
          'Latihan pikir: kaktus di gurun mengubah daunnya menjadi DURI tajam agar penguapan air sangat kecil, sedangkan batangnya menebal hijau untuk menyimpan air dan berfotosintesis.'
        ],
        contohAnalog: {
          tanya: 'Dina menemukan tanaman liar di kebun berdaun tulang sejajar, berbatang tidak berkambium, dan berakar serabut. Termasuk kelompok monokotil atau dikotilkah tanaman itu, dan pembuluh apa yang mengangkut air dari akarnya ke daun?',
          langkah: [
            'Cocokkan ciri tanaman: tulang daun sejajar + batang tak berkambium + akar serabut adalah ciri lengkap tumbuhan MONOKOTIL.',
            'Air dan mineral dari tanah diserap oleh akar lalu diangkut naik melalui batang menuju daun oleh pembuluh XILEM (pembuluh kayu).',
            'Sebaliknya, hasil makanan dari daun diedarkan oleh floem.'
          ],
          hasil: 'Tanaman tersebut termasuk kelompok monokotil, dan air diangkut ke daun oleh pembuluh xilem.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Xilem vs Floem dan Umbi Batang vs Umbi Akar!',
        isi: [
          'Perhatikan tiga poin yang sering tertukar pada ujian IPAS.'
        ],
        poin: [
          'Ingat huruf depan "F": FLOEM mengangkut FOOD (makanan dari daun ke seluruh tubuh); XILEM mengangkut air & mineral dari akar ke daun.',
          'Kentang dan jahe tumbuh di dalam tanah, tetapi keduanya adalah BATANG (umbi batang/rimpang) karena punya mata tunas! Sedangkan wortel dan singkong adalah UMBI AKAR.',
          'Benang sari adalah alat kelamin JANTAN dan putik adalah alat kelamin BETINA—jangan terbalik!'
        ],
      },
    ],
    ringkasCepat: [
      'Akar menyerap air/mineral & menopang; batang mengangkut zat; daun memasak makanan; bunga berkembang biak.',
      'Xilem mengangkut air dari akar ke daun, sedangkan floem mengedarkan hasil fotosintesis dari daun ke seluruh tubuh.',
      'Monokotil (padi, jagung): akar serabut & daun sejajar; Dikotil (mangga, kacang): akar tunggang & daun menyirip/menjari.',
      'Pada bunga, benang sari menghasilkan serbuk sari (jantan) dan putik berisi bakal biji (betina).'
    ],
  },
  'ipas-3b-fotosintesis': {
    id: 'ipas-3b-fotosintesis',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Fotosintesis: Dapur Makanan Tumbuhan Hijau',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 3 },
    labRef: 'sd-foto',
    keywords: ['fotosintesis', 'klorofil', 'stomata', 'karbon dioksida', 'oksigen', 'glukosa amilum', 'faktor pembatas fotosintesis', 'reaksi fotosintesis'],
    visual: {
      svg: V220A.svgPhotosynthesis('Diagram Lengkap Fotosintesis: Bahan Baku Masuk & Hasil Keluar'),
      caption: 'Tumbuhan menggabungkan CO₂ dari udara dan H₂O dari tanah menggunakan tenaga cahaya di klorofil daun.',
      alt: 'Diagram fotosintesis menunjukkan sinar matahari, masuknya karbon dioksida ke daun berstomata dan berklorofil, penyerapan air oleh akar, serta keluarnya oksigen dan glukosa.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bagaimana Tumbuhan Memasak Makanan Sendiri Tanpa Kompor?',
        isi: [
          'Berbeda dengan hewan dan manusia yang harus mencari makanan, tumbuhan hijau adalah PRODUSEN hebat yang bisa memasak makanannya sendiri lewat proses FOTOSINTESIS ("foto" = cahaya, "sintesis" = menyusun).',
          'Ada empat syarat utama agar dapur daun bisa menyala: (1) AIR (H₂O) yang diserap akar dari tanah lalu naik lewat xilem, (2) KARBON DIOKSIDA (CO₂) dari udara yang masuk lewat mulut daun bernama STOMATA, (3) ENERGI CAHAYA (matahari atau lampu), dan (4) KLOROFIL (zat hijau daun di dalam kloroplas) yang menangkap energi cahaya tersebut.',
          'Hasil fotosintesis ada DUA yang sangat vital bagi seluruh kehidupan di Bumi: GLUKOSA/KARBOHIDRAT (C₆H₁₂O₆) sebagai makanan tumbuhan (disimpan sebagai pati/amilum di buah, umbi, atau biji) dan gas OKSIGEN (O₂) yang dilepaskan ke udara untuk kita hirup!'
        ],
        poin: [
          'Bahan masuk (reaktan): Karbon dioksida (CO₂) + Air (H₂O) + Energi Cahaya.',
          'Tempat reaksi: Kloroplas (mengandung klorofil) terutama pada daun hijau.',
          'Hasil keluar (produk): Glukosa / karbohidrat (C₆H₁₂O₆) + Oksigen (O₂).',
          'Faktor pembatas: jika cahaya = 0 (gelap gulita) ATAU air = 0 (kering total), laju fotosintesis turun menjadi 0% (berhenti).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Persamaan Reaksi Fotosintesis & Percobaan Pembuktian',
        isi: [
          'Ilmuwan membuktikan hasil fotosintesis lewat dua percobaan legendaris yang sering muncul di soal IPA.'
        ],
        tabel: {
          headers: ['Percobaan', 'Cara Kerja Singkat', 'Apa yang Dibuktikan?'],
          rows: [
            ['Uji Sachs (Uji Yodium/Lugol)', 'Sebagian daun ditutup aluminium foil, direbus, dicelup alkohol, ditetesi yodium', 'Bagian kena cahaya jadi BIRU TUA → membuktikan fotosintesis menghasilkan AMILUM (pati) dan butuh cahaya'],
            ['Uji Ingenhousz (Hydrilla)', 'Tumbuhan air Hydrilla dalam gelas corong terbalik dijemur di bawah matahari', 'Muncul gelembung gas di tabung → membuktikan fotosintesis menghasilkan OKSIGEN (O₂)'],
          ],
        },
        poin: [
          'Mengapa daun direbus di alkohol pada uji Sachs? Untuk melarutkan KLOROFIL agar perubahan warna biru-kehitaman oleh yodium terlihat jelas.'
        ],
        rumus: [
          { label: 'Reaksi Kata', teks: 'Karbon Dioksida + Air + Cahaya —(Klorofil)→ Glukosa + Oksigen' },
          { label: 'Reaksi Kimia', teks: '6CO₂ + 6H₂O + Energi Cahaya → C₆H₁₂O₆ + 6O₂' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Mengapa Hutan Disebut Paru-Paru Dunia? & Latihan Pikir',
        isi: [
          'Satu pohon dewasa menyerap karbon dioksida sisa pernapasan & asap kendaraan, lalu mengembalikan oksigen segar ke atmosfer—itulah sebabnya menanam pohon menyejukkan kota.'
        ],
        poin: [
          'Latihan pikir: apakah tumbuhan berdaun merah/ungu seperti puring dan bayam merah bisa berfotosintesis? BISA! Mereka tetap punya klorofil, hanya saja tertutup pigmen warna merah/ungu.',
          'Latihan pikir: jika sebuah pot disiram cukup air tetapi diletakkan di lemari gelap tertutup total, apakah fotosintesis terjadi? Tidak (0%), karena cahaya sebagai sumber energi tidak ada.'
        ],
        contohAnalog: {
          tanya: 'Pada percobaan Hydrilla di bawah sinar matahari, banyak gelembung gas keluar dari tangkai daun. Ketika gelas percobaan dipindahkan ke sudut ruangan yang redup, gelembung berkurang drastis. Gas apakah gelembung itu dan mengapa jumlahnya menurun?',
          langkah: [
            'Gelembung gas yang dihasilkan tumbuhan air saat berfotosintesis adalah gas OKSIGEN (O₂).',
            'Fotosintesis memerlukan energi cahaya untuk memecah air dan menyusun glukosa.',
            'Ketika dipindahkan ke tempat redup, intensitas cahaya menurun drastis sehingga laju fotosintesis melambat dan produksi oksigen ikut turun.'
          ],
          hasil: 'Gelembung tersebut adalah gas oksigen (O₂), dan jumlahnya menurun karena cahaya berkurang sehingga laju fotosintesis melambat.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Gas Fotosintesis vs Respirasi Tumbuhan!',
        isi: [
          'Dua kesalahpahaman ini paling sering mengecoh di ujian IPA.'
        ],
        poin: [
          'Fotosintesis MENYERAP CO₂ dan MELEPAS O₂ (hanya saat ada cahaya). Jangan terbalik dengan pernapasan manusia!',
          'Tumbuhan juga BERNAFAS (respirasi) 24 jam sehari (menyerap O₂ dan melepas CO₂), tetapi di siang hari oksigen yang diproduksi fotosintesis jauh lebih besar daripada yang dipakai bernapas.',
          'Tumbuhan TIDAK makan tanah! Akar hanya menyerap air dan garam mineral sebagai bahan baku; makanan sesungguhnya (glukosa) dibuat sendiri di daun.'
        ],
      },
    ],
    ringkasCepat: [
      'Fotosintesis: 6CO₂ + 6H₂O + Cahaya (dibantu klorofil) → C₆H₁₂O₆ (glukosa) + 6O₂ (oksigen).',
      'Air diserap akar (lewat xilem) dan CO₂ masuk lewat stomata daun; hasilnya diedarkan floem.',
      'Uji Sachs (yodium → biru tua) membuktikan hasil amilum; uji Ingenhousz (Hydrilla) membuktikan hasil O₂.',
      'Jika cahaya atau air habis, laju fotosintesis berhenti (faktor pembatas).'
    ],
  },
  'ipas-3c-perkembangbiakan-tumbuhan': {
    id: 'ipas-3c-perkembangbiakan-tumbuhan',
    mapel: 'ipas',
    kelas: [5, 6],
    judul: 'Perkembangbiakan Tumbuhan (Generatif & Vegetatif)',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 3 },
    labRef: 'paud-tanaman',
    keywords: ['perkembangbiakan tumbuhan', 'generatif penyerbukan', 'vegetatif alami', 'vegetatif buatan', 'cangkok', 'stek', 'okulasi', 'umbi rizoma tunas'],
    visual: {
      svg: V220A.svgCompareCards('Dua Jalur Utama Perkembangbiakan Tumbuhan', [
        { badge: 'GENERATIF', head: 'Kawin (Lewat Biji / Bunga)', line1: 'Serbuk sari jatuh di kepala putik (penyerbukan)', line2: 'Contoh: mangga, jagung, padi, rambutan (dari biji)' },
        { badge: 'VEGETATIF ALAMI', head: 'Tak Kawin Tanpa Manusia', line1: 'Tunas (pisang), Umbi lapis (bawang), Umbi batang (kentang)', line2: 'Rizoma/akar tinggal (jahe), Geragih/stolon (stroberi), Spora (paku)' },
        { badge: 'VEGETATIF BUATAN', head: 'Dibantu Manusia', line1: 'Cangkok (mangga/jambu), Stek batang (singkong, mawar)', line2: 'Okulasi/menempel, Mengenten/sambung, Merunduk (apel/alamanda)' },
        { badge: 'KEUNGGULAN', head: 'Beda Hasil Generatif vs Cangkok', line1: 'Cangkok: cepat berbuah, sifat SAMA induk, akar serabut lemah', line2: 'Biji: akar tunggang kuat, lama berbuah, sifat bisa bervariasi' },
      ], 'Cangkok hanya bisa dilakukan pada tumbuhan BERKAMBIUM (dikotil berkayu) seperti mangga, jambu, dan jeruk'),
      caption: 'Generatif melibatkan penyerbukan pada bunga menghasilkan biji; vegetatif menumbuhkan individu baru dari bagian tubuh induk.',
      alt: 'Empat kartu membandingkan perkembangbiakan generatif, vegetatif alami, vegetatif buatan, serta keunggulan cangkok dibanding biji.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Generatif (Pakai Biji) vs Vegetatif (Tanpa Biji)',
        isi: [
          'Agar jenisnya tidak punah, tumbuhan berkembang biak melalui dua jalur besar: GENERATIF (secara kawin melalui penyerbukan pada bunga hingga terbentuk biji) dan VEGETATIF (secara tak kawin dari bagian tubuh induk seperti batang, akar, tunas, atau daun tanpa peleburan sel kelamin).',
          'Pada perkembangbiakan generatif, peristiwa jatuhnya serbuk sari (jantan) ke kepala putik (betina) disebut PENYERBUKAN (polinasi), yang dapat dibantu angin (padi, jagung), serangga (bunga warna cerah & bernektar), air, atau manusia (vanili).',
          'Sementara vegetatif terbagi dua: VEGETATIF ALAMI (terjadi sendiri di alam, seperti tunas pisang, geragih stroberi, rizoma jahe, tunas adventif cocor bebek) dan VEGETATIF BUATAN (sengaja dilakukan petani seperti mencangkok, menyetek, okulasi, dan merunduk).'
        ],
        poin: [
          '4 jenis penyerbukan berdasarkan asal serbuk sari: sendiri (1 bunga), tetangga (lain bunga 1 pohon), silang (lain pohon 1 jenis), dan bastar (lain varietas).',
          'Vegetatif alami penting: spora (paku, lumut), tunas (pisang, bambu), tunas adventif daun (cocor bebek), umbi lapis (bawang merah), umbi batang (kentang, ubi jalar), akar tinggal/rizoma (jahe, kunyit, lengkuas), geragih/stolon (stroberi, pegagan).',
          'Vegetatif buatan penting: cangkok (kupas kulit kayu dikotil), stek (potong batang singkong/mawar lalu tancapkan), okulasi (tempel mata tunas), sambung/enten, dan merunduk.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Contoh Vegetatif Alami & Buatan',
        isi: [
          'Hafalkan pasangan nama cara vegetatif dan tumbuhan contohnya karena sangat sering keluar di soal ujian kelas 6.'
        ],
        tabel: {
          headers: ['Cara Vegetatif', 'Jenis', 'Contoh Tumbuhan Wajib Hafal'],
          rows: [
            ['Tunas & Tunas Adventif', 'Alami', 'Pisang, bambu, tebu · Cocor bebek (daun), sukun (akar)'],
            ['Umbi Lapis / Batang / Akar', 'Alami', 'Bawang merah (lapis) · Kentang (batang) · Wortel, dahlia (akar)'],
            ['Akar Tinggal (Rizoma)', 'Alami', 'Jahe, kunyit, lengkuas, temulawak'],
            ['Geragih (Stolon)', 'Alami', 'Stroberi, rumput teki, pegagan, arbei'],
            ['Cangkok & Stek', 'Buatan', 'Cangkok: mangga, jambu, jeruk · Stek: singkong, mawar, tebu'],
            ['Okulasi & Sambung', 'Buatan', 'Menggabungkan 2 sifat unggul (akar kuat + buah manis)'],
          ],
        },
        poin: [
          'Mengapa petani memilih mencangkok? Karena pohon baru cepat berbuah dan rasanya 100% sama manis dengan pohon induk—tetapi kekurangannya berakar serabut sehingga lebih mudah tumbang dibanding tanaman dari biji.'
        ],
        rumus: [
          { label: 'Generatif', teks: 'Serbuk Sari → Kepala Putik (Penyerbukan) → Pembuahan → Biji' },
          { label: 'Syarat Cangkok', teks: 'Wajib tumbuhan DIKOTIL berkambium (tidak bisa untuk kelapa/pisang!)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Kebun Buah & Latihan Pikir',
        isi: [
          'Petani buah sering memakai teknik OKULASI (menempel mata tunas mangga manis ke batang bawah mangga berakar kuat) untuk menggabungkan dua keunggulan sekaligus dalam satu pohon!'
        ],
        poin: [
          'Latihan pikir: mengapa pohon kelapa dan pisang TIDAK bisa dicangkok? Karena keduanya tumbuhan monokotil yang tidak memiliki kambium!',
          'Latihan pikir: jika kentang disimpan lama di dapur, muncul tunas kecil di permukaannya. Bagian apa sebenarnya kentang itu? Umbi BATANG!'
        ],
        contohAnalog: {
          tanya: 'Pak Hadi memiliki pohon jambu air berbuah sangat manis dan ingin memperbanyak bibit yang cepat berbuah serta rasanya persis sama dengan induknya. Teknik vegetatif buatan apakah yang paling tepat dipilih Pak Hadi, dan apa satu kelemahannya?',
          langkah: [
            'Jambu air adalah tumbuhan dikotil berkayu yang memiliki kambium, sehingga sangat cocok diperbanyak dengan cara MENCANGKOK.',
            'Keuntungan mencangkok: sifat buah 100% identik dengan induknya (tetap manis) dan lebih cepat berbuah daripada menanam dari biji.',
            'Kelemahannya: tanaman hasil cangkokan hanya membentuk akar serabut (bukan akar tunggang), sehingga kurang kokoh jika diterpa angin kencang.'
          ],
          hasil: 'Teknik yang tepat adalah mencangkok; kelemahannya sistem perakarannya kurang kuat (akar serabut).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Umbi Lapis, Umbi Batang, Umbi Akar & Rizoma!',
        isi: [
          'Empat bentuk organ bawah tanah ini sering membuat siswa tertukar.'
        ],
        poin: [
          'Bawang merah & bawang putih = UMBI LAPIS (berlapis-lapis daun tebal); kentang = UMBI BATANG; jahe & kunyit = AKAR TINGGAL/RIZOMA (batang beruas menjalar di tanah).',
          'Singkong ditanam petani memakai STEK BATANG (vegetatif buatan), walau umbi yang kita makan adalah umbi akar!',
          'Penyerbukan BASTAR adalah antar varietas berbeda (misal mangga arumanis × mangga manalagi), bukan antar tumbuhan beda spesies jauh.'
        ],
      },
    ],
    ringkasCepat: [
      'Generatif melibatkan penyerbukan pada bunga menghasilkan biji; vegetatif tanpa peleburan sel kelamin.',
      'Vegetatif alami: tunas (pisang), tunas adventif (cocor bebek), umbi lapis (bawang), umbi batang (kentang), rizoma (jahe), stolon (stroberi), spora (paku).',
      'Vegetatif buatan: cangkok (hanya dikotil berkambium), stek (singkong), okulasi (tempel tunas), sambung, dan merunduk.',
      'Hasil cangkok cepat berbuah dan identik dengan induk, namun perakarannya lebih lemah daripada tanaman dari biji.'
    ],
  },
  'ipas-4-wujud-zat': {
    id: 'ipas-4-wujud-zat',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Wujud Zat (Padat, Cair, Gas) & Enam Perubahan Wujud',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 4 },
    labRef: 'sd-wujud',
    keywords: ['wujud zat', 'padat cair gas', 'mencair', 'membeku', 'menguap', 'mengembun', 'menyublim', 'mengkristal deposisi'],
    visual: {
      svg: V220A.svgPhaseTriangle('Segitiga Enam Perubahan Wujud Zat: Serap Kalor (+) vs Lepas Kalor (−)'),
      caption: 'Panah merah terjadi saat benda MENYERAP panas (dipanaskan); panah biru terjadi saat benda MELEPAS panas (didinginkan).',
      alt: 'Diagram segitiga perubahan wujud zat antara Padat, Cair, dan Gas menampilkan mencair, membeku, menguap, mengembun, menyublim, dan mengkristal.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Rahasia Susunan Partikel pada Zat Padat, Cair, dan Gas',
        isi: [
          'Mengapa batu bentuknya tetap kaku, air selalu mengikuti bentuk gelas, sedangkan bau parfum cepat menyebar ke seluruh kamar? Jawabannya terletak pada susunan partikel super kecil (molekul) penyusunnya!',
          'Pada zat PADAT, partikel berbaris amat rapat dan terikat kuat sehingga hanya bergetar di tempat—akibatnya bentuk dan volumenya TETAP. Pada zat CAIR, partikel agak renggang dan bisa saling meluncur—sehingga volumenya tetap tetapi bentuknya mengikuti wadah. Pada zat GAS, partikel berjauhan dan bergerak bebas sangat cepat ke segala arah—sehingga bentuk dan volumenya selalu berubah memenuhi ruangan.',
          'Ketika zat diberi panas (menyerap kalor), gerak partikelnya makin lincah hingga ikatannya melonggar (padat → cair → gas). Sebaliknya saat didinginkan (melepas kalor), partikel melambat dan merapat kembali (gas → cair → padat).'
        ],
        poin: [
          '3 perubahan MENYERAP KALOR (+panas): Mencair (padat→cair), Menguap (cair→gas), Menyublim (padat→gas).',
          '3 perubahan MELEPAS KALOR (−panas/didinginkan): Membeku (cair→padat), Mengembun (gas→cair), Mengkristal/Deposisi (gas→padat).',
          'Perubahan wujud adalah PERUBAHAN FISIKA: sifatnya dapat kembali ke wujud semula dan tidak membentuk zat kimia baru (es, air, dan uap air tetap H₂O!).',
          'Air murni membeku/mencair pada 0 °C dan mendidih pada 100 °C (di tekanan normal 1 atm).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Enam Perubahan Wujud & Contoh Nyata Sehari-Hari',
        isi: [
          'Cocokkan setiap nama perubahan wujud dengan arah perubahannya, kalornya, dan contoh nyata di rumah.'
        ],
        tabel: {
          headers: ['Perubahan Wujud', 'Arah Wujud', 'Kalor', 'Contoh Sehari-Hari'],
          rows: [
            ['Mencair (Melebur)', 'Padat → Cair', 'Serap (+)', 'Es batu dibiarkan, mentega dipanaskan, lilin meleleh'],
            ['Membeku', 'Cair → Padat', 'Lepas (−)', 'Air di freezer jadi es, agar-agar dingin mengeras'],
            ['Menguap', 'Cair → Gas', 'Serap (+)', 'Baju basah dijemur kering, air mendidih berkurang, bensin terbuka'],
            ['Mengembun', 'Gas → Cair', 'Lepas (−)', 'Titik air di luar gelas es, embun pagi di daun, awan'],
            ['Menyublim', 'Padat → Gas', 'Serap (+)', 'Kapur barus (kamper) di lemari mengecil dan harum, es kering'],
            ['Mengkristal (Deposisi)', 'Gas → Padat', 'Lepas (−)', 'Bunga es di dinding freezer, salju di awan, jelaga knalpot'],
          ],
        },
        poin: [
          'Penguapan dapat dipercepat dengan 4 cara: memanaskan, memperluas permukaan (merentangkan baju), meniupkan udara/angin, dan mengurangi tekanan.'
        ],
        rumus: [
          { label: 'Serap Kalor (+)', teks: 'Mencair (P→C)  ·  Menguap (C→G)  ·  Menyublim (P→G)' },
          { label: 'Lepas Kalor (−)', teks: 'Membeku (C→P)  ·  Mengembun (G→C)  ·  Mengkristal (G→P)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Misteri Titik Air di Luar Gelas Es & Latihan Pikir',
        isi: [
          'Sering kali kita melihat dinding luar gelas berisi es teh menjadi basah berair. Dari mana air itu berasal? Bukan merembes menembus kaca! Uap air (gas) di udara sekitar gelas menyentuh kaca dingin, melepaskan kalor, lalu MENGEMBUN menjadi titik-titik air!'
        ],
        poin: [
          'Latihan pikir: saat mengepel lantai, mengapa menyalakan kipas angin membuat lantai jauh lebih cepat kering? Karena aliran udara mempercepat proses PENGUAPAN air.',
          'Latihan pikir: uap kamper yang didinginkan menempel kembali jadi kristal putih padat di tutup wadah—peristiwa apa itu? Mengkristal (deposisi)!'
        ],
        contohAnalog: {
          tanya: 'Ibu menaruh 3 butir kapur barus (kamper) padat di dalam lemari pakaian. Setelah dua bulan, kapur barus habis tanpa meninggalkan genangan cairan, sementara seluruh baju berbau harum kamper. Perubahan wujud apakah itu dan apakah ia menyerap atau melepas kalor?',
          langkah: [
            'Perhatikan wujud awal kapur barus: PADAT.',
            'Perhatikan wujud akhirnya: langsung berubah menjadi uap/GAS harum tanpa melewati fase cair.',
            'Perubahan langsung dari padat → gas disebut MENYUBLIM.',
            'Karena partikel padat harus melepaskan ikatan eratnya menjadi gas bebas, menyublim memerlukan energi panas → MENYERAP KALOR.'
          ],
          hasil: 'Peristiwa itu adalah menyublim (padat → gas) yang bersifat menyerap kalor.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Menyublim vs Mengkristal & Asal Titik Air Gelas Es!',
        isi: [
          'Tiga jebakan konsep berikut paling sering muncul pada soal perubahan wujud.'
        ],
        poin: [
          'MENYUBLIM = Padat → Gas (kapur barus hilang); MENGKRISTAL/DEPOSISI = Gas → Padat (bunga es/salju). Jangan terbalik!',
          'Titik air di luar gelas dingin BUKAN air es yang merembes lewat pori gelas, melainkan uap air udara yang MENGEMBUN.',
          'Kertas dibakar menjadi abu BUKAN perubahan wujud, melainkan PERUBAHAN KIMIA karena terbentuk zat baru dan tak bisa kembali menjadi kertas.'
        ],
      },
    ],
    ringkasCepat: [
      'Padat (bentuk & volume tetap), Cair (bentuk ikut wadah, volume tetap), Gas (bentuk & volume berubah mengisi ruang).',
      'Menyerap kalor (+): mencair, menguap, menyublim; Melepas kalor (−): membeku, mengembun, mengkristal.',
      'Titik air di luar gelas es adalah contoh mengembun (uap air udara → cair), bukan rembesan gelas.',
      'Perubahan wujud termasuk perubahan fisika yang dapat dibalik tanpa membentuk zat baru.'
    ],
  },
  'ipas-5a-ekosistem-rantai': {
    id: 'ipas-5a-ekosistem-rantai',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Ekosistem, Rantai Makanan & Hubungan Simbiosis',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 5 },
    labRef: 'sd-ekosistem',
    keywords: ['ekosistem', 'rantai makanan', 'jaring-jaring makanan', 'produsen konsumen pengurai', 'simbiosis mutualisme', 'parasitisme', 'komensalisme', 'biotik abiotik'],
    visual: {
      svg: V220A.svgFoodChain('Aliran Energi pada Rantai Makanan Ekosistem Sawah', [
        { role: 'Produsen', name: 'Padi', sub: 'Fotosintesis' },
        { role: 'Konsumen I', name: 'Belalang', sub: 'Herbivor' },
        { role: 'Konsumen II', name: 'Katak', sub: 'Karnivor' },
        { role: 'Konsumen III', name: 'Ular', sub: 'Karnivor' },
        { role: 'Pengurai', name: 'Jamur/Bakteri', sub: 'Urai → Hara' },
      ]),
      caption: 'Arah panah (→) pada rantai makanan selalu berarti "dimakan oleh" dan menunjukkan aliran energi ke tingkat berikutnya.',
      alt: 'Diagram rantai makanan sawah berpanah dari Padi (Produsen), Belalang (Konsumen I), Katak (Konsumen II), Ular (Konsumen III), hingga Jamur/Bakteri (Pengurai).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Komponen Ekosistem, Aliran Energi & Tiga Jenis Simbiosis',
        isi: [
          'Ekosistem adalah hubungan timbal balik antara komponen hidup (BIOTIK: tumbuhan, hewan, bakteri) dan komponen tak hidup (ABIOTIK: air, tanah, cahaya matahari, udara, suhu) di suatu wilayah seperti sawah, hutan, atau kolam.',
          'Dalam RANTAI MAKANAN, energi matahari masuk pertama kali lewat tumbuhan hijau sebagai PRODUSEN, lalu mengalir ke Konsumen I (pemakan tumbuhan/herbivor), Konsumen II (karnivor/omnivor), Konsumen puncak, dan akhirnya makhluk yang mati diuraikan oleh PENGURAI (jamur & bakteri) menjadi zat hara penyubur tanah bagi produsen lagi! Gabungan beberapa rantai makanan yang saling terkait membentuk JARING-JARING MAKANAN.',
          'Selain makan-memakan, dua makhluk hidup berbeda jenis sering hidup berdampingan erat dalam hubungan SIMBIOSIS: Mutualisme (keduanya untung), Komensalisme (satu untung, satu tidak dirugikan), dan Parasitisme (satu untung, satu dirugikan).'
        ],
        poin: [
          'Produsen = pembuat makanan sendiri (tumbuhan hijau, alga, fitoplankton).',
          'Konsumen I selalu pemakan produsen (herbivor/omnivor); konsumen di atasnya karnivor/omnivor.',
          'Pengurai (dekomposer: jamur, bakteri) mengembalikan unsur hara ke tanah—tanpa pengurai, bangkai dan daun gugur menumpuk tak terurai.',
          'Dalam piramida makanan, jumlah energi & populasi terbesar berada di dasar (produsen) dan makin menyempit ke puncak.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Tiga Jenis Simbiosis & Contoh Wajib Hafal',
        isi: [
          'Gunakan kode tanda (+ / 0 / −) untuk membedakan ketiga simbiosis dengan cepat.'
        ],
        tabel: {
          headers: ['Simbiosis', 'Efek ke 2 Pihak', 'Contoh Klasik Wajib Hafal'],
          rows: [
            ['Mutualisme', '(+ / +) Saling untung', 'Lebah & bunga (nektar + bantu serbuk) · Burung jalak & kerbau · Ikan badut & anemon'],
            ['Komensalisme', '(+ / 0) Satu untung, satu netral', 'Anggrek menempel di pohon mangga · Ikan remora & hiu · Sirih merambat di pohon'],
            ['Parasitisme', '(+ / −) Satu untung, satu rugi', 'Benalu & pohon inang · Tali putri & tanaman pagar · Nyamuk/cacing pita & manusia'],
          ],
        },
        poin: [
          'Aturan prediksi perubahan populasi: jika satu konsumen menurun drastis, mangsanya (di KIRI panah) akan MELONJAK, sedangkan pemangsanya (di KANAN panah) akan MENURUN karena kekurangan makanan!'
        ],
        rumus: [
          { label: 'Arti Panah Rantai', teks: 'A → B  dibaca  "A dimakan oleh B"  (energi mengalir dari A ke B)' },
          { label: 'Efek Populasi', teks: 'Jika B berkurang → A (mangsa) NAIK · C (pemangsa B) TURUN' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Memprediksi Dampak Populasi Sawah & Latihan Pikir',
        isi: [
          'Memahami rantai makanan membantu petani menjaga keseimbangan sawah secara alami (misalnya memelihara burung hantu untuk mengendalikan hama tikus tanpa pestisida berlebihan).'
        ],
        poin: [
          'Latihan pikir simbiosis: anggrek hanya MENUMPANG cahaya di batang pohon mangga tanpa mencuri makanan (komensalisme), sedangkan benalu menusukkan akarnya ke pembuluh kayu untuk MENCURI sari makanan inang (parasitisme)!',
          'Latihan pikir ekosistem laut: produsen di laut terbuka bukanlah rumput darat, melainkan FITOPLANKTON mikroskopis.'
        ],
        contohAnalog: {
          tanya: 'Pada rantai makanan kebun: Sawi → Ulat → Burung Kutilang → Elang. Jika populasi burung kutilang tiba-tiba berkurang drastis akibat perburuan liar, apa dampak langsung terhadap populasi ulat dan tanaman sawi?',
          langkah: [
            'Posisi burung kutilang adalah pemangsa ulat (Konsumen II).',
            'Ketika burung kutilang berkurang drastis, pemangsa ulat menghilang sehingga populasi ULAT MENINGKAT tajam.',
            'Karena jumlah ulat membludak, semakin banyak daun sawi yang dimakan ulat sehingga populasi TANAMAN SAWI MENURUN.',
            'Di sisi kanan panah, elang juga kehilangan sumber makanan sehingga populasi elang ikut menurun.'
          ],
          hasil: 'Populasi ulat meningkat pesat, akibatnya tanaman sawi menurun (dan populasi elang ikut menurun).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Anggrek vs Benalu & Jangan Balik Arah Panah!',
        isi: [
          'Dua kekeliruan ini paling sering muncul pada soal ekosistem SD dan SMP.'
        ],
        poin: [
          'Anggrek & paku tanduk rusa = KOMENSALISME (punya daun hijau, fotosintesis sendiri, hanya menumpang tempat); Benalu & tali putri = PARASITISME (mengisap sari makanan inang!).',
          'Arah panah rantai makanan menunjuk ke PEMAKAN-nya (Padi → Tikus, artinya padi dimakan tikus), BUKAN sebaliknya!',
          'Cacing tanah yang memakan serpihan daun gugur disebut detritivor, sedangkan jamur & bakteri yang memecah zat organik jadi mineral disebut pengurai (dekomposer).'
        ],
      },
    ],
    ringkasCepat: [
      'Ekosistem menyatukan komponen biotik (makhluk hidup) dan abiotik (air, tanah, cahaya, udara).',
      'Rantai makanan mengalirkan energi dari Produsen → Konsumen I → II → III → Pengurai (panah berarti "dimakan oleh").',
      'Simbiosis: Mutualisme (+/+), Komensalisme (+/0, misal anggrek), dan Parasitisme (+/−, misal benalu).',
      'Hilangnya satu populasi akan meningkatkan mangsanya dan menurunkan pemangsanya secara berantai.'
    ],
  },
  'ipas-5b-pelestarian-alam': {
    id: 'ipas-5b-pelestarian-alam',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Pelestarian Alam, Adaptasi & Keseimbangan Lingkungan',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 5 },
    labRef: 'sd-ekosistem',
    keywords: ['pelestarian alam', 'keseimbangan lingkungan', 'reboisasi', 'konservasi in situ ex situ', 'taman nasional', 'erosi abrasi', 'prinsip 3r', 'adaptasi makhluk hidup'],
    visual: {
      svg: V220A.svgCompareCards('Empat Pilar Menjaga Keseimbangan Alam & Kelestarian Hayati', [
        { badge: 'Reboisasi & Mangrove', head: 'Cegah Banjir & Abrasi', line1: 'Reboisasi (tanam hutan gundul) cegah longsor', line2: 'Hutan bakau/mangrove tahan ombak abrasi pantai' },
        { badge: 'Konservasi In Situ', head: 'Di Habitat Aslinya', line1: 'Taman Nasional (Komodo, Ujung Kulon)', line2: 'Cagar Alam (tumbuhan) & Suaka Margasatwa (hewan)' },
        { badge: 'Konservasi Ex Situ', head: 'Di Luar Habitat Asli', line1: 'Kebun Raya (Bogor), Kebun Binatang', line2: 'Taman Safari & penangkaran satwa langka' },
        { badge: 'Prinsip 3R', head: 'Reduce · Reuse · Recycle', line1: 'Reduce: kurangi plastik · Reuse: pakai ulang', line2: 'Recycle: daur ulang sampah jadi barang baru' },
      ], 'Menjaga hutan, sungai, dan satwa langka berarti menjaga sumber air, udara bersih, dan pangan masa depan kita'),
      caption: 'Pelestarian alam memadukan perbaikan ekosistem (reboisasi/mangrove), perlindungan satwa (in situ/ex situ), dan 3R.',
      alt: 'Empat kartu pelestarian alam: reboisasi dan mangrove, konservasi in situ, konservasi ex situ, dan prinsip 3R.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Aktivitas Manusia Dapat Merusak atau Memulihkan Alam?',
        isi: [
          'Alam sebenarnya memiliki keseimbangan yang indah, tetapi tindakan tak bijak seperti penebangan hutan liar (deforestasi), membuang sampah dan limbah ke sungai, menangkap ikan memakai bom/pukat harimau, dan perburuan satwa langka dapat merusak keseimbangan itu dalam sekejap.',
          'Akibatnya langsung terasa oleh manusia sendiri: bukit gundul mudah longsor dan banjir bandang (karena tak ada akar pohon penahan tanah & peresap air), pantai tanpa hutan bakau tergerus ombak (abrasi), serta hewan langka seperti badak jawa, orangutan, dan komodo terancam punah.',
          'Untuk memulihkannya, manusia melakukan PELESTARIAN (konservasi) secara IN SITU (di dalam habitat alaminya seperti Taman Nasional) dan EX SITU (di luar habitat aslinya seperti Kebun Raya dan penangkaran), ditambah kebiasaan 3R di rumah setiap hari.'
        ],
        poin: [
          'Terasering (sengkedan bertingkat) di lereng bukit memperlambat aliran air hujan sehingga mencegah EROSI tanah.',
          'Hutan bakau (mangrove) di tepi pantai menahan gelombang laut (mencegah ABRASI) sekaligus menjadi tempat bertelur ikan dan kepiting.',
          'Cagar Alam fokus melindungi tumbuhan & ekosistem khas; Suaka Margasatwa fokus melindungi satwa langka; Taman Nasional melindungi ekosistem utuh sekaligus edukasi.',
          'Prinsip 3R: Reduce (kurangi sampah sekali pakai), Reuse (gunakan ulang botol/tas kain), Recycle (olah ulang kertas/plastik bekas).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Masalah Lingkungan & Solusi Pelestarian yang Tepat',
        isi: [
          'Pasangkan setiap kerusakan lingkungan dengan solusi ilmiah paling tepat di tabel ini.'
        ],
        tabel: {
          headers: ['Masalah Lingkungan', 'Penyebab Utama', 'Solusi Pelestarian Tepat'],
          rows: [
            ['Banjir & Tanah Longsor', 'Hutan gundul, betonisasi, buang sampah di sungai', 'Reboisasi, tebang pilih, sumur resapan/biopori, terasering'],
            ['Abrasi (pengikisan pantai)', 'Penebangan hutan bakau & penambangan pasir pantai', 'Penanaman kembali hutan mangrove/bakau & pemecah ombak'],
            ['Kepunahan Satwa/Tumbuhan', 'Perburuan liar & alih fungsi hutan', 'Taman Nasional, Suaka Margasatwa, Cagar Alam, larang perburuan'],
            ['Kerusakan Terumbu Karang', 'Bom ikan, racun sianida, pukat harimau', 'Transplantasi terumbu karang & alat tangkap ramah lingkungan'],
          ],
        },
        poin: [
          'Contoh adaptasi unik yang membuat makhluk hidup bertahan: bunglon (mimikri ubah warna), cicak (autotomi putus ekor), teratai (daun lebar tipis & batang berongga), pohon jati (meranggas/gugurkan daun di musim kemarau).'
        ],
        rumus: [
          { label: 'In Situ vs Ex Situ', teks: 'In Situ = DI DALAM habitat asli  ·  Ex Situ = DI LUAR habitat asli' },
          { label: 'Erosi vs Abrasi', teks: 'Erosi = pengikisan tanah oleh air/angin  ·  Abrasi = pengikisan pantai oleh ombak' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Konservasi Nusantara & Latihan Pikir',
        isi: [
          'Indonesia adalah negara megabiodiversitas: Badak bercula satu dilindungi di Taman Nasional Ujung Kulon (Banten), Komodo di TN Komodo (NTT), Orangutan di TN Tanjung Puting (Kalimantan), dan bunga Rafflesia arnoldii di Bengkulu.'
        ],
        poin: [
          'Latihan pikir 3R: membawa botol minum isi ulang (tumbler) ke sekolah termasuk langkah apa? REDUCE (mengurangi sampah botol plastik sekali pakai) sekaligus REUSE (memakai wadah berulang)!',
          'Latihan pikir terasering: mengapa sawah di pegunungan dibuat bertingkat seperti tangga? Untuk menahan air hujan agar tidak meluncur deras mengikis tanah subur (mencegah erosi).'
        ],
        contohAnalog: {
          tanya: 'Garis pantai di sebuah desa pesisir terus mundur karena tanah tepi pantai terkikis ombak besar setiap tahun. Peristiwa apakah itu dan upaya pelestarian alami apa yang paling tepat dilakukan warga?',
          langkah: [
            'Pengikisan daratan pesisir pantai akibat hantaman gelombang air laut disebut ABRASI.',
            'Upaya pelestarian alami terbaik adalah menanam dan merawat HUTAN BAKAU (MANGROVE) di sepanjang garis pantai.',
            'Akar tunjang mangrove yang rapat dan kokoh memecah energi ombak, menangkap lumpur sedimen, serta menjadi rumah alami ikan dan kepiting.'
          ],
          hasil: 'Peristiwa tersebut adalah abrasi, dan solusi alami terbaiknya adalah penanaman hutan bakau (mangrove).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Cagar Alam vs Suaka Margasatwa dan In Situ vs Ex Situ!',
        isi: [
          'Tiga pasangan istilah ini sering tertukar saat mengerjakan soal pelestarian alam.'
        ],
        poin: [
          'SUAKA MARGASATWA berasal dari kata "satwa" → fokus melindungi HEWAN; CAGAR ALAM fokus melindungi TUMBUHAN dan keutuhan alamnya.',
          'Kebun Binatang dan Kebun Raya Bogor adalah pelestarian EX SITU (di luar habitat asli), sedangkan Taman Nasional Ujung Kulon adalah IN SITU (di habitat asli)!',
          'REUSE (memakai ulang langsung tanpa diolah, misal toples bekas untuk tempat pensil) berbeda dengan RECYCLE (mendaur ulang bahan jadi produk baru, misal bubur kertas bekas jadi kertas daur ulang).'
        ],
      },
    ],
    ringkasCepat: [
      'Reboisasi dan terasering mencegah erosi/longsor di daratan, sedangkan hutan mangrove mencegah abrasi pantai.',
      'Konservasi in situ berada di habitat asli (Taman Nasional, Cagar Alam, Suaka Margasatwa); ex situ di luar habitat asli (Kebun Raya, Kebun Binatang).',
      'Terapkan prinsip 3R setiap hari: Reduce (kurangi), Reuse (pakai ulang), dan Recycle (daur ulang).',
      'Hentikan penggunaan bom ikan, perburuan satwa langka, dan pembuangan sampah ke sungai demi keseimbangan ekosistem.'
    ],
  },
  'ipas-6a-cahaya-sifatnya': {
    id: 'ipas-6a-cahaya-sifatnya',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Cahaya & Lima Sifat Utamanya',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 6 },
    labRef: 'smp-optik',
    keywords: ['sifat cahaya', 'merambat lurus', 'menembus benda bening', 'pemantulan cahaya', 'pembiasan cahaya', 'penguraian cahaya', 'pelangi', 'cermin datar cekung cembung'],
    visual: {
      svg: vis220ConceptCards(
        'Lima Sifat Utama Cahaya di Sekitar Kita',
        [
          { tag: 'Sifat 1 & 2', head: 'Merambat Lurus & Tembus Bening', sub: 'Sinar senter lurus · Kaca jendela tembus cahaya', bg: '#fef3c7', accent: '#d97706' },
          { tag: 'Sifat 3', head: 'Dapat Dipantulkan (Refleksi)', sub: 'Bercermin & periskop kapal selam', bg: '#e0f2fe', accent: '#0284c7' },
          { tag: 'Sifat 4', head: 'Dapat Dibiaskan (Refraksi)', sub: 'Pensil di gelas air tampak patah; kolam tampak dangkal', bg: '#dcfce7', accent: '#15803d' },
          { tag: 'Sifat 5', head: 'Dapat Diuraikan (Dispersi)', sub: 'Cahaya putih terurai jadi pelangi (Me-Ji-Ku-Hi-Bi-Ni-U)', bg: '#f3e8ff', accent: '#7c3aed' },
        ],
        'Cahaya tidak butuh medium (bisa merambat di ruang hampa luar angkasa dengan kecepatan 300.000 km/detik!)',
      ),
      caption: 'Dari bayangan lurus di tanah sampai warna pelangi seusai hujan, semua dijelaskan oleh lima sifat cahaya.',
      alt: 'Empat kartu menampilkan lima sifat cahaya: merambat lurus, menembus benda bening, dipantulkan, dibiaskan, dan diuraikan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Pensil di Gelas Air Tampak Patah & Pelangi Berwarna-Warni?',
        isi: [
          'Kita dapat melihat benda karena cahaya dari sumber cahaya (Matahari/lampu) memantul dari benda lalu masuk ke mata kita. Cahaya merambat dalam garis lurus (itulah sebabnya terbentuk bayangan tajam saat benda gelap menghalangi cahaya) dan dapat menembus benda bening seperti kaca dan air jernih.',
          'Saat cahaya berpindah dari dua medium berbeda kerapatan (misalnya dari udara ke air), kecepatannya berubah sehingga arahnya berbelok—peristiwa ini disebut PEMBIASAN (refraksi), yang membuat sendok dalam gelas bening tampak patah dan dasar kolam jernih tampak lebih dangkal! Sementara ketika cahaya putih melewati prisma atau tetes air hujan, ia terurai menjadi 7 spektrum warna pelangi (DISPERSI): Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu.',
          "Bayangkan mobil yang melaju kencang di jalan aspal lalu satu rodanya masuk ke lumpur sehingga arahnya berbelok: persis seperti itulah cahaya saat berpindah dari udara ke air—kecepatannya berubah sehingga lintasannya dibelokkan (dibiaskan), membuat sedotan di gelas tampak patah!"
        ],
        poin: [
          'Pemantulan Teratur terjadi pada permukaan halus mengilap (cermin, air tenang) → menghasilkan bayangan jelas.',
          'Pemantulan Baur (difus) terjadi pada permukaan kasar (tembok, kertas) → menerangi ruangan secara merata tanpa menyilaukan.',
          'Cermin Datar (bayangan sama besar, tegak, tertukar kiri–kanan); Cermin Cembung (spion: bidang pandang luas, bayangan diperkecil); Cermin Cekung (reflektor senter/lampu mobil).'
        ],
        tabel: {
          headers: ['Jenis Cermin', 'Sifat Bayangan Utama', 'Contoh Pemanfaatan'],
          rows: [
            ['Cermin Datar', 'Maya, tegak, sama besar, jarak sama', 'Cermin rias, periskop kapal selam'],
            ['Cermin Cembung', 'Selalu maya, tegak, DIPERKECIL', 'Kaca spion motor/mobil, cermin tikungan jalan'],
            ['Cermin Cekung', 'Bisa memperbesar (dekat) / mengumpulkan sinar', 'Reflektor senter, lampu sorot mobil, cermin dokter gigi'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Hukum Pemantulan Cahaya & Spektrum Pelangi',
        isi: [
          'Pada pemantulan teratur di cermin datar, sudut datang sinar selalu sama persis dengan sudut pantulnya terhadap garis normal (tegak lurus permukaan cermin).'
        ],
        poin: [
          'Jembatan keledai 7 warna pelangi: Me-Ji-Ku-Hi-Bi-Ni-U (Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu).',
          'Benda gelap (tidak tembus cahaya) membentuk bayangan gelap; benda buram (kaca es, kertas minyak) meneruskan sebagian cahaya saja.'
        ],
        rumus: [
          { label: 'Hukum Pemantulan', teks: 'Sudut Datang (i) = Sudut Pantul (r)' },
          { label: 'Spektrum Dispersi', teks: 'Cahaya Putih → Merah · Jingga · Kuning · Hijau · Biru · Nila · Ungu' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Menjelaskan Cara Kerja Periskop & Dasar Kolam Dangkal',
        isi: [
          'Cocokkan peristiwa nyata dengan sifat cahaya yang mendasarinya.'
        ],
        poin: [
          'Latihan pikir cakram Newton: Jika lingkaran kertas diwarnai 7 warna pelangi lalu diputar sangat cepat, mata kita melihatnya menjadi warna PUTIH—membuktikan cahaya putih adalah gabungan semua warna spektrum!'
        ],
        contohAnalog: {
          tanya: 'Seorang anak melihat ikan koi di kolam jernih tampak berada lebih dekat ke permukaan air dibanding posisi aslinya, sementara temannya melihat bayangan wajahnya di kaca spion motor tampak lebih kecil. Sebutkan sifat cahaya dan jenis cermin pada kedua peristiwa tersebut!',
          langkah: [
            "Analisis peristiwa pertama (ikan di kolam tampak lebih dekat): cahaya dari ikan melintasi dua medium berbeda kerapatan, yaitu dari AIR (lebih rapat) ke UDARA (lebih renggang).",
            "Saat keluar ke udara, cahaya dibelokkan menjauhi garis normal → peristiwa ini adalah PEMBIASAN cahaya (refraksi).",
            "Analisis peristiwa kedua (kaca spion motor): permukaan spion memantulkan cahaya kendaraan dari belakang dengan bayangan maya, tegak, dan diperkecil agar sudut pandang luas.",
            "Sifat bayangan selalu maya, tegak, dan diperkecil merupakan ciri khas PEMANTULAN pada CERMIN CEMBUNG."
          ],
          hasil: 'Ikan tampak dangkal akibat pembiasan cahaya; kaca spion memanfaatkan pemantulan pada cermin cembung.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Pemantulan vs Pembiasan & Spion Itu Cermin Cembung!',
        isi: [
          'Dua hal ini sering terbalik di soal pilihan ganda kelas 4–6 SD.'
        ],
        poin: [
          'PEMANTULAN = cahaya memantul balik (cermin, spion, periskop); PEMBIASAN = cahaya menembus dan berbelok pindah medium (pensil tampak patah, kolam tampak dangkal, lensa kacamata).',
          'Kaca spion kendaraan adalah cermin CEMBUNG (permukaan melengkung keluar), bukan cekung!',
          "Pelangi muncul bukan karena satu sifat saja, melainkan gabungan PEMBIASAN, pemantulan di dalam tetesan hujan, dan PENGURAIAN (dispersi) cahaya putih menjadi 7 warna MeJiKuHiBiNiU!"
        ],
      },
    ],
    ringkasCepat: [
      'Lima sifat cahaya: merambat lurus, menembus benda bening, dipantulkan, dibiaskan, dan diuraikan.',
      'Pembiasan membuat pensil dalam gelas air tampak patah dan dasar kolam tampak lebih dangkal.',
      'Dispersi menguraikan cahaya putih menjadi 7 warna pelangi (Me-Ji-Ku-Hi-Bi-Ni-U).',
      'Cermin datar untuk rias/periskop, cermin cembung untuk spion, cermin cekung untuk reflektor senter.'
    ],
  },
  'ipas-6b-bunyi-pendengaran': {
    id: 'ipas-6b-bunyi-pendengaran',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Bunyi, Perambatan Medium, Pemantulan & Indra Pendengaran',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 6 },
    labRef: 'smp-bunyi',
    keywords: ['bunyi', 'sumber getaran', 'medium perambatan bunyi', 'gaung', 'gema', 'peredam bunyi', 'bagian telinga', 'gendang telinga koklea'],
    visual: {
      svg: V220A.svgFlowSteps('Perjalanan Getaran Bunyi di Telinga Hingga Terdengar oleh Otak', [
        { head: 'Telinga Luar', line1: 'Daun telinga tangkap', line2: 'gelombang bunyi →', line3: 'Lubang telinga' },
        { head: 'Gendang Telinga', line1: 'Membran tipis ikut', line2: 'bergetar sesuai', line3: 'frekuensi bunyi' },
        { head: '3 Tulang Pendengar', line1: 'Martil, Landasan,', line2: 'Sanggurdi →', line3: 'Perkuat getaran' },
        { head: 'Koklea (Siput)', line1: 'Cairan & sel rambut', line2: 'ubah getaran →', line3: 'Sinyal saraf otak' },
      ], 'Bunyi WAJIB butuh medium (Padat tercepat > Cair > Gas) · Bunyi TIDAK dapat merambat di ruang hampa!'),
      caption: 'Bunyi selalu lahir dari benda yang bergetar dan diteruskan melalui 3 bagian telinga (luar, tengah, dalam).',
      alt: 'Diagram 4 tahap perjalanan bunyi di telinga: Daun telinga, Gendang telinga, Tiga tulang pendengaran, dan Koklea menuju otak.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bunyi Berasal dari Getaran & Wajib Memerlukan Zat Perantara',
        isi: [
          'Sentuhlah tenggorokanmu saat berbicara atau petiklah senar gitar—kamu langsung merasakan GETARAN! Semua bunyi di alam berasal dari benda yang bergetar (sumber bunyi).',
          'Berbeda dengan cahaya yang bisa melintas di ruang hampa angkasa, BUNYI adalah gelombang mekanik yang WAJIB memerlukan medium (zat perantara): benda PADAT, CAIR, atau GAS. Di luar angkasa yang hampa udara, astronot tidak bisa mendengar teriakan teman di sebelahnya tanpa radio komunikasi!',
          'Kecepatan rambat bunyi PALING CEPAT pada zat PADAT (karena partikelnya paling rapat), lalu zat cair, dan paling lambat di udara/gas. Itulah sebabnya menempelkan telinga ke meja kayu saat diketuk membuat bunyi ketukan terdengar jauh lebih nyaring dan cepat.'
        ],
        poin: [
          'Urutan kecepatan rambat bunyi: PADAT (tercepat, misal baja/kayu) > CAIR (air) > GAS (udara ±340 m/s) > Hampa (0, tak merambat).',
          'Tinggi-rendah nada ditentukan oleh FREKUENSI (jumlah getaran per detik, Hz); kuat-lemah bunyi ditentukan oleh AMPLITUDO.',
          'Batas pendengaran manusia (audiosonik): 20 Hz – 20.000 Hz. Di bawah 20 Hz = infrasonik (gajah, jangkrik); di atas 20.000 Hz = ultrasonik (kelelawar, lumba-lumba, USG).',
          'Bagian telinga tengah juga punya SALURAN EUSTACHIUS yang menghubungkan telinga dengan tenggorokan untuk menyeimbangkan tekanan udara!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Membedakan Gaung vs Gema & Bahan Pemantul vs Peredam Bunyi',
        isi: [
          'Saat bunyi menumbuk dinding keras (beton, kaca, batu), bunyi DIPANTULKAN; saat mengenai bahan empuk berpori (busa, karpet, wol, gabus), bunyi DISERAP (diredam).'
        ],
        tabel: {
          headers: ['Fenomena', 'Jarak Dinding Pantul', 'Efek yang Terdengar', 'Cara Mengatasi / Manfaat'],
          rows: [
            ['GAUNG (Kerdam)', 'Dekat (ruangan kosong / gedung)', 'Bunyi pantul datang BERSAMAAN sebelum suara asli selesai → terdengar TIDAK JELAS', 'Lapisi dinding bioskop/studio dengan busa, karpet, kain wol (peredam)'],
            ['GEMA', 'Jauh (tebing, gua besar, lembah)', 'Bunyi pantul terdengar LENGKAP SESUDAH suara asli selesai', 'Dimanfaatkan untuk mengukur kedalaman laut (sonar) & panjang gua'],
          ],
        },
        poin: [
          'Mengukur kedalaman laut memakai sonar: d = (v × t) ÷ 2 — WAJIB dibagi 2 karena bunyi menempuh perjalanan BOLAK-BALIK (turun lalu pantul naik)!'
        ],
        rumus: [
          { label: 'Rentang Frekuensi', teks: 'Infrasonik (< 20 Hz) · Audiosonik (20–20.000 Hz) · Ultrasonik (> 20.000 Hz)' },
          { label: 'Sonar Kedalaman', teks: 'Kedalaman (d) = (v × t) ÷ 2   (dibagi 2 karena bolak-balik!)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Studio Musik, Sonar Kapal & Latihan Pikir',
        isi: [
          'Dinding gedung bioskop dan ruang rekaman selalu dilapisi karpet tebal atau busa bergerigi untuk menyerap bunyi pantul agar dialog film terdengar jernih tanpa gaung.'
        ],
        poin: [
          'Latihan pikir: saat pesawat lepas landas atau naik ke puncak gunung, telinga terasa berdengung lalu kembali normal saat kita menelan ludah. Bagian telinga apa yang bekerja menyamakan tekanan itu? Saluran Eustachius!',
          'Latihan pikir sonar: kapal memancarkan bunyi (v = 1.500 m/s) dan pantulannya kembali dalam 4 detik → kedalaman laut = (1.500 × 4) ÷ 2 = 3.000 meter.'
        ],
        contohAnalog: {
          tanya: 'Suara guru di ruang aula sekolah yang baru dicat dan masih kosong terdengar bergema tumpang tindih sehingga sulit ditangkap murid. Termasuk gaung atau gemakah peristiwa itu, dan dua bahan apa yang dapat dipasang untuk mengatasinya?',
          langkah: [
            'Karena dinding aula relatif dekat, bunyi pantul kembali sebelum kata asli selesai diucapkan sehingga mengganggu kejelasan suara → peristiwa ini adalah GAUNG (kerdam).',
            'Untuk mencegah gaung, dinding keras yang memantulkan bunyi perlu dilapisi bahan PEREDAM (empuk dan berpori).',
            'Dua bahan peredam yang efektif dipasang di aula adalah karpet/tirai kain tebal dan panel busa akustik (atau gabus/kayu berpori).'
          ],
          hasil: 'Peristiwa itu adalah gaung, dan dapat diatasi dengan memasang bahan peredam seperti karpet, tirai tebal, atau busa akustik.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Gaung vs Gema & Tinggi Nada vs Kuat Bunyi!',
        isi: [
          'Tiga kekeliruan berikut sering muncul di soal bunyi.'
        ],
        poin: [
          'GAUNG = dinding dekat, tumpang tindih & mengganggu (merusak kejelasan); GEMA = dinding jauh, terdengar jelas sesudah suara asli selesai.',
          'Kuat-lemah (keras-pelan) bunyi ditentukan AMPLITUDO, sedangkan tinggi-rendah nada (do–re–mi) ditentukan FREKUENSI—jangan terbalik!',
          'Tiga saluran setengah lingkaran di telinga dalam berfungsi sebagai alat KESEIMBANGAN TUBUH, bukan pengubah getaran suara (itu tugas koklea/rumah siput).'
        ],
      },
    ],
    ringkasCepat: [
      'Bunyi berasal dari getaran dan wajib butuh medium perantara (paling cepat di zat padat, tak merambat di ruang hampa).',
      'Gaung (dinding dekat, tumpang tindih) diredam dengan busa/karpet; gema (dinding jauh, jelas) dipakai untuk sonar kedalaman.',
      'Frekuensi menentukan tinggi nada (manusia dengar 20–20.000 Hz); amplitudo menentukan keras-lemah bunyi.',
      'Alur telinga: daun telinga → gendang telinga → 3 tulang pendengaran → koklea (rumah siput) → saraf otak.'
    ],
  },
  'ipas-0a-tata-surya-planet': {
    id: 'ipas-0a-tata-surya-planet',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Tata Surya, Susunan 8 Planet & Gerak Bumi',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 0 },
    labRef: 'sd-surya',
    keywords: ['tata surya', 'planet', 'rotasi bumi', 'revolusi bumi', 'planet dalam', 'planet luar', 'sabuk asteroid', 'matahari pusat'],
    visual: {
      svg: V220A.svgSolarSystem('Susunan 8 Planet Tata Surya (Planet Dalam vs Planet Luar)'),
      caption: 'Matahari adalah bintang pusat tata surya; 4 planet dalam berbatu dipisahkan Sabuk Asteroid dari 4 planet luar raksasa.',
      alt: 'Diagram tata surya menampilkan Matahari diikuti 8 planet berurutan dari Merkurius sampai Neptunus dan Sabuk Asteroid di antara Mars dan Jupiter.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Matahari sebagai Pusat & Perbedaan Rotasi vs Revolusi Bumi',
        isi: [
          'Tata surya adalah keluarga besar benda langit yang mengorbit sebuah bintang raksasa di tengahnya, yaitu MATAHARI. Gaya gravitasi Matahari menjaga 8 planet, satelit (seperti Bulan), asteroid, dan komet tetap beredar pada lintasan elipsnya masing-masing tanpa saling bertabrakan.',
          'Empat planet terdekat Matahari (Merkurius, Venus, Bumi, Mars) disebut PLANET DALAM karena berukuran kecil dan permukaannya padat berbatu. Setelah melewati Sabuk Asteroid, terdapat empat PLANET LUAR raksasa yang tersusun atas gas dan es (Jupiter, Saturnus, Uranus, Neptunus).',
          'Bumi melakukan DUA gerakan sekaligus: (1) ROTASI (berputar pada porosnya sendiri seperti gasing selama ±24 jam) dan (2) REVOLUSI (berkeliling mengitari Matahari selama 365¼ hari atau 1 tahun) dengan poros miring 23,5°.'
        ],
        poin: [
          'Merkurius planet terkecil & terdekat Matahari; Venus planet TERPANAS (efek rumah kaca atmosfer tebal CO₂) dan berotasi searah jarum jam.',
          'Bumi satu-satunya planet yang diketahui memiliki air cair melimpah dan kehidupan; Mars dijuluki Planet Merah (besi oksida).',
          'Jupiter planet TERBESAR; Saturnus terkenal bercincin es dan batu paling jelas; Uranus berotasi miring; Neptunus planet terjauh berangin terkuat.',
          'Benda langit lain: meteoroid (di angkasa), meteor (terbakar di atmosfer, "bintang jatuh"), meteorit (sampai ke tanah).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Perbedaan Akibat Rotasi Bumi vs Revolusi Bumi',
        isi: [
          'Hafalkan pemisahan akibat rotasi (harian, 24 jam) dan revolusi (tahunan, 365¼ hari) berikut karena sangat sering keluar di ujian.'
        ],
        tabel: {
          headers: ['Gerak Bumi', 'Lama 1 Putaran', 'Akibat yang Ditimbulkan di Bumi'],
          rows: [
            ['Rotasi Bumi (pada porosnya)', '±24 jam (1 hari)', 'Siang & malam · Gerak semu harian Matahari · Perbedaan waktu (WIB/WITA/WIT) · Pembelokan angin'],
            ['Revolusi Bumi (keliling Matahari)', '365¼ hari (1 tahun)', 'Pergantian 4 musim (karena poros miring 23,5°) · Gerak semu tahunan Matahari · Perbedaan rasi bintang · Tahun kabisat (29 Feb tiap 4 tahun)'],
          ],
        },
        poin: [
          'Mengapa ada tahun kabisat (366 hari)? Sisa ¼ hari tiap tahun × 4 tahun = 1 hari utuh ditambahkan ke bulan Februari (29 hari)!'
        ],
        rumus: [
          { label: 'Urutan 8 Planet', teks: 'Merkurius – Venus – Bumi – Mars | (Asteroid) | Jupiter – Saturnus – Uranus – Neptunus' },
          { label: 'Zona Waktu Rotasi', teks: '360° ÷ 24 jam = 15° bujur setiap selisih 1 jam' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Kalender Masehi & Zona Waktu + Latihan Pikir',
        isi: [
          'Karena Bumi berotasi dari barat ke timur, wilayah timur Indonesia (WIT di Papua) melihat Matahari terbit 2 jam lebih dulu dibanding wilayah barat (WIB di Jawa/Sumatra).'
        ],
        poin: [
          'Latihan pikir planet terpanas: mengapa Venus lebih panas daripada Merkurius walau Merkurius lebih dekat ke Matahari? Karena Venus punya atmosfer CO₂ sangat tebal yang memerangkap panas!',
          'Latihan pikir kalender: kalender Masehi (365/366 hari) berdasar REVOLUSI BUMI; kalender Hijriah (~354 hari) berdasar REVOLUSI BULAN.'
        ],
        contohAnalog: {
          tanya: 'Pada bulan Desember, negara-negara di belahan Bumi utara mengalami musim dingin sedangkan Australia di belahan selatan mengalami musim panas. Gerakan Bumi apakah yang menyebabkan fenomena tersebut?',
          langkah: [
            'Perhatikan bahwa pergantian musim berlangsung dalam siklus tahunan (berubah antar bulan), bukan berganti setiap hari.',
            'Akibat rotasi (24 jam) bersifat harian seperti siang-malam dan perbedaan jam.',
            'Pergantian musim di belahan utara dan selatan terjadi karena BUMI BEREVOLUSI mengelilingi Matahari dengan sumbu poros miring 23,5°.'
          ],
          hasil: 'Fenomena pergantian musim tersebut disebabkan oleh revolusi Bumi (disertai kemiringan poros Bumi 23,5°).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Empat Miskonsepsi Populer tentang Tata Surya',
        isi: [
          'Pastikan kamu tidak terjebak empat anggapan keliru yang sangat sering beredar ini.'
        ],
        poin: [
          'Planet TERPANAS adalah VENUS (~460 °C), BUKAN Merkurius!',
          'Musim panas BUKAN disebabkan Bumi lebih dekat ke Matahari, melainkan karena kemiringan poros Bumi membuat belahan tersebut menerima sinar Matahari lebih tegak.',
          'Matahari TIDAK berputar mengelilingi Bumi—terbit di timur dan terbenam di barat adalah gerak semu akibat ROTASI Bumi dari barat ke timur.',
          'Pluto kini diklasifikasikan sebagai planet kerdil (dwarf planet), bukan termasuk 8 planet utama.'
        ],
      },
    ],
    ringkasCepat: [
      'Tata surya berpusat pada Matahari dengan 8 planet: 4 planet dalam berbatu dan 4 planet luar gas/es dipisah Sabuk Asteroid.',
      'Rotasi Bumi (±24 jam) menyebabkan siang-malam, perbedaan waktu, dan gerak semu harian Matahari.',
      'Revolusi Bumi (365¼ hari) + kemiringan poros 23,5° menyebabkan pergantian musim, perubahan rasi bintang, dan tahun kabisat.',
      'Venus adalah planet terpanas karena atmosfer CO₂ tebal; Jupiter planet terbesar; Saturnus bercincin paling mencolok.'
    ],
  },
  'ipas-1a-makanan-bergizi': {
    id: 'ipas-1a-makanan-bergizi',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Makanan Bergizi Seimbang & Panduan Isi Piringku',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 1 },
    labRef: 'sd-gizi',
    keywords: ['gizi seimbang', 'isi piringku', 'karbohidrat', 'protein', 'lemak', 'vitamin dan mineral', 'serat air', 'zat makanan'],
    visual: {
      svg: V220A.svgCompareCards('Panduan Porsi Sehat "Isi Piringku" & Fungsi Zat Gizi', [
        { badge: '⅓ Piring', head: 'Makanan Pokok (Karbohidrat)', line1: 'Nasi, jagung, kentang, roti, singkong', line2: 'Fungsi: sumber TENAGA utama tubuh' },
        { badge: '⅙ Piring', head: 'Lauk Pauk (Protein & Lemak)', line1: 'Telur, ikan, ayam, tempe, tahu, kacang', line2: 'Fungsi: ZAT PEMBANGUN otot & perbaikan sel' },
        { badge: '⅓ Piring', head: 'Sayuran (Vitamin & Serat)', line1: 'Bayam, wortel, brokoli, kangkung', line2: 'Fungsi: ZAT PENGATUR & melancarkan pencernaan' },
        { badge: '⅙ Piring', head: 'Buah + Air Putih 8 Gelas', line1: 'Pepaya, jeruk, pisang, apel + air matang', line2: 'Fungsi: jaga daya tahan tubuh & cegah dehidrasi' },
      ], 'Separuh piring = Sayur + Buah · Separuh lagi = Makanan Pokok + Lauk Pauk (seimbang, beragam, bersih)'),
      caption: 'Pedoman Isi Piringku memastikan tubuh mendapat tenaga, zat pembangun, dan zat pengatur sekaligus.',
      alt: 'Empat kartu panduan porsi Isi Piringku: karbohidrat sepertiga, lauk seperenam, sayuran sepertiga, dan buah seperenam piring.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Tugas Besar Zat Gizi: Tenaga, Pembangun, dan Pengatur',
        isi: [
          'Makanan bergizi bukan berarti makanan yang mahal, melainkan makanan yang LENGKAP zat gizinya sesuai kebutuhan tubuh yang sedang tumbuh. Bayangkan tubuhmu seperti sebuah rumah yang sedang dibangun sekaligus dipakai beraktivitas: kamu butuh bahan bakar (tenaga), batu bata (pembangun), dan petugas penjaga (pengatur).',
          'KARBOHIDRAT dan LEMAK bertugas sebagai bahan bakar (sumber energi). PROTEIN bertugas sebagai batu bata (zat pembangun untuk pertumbuhan tinggi/otot dan mengganti sel yang rusak saat luka). VITAMIN, MINERAL, SERAT, dan AIR adalah petugas pengatur yang menjaga kekebalan tubuh dan melancarkan seluruh reaksi kimia di dalam sel.',
          'Karena tidak ada satu jenis makanan pun yang mengandung semua zat gizi secara lengkap, kita menerapkan pedoman Gizi Seimbang (Isi Piringku) yang menggabungkan makanan pokok, lauk, sayur, buah, dan air putih.'
        ],
        poin: [
          'Karbohidrat: nasi, jagung, ubi, kentang, roti, mi → sumber energi cepat utama.',
          'Protein hewani (ikan, telur, daging, susu) & nabati (tempe, tahu, kacang-kacangan) → pertumbuhan dan perbaikan jaringan.',
          'Lemak sehat (alpukat, ikan, kacang, minyak nabati secukupnya) → cadangan energi dan pelarut vitamin A, D, E, K.',
          'Air putih (±6–8 gelas/hari) → pelarut zat gizi, pengatur suhu tubuh, dan mencegah dehidrasi.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Vitamin Penting, Sumbernya & Akibat Kekurangannya',
        isi: [
          'Setiap vitamin dan mineral punya tugas spesifik di organ tubuh tertentu.'
        ],
        tabel: {
          headers: ['Zat Gizi', 'Fungsi Utama', 'Contoh Sumber', 'Jika Kekurangan'],
          rows: [
            ['Vitamin A', 'Kesehatan mata & kulit', 'Wortel, pepaya, bayam, hati', 'Rabun senja / mata kering'],
            ['Vitamin B', 'Metabolisme energi & saraf', 'Beras merah, kacang, telur', 'Beri-beri, cepat lelah'],
            ['Vitamin C', 'Daya tahan tubuh & gusi', 'Jeruk, jambu biji, tomat', 'Sariawan, gusi berdarah'],
            ['Vitamin D + Kalsium', 'Menguatkan tulang & gigi', 'Susu, ikan teri, sinar pagi', 'Tulang rapuh / rakitis'],
            ['Zat Besi (Fe)', 'Membentuk hemoglobin darah', 'Bayam, daging merah, hati', 'Anemia (lemas, pucat)'],
          ],
        },
        poin: [
          'Ingat 4 vitamin larut LEMAK: A, D, E, K (disingkat ADEK). Vitamin B dan C larut dalam AIR.'
        ],
        rumus: [
          { label: 'Porsi Isi Piringku', teks: '½ piring Sayur (⅓) & Buah (⅙)  +  ½ piring Pokok (⅓) & Lauk (⅙)' },
          { label: '4 Pilar Gizi Seimbang', teks: 'Makan beragam · Hidup bersih · Aktif bergerak · Pantau berat ideal' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menyusun Menu Bekal Seimbang & Latihan Pikir',
        isi: [
          'Memilih menu bekal sekolah yang seimbang membuatmu tetap fokus belajar hingga siang tanpa cepat mengantuk atau lapar.'
        ],
        poin: [
          'Latihan pikir: mengapa makan mi instan + nasi putih saja kurang seimbang? Karena keduanya hampir seluruhnya karbohidrat—sangat kurang protein, serat, dan vitamin!',
          'Latihan pikir: tempe goreng + sayur bayam + nasi + jeruk sudah memenuhi keempat kelompok Isi Piringku dengan biaya terjangkau.'
        ],
        contohAnalog: {
          tanya: 'Menu makan siang Raka hari ini terdiri atas nasi putih, tumis kangkung, dan potongan buah pepaya. Kelompok zat gizi utama apakah yang belum ada di piring Raka, dan contoh lauk apa yang bisa ditambahkan?',
          langkah: [
            'Cocokkan isi piring Raka dengan 4 kelompok Isi Piringku.',
            'Nasi putih = makanan pokok (karbohidrat); tumis kangkung = sayuran (serat, mineral, vitamin); pepaya = buah (vitamin A & C).',
            'Kelompok yang belum tersedia adalah LAUK PAUK sebagai sumber utama PROTEIN (zat pembangun).',
            'Tambahan lauk yang tepat misalnya 1 butir telur rebus, sepotong ikan goreng, atau 2 potong tempe/tahu.'
          ],
          hasil: 'Zat gizi yang kurang adalah protein (lauk pauk); bisa dilengkapi dengan telur, ikan, ayam, atau tempe/tahu.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Batasi Gula–Garam–Lemak Berlebih & Jangan Lupa Sarapan',
        isi: [
          'Makanan bergizi bukan berarti makan sebanyak-banyaknya tanpa batas.'
        ],
        poin: [
          'Minuman manis kemasan, gorengan berminyak, dan camilan terlalu asin jika berlebihan berisiko mengganggu kesehatan gigi dan metabolisme.',
          'Melewatkan sarapan membuat otak kekurangan glukosa di pagi hari sehingga sulit berkonsentrasi di kelas.',
          'Gizi seimbang tetap harus dilengkapi air putih cukup (bukan diganti minuman bersoda/manis).'
        ],
      },
    ],
    ringkasCepat: [
      'Zat gizi terbagi 3 peran: sumber tenaga (karbohidrat & lemak), pembangun (protein), dan pengatur (vitamin, mineral, serat, air).',
      'Pedoman Isi Piringku: setengah piring sayur & buah, setengah piring makanan pokok & lauk pauk.',
      'Vitamin A untuk mata, C untuk gusi/imun, D & Kalsium untuk tulang, Zat Besi untuk sel darah merah.',
      'Imbangi makanan beragam dengan minum air putih cukup, kebersihan tangan, dan aktivitas fisik.'
    ],
  },
  'ipas-6a-cahaya-sifat': {
    id: 'ipas-6a-cahaya-sifat',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Cahaya & Lima Sifat Cahaya dalam Kehidupan',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 6 },
    labRef: 'smp-optik',
    keywords: ['sifat cahaya', 'merambat lurus', 'pemantulan cahaya', 'pembiasan cahaya', 'penguraian pelangi', 'menembus benda bening', 'cermin datar cekung cembung'],
    visual: {
      svg: V220A.svgCompareCards('Lima Sifat Utama Cahaya yang Mudah Diamati Sehari-Hari', [
        { badge: '1. Lurus & Bening', head: 'Merambat Lurus & Tembus Bening', line1: 'Terbentuk bayangan gelap & cahaya senter lurus', line2: 'Tembus kaca/air jernih · Terhalang kayu/tembok' },
        { badge: '2. Dipantulkan', head: 'Pemantulan (Refleksi)', line1: 'Teratur di cermin/air tenang → bayangan jelas', line2: 'Baur di tembok/aspal kasar → menerangi ruangan' },
        { badge: '3. Dibiaskan', head: 'Pembiasan (Refraksi)', line1: 'Cahaya berbelok saat pindah medium (udara ↔ air)', line2: 'Pensil di gelas air tampak patah; kolam tampak dangkal' },
        { badge: '4. Diuraikan', head: 'Dispersi (Pelangi)', line1: 'Cahaya putih terurai menjadi 7 warna Me-Ji-Ku-Hi-Bi-Ni-U', line2: 'Terjadi saat sinar matahari melewati tetesan hujan / prisma' },
      ], 'Cahaya adalah gelombang elektromagnetik sehingga dapat merambat di ruang hampa (dari Matahari ke Bumi!)'),
      caption: 'Semua fenomena optik harian—bayangan, cermin, pensil bengkok di air, dan pelangi—berasal dari 5 sifat cahaya.',
      alt: 'Empat kartu sifat cahaya: merambat lurus dan menembus bening, pemantulan, pembiasan, serta penguraian warna pelangi.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Bisa Melihat Benda & Mengapa Pensil di Gelas Tampak Patah?',
        isi: [
          'Di ruang gelap gulita tanpa lampu, mata kita yang sehat tidak bisa melihat apa pun. Kita baru bisa melihat meja atau buku karena CAHAYA mengenai benda itu lalu DIPANTULKAN masuk ke mata kita! Benda yang menghasilkan cahaya sendiri disebut sumber cahaya (Matahari, lampu, kunang-kunang).',
          'Cahaya memiliki 5 sifat khas: (1) merambat lurus (sehingga membentuk bayangan tegas saat terhalang benda gelap), (2) menembus benda bening (kaca, air jernih), (3) dapat dipantulkan (teratur pada cermin atau baur/difus pada permukaan kasar), (4) dapat dibiaskan/dibelokkan saat melintasi dua zat berbeda kerapatan, dan (5) dapat diuraikan (dispersi) menjadi spektrum pelangi.',
          'Saat kamu mencelupkan sedotan ke gelas berisi air, cahaya dari sedotan bergerak lebih lambat di dalam air daripada di udara sehingga arah rambatnya berbelok (dibiaskan). Akibatnya otak kita melihat sedotan seolah patah dan dasar kolam renang tampak lebih dangkal dari aslinya!'
        ],
        poin: [
          'Benda bening (kaca jernih) meneruskan cahaya; benda buram (kertas kalkir/kaca es) meneruskan sebagian; benda gelap (kayu/besi) menghalangi cahaya membentuk bayangan.',
          'Pemantulan teratur menghasilkan bayangan jelas (cermin, periskop kapal selam); pemantulan baur menerangi ruangan secara lembut tanpa menyilaukan.',
          'Tiga jenis cermin: DATAR (bayangan sama besar, maya, tegak, tertukar kiri-kanan), CEMBUNG (selalu diperkecil & pandang luas → spion & kaca tikungan), CEKUNG (mengumpulkan cahaya → reflektor senter & kaca rias).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Tiga Jenis Cermin & Urutan Warna Spektrum Pelangi',
        isi: [
          'Bedakan kegunaan cermin datar, cembung, dan cekung melalui tabel berikut.'
        ],
        tabel: {
          headers: ['Jenis Cermin', 'Sifat Sinar & Bayangan', 'Kegunaan Sehari-Hari'],
          rows: [
            ['Cermin Datar', 'Maya, tegak, sama besar, kiri-kanan terbalik', 'Cermin rias kamar, periskop kapal selam (2 cermin 45°)'],
            ['Cermin Cembung (Divergen)', 'Menyebarkan cahaya · Bayangan SELALU maya, tegak, DIPERKECIL', 'Kaca spion kendaraan, cermin pengawas tikungan/minimarket'],
            ['Cermin Cekung (Konvergen)', 'Mengumpulkan cahaya · Dekat: diperbesar; Jauh: nyata terbalik', 'Reflektor lampu senter/mobil, kaca dokter gigi, parabola surya'],
          ],
        },
        poin: [
          'Urutan 7 warna cahaya putih (spektrum pelangi): Merah – Jingga – Kuning – Hijau – Biru – Nila – Ungu (MeJiKuHiBiNiU).'
        ],
        rumus: [
          { label: 'Hukum Pemantulan', teks: 'Sudut Datang (i) = Sudut Pantul (r)' },
          { label: 'Arah Pembiasan', teks: 'Udara → Air (renggang ke rapat): mendekati garis normal' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Periskop & Cakram Newton + Latihan Pikir',
        isi: [
          'Jika cakram warna pelangi (Cakram Newton) diputar sangat cepat, mata kita melihat warna PUTIH—membuktikan bahwa cahaya putih adalah gabungan dari semua warna pelangi!'
        ],
        poin: [
          'Latihan pikir: mengapa spion motor memakai cermin CEMBUNG, bukan cermin datar? Karena cermin cembung memperkecil bayangan sehingga area jalan belakang yang tertangkap kaca jauh lebih LUAS!',
          'Latihan pikir: periskop sederhana menggunakan 2 cermin datar miring 45° berdasarkan sifat cahaya apa? Merambat lurus dan dapat DIPANTULKAN.'
        ],
        contohAnalog: {
          tanya: 'Saat berenang di kolam yang airnya sangat jernih, dasar kolam tampak dangkal padahal sebenarnya cukup dalam. Sifat cahaya apakah yang menyebabkan hal itu, dan apa bahayanya jika perenang tidak mengetahuinya?',
          langkah: [
            'Cahaya yang dipantulkan dari dasar kolam melintasi dua medium berbeda kerapatan, yaitu dari AIR (rapat) ke UDARA (renggang).',
            'Saat keluar ke udara, cahaya dibelokkan (menjauhi garis normal) → peristiwa ini disebut PEMBIASAN CAHAYA (refraksi).',
            'Akibat pembiasan, dasar kolam terlihat lebih dekat (lebih dangkal) dari kedalaman aslinya, sehingga anak yang belum mahir berenang bisa terjebak masuk ke bagian yang terlalu dalam.'
          ],
          hasil: 'Fenomena tersebut disebabkan oleh pembiasan cahaya (refraksi); selalu cek rambu kedalaman kolam sebelum masuk.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Cermin Cembung vs Cekung & Pemantulan vs Pembiasan!',
        isi: [
          'Tiga hal ini paling sering tertukar pada ujian IPAS SD.'
        ],
        poin: [
          'Spion mobil & kaca tikungan = CERMIN CEMBUNG (menonjol ke luar, bidang pandang luas); Reflektor senter = CERMIN CEKUNG (melengkung ke dalam, fokuskan sinar).',
          'Pensil tampak patah di air = PEMBIASAN (cahaya masuk menembus air dan berbelok), BUKAN pemantulan!',
          'Pelangi terjadi karena kombinasi pembiasan, pemantulan dalam, dan PENGURAIAN (dispersi) cahaya putih pada tetesan air hujan.'
        ],
      },
    ],
    ringkasCepat: [
      'Lima sifat cahaya: merambat lurus, menembus benda bening, dipantulkan, dibiaskan, dan diuraikan (dispersi).',
      'Pembiasan terjadi saat cahaya pindah medium berbeda kerapatan (pensil tampak patah, kolam tampak dangkal).',
      'Cermin datar (sama besar), cermin cembung (diperkecil/luas → spion), cermin cekung (kumpulkan sinar → reflektor senter).',
      'Cahaya putih adalah gabungan 7 warna pelangi (MeJiKuHiBiNiU) dan mampu merambat di ruang hampa.'
    ],
  },
  'ipas-6c-listrik-sederhana': {
    id: 'ipas-6c-listrik-sederhana',
    mapel: 'ipas',
    kelas: [5, 6],
    judul: 'Listrik Sederhana: Rangkaian Seri, Paralel & Konduktor–Isolator',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 6 },
    labRef: 'sd-listrik',
    keywords: ['listrik sederhana', 'rangkaian seri', 'rangkaian paralel', 'rangkaian campuran', 'sakelar', 'konduktor listrik', 'isolator listrik', 'rangkaian tertutup'],
    visual: {
      svg: V220A.svgCircuitCompare('Perbandingan Rangkaian Listrik Seri (1 Jalur) vs Paralel (Bercabang)'),
      caption: 'Rangkaian seri berbagi 1 jalur arus, sedangkan rangkaian paralel menyediakan jalur cabang terpisah untuk tiap lampu.',
      alt: 'Diagram dua kotak membandingkan rangkaian listrik seri dua lampu satu jalur dan rangkaian paralel bercabang.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Syarat Arus Mengalir & Mengapa Rumah Kita Memakai Rangkaian Paralel?',
        isi: [
          'Arus listrik hanya dapat mengalir di dalam RANGKAIAN TERTUTUP—artinya kabel, baterai/sumber tegangan, sakelar (posisi ON/tertutup), dan lampu terhubung menyambung tanpa celah terputus. Begitu sakelar dibuka (OFF) atau ada kabel lepas, arus berhenti mengalir dan lampu padam.',
          'Pada RANGKAIAN SERI, semua lampu dipasang berderet dalam satu jalur tunggal tanpa cabang. Akibatnya baterai hemat kabel, tetapi nyala lampu lebih redup karena tegangan terbagi, dan bila SATU lampu putus, jalur terputus sehingga semua lampu lain ikut padam!',
          'Pada RANGKAIAN PARALEL, tiap lampu punya jalur cabang sendiri langsung ke sumber tegangan. Keuntungannya: nyala setiap lampu sama terang dan bila lampu kamar tidur dimatikan atau putus, lampu ruang tamu dan dapur tetap menyala normal!'
        ],
        poin: [
          'Komponen rangkaian sederhana: sumber listrik (baterai/aki), penghantar (kabel tembaga), sakelar (pemutus-penyambung arus), dan beban (lampu).',
          'KONDUKTOR (penghantar listrik baik): tembaga, besi, aluminium, perak, air keran/garam.',
          'ISOLATOR (penghambat listrik): plastik, karet, kayu kering, kaca, kain kering — dipakai membungkus kabel agar kita tidak tersetrum.',
          'Rangkaian CAMPURAN menggabungkan seri dan paralel sekaligus (sering dipakai di soal analisis sakelar kelas 6!).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Perbandingan Seri vs Paralel & Analisis Sakelar',
        isi: [
          'Bandingkan sifat rangkaian seri dan paralel sebelum menganalisis soal sakelar campuran.'
        ],
        tabel: {
          headers: ['Aspek', 'Rangkaian Seri', 'Rangkaian Paralel'],
          rows: [
            ['Susunan kabel', 'Berderet dalam 1 jalur, hemat kabel', 'Bercabang beberapa jalur, kabel lebih banyak'],
            ['Nyala lampu (baterai sama)', 'Lebih redup (tegangan dibagi rata)', 'Lebih terang (tiap cabang dapat tegangan penuh)'],
            ['Jika 1 lampu putus / dicabut', 'Semua lampu lain IKUT PADAM', 'Lampu di cabang lain TETAP MENYALA'],
            ['Contoh penggunaan', 'Lampu hias lama, baterai senter berurutan', 'Instalasi listrik rumah, lampu lalu lintas'],
          ],
        },
        poin: [
          'Cara membaca soal rangkaian campuran: telusuri jalur dari kutub (+) baterai menuju kutub (−) seperti aliran air—lampu hanya menyala jika dilalui jalur TERTUTUP tanpa melewati sakelar terbuka!'
        ],
        rumus: [
          { label: 'Syarat Lampu Menyala', teks: 'Ada sumber tegangan + jalur konduktor TERTUTUP dari (+) ke (−)' },
          { label: 'Keselamatan Listrik', teks: 'Jauhkan air dari stopkontak · Jangan menumpuk terlalu banyak steker (korsleting)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Analisis Sakelar Rangkaian Campuran & Latihan Pikir',
        isi: [
          'Menggunakan jari untuk menelusuri aliran listrik dari kutub (+) baterai melewati sakelar yang tertutup hingga kembali ke kutub (−) membuat soal sakelar paling rumit pun jadi mudah.'
        ],
        poin: [
          'Latihan pikir kabel: mengapa kabel listrik terbuat dari TEMBAGA di bagian dalam dan dibungkus PLASTIK/KARET di bagian luar? Tembaga = konduktor untuk mengalirkan arus; plastik/karet = isolator untuk melindungi tangan dari sengatan listrik!',
          'Latihan pikir lampu lalu lintas: merah, kuning, dan hijau menyala bergantian secara terpisah → dirangkai secara PARALEL.'
        ],
        contohAnalog: {
          tanya: 'Pada sebuah rangkaian campuran, lampu L1 dan L2 dipasang seri pada cabang atas (dengan sakelar S1), sedangkan lampu L3 dipasang paralel pada cabang bawah (dengan sakelar S2), dan sakelar utama S0 berada tepat di dekat baterai. Apa yang terjadi bila S0 dan S2 ditutup, tetapi S1 dibuka?',
          langkah: [
            'Cek sakelar utama S0: tertutup → arus listrik dapat keluar dari baterai menuju titik percabangan.',
            'Telusuri cabang atas (L1 dan L2): sakelar S1 TERBUKA → jalur terputus → L1 dan L2 PADAM.',
            'Telusuri cabang bawah (L3): sakelar S2 TERTUTUP → membentuk jalur tertutup utuh kembali ke baterai → L3 MENYALA terang.'
          ],
          hasil: 'Lampu L3 menyala, sedangkan lampu L1 dan L2 padam.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Arti "Sakelar Terbuka" vs "Sakelar Tertutup"!',
        isi: [
          'Istilah sakelar di IPA sering terasa berkebalikan dengan bahasa pintu sehari-hari.'
        ],
        poin: [
          'SAKELAR TERTUTUP (ON / disambung) = jembatan kabel menyambung → arus MENGALIR → lampu MENYALA!',
          'SAKELAR TERBUKA (OFF / diputus) = jembatan kabel terangkat → rangkaian putus → lampu PADAM!',
          'Korsleting (hubungan singkat) terjadi jika kabel (+) dan (−) bersentuhan langsung tanpa melewati beban lampu—dapat memicu panas dan kebakaran.'
        ],
      },
    ],
    ringkasCepat: [
      'Arus listrik hanya mengalir pada rangkaian tertutup (sakelar tertutup/ON) dari sumber ke beban dan kembali.',
      'Rangkaian seri (1 jalur): hemat kabel, lebih redup, satu putus semua padam; paralel (bercabang): lebih terang, satu putus lainnya tetap menyala.',
      'Konduktor (tembaga, besi, aluminium) menghantarkan listrik; isolator (plastik, karet, kayu kering) melindungi dari sengatan.',
      'Pada rangkaian campuran, telusuri jalur tertutup dari kutub (+) ke (−) untuk mengetahui lampu mana yang menyala.'
    ],
  },
  'ipas-7a-siklus-air-cuaca': {
    id: 'ipas-7a-siklus-air-cuaca',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Siklus Air (7 Tahap Ilmiah), Cuaca & Resapan Tanah',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 7 },
    labRef: 'sd-air',
    keywords: ['siklus air', 'daur air', 'evaporasi', 'transpirasi', 'kondensasi', 'presipitasi', 'infiltrasi resapan', 'aliran permukaan runoff'],
    visual: {
      svg: V220A.svgWaterCycle('Tujuh Tahap Siklus Air (Evaporasi, Transpirasi, Kondensasi, Presipitasi, Runoff, Infiltrasi, Koleksi)'),
      caption: 'Matahari menggerakkan siklus air sehingga air di Bumi terus berputar dan tidak pernah habis.',
      alt: 'Diagram 7 tahap siklus air menunjukkan laut, evaporasi, transpirasi pohon, kondensasi awan, presipitasi hujan, aliran permukaan, infiltrasi tanah, dan koleksi.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Air di Bumi Tidak Pernah Habis Walau Dipakai Miliaran Orang?',
        isi: [
          'Air yang kamu minum hari ini sebenarnya sudah berputar-putar di Bumi selama jutaan tahun melalui SIKLUS AIR (daur hidrologi) yang ditenagai oleh panas Matahari dan tarikan gravitasi Bumi.',
          'Prosesnya berlangsung dalam 7 tahap berkesinambungan: (1) EVAPORASI (air laut, sungai, danau menguap karena panas matahari), (2) TRANSPIRASI (penguapan air dari stomata daun tumbuhan), (3) KONDENSASI (uap air naik ke udara dingin lalu mengembun menjadi titik-titik air pembentuk awan), (4) PRESIPITASI (titik air awan makin berat lalu jatuh sebagai hujan, salju, atau hujan es).',
          'Begitu hujan mencapai daratan, sebagian mengalir di permukaan menuju sungai sebagai (5) ALIRAN PERMUKAAN (runoff), sebagian meresap ke dalam pori tanah menjadi cadangan air tanah lewat (6) INFILTRASI, dan akhirnya kembali terkumpul di laut/danau pada tahap (7) KOLEKSI!'
        ],
        poin: [
          'Evaporasi = penguapan dari permukaan air (laut, danau, sungai); Transpirasi = penguapan dari jaringan TUMBUHAN.',
          'Kondensasi adalah perubahan uap air (gas) menjadi titik air kecil (cair) pembentuk awan (proses mengembun).',
          'Infiltrasi sangat bergantung pada keberadaan tanah terbuka dan akar pohon—menjadi sumber mata air sumur di musim kemarau!',
          'Cuaca adalah keadaan udara di tempat sempit dalam waktu singkat (cerah, berawan, hujan), sedangkan IKLIM adalah pola rata-rata cuaca dalam waktu panjang (≥30 tahun) di wilayah luas.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Tujuh Tahap Siklus Air & Pengaruh Aktivitas Manusia',
        isi: [
          'Pahami arti masing-masing istilah ilmiah dan bagaimana ulah manusia dapat mengganggu tahap infiltrasi.'
        ],
        tabel: {
          headers: ['Tahap', 'Istilah Ilmiah', 'Proses Utama & Wujud'],
          rows: [
            ['1', 'Evaporasi', 'Air laut/sungai (cair) → uap air (gas) karena panas matahari'],
            ['2', 'Transpirasi', 'Penguapan air melalui stomata daun tumbuhan → uap air'],
            ['3', 'Kondensasi', 'Uap air mendingin di atmosfer → titik air/awan (mengembun)'],
            ['4', 'Presipitasi', 'Titik air awan jatuh ke Bumi sebagai hujan / es / salju'],
            ['5', 'Aliran Permukaan (Runoff)', 'Air hujan mengalir di permukaan tanah menuju selokan & sungai'],
            ['6', 'Infiltrasi', 'Air hujan meresap ke celah tanah → menjadi cadangan air tanah'],
            ['7', 'Koleksi (Pengumpulan)', 'Air kembali terkumpul di sungai, danau, dan lautan'],
          ],
        },
        poin: [
          'Betonisasi dan pengaspalan seluruh halaman rumah menutup pori tanah → INFILTRASI anjlok → air lari semua jadi runoff (banjir saat hujan, sumur kering saat kemarau)!'
        ],
        rumus: [
          { label: 'Urutan 7 Tahap', teks: 'Evaporasi + Transpirasi → Kondensasi → Presipitasi → Runoff + Infiltrasi → Koleksi' },
          { label: 'Solusi Kota', teks: 'Lubang biopori · Sumur resapan · Paving block berpori · Taman kota' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Dampak Betonisasi Kota & Latihan Pikir',
        isi: [
          'Memasang lubang resapan biopori atau menggunakan paving block (bukan cor beton rapat) di halaman rumah membantu air hujan tetap meresap ke dalam tanah.'
        ],
        poin: [
          'Latihan pikir: walau jumlah air di Bumi tetap, mengapa kita tetap wajib menghemat air bersih? Karena 97% air Bumi berupa air laut ASIN, sedangkan air tawar bersih yang siap pakai jumlahnya amat terbatas dan bisa tercemar!',
          'Latihan pikir: Indonesia yang berada di garis khatulistiwa beriklim tropis dengan dua musim utama: musim hujan (angin muson barat) dan musim kemarau (angin muson timur).'
        ],
        contohAnalog: {
          tanya: 'Sebuah perumahan baru mengubah seluruh lahan kebun menjadi jalan cor beton tanpa sumur resapan. Tahap siklus air manakah yang langsung terhambat, dan dua dampak apa yang akan dialami warga sepanjang tahun?',
          langkah: [
            'Lapisan beton yang kedap air menghalangi air hujan masuk menembus pori-pori tanah → tahap yang terhambat adalah INFILTRASI (penyerapan air tanah).',
            'Dampak di musim hujan: air hujan tidak bisa meresap sehingga seluruhnya berubah menjadi aliran permukaan (runoff) deras dan memicu BANJIR genangan.',
            'Dampak di musim kemarau: cadangan air tanah kosong sehingga sumur warga cepat KERING.'
          ],
          hasil: 'Tahap infiltrasi terhambat, menyebabkan banjir saat musim hujan dan kekeringan sumur saat musim kemarau.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Evaporasi vs Transpirasi dan Cuaca vs Iklim!',
        isi: [
          'Tiga perbedaan istilah ini sangat sering diujikan di soal IPAS.'
        ],
        poin: [
          'EVAPORASI berasal dari perairan terbuka (laut, sungai, danau); TRANSPIRASI khusus penguapan dari TUMBUHAN (stomata daun). Gabungannya disebut evapotranspirasi.',
          'Awan terbentuk pada tahap KONDENSASI (mengembun), BUKAN saat presipitasi (hujan turun).',
          'CUACA berubah cepat dari jam ke jam (pagi cerah, sore hujan), sedangkan IKLIM (tropis, subtropis, kutub) bersifat tetap puluhan tahun.'
        ],
      },
    ],
    ringkasCepat: [
      'Siklus air berjalan dalam 7 tahap: Evaporasi, Transpirasi, Kondensasi, Presipitasi, Aliran Permukaan, Infiltrasi, dan Koleksi.',
      'Evaporasi menguapkan air laut/sungai, sedangkan transpirasi menguapkan air dari tumbuhan.',
      'Betonisasi menghambat infiltrasi sehingga memicu banjir di musim hujan dan kekeringan air tanah di musim kemarau.',
      'Walau air terus berdaur, air tawar bersih sangat terbatas sehingga harus selalu dihemat dan dijaga dari pencemaran.'
    ],
  },
  'ipas-7b-geografis-indonesia': {
    id: 'ipas-7b-geografis-indonesia',
    mapel: 'ipas',
    kelas: [4, 5, 6],
    judul: 'Keragaman Geografis, Zona Waktu & Budaya Indonesia',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 7 },
    labRef: 'sd-peta',
    keywords: ['geografis indonesia', 'letak geografis astronomis', 'negara maritim agraris', 'wib wita wit', 'zona waktu indonesia', 'bentang alam', 'keragaman budaya', 'fauna asiatis peralihan australis'],
    visual: {
      svg: V220A.svgCompareCards('Tiga Pembagian Zona Waktu Indonesia (Selisih 1 Jam per Zona)', [
        { badge: 'WIB (UTC+7)', head: 'Waktu Indonesia Barat', line1: 'Sumatra, Jawa, Kalbar, Kalteng', line2: 'Contoh: Pukul 07.00 WIB' },
        { badge: 'WITA (UTC+8)', head: 'Waktu Indonesia Tengah (+1 jam)', line1: 'Bali, NTB, NTT, Kalsel, Kaltim, Kaltara, Sulawesi', line2: 'Saat WIB 07.00 → WITA = 08.00' },
        { badge: 'WIT (UTC+9)', head: 'Waktu Indonesia Timur (+2 jam)', line1: 'Maluku, Maluku Utara, seluruh Papua', line2: 'Saat WIB 07.00 → WIT = 09.00' },
      ], 'Letak Geografis: diapit 2 Benua (Asia & Australia) dan 2 Samudra (Hindia & Pasifik) · 6°LU–11°LS, 95°BT–141°BT'),
      caption: 'Wilayah timur Indonesia selalu lebih cepat waktunya daripada wilayah barat karena rotasi Bumi dari barat ke timur.',
      alt: 'Tiga kartu zona waktu Indonesia: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9) lengkap dengan cakupan pulau dan perbandingan jam.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Indonesia Negara Maritim & Agraris di Persimpangan Dunia',
        isi: [
          'Secara GEOGRAFIS, Indonesia terletak sangat strategis di posisi silang antara dua benua (Asia dan Australia) serta dua samudra besar (Samudra Hindia dan Samudra Pasifik). Secara ASTRONOMIS, wilayah kita membentang di 6° LU – 11° LS dan 95° BT – 141° BT sehingga dilewati garis khatulistiwa (0°), beriklim tropis, dan terbagi atas 3 zona waktu (WIB, WITA, WIT).',
          'Karena 2/3 wilayah Indonesia berupa lautan dengan lebih dari 17.000 pulau, Indonesia dijuluki NEGARA MARITIM (kaya ikan, terumbu karang, dan jalur pelayaran dunia). Di sisi lain, tanah vulkanik gunung berapi yang subur dan sinar matahari sepanjang tahun menjadikan Indonesia juga NEGARA AGRARIS (kaya padi, rempah-rempah, kopi, teh, dan buah tropis).',
          'Bentang alam yang beragam—dari pantai, dataran rendah, hingga pegunungan—membentuk keragaman mata pencaharian, rumah adat, pakaian adat, makanan khas, hingga tiga tipe fauna Nusantara (Asiatis, Peralihan, Australis).'
        ],
        poin: [
          'Pesisir pantai: nelayan, petambak garam/ikan, wisata bahari; Dataran rendah: pertanian padi, industri, perdagangan; Dataran tinggi/pegunungan: perkebunan teh, kopi, sayuran.',
          'Garis Wallace memisahkan fauna Asiatis (Sumatra, Jawa, Kalimantan: harimau, gajah, orangutan) dengan fauna Peralihan (Sulawesi, Nusa Tenggara: komodo, anoa, babirusa).',
          'Garis Weber memisahkan fauna Peralihan dengan fauna Australis (Maluku, Papua: cenderawasih, kasuari, kanguru pohon).',
          'Indonesia berada di Cincin Api Pasifik (Ring of Fire): tanahnya amat subur oleh abu vulkanik, namun kita wajib siap siaga terhadap gempa bumi dan letusan gunung api.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Zona Waktu & Tiga Wilayah Fauna Indonesia',
        isi: [
          'Gunakan panduan cepat ini untuk mengonversi waktu antar kota di Indonesia dan mengenali persebaran fauna khas.'
        ],
        tabel: {
          headers: ['Wilayah', 'Zona Waktu', 'Tipe Fauna & Contoh Khas'],
          rows: [
            ['Sumatra, Jawa, Kalbar, Kalteng', 'WIB (UTC+7)', 'Asiatis (Barat): gajah, harimau sumatra, badak jawa, orangutan'],
            ['Bali, NTB, NTT, Sulawesi, Kaltim, Kalsel, Kaltara', 'WITA (UTC+8)', 'Peralihan (Tengah): komodo, anoa, maleo, babirusa, tarsius'],
            ['Maluku, Maluku Utara, Papua', 'WIT (UTC+9)', 'Australis (Timur): burung cenderawasih, kasuari, walabi, kanguru pohon'],
          ],
        },
        poin: [
          'Konversi zona waktu: ke arah TIMUR tambah jam (WIB → WITA +1 jam, WIB → WIT +2 jam); ke arah BARAT kurangi jam (WIT → WIB −2 jam).'
        ],
        rumus: [
          { label: 'Konversi Jam Nusantara', teks: 'WITA = WIB + 1 jam   ·   WIT = WIB + 2 jam   ·   WIT = WITA + 1 jam' },
          { label: 'Letak Astronomis', teks: '6° LU – 11° LS (iklim tropis)  ·  95° BT – 141° BT (bentang 46° → 3 zona)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Jam Penerbangan Lintas Zona & Latihan Pikir',
        isi: [
          'Saat melakukan panggilan video antar keluarga di Jakarta (WIB), Makassar (WITA), dan Jayapura (WIT), konversi zona waktu memastikan semua bergabung di saat yang persis sama!'
        ],
        poin: [
          'Latihan pikir pulau Kalimantan: hati-hati! Kalimantan terbagi DUA zona waktu—Kalbar & Kalteng masuk WIB, sedangkan Kalsel, Kaltim, & Kaltara masuk WITA.',
          'Latihan pikir rumah adat: rumah panggung (seperti Rumah Gadang/Tongkonan) dirancang tinggi dari tanah agar aman dari banjir, kelembapan tanah, dan hewan liar.'
        ],
        contohAnalog: {
          tanya: 'Pesawat berangkat dari Surabaya (WIB) pukul 08.30 WIB menuju Makassar (WITA) dengan lama penerbangan 1 jam 20 menit. Pukul berapakah pesawat tiba menurut waktu setempat di Makassar (WITA)?',
          langkah: [
            'Hitung waktu tiba masih dalam WIB: 08.30 + 01.20 = 09.50 WIB.',
            'Konversikan dari WIB ke WITA: Makassar berada di zona WITA yang lebih cepat 1 jam dari WIB (+1 jam).',
            'Tambahkan 1 jam: 09.50 + 01.00 = 10.50 WITA.'
          ],
          hasil: 'Pesawat tiba di Makassar pada pukul 10.50 WITA.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Terbalik Arah Tambah/Kurang Jam & Batas Pulau Zona Waktu!',
        isi: [
          'Dua kesalahan ini paling sering muncul saat mengerjakan soal zona waktu dan letak geografis.'
        ],
        poin: [
          'WILAYAH TIMUR SELALU LEBIH DULU (jamnya lebih besar)! Jadi 09.00 WIT = 07.00 WIB (bukan 11.00 WIB!).',
          'BALI masuk zona WITA (UTC+8), bukan WIB, meskipun bertetangga tepat di timur Pulau Jawa.',
          'Bedakan LETAK GEOGRAFIS (posisi nyata antara 2 benua & 2 samudra) dengan LETAK ASTRONOMIS (garis lintang 6°LU–11°LS dan garis bujur 95°BT–141°BT).'
        ],
      },
    ],
    ringkasCepat: [
      'Indonesia terletak strategis di antara Benua Asia–Australia dan Samudra Hindia–Pasifik (6°LU–11°LS, 95°BT–141°BT).',
      'Indonesia adalah negara maritim (2/3 lautan) sekaligus agraris (tanah subur tropis).',
      'Zona waktu: WITA = WIB + 1 jam dan WIT = WIB + 2 jam (wilayah timur lebih cepat).',
      'Fauna terbagi 3 wilayah oleh garis Wallace dan Weber: Asiatis (barat), Peralihan (tengah), dan Australis (timur).'
    ],
  },
  'ipas-8a-asam-basa-ph': {
    id: 'ipas-8a-asam-basa-ph',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Asam, Basa, Garam, Kertas Lakmus & Skala pH',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 8 },
    labRef: 'smp-asam-basa',
    keywords: ['asam basa', 'skala ph', 'kertas lakmus', 'indikator alami', 'reaksi netralisasi', 'garam', 'larutan asam', 'larutan basa'],
    visual: {
      svg: V220A.svgPhScale('Skala pH 0–14, Perubahan Warna Kertas Lakmus & Contoh Larutan Harian'),
      caption: 'Makin mendekati 0 makin asam kuat; tepat 7 adalah netral; makin mendekati 14 makin basa kuat.',
      alt: 'Pita skala pH berwarna dari 0 sampai 14 menampilkan rentang asam (0-6), netral (7), basa (8-14), dan contoh zat seperti lemon, air murni, dan sabun.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenali Larutan Asam, Basa, dan Netral Secara Aman (Tanpa Mencicipi!)',
        isi: [
          'Di sekitar rumah kita ada air jeruk nipis dan cuka (ASAM), air murni dan larutan garam dapur (NETRAL), serta air sabun dan obat maag (BASA). Di laboratorium, kita DILARANG keras mencicipi zat kimia untuk mengenali sifatnya karena banyak asam/basa kuat bersifat korosif (merusak kulit).',
          'Sebagai gantinya, ilmuwan memakai INDIKATOR—zat yang warnanya berubah khas saat bertemu asam atau basa. Indikator paling praktis adalah KERTAS LAKMUS (merah dan biru), indikator universal/pH meter (skala 0–14), serta indikator alami dari bahan dapur seperti ekstrak kunyit, kol ungu, dan bunga sepatu.',
          'Saat larutan ASAM dicampur dengan larutan BASA dalam takaran tepat, keduanya saling meniadakan sifat korosifnya menghasilkan GARAM dan AIR—peristiwa ini disebut REAKSI NETRALISASI (prinsip kerja obat maag basa menetralkan asam lambung HCl berlebih!).'
        ],
        poin: [
          'ASAM (pH < 7): melepas ion H⁺ dalam air, terasa masam, korosif terhadap logam, memerahkan kertas lakmus biru.',
          'BASA (pH > 7): melepas ion OH⁻ dalam air, terasa licin di kulit seperti sabun, membirukan kertas lakmus merah.',
          'NETRAL (pH = 7): tidak mengubah warna lakmus merah maupun biru (air suling, larutan garam NaCl, larutan gula).',
          'Indikator alami kunyit: kuning cerah pada asam/netral, berubah menjadi MERAH BATA/JINGGA TUA pada basa!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Uji Lakmus, Indikator Alami & Reaksi Netralisasi',
        isi: [
          'Hafalkan aturan super pendek lakmus: ASAM → MERAH (M-M), BASA → BIRU (B-B), NETRAL → TETAP!'
        ],
        tabel: {
          headers: ['Sifat Larutan', 'Skala pH', 'Lakmus Merah', 'Lakmus Biru', 'Contoh Zat'],
          rows: [
            ['Asam', 'pH < 7 (0–6,9)', 'Tetap MERAH', 'Berubah MERAH', 'Cuka (CH₃COOH), jeruk, HCl lambung, air aki'],
            ['Netral', 'pH = 7', 'Tetap MERAH', 'Tetap BIRU', 'Air murni (H₂O), larutan garam dapur (NaCl)'],
            ['Basa', 'pH > 7 (7,1–14)', 'Berubah BIRU', 'Tetap BIRU', 'Sabun, soda kue, obat maag Mg(OH)₂, air kapur'],
          ],
        },
        poin: [
          'Penerapan netralisasi nyata: tanah pertanian terlalu asam diberi kapur pertanian (basa); sengatan lebah yang asam diredakan dengan larutan soda kue (basa lemah).'
        ],
        rumus: [
          { label: 'Aturan Lakmus', teks: 'Asam → Merah–Merah (pH < 7)  ·  Basa → Biru–Biru (pH > 7)  ·  Netral → Tetap (pH = 7)' },
          { label: 'Netralisasi', teks: 'Asam + Basa → Garam + Air   (contoh: HCl + NaOH → NaCl + H₂O)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Membaca Tabel Hasil Uji Lakmus & Latihan Pikir',
        isi: [
          'Soal paling populer di kelas 7–9 adalah menyajikan tabel pengujian 4 larutan tak dikenal (P, Q, R, S) dengan lakmus merah dan lakmus biru, lalu meminta kita mengelompokkannya.'
        ],
        poin: [
          'Latihan pikir obat maag: mengapa sakit maag (kelebihan asam HCl lambung) diobati memakai antasida mengandung Mg(OH)₂ atau Al(OH)₃? Karena sifat BASA-nya menetralkan asam lambung berlebih menjadi garam dan air!',
          'Latihan pikir kekuatan pH: larutan ber-pH 2 jauh lebih asam daripada larutan ber-pH 5 (makin kecil angka pH, makin kuat asamnya).'
        ],
        contohAnalog: {
          tanya: 'Tiga larutan diuji dengan kertas lakmus: Larutan X membuat lakmus merah jadi biru dan lakmus biru tetap biru; Larutan Y membuat kedua lakmus menjadi merah; Larutan Z tidak mengubah warna keduanya. Kelompokkan sifat X, Y, Z beserta perkiraan rentang pH-nya!',
          langkah: [
            'Larutan X menghasilkan Biru–Biru → sifatnya BASA dengan rentang pH > 7 (misalnya air sabun atau soda kue).',
            'Larutan Y menghasilkan Merah–Merah → sifatnya ASAM dengan rentang pH < 7 (misalnya cuka atau sari jeruk).',
            'Larutan Z tidak mengubah warna (Merah tetap merah, Biru tetap biru) → sifatnya NETRAL dengan pH = 7 (misalnya air suling atau larutan garam dapur).'
          ],
          hasil: 'X = Basa (pH > 7), Y = Asam (pH < 7), dan Z = Netral (pH = 7).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Arah Skala pH Asam & Aturan Satu Kertas Lakmus!',
        isi: [
          'Dua jebakan ini sering menjatuhkan siswa saat membaca hasil uji laboratorium.'
        ],
        poin: [
          'Menguji hanya dengan LAKMUS MERAH yang tetap merah BELUM cukup menyimpulkan larutan itu asam—bisa jadi larutannya NETRAL! Wajib uji dengan KEDUA kertas lakmus (merah dan biru).',
          'Makin RENDAH pH (mendekati 0), sifat asam makin KUAT (pH 1 lebih asam daripada pH 6); sebaliknya makin TINGGI pH (mendekati 14), sifat basa makin KUAT.',
          'Air hujan alami sedikit asam (~pH 5,6), dan hujan asam akibat polusi gas SO₂/NO₂ bisa turun di bawah pH 5 serta merusak bangunan dan tanaman.'
        ],
      },
    ],
    ringkasCepat: [
      'Asam (pH < 7) melepas H⁺ dan mengubah lakmus menjadi Merah–Merah; Basa (pH > 7) melepas OH⁻ dan mengubah lakmus menjadi Biru–Biru.',
      'Larutan netral (pH = 7) tidak mengubah warna lakmus merah maupun biru.',
      'Reaksi netralisasi: Asam + Basa → Garam + Air (contoh: obat maag menetralkan asam lambung).',
      'Selalu uji larutan memakai indikator (lakmus, pH meter, ekstrak kunyit/kol ungu)—jangan pernah mencicipi bahan kimia lab!'
    ],
  },
  'ipas-8b-massa-jenis': {
    id: 'ipas-8b-massa-jenis',
    mapel: 'ipas',
    kelas: [7, 8],
    judul: 'Massa Jenis & Peristiwa Terapung, Melayang, Tenggelam',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 8 },
    labRef: 'sd-wujud',
    keywords: ['massa jenis', 'kerapatan zat', 'terapung melayang tenggelam', 'hukum archimedes', 'gelas ukur', 'gram per cm kubik', 'kapal baja terapung'],
    visual: {
      svg: V220A.svgDensityBeaker('Pengaruh Massa Jenis (ρ = m ÷ V) pada Posisi Benda dalam Zat Cair'),
      caption: 'Benda terapung jika massa jenisnya lebih kecil dari zat cair, melayang jika sama, dan tenggelam jika lebih besar.',
      alt: 'Tiga gelas ukur berisi air menunjukkan benda terapung (massa jenis lebih kecil), melayang (sama), dan tenggelam (lebih besar).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mana Lebih Berat: 1 kg Kapas atau 1 kg Besi? Rahasia Massa Jenis!',
        isi: [
          'Satu kilogram kapas dan satu kilogram besi beratnya SAMA PERSIS (sama-sama 1 kg!), tetapi 1 kg kapas butuh sekarung besar sedangkan 1 kg besi hanya sebesar kepalan tangan! Mengapa? Karena partikel besi tersusun jauh lebih PADAT (rapat) dalam setiap sentimeter kubik volumenya.',
          'Ukuran kepadatan materi tiap satuan volume inilah yang disebut MASSA JENIS (lambang huruf Yunani ρ, dibaca "rho"), dengan rumus ρ = massa (m) ÷ volume (V). Setiap zat murni memiliki massa jenis khas seperti sidik jari: air murni = 1 g/cm³, es = 0,92 g/cm³ (itu sebabnya es batu terapung di air!), minyak ≈ 0,8 g/cm³, aluminium = 2,7 g/cm³, besi = 7,9 g/cm³, dan emas = 19,3 g/cm³.',
          'Massa jenis jugalah yang menentukan apakah benda terapung, melayang, atau tenggelam: mengapa kapal pesiar baja raksasa bisa terapung padahal massa jenis baja 7,9 g/cm³? Karena lambung kapal dibuat BERONGGA berisi banyak udara sehingga massa jenis RATA-RATA seluruh kapal lebih kecil daripada air laut!'
        ],
        poin: [
          'Terapung: ρ_benda < ρ_zat cair (gaya apung mampu menopang benda di permukaan).',
          'Melayang: ρ_benda = ρ_zat cair (benda diam di tengah cairan tanpa menyentuh dasar).',
          'Tenggelam: ρ_benda > ρ_zat cair (benda turun menyentuh dasar wadah).',
          'Mengukur volume batu tak beraturan memakai gelas ukur: V_batu = V_akhir (setelah batu masuk) − V_awal!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Segitiga Massa Jenis (m – ρ – V) & Konversi Satuan SI',
        isi: [
          'Gunakan segitiga rumus untuk mencari ρ, m, atau V dan perhatikan faktor konversi 1.000 antara g/cm³ dan kg/m³.'
        ],
        visual: {
          svg: V220A.svgTriangleFormula('Segitiga Rumus Massa Jenis (m – ρ – V)', 'm', 'ρ', 'V', [
            'Massa Jenis:  ρ = m ÷ V  (g/cm³ atau kg/m³)',
            'Massa Benda:  m = ρ × V',
            'Volume Benda: V = m ÷ ρ',
          ], 'Konversi super cepat: 1 g/cm³ = 1.000 kg/m³ (tinggal kali atau bagi 1.000!)'),
          caption: 'Massa (m) berada di puncak segitiga; samakan pasangan satuan (g dengan cm³, atau kg dengan m³).',
          alt: 'Segitiga rumus massa jenis dengan m di puncak dan rho serta V di dasar lengkap tiga rumus turunannya.',
        },
        poin: [
          'Pasangan satuan WAJIB cocok: gram (g) berpasangan dengan cm³ (mL) → g/cm³; kilogram (kg) berpasangan dengan m³ → kg/m³.',
          'Jika balok besi dipotong menjadi dua bagian sama besar, massa dan volumenya jadi setengah, tetapi MASSA JENIS-nya TETAP SAMA karena bahannya tidak berubah!'
        ],
        tabel: {
          headers: ["Jenis Zat", "Massa Jenis (g/cm³)", "Massa Jenis (kg/m³)", "Posisi dalam Air Murni"],
          rows: [
            ["Minyak goreng", "≈ 0,80", "800", "Terapung di atas air"],
            ["Es batu", "0,92", "920", "Terapung (ρ_es < ρ_air)"],
            ["Air murni", "1,00", "1.000", "Acuan (melayang jika ρ = 1)"],
            ["Aluminium", "2,70", "2.700", "Tenggelam"],
            ["Besi / Baja pejal", "7,90", "7.900", "Tenggelam (kecuali dibentuk berongga)"],
            ["Emas murni", "19,30", "19.300", "Tenggelam sangat cepat"],
          ],
        },
        rumus: [
          { label: 'Rumus Massa Jenis', teks: 'ρ = m ÷ V   ·   m = ρ × V   ·   V = m ÷ ρ' },
          { label: 'Konversi Satuan', teks: '1 g/cm³ = 1.000 kg/m³   (misal: 2,7 g/cm³ = 2.700 kg/m³)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Mengukur Massa Jenis Batu di Gelas Ukur & Latihan Pikir',
        isi: [
          'Di laboratorium IPA, timbangan mengukur massa (m) dan gelas ukur berpancuran mengukur volume benda tak beraturan (V = V₂ − V₁) untuk mengidentifikasi jenis logam.'
        ],
        poin: [
          'Latihan pikir telur & garam: telur segar tenggelam di air tawar, tetapi saat air ditaburi banyak garam, massa jenis air garam MENINGKAT hingga sama/lebih besar dari telur sehingga telur MELAYANG atau TERAPUNG!',
          'Latihan pikir es batu: mengapa bongkahan es gunung di kutub selalu mengapung? Karena ρ_es (0,92 g/cm³) < ρ_air laut (1,03 g/cm³).'
        ],
        contohAnalog: {
          tanya: 'Sebuah logam tak beraturan bermassa 216 gram dimasukkan ke gelas ukur yang mula-mula berisi 50 mL air. Permukaan air naik menjadi 130 mL. Hitung massa jenis logam tersebut dalam g/cm³ dan kg/m³, lalu tentukan apakah logam itu terapung atau tenggelam di air!',
          langkah: [
            'Hitung volume logam dari kenaikan air (ingat 1 mL = 1 cm³): V = 130 − 50 = 80 cm³.',
            'Hitung massa jenisnya: ρ = m ÷ V = 216 g ÷ 80 cm³ = 2,7 g/cm³ (ciri khas logam aluminium!).',
            'Konversi ke kg/m³ (× 1.000): 2,7 × 1.000 = 2.700 kg/m³.',
            'Bandingkan dengan air (1 g/cm³): karena 2,7 > 1, logam tersebut TENGGELAM di dalam air.'
          ],
          hasil: 'Massa jenis logam adalah 2,7 g/cm³ (2.700 kg/m³) dan logam tersebut tenggelam di air.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Benda Dipotong Massa Jenisnya Tetap & Cek Selisih Gelas Ukur!',
        isi: [
          'Tiga kekeliruan ini paling sering muncul di soal massa jenis kelas 7–8.'
        ],
        poin: [
          'JANGAN memasukkan angka akhir gelas ukur (130 mL) langsung sebagai volume batu! Volume batu adalah SELISIH kenaikan air: 130 − 50 = 80 cm³.',
          'Memotong sebatang emas jadi potongan kecil TIDAK mengecilkan massa jenisnya—emas seberat 1 gram dan emas 1 kg sama-sama bermassa jenis 19,3 g/cm³.',
          'Jangan langsung membagi gram dengan m³ tanpa menyamakan satuan terlebih dahulu!'
        ],
      },
    ],
    ringkasCepat: [
      'Massa jenis ρ = m ÷ V menyatakan kerapatan zat tiap satuan volume (1 g/cm³ = 1.000 kg/m³).',
      'Benda terapung bila ρ_benda < ρ_cair, melayang bila ρ_benda = ρ_cair, dan tenggelam bila ρ_benda > ρ_cair.',
      'Volume benda tak beraturan diukur lewat selisih kenaikan air di gelas ukur: V = V_akhir − V_awal.',
      'Massa jenis bergantung pada jenis bahannya, tidak berubah walau benda dipotong lebih kecil.'
    ],
  },
  'ipas-8c-suhu-kalor': {
    id: 'ipas-8c-suhu-kalor',
    mapel: 'ipas',
    kelas: [7, 8],
    judul: 'Suhu, Konversi Termometer, Pemuaian & Perpindahan Kalor',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 8 },
    labRef: 'smp-suhu',
    keywords: ['suhu termometer', 'konversi celcius fahrenheit kelvin', 'kalor', 'kalor jenis', 'asas black', 'konduksi konveksi radiasi', 'pemuaian zat'],
    visual: {
      svg: V220A.svgCompareCards('Tiga Cara Perpindahan Kalor (Dari Suhu Tinggi → Rendah)', [
        { badge: 'KONDUKSI', head: 'Rambat Tanpa Pindah Partikel', line1: 'Terjadi pada ZAT PADAT (logam/sendok panas)', line2: 'Partikel bergetar estafet meneruskan panas' },
        { badge: 'KONVEKSI', head: 'Aliran Partikel Zat Mengalir', line1: 'Terjadi pada ZAT CAIR & GAS (air mendidih, angin darat/laut)', line2: 'Zat panas ringan naik, zat dingin berat turun' },
        { badge: 'RADIASI', head: 'Pancaran Tanpa Medium', line1: 'Lewat gelombang elektromagnetik (ruang hampa!)', line2: 'Panas Matahari ke Bumi & hangat dekat api unggun' },
      ], 'Konversi Skala Suhu — Rasio C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5'),
      caption: 'Kalor selalu mengalir alami dari benda bersuhu lebih tinggi menuju benda bersuhu lebih rendah lewat 3 cara.',
      alt: 'Tiga kartu membandingkan perpindahan kalor secara konduksi, konveksi, dan radiasi beserta contoh dan perbandingan skala suhu.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bedakan Suhu (Derajat Panas) dengan Kalor (Energi Panas)',
        isi: [
          'SUHU adalah ukuran derajat panas atau dingin suatu benda yang diukur dengan TERMOMETER (skala Celcius, Reamur, Fahrenheit, dan satuan SI Kelvin). Sementara KALOR (Q, satuan Joule atau kalori) adalah energi panas yang BERPINDAH karena adanya perbedaan suhu—selalu mengalir dari benda panas ke benda dingin hingga tercapai suhu setimbang.',
          'Bayangkan satu cangkir air mendidih 100 °C dan satu panci besar air mendidih 100 °C: SUHU keduanya sama (100 °C), tetapi panci besar menyimpan KALOR jauh lebih banyak karena massanya jauh lebih besar!',
          'Pemberian kalor pada benda dapat menimbulkan dua akibat: menaikkan suhu (Q = m · c · ΔT) atau mengubah wujud pada suhu tetap (kalor laten: Q = m · L). Selain itu, benda yang dipanaskan akan MEMUAI (bertambah panjang/volume)—itulah alasan rel kereta api diberi celah sambungan dan kabel listrik dipasang agak kendur!'
        ],
        poin: [
          'Rasio 4 skala termometer: C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5.',
          'Titik tetap bawah (es mencair) – atas (air mendidih): C (0–100), R (0–80), F (32–212), K (273–373).',
          'Asas Black (pencampuran air panas & dingin): Q_lepas (benda panas) = Q_terima (benda dingin).',
          'Termos air panas mencegah ketiga perpindahan kalor sekaligus: ruang hampa (cegah konduksi & konveksi) + dinding kaca berlapis perak mengilap (pantulkan radiasi!).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Konversi Suhu & Perhitungan Kalor (Q = m · c · ΔT)',
        isi: [
          'Pastikan seluruh satuan konsisten: jika kalor jenis c dalam J/(kg·°C), maka massa m WAJIB dalam kilogram (kg).'
        ],
        tabel: {
          headers: ['Konversi / Rumus', 'Persamaan', 'Contoh Cepat'],
          rows: [
            ['Celcius → Kelvin (SI)', 'K = C + 273 (atau +273,15)', '27 °C = 27 + 273 = 300 K'],
            ['Celcius → Fahrenheit', 'F = (9/5 × C) + 32', '25 °C = (9/5 × 25) + 32 = 45 + 32 = 77 °F'],
            ['Fahrenheit → Celcius', 'C = 5/9 × (F − 32)', '68 °F = 5/9 × (68 − 32) = 5/9 × 36 = 20 °C'],
            ['Kalor Naik Suhu', 'Q = m × c × ΔT  (ΔT = T_akhir − T_awal)', '2 kg air naik 10 °C → 2 × 4.200 × 10 = 84.000 J'],
            ['Kalor Ubah Wujud (Melebur)', 'Q = m × L  (suhu tetap selama mencair)', '0,5 kg es melebur → 0,5 × 336.000 = 168.000 J'],
          ],
        },
        poin: [
          'Kalor jenis air murni sangat besar: c_air = 4.200 J/(kg·°C) = 1 kal/(g·°C) — 1 kalori ≈ 4,2 Joule.'
        ],
        rumus: [
          { label: 'Kalor & Asas Black', teks: 'Q = m · c · ΔT   ·   Q_lebur = m · L   ·   Q_lepas = Q_terima' },
          { label: 'Skala Suhu', teks: 'F = 9/5 C + 32   ·   C = 5/9 (F − 32)   ·   R = 4/5 C   ·   K = C + 273' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Kalor Pemanasan Air & Konversi Fahrenheit + Latihan Pikir',
        isi: [
          'Saat memanaskan air di teko, makin besar massa air dan makin besar kenaikan suhunya, makin banyak energi kalor (dan makin lama waktu di kompor) yang diperlukan.'
        ],
        poin: [
          'Latihan pikir konveksi: terjadinya angin laut (siang hari daratan cepat panas → udara darat naik → angin bertiup dari laut ke darat) dan angin darat (malam hari) adalah contoh nyata KONVEKSI!',
          'Latihan pikir warna baju: mengapa baju hitam terasa lebih gerah di siang terik daripada baju putih? Karena warna hitam/gelap lebih kuat MENYERAP RADIASI panas matahari.'
        ],
        contohAnalog: {
          tanya: 'Air bermassa 1,5 kg bersuhu awal 25 °C dipanaskan hingga bersuhu 85 °C. Jika kalor jenis air 4.200 J/(kg·°C), berapa kilojoule (kJ) kalor yang diperlukan?',
          langkah: [
            'Hitung kenaikan suhu air: ΔT = T_akhir − T_awal = 85 − 25 = 60 °C.',
            'Masukkan ke rumus Q = m × c × ΔT: Q = 1,5 × 4.200 × 60.',
            'Hitung mudah: 1,5 × 4.200 = 6.300, lalu 6.300 × 60 = 378.000 Joule.',
            'Ubah ke kilojoule (÷ 1.000): 378.000 ÷ 1.000 = 378 kJ.'
          ],
          hasil: 'Kalor yang diperlukan untuk memanaskan air tersebut adalah 378.000 J atau 378 kJ.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Ingat Urutan ±32 pada Fahrenheit & Satuan kg pada Q = m·c·ΔT!',
        isi: [
          'Tiga kesalahan ini paling sering memotong poin di bab suhu & kalor.'
        ],
        poin: [
          'Dari F ke C, KURANGI 32 DULU di dalam kurung baru dikali 5/9! Dari C ke F, KALI 9/5 DULU baru ditambah 32! Jangan terbalik urutan kurungnya.',
          'Jika massa air diberikan dalam GRAM (misal 500 g) sedangkan c dalam J/(kg·°C), ubah dulu 500 g = 0,5 kg!',
          'Selama es 0 °C sedang mencair menjadi air 0 °C, kalor tetap diserap tetapi SUHU TIDAK NAIK (tetap 0 °C) karena energi dipakai memutus ikatan wujud padat.'
        ],
      },
    ],
    ringkasCepat: [
      'Suhu adalah derajat panas (C, R, F, K), sedangkan kalor (Q) adalah energi panas yang berpindah dari panas ke dingin.',
      'Rasio skala suhu C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5 (Kelvin tanpa tanda derajat °).',
      'Kalor menaikkan suhu: Q = m · c · ΔT; mengubah wujud: Q = m · L; pencampuran memakai Asas Black (Q_lepas = Q_terima).',
      'Perpindahan kalor terjadi lewat konduksi (padat), konveksi (aliran cair/gas), dan radiasi (pancaran tanpa medium).'
    ],
  },
  'ipas-9a-usaha-pesawat-tuas': {
    id: 'ipas-9a-usaha-pesawat-tuas',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Usaha, Daya & Pesawat Sederhana (Tuas, Katrol, Bidang Miring)',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 9 },
    labRef: 'smp-tuas',
    keywords: ['usaha daya', 'pesawat sederhana', 'tuas pengungkit', 'keuntungan mekanis', 'lengan kuasa lengan beban', 'katrol tetap bergerak', 'bidang miring'],
    visual: {
      svg: V220A.svgLever('Keseimbangan Tuas (W × Lb = F × Lk) & Keuntungan Mekanis (KM)'),
      caption: 'Memperpanjang lengan kuasa (Lk) membuat kita mampu mengangkat beban berat (W) dengan gaya kecil (F).',
      alt: 'Diagram tuas menampilkan titik tumpu T, beban W dengan lengan beban Lb, dan gaya kuasa F dengan lengan kuasa Lk lebih panjang.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Mendorong Tembok Hingga Berkeringat Usahanya = 0 Joule?',
        isi: [
          'Dalam fisika, USAHA (W, satuan Joule) baru terjadi apabila ada gaya (F) yang menyebabkan benda BERPINDAH tempat sejauh s searah gaya: W = F × s! Jika kamu mendorong tembok sekuat tenaga namun tembok tidak bergeser sedikit pun (s = 0), maka usaha fisikanya tepat 0 Joule. Adapun laju usaha per detik disebut DAYA (P = W ÷ t, satuan Watt).',
          'PESAWAT SEDERHANA adalah alat mekanik yang memudahkan pekerjaan dengan memperkecil gaya yang perlu kita keluarkan (atau mengubah arah gaya): terdiri atas Tuas/Pengungkit, Bidang Miring, Katrol, dan Roda Berporos.',
          'Seberapa besar alat itu meringankan gaya diukur oleh KEUNTUNGAN MEKANIS (KM = Beban W ÷ Gaya Kuasa F). Ingat: pesawat sederhana meringankan GAYA (F lebih kecil), tetapi TIDAK pernah memperkecil total USAHA—karena jarak tarikan menjadi lebih panjang!'
        ],
        poin: [
          'Tuas Jenis I (Tumpu di tengah: B – T – K): gunting, tang, jungkat-jungkit, linggis.',
          'Tuas Jenis II (Beban di tengah: T – B – K): gerobak dorong roda satu, pembuka tutup botol, pemecah kemiri.',
          'Tuas Jenis III (Kuasa di tengah: T – K – B): pinset, sekop, stapler, lengan bawah manusia saat mengangkat beban.',
          'Bidang miring (tangga, jalan berkelok di gunung, sekrup, baji/kapak): makin landai & panjang papan (s), makin kecil gaya dorong F!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Rumus Usaha, Daya & Keuntungan Mekanis Pesawat Sederhana',
        isi: [
          'Kenali hafalan posisi tengah Tuas: Jenis 1 = Tumpu (T), Jenis 2 = Beban (B), Jenis 3 = Kuasa (K) → singkat "T – B – K"!'
        ],
        tabel: {
          headers: ['Pesawat Sederhana', 'Rumus Keseimbangan', 'Keuntungan Mekanis (KM)'],
          rows: [
            ['Tuas / Pengungkit', 'W × Lb = F × Lk', 'KM = W ÷ F = Lk ÷ Lb'],
            ['Bidang Miring (panjang s, tinggi h)', 'W × h = F × s', 'KM = W ÷ F = s ÷ h'],
            ['Katrol Tetap (1 tali penahan)', 'F = W (ubah arah tarikan ke bawah)', 'KM = 1'],
            ['Katrol Bebas/Bergerak (2 tali)', 'F = ½ × W', 'KM = 2'],
            ['Sistem Katrol Majemuk (Takal)', 'F = W ÷ n (n = jumlah tali penopang)', 'KM = n'],
          ],
        },
        poin: [
          'Jika beberapa gaya bekerja segaris pada benda, hitung dulu resultan gaya ΣF (searah dijumlah, berlawanan dikurang) sebelum menghitung W = ΣF × s.'
        ],
        rumus: [
          { label: 'Usaha & Daya', teks: 'W = F × s (Joule)   ·   P = W ÷ t (Watt = J/s)' },
          { label: 'Tuas & Bidang Miring', teks: 'W × Lb = F × Lk   ·   F = (W × h) ÷ s' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Penerapan Papan Truk, Linggis & Latihan Pikir',
        isi: [
          'Supir truk memakai papan miring panjang untuk menaikkan drum berat ke bak truk—karena jalan miring memanjangkan s, gaya dorong yang dibutuhkan jauh lebih ringan daripada mengangkat vertikal!'
        ],
        poin: [
          'Latihan pikir bidang miring: drum seberat 600 N dinaikkan ke bak setinggi h = 1,5 m lewat papan sepanjang s = 4,5 m → KM = 4,5 ÷ 1,5 = 3 → gaya dorong F = 600 ÷ 3 = 200 N.',
          'Latihan pikir daya: usaha 1.200 J dilakukan selama 20 detik → Daya P = 1.200 ÷ 20 = 60 Watt.'
        ],
        contohAnalog: {
          tanya: 'Sebuah batu seberat 450 N akan diungkit menggunakan batang linggis (tuas jenis I) sepanjang 2,5 m. Titik tumpu diletakkan 0,5 m dari batu. Berapakah gaya kuasa minimum yang harus diberikan di ujung satunya dan berapa keuntungan mekanisnya?',
          langkah: [
            'Tentukan lengan beban (jarak batu ke titik tumpu): Lb = 0,5 m.',
            'Hitung lengan kuasa (sisa panjang batang dari tumpu ke tangan): Lk = 2,5 − 0,5 = 2,0 m.',
            'Hitung Keuntungan Mekanis: KM = Lk ÷ Lb = 2,0 ÷ 0,5 = 4.',
            'Hitung gaya kuasa: F = W ÷ KM = 450 ÷ 4 = 112,5 N (cek: 450 × 0,5 = 225 dan 112,5 × 2,0 = 225 ✓).'
          ],
          hasil: 'Gaya kuasa minimum adalah 112,5 N dengan keuntungan mekanis KM = 4.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Panjang Total Batang dengan Lengan Kuasa (Lk)!',
        isi: [
          'Tiga kesalahan klasik ini sering terjadi saat mengerjakan soal tuas dan bidang miring.'
        ],
        poin: [
          'Pada tuas jenis I, panjang batang total 2,5 m BUKAN lengan kuasa! Lk diukur dari TITIK TUMPU ke KUASA (2,5 − 0,5 = 2,0 m).',
          'Pada bidang miring, s adalah panjang PAPAN MIRING-nya (hipotenusa), bukan panjang alas mendatar di tanah! Jika soal memberi alas dan tinggi, cari s dengan Pythagoras dulu.',
          'Usaha memerlukan PERPINDAHAN (s > 0)—membawa tas berat sambil berdiri diam di halte usahanya 0 Joule!'
        ],
      },
    ],
    ringkasCepat: [
      'Usaha W = F × s (Joule) terjadi bila gaya menghasilkan perpindahan; Daya P = W ÷ t (Watt).',
      'Hafalkan titik tengah tuas "T–B–K": Jenis I (Tumpu: gunting), Jenis II (Beban: gerobak), Jenis III (Kuasa: pinset).',
      'Tuas: W × Lb = F × Lk (KM = Lk ÷ Lb); Bidang miring: KM = s ÷ h; Katrol: tetap (1), bebas (2), majemuk (n tali).',
      'Pesawat sederhana meringankan gaya F dengan memperpanjang jarak tarikan, tanpa mengurangi total usaha.'
    ],
  },
  'ipas-9b-listrik-hukum-ohm': {
    id: 'ipas-9b-listrik-hukum-ohm',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Listrik Dinamis, Hukum Ohm, Hambatan & Energi Listrik',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 9 },
    labRef: 'smp-ohm',
    keywords: ['hukum ohm', 'kuat arus listrik', 'tegangan volt', 'hambatan resistor', 'rangkaian seri paralel resistor', 'daya listrik', 'energi listrik kwh', 'hukum kirchhoff'],
    visual: {
      svg: V220A.svgTriangleFormula('Segitiga Hukum Ohm (V – I – R)', 'V', 'I', 'R', [
        'Tegangan:   V = I × R   (Volt)',
        'Kuat Arus:  I = V ÷ R   (Ampere)',
        'Hambatan:   R = V ÷ I   (Ohm, Ω)',
      ], 'Analogi pipa air: V = tekanan pompa · I = deras aliran arus · R = sempitnya hambatan pipa'),
      caption: 'Kuat arus (I) berbanding lurus dengan tegangan (V) dan berbanding terbalik dengan hambatan (R).',
      alt: 'Segitiga Hukum Ohm dengan V di atas serta I dan R di bawah lengkap tiga rumus tegangan, arus, dan hambatan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Analogi Pipa Air untuk Memahami Tegangan (V), Arus (I), dan Hambatan (R)',
        isi: [
          'Agar Listrik Dinamis mudah dibayangkan, samakan kabel listrik seperti pipa air! TEGANGAN (V, Volt) adalah tekanan pompa yang mendorong muatan listrik. KUAT ARUS (I, Ampere) adalah banyaknya aliran listrik yang lewat setiap detik (I = Q ÷ t). HAMBATAN (R, Ohm/Ω) adalah sempitnya pipa yang menahan aliran.',
          'HUKUM OHM menyatukan ketiganya: makin besar dorongan tegangan V, arus I makin deras; sebaliknya makin besar hambatan R, arus I makin kecil (I = V ÷ R).',
          'Bila beberapa resistor digabung SERI, hambatannya saling menjumlah (R_s = R₁ + R₂) sehingga total hambatan makin besar dan arus mengecil. Bila digabung PARALEL, arus mendapat banyak jalan pintas sehingga hambatan total justru LEBIH KECIL daripada resistor terkecilnya (1/R_p = 1/R₁ + 1/R₂)!'
        ],
        poin: [
          'Hukum I Kirchhoff (titik cabang): jumlah arus masuk ke percabangan = jumlah arus keluar (ΣI_masuk = ΣI_keluar).',
          'Amperemeter mengukur arus (dipasang SERI); Voltmeter mengukur tegangan (dipasang PARALEL terhadap komponen).',
          'Pada rangkaian SERI: arus (I) di setiap resistor SAMA, sedangkan tegangan (V) terbagi.',
          'Pada rangkaian PARALEL: tegangan (V) di setiap cabang SAMA, sedangkan arus (I) terbagi.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Rumus Hukum Ohm, Hambatan Gabungan & Biaya Listrik (kWh)',
        isi: [
          'Hitung juga biaya tagihan listrik rumah tangga memakai satuan kilowatt-jam (kWh = daya dalam kW × lama pemakaian dalam jam).'
        ],
        tabel: {
          headers: ['Besaran', 'Rumus', 'Satuan & Catatan'],
          rows: [
            ['Hukum Ohm', 'V = I × R  ·  I = V ÷ R', 'V (Volt), I (Ampere), R (Ω)'],
            ['Hambatan Seri', 'R_s = R₁ + R₂ + …', 'Selalu lebih besar dari tiap komponen'],
            ['Hambatan Paralel', '1/R_p = 1/R₁ + 1/R₂  (2 resistor: (R₁×R₂)/(R₁+R₂))', 'WAJIB dibalik di langkah akhir!'],
            ['Daya Listrik (P)', 'P = V × I = I² × R = V² ÷ R', 'Watt (W) · 1 kW = 1.000 W'],
            ['Energi Listrik (W)', 'W = P × t = V × I × t', 'Joule (W × detik) atau kWh (kW × jam)'],
          ],
        },
        poin: [
          'Menghitung biaya rekening listrik bulanan: (Total Watt × jam/hari × 30 hari ÷ 1.000) × tarif per kWh.'
        ],
        rumus: [
          { label: 'Paralel Cepat 2 Resistor', teks: 'R_p = (R₁ × R₂) ÷ (R₁ + R₂)   (khusus 2 hambatan!)' },
          { label: 'Daya & Energi', teks: 'P = V × I (Watt)   ·   Energi kWh = (P_watt × jam) ÷ 1.000' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Arus Rangkaian Paralel & Tagihan Listrik + Latihan Pikir',
        isi: [
          'Dengan memahami kWh, kamu bisa langsung memperkirakan berapa rupiah biaya menyalakan AC, kipas angin, atau lampu LED selama sebulan di rumah!'
        ],
        poin: [
          'Latihan pikir kWh: 4 lampu masing-masing 10 W menyala 5 jam/hari → energi harian = 4 × 10 × 5 = 200 Wh = 0,2 kWh → 30 hari = 6 kWh.',
          'Latihan pikir seri: baterai 12 V disambung seri dengan resistor 2 Ω dan 4 Ω → R_total = 6 Ω → I = 12 ÷ 6 = 2 A.'
        ],
        contohAnalog: {
          tanya: 'Dua buah hambatan masing-masing R₁ = 6 Ω dan R₂ = 3 Ω dipasang secara PARALEL lalu dihubungkan ke baterai 12 Volt. Hitung hambatan pengganti total (R_p) dan kuat arus utama (I) yang keluar dari baterai!',
          langkah: [
            'Hitung kebalikan hambatan paralel: 1/R_p = 1/6 + 1/3 = 1/6 + 2/6 = 3/6.',
            'WAJIB BALIK pecahannya untuk mendapatkan R_p: R_p = 6/3 = 2 Ω (cek: lebih kecil dari 3 Ω ✓; rumus cepat (6×3)/(6+3) = 18/9 = 2 Ω ✓).',
            'Hitung kuat arus utama dengan Hukum Ohm: I = V ÷ R_p = 12 V ÷ 2 Ω = 6 A.',
            'Bonus cek cabang: I₁ = 12/6 = 2 A dan I₂ = 12/3 = 4 A → total 2 + 4 = 6 A (Hukum Kirchhoff terpenuhi!).'
          ],
          hasil: 'Hambatan pengganti paralel R_p = 2 Ω dan kuat arus utama baterai I = 6 A.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Membalik Hasil 1/R_p dan Ubah Watt ke kW!',
        isi: [
          'Dua kesalahan ini menjadi penyumbang salah terbanyak di soal listrik SMP.'
        ],
        poin: [
          'Setelah menghitung 1/R_p = 3/6, jawaban R_p BUKAN 3/6 (0,5 Ω)! Kamu WAJIB MEMBALIK-nya menjadi 6/3 = 2 Ω!',
          'Cek kewajaran hambatan paralel: hasil R_p SELALU lebih kecil daripada nilai resistor terkecilnya (pada 6 Ω dan 3 Ω, R_p pasti < 3 Ω).',
          'Pada perhitungan tagihan listrik kWh, jangan lupa membagi total Watt-jam (Wh) dengan 1.000 agar menjadi kilowatt-jam (kWh) sebelum dikalikan tarif rupiah!'
        ],
      },
    ],
    ringkasCepat: [
      'Hukum Ohm: V = I × R (Volt = Ampere × Ohm); arus I mengalir sebanding V dan berbanding terbalik terhadap R.',
      'Seri: R_s = R₁ + R₂ (arus sama); Paralel: 1/R_p = 1/R₁ + 1/R₂ (tegangan sama, wajib dibalik untuk mendapat R_p).',
      'Hukum Kirchhoff: jumlah arus masuk ke titik cabang sama dengan jumlah arus keluar.',
      'Daya P = V × I (Watt), Energi W = P × t (Joule), dan rekening listrik memakai kWh = (Watt × jam) ÷ 1.000.'
    ],
  },
  'ipas-10a-sel-jaringan': {
    id: 'ipas-10a-sel-jaringan',
    mapel: 'ipas',
    kelas: [7, 8],
    judul: 'Struktur Sel Hewan, Sel Tumbuhan, Organel & Hierarki Jaringan',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 10 },
    labRef: 'sd-foto',
    keywords: ['struktur sel', 'sel hewan', 'sel tumbuhan', 'organel sel', 'mitokondria kloroplas', 'dinding sel vakuola', 'jaringan organ', 'mikroskop'],
    visual: {
      svg: V220A.svgCellCompare('Perbandingan Visual Sel Tumbuhan (Kaku, Berkloroplas) vs Sel Hewan (Lentur)'),
      caption: 'Tiga ciri pembeda paling mudah di bawah mikroskop: sel tumbuhan memiliki dinding sel kaku, kloroplas, dan vakuola besar.',
      alt: 'Diagram berdampingan membandingkan sel tumbuhan berbentuk kotak berdinding sel, vakuola besar, dan kloroplas dengan sel hewan berbentuk bulat lentur.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Sel Adalah Batu Bata Terkecil Kehidupan & Pabrik Mini Super Rapi',
        isi: [
          'Semua makhluk hidup—mulai dari bakteri tunggal hingga paus biru dan pohon beringin—tersusun atas unit struktural dan fungsional terkecil bernama SEL. Karena amat mikroskopis, kita membutuhkan MIKROSKOP untuk mengamatinya.',
          'Bayangkan satu sel seperti sebuah pabrik mini yang punya bagian-bagian khusus bernama ORGANEL: MEMBRAN SEL adalah satpam pintu gerbang yang mengatur zat masuk-keluar; SITOPLASMA adalah cairan tempat organel mengapung; NUKLEUS (inti sel) adalah ruang direktur penyimpan DNA pengendali semua aktivitas; MITOKONDRIA adalah pembangkit listrik penghasil energi (respirasi sel); dan RIBOSOM adalah mesin pembuat protein.',
          'Sel-sel sejenis yang bekerja sama membentuk JARINGAN → berbagai jaringan bergabung membentuk ORGAN (misal jantung, daun) → beberapa organ bersatu menjadi SISTEM ORGAN → akhirnya membentuk satu ORGANISME utuh!'
        ],
        poin: [
          'Hierarki organisasi kehidupan (dari terkecil): Sel → Jaringan → Organ → Sistem Organ → Organisme.',
          '3 organel khas SEL TUMBUHAN (tidak ada di sel hewan): DINDING SEL (selulosa kaku), KLOROPLAS (fotosintesis), dan VAKUOLA BESAR (penyimpan air/cadangan).',
          'Organel khas SEL HEWAN: LISOSOM (pencernaan intraseluler) dan SENTRIOL (pembelahan sel).',
          'Perbesaran total mikroskop cahaya = perbesaran lensa okuler × perbesaran lensa objektif.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Lengkap Fungsi Organel Utama & Perbandingan Sel',
        isi: [
          'Cocokkan nama setiap organel dengan fungsi utamanya melalui tabel ini.'
        ],
        tabel: {
          headers: ['Organel / Bagian Sel', 'Fungsi Utama', 'Sel Tumbuhan', 'Sel Hewan'],
          rows: [
            ['Inti Sel (Nukleus)', 'Pusat kendali seluruh aktivitas sel & penyimpan DNA', 'Ada', 'Ada'],
            ['Mitokondria', 'Respirasi sel penghasil energi (ATP)', 'Ada', 'Ada'],
            ['Membran Sel', 'Mengatur lalu lintas zat masuk & keluar (semipermeabel)', 'Ada', 'Ada'],
            ['Ribosom', 'Tempat sintesis (pembuatan) protein', 'Ada', 'Ada'],
            ['Dinding Sel & Kloroplas', 'Memberi bentuk kaku & tempat fotosintesis', 'ADA', 'Tidak ada'],
            ['Vakuola', 'Menyimpan air, cadangan makanan & menjaga turgor', 'Besar & tunggal', 'Kecil / tidak mencolok'],
            ['Lisosom & Sentriol', 'Mencerna sisa sel & membantu pembelahan sel', 'Umumnya tidak ada', 'ADA'],
          ],
        },
        poin: [
          'Jaringan utama tumbuhan: epidermis (pelindung), parenkim/palisade (fotosintesis), xilem & floem (pengangkut), meristem (aktif membelah untuk tumbuh).'
        ],
        rumus: [
          { label: 'Hierarki Kehidupan', teks: 'Sel → Jaringan → Organ → Sistem Organ → Organisme' },
          { label: 'Perbesaran Mikroskop', teks: 'M_total = M_okuler × M_objektif  (misal 10× × 40× = 400×)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Mengamati Bawang Merah vs Pipi di Mikroskop & Latihan Pikir',
        isi: [
          'Di kelas 7, siswa sering membandingkan preparat selaput bawang merah (sel tumbuhan berbentuk kotak tersusun rapat seperti batu bata!) dengan sel epitel pipi dalam (sel hewan berbentuk tidak teratur lentur).'
        ],
        poin: [
          'Latihan pikir: mengapa batang tumbuhan berkayu bisa berdiri tegak tanpa tulang rangka seperti hewan? Karena setiap sel tumbuhan dilindungi DINDING SEL dari selulosa yang kaku dan tekanan air dalam vakuolanya!',
          'Latihan pikir jaringan hewan: jaringan otot (gerak), saraf (hantar impuls), epitel (pelapis permukaan), dan ikat/darah (penghubung & pengangkut).'
        ],
        contohAnalog: {
          tanya: 'Di bawah mikroskop dengan lensa okuler 10× dan lensa objektif 40×, Farah mengamati sel berbentuk segienam kaku dengan butiran hijau di tepi dan rongga tengah besar berisi cairan. Berapa perbesaran totalnya, jenis sel apakah itu, dan apa nama butiran hijau serta rongga tengahnya?',
          langkah: [
            'Hitung perbesaran total mikroskop: 10× × 40× = 400× (empat ratus kali).',
            'Bentuk segienam kaku (berdinding sel), adanya butiran hijau, dan rongga tengah besar adalah ciri tegas SEL TUMBUHAN.',
            'Butiran hijau berisi klorofil untuk fotosintesis adalah KLOROPLAS (plastida).',
            'Rongga besar penyimpan air dan zat cadangan di tengah sel tumbuhan adalah VAKUOLA.'
          ],
          hasil: 'Perbesaran 400×; itu adalah sel tumbuhan dengan kloroplas (butiran hijau) dan vakuola (rongga besar).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Sel Tumbuhan Juga Punya Mitokondria & Membran Sel!',
        isi: [
          'Dua kesalahan ini sering mengecoh di ujian biologi SMP.'
        ],
        poin: [
          'JANGAN mengira sel tumbuhan hanya punya dinding sel tanpa membran sel! Sel tumbuhan punya KEDUANYA—membran sel berada tepat di sebelah dalam dinding sel.',
          'Sel tumbuhan TETAP punya MITOKONDRIA untuk menghasilkan energi (respirasi sel) di siang maupun malam hari, tidak hanya kloroplas!',
          'Bedakan organel (bagian kecil DI DALAM 1 sel, misal mitokondria) dengan ORGAN (kumpulan jaringan, misal jantung atau daun).'
        ],
      },
    ],
    ringkasCepat: [
      'Sel adalah unit terkecil kehidupan; urutannya Sel → Jaringan → Organ → Sistem Organ → Organisme.',
      'Nukleus mengendalikan sel, mitokondria menghasilkan energi, ribosom membuat protein, membran sel mengatur zat masuk-keluar.',
      'Sel tumbuhan khas memiliki dinding sel kaku, kloroplas, dan vakuola besar; sel hewan khas memiliki lisosom dan sentriol.',
      'Perbesaran total mikroskop adalah hasil kali perbesaran lensa okuler dan lensa objektif.'
    ],
  },
  'ipas-10b-sistem-organ-manusia': {
    id: 'ipas-10b-sistem-organ-manusia',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Sistem Organ Tubuh Manusia: Ekskresi, Gerak & Koordinasi',
    durasiMenit: 9,
    babRef: { mapel: 'ipas', index: 10 },
    labRef: 'smp-jantung',
    keywords: ['sistem organ manusia', 'sistem ekskresi', 'ginjal nefron urine', 'hati empedu', 'kulit keringat', 'sistem gerak rangka otot', 'sendi engsel peluru', 'sistem saraf'],
    visual: {
      svg: V220A.svgCompareCards('Empat Organ Sistem Ekskresi Manusia & Zat Sisa yang Dibuang', [
        { badge: '1. GINJAL', head: 'Menyaring Darah → Urine', line1: '3 tahap di nefron: Filtrasi → Reabsorpsi → Augmentasi', line2: 'Buang air berlebih, urea, dan garam mineral' },
        { badge: '2. PARU-PARU', head: 'Embuskan Gas Sisa', line1: 'Membuang karbon dioksida (CO₂) & uap air (H₂O)', line2: 'Sisa pembakaran glukosa di sel seluruh tubuh' },
        { badge: '3. HATI (LIVER)', head: 'Detoksifikasi & Empedu', line1: 'Menawarkan racun & merombak sel darah merah tua', line2: 'Menghasilkan cairan empedu (warna kuning feses/urine)' },
        { badge: '4. KULIT', head: 'Kelenjar Keringat', line1: 'Mengeluarkan keringat (air, garam, sedikit urea)', line2: 'Sekaligus menjaga suhu tubuh tetap stabil saat panas' },
      ], 'Ingat 4 organ ekskresi: Ginjal (urine) · Paru-paru (CO₂ + H₂O) · Hati (empedu) · Kulit (keringat)'),
      caption: 'Sistem ekskresi membuang zat sisa metabolisme agar tidak menumpuk menjadi racun di dalam darah.',
      alt: 'Empat kartu organ sistem ekskresi manusia: Ginjal, Paru-paru, Hati, dan Kulit beserta zat sisa yang dikeluarkan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kerja Sama Sistem Ekskresi, Sistem Gerak & Sistem Saraf',
        isi: [
          'Tubuh manusia menjalankan berbagai sistem organ secara bersamaan seperti orkestra. Ketika sel-sel tubuh selesai membakar makanan menjadi energi, terbentuk zat sisa metabolisme (seperti urea dan CO₂) yang beracun bila dibiarkan—di sinilah SISTEM EKSKRESI (ginjal, paru-paru, hati, kulit) bertugas menyaring dan membuangnya keluar tubuh.',
          'Unit penyaring mikroskopis di dalam ginjal disebut NEFRON, yang menghasilkan urine melalui 3 tahap berurutan: (1) FILTRASI di glomerulus (menyaring darah → urine primer), (2) REABSORPSI di tubulus proksimal (menyerap kembali zat berguna seperti glukosa & asam amino → urine sekunder), dan (3) AUGMENTASI di tubulus distal (menambah zat sisa tak terpakai → urine sesungguhnya).',
          'Sementara itu, kemampuan tubuh berlari dan menulis didukung SISTEM GERAK: tulang/rangka sebagai alat gerak PASIF, otot sebagai alat gerak AKTIF, dan SENDI sebagai engsel penghubung antartulang yang seluruh gerakannya dikendalikan oleh SISTEM SARAF (otak dan sumsum tulang belakang).'
        ],
        poin: [
          'Urutan saluran urine: Ginjal → Ureter → Kandung Kemih (penyimpanan) → Uretra (keluar).',
          '3 jenis otot: Otot Rangka/Lurik (sadar, di tulang), Otot Polos (tak sadar, di lambung/usus), Otot Jantung (tak sadar, bercabang, hanya di jantung).',
          'Jenis sendi gerak: Engsel (1 arah: siku, lutut), Peluru (segala arah: bahu, panggul), Putar (memutar: leher atlas), Pelana (2 arah: ibu jari).',
          'Gerak refleks (menarik tangan cepat saat menyentuh panci panas) diproses singkat di SUMSUM TULANG BELAKANG agar super cepat!'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Tiga Tahap Pembentukan Urine di Nefron & Jenis Sendi',
        isi: [
          'Hafalkan urutan tahap pembentukan urine beserta tempat terjadinya (sering keluar di ujian kelas 8–9).'
        ],
        tabel: {
          headers: ['Tahap Urine', 'Tempat di Nefron', 'Proses & Hasil'],
          rows: [
            ['1. Filtrasi', 'Glomerulus (Kapsul Bowman)', 'Penyaringan darah (protein & sel darah tertahan) → Urine Primer'],
            ['2. Reabsorpsi', 'Tubulus Kontortus Proksimal (TKP)', 'Penyerapan kembali glukosa, asam amino, sebagian air → Urine Sekunder'],
            ['3. Augmentasi', 'Tubulus Kontortus Distal (TKD)', 'Penambahan ion sisa/obat tak terpakai → Urine Sesungguhnya'],
          ],
        },
        poin: [
          'Indikator gangguan ginjal: adanya PROTEIN di urine → kerusakan filtrasi glomerulus (albuminuria); adanya GLUKOSA di urine → gagal reabsorpsi / diabetes melitus.'
        ],
        rumus: [
          { label: 'Urutan Nefron', teks: 'Filtrasi (Glomerulus) → Reabsorpsi (TKP) → Augmentasi (TKD)' },
          { label: 'Alat Gerak', teks: 'Tulang = Pasif  ·  Otot = Aktif (berkontraksi & berelaksasi)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Mendiagnosis Uji Urine & Gerak Otot Antagonis + Latihan Pikir',
        isi: [
          'Saat kamu menekuk lengan (mengangkat buku), otot BISEP di lengan atas berkontraksi (memendek dan menggembung) sedangkan otot TRISEP di belakang berelaksasi—kerja dua otot berlawanan ini disebut otot antagonis.'
        ],
        poin: [
          'Latihan pikir sendi: mengapa bahu bisa diputar 360° saat berenang sedangkan lutut hanya bisa menekuk ke satu arah? Karena bahu memakai SENDI PELURU sedangkan lutut memakai SENDI ENGSEL!',
          'Latihan pikir gerak biasa vs refleks: gerak biasa lewat OTAK, sedangkan gerak refleks kilat (kedip mata / sentuh panas) lewat SUMSUM TULANG BELAKANG.'
        ],
        contohAnalog: {
          tanya: 'Hasil pemeriksaan laboratorium menunjukkan urine seorang pasien mengandung cukup banyak protein (albumin), padahal pada orang sehat protein tidak boleh lolos ke urine. Tahap pembentukan urine dan bagian nefron manakah yang kemungkinan mengalami gangguan?',
          langkah: [
            'Pada ginjal sehat, molekul besar seperti protein dan sel darah merah seharusnya tertahan sejak tahap penyaringan pertama.',
            'Tahap penyaringan pertama darah disebut FILTRASI, yang berlangsung di GLOMERULUS.',
            'Jika protein lolos sampai ke urine, artinya saringan pada glomerulus mengalami kebocoran/kerusakan (gangguan albuminuria).'
          ],
          hasil: 'Gangguan terjadi pada tahap filtrasi di bagian glomerulus nefron ginjal.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Feses Bukan Hasil Ekskresi & Jangan Tertukar Ureter vs Uretra!',
        isi: [
          'Tiga perbedaan istilah biologi berikut wajib dikuasai dengan presisi.'
        ],
        poin: [
          'Pengeluaran feses lewat anus disebut DEFEKASI (sisa pencernaan yang tak diserap), BUKAN ekskresi! Ekskresi khusus membuang sisa metabolisme sel (urine, keringat, CO₂, empedu).',
          'URETER = dua saluran dari ginjal ke kandung kemih; URETRA = satu saluran pembuangan dari kandung kemih keluar tubuh (ingat: uretRA = keluar akhiR).',
          'Tulang BUKAN alat gerak aktif—tulang hanya bisa bergerak jika ditarik oleh kontraksi OTOT.'
        ],
      },
    ],
    ringkasCepat: [
      'Empat organ ekskresi manusia: Ginjal (urine), Paru-paru (CO₂ & uap air), Hati (empedu), dan Kulit (keringat).',
      'Pembentukan urine di nefron: Filtrasi (glomerulus) → Reabsorpsi (TKP) → Augmentasi (TKD).',
      'Sistem gerak: tulang (alat gerak pasif), otot (alat gerak aktif: lurik, polos, jantung), dan sendi (engsel, peluru, putar, pelana).',
      'Gerak sadar diproses oleh otak, sedangkan gerak refleks cepat diproses oleh sumsum tulang belakang.'
    ],
  },
  'ipas-10c-bioteknologi': {
    id: 'ipas-10c-bioteknologi',
    mapel: 'ipas',
    kelas: [9],
    judul: 'Bioteknologi Konvensional (Fermentasi) & Bioteknologi Modern',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 10 },
    keywords: ['bioteknologi', 'bioteknologi konvensional', 'bioteknologi modern', 'fermentasi', 'rhizopus oryzae tempe', 'saccharomyces cerevisiae', 'lactobacillus yogurt', 'rekayasa genetika'],
    visual: {
      svg: V220A.svgCompareCards('Bioteknologi Konvensional vs Bioteknologi Modern', [
        { badge: 'KONVENSIONAL', head: 'Fermentasi Mikroba Utuh', line1: 'Teknik sederhana, biaya murah, skala rumah/UMKM', line2: 'Contoh: tempe, tapai, roti, yogurt, keju, kecap, nata de coco' },
        { badge: 'MODERN', head: 'Rekayasa Genetika & DNA', line1: 'Manipulasi gen/DNA steril tingkat lab canggih', line2: 'Contoh: insulin bakteri, kultur jaringan, kloning, tanaman transgenik' },
      ], 'Kunci pembeda: Konvensional memakai mikroorganisme UTUH lewat fermentasi · Modern memodifikasi GEN/DNA!'),
      caption: 'Tempe dan yogurt di meja makan kita adalah produk bioteknologi konvensional yang sudah dimanfaatkan ratusan tahun.',
      alt: 'Dua kartu membandingkan bioteknologi konvensional berbasis fermentasi mikroba dengan bioteknologi modern berbasis rekayasa genetika.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mikroorganisme "Koki Tak Kasatmata" di Balik Tempe, Roti & Yogurt',
        isi: [
          'Bioteknologi adalah pemanfaatan makhluk hidup (terutama mikroorganisme seperti jamur dan bakteri) beserta bagian-bagiannya untuk menghasilkan barang dan jasa bermanfaat bagi manusia—mulai dari pangan bergizi hingga obat penyelamat nyawa.',
          'BIOTEKNOLOGI KONVENSIONAL mengandalkan proses FERMENTASI menggunakan mikroorganisme utuh secara alami. Contohnya, jamur Rhizopus oryzae menumbuhkan benang-benang putih (hifa) yang mengikat kedelai rebus menjadi TEMPE yang lebih mudah dicerna dan kaya protein!',
          'BIOTEKNOLOGI MODERN melangkah lebih dalam hingga tingkat molekuler/DNA (rekayasa genetika). Ilmuwan dapat menyisipkan gen penghasil hormon INSULIN manusia ke dalam plasmid bakteri E. coli sehingga bakteri tersebut memproduksi insulin murni dalam jumlah besar untuk membantu penderita diabetes!'
        ],
        poin: [
          'Fermentasi roti oleh ragi Saccharomyces cerevisiae menghasilkan gas CO₂ yang membuat adonan roti mengembang empuk!',
          'Bakteri Lactobacillus bulgaricus mengubah gula susu (laktosa) menjadi asam laktat sehingga susu mengental masam menjadi YOGURT.',
          'Kultur jaringan menumbuhkan potongan kecil jaringan tanaman unggul di media steril menjadi ribuan bibit seragam identik bebas penyakit.',
          'Dampak bioteknologi modern tetap perlu dikaji etika dan keamanannya (biosafety) agar tidak mengganggu keseimbangan keanekaragaman hayati.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Wajib Hafal Pasangan Mikroorganisme & Produk Bioteknologi',
        isi: [
          'Tabel pasangan produk pangan dan nama ilmiah mikroorganismenya adalah bahan favorit ujian kelas 9.'
        ],
        tabel: {
          headers: ['Produk Pangan', 'Bahan Dasar', 'Mikroorganisme Berperan', 'Jenis Mikroba'],
          rows: [
            ['Tempe', 'Kacang kedelai', 'Rhizopus oryzae', 'Jamur (Fungi)'],
            ['Tapai & Roti', 'Singkong/ketan & tepung', 'Saccharomyces cerevisiae', 'Jamur Ragi (Khamir)'],
            ['Kecap & Tauco', 'Kedelai hitam', 'Aspergillus wentii', 'Jamur (Fungi)'],
            ['Oncom', 'Bungkil kacang tanah', 'Neurospora crassa', 'Jamur (Fungi)'],
            ['Yogurt & Keju', 'Susu segar', 'Lactobacillus bulgaricus / Streptococcus', 'Bakteri'],
            ['Nata de Coco', 'Air kelapa', 'Acetobacter xylinum', 'Bakteri (penghasil selulosa)'],
          ],
        },
        poin: [
          'Produk bioteknologi modern: insulin rekombinan (diabetes), vaksin mRNA/rekombinan, tanaman Bt tahan hama, kultur jaringan anggrek/pisang, dan bayi tabung.'
        ],
        rumus: [
          { label: 'Fermentasi Alkohol/Roti', teks: 'Glukosa —(Saccharomyces)→ Etanol + CO₂ (bikin roti mengembang!) + Energi' },
          { label: 'Fermentasi Asam Laktat', teks: 'Laktosa Susu —(Lactobacillus)→ Asam Laktat (yogurt kental & masam)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Mengapa Adonan Roti Mengembang? & Latihan Pikir',
        isi: [
          'Saat membuat donat atau roti, ibu menutup adonan beragi dengan kain lembap di tempat hangat sekitar 1 jam. Ragi bekerja memecah gula dan melepaskan gelembung gas CO₂ yang terperangkap di jaringan gluten tepung sehingga adonan mengembang dua kali lipat!'
        ],
        poin: [
          'Latihan pikir: mengapa tapai singkong yang disimpan terlalu lama terasa berair dan berbau alkohol tajam? Karena ragi terus memfermentasi gula menjadi etanol!',
          'Latihan pikir kultur jaringan: apa kelebihan kultur jaringan dibandingkan menanam biji biasa? Menghasilkan bibit dalam jumlah sangat banyak dalam waktu singkat, seragam, dan sifatnya 100% sama dengan induk unggul.'
        ],
        contohAnalog: {
          tanya: 'Bu Nina ingin mengolah kedelai menjadi tempe dan air kelapa menjadi nata de coco. Mikroorganisme apakah yang masing-masing digunakan, dan termasuk bioteknologi konvensional atau modernkah kedua usaha tersebut?',
          langkah: [
            'Pembuatan tempe dari kedelai memanfaatkan jamur RHIZOPUS ORYZAE yang menghasilkan hifa pengikat kedelai.',
            'Pembuatan nata de coco dari air kelapa memanfaatkan bakteri ACETOBACTER XYLINUM yang membentuk lapisan selulosa kenyal.',
            'Karena keduanya menggunakan mikroorganisme utuh lewat proses fermentasi sederhana tanpa mengubah susunan DNA, keduanya termasuk BIOTEKNOLOGI KONVENSIONAL.'
          ],
          hasil: 'Tempe memakai Rhizopus oryzae dan nata de coco memakai Acetobacter xylinum; keduanya termasuk bioteknologi konvensional.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Jamur Tempe vs Kecap dan Gas Pengembang Roti!',
        isi: [
          'Tiga pasangan berikut paling sering tertukar di ujian kelas 9.'
        ],
        poin: [
          'TEMPE = Rhizopus oryzae; KECAP = Aspergillus wentii; TAPAI/ROTI = Saccharomyces cerevisiae. Jangan tertukar ketiganya!',
          'Gas yang membuat adonan roti mengembang adalah KARBON DIOKSIDA (CO₂), BUKAN oksigen!',
          'Hidroponik (menanam di air bernutrisi tanpa tanah) adalah teknik budidaya pertanian—bukan rekayasa genetika/bioteknologi modern.'
        ],
      },
    ],
    ringkasCepat: [
      'Bioteknologi konvensional memakai fermentasi mikroorganisme utuh (tempe, roti, tapai, yogurt, kecap, nata de coco).',
      'Bioteknologi modern memodifikasi gen/DNA secara steril (insulin rekombinan, kultur jaringan, tanaman transgenik, kloning).',
      'Hafalkan pasangan inti: Tempe (Rhizopus), Roti/Tapai (Saccharomyces), Kecap (Aspergillus), Yogurt (Lactobacillus), Nata de Coco (Acetobacter).',
      'Pada pembuatan roti, ragi menghasilkan gas CO₂ yang terperangkap di adonan sehingga roti mengembang empuk.'
    ],
  },
  'g1-ipas-smp-gerak-newton': {
    id: 'g1-ipas-smp-gerak-newton',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Gerak Lurus (GLB, GLBB), Percepatan & Tiga Hukum Newton',
    durasiMenit: 9,
    labRef: 'sd-gravitasi',
    keywords: ['gerak lurus', 'glb glbb', 'kelajuan kecepatan', 'percepatan', 'hukum newton', 'hukum kelembaman inersia', 'resultan gaya', 'aksi reaksi'],
    visual: {
      svg: V220A.svgCompareCards('Tiga Hukum Gerak Newton & Rumus Dasar Gerak Lurus', [
        { badge: 'Hukum I Newton', head: 'Kelembaman (ΣF = 0)', line1: 'Diam tetap diam · Bergerak tetap lurus beraturan', line2: 'Contoh: tubuh terdorong ke depan saat bus direm mendadak' },
        { badge: 'Hukum II Newton', head: 'Percepatan (ΣF = m × a)', line1: 'Percepatan a = ΣF ÷ m (berbanding lurus gaya, terbalik massa)', line2: 'Contoh: mendorong troli kosong jauh lebih ringan daripada penuh' },
        { badge: 'Hukum III Newton', head: 'Aksi = −Reaksi', line1: 'Gaya sama besar, arah BERLAWANAN, bekerja pada 2 benda beda', line2: 'Contoh: roket sembur gas ke bawah → roket melesat ke atas' },
        { badge: 'GLB vs GLBB', head: 'Tetap vs Berubah Teratur', line1: 'GLB: kecepatan v TETAP (a = 0) → s = v × t', line2: 'GLBB: percepatan a TETAP → a = (v_t − v_0) ÷ t' },
      ], 'Perhatikan beda Massa (m, kg, tetap di mana saja) vs Berat (W = m × g, Newton, berubah di Bulan!)'),
      caption: 'Tiga Hukum Newton menjelaskan seluruh gerak benda dari bus yang direm hingga peluncuran roket luar angkasa.',
      alt: 'Empat kartu merangkum Hukum I, II, III Newton serta perbedaan Gerak Lurus Beraturan (GLB) dan Berubah Beraturan (GLBB).',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Tubuh Terdorong ke Depan Saat Bus Direm Mendadak?',
        isi: [
          'Ketika kamu berdiri di bus yang melaju kencang lalu sopir menginjak rem mendadak, kakimu berhenti bersama lantai bus tetapi badan atasmu tetap ingin terus melaju sehingga terdorong ke depan! Sifat malas mengubah keadaan gerak inilah KELEMBAMAN (Inersia) — inti dari HUKUM I NEWTON (ΣF = 0). Itulah alasan sabuk pengaman mobil wajib dipakai!',
          'HUKUM II NEWTON (ΣF = m × a) menjelaskan bagaimana gaya menghasilkan percepatan: makin besar resultan gaya (ΣF) yang mendorong benda, percepatan (a) makin besar; makin besar massa benda (m), percepatannya makin kecil. Adapun HUKUM III NEWTON (F_aksi = −F_reaksi) menjelaskan mengapa saat mendayung perahu kita mendorong air ke BELAKANG agar air mendorong perahu melaju ke DEPAN!',
          'Dalam kinematika, bedakan pula JARAK (total panjang lintasan, skalar) dengan PERPINDAHAN (garis lurus dari posisi awal ke akhir, vektor), serta GLB (kecepatan konstan, a = 0) dengan GLBB (kecepatan berubah teratur tiap detik, a konstan, seperti buah jatuh bebas).'
        ],
        poin: [
          'Kelajuan = Jarak ÷ waktu; Kecepatan = Perpindahan ÷ waktu.',
          'GLB (Gerak Lurus Beraturan): v konstan, a = 0, tetesan oli di jalan jaraknya SAMA RATA.',
          'GLBB dipercepat (misal bola jatuh / turunan): a > 0, jarak antar titik makin LEBAR; GLBB diperlambat (dilempar ke atas / direm): a < 0, jarak makin RAPAT.',
          'Resultan gaya segaris (ΣF): gaya searah DIJUMLAHKAN, gaya berlawanan arah DIKURANGKAN.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus GLB, GLBB, Hukum II Newton & Berat Benda',
        isi: [
          'Gunakan tabel rumus inti mekanika SMP ini (pastikan massa dalam kg, gaya dalam N, waktu dalam detik).'
        ],
        tabel: {
          headers: ['Besaran', 'Rumus', 'Satuan SI'],
          rows: [
            ['Kelajuan / GLB', 'v = s ÷ t   ·   s = v × t', 'm/s · m · s'],
            ['Percepatan (GLBB)', 'a = (v_t − v_0) ÷ t   ·   v_t = v_0 + a·t', 'm/s²'],
            ['Jarak GLBB', 's = v_0·t + ½·a·t²', 'meter (m)'],
            ['Hukum II Newton', 'ΣF = m × a   →   a = ΣF ÷ m', 'N = kg × m/s²'],
            ['Gaya Berat', 'W = m × g   (g Bumi ≈ 9,8 atau 10 m/s²)', 'Newton (N)'],
          ],
        },
        poin: [
          'Jika gaya mendorong ke kanan (F₁ + F₂) melawan gaya gesek ke kiri (f_g), maka resultan gaya ΣF = (F₁ + F₂) − f_g.'
        ],
        rumus: [
          { label: 'Hukum II Newton', teks: 'ΣF = m × a   ·   a = ΣF ÷ m' },
          { label: 'Percepatan & Berat', teks: 'a = (v_t − v_0) ÷ t   ·   W = m × g' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Percepatan Balok dari Resultan Gaya & Latihan Pikir',
        isi: [
          'Saat dua anak mendorong kotak bersamaan melawan gaya gesek lantai, cari dulu gaya bersih (resultan ΣF) baru dibagi massanya untuk mendapatkan percepatan.'
        ],
        poin: [
          'Latihan pikir perpindahan: pelari berlari ke Timur 40 m lalu berbalik ke Barat 15 m → Jarak tempuh = 40 + 15 = 55 m, sedangkan Perpindahan = 40 − 15 = 25 m ke Timur!',
          'Latihan pikir berat di Bulan: astronot bermassa 60 kg beratnya di Bumi 60 × 10 = 600 N, di Bulan (g ≈ 1,6 m/s²) beratnya 96 N, tetapi MASSA-nya tetap 60 kg!'
        ],
        contohAnalog: {
          tanya: 'Sebuah peti bermassa 8 kg ditarik ke kanan oleh gaya F₁ = 28 N dan F₂ = 12 N, sementara gaya gesek lantai ke kiri sebesar 16 N. Hitung resultan gaya dan percepatan peti tersebut!',
          langkah: [
            'Jumlahkan gaya yang searah ke kanan: F_kanan = 28 N + 12 N = 40 N.',
            'Kurangkan dengan gaya gesek yang berlawanan ke kiri: ΣF = 40 N − 16 N = 24 N ke kanan.',
            'Gunakan Hukum II Newton: a = ΣF ÷ m = 24 N ÷ 8 kg = 3 m/s².',
            'Arah percepatan sama dengan arah resultan gaya, yaitu ke kanan.'
          ],
          hasil: 'Resultan gaya sebesar 24 N ke kanan dan percepatan peti sebesar 3 m/s² ke kanan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Massa (kg) dengan Berat (N) & Cek Tanda Perlambatan!',
        isi: [
          'Tiga kesalahan ini paling sering muncul di bab gerak dan Hukum Newton.'
        ],
        poin: [
          'MASSA (satuan kg) menyatakan banyak materi benda dan SELALU TETAP di Bumi maupun Bulan; BERAT (satuan Newton, W = m × g) adalah gaya tarik gravitasi yang berubah tergantung planetnya.',
          'Jika benda MELAMBAT (direm dari 20 m/s menjadi 8 m/s dalam 4 s), percepatannya bertanda NEGATIF: a = (8 − 20)/4 = −3 m/s².',
          'Benda yang bergerak dengan kecepatan TETAP (GLB, v konstan) percepatannya a = 0 sehingga resultan gayanya ΣF = 0 (Hukum I Newton), BUKAN karena tidak ada gaya sama sekali!'
        ],
      },
    ],
    ringkasCepat: [
      'GLB memiliki kecepatan tetap (a = 0, s = v·t); GLBB memiliki percepatan tetap a = (v_t − v_0) ÷ t.',
      'Hukum I Newton (ΣF = 0, kelembaman), Hukum II Newton (ΣF = m × a), Hukum III Newton (F_aksi = −F_reaksi).',
      'Jarak adalah total panjang lintasan; perpindahan adalah jarak lurus dari titik awal ke titik akhir.',
      'Massa (kg) tetap di mana saja, sedangkan berat (W = m × g, Newton) bergantung pada gravitasi tempat.'
    ],
  },
  'g1-ipas-smp-getaran-gelombang': {
    id: 'g1-ipas-smp-getaran-gelombang',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Getaran, Gelombang Transversal–Longitudinal & Cepat Rambat',
    durasiMenit: 9,
    labRef: 'smp-bunyi',
    keywords: ['getaran bandul', 'frekuensi hz', 'periode getaran', 'gelombang transversal', 'gelombang longitudinal', 'panjang gelombang lambda', 'cepat rambat gelombang', 'resonansi'],
    visual: {
      svg: V220A.svgWaveOptics('Anatomi Gelombang Transversal: Amplitudo (A), Bukit, Lembah & 1 Panjang Gelombang (λ)', 'wave'),
      caption: 'Satu gelombang transversal terdiri atas tepat 1 bukit + 1 lembah (panjangnya disebut lambda, λ).',
      alt: 'Kurva gelombang sinus transversal menunjukkan amplitudo A, bukit, lembah, dan jarak satu panjang gelombang lambda.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Gerak Bolak-Balik Bandul (Getaran) Menjadi Rambatan Gelombang',
        isi: [
          'GETARAN adalah gerak bolak-balik secara teratur melewati titik setimbang (seperti ayunan bandul A–B–C–B–A = 1 getaran penuh; dari A ke C saja baru ½ getaran!). Simpangan terjauh dari titik setimbang disebut AMPLITUDO (A).',
          'Dua besaran kembar yang saling berkebalikan adalah FREKUENSI (f = banyak getaran tiap 1 detik, satuan Hertz/Hz) dan PERIODE (T = waktu yang dibutuhkan untuk 1 getaran penuh, satuan detik). Makin cepat bergetar, f makin besar dan T makin kecil (f = 1/T).',
          'GELOMBANG adalah getaran yang MERAMBAT memindahkan ENERGI (tanpa memindahkan zat mediumnya secara permanen—lihat pelampung di danau yang hanya naik-turun di tempat saat riak lewat!). Berdasarkan arah getarnya, gelombang terbagi dua: TRANSVERSAL (tegak lurus arah rambat: tali, permukaan air, cahaya → bukit & lembah) dan LONGITUDINAL (sejajar arah rambat: bunyi, slinki didorong → rapatan & regangan).'
        ],
        poin: [
          '1 gelombang transversal = 1 bukit + 1 lembah (jarak antara 2 puncak berdekatan juga = 1λ).',
          '1 gelombang longitudinal = 1 rapatan + 1 regangan.',
          'Gelombang MEKANIK (bunyi, air, tali) butuh medium; gelombang ELEKTROMAGNETIK (cahaya, radio, sinar-X) dapat merambat di ruang hampa.',
          'RESONANSI adalah peristiwa ikut bergetarnya suatu benda karena benda lain di dekatnya bergetar pada FREKUENSI YANG SAMA (prinsip kotak resonansi gitar & garpu tala).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rumus Frekuensi, Periode & Cepat Rambat Gelombang (v = λ × f)',
        isi: [
          'Periksa dulu jumlah gelombang (n) pada gambar dengan cermat sebelum menghitung λ = panjang total ÷ n!'
        ],
        tabel: {
          headers: ['Besaran', 'Rumus', 'Satuan & Tips Ingat'],
          rows: [
            ['Frekuensi (f)', 'f = n ÷ t   (atau f = 1 ÷ T)', 'Hz ("f = n per t" → banyak per detik)'],
            ['Periode (T)', 'T = t ÷ n   (atau T = 1 ÷ f)', 'sekon/detik ("T = waktu total ÷ n")'],
            ['Panjang Gelombang (λ)', 'λ = s_total ÷ n_gelombang', 'meter (m) — ubah cm ke m jika v dalam m/s'],
            ['Cepat Rambat (v)', 'v = λ × f   atau   v = λ ÷ T', 'm/s (atau v = s ÷ t)'],
          ],
        },
        poin: [
          'Pada bandul sederhana, periode ayunan HANYA dipengaruhi oleh panjang tali dan gravitasi (makin panjang tali, ayunan makin lambat / T makin besar)—TIDAK dipengaruhi berat beban atau amplitudo kecil!'
        ],
        rumus: [
          { label: 'Frekuensi & Periode', teks: 'f = n ÷ t   ·   T = t ÷ n   ·   f × T = 1' },
          { label: 'Cepat Rambat', teks: 'v = λ × f = λ ÷ T = s ÷ t' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung λ dan Cepat Rambat dari Grafik Gelombang + Latihan Pikir',
        isi: [
          'Soal paling sering di ujian SMP menampilkan gambar tali bergelombang lengkap dengan panjang total (misal 6 m) dan waktu rambat (misal 2 detik), lalu meminta f, T, λ, dan v.'
        ],
        poin: [
          'Latihan pikir bandul: bandul berayun A–B–C–B–A sebanyak 30 kali dalam 15 detik → f = 30 ÷ 15 = 2 Hz dan T = 15 ÷ 30 = 0,5 detik.',
          'Latihan pikir menghitung gelombang: 3 bukit + 2 lembah = 2,5 gelombang (karena tiap 1 bukit atau 1 lembah = 0,5 gelombang!).'
        ],
        contohAnalog: {
          tanya: 'Seutas tali digetarkan sehingga dalam waktu 2 detik terbentuk 2,5 gelombang penuh (3 bukit dan 2 lembah) sepanjang 5 meter. Tentukan panjang gelombang (λ), frekuensi (f), dan cepat rambat gelombang (v)!',
          langkah: [
            'Hitung panjang 1 gelombang (λ): panjang total dibagi jumlah gelombang → λ = 5 m ÷ 2,5 = 2 meter.',
            'Hitung frekuensi (f): jumlah gelombang dibagi waktu → f = 2,5 ÷ 2 detik = 1,25 Hz.',
            'Hitung cepat rambat gelombang: v = λ × f = 2 m × 1,25 Hz = 2,5 m/s.',
            'Cek cepat memakai v = s ÷ t: 5 m ÷ 2 s = 2,5 m/s (100% cocok!).'
          ],
          hasil: 'Panjang gelombang λ = 2 m, frekuensi f = 1,25 Hz, dan cepat rambat v = 2,5 m/s.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Keliru Menghitung Jumlah Bukit sebagai Jumlah Gelombang!',
        isi: [
          'Tiga kesalahan ini paling sering terjadi pada soal grafik gelombang SMP.'
        ],
        poin: [
          '1 bukit SAJA baru ½ gelombang, BUKAN 1 gelombang! Jadi 2 bukit + 2 lembah = 2 gelombang; 3 bukit + 2 lembah = 2,5 gelombang.',
          'Jangan tertukar f = n/t dengan T = t/n: ingat kata "Periode = Tempo (T)" sehingga huruf t (waktu) berada di ATAS pada T = t/n!',
          'Pada bandul A–B–C (B di tengah), lintasan A → B → C baru ½ getaran, dan A → B saja baru ¼ getaran.'
        ],
      },
    ],
    ringkasCepat: [
      'Frekuensi f = n ÷ t (Hz) dan Periode T = t ÷ n (detik) selalu saling berkebalikan (T = 1/f).',
      'Gelombang transversal (bukit + lembah = 1λ) bergetar tegak lurus rambat; longitudinal (rapatan + regangan = 1λ) sejajar rambat.',
      'Cepat rambat gelombang v = λ × f = λ ÷ T = s ÷ t.',
      'Satu bukit atau satu lembah bernilai ½ gelombang; resonansi terjadi saat dua benda berfrekuensi sama.'
    ],
  },
  'g1-ipas-smp-cahaya-optik': {
    id: 'g1-ipas-smp-cahaya-optik',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Cahaya, Persamaan Cermin–Lensa & Alat Optik (Mata & Kacamata)',
    durasiMenit: 9,
    labRef: 'smp-optik',
    keywords: ['alat optik', 'cermin cekung cembung', 'lensa cembung cekung', 'jarak fokus', 'perbesaran bayangan', 'miopi rabun jauh', 'hipermetropi rabun dekat', 'kekuatan lensa dioptri'],
    visual: {
      svg: V220A.svgWaveOptics('Pembentukan Bayangan pada Lensa Cembung (Sinar Istimewa & Titik Fokus F)', 'lens'),
      caption: 'Lensa cembung (+) dan cermin cekung (+) mengumpulkan sinar menuju titik fokus (f positif).',
      alt: 'Diagram optik lensa cembung dengan sumbu utama, titik fokus F1 dan F2, benda tegak di kiri, lintasan sinar istimewa, dan bayangan terbalik di kanan.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Cermin Cekung & Lensa Cembung Berfokus Positif (+), serta Cara Kerja Kacamata',
        isi: [
          'Cermin dan lensa lengkung bekerja dengan prinsip yang mirip persis—bedanya cermin MEMANTULKAN cahaya sedangkan lensa MEMBIASKAN (meneruskan) cahaya. Agar tidak bingung tanda fokus (f), hafalkan satu prinsip: alat yang MENGUMPULKAN cahaya (konvergen: Cermin CEKUNG & Lensa CEMBUNG) bertanda fokus POSITIF (+f); alat yang MENYEBARKAN cahaya (divergen: Cermin CEMBUNG & Lensa CEKUNG) bertanda fokus NEGATIF (−f)!',
          'Mata manusia sendiri adalah kamera biologis dengan LENSA CEMBUNG alami yang dapat mencembung/memipih (daya akomodasi) untuk memfokuskan bayangan tepat di RETINA.',
          'Jika bayangan jatuh DI DEPAN retina sehingga benda jauh tampak buram, itu rabun jauh (MIOPI) dan ditolong lensa CEKUNG (−) agar sinar disebar mundur ke retina. Jika bayangan jatuh DI BELAKANG retina sehingga membaca dekat tampak buram, itu rabun dekat (HIPERMETROPI) dan ditolong lensa CEMBUNG (+)!'
        ],
        poin: [
          'Persamaan umum cermin & lensa: 1/f = 1/s + 1/s\' (s = jarak benda, s\' = jarak bayangan, f = jarak fokus = ½R).',
          'Perbesaran bayangan: M = |s\' ÷ s| = |h\' ÷ h| (M > 1 diperbesar; M < 1 diperkecil; M = 1 sama besar).',
          'Tanda hasil s\': jika s\' POSITIF (+) → bayangan NYATA & TERBALIK; jika s\' NEGATIF (−) → bayangan MAYA & TEGAK!',
          'Kekuatan lensa kacamata (Dioptri): P = 100 ÷ f(cm) = 1 ÷ f(m).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Tanda Fokus, Sifat Bayangan & Cacat Mata (Kacamata)',
        isi: [
          'Gunakan panduan tanda positif-negatif ini agar perhitungan pecahan 1/f tidak pernah meleset.'
        ],
        tabel: {
          headers: ['Alat / Gangguan Mata', 'Jenis Fokus / Lensa', 'Tanda f', 'Sifat & Fungsi'],
          rows: [
            ['Cermin Cekung & Lensa Cembung', 'Konvergen (pengumpul)', 'Positif (+)', 'Bisa nyata terbalik (s > f) atau maya tegak diperbesar (s < f, lup!)'],
            ['Cermin Cembung & Lensa Cekung', 'Divergen (penyebar)', 'Negatif (−)', 'Bayangan SELALU maya, tegak, diperkecil'],
            ['Miopi (Rabun Jauh)', 'Lensa CEKUNG (−)', 'P = −100 ÷ PR(cm)', 'Bayangan di depan retina; PR = titik jauh mata'],
            ['Hipermetropi (Rabun Dekat)', 'Lensa CEMBUNG (+)', 'P = 4 − (100 ÷ PP(cm))', 'Bayangan di belakang retina; PP = titik dekat mata'],
          ],
        },
        poin: [
          'Aturan Ruang 5 (Cermin Cekung / Lensa Cembung): Nomor Ruang Benda + Nomor Ruang Bayangan = 5 (benda di R.II → bayangan di R.III, diperbesar!).'
        ],
        rumus: [
          { label: 'Cermin & Lensa', teks: '1/f = 1/s + 1/s\'   ·   M = |s\' ÷ s| = |h\' ÷ h|   ·   f = ½ R' },
          { label: 'Kekuatan Lensa', teks: 'P = 100 ÷ f_cm (Dioptri)  ·  Miopi: P = −100 ÷ PR_cm' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Jarak Bayangan Lensa Cembung & Kacamata Miopi + Latihan Pikir',
        isi: [
          'Dengan rumus 1/f = 1/s + 1/s\', kita bisa merancang kamera, lup, mikroskop, hingga menghitung ukuran kacamata minus.'
        ],
        poin: [
          'Latihan pikir kacamata miopi: seseorang hanya mampu melihat jelas paling jauh 200 cm (PR = 200 cm) → P = −100 ÷ 200 = −0,5 Dioptri (lensa cekung minus setengah!).',
          'Latihan pikir lup (kaca pembesar): agar tulisan tampak besar dan tegak (maya), letakkan benda di antara pusat lensa dan titik fokus (s < f)!'
        ],
        contohAnalog: {
          tanya: 'Sebuah benda setinggi 4 cm diletakkan 30 cm di depan lensa cembung yang memiliki jarak fokus 10 cm. Tentukan jarak bayangan (s\'), perbesaran (M), tinggi bayangan (h\'), dan sifat bayangannya!',
          langkah: [
            'Catat tanda: lensa cembung → f = +10 cm; s = 30 cm.',
            'Masukkan ke persamaan lensa: 1/s\' = 1/f − 1/s = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 = 1/15.',
            'Balik pecahannya: s\' = +15 cm (positif → bayangan NYATA dan TERBALIK).',
            'Hitung perbesaran: M = |15 ÷ 30| = 0,5× (diperkecil setengahnya) → tinggi bayangan h\' = 0,5 × 4 = 2 cm.'
          ],
          hasil: 'Jarak bayangan 15 cm, perbesaran 0,5×, tinggi 2 cm, dengan sifat nyata, terbalik, dan diperkecil.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Cermin vs Lensa & Jangan Lupa Membalik 1/s\'!',
        isi: [
          'Tiga kekeliruan ini paling sering muncul pada soal optik SMP.'
        ],
        poin: [
          'Cermin CEKUNG dan lensa CEMBUNG sama-sama positif (+); Cermin CEMBUNG dan lensa CEKUNG sama-sama negatif (−)! Jangan mengira "cekung selalu negatif".',
          'Setelah mendapat 1/s\' = 2/30, WAJIB dibalik menjadi s\' = 30/2 = 15 cm!',
          'Jika diketahui JARI-JARI KELENGKUNGAN (R = 20 cm), bagi 2 dulu menjadi f = 10 cm sebelum dimasukkan ke 1/f!'
        ],
      },
    ],
    ringkasCepat: [
      'Pengumpul sinar (cermin cekung & lensa cembung): fokus positif (+f); Penyebar sinar (cermin cembung & lensa cekung): fokus negatif (−f).',
      'Rumus utama: 1/f = 1/s + 1/s\' dan M = |s\' ÷ s|; s\' positif berarti nyata-terbalik, s\' negatif berarti maya-tegak.',
      'Miopi (rabun jauh, bayangan di depan retina) dibantu lensa cekung (−); Hipermetropi (rabun dekat) dibantu lensa cembung (+).',
      'Kekuatan lensa P = 100 ÷ f(cm) dalam satuan Dioptri; selalu bagi jari-jari kelengkungan R dengan 2 untuk mendapat f.'
    ],
  },
  'g1-ipas-smp-peredaran-darah': {
    id: 'g1-ipas-smp-peredaran-darah',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Sistem Peredaran Darah Ganda & Jantung Manusia',
    durasiMenit: 8,
    labRef: 'smp-jantung',
    keywords: ['peredaran darah ganda', 'jantung 4 ruang', 'serambi bilik', 'arteri dan vena', 'peredaran darah kecil', 'peredaran darah besar', 'sel darah merah putih keping darah', 'denyut jantung'],
    visual: {
      svg: vis220BodyFlow(
        'Alur Peredaran Darah Ganda (Kecil ke Paru & Besar ke Seluruh Tubuh)',
        [
          { head: 'Bilik Kanan (RV)', detail: 'Pompa darah miskin O₂', detail2: 'lewat arteri pulmonalis', bg: '#dbeafe', accent: '#1d4ed8' },
          { head: 'Paru-Paru', detail: 'Lepas CO₂ & ikat O₂', detail2: '→ Serambi Kiri (Kecil!)', bg: '#e0f2fe', accent: '#0284c7' },
          { head: 'Bilik Kiri (LV)', detail: 'Otot PALING TEBAL!', detail2: 'Pompa lewat Aorta', bg: '#fee2e2', accent: '#dc2626' },
          { head: 'Seluruh Tubuh', detail: 'Serahkan O₂ & sari', detail2: '→ Vena Cava → Serambi Kanan', bg: '#fce7f3', accent: '#be185d' },
        ],
        'Darah melewati jantung 2× dalam 1 siklus penuh (Peredaran Ganda) · Katup jantung cegah darah mengalir balik',
      ),
      caption: 'Sisi kanan jantung menangani darah miskin O₂ menuju paru-paru; sisi kiri jantung memompa darah kaya O₂ ke seluruh tubuh.',
      alt: 'Alur 4 tahap peredaran darah ganda dari bilik kanan ke paru-paru, lalu bilik kiri ke seluruh tubuh dan kembali ke serambi kanan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Ruang Jantung, Tiga Pembuluh Darah & Empat Komponen Darah',
        isi: [
          'Jantung manusia berukuran sekepalan tanganmu, namun mampu memompa ribuan liter darah setiap hari! Jantung terbagi menjadi 4 ruang bersekat rapat: 2 SERAMBI di atas (penerima darah masuk: Serambi Kanan & Serambi Kiri) dan 2 BILIK di bawah (pemompa darah keluar: Bilik Kanan & Bilik Kiri). Dinding BILIK KIRI adalah yang PALING TEBAL karena harus memompa darah bertekanan tinggi ke seluruh tubuh dari ujung kepala hingga kaki!',
          'Darah beredar tertutup di dalam 3 jenis pembuluh: ARTERI (nadi, membawa darah KELUAR dari jantung, dinding tebal elastis, denyut terasa), VENA (balik, membawa darah MENUJU jantung, punya banyak katup), dan KAPILER (pembuluh mikro berdinding 1 sel tempat pertukaran O₂, CO₂, dan sari makanan).',
          "Bayangkan jantung seperti stasiun pompa bertingkat dengan dua rute terpisah: sisi kanan mengirim darah \"kosong oksigen\" ke stasiun isi ulang di paru-paru (peredaran kecil), lalu sisi kiri yang berotot jauh lebih tebal memompa darah \"penuh oksigen\" keliling seluruh kota tubuh (peredaran besar)."
        ],
        poin: [
          'Peredaran Darah KECIL (Pulmonalis): Bilik Kanan → Arteri Pulmonalis → Paru-paru → Vena Pulmonalis → Serambi Kiri.',
          'Peredaran Darah BESAR (Sistemik): Bilik Kiri → Aorta → Seluruh Tubuh & Otak → Vena Cava → Serambi Kanan.',
          'Curah jantung ilustratif = denyut per menit (BPM) × volume per denyut (sekitar 70 mL pada model standar); aktivitas olahraga meningkatkan BPM untuk memasok O₂ lebih cepat ke otot!'
        ],
        tabel: {
          headers: ['Komponen Darah', 'Nama Biologi', 'Tugas Utama'],
          rows: [
            ['Sel Darah Merah', 'Eritrosit (berhemoglobin)', 'Mengikat & mengangkut oksigen (O₂) ke seluruh sel'],
            ['Sel Darah Putih', 'Leukosit', 'Pasukan imun melawan kuman, virus & infeksi'],
            ['Keping Darah', 'Trombosit', 'Membekukan darah saat terjadi luka (benang fibrin)'],
            ['Plasma Darah', 'Cairan darah (~55%)', 'Mengangkut sari makanan, hormon, protein & sisa CO₂'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Hafalan Kilat Sisi Kanan vs Kiri & Perbedaan Arteri vs Vena',
        isi: [
          'Ingat 2 huruf kunci: "Bilik = Buang/Pompa keluar", "Serambi = Sambut/Terima masuk"! Jadi semua peredaran darah selalu BERAWAL dari BILIK dan BERAKHIR di SERAMBI sisi seberangnya.'
        ],
        poin: [
          'Sisi KANAN jantung (Serambi Kanan & Bilik Kanan) selalu berisi darah MISKIN O₂ (kaya CO₂).',
          'Sisi KIRI jantung (Serambi Kiri & Bilik Kiri) selalu berisi darah KAYA O₂ (dari paru-paru).',
          'Katup trikuspidalis (kanan) dan bikuspidalis/mitral (kiri) memastikan darah mengalir satu arah dan tidak balik dari bilik ke serambi.'
        ],
        rumus: [
          { label: 'Peredaran Kecil', teks: 'Bilik Kanan → Arteri Pulmonalis → Paru-Paru → Vena Pulmonalis → Serambi Kiri' },
          { label: 'Peredaran Besar', teks: 'Bilik Kiri → Aorta → Seluruh Tubuh → Vena Cava → Serambi Kanan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Menelusuri Aliran Darah Kaya O₂ & Curah Jantung',
        isi: [
          'Lacak pembuluh mana yang dilewati setetes darah segar dari paru-paru sampai tiba di otot kaki.'
        ],
        poin: [
          'Latihan pikir curah jantung: Jika tokoh simulasi memiliki denyut 80 BPM dan setiap denyut memompa 70 mL darah, maka dalam 1 menit jantung memompa 80 × 70 = 5.600 mL darah!'
        ],
        contohAnalog: {
          tanya: 'Setelah mengambil oksigen segar di alveolus paru-paru, pembuluh darah dan ruang jantung manakah yang pertama kali dilewati darah kaya O₂ tersebut sebelum dipompa keluar ke aorta?',
          langkah: [
            "Setelah mengikat oksigen di alveolus paru-paru, darah kaya O₂ keluar dari paru menuju jantung lewat VENA PULMONALIS (pengecualian: vena berkadar O₂ tinggi).",
            "Darah kaya O₂ pertama kali masuk ke ruang atas kiri jantung, yaitu SERAMBI KIRI (atrium kiri).",
            "Melewati katup bikuspid/mitral, darah turun ke ruang pompa terkuat, yaitu BILIK KIRI (ventrikel kiri).",
            "Bilik kiri berkontraksi kuat mendorong darah keluar melalui pembuluh nadi terbesar AORTA menuju seluruh tubuh dan otak."
          ],
          hasil: 'Melewati vena pulmonalis → serambi kiri → bilik kiri → keluar lewat aorta.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Pengecualian Pembuluh Paru yang Sering Menjebak di Ujian!',
        isi: [
          'Jangan menghafal secara mentah bahwa "semua arteri kaya O₂ dan semua vena miskin O₂"!'
        ],
        poin: [
          'Definisi sejati: ARTERI = keluar dari jantung, VENA = menuju jantung! Ada 2 pengecualian wajib hafal: ARTERI PULMONALIS (keluar dari bilik kanan ke paru) justru membawa darah MISKIN O₂, sedangkan VENA PULMONALIS (dari paru ke serambi kiri) membawa darah KAYA O₂!',
          'Catatan keselamatan: angka denyut/curah di simulasi adalah model tokoh rekaan untuk belajar fisiologi, bukan alat diagnosis medis pribadi.',
          "Pada gambar anatomi jantung di buku/layar, sisi KIRI gambar adalah bagian KANAN tubuh (serambi & bilik kanan), karena kita melihat dada seseorang yang berhadapan dengan kita!"
        ],
      },
    ],
    ringkasCepat: [
      'Jantung memiliki 4 ruang: Serambi (menerima masuk) dan Bilik (memompa keluar); Bilik Kiri berdinding paling tebal.',
      'Peredaran kecil: Bilik Kanan → Paru-paru → Serambi Kiri; Peredaran besar: Bilik Kiri → Tubuh → Serambi Kanan.',
      'Arteri selalu keluar dari jantung; Vena selalu menuju jantung (pengecualian kandungan O₂ pada pembuluh pulmonalis).',
      'Eritrosit angkut O₂, Leukosit lawan kuman, Trombosit bekukan luka, Plasma angkut sari makanan.'
    ],
  },
  'g1-ipas-smp-keseimbangan-energi': {
    id: 'g1-ipas-smp-keseimbangan-energi',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Keseimbangan Energi Tubuh, Kalori & Metabolisme',
    durasiMenit: 7,
    labRef: 'smp-energi',
    keywords: ['keseimbangan energi', 'kalori dan kilojoule', 'metabolisme tubuh', 'energi masuk', 'energi keluar', 'respirasi seluler', 'atp', 'neraca energi'],
    visual: {
      svg: vis220BalanceScale('Neraca Energi Tubuh: Energi Masuk (Makanan) vs Energi Terpakai', 'Energi Masuk (kkal)', 'Energi Terpakai (kkal)', 'Seimbang = Masuk ≈ Terpakai · Defisit = Masuk < Terpakai (tubuh cepat lelah) · 1 kkal ≈ 4,184 kJ'),
      caption: 'Tubuh mengubah energi kimia dari makanan (kkal) menjadi energi gerak, panas tubuh, dan kerja organ dalam melalui metabolisme.',
      alt: 'Timbangan neraca keseimbangan energi masuk dari makanan dan energi terpakai oleh aktivitas tubuh',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Kalori Makanan & Bagaimana Tubuh Membakarnya Menjadi Energi?',
        isi: [
          'Di belakang kemasan susu atau biskuit, kamu sering melihat tulisan "Energi Total: 150 kkal". Kilokalori (kkal) adalah satuan energi kimia yang tersimpan dalam zat makanan (karbohidrat ~4 kkal/g, protein ~4 kkal/g, lemak ~9 kkal/g). Di dalam mitokondria sel tubuh kita, glukosa bereaksi dengan oksigen lewat RESPIRASI SELULER menghasilkan energi siap pakai (ATP), air, dan CO₂!',
          'Energi tubuh kita mengikuti prinsip NERACA ENERGI sederhana: ada Energi Masuk (dari makanan dan minuman) dan ada Energi Terpakai (untuk kerja organ dasar saat diam/BMR seperti jantung & otak + aktivitas fisik seperti berjalan, belajar, dan berolahraga). Bila energi terpakai jauh melebihi asupan, cadangan energi terkuras sehingga tubuh terasa lemas dan lelah.',
          "Bayangkan tubuh kita seperti ponsel pintar: makanan bergizi adalah pengisi daya (energi masuk), sedangkan berjalan, berpikir di kelas, dan detak jantung adalah pemakaian baterai (energi terpakai). Jika baterai terus dipakai tanpa diisi ulang cukup, tubuh otomatis masuk \"mode hemat daya\" sehingga terasa lemas dan lelah."
        ],
        poin: [
          'BMR (Basal Metabolic Rate) adalah energi minimal yang tetap dipakai tubuh bahkan saat tidur (untuk detak jantung, bernapas, dan menjaga suhu tubuh ~37 °C).',
          'Konversi ilmiah energi: 1 kkal = 4.184 Joule ≈ 4,184 kJ (dibulatkan dalam model sederhana: kJ ≈ kkal × 4.184 ÷ 1.000).',
          'Air putih, vitamin, dan mineral bernilai 0 kkal, namun sangat penting membantu reaksi metabolisme berjalan lancar!'
        ],
        tabel: {
          headers: ['Kondisi Neraca (Simulasi)', 'Hubungan Masuk vs Terpakai', 'Dampak pada Model Energi'],
          rows: [
            ['Seimbang', 'Energi Masuk ≈ Energi Terpakai', 'Cadangan energi stabil, tubuh bugar beraktivitas'],
            ['Surplus (Masuk Lebih Besar)', 'Energi Masuk > Energi Terpakai', 'Kelebihan energi disimpan sebagai glikogen/lemak cadangan'],
            ['Defisit (Terpakai Lebih Besar)', 'Energi Masuk < Energi Terpakai', 'Cadangan energi terpakai; bila terlalu besar tubuh cepat lelah'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Menghitung Selisih Neraca Energi & Konversi kkal ke kJ',
        isi: [
          'Untuk membandingkan asupan dan pengeluaran energi pada sebuah skenario aktivitas, hitung selisih mutlaknya terlebih dahulu, lalu konversikan ke kilojoule (kJ) bila diperlukan.'
        ],
        poin: [
          'Selisih energi = |Energi Masuk − Energi Terpakai| (kkal).',
          'Nilai kJ ≈ Math.round(selisih_kkal × 4.184 ÷ 1.000).'
        ],
        rumus: [
          { label: 'Respirasi Seluler', teks: 'C₆H₁₂O₆ (Glukosa) + 6O₂  →  6CO₂ + 6H₂O + Energi (ATP)' },
          { label: 'Konversi Satuan', teks: '1 kkal = 4.184 Joule ≈ 4,184 kJ' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Analog Menghitung Selisih Energi & Konversi ke Kilojoule',
        isi: [
          'Perhatikan bagaimana besar selisih energi dihitung dari asupan sarapan dan aktivitas bersepeda tokoh rekaan.'
        ],
        poin: [
          'Latihan pikir zat gizi: Mengapa 10 gram lemak (~90 kkal) mengandung energi lebih dari dua kali lipat 10 gram karbohidrat (~40 kkal)? Karena ikatan kimia molekul lemak menyimpan energi padat per gramnya!'
        ],
        contohAnalog: {
          tanya: 'Dalam simulasi tokoh rekaan, Koko memperoleh energi masuk sebesar 250 kkal dari bekal makan lalu memakai 350 kkal saat latihan lari. Berapa kkal selisih energinya, bagaimana status neracanya, dan kira-kira berapa kilojoule (kJ) besar selisih tersebut?',
          langkah: [
            "Catat kedua nilai: energi masuk = 250 kkal dan energi terpakai = 350 kkal.",
            "Bandingkan keduanya: karena 350 kkal > 250 kkal, status neraca adalah energi terpakai lebih besar (defisit sementara).",
            "Hitung besar selisihnya: 350 − 250 = 100 kkal.",
            "Konversikan ke kilojoule memakai 4.184 J/kkal: 100 × 4.184 ÷ 1.000 = 418,4 → dibulatkan ke bilangan bulat terdekat menjadi 418 kJ."
          ],
          hasil: 'Selisih energi 100 kkal (≈ 418 kJ) dengan status energi terpakai lebih besar.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Catatan Penting: Simulasi Edukatif & Jangan Diet Ekstrem saat Masa Tumbuh!',
        isi: [
          'Memahami kalori bertujuan membangun pola makan bergizi dan aktif bergerak, bukan membuat anak takut makan.'
        ],
        poin: [
          'Anak usia SD dan SMP sedang berada dalam masa pertumbuhan aktif sehingga tetap membutuhkan kecukupan energi, protein, vitamin, dan mineral setiap hari.',
          'Angka neraca energi di aplikasi adalah model edukatif untuk belajar konsep fisika-biologi, bukan rekomendasi diet medis.',
          "Jangan tertukar 1 kalori kecil di fisika (4,184 Joule) dengan 1 kilokalori / kkal pada label makanan (1.000 kalori = 4.184 Joule ≈ 4,184 kJ)!"
        ],
      },
    ],
    ringkasCepat: [
      'Energi kimia makanan diukur dalam kilokalori (1 kkal = 4.184 Joule ≈ 4,184 kJ).',
      'Respirasi seluler di mitokondria mengubah glukosa + O₂ menjadi CO₂ + H₂O + energi (ATP).',
      'Neraca energi membandingkan energi masuk (makanan) dengan energi terpakai (metabolisme dasar + aktivitas).',
      'Karbohidrat & protein menyumbang ~4 kkal/g, lemak ~9 kkal/g, sedangkan air dan vitamin menyumbang 0 kkal.'
    ],
  },
  'g1-ipas-smp-pewarisan-mendel': {
    id: 'g1-ipas-smp-pewarisan-mendel',
    mapel: 'ipas',
    kelas: [9],
    judul: 'Pewarisan Sifat Mendel, DNA & Persilangan Punnett',
    durasiMenit: 9,
    keywords: ['pewarisan sifat', 'hukum mendel', 'genotipe fenotipe', 'dominan resesif', 'diagram punnett', 'persilangan monohibrid', 'persilangan dihibrid', 'kromosom dna'],
    visual: {
      svg: V220A.svgPunnett('Diagram Punnett Persilangan Monohibrid Dominan Penuh (Bb × Bb)', ['B', 'b'], ['B', 'b'], ['BB', 'Bb', 'Bb', 'bb']),
      caption: 'Persilangan dua induk heterozigot (Bb × Bb) menghasilkan rasio genotipe 1 : 2 : 1 dan rasio fenotipe 3 : 1.',
      alt: 'Diagram Punnett 2 kali 2 menyilangkan gamet B dan b menghasilkan BB, Bb, Bb, dan bb beserta definisi dominan, resesif, genotipe, dan fenotipe.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Bentuk Rambut atau Warna Bunga Diwariskan dari Induk ke Anaknya?',
        isi: [
          'Di dalam inti sel terdapat pita cetak biru kehidupan bernama DNA yang tergulung rapi menjadi KROMOSOM. Potongan DNA yang membawa satu instruksi sifat tertentu (misalnya tinggi tanaman atau warna kelopak bunga) disebut GEN. Manusia memiliki 46 kromosom (23 pasang)—separuh diwariskan dari ibu dan separuh dari ayah!',
          'Gregor Mendel menemukan aturan pewarisan sifat lewat percobaan kacang ercis (Pisum sativum). Setiap sifat dikendalikan sepasang gen (alel): gen DOMINAN ditulis huruf besar (misal B = bulat) yang menutupi sifat gen RESESIF huruf kecil (b = keriput). Gen resesif baru muncul terlihat apabila berpasangan sesama huruf kecil (bb).',
          'Bedakan GENOTIPE (kode pasangan huruf tersembunyi seperti BB, Bb, bb) dengan FENOTIPE (sifat luar yang tampak oleh mata seperti "biji bulat" atau "biji keriput").'
        ],
        poin: [
          'Homozigot = pasangan huruf sama (BB homozigot dominan; bb homozigot resesif).',
          'Heterozigot = pasangan huruf berbeda (Bb); pada dominansi penuh, fenotipe Bb sama dengan sifat dominannya (B).',
          'Pada sifat INTERMEDIET (kodominan/tak dominan penuh), heterozigot memunculkan sifat CAMPURAN (contoh: bunga merah MM × putih mm → merah muda Mm)!',
          'Kromosom kelamin manusia: perempuan XX dan laki-laki XY (ayah menentukan peluang 50% anak laki-laki dan 50% perempuan).'
        ],
      },
      {
        id: 'rumus',
        judul: 'Rasio Wajib Hafal Persilangan Monohibrid & Dihibrid F₂',
        isi: [
          'Menguasai empat rasio standar persilangan F₂ berikut membuat soal genetika kelas 9 dapat diselesaikan sangat cepat.'
        ],
        tabel: {
          headers: ['Jenis Persilangan (F₁ × F₁)', 'Rasio Genotipe F₂', 'Rasio Fenotipe F₂'],
          rows: [
            ['Monohibrid Dominan Penuh (Bb × Bb)', '1 BB : 2 Bb : 1 bb', '3 Dominan : 1 Resesif (75% : 25%)'],
            ['Monohibrid Intermediet (Mm × Mm)', '1 MM : 2 Mm : 1 mm', '1 Merah : 2 Merah Muda : 1 Putih (25%:50%:25%)'],
            ['Uji Silang / Test Cross (Bb × bb)', '1 Bb : 1 bb', '1 Dominan : 1 Resesif (50% : 50%)'],
            ['Dihibrid Dominan Penuh (BbKk × BbKk)', '16 kombinasi kotak', '9 (B_K_) : 3 (B_kk) : 3 (bbK_) : 1 (bbkk)'],
          ],
        },
        poin: [
          'Cara cepat mencari jumlah macam gamet: 2ⁿ dengan n = banyaknya pasangan huruf HETEROZIGOT! (Contoh: BBkk → n = 0 → 2⁰ = 1 macam gamet Bk; BbKk → n = 2 → 2² = 4 macam gamet BK, Bk, bK, bk).'
        ],
        rumus: [
          { label: 'Jumlah Macam Gamet', teks: 'Banyak gamet = 2ⁿ  (n = jumlah alel heterozigot seperti Bb)' },
          { label: 'Dihibrid F₂ (9 : 3 : 3 : 1)', teks: 'Bagian unggul homozigot (BBKK) = 1/16 · Dominan ganda (B_K_) = 9/16' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Jumlah Anakan F₂ pada Persilangan Tanaman + Latihan Pikir',
        isi: [
          'Pemulia tanaman menggunakan hukum Mendel untuk menyilangkan varietas berbuah manis tetapi kecil dengan varietas berbuah besar tetapi asam agar muncul bibit unggul manis DAN besar!'
        ],
        poin: [
          'Latihan pikir intermediet: bunga pukul empat merah (MM) disilangkan dengan putih (mm) → F₁ semuanya merah muda (Mm). Jika F₁ disilangkan sesamanya dan lahir 80 tanaman F₂, berapa yang berbunga merah muda? (2/4) × 80 = 40 tanaman!',
          'Latihan pikir dihibrid: pada persilangan BbKk × BbKk menghasilkan 320 biji F₂, banyak biji bulat-kuning (rasio 9/16) = (9/16) × 320 = 180 biji.'
        ],
        contohAnalog: {
          tanya: 'Tanaman mangga berbatang tinggi homozigot (TT) disilangkan dengan mangga berbatang pendek (tt), dengan sifat tinggi dominan penuh. Jika keturunan pertama (F₁) disilangkan dengan sesamanya dan menghasilkan 64 bibit F₂, berapa bibit yang berbatang tinggi dan berapa yang berbatang pendek?',
          langkah: [
            'Persilangan P₁: TT × tt → gamet T dan t → seluruh keturunan F₁ bergenotipe Tt (100% berbatang tinggi heterozigot).',
            'Persilangan F₁ × F₁: Tt × Tt → tabel Punnett menghasilkan 1 TT : 2 Tt : 1 tt.',
            'Kelompokkan fenotipenya (dominan penuh): Tinggi (TT + Tt) = 3 bagian (3/4); Pendek (tt) = 1 bagian (1/4).',
            'Hitung dari 64 bibit: Tinggi = (3/4) × 64 = 48 bibit; Pendek = (1/4) × 64 = 16 bibit (cek: 48 + 16 = 64 ✓).'
          ],
          hasil: 'Diperoleh 48 bibit mangga berbatang tinggi dan 16 bibit berbatang pendek.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Genotipe vs Fenotipe dan Dominan Penuh vs Intermediet!',
        isi: [
          'Tiga hal ini adalah sumber keliru paling umum pada soal genetika kelas 9.'
        ],
        poin: [
          'Baca teliti apakah soal menyebut "dominan penuh" (rasio fenotipe 3 : 1) atau "intermediet/sifat antara" (rasio fenotipe 1 : 2 : 1)!',
          'Jangan tertukar rasio GENOTIPE (1 BB : 2 Bb : 1 bb) dengan rasio FENOTIPE (3 Bulat : 1 Keriput).',
          'Hati-hati menentukan gamet dihibrid: induk BBTt BUKAN menghasilkan 4 gamet, melainkan hanya 2 macam gamet (BT dan Bt) karena BB bersifat homozigot!'
        ],
      },
    ],
    ringkasCepat: [
      'Gen (potongan DNA di kromosom) mewariskan sifat; genotipe adalah kode huruf (BB, Bb, bb) dan fenotipe adalah sifat yang tampak.',
      'Monohibrid F₂ dominan penuh (Bb × Bb): genotipe 1:2:1 dan fenotipe 3:1; pada intermediet fenotipenya 1:2:1.',
      'Dihibrid F₂ dominan penuh (BbKk × BbKk) memiliki rasio fenotipe 9 : 3 : 3 : 1 (total 16 bagian).',
      'Banyak macam gamet = 2ⁿ dengan n adalah jumlah pasangan alel heterozigot.'
    ],
  },
  'g1-ipas-smp-atom-ion-molekul': {
    id: 'g1-ipas-smp-atom-ion-molekul',
    mapel: 'ipas',
    kelas: [9],
    judul: 'Atom, Partikel Subatom (p⁺, n⁰, e⁻), Ion & Molekul',
    durasiMenit: 9,
    labRef: 'smp-asam-basa',
    keywords: ['atom', 'proton neutron elektron', 'nomor atom nomor massa', 'ion kation anion', 'molekul unsur', 'molekul senyawa', 'partikel materi', 'konfigurasi elektron'],
    visual: {
      svg: V220A.svgAtomModel('Struktur Atom Netral Karbon (₆C¹²): Inti Proton–Neutron & Kulit Elektron'),
      caption: 'Proton (+) dan neutron (0) berada rapat di inti atom, sementara elektron (−) mengorbit di kulit luar.',
      alt: 'Model atom Bohr Karbon dengan inti berisi 6 proton dan 6 neutron dikelilingi 6 elektron pada dua lingkaran kulit orbit.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Partikel Penyusun Atom & Bedanya Molekul Unsur, Senyawa, dan Ion',
        isi: [
          'Jika sebatang besi atau setetes air dibelah terus-menerus hingga bagian kimia paling dasar, kita tiba pada partikel penyusun materi bernama ATOM. Di tengah atom terdapat INTI ATOM yang padat berisi PROTON (bermuatan positif, p⁺) dan NEUTRON (netral, n⁰), dikelilingi oleh ELEKTRON (bermuatan negatif, e⁻) yang bergerak cepat di kulit-kulit orbit.',
          'Pada atom NETRAL, jumlah elektron selalu SAMA dengan jumlah proton (ditunjukkan oleh Nomor Atom Z). Jika sebuah atom MELEPAS elektron (kehilangan muatan negatif), ia menjadi bermuatan positif bernama KATION (contoh: Na⁺, Mg²⁺). Jika ia MENANGKAP elektron tambahan, ia menjadi bermuatan negatif bernama ANION (contoh: Cl⁻, O²⁻).',
          'Ketika dua atom atau lebih saling berikatan, terbentuk MOLEKUL: jika atom-atom penyusunnya SEJENIS (misal O₂, H₂, N₂, O₃) disebut MOLEKUL UNSUR; jika tersusun dari atom BERBEDA JENIS (misal H₂O, CO₂, NH₃, C₆H₁₂O₆) disebut MOLEKUL SENYAWA!'
        ],
        poin: [
          'Notasi atom ₂Xᴬ: Z (angka bawah/kecil) = Nomor Atom (= jumlah proton); A (angka atas/besar) = Nomor Massa (= proton + neutron).',
          'Jumlah Neutron: n = A − Z (Nomor Massa dikurangi Nomor Atom).',
          'Jumlah Elektron: pada atom netral e = Z; pada kation Xⁿ⁺ → e = Z − n (melepas n elektron); pada anion Xⁿ⁻ → e = Z + n (menangkap n elektron)!',
          'Kapasitas maksimum kulit elektron (2n²): Kulit K (1) maks 2, Kulit L (2) maks 8, Kulit M (3) maks 18.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Tabel Ringkas Partikel Subatom, Ion & Contoh Molekul',
        isi: [
          'Gunakan panduan ini untuk menghitung p, n, e pada atom netral maupun ion serta membedakan jenis partikel.'
        ],
        tabel: {
          headers: ['Partikel / Konsep', 'Rumus / Ciri Khas', 'Contoh Nyata'],
          rows: [
            ['Proton (p⁺)', 'p = Z (angka bawah/nomor atom)', '₁₁Na²³ → p = 11 (tetap 11 meski jadi ion!)'],
            ['Neutron (n⁰)', 'n = A − Z (atas dikurangi bawah)', '₁₁Na²³ → n = 23 − 11 = 12'],
            ['Elektron (e⁻) Netral', 'e = Z', '₁₁Na²³ netral → e = 11'],
            ['Kation (Ion Positif Xⁿ⁺)', 'Melepas elektron → e = Z − n', '₁₁Na⁺ → e = 11 − 1 = 10'],
            ['Anion (Ion Negatif Xⁿ⁻)', 'Menangkap elektron → e = Z + n', '₁₇Cl⁻ → e = 17 + 1 = 18'],
            ['Molekul Unsur vs Senyawa', 'Sejenis vs Beda Jenis Atom', 'Unsur: O₂, H₂, Cl₂ · Senyawa: H₂O, CO₂, CH₄'],
          ],
        },
        poin: [
          'Garam dapur (NaCl) tersusun atas ikatan ion antara kation Na⁺ dan anion Cl⁻ yang saling tarik-menarik kuat.'
        ],
        rumus: [
          { label: 'Atom Netral ₂Xᴬ', teks: 'p = Z   ·   n = A − Z   ·   e = Z' },
          { label: 'Elektron pada Ion', teks: 'Ion positif (+n): e = Z − n   ·   Ion negatif (−n): e = Z + n' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Menghitung Proton, Neutron & Elektron pada Ion + Latihan Pikir',
        isi: [
          'Ingat satu aturan emas kimia: saat atom berubah menjadi ion, jumlah PROTON dan NEUTRON di inti TIDAK PERNAH BERUBAH—yang berpindah hanyalah ELEKTRON di kulit terluar!'
        ],
        poin: [
          'Latihan pikir molekul: kelompokkan O₂, H₂O, N₂, CO₂, dan Na⁺! Molekul unsur = O₂ & N₂; molekul senyawa = H₂O & CO₂; ion (kation) = Na⁺.',
          'Latihan pikir anion oksida ₈O¹⁶ bermuatan 2− (O²⁻): p = 8, n = 16 − 8 = 8, dan karena bermuatan 2− (menangkap 2 elektron), e = 8 + 2 = 10 elektron!'
        ],
        contohAnalog: {
          tanya: 'Atom Magnesium memiliki notasi ₁₂Mg²⁴. Tentukan jumlah proton, neutron, dan elektron pada atom Magnesium netral, lalu tentukan jumlah elektronnya jika membentuk ion Magnesium Mg²⁺!',
          langkah: [
            'Kenali nomor atom (angka kecil/bawah) Z = 12 dan nomor massa (angka besar/atas) A = 24.',
            'Hitung partikel atom netral: Proton (p) = Z = 12; Neutron (n) = A − Z = 24 − 12 = 12; Elektron (e) = Z = 12.',
            'Untuk ion Mg²⁺, muatan 2+ artinya atom MELEPAS 2 elektron (proton & neutron tetap 12 dan 12).',
            'Hitung elektron ion Mg²⁺: e = 12 − 2 = 10 elektron.'
          ],
          hasil: 'Atom netral Mg: 12 p⁺, 12 n⁰, 12 e⁻. Ion Mg²⁺: 12 p⁺, 12 n⁰, dan 10 e⁻.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tanda (+) pada Ion Berarti KURANGI Elektron, Bukan Tambah!',
        isi: [
          'Ini jebakan paling klasik di kimia SMP kelas 9—wajib dicermati baik-baik!'
        ],
        poin: [
          'Karena elektron bermuatan NEGATIF, melepas elektron justru membuat atom jadi POSITIF (+)! Jadi pada Mg²⁺, elektronnya 12 − 2 = 10 (DIKURANGI 2), BUKAN 14!',
          'Sebaliknya pada Cl⁻, muatan negatif berarti MENANGKAP 1 elektron → e = 17 + 1 = 18 (DITAMBAH 1).',
          'Bedakan O₂ (molekul UNSUR karena kedua atomnya sama-sama oksigen) dengan CO₂ (molekul SENYAWA karena gabungan karbon dan oksigen).'
        ],
      },
    ],
    ringkasCepat: [
      'Atom terdiri atas proton (+) dan neutron (netral) di inti atom, serta elektron (−) di kulit orbit luar.',
      'Pada notasi ₂Xᴬ: p = Z, n = A − Z; pada atom netral e = Z.',
      'Kation (Xⁿ⁺) melepas n elektron (e = Z − n); Anion (Xⁿ⁻) menangkap n elektron (e = Z + n).',
      'Molekul unsur tersusun dari atom sejenis (O₂, H₂), sedangkan molekul senyawa dari atom berbeda jenis (H₂O, CO₂).'
    ],
  },
  'g1-ipas-smp-energi-tubuh': {
    id: 'g1-ipas-smp-energi-tubuh',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Keseimbangan Energi Tubuh, Kalori & Metabolisme Dasar',
    durasiMenit: 8,
    labRef: 'smp-energi',
    keywords: ['energi tubuh', 'kalori kkal', 'kilojoule', 'neraca energi', 'metabolisme dasar bmr', 'respirasi seluler', 'energi masuk terpakai', 'kebutuhan kalori'],
    visual: {
      svg: V220A.svgCompareCards('Tiga Kondisi Model Neraca Energi Tubuh (Energi Masuk vs Terpakai)', [
        { badge: 'SEIMBANG', head: 'Masuk = Terpakai', line1: 'Asupan makanan sepadan aktivitas & metabolisme', line2: 'Tubuh bugar, fokus belajar, dan bertenaga stabil' },
        { badge: 'SURPLUS (+)', head: 'Masuk > Terpakai', line1: 'Kelebihan energi disimpan sebagai glikogen & lemak', line2: 'Penting dalam batas sehat untuk masa pertumbuhan anak' },
        { badge: 'DEFISIT (−)', head: 'Masuk < Terpakai', line1: 'Tubuh memakai cadangan energi → cepat terasa lelah', line2: 'Jika berkepanjangan membuat konsentrasi dan stamina turun' },
      ], 'Konversi energi pangan: 1 kkal (Kalori besar) ≈ 4,184 kJ (4.184 Joule) · 1 g karbohidrat/protein ≈ 4 kkal · 1 g lemak ≈ 9 kkal'),
      caption: 'Model neraca energi membantu memahami bagaimana makanan diubah menjadi tenaga gerak dan panas tubuh.',
      alt: 'Tiga kartu neraca energi tubuh: seimbang, surplus (masuk lebih besar), dan defisit (terpakai lebih besar) beserta konversi kkal ke kJ.',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Piring Nasi Menjadi Tenaga Lari: Respirasi Sel & Neraca Kalori',
        isi: [
          'Makanan yang kita makan mengandung ENERGI KIMIA yang diukur dalam satuan KILOKALORI (kkal, sering ditulis "Cal" di kemasan makanan) atau KILOJOULE (kJ). Di dalam mitokondria sel tubuh, glukosa bereaksi dengan oksigen yang kita hirup (respirasi seluler: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energi ATP) untuk menggerakkan otot dan menjaga suhu tubuh ~37 °C!',
          'Walau kamu sedang tidur diam, tubuh tetap memakai energi untuk memompa jantung, bernapas, dan menjaga kerja otak—kebutuhan minimum ini disebut LAJU METABOLISME BASAL (BMR). Aktivitas seperti berjalan, bersepeda, dan bermain bola menambah pengeluaran energi harian.',
          'Jika energi masuk dari makanan bergizi jauh lebih kecil daripada energi yang dipakai beraktivitas, tubuh cepat merasa LELAH dan sulit fokus. Sebaliknya, neraca yang seimbang menjaga anak tetap bugar dan tumbuh optimal.'
        ],
        poin: [
          '1 kkal (kilokalori) = 1.000 kalori kecil = 4.184 Joule ≈ 4,184 kJ (dibulatkan ≈ 4,2 kJ).',
          'Nilai energi zat gizi makro: 1 g Karbohidrat ≈ 4 kkal · 1 g Protein ≈ 4 kkal · 1 g Lemak ≈ 9 kkal.',
          'Vitamin, mineral, dan air bernilai 0 kkal, tetapi WAJIB ada agar reaksi pembakaran energi berjalan lancar!',
          'Faktor yang memengaruhi kebutuhan kalori harian: usia, masa pertumbuhan, jenis kelamin, berat/tinggi badan, dan tingkat aktivitas fisik.'
        ],
      },
      {
        id: 'rumus',
        judul: 'Konversi kkal ↔ kJ & Menghitung Kalori Zat Gizi',
        isi: [
          'Pelajari dua perhitungan dasar energi pangan berikut agar kamu mampu membaca label nilai gizi pada kemasan makanan.'
        ],
        tabel: {
          headers: ['Zat Gizi Makro', 'Energi per 1 Gram', 'Peran Utama dalam Tubuh'],
          rows: [
            ['Karbohidrat', '± 4 kkal / gram', 'Bahan bakar cepat utama otak & otot'],
            ['Protein', '± 4 kkal / gram', 'Pembangun sel/otot (cadangan energi bila perlu)'],
            ['Lemak', '± 9 kkal / gram', 'Cadangan energi paling padat & pelarut vitamin ADEK'],
            ['Air, Vitamin, Mineral', '0 kkal / gram', 'Pelarut & pengatur reaksi metabolisme tubuh'],
          ],
        },
        poin: [
          'Selisih neraca energi = |Energi Masuk − Energi Terpakai|; konversi ke kJ bulat = Math.round(kkal × 4.184 ÷ 1.000).'
        ],
        rumus: [
          { label: 'Konversi kkal ke kJ', teks: 'Energi (kJ) = Energi (kkal) × 4,184  (4.184 J per kkal)' },
          { label: 'Respirasi Seluler', teks: 'Glukosa (C₆H₁₂O₆) + 6O₂ → 6CO₂ + 6H₂O + Energi (ATP)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Membaca Label Gizi Kemasan & Neraca Energi + Latihan Pikir',
        isi: [
          'Di balik bungkus roti atau susu kotak selalu ada tabel "Informasi Nilai Gizi". Dengan rumus 4–4–9, kamu bisa mengecek langsung asal angka kalori pada kemasan tersebut!'
        ],
        poin: [
          'Latihan pikir label gizi: 1 potong roti mengandung 20 g karbohidrat, 4 g protein, dan 2 g lemak → total energi = (20×4) + (4×4) + (2×9) = 80 + 16 + 18 = 114 kkal.',
          'Latihan pikir neraca: dalam simulasi, tokoh menerima 250 kkal dan memakai 320 kkal → selisih 70 kkal (energi terpakai lebih besar → tokoh tampak lelah); 70 × 4.184 ÷ 1.000 ≈ 293 kJ.'
        ],
        contohAnalog: {
          tanya: 'Dalam suatu simulasi olahraga, seorang tokoh mengonsumsi camilan sehat sebesar 180 kkal lalu bersepeda memakai energi 280 kkal. Berapa kkal selisih energinya, berapa kJ kira-kira nilai selisih itu (bulatkan ke kJ terdekat), dan bagaimana status neracanya?',
          langkah: [
            'Hitung selisih besar energi: 280 kkal − 180 kkal = 100 kkal.',
            'Tentukan status neraca: karena energi terpakai (280 kkal) lebih besar daripada energi masuk (180 kkal), statusnya energi terpakai lebih besar (defisit sementara).',
            'Konversikan 100 kkal ke kJ: 100 × 4.184 ÷ 1.000 = 418,4 kJ → dibulatkan ke kJ terdekat menjadi 418 kJ.'
          ],
          hasil: 'Selisih energi 100 kkal (≈ 418 kJ) dengan status energi terpakai lebih besar.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan "kalori kecil" vs "Kilokalori (kkal)" & Utamakan Gizi Seimbang!',
        isi: [
          'Perhatikan dua catatan ilmiah dan kesehatan berikut.'
        ],
        poin: [
          '1 kkal (sering ditulis "1 Kalori" huruf K besar pada kemasan makanan) sama dengan 1.000 kalori kecil di fisika (= 4.184 Joule, bukan 4,2 Joule!).',
          'Dua makanan dengan jumlah kkal sama belum tentu sama sehatnya: 200 kkal dari buah, telur, dan roti gandum jauh lebih kaya vitamin, serat, dan protein dibanding 200 kkal dari permen gula murni.',
          'Pembahasan neraca kalori adalah model edukasi sains untuk memahami metabolisme—anak dan remaja yang sedang tumbuh tidak dianjurkan melakukan diet ketat tanpa pendampingan orang tua dan tenaga kesehatan.'
        ],
      },
    ],
    ringkasCepat: [
      'Respirasi seluler membakar glukosa dengan O₂ di mitokondria menghasilkan energi (ATP), CO₂, dan uap air.',
      'Konversi energi pangan: 1 kkal = 4.184 Joule ≈ 4,184 kJ; 1 g karbohidrat/protein ≈ 4 kkal dan 1 g lemak ≈ 9 kkal.',
      'Metabolisme dasar (BMR) tetap memakai energi saat istirahat untuk kerja jantung, paru-paru, dan otak.',
      'Keseimbangan energi dan kualitas zat gizi seimbang menjaga stamina, konsentrasi belajar, dan pertumbuhan optimal.'
    ],
  },
};

if (typeof globalThis !== 'undefined') {
  globalThis.KokoModulPartA220 = MODUL_PART_A_220;
}
