// Persiapan Ujian
export const UJIAN = [
  {
    kode: 'STS',
    nama: 'Sumatif Tengah Semester',
    ket: 'Bab yang dipelajari sampai tengah semester.',
    cap: 'Terbuka penuh',
    warna: 'toska',
    ikon: 'calendar',
  },
  {
    kode: 'SAS',
    nama: 'Sumatif Akhir Semester',
    ket: 'Campuran topik dalam latihan ini.',
    cap: 'Terbuka penuh',
    warna: 'biru',
    ikon: 'layers',
  },
  {
    kode: 'TKA',
    nama: 'Tes Kemampuan Akademik',
    ket: 'Matematika dan Bahasa Indonesia untuk latihan kelas 6 dan kelas 9 SMP.',
    cap: 'Latihan contoh',
    warna: 'senja',
    ikon: 'trophy',
  },
];

export const FITUR_UJIAN = [
  'Latihan mandiri',
  'Nomor soal dan tanda ragu-ragu',
  'Pilih santai atau pakai waktu',
  'Pembahasan setelah dikumpulkan',
  'Semua ujian terbuka bebas',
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
    desc: 'Mengenal warna, bentuk, dan berhitung benda.',
    aktivitas: ['Hitung Apel 1–5', 'Kenal Warna Dasar', 'Lingkaran, Persegi & Segitiga'],
  },
  {
    id: 'daun',
    jenjang: 'TK A',
    usia: '4–5 tahun',
    warna: 'biru',
    art: 'bulan',
    desc: 'Huruf vokal & konsonan, angka 1–10, dan pola sederhana.',
    aktivitas: ['Huruf Vokal A, I, U, E, O', 'Hitung Mundur 10–1', 'Lanjutkan Pola Warna'],
  },
  {
    id: 'bunga',
    jenjang: 'TK B',
    usia: '5–6 tahun',
    warna: 'mawar',
    art: 'bintang',
    desc: 'Suku kata, penjumlahan awal, dan kesiapan masuk kelas 1 SD.',
    aktivitas: ['Susun Suku Kata', 'Menjumlahkan Bintang', 'Mana Lebih Banyak'],
  },
];

export const KELAS_SMP = [
  { kelas: 7, label: '7', warna: 'laut', art: 'satelit', mapel: ['Matematika'] },
  { kelas: 8, label: '8', warna: 'mawar', art: 'rover', mapel: ['Matematika'] },
  { kelas: 9, label: '9', warna: 'senja', art: 'teleskop', mapel: ['Matematika', 'Bahasa Indonesia'] },
];

// Konten lengkap tiap mata pelajaran (semua bab terbuka dan bisa dikerjakan!)
export const MAPEL_MODUL = {
  matematika: {
    nama: 'Matematika',
    lab: 'blok',
    bab: [
      {
        judul: 'Bilangan Cacah & Nilai Tempat',
        ringkas: [
          'Setiap angka memiliki nilai sesuai posisinya: ribuan, ratusan, puluhan, dan satuan.',
          'Contoh: pada 235, angka 2 bernilai 200, angka 3 bernilai 30, dan angka 5 bernilai 5.',
          'Saat membandingkan bilangan, selalu mulai dari nilai tempat paling kiri.',
        ],
        tips: 'Jangan terkecoh angka terakhir yang besar; periksa ratusan dan puluhan terlebih dahulu.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Pada bilangan 472, berapa nilai angka 7?',
            opsi: ['7', '70', '700', '47'],
            kunci: '70',
            jebakan: {
              7: 'Angka satuannya 2. Angka 7 menempati kolom puluhan.',
              700: '700 adalah nilai jika 7 di posisi ratusan.',
              47: '47 menggabungkan ratusan dan puluhan tanpa memisahkan nilainya.',
            },
            langkah: [
              'Urutkan posisi: 4 (ratusan), 7 (puluhan), 2 (satuan).',
              'Nilai 7 puluhan = 7 × 10 = <b>70</b>.',
            ],
          },
          {
            tanya: 'Mana bilangan yang lebih besar: 419 atau 491?',
            opsi: ['419', '491', 'Sama besar', 'Tidak bisa dibandingkan'],
            kunci: '491',
            jebakan: {
              419: 'Jangan melihat angka 9 di satuan. Ratusan sama-sama 4, bandingkan puluhannya: 1 < 9.',
              'Sama besar': 'Angka penyusunnya sama, tetapi posisinya berbeda sehingga nilainya berbeda.',
            },
            langkah: [
              'Ratusan sama: sama-sama 4.',
              'Puluhan berbeda: 9 lebih besar dari 1.',
              'Jadi <b>491</b> lebih besar dari 419.',
            ],
          },
        ],
      },
      {
        judul: 'Pecahan dan Desimal',
        ringkas: [
          'Pecahan menunjukkan bagian dari satu utuh yang dibagi sama besar.',
          'Pembilang berada di atas (bagian yang dipilih), penyebut berada di bawah (total semua bagian).',
          'Untuk membandingkan desimal, samakan jumlah angka di belakang koma (mis. 0,5 = 0,50).',
        ],
        tips: 'Penyebut tidak ikut dijumlahkan saat menjumlahkan pecahan berpenyebut sama.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Mana yang lebih besar: 0,5 atau 0,25?',
            opsi: ['0,25', '0,5', 'Sama besar', '0,05'],
            kunci: '0,5',
            jebakan: {
              '0,25': '25 memang tampak lebih besar dari 5, tetapi 0,5 sama dengan 0,50.',
              'Sama besar': '0,50 tidak sama dengan 0,25.',
            },
            langkah: [
              'Samakan angka di belakang koma: 0,5 = 0,50.',
              'Bandingkan 50 perseratus dan 25 perseratus.',
              'Jadi <b>0,5</b> lebih besar.',
            ],
          },
          {
            tanya: 'Sebuah kue dipotong 8 bagian sama besar dan dimakan 3 bagian. Pecahannya adalah?',
            opsi: ['3/5', '3/8', '5/8', '8/3'],
            kunci: '3/8',
            jebakan: {
              '3/5': '5 adalah sisa kue, bukan total semua bagian. Penyebut selalu total bagian.',
              '5/8': '5/8 adalah bagian yang tersisa, bukan yang dimakan.',
            },
            langkah: [
              'Total semua bagian (penyebut) = 8.',
              'Bagian dimakan (pembilang) = 3.',
              'Pecahannya adalah <b>3/8</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Operasi Hitung Bersusun & Porogapit',
        ringkas: [
          'Penjumlahan dan pengurangan bersusun selalu dikerjakan dari kolom satuan (kanan ke kiri).',
          'Jika angka atas lebih kecil pada pengurangan, pinjam 1 puluhan dari kolom di kirinya.',
          'Pada porogapit, ulangi langkah: bagi, kali, kurang, lalu turunkan angka berikutnya.',
        ],
        tips: 'Pastikan sisa pembagian sementara selalu lebih kecil daripada pembaginya.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Berapa hasil 63 − 28?',
            opsi: ['45', '35', '91', '34'],
            kunci: '35',
            jebakan: {
              45: 'Tukar satu puluhan menjadi 10 satuan. Sekarang ada 13 satuan dan tersisa 5 puluhan.',
              91: 'Perhatikan tandanya: minus berarti dikurangi.',
              34: 'Hitung ulang 13 − 8 = 5, bukan 4.',
            },
            langkah: [
              'Pinjam 1 puluhan: 6 jadi 5, 3 jadi 13.',
              '13 − 8 = 5 dan 5 − 2 = 3.',
              'Hasilnya adalah <b>35</b>.',
            ],
          },
          {
            tanya: 'Berapa hasil 156 ÷ 4?',
            opsi: ['29', '39', '31', '38'],
            kunci: '39',
            jebakan: {
              29: '15 ÷ 4 = 3 sisa 3. Jika memilih 2, sisanya 7 (≥ 4).',
              31: 'Sisa 3 jangan dibuang; turunkan 6 menjadi 36.',
              38: '36 ÷ 4 = 9 tepat, bukan 8.',
            },
            langkah: [
              'Ambil 15 ÷ 4 = 3, sisa 3.',
              'Turunkan 6 menjadi 36.',
              '36 ÷ 4 = 9, jadi hasilnya <b>39</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Rasio, Data & Peluang',
        ringkas: [
          'Rasio membandingkan dua besaran dengan satuan yang sama.',
          'Rata-rata = jumlah seluruh nilai dibagi banyaknya data.',
          'Pada perbandingan berbalik nilai, makin banyak pekerja berarti makin sedikit waktu yang dibutuhkan.',
        ],
        tips: 'Baca ulang apakah hubungan dua besaran searah (senilai) atau berlawanan (berbalik nilai).',
        lab: 'pecahan',
        soal: [
          {
            tanya: '6 tukang menyelesaikan pagar dalam 12 hari. Berapa hari jika dikerjakan 8 tukang?',
            opsi: ['16', '9', '10', '14'],
            kunci: '9',
            jebakan: {
              16: 'Ini berbalik nilai, bukan senilai. Tukang bertambah berarti hari berkurang.',
              10: 'Hari tidak sekadar berkurang 2; hitung total kerja 6 × 12 = 72 dulu.',
            },
            langkah: ['Total kerja = 6 × 12 = 72 hari-orang.', 'Dibagi 8 tukang: 72 ÷ 8 = <b>9 hari</b>.'],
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
        judul: 'Bumi, Bulan & Gerhana',
        ringkas: [
          'Gerhana Matahari terjadi ketika Bulan berada tepat di antara Matahari dan Bumi.',
          'Daerah bayangan inti yang sangat gelap disebut umbra (gerhana total).',
          'Daerah bayangan kabur disebut penumbra (gerhana sebagian).',
        ],
        tips: 'Ingat urutan Matahari, Bulan, Bumi untuk Gerhana Matahari (M-B-B).',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Saat terjadi Gerhana Matahari, benda langit yang berada di tengah adalah?',
            opsi: ['Matahari', 'Bulan', 'Bumi', 'Mars'],
            kunci: 'Bulan',
            jebakan: {
              Bumi: 'Bumi di tengah terjadi pada Gerhana Bulan, bukan Gerhana Matahari.',
              Matahari: 'Matahari selalu menjadi sumber cahaya di ujung.',
            },
            langkah: [
              'Gerhana Matahari terjadi karena cahaya Matahari tertutup Bulan.',
              'Jadi posisi <b>Bulan</b> berada di antara Matahari dan Bumi.',
            ],
          },
        ],
      },
      {
        judul: 'Makanan Bergizi & Pencernaan',
        ringkas: [
          'Makanan masuk melalui mulut, kerongkongan, lambung, usus halus, lalu usus besar.',
          'Pencernaan mekanis dilakukan oleh gigi dan gerakan lambung.',
          'Sari makanan diserap tubuh terutama di usus halus.',
        ],
        tips: 'Urutkan organ dari atas ke bawah sambil menyentuh tubuh agar mudah diingat.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Penyerapan sari-sari makanan paling utama terjadi di?',
            opsi: ['Lambung', 'Kerongkongan', 'Usus halus', 'Mulut'],
            kunci: 'Usus halus',
            jebakan: {
              Lambung:
                'Lambung menghancurkan makanan dengan enzim dan asam, penyerapan utama ada di usus halus.',
              Kerongkongan: 'Kerongkongan hanya menyalurkan makanan dari mulut ke lambung.',
            },
            langkah: [
              'Setelah dilumatkan di mulut dan lambung, bubur makanan masuk ke usus halus.',
              'Dinding usus halus menyerap sari makanan ke dalam darah.',
            ],
          },
        ],
      },
      {
        judul: 'Gaya, Energi & Magnet',
        ringkas: [
          'Gaya adalah tarikan atau dorongan yang dapat mengubah gerak dan bentuk benda.',
          'Gaya gesek memperlambat benda dan mencegah kaki tergelincir saat berjalan.',
          'Kutub magnet senama tolak-menolak, sedangkan kutub tidak senama tarik-menarik.',
        ],
        tips: 'Ingat: U bertemu U menolak, U bertemu S menarik.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Apa yang terjadi jika kutub Utara magnet didekatkan ke kutub Utara magnet lain?',
            opsi: ['Tarik-menarik', 'Tolak-menolak', 'Tidak bereaksi', 'Berputar cepat'],
            kunci: 'Tolak-menolak',
            jebakan: {
              'Tarik-menarik': 'Kutub yang sama selalu saling menolak; yang menarik adalah kutub berbeda.',
            },
            langkah: ['Utara dan Utara adalah kutub senama.', 'Kutub senama saling <b>tolak-menolak</b>.'],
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
        judul: 'Ide Pokok & Gagasan Pendukung',
        ringkas: [
          'Ide pokok adalah inti pembahasan utama dalam sebuah paragraf.',
          'Kalimat utama sering terletak di awal (deduktif) atau akhir paragraf (induktif).',
          'Kalimat lain berfungsi menjelaskan atau memberi contoh dari ide pokok.',
        ],
        tips: 'Tanyakan: paragraf ini sebenarnya sedang membicarakan apa?',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Paragraf yang kalimat utamanya berada di awal disebut paragraf?',
            opsi: ['Induktif', 'Deduktif', 'Campuran', 'Naratif'],
            kunci: 'Deduktif',
            jebakan: {
              Induktif: 'Induktif artinya kalimat utama berada di akhir paragraf (ingat: I = akhir).',
              Campuran: 'Campuran menempatkan gagasan utama di awal dan dipertegas lagi di akhir.',
            },
            langkah: [
              'Ingat rumus: D = Depan (Deduktif di awal).',
              'Jadi jawabannya adalah <b>Deduktif</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kalimat Efektif & EYD V',
        ringkas: [
          'Kalimat efektif singkat, jelas, tidak bertele-tele, dan memiliki subjek serta predikat.',
          'Huruf kapital dipakai di awal kalimat, nama orang, nama kota, dan hari.',
          'Gunakan tanda baca titik, koma, atau tanda tanya sesuai maksud kalimat.',
        ],
        tips: 'Bacakan kalimat dengan suara pelan; jika terasa boros kata, rapikan.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Manakah penulisan kalimat yang paling efektif?',
            opsi: [
              'Para siswa-siswa berbaris rapi.',
              'Para siswa berbaris rapi.',
              'Siswa semuanya pada berbaris.',
              'Semua para siswa berbaris.',
            ],
            kunci: 'Para siswa berbaris rapi.',
            jebakan: {
              'Para siswa-siswa berbaris rapi.':
                'Kata "para" sudah berarti jamak, jadi jangan diulang dengan "siswa-siswa".',
              'Semua para siswa berbaris.': '"Semua" dan "para" bermakna sama sehingga berlebihan.',
            },
            langkah: [
              'Hindari bentuk jamak ganda.',
              'Kalimat paling jelas adalah <b>Para siswa berbaris rapi.</b>',
            ],
          },
        ],
      },
    ],
  },
  'bahasa-inggris': {
    nama: 'Bahasa Inggris',
    lab: 'pecahan',
    bab: [
      {
        judul: 'Daily Activities & Present Simple',
        ringkas: [
          'Use Present Simple for habits and daily routines (e.g., I wake up at 6 a.m.).',
          'Add -s or -es to the verb when the subject is he, she, or it.',
          'Example: She reads a book every evening.',
        ],
        tips: 'He/She/It loves the letter S!',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Complete the sentence: "Rani ____ to school every morning."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'goes',
            jebakan: {
              go: 'Rani is singular (she), so add -es to "go".',
              went: '"every morning" shows a habit, not past tense.',
            },
            langkah: [
              'Subject Rani = she (orang ketiga tunggal).',
              'Time marker "every morning" = Present Simple.',
              'So the answer is <b>goes</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Numbers, Time & Food',
        ringkas: [
          '"Half past seven" means 07:30.',
          '"Quarter past" means :15, and "quarter to" means :45.',
          'Use "some" in positive sentences for countable and uncountable food items.',
        ],
        tips: 'Practice saying the clock time right after waking up.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'What time is "half past eight"?',
            opsi: ['08:15', '08:30', '07:30', '08:45'],
            kunci: '08:30',
            jebakan: {
              '07:30': 'Half past eight means 30 minutes after 8, not after 7.',
              '08:15': '08:15 is quarter past eight.',
            },
            langkah: ['Half = 30 minutes.', 'Past eight = lewat pukul 8.', 'So it is <b>08:30</b>.'],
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
        judul: 'Nilai Pancasila Sehari-hari',
        ringkas: [
          'Sila ke-1: menghormati perbedaan ibadah.',
          'Sila ke-2: bersikap adil dan peduli kepada sesama.',
          'Sila ke-3: menjaga persatuan dan kerja sama.',
          'Sila ke-4: musyawarah untuk mufakat.',
          'Sila ke-5: bersikap adil bagi seluruh masyarakat.',
        ],
        tips: 'Kaitkan tiap sila dengan satu tindakan nyata yang pernah dilakukan di sekolah.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Memilih ketua kelas bersama-sama lewat diskusi mencerminkan sila ke?',
            opsi: ['Kedua', 'Ketiga', 'Keempat', 'Kelima'],
            kunci: 'Keempat',
            jebakan: {
              Ketiga:
                'Ketiga fokus pada persatuan dan cinta tanah air, sedangkan diskusi mufakat adalah sila keempat.',
            },
            langkah: [
              'Diskusi dan mengambil keputusan bersama adalah musyawarah.',
              'Musyawarah merupakan inti dari sila <b>Keempat</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Hak, Kewajiban & Aturan',
        ringkas: [
          'Kewajiban adalah sesuatu yang harus dilaksanakan dengan tanggung jawab.',
          'Hak adalah sesuatu yang layak kita terima.',
          'Aturan di rumah dan sekolah dibuat agar semua orang merasa aman dan nyaman.',
        ],
        tips: 'Coba sebutkan satu hakmu dan satu tanggung jawabmu di kelas.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Contoh kewajiban siswa di sekolah adalah?',
            opsi: [
              'Mendapat nilai rapor',
              'Mengikuti pelajaran dengan tertib',
              'Menggunakan perpustakaan',
              'Mendapat penjelasan guru',
            ],
            kunci: 'Mengikuti pelajaran dengan tertib',
            jebakan: {
              'Mendapat nilai rapor':
                'Nilai rapor adalah hak yang diterima siswa setelah belajar dan mengerjakan tugas.',
            },
            langkah: [
              'Kewajiban berarti hal yang wajib dilakukan siswa.',
              '<b>Mengikuti pelajaran dengan tertib</b> adalah kewajiban.',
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

// Daftar lab interaktif nyata yang bisa dijalankan langsung
export const LAB_LIST = [
  {
    id: 'gerhana',
    judul: 'Lab Gerhana Matahari',
    mapel: 'IPAS · Kelas 6',
    ket: 'Geser posisi Bulan untuk melihat gerhana sebagian dan gerhana total.',
  },
  {
    id: 'pecahan',
    judul: 'Lab Visualisasi Pecahan',
    mapel: 'Matematika · Kelas 3–6',
    ket: 'Atur pembilang dan penyebut untuk melihat hubungan pecahan, desimal, dan persen.',
  },
  {
    id: 'blok',
    judul: 'Lab Blok Nilai Tempat',
    mapel: 'Matematika · Kelas 1–4',
    ket: 'Susun balok ratusan, puluhan, dan satuan untuk membentuk bilangan target.',
  },
];

// 6 FAQ spesifik Bintang Kelas (akses terbuka penuh)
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
    j: 'Tersedia tiga simulasi langsung: Lab Gerhana Matahari, Lab Visualisasi Pecahan (desimal dan persen), serta Lab Blok Nilai Tempat (ratusan, puluhan, dan satuan).',
  },
  {
    t: 'Bisa dipakai lewat HP atau tablet?',
    j: 'Bisa. Tata letak responsif menyesuaikan layar ponsel, tablet, hingga desktop tanpa scroll menyamping, dengan tombol sentuh minimum 44px.',
  },
];
