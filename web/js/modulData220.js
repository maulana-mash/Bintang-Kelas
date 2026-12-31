// Modul Belajar Mandiri Bintang Kelas v2.2.0 (Teks Murni, EYD Edisi V, 0 Aset Baru)
// Kontrak: MODUL_DATA_220 & window.KokoModulData220
export const MODUL_DATA_220 = [
  // =========================================================================
  // GELOMBANG 1 — PENUTUPAN SEL KOSONG & PENGUATAN KELAS 1–2 SD & 7–9 SMP
  // =========================================================================
  {
    id: 'g1-bindo-1-huruf-suku',
    mapel: 'bahasa-indonesia',
    kelas: [1, 2],
    judul: 'Mengenal Huruf Vokal, Konsonan, dan Suku Kata',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 6 },
    keywords: ['huruf vokal', 'konsonan', 'suku kata', 'bunyi awal', 'mengeja', 'abjad', 'kata sederhana'],
    sections: [
      {
        id: 'konsep',
        judul: 'Bunyi Huruf dan Suku Kata',
        isi: [
          'Huruf vokal terdiri atas lima huruf, yaitu a, i, u, e, dan o. Huruf selain vokal disebut huruf konsonan, misalnya b, d, k, m, p, s, dan t.',
          'Saat satu konsonan digabung dengan satu vokal, terbentuklah suku kata yang mudah diucapkan, seperti ba, bi, bu, be, dan bo.'
        ],
        poin: [
          'Vokal (a, i, u, e, o) membantu kita membunyikan setiap suku kata dengan jelas.',
          'Dua atau tiga suku kata yang digabung membentuk kata bermakna, misalnya bo-la → bola.',
          'Dengarkan bunyi awal kata agar tidak tertukar antara huruf yang bentuknya mirip.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Merangkai Suku Kata',
        isi: [
          'Gunakan pola langkah dari bunyi ke kata utuh agar membaca terasa ringan dan runtut.'
        ],
        poin: [
          'Pola KV + KV: konsonan–vokal diikuti konsonan–vokal (contoh: ro-ti → roti).',
          'Pola V + KV: vokal berdiri sendiri diikuti suku kata (contoh: i-bu → ibu).',
          'Pola KV + KVK: suku kata tertutup di akhir (contoh: ka-pal → kapal).'
        ],
        rumus: [
          { label: 'Pola dasar', teks: 'Konsonan + Vokal → Suku Kata → Kata Utuh' },
          { label: 'Pemenggalan', teks: 'ka-sur → 2 suku kata · se-pe-da → 3 suku kata' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Merangkai Kata',
        isi: ['Amati cara memecah dan menggabungkan suku kata dari benda di sekitar kamar tidur.'],
        poin: ['Tepuk tangan satu kali untuk setiap suku kata yang diucapkan.'],
        contohAnalog: {
          tanya: 'Berapa banyak suku kata pada kata "selimut" dan bagaimana pemenggalannya?',
          langkah: [
            'Ucapkan kata "selimut" secara perlahan sambil bertepuk tangan.',
            'Pisahkan setiap hentian bunyi: se − li − mut.',
            'Hitung bagian bunyi yang muncul: 1 (se), 2 (li), dan 3 (mut).'
          ],
          hasil: 'Kata "selimut" memiliki 3 suku kata: se-li-mut.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Yang Perlu Diperhatikan',
        isi: [
          'Huruf b dan d serta p dan q sering tertukar karena arah perut hurufnya berlawanan.'
        ],
        poin: [
          'Ingat arah baca dari kiri ke kanan sebelum melafalkan huruf.',
          'Huruf "b" berperut ke kanan, sedangkan huruf "d" berperut ke kiri.',
          'Jangan melompati huruf akhir seperti "t", "n", atau "k" pada suku kata tertutup.'
        ]
      }
    ],
    ringkasCepat: [
      'Huruf vokal berjumlah 5: a, i, u, e, o; selebihnya huruf konsonan.',
      'Gabungan huruf membentuk suku kata, lalu suku kata membentuk kata.',
      'Tepuk tangan per hentian bunyi membantu menghitung jumlah suku kata.'
    ]
  },
  {
    id: 'g1-bindo-1-baca-kata',
    mapel: 'bahasa-indonesia',
    kelas: [1],
    judul: 'Membaca Kata dan Kalimat Pendek Sehari-hari',
    durasiMenit: 6,
    keywords: ['kalimat pendek', 'membaca lancar', 'nama benda', 'spasi', 'makna kata', 'membaca nyaring'],
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Kata Menjadi Kalimat',
        isi: [
          'Kalimat pendek adalah rangkaian beberapa kata yang menyampaikan satu informasi utuh, misalnya "Nadia menyiram melati."',
          'Antarkata dipisahkan oleh spasi supaya mata mudah membedakan batas kata saat membaca.'
        ],
        poin: [
          'Kalimat sederhana biasanya menyebut siapa yang melakukan dan apa yang dilakukan.',
          'Awal kalimat ditulis dengan huruf kapital dan diakhiri tanda titik (.).',
          'Membaca dengan suara sedang membantu telinga ikut memeriksa arti kalimat.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Susunan Kalimat Pendek',
        isi: ['Susun kata dengan urutan yang wajar agar orang lain langsung mengerti maksudnya.'],
        poin: [
          'Siapa (pelaku) diletakkan di bagian depan kalimat.',
          'Kegiatan (kata kerja) diletakkan setelah pelaku.',
          'Benda atau tempat (pelengkap) diletakkan di belakang.'
        ],
        rumus: [
          { label: 'Pola kalimat', teks: 'Pelaku + Kegiatan + Benda/Tempat + .' },
          { label: 'Contoh pola', teks: 'Bagas + melipat + selimut + .' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyusun Kalimat',
        isi: ['Urutkan kartu kata acak berikut menjadi satu kalimat yang padu.'],
        poin: ['Cari nama orang atau pelaku terlebih dahulu sebagai awal kalimat.'],
        contohAnalog: {
          tanya: 'Susunlah kata acak "mangga − mengupas − bibi" menjadi kalimat yang benar.',
          langkah: [
            'Tentukan pelaku kegiatan: "Bibi" (tulis huruf awal dengan kapital).',
            'Tentukan kegiatan yang dilakukan pelaku: "mengupas".',
            'Letakkan benda yang dikenai kegiatan di akhir lalu beri tanda titik: "mangga.".'
          ],
          hasil: 'Bibi mengupas mangga.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Umum Saat Membaca',
        isi: ['Terburu-buru membuat kita menebak kata tanpa melihat huruf akhirnya.'],
        poin: [
          'Perhatikan beda kata mirip seperti "kaki" dan "kaku", atau "paku" dan "palu".',
          'Berhenti sejenak saat menemui tanda titik sebelum lanjut ke kalimat berikutnya.',
          'Beri jarak spasi antar kata saat menyalin kalimat di buku tulis.'
        ]
      }
    ],
    ringkasCepat: [
      'Kalimat pendek tersusun dari pelaku, kegiatan, dan benda atau tempat.',
      'Gunakan spasi di antara dua kata dan tanda titik di akhir kalimat berita.',
      'Baca seluruh huruf sampai akhir kata agar maknanya tidak berubah.'
    ]
  },
  {
    id: 'g1-bindo-1-sapaan-santun',
    mapel: 'bahasa-indonesia',
    kelas: [1, 2],
    judul: 'Kata Sapaan, Permisi, Tolong, Maaf, dan Terima Kasih',
    durasiMenit: 5,
    keywords: ['kata ajaib', 'sapaan', 'tolong', 'maaf', 'terima kasih', 'permisi', 'berbicara santun'],
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Kata Santun dalam Percakapan',
        isi: [
          'Bahasa yang santun membuat teman, guru, dan keluarga merasa dihargai saat berbicara bersama kita.',
          'Ada empat ungkapan utama yang dipakai setiap hari: tolong, maaf, terima kasih, dan permisi.'
        ],
        poin: [
          'Tolong: diucapkan saat meminta bantuan orang lain.',
          'Terima kasih: diucapkan setelah menerima bantuan, hadiah, atau pujian.',
          'Maaf: diucapkan ketika tidak sengaja berbuat salah atau merepotkan.',
          'Permisi: diucapkan saat hendak lewat di depan orang lain atau masuk ruangan.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Memilih Ungkapan Sesuai Situasi',
        isi: ['Cocokkan keadaan yang sedang terjadi dengan kata santun yang paling tepat.'],
        poin: [
          'Butuh bantuan → awali dengan "Tolong ...".',
          'Selesai dibantu → ucapkan "Terima kasih ...".',
          'Melakukan kekeliruan → akui dan ucapkan "Maaf ...".',
          'Menyapa sesuai waktu → "Selamat pagi", "Selamat siang", "Selamat sore".'
        ],
        rumus: [
          { label: 'Minta bantuan', teks: 'Kata Sapaan + "tolong" + bantuan yang diminta' },
          { label: 'Menyapa', teks: 'Salam waktu + panggilan sopan (Bu, Pak, Kak)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Kalimat Santun',
        isi: ['Bayangkan kamu tidak sengaja menyenggol botol minum teman hingga terjatuh.'],
        poin: ['Gabungkan kata maaf dengan tindakan membantu memperbaiki keadaan.'],
        contohAnalog: {
          tanya: 'Rafa tidak sengaja menjatuhkan kotak pensil milik Lala. Kalimat santun apa yang sebaiknya diucapkan Rafa?',
          langkah: [
            'Kenali situasinya: Rafa melakukan kesalahan yang tidak disengaja.',
            'Pilih kata santun yang sesuai, yaitu "maaf".',
            'Tambahkan kalimat penawaran bantuan sambil mengambilkan kotak pensil.'
          ],
          hasil: '"Maaf ya, Lala, aku tidak sengaja menjatuhkan kotak pensilmu. Biar aku bantu merapikannya."'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Sikap Pendukung Saat Berbicara',
        isi: ['Kata yang baik akan lebih bermakna jika diucapkan dengan nada ramah.'],
        poin: [
          'Jangan berteriak atau memotong pembicaraan orang lain.',
          'Gunakan panggilan yang sopan seperti Ibu, Bapak, Kakak, atau nama teman tanpa ejekan.',
          'Tatap lawan bicara dengan wajah ramah.'
        ]
      }
    ],
    ringkasCepat: [
      'Gunakan "tolong" saat meminta bantuan dan "terima kasih" setelah dibantu.',
      'Ucapkan "maaf" saat berbuat salah dan "permisi" saat melintas di depan orang.',
      'Nada suara ramah dan tidak memotong pembicaraan melengkapi kalimat santun.'
    ]
  },
  {
    id: 'g1-bindo-1-cerita-gambar',
    mapel: 'bahasa-indonesia',
    kelas: [1],
    judul: 'Memahami Cerita Bergambar dan Tokoh Sederhana',
    durasiMenit: 6,
    keywords: ['cerita bergambar', 'tokoh', 'tempat kejadian', 'urutan gambar', 'pesan cerita', 'menyimak'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Gambar dan Teks Bersamaan',
        isi: [
          'Cerita bergambar memadukan ilustrasi dan kalimat pendek agar pembaca muda mudah membayangkan peristiwa.',
          'Dari gambar kita bisa mengenali siapa tokohnya, di mana kejadiannya, dan bagaimana perasaan tokoh tersebut.'
        ],
        poin: [
          'Tokoh adalah orang atau hewan yang mengalami peristiwa dalam cerita.',
          'Ekspresi wajah tokoh pada gambar memberi petunjuk perasaan senang, sedih, atau terkejut.',
          'Urutan gambar menunjukkan kejadian awal, tengah, hingga akhir cerita.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Pertanyaan Kunci Saat Menyimak',
        isi: ['Jawab tiga pertanyaan sederhana berikut setelah membaca cerita bergambar.'],
        poin: [
          'Siapa tokoh yang diceritakan?',
          'Di mana dan kapan peristiwa itu terjadi?',
          'Apa yang terjadi pada awal dan akhir cerita?'
        ],
        rumus: [
          { label: 'Alur sederhana', teks: 'Awal (kenalan) → Tengah (masalah/kegiatan) → Akhir (selesai)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Urutan Peristiwa',
        isi: ['Amati tiga potongan cerita tentang tupai kecil bernama Kiki.'],
        poin: ['Cari sebab terlebih dahulu sebelum akibatnya.'],
        contohAnalog: {
          tanya: 'Ada tiga kejadian: (1) Kiki makan kenari bersama adiknya, (2) Kiki menemukan pohon kenari, (3) Kiki memetik kenari yang jatuh. Mana urutan yang tepat?',
          langkah: [
            'Tentukan kejadian paling awal: Kiki harus menemukan pohonnya dahulu → nomor (2).',
            'Setelah menemukan pohon, Kiki mengumpulkan buahnya → nomor (3).',
            'Terakhir, Kiki menikmati hasilnya bersama adiknya → nomor (1).'
          ],
          hasil: 'Urutan yang logis adalah (2) → (3) → (1).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Agar Tidak Salah Menebak Isi Cerita',
        isi: ['Jangan hanya melihat satu gambar lalu langsung menyimpulkan seluruh cerita.'],
        poin: [
          'Periksa detail kecil pada gambar, seperti cuaca (hujan/cerah) atau benda yang dipegang tokoh.',
          'Pastikan jawabanmu benar-benar ada di dalam teks atau gambar, bukan karangan sendiri.'
        ]
      }
    ],
    ringkasCepat: [
      'Gambar dan teks saling melengkapi untuk menjelaskan tokoh, tempat, dan perasaan.',
      'Urutkan cerita dari kejadian awal, tengah, sampai akhir secara masuk akal.',
      'Gunakan pertanyaan siapa, di mana, dan apa yang terjadi untuk memahami isi cerita.'
    ]
  },
  {
    id: 'g1-bing-1-greetings',
    mapel: 'bahasa-inggris',
    kelas: [1, 2],
    judul: 'Greetings, Polite Words, and Self-Introduction',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 7 },
    keywords: ['greetings', 'good morning', 'good afternoon', 'good night', 'my name is', 'thank you', 'polite words'],
    sections: [
      {
        id: 'konsep',
        judul: 'Sapaan Waktu dan Perkenalan Diri',
        isi: [
          'Dalam bahasa Inggris, salam sapaan disesuaikan dengan waktu hari: pagi, siang, sore, dan menjelang tidur.',
          'Kita juga memakai ungkapan singkat untuk menyebutkan nama diri dan menanyakan kabar teman.'
        ],
        poin: [
          'Good morning = Selamat pagi (sampai pukul 12.00 siang).',
          'Good afternoon = Selamat siang/sore (sekitar pukul 12.00–17.00).',
          'Good evening = Selamat malam saat baru bertemu; Good night = Selamat tidur saat berpisah malam hari.',
          'Hello, my name is ... = Halo, nama saya ...'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Sapaan dan Responnya',
        isi: ['Hafalkan pasangan salam dan jawaban yang lazim dipakai dalam percakapan singkat.'],
        poin: [
          'Tanya kabar: "How are you?" → Jawab: "I am fine, thank you."',
          'Tanya nama: "What is your name?" → Jawab: "My name is ..."',
          'Berpisah: "Goodbye" atau "See you tomorrow."'
        ],
        rumus: [
          { label: 'Perkenalan', teks: 'Hello! My name is [Nama]. Nice to meet you.' },
          { label: 'Terima kasih', teks: 'Thank you → You are welcome.' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Dialog Singkat',
        isi: ['Perhatikan percakapan dua anak yang bertemu saat pulang sekolah pukul 13.00.'],
        poin: ['Cek jam kejadian untuk memilih greeting yang tepat.'],
        contohAnalog: {
          tanya: 'Sinta bertemu guru barunya pada pukul 14.00. Salam bahasa Inggris apa yang tepat diucapkan Sinta?',
          langkah: [
            'Perhatikan waktu pertemuan: pukul 14.00 termasuk waktu siang menuju sore.',
            'Cocokkan waktu siang/sore dengan daftar sapaan: "Good afternoon".',
            'Tambahkan sapaan sopan untuk guru, misalnya "Good afternoon, Ma’am" atau "Good afternoon, Sir".'
          ],
          hasil: 'Good afternoon, Ma’am / Sir.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Good Evening dan Good Night',
        isi: ['Banyak pemula tertukar antara "Good evening" dan "Good night".'],
        poin: [
          'Pakai "Good evening" saat baru bertemu seseorang di malam hari.',
          'Pakai "Good night" hanya saat hendak berpisah atau pergi tidur.',
          'Jangan lupa "You are welcome" sebagai balasan untuk "Thank you".'
        ]
      }
    ],
    ringkasCepat: [
      'Good morning (pagi), Good afternoon (siang/sore), Good evening (sapaan malam), Good night (pamit tidur).',
      'Perkenalkan diri dengan "My name is ..." dan balas "How are you?" dengan "I am fine, thank you."',
      'Gunakan "Please", "Sorry", dan "Thank you" untuk berbicara sopan.'
    ]
  },
  {
    id: 'g1-bing-1-colors-numbers',
    mapel: 'bahasa-inggris',
    kelas: [1],
    judul: 'Colors and Counting Numbers 1–10',
    durasiMenit: 6,
    labRef: 'paud-warna',
    keywords: ['colors', 'red', 'blue', 'yellow', 'green', 'numbers', 'one to ten', 'counting'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenal Warna Dasar dan Angka 1–10',
        isi: [
          'Kosakata warna dan angka membantu kita mendeskripsikan benda di kelas maupun di rumah dalam bahasa Inggris.',
          'Saat menyebut jumlah benda lebih dari satu, kata bendanya biasanya ditambah akhiran -s.'
        ],
        poin: [
          'Warna dasar: red (merah), blue (biru), yellow (kuning), green (hijau), orange (jingga), purple (ungu), black (hitam), white (putih).',
          'Angka 1–5: one (1), two (2), three (3), four (4), five (5).',
          'Angka 6–10: six (6), seven (7), eight (8), nine (9), ten (10).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Urutan Menyebut Jumlah dan Warna Benda',
        isi: ['Dalam bahasa Inggris, jumlah dan warna diletakkan SEBELUM nama bendanya (berkebalikan dari bahasa Indonesia).'],
        poin: [
          'Bahasa Indonesia: "dua topi biru" (jumlah → benda → warna).',
          'Bahasa Inggris: "two blue hats" (jumlah → warna → benda).'
        ],
        rumus: [
          { label: 'Frasa benda', teks: '[Number] + [Color] + [Object(s)]' },
          { label: 'Tanya warna', teks: 'What color is it? → It is green.' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyebut Benda dengan Jumlah dan Warna',
        isi: ['Latih menerjemahkan benda sederhana dari bahasa Indonesia ke bahasa Inggris.'],
        poin: ['Tambahkan huruf -s di akhir nama benda jika jumlahnya ≥ 2.'],
        contohAnalog: {
          tanya: 'Bagaimana cara mengatakan "tiga bola kuning" dalam bahasa Inggris?',
          langkah: [
            'Terjemahkan jumlahnya: tiga → three.',
            'Terjemahkan warnanya: kuning → yellow.',
            'Terjemahkan bendanya dan tambah -s karena jumlahnya 3 (≥ 2): bola → balls.',
            'Susun sesuai pola [Number] + [Color] + [Object(s)].'
          ],
          hasil: 'Three yellow balls.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Ejaan Angka yang Sering Salah',
        isi: ['Beberapa angka dalam bahasa Inggris memiliki ejaan yang berbeda dari bunyinya.'],
        poin: [
          'Angka 2 ditulis "two" (bukan "to"), angka 4 ditulis "four" (ada huruf u).',
          'Angka 8 ditulis "eight" (ada huruf gh yang tidak dibaca keras).',
          'Jangan menulis "hats blue"; warna selalu mendahului benda ("blue hats").'
        ]
      }
    ],
    ringkasCepat: [
      'Angka 1–10: one, two, three, four, five, six, seven, eight, nine, ten.',
      'Urutan bahasa Inggris: jumlah + warna + benda (contoh: four red cups).',
      'Tambahkan -s pada kata benda jika jumlah benda ≥ 2.'
    ]
  },
  {
    id: 'g1-bing-1-family-things',
    mapel: 'bahasa-inggris',
    kelas: [1],
    judul: 'My Family and Everyday Things at Home',
    durasiMenit: 6,
    keywords: ['family', 'mother', 'father', 'sister', 'brother', 'grandmother', 'grandfather', 'home things'],
    sections: [
      {
        id: 'konsep',
        judul: 'Anggota Keluarga dan Benda di Rumah',
        isi: [
          'Mengenal nama anggota keluarga memudahkan kita memperkenalkan orang-orang terdekat dalam bahasa Inggris.',
          'Kita juga dapat menunjuk benda dekat dengan "This is ..." dan benda jauh dengan "That is ...".'
        ],
        poin: [
          'Keluarga inti: father (ayah), mother (ibu), brother (saudara laki-laki), sister (saudara perempuan).',
          'Kakek dan nenek: grandfather (kakek), grandmother (nenek).',
          'Benda di rumah: bed (tempat tidur), table (meja), chair (kursi), lamp (lampu), door (pintu), cup (cangkir).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Menggunakan This is dan She / He',
        isi: ['Pilih kata ganti orang sesuai jenis kelamin anggota keluarga yang dibicarakan.'],
        poin: [
          'He = dia (laki-laki: father, brother, grandfather).',
          'She = dia (perempuan: mother, sister, grandmother).',
          'This is my ... = Ini adalah ... milik saya.'
        ],
        rumus: [
          { label: 'Memperkenalkan', teks: 'This is my mother. She is kind.' },
          { label: 'Menunjuk benda', teks: 'This is a chair (dekat) · That is a window (jauh)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Kalimat Keluarga',
        isi: ['Pilih kata ganti yang tepat untuk menggambarkan kakak laki-laki.'],
        poin: ['Tentukan terlebih dahulu apakah subjeknya laki-laki atau perempuan.'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat berikut: "This is my grandfather. ___ is sixty years old." (He / She)',
          langkah: [
            'Kenali makna "grandfather", yaitu kakek (laki-laki).',
            'Ingat kata ganti untuk laki-laki adalah "He", sedangkan perempuan adalah "She".',
            'Masukkan "He" di awal kalimat kedua.'
          ],
          hasil: 'He ("This is my grandfather. He is sixty years old.").'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hal yang Sering Tertukar',
        isi: ['Perhatikan penggunaan "my" (milikku) dan "your" (milikmu).'],
        poin: [
          'Jangan tertukar "brother" (saudara laki-laki) dan "sister" (saudara perempuan).',
          'Pakai "He" untuk ayah/kakek/abang, dan "She" untuk ibu/nenek/kakak perempuan.',
          'Gunakan "a" untuk satu benda yang diawali bunyi konsonan (a table, a lamp).'
        ]
      }
    ],
    ringkasCepat: [
      'Father (ayah), mother (ibu), brother (saudara laki-laki), sister (saudara perempuan), grandfather (kakek), grandmother (nenek).',
      'Gunakan "He" untuk laki-laki dan "She" untuk perempuan.',
      'Pakai "This is ..." untuk menunjuk benda atau orang yang dekat.'
    ]
  },
  {
    id: 'g1-ppkn-1-aturan-rumah',
    mapel: 'pendidikan-pancasila',
    kelas: [1, 2],
    judul: 'Aturan di Rumah, Bermain, dan Sikap Santun',
    durasiMenit: 5,
    babRef: { mapel: 'pendidikan-pancasila', index: 6 },
    keywords: ['aturan di rumah', 'aturan bermain', 'sikap santun', 'berteman', 'merapikan mainan', 'antre'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kita Memerlukan Aturan?',
        isi: [
          'Aturan adalah kesepakatan bersama tentang hal yang boleh dan tidak boleh dilakukan agar semua orang merasa aman dan nyaman.',
          'Di rumah maupun saat bermain bersama teman, aturan mencegah pertengkaran dan melatih kedisiplinan sejak kecil.'
        ],
        poin: [
          'Aturan di rumah: merapikan tempat tidur, berpamitan sebelum pergi, dan menaruh sepatu di rak.',
          'Aturan saat bermain: bergantian (antre), bermain jujur, dan merapikan mainan setelah selesai.',
          'Sikap santun: berbicara lembut, tidak mengejek, dan mau menolong teman yang kesulitan.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Saat Menghadapi Aturan',
        isi: ['Biasakan mengecek dampak perbuatan kita terhadap diri sendiri dan orang lain.'],
        poin: [
          'Pahami isi aturan dan tujuannya.',
          'Jalankan tanpa perlu disuruh berulang kali.',
          'Jika lupa atau melanggar, segera akui, minta maaf, dan perbaiki.'
        ],
        rumus: [
          { label: 'Manfaat aturan', teks: 'Patuh Aturan → Suasana Aman, Rukun, dan Nyaman' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerapkan Aturan Bermain',
        isi: ['Amati situasi saat dua teman ingin memakai ayunan yang hanya ada satu di taman.'],
        poin: ['Cari cara yang adil agar semua anak mendapat giliran.'],
        contohAnalog: {
          tanya: 'Di taman hanya ada satu jungkat-jungkit, sedangkan ada empat anak yang ingin bermain. Apa sikap yang tepat?',
          langkah: [
            'Ingat tujuan aturan bermain: adil dan tidak berebut.',
            'Ajak teman-teman membuat kesepakatan bergantian, misalnya masing-masing bermain selama beberapa menit.',
            'Anak yang sedang menunggu mengantre dengan tertib di jarak aman.'
          ],
          hasil: 'Mengantre dan bermain secara bergantian dengan tertib.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Kebiasaan Ini',
        isi: ['Melanggar aturan kecil dapat membahayakan diri sendiri atau membuat teman sedih.'],
        poin: [
          'Jangan membiarkan mainan berserakan di lantai karena bisa membuat anggota keluarga terpeleset.',
          'Jangan bermain curang atau mendorong teman saat mengantre.'
        ]
      }
    ],
    ringkasCepat: [
      'Aturan dibuat agar kegiatan di rumah dan saat bermain berlangsung aman, tertib, dan rukun.',
      'Merapikan mainan, berpamitan, dan bergantian saat bermain adalah contoh patuh aturan.',
      'Jika melakukan kesalahan, segera minta maaf dan perbaiki sikap.'
    ]
  },
  {
    id: 'g1-ppkn-1-aku-istimewa',
    mapel: 'pendidikan-pancasila',
    kelas: [1],
    judul: 'Mengenal Diri Sendiri dan Menghargai Perbedaan Teman',
    durasiMenit: 5,
    keywords: ['identitas diri', 'menghargai perbedaan', 'ciri fisik', 'hobi', 'rukun', 'tidak mengejek'],
    sections: [
      {
        id: 'konsep',
        judul: 'Setiap Anak Itu Unik dan Berharga',
        isi: [
          'Setiap anak memiliki nama, ciri fisik, kesukaan, dan kebiasaan keluarga yang berbeda-beda. Ada yang berambut lurus, ada yang keriting; ada yang suka menggambar, ada yang suka berlari.',
          'Perbedaan bukanlah alasan untuk bertengkar, melainkan kekayaan yang membuat pertemanan semakin seru.'
        ],
        poin: [
          'Identitas diri mencakup nama lengkap, nama panggilan, alamat, serta nama orang tua.',
          'Hobi dan makanan kesukaan setiap teman bisa berbeda, dan semuanya layak dihormati.',
          'Kita berteman dengan siapa saja tanpa membeda-bedakan rupa atau asal daerah.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Cara Menunjukkan Sikap Menghargai',
        isi: ['Terapkan sikap berikut setiap kali menemui perbedaan dengan teman di kelas.'],
        poin: [
          'Dengarkan saat teman bercerita tentang keluarganya.',
          'Puji kelebihan teman dan bantu saat ia kesulitan.',
          'Tolak kebiasaan memberi julukan yang menyakiti hati.'
        ],
        rumus: [
          { label: 'Prinsip berteman', teks: 'Berbeda Ciri & Hobi ≠ Alasan Memusuhi → Tetap Saling Menghormati' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Saat Berbeda Kesukaan',
        isi: ['Lihat bagaimana dua sahabat memilih kegiatan istirahat saat keinginan mereka berbeda.'],
        poin: ['Kompromi dan saling bergantian menjaga persahabatan tetap hangat.'],
        contohAnalog: {
          tanya: 'Dina gemar membaca buku cerita, sedangkan Tari gemar bermain lompat tali. Bagaimana cara mereka tetap berteman baik?',
          langkah: [
            'Sadari bahwa perbedaan hobi adalah hal yang wajar.',
            'Tidak mengejek kesukaan teman masing-masing.',
            'Mereka bisa berbagi waktu: istirahat pertama membaca bersama di perpustakaan, istirahat berikutnya bermain lompat tali di halaman.'
          ],
          hasil: 'Saling menghargai hobi masing-masing dan mau bergantian bermain bersama.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Sikap yang Harus Dihindari',
        isi: ['Mengejek bentuk tubuh, logat bicara, atau kegemaran teman termasuk perbuatan tidak terpuji.'],
        poin: [
          'Jangan memilih-milih teman hanya karena penampilan atau mainan yang dimiliki.',
          'Segera beri tahu guru atau orang tua jika melihat ada teman yang diejek.'
        ]
      }
    ],
    ringkasCepat: [
      'Setiap anak unik dalam ciri fisik, kegemaran, dan asal keluarga.',
      'Menghargai perbedaan berarti tidak mengejek dan mau berteman dengan siapa saja.',
      'Perbedaan membuat pertemanan saling melengkapi dan rukun.'
    ]
  },
  {
    id: 'g1-ppkn-1-lambang-garuda',
    mapel: 'pendidikan-pancasila',
    kelas: [1],
    judul: 'Mengenal Garuda Pancasila dan Bendera Merah Putih',
    durasiMenit: 6,
    keywords: ['garuda pancasila', 'merah putih', 'bintang', 'rantai', 'pohon beringin', 'kepala banteng', 'padi dan kapas'],
    sections: [
      {
        id: 'konsep',
        judul: 'Simbol Negara Indonesia',
        isi: [
          'Lambang negara Indonesia adalah Garuda Pancasila. Pada dada burung Garuda terdapat perisai yang memuat lima simbol sila Pancasila.',
          'Bendera negara kita adalah Sang Merah Putih: warna merah melambangkan keberanian, sedangkan warna putih melambangkan kesucian.'
        ],
        poin: [
          'Sila 1: Bintang emas — berdoa dan bersyukur kepada Tuhan.',
          'Sila 2: Rantai emas — saling menyayangi dan membantu sesama.',
          'Sila 3: Pohon beringin — bersatu dan rukun meski berbeda.',
          'Sila 4: Kepala banteng — berdiskusi bersama dengan tertib.',
          'Sila 5: Padi dan kapas — bersikap adil dan tidak boros.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pasangan Nomor Sila dan Lambangnya',
        isi: ['Ingat urutan 1 sampai 5 dengan membayangkan posisi simbol pada perisai Garuda.'],
        poin: [
          'Tengah perisai = Bintang (Sila 1).',
          'Kanan bawah = Rantai (Sila 2); kanan atas = Pohon Beringin (Sila 3).',
          'Kiri atas = Kepala Banteng (Sila 4); kiri bawah = Padi dan Kapas (Sila 5).'
        ],
        rumus: [
          { label: 'Urutan simbol', teks: '1 Bintang → 2 Rantai → 3 Beringin → 4 Banteng → 5 Padi & Kapas' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghubungkan Sikap dengan Lambang Sila',
        isi: ['Cocokkan kebiasaan baik sehari-hari dengan lambang Pancasila yang sesuai.'],
        poin: ['Amati inti tindakannya: ibadah, menolong, persatuan, musyawarah, atau keadilan.'],
        contohAnalog: {
          tanya: 'Sebelum makan siang, keluarga Fajar selalu berdoa bersama. Perilaku tersebut sesuai dengan sila keberapa dan apa lambangnya?',
          langkah: [
            'Kenali inti perilaku: berdoa adalah wujud syukur kepada Tuhan Yang Maha Esa.',
            'Cocokkan dengan sila Pancasila: Ketuhanan Yang Maha Esa adalah Sila ke-1.',
            'Ingat lambang Sila ke-1 pada perisai Garuda Pancasila, yaitu Bintang.'
          ],
          hasil: 'Sila ke-1 Pancasila dengan lambang Bintang.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Sikap Hormat pada Simbol Negara',
        isi: ['Saat upacara bendera, tunjukkan rasa cinta tanah air dengan sikap tertib.'],
        poin: [
          'Berdiri tegak dan tidak bercanda saat menyanyikan lagu "Indonesia Raya".',
          'Jangan mencoret-coret gambar bendera atau lambang Garuda Pancasila.'
        ]
      }
    ],
    ringkasCepat: [
      'Garuda Pancasila adalah lambang negara Indonesia dengan 5 simbol pada perisainya.',
      'Bendera Merah Putih: merah berarti berani, putih berarti suci.',
      'Hafalkan urutan simbol: 1 Bintang, 2 Rantai, 3 Pohon Beringin, 4 Kepala Banteng, 5 Padi dan Kapas.'
    ]
  },
  {
    id: 'g1-ipas-12-tubuh-indra',
    mapel: 'ipas',
    kelas: [1, 2],
    judul: 'Mengenal Anggota Tubuh, Pancaindra, dan Hidup Bersih',
    durasiMenit: 6,
    labRef: 'sd-indra',
    keywords: ['pancaindra', 'mata', 'telinga', 'hidung', 'lidah', 'kulit', 'cuci tangan', 'merawat tubuh'],
    sections: [
      {
        id: 'konsep',
        judul: 'Lima Indra dan Kebiasaan Bersih',
        isi: [
          'Manusia memiliki lima indra utama (pancaindra) yang membantu mengenali dunia di sekitar kita setiap hari.',
          'Catatan edukatif umum: penjelasan kebersihan dan perawatan tubuh di modul ini bersifat pengetahuan dasar pendidikan dan bukan saran medis atau diet pribadi.'
        ],
        poin: [
          'Mata untuk melihat warna, bentuk, dan cahaya.',
          'Telinga untuk mendengar berbagai bunyi dan suara.',
          'Hidung untuk mencium bau dan jalan masuk udara pernapasan.',
          'Lidah untuk mengecap rasa manis, asin, asam, dan pahit; kulit untuk meraba panas, dingin, halus, dan kasar.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Cara Sederhana Merawat Tubuh Setiap Hari',
        isi: ['Lakukan kebiasaan bersih secara teratur agar tubuh tetap nyaman saat belajar dan bermain.'],
        poin: [
          'Cuci tangan dengan sabun dan air mengalir sebelum makan dan setelah bermain.',
          'Sikat gigi setelah sarapan dan sebelum tidur malam.',
          'Membaca di tempat terang dengan jarak pandang nyaman (sekitar 30 cm).'
        ],
        rumus: [
          { label: 'Urutan cuci tangan', teks: 'Basahi → Sabuni → Gosok sela jari → Bilas → Keringkan' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Fungsi Indra',
        isi: ['Tentukan indra yang paling berperan dalam pengalaman sehari-hari berikut.'],
        poin: ['Bedakan antara rasa makanan (lidah) dan aroma masakan (hidung).'],
        contohAnalog: {
          tanya: 'Ketika menyentuh permukaan batu kali yang halus dan kulit salak yang kasar, indra apakah yang bekerja?',
          langkah: [
            'Perhatikan jenis rangsangan yang dirasakan: tekstur halus dan kasar melalui sentuhan.',
            'Cocokkan dengan fungsi lima indra: indra peraba adalah kulit.',
            'Pastikan bukan mata, karena merasakan tekstur dilakukan lewat sentuhan langsung.'
          ],
          hasil: 'Indra peraba, yaitu kulit.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kebiasaan yang Perlu Dihindari',
        isi: ['Lindungi pancaindra dari kebiasaan yang dapat mengganggu fungsinya.'],
        poin: [
          'Jangan membaca sambil tiduran atau di ruangan gelap.',
          'Hindari mendengarkan suara terlalu keras dan jangan memasukkan benda kecil ke hidung atau telinga.',
          'Jika mengalami keluhan kesehatan pada mata, telinga, atau kulit, sampaikan kepada orang tua agar diperiksa tenaga medis.'
        ]
      }
    ],
    ringkasCepat: [
      'Pancaindra terdiri atas mata (melihat), telinga (mendengar), hidung (membau), lidah (mengecap), dan kulit (meraba).',
      'Mencuci tangan pakai sabun dan menyikat gigi menjaga kebersihan tubuh sehari-hari.',
      'Materi ini bersifat edukatif umum dan bukan pengganti pemeriksaan tenaga medis.'
    ]
  },
  {
    id: 'g1-ipas-12-makhluk-lingkungan',
    mapel: 'ipas',
    kelas: [1, 2],
    judul: 'Mengenal Hewan, Tumbuhan, dan Merawat Lingkungan',
    durasiMenit: 6,
    labRef: 'paud-tanaman',
    keywords: ['hewan', 'tumbuhan', 'makhluk hidup', 'benda mati', 'merawat tanaman', 'lingkungan bersih'],
    sections: [
      {
        id: 'konsep',
        judul: 'Makhluk Hidup dan Benda Tak Hidup',
        isi: [
          'Di sekitar rumah ada makhluk hidup (manusia, hewan, tumbuhan) dan benda tak hidup (batu, kursi, botol, air).',
          'Makhluk hidup dapat tumbuh makin besar, membutuhkan makanan atau air, bernapas, dan berkembang biak.'
        ],
        poin: [
          'Hewan bergerak dengan cara berbeda: ikan berenang dengan sirip, burung terbang dengan sayap, kucing berjalan dengan kaki.',
          'Tumbuhan memerlukan air, udara, dan cahaya matahari agar tumbuh segar.',
          'Lingkungan yang bersih membuat makhluk hidup tetap sehat dan nyaman.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Ciri Utama Pembeda Makhluk Hidup',
        isi: ['Gunakan daftar cek singkat untuk membedakan makhluk hidup dan benda tak hidup.'],
        poin: [
          'Apakah bisa tumbuh bertambah besar? (Ya → makhluk hidup).',
          'Apakah memerlukan air dan nutrisi? (Ya → makhluk hidup).',
          'Benda mainan yang bergerak memakai baterai tetap termasuk benda tak hidup karena tidak tumbuh dan tidak bernapas.'
        ],
        rumus: [
          { label: 'Kebutuhan tanaman', teks: 'Air + Cahaya Matahari + Tanah/Nutrisi + Udara → Tumbuh Subur' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengelompokkan Benda di Halaman',
        isi: ['Coba bedakan mana yang makhluk hidup dan mana yang bukan dari empat benda di taman.'],
        poin: ['Periksa ciri tumbuh dan kebutuhan makan, bukan hanya bisa bergerak.'],
        contohAnalog: {
          tanya: 'Di halaman rumah ada kupu-kupu, pot tanah liat, tanaman cabai, dan sepeda. Mana saja yang termasuk makhluk hidup?',
          langkah: [
            'Periksa kupu-kupu: bernapas, makan nektar, dan tumbuh dari ulat → makhluk hidup.',
            'Periksa tanaman cabai: menyerap air, tumbuh tinggi, dan berbuah → makhluk hidup.',
            'Periksa pot tanah liat dan sepeda: tidak bernapas dan tidak tumbuh → benda tak hidup.'
          ],
          hasil: 'Kupu-kupu dan tanaman cabai adalah makhluk hidup.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Cara Bijak Menjaga Lingkungan',
        isi: ['Menyayangi alam dimulai dari tindakan sederhana di sekitar kita.'],
        poin: [
          'Siram tanaman secukupnya, jangan sampai pot tergenang berlebihan.',
          'Buang sampah pada tempatnya dan jangan merusak sarang burung atau memetik bunga sembarangan.'
        ]
      }
    ],
    ringkasCepat: [
      'Makhluk hidup (manusia, hewan, tumbuhan) bernapas, tumbuh, dan membutuhkan makanan/air.',
      'Mainan berbaterai bukan makhluk hidup karena tidak tumbuh dan tidak bernapas.',
      'Merawat tanaman dan membuang sampah pada tempatnya menjaga lingkungan tetap lestari.'
    ]
  },
  {
    id: 'g1-bindo-2-tanda-baca',
    mapel: 'bahasa-indonesia',
    kelas: [2, 3],
    judul: 'Huruf Kapital dan Tanda Baca Titik, Tanya, dan Seru',
    durasiMenit: 6,
    keywords: ['huruf kapital', 'tanda titik', 'tanda tanya', 'tanda seru', 'kalimat berita', 'kalimat tanya', 'kalimat perintah'],
    sections: [
      {
        id: 'konsep',
        judul: 'Fungsi Huruf Kapital dan Tiga Tanda Akhir Kalimat',
        isi: [
          'Huruf kapital (huruf besar) dipakai pada huruf pertama awal kalimat, nama orang, nama hari, nama bulan, dan nama tempat.',
          'Setiap kalimat ditutup dengan tanda baca yang sesuai dengan maksud pembicara: titik (.), tanya (?), atau seru (!).'
        ],
        poin: [
          'Tanda titik (.) menutup kalimat berita yang berisi informasi.',
          'Tanda tanya (?) menutup kalimat yang menanyakan sesuatu (apa, siapa, di mana, kapan, mengapa, bagaimana).',
          'Tanda seru (!) menutup kalimat perintah, ajakan, atau seruan perasaan kuat.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Panduan Cepat Memilih Tanda Baca',
        isi: ['Lihat kata pembuka dan nada maksud kalimat sebelum memberi tanda baca di akhir.'],
        poin: [
          'Ada kata tanya (Siapa, Kapan, Di mana, Berapa) → akhiri dengan "?".',
          'Berisi perintah atau ajakan (Tolong tutup..., Ayo berbaris...) → akhiri dengan "!".',
          'Menjelaskan fakta biasa → akhiri dengan ".".'
        ],
        rumus: [
          { label: 'Kapital wajib', teks: 'Awal kalimat · Nama orang · Hari/Bulan · Nama kota' },
          { label: 'Akhir kalimat', teks: 'Berita (.) · Tanya (?) · Perintah/Seruan (!)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memperbaiki Ejaan Kalimat',
        isi: ['Periksa huruf kapital dan tanda baca pada kalimat berikut.'],
        poin: ['Cek satu per satu: awal kalimat, nama orang, nama hari, lalu tanda akhir.'],
        contohAnalog: {
          tanya: 'Perbaiki penulisan kalimat: "kapan ardi berkunjung ke bandung"',
          langkah: [
            'Ubah huruf awal kalimat "kapan" menjadi "Kapan".',
            'Ubah nama orang "ardi" menjadi "Ardi" dan nama kota "bandung" menjadi "Bandung".',
            'Karena diawali kata tanya "Kapan", tutup kalimat dengan tanda tanya (?).'
          ],
          hasil: 'Kapan Ardi berkunjung ke Bandung?'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Yang Sering Terlewat',
        isi: ['Nama buah, benda, atau hewan biasa tidak memakai huruf kapital di tengah kalimat.'],
        poin: [
          'Tulis "pisang ambon" atau "jeruk bali" dengan huruf kecil jika nama daerah sudah menjadi jenis umum, dan fokus dulu pada nama orang, kota, hari, serta bulan.',
          'Jangan memberi spasi sebelum tanda titik, tanya, atau seru.'
        ]
      }
    ],
    ringkasCepat: [
      'Huruf kapital digunakan pada awal kalimat, nama orang, hari, bulan, dan tempat.',
      'Kalimat berita diakhiri (.), kalimat tanya diakhiri (?), dan kalimat perintah/seruan diakhiri (!).',
      'Tanda baca ditulis menempel di belakang kata terakhir tanpa spasi.'
    ]
  },
  {
    id: 'g1-bindo-2-kalimat-spo',
    mapel: 'bahasa-indonesia',
    kelas: [2],
    judul: 'Menyusun Kalimat Sederhana Berpola Subjek–Predikat–Objek',
    durasiMenit: 6,
    keywords: ['kalimat spo', 'subjek', 'predikat', 'objek', 'kata kerja', 'menyusun kalimat'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenal Subjek, Predikat, dan Objek',
        isi: [
          'Kalimat yang lengkap dan mudah dipahami sering tersusun dari tiga bagian: Subjek (S), Predikat (P), dan Objek (O).',
          'Subjek adalah pelaku atau hal yang dibicarakan, Predikat adalah kegiatan atau keadaannya, dan Objek adalah benda yang dikenai kegiatan.'
        ],
        poin: [
          'Subjek (S): menjawab pertanyaan "Siapa?" atau "Apa yang melakukan?"',
          'Predikat (P): biasanya berupa kata kerja berimbuhan me- (membaca, menyapu, melukis).',
          'Objek (O): diletakkan langsung di belakang predikat dan menjawab "Apa yang dikenai pekerjaan?"'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Pengujian Pola S–P–O',
        isi: ['Gunakan tiga pertanyaan uji untuk menandai tiap bagian kalimat.'],
        poin: [
          'S = Siapa pelakunya?',
          'P = Sedang melakukan apa?',
          'O = Benda apa yang dikenai kegiatan itu?'
        ],
        rumus: [
          { label: 'Struktur S–P–O', teks: 'Subjek (Pelaku) + Predikat (Kegiatan) + Objek (Sasaran)' },
          { label: 'Contoh', teks: 'Nenek (S) + merajut (P) + syal wol (O).' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi S–P–O',
        isi: ['Tentukan subjek, predikat, dan objek dalam kalimat tentang kegiatan kebun.'],
        poin: ['Mulailah dengan menemukan kata kerjanya (predikat).'],
        contohAnalog: {
          tanya: 'Pada kalimat "Paman memanen jagung manis.", kata manakah yang berperan sebagai objek?',
          langkah: [
            'Cari kata kerjanya (Predikat): "memanen".',
            'Tanyakan "Siapa yang memanen?" → "Paman" (Subjek).',
            'Tanyakan "Apa yang dipanen Paman?" → "jagung manis" (Objek).'
          ],
          hasil: 'Objek pada kalimat tersebut adalah "jagung manis".'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Objek dan Keterangan Tempat',
        isi: ['Bagian yang diawali "di", "ke", atau "pada" adalah keterangan, bukan objek.'],
        poin: [
          'Pada kalimat "Tono bermain di lapangan", kata "di lapangan" adalah Keterangan Tempat (K), bukan Objek.',
          'Objek menempel langsung setelah kata kerja tanpa kata depan "di/ke/dari".'
        ]
      }
    ],
    ringkasCepat: [
      'Subjek adalah pelaku, Predikat adalah kegiatan, dan Objek adalah sasaran kegiatan.',
      'Pola S–P–O membuat kalimat jelas, lengkap, dan mudah dimengerti.',
      'Frasa berawalan "di", "ke", atau "dari" adalah keterangan tempat, bukan objek.'
    ]
  },
  {
    id: 'g1-bindo-2-denah-petunjuk',
    mapel: 'bahasa-indonesia',
    kelas: [2],
    judul: 'Membaca Petunjuk Arah, Rambu, dan Denah Sekolah',
    durasiMenit: 6,
    keywords: ['denah', 'petunjuk arah', 'kanan', 'kiri', 'di depan', 'di samping', 'rambu', 'letak tempat'],
    sections: [
      {
        id: 'konsep',
        judul: 'Memahami Letak Tempat pada Denah',
        isi: [
          'Denah adalah gambar sederhana yang menunjukkan letak ruangan, bangunan, atau jalan agar kita tidak tersesat.',
          'Membaca denah memerlukan pemahaman kata arah seperti lurus, belok kiri, belok kanan, di depan, di belakang, di samping, dan di antara.'
        ],
        poin: [
          'Kata "di antara" berarti sebuah tempat diapit oleh dua tempat lain di kiri dan kanannya.',
          'Kata "di seberang" berarti letaknya berhadapan dan dipisahkan oleh jalan atau lapangan.',
          'Rambu atau papan petunjuk di sekolah memberi tanda tempat penting seperti perpustakaan, UKS, dan kantin.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Langkah Membaca Denah dengan Tepat',
        isi: ['Bayangkan dirimu berdiri menghadap ke arah jalan yang sedang dilalui pada denah.'],
        poin: [
          'Temukan titik awal (misalnya gerbang sekolah).',
          'Ikuti jalur jalan sambil memeriksa posisi kanan dan kiri sesuai arah hadapmu.',
          'Periksa tanda panah mata angin (Utara biasanya mengarah ke atas denah).'
        ],
        rumus: [
          { label: 'Kata posisi', teks: 'di depan · di belakang · di samping · di antara A dan B · di seberang' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Lokasi pada Deretan Ruang',
        isi: ['Gunakan keterangan urutan ruangan dari kiri ke kanan untuk menemukan lokasi.'],
        poin: ['Buat sketsa urutan singkat di kertas coretan jika perlu.'],
        contohAnalog: {
          tanya: 'Di sisi utara koridor berderet dari kiri ke kanan: Ruang Kelas 2A, Perpustakaan, lalu Ruang Guru. Di manakah letak Perpustakaan?',
          langkah: [
            'Tulis urutannya dari kiri ke kanan: [Kelas 2A] — [Perpustakaan] — [Ruang Guru].',
            'Amati ruangan di sebelah kiri Perpustakaan (Kelas 2A) dan sebelah kanannya (Ruang Guru).',
            'Karena diapit dua ruangan tersebut, gunakan kata posisi "di antara".'
          ],
          hasil: 'Perpustakaan terletak di antara Ruang Kelas 2A dan Ruang Guru.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Arah Kanan dan Kiri',
        isi: ['Arah kanan dan kiri bergantung pada ke mana kamu sedang menghadap saat berjalan.'],
        poin: [
          'Jika berjalan dari selatan ke utara (ke atas kertas), kananmu sama dengan sisi kanan kertas.',
          'Jika berjalan dari utara ke selatan (ke bawah kertas), kananmu justru berada di sisi kiri kertas!'
        ]
      }
    ],
    ringkasCepat: [
      'Denah membantu menemukan letak ruangan atau bangunan secara cepat dan tepat.',
      'Pahami kata posisi: di antara (diapit dua tempat) dan di seberang (berhadapan dipisahkan jalan).',
      'Selalu perhatikan arah hadap saat menentukan belok kanan atau belok kiri.'
    ]
  },
  {
    id: 'g1-bindo-2-puisi-cerita',
    mapel: 'bahasa-indonesia',
    kelas: [2],
    judul: 'Membaca Fabel dan Puisi Anak dengan Intonasi Tepat',
    durasiMenit: 6,
    keywords: ['fabel', 'puisi anak', 'bait', 'baris', 'intonasi', 'pesan moral', 'tokoh hewan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenal Fabel dan Puisi Anak',
        isi: [
          'Fabel adalah cerita fiksi dengan tokoh hewan yang dapat berbicara dan bertingkah laku seperti manusia, misalnya kancil, semut, atau kelinci.',
          'Puisi anak disusun dalam bentuk baris dan bait dengan pilihan kata yang indah serta irama yang enak didengar.'
        ],
        poin: [
          'Setiap fabel mengandung pesan kebaikan (amanat), seperti rajin bekerja atau tidak sombong.',
          'Intonasi adalah naik turunnya nada suara saat membaca kalimat agar perasaan cerita terasa hidup.',
          'Jeda singkat dilakukan di akhir baris puisi atau tanda koma.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Cara Menemukan Pesan Fabel',
        isi: ['Perhatikan akibat perbuatan tokoh pada akhir cerita untuk menemukan pesannya.'],
        poin: [
          'Amati sifat tokoh (rajin, jujur, ceroboh, atau sombong).',
          'Lihat hasil dari sifat tersebut di bagian akhir cerita.',
          'Simpulkan nasihat baik yang bisa kita tiru dalam kehidupan sehari-hari.'
        ],
        rumus: [
          { label: 'Struktur puisi', teks: 'Beberapa Baris → 1 Bait · Membaca Puisi = Lafal Jelas + Intonasi + Ekspresi' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Pesan Fabel',
        isi: ['Simak cuplikan kisah pendek tentang dua ekor berang-berang.'],
        poin: ['Hubungkan penyebab keberhasilan tokoh dengan sikap baiknya.'],
        contohAnalog: {
          tanya: 'Bino si berang-berang menumpuk ranting bendungan sedikit demi sedikit sejak pagi sebelum hujan datang, sedangkan temannya menunda-nunda. Saat hujan lebat turun, rumah Bino tetap aman. Apa pesan cerita itu?',
          langkah: [
            'Bandingkan sikap Bino (bersiap sejak awal) dengan temannya (menunda pekerjaan).',
            'Lihat akibatnya: Bino selamat dari hujan lebat karena rajin bersiap.',
            'Rumuskan pesan baik dalam satu kalimat singkat.'
          ],
          hasil: 'Rajin bersiap sejak awal dan tidak menunda pekerjaan membuat kita siap menghadapi kesulitan.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Tips Saat Membaca Nyaring',
        isi: ['Membaca puisi berbeda dengan membaca pengumuman biasa.'],
        poin: [
          'Jangan membaca terlalu cepat seperti dikejar waktu.',
          'Sesuaikan ekspresi wajah: tersenyum saat bait ceria, teduh saat bait mengharukan.'
        ]
      }
    ],
    ringkasCepat: [
      'Fabel adalah cerita bertokoh hewan yang menyimpan pesan kebaikan.',
      'Puisi terdiri atas baris-baris yang dikelompokkan menjadi bait.',
      'Gunakan lafal jelas, jeda teratur, dan intonasi sesuai suasana saat membaca.'
    ]
  },
  {
    id: 'g1-ppkn-2-aturan-sekolah',
    mapel: 'pendidikan-pancasila',
    kelas: [2],
    judul: 'Mematuhi Aturan di Sekolah dan Kebersihan Bersama',
    durasiMenit: 5,
    keywords: ['aturan sekolah', 'piket kelas', 'disiplin', 'seragam', 'upacara', 'kebersihan kelas'],
    sections: [
      {
        id: 'konsep',
        judul: 'Tata Tertib Sekolah dan Piket Kelas',
        isi: [
          'Sekolah memiliki tata tertib agar kegiatan belajar mengajar berjalan tenang, aman, dan menyenangkan bagi seluruh warga sekolah.',
          'Menjaga kebersihan kelas adalah tanggung jawab semua siswa, terutama regu piket yang bertugas pada hari tersebut.'
        ],
        poin: [
          'Datang tepat waktu sebelum bel masuk berbunyi.',
          'Memakai seragam rapi sesuai jadwal hari sekolah.',
          'Mengangkat tangan sebelum berbicara atau bertanya di kelas.',
          'Melaksanakan piket kelas bersama-sama sesuai pembagian tugas.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Hubungan Tata Tertib dan Suasana Belajar',
        isi: ['Setiap aturan di sekolah mempunyai tujuan yang baik bagi siswa.'],
        poin: [
          'Datang tepat waktu → tidak tertinggal penjelasan pelajaran.',
          'Menjaga ketenangan saat guru menjelaskan → teman lain mudah berkonsentrasi.',
          'Membuang sampah di tempatnya → kelas bersih dan nyaman.'
        ],
        rumus: [
          { label: 'Prinsip disiplin', teks: 'Tanggung Jawab Pribadi + Kerja Sama Regu Piket → Kelas Nyaman' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Bertanggung Jawab di Kelas',
        isi: ['Amati situasi regu piket kelas yang anggotanya sedang berbagi tugas.'],
        poin: ['Tugas berat menjadi ringan bila dikerjakan bersama dengan adil.'],
        contohAnalog: {
          tanya: 'Hari Kamis adalah jadwal piket kelas Reno, tetapi satu temannya sedang sakit sehingga tidak masuk. Apa yang sebaiknya dilakukan Reno dan anggota piket lainnya?',
          langkah: [
            'Ingat bahwa kebersihan kelas adalah tanggung jawab bersama regu piket.',
            'Bagi ulang tugas teman yang sakit (misalnya menghapus papan tulis) secara sukarela di antara anggota yang hadir.',
            'Tetap doakan teman yang sakit agar lekas sembuh tanpa memarahinya.'
          ],
          hasil: 'Saling membantu membagi tugas piket agar kelas tetap bersih sebelum pelajaran dimulai.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perilaku yang Mengganggu Ketertiban',
        isi: ['Kebiasaan kecil yang tidak tertib bisa merugikan teman sekelas.'],
        poin: [
          'Jangan berlarian di koridor kelas karena rawan bertabrakan atau terpeleset.',
          'Jangan mencoret meja, kursi, atau dinding sekolah.'
        ]
      }
    ],
    ringkasCepat: [
      'Tata tertib sekolah mencakup datang tepat waktu, berseragam rapi, dan tertib saat belajar.',
      'Piket kelas melatih tanggung jawab dan kerja sama menjaga kebersihan.',
      'Mematuhi aturan sekolah membuat semua siswa belajar dengan aman dan fokus.'
    ]
  },
  {
    id: 'g1-ppkn-2-rukun-kerjasama',
    mapel: 'pendidikan-pancasila',
    kelas: [2],
    judul: 'Hidup Rukun dan Kerja Sama di Rumah dan Lingkungan',
    durasiMenit: 5,
    keywords: ['hidup rukun', 'kerja sama', 'kerja bakti', 'tolong menolong', 'tetangga', 'persatuan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Hidup Rukun dan Kerja Sama',
        isi: [
          'Hidup rukun berarti hidup damai, saling menyayangi, dan tidak saling bermusuhan di rumah, sekolah, maupun lingkungan sekitar.',
          'Kerja sama adalah melakukan suatu pekerjaan secara bersama-sama untuk mencapai tujuan yang sama, seperti kerja bakti membersihkan selokan atau merapikan ruang keluarga.'
        ],
        poin: [
          'Kerja sama membuat pekerjaan berat terasa lebih ringan dan cepat selesai.',
          'Kerja sama mempererat persaudaraan antaranggota keluarga dan tetangga.',
          'Hidup rukun sesuai dengan nilai Sila ke-3 Pancasila (Persatuan Indonesia).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Beda Kerja Sama Baik dan Kerja Sama yang Salah',
        isi: ['Tidak semua hal boleh dikerjakan bersama; pastikan tujuannya baik dan jujur.'],
        poin: [
          'Boleh kerja sama: piket kelas, kerja bakti lingkungan, merapikan rumah, dan diskusi kelompok.',
          'Tidak boleh kerja sama: mencontek saat ulangan atau mengganggu teman.'
        ],
        rumus: [
          { label: 'Syarat kerja sama', teks: 'Tujuan Baik + Pembagian Tugas Adil + Saling Menghargai' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Kerja Sama di Rumah pada Hari Minggu',
        isi: ['Lihat cara keluarga membagi tugas membersihkan rumah agar semua terlibat sesuai kemampuan.'],
        poin: ['Sesuaikan tugas dengan usia dan tenaga setiap anggota keluarga.'],
        contohAnalog: {
          tanya: 'Pada Minggu pagi, keluarga Wulan membersihkan rumah bersama. Ayah mengepel lantai, Ibu mengelap kaca, dan adik masih berusia 7 tahun. Tugas apa yang cocok untuk adik Wulan?',
          langkah: [
            'Pilih pekerjaan yang aman dan sesuai tenaga anak kelas 2 SD.',
            'Contoh tugas aman: merapikan buku cerita di rak, menyusun sandal, atau mengelap meja rendah.',
            'Hindari tugas berbahaya seperti memanjat tangga tinggi atau mengangkat ember berat.'
          ],
          hasil: 'Merapikan buku, mainan, atau mengelap meja rendah sesuai kemampuannya.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Penghambat Kerukunan',
        isi: ['Sikap menang sendiri membuat kerja sama tidak berjalan lancar.'],
        poin: [
          'Jangan hanya menyuruh-nyuruh tanpa ikut bekerja.',
          'Jika terjadi beda pendapat kecil, bicarakan dengan tenang dan cari jalan tengah.'
        ]
      }
    ],
    ringkasCepat: [
      'Hidup rukun menciptakan suasana damai di rumah, sekolah, dan lingkungan tetangga.',
      'Kerja sama mempercepat pekerjaan dan mempererat persatuan (Sila ke-3 Pancasila).',
      'Kerja sama hanya dilakukan untuk kegiatan baik, bukan saat mengerjakan ulangan mandiri.'
    ]
  },
  {
    id: 'g1-bing-smp-tenses',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Simple Present, Past, and Future Tenses in Context',
    durasiMenit: 8,
    keywords: ['simple present', 'simple past', 'simple future', 'will', 'be going to', 'verb 2', 'time signal', 'tenses'],
    sections: [
      {
        id: 'konsep',
        judul: 'Memilih Tense Berdasarkan Garis Waktu',
        isi: [
          'Dalam bahasa Inggris, bentuk kata kerja (verb) berubah mengikuti waktu kejadian: kebiasaan/fakta (Simple Present), peristiwa lampau selesai (Simple Past), dan rencana/prediksi masa depan (Simple Future).',
          'Keterangan waktu (time signal) di dalam kalimat menjadi petunjuk tercepat untuk menentukan tense yang tepat.'
        ],
        poin: [
          'Simple Present: kebiasaan atau fakta umum (always, every day, usually) → V1 / V1+s/es.',
          'Simple Past: selesai di masa lalu (yesterday, last month, in 2022, two hours ago) → V2 / did + V1.',
          'Simple Future: rencana atau janji mendatang (tomorrow, next week, soon) → will + V1 atau am/is/are going to + V1.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Ringkasan Pola Positif, Negatif, dan Tanya',
        isi: ['Perhatikan bahwa kata kerja kembali ke bentuk dasar (V1) setelah "does", "did", dan "will".'],
        poin: [
          'Present: S + V1(s/es) · S + do/does + not + V1.',
          'Past: S + V2 · S + did + not + V1.',
          'Future: S + will + V1 · S + am/is/are + going to + V1.'
        ],
        rumus: [
          { label: 'Present (he/she/it)', teks: 'She writes a note. / Does she write a note?' },
          { label: 'Past', teks: 'They built a bridge yesterday. / Did they build it?' },
          { label: 'Future', teks: 'We will visit the museum tomorrow.' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menganalisis Time Signal',
        isi: ['Tentukan bentuk kata kerja yang benar berdasarkan penanda waktu dalam kalimat.'],
        poin: ['Selalu cek apakah kalimat berbentuk positif, negatif, atau tanya.'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat: "Did Raka ___ (send) the science report last Friday?"',
          langkah: [
            'Perhatikan penanda waktu "last Friday" → kalimat memakai Simple Past Tense.',
            'Lihat kata bantu di awal kalimat tanya: sudah ada "Did".',
            'Setelah "did" (atau "didn’t"), kata kerja wajib kembali ke V1 ("send", bukan "sent").'
          ],
          hasil: 'send ("Did Raka send the science report last Friday?").'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Klasik pada Tenses',
        isi: ['Dua kekeliruan paling sering terjadi saat mengubah kalimat ke bentuk negatif dan tanya.'],
        poin: [
          'Hindari double past: jangan menulis "Did you went?" atau "She didn’t saw"; yang benar "Did you go?" dan "She didn’t see".',
          'Hindari double -s: jangan menulis "Does he plays?"; yang benar "Does he play?".',
          'Untuk "be" lampau gunakan was (I/he/she/it) dan were (you/we/they), bukan "did be".'
        ]
      }
    ],
    ringkasCepat: [
      'Cek time signal lebih dahulu: every day (Present), yesterday/ago (Past), tomorrow/next (Future).',
      'Setelah do/does/did/will, kata kerja selalu kembali ke bentuk dasar (V1).',
      'Hafalkan irregular verbs penting (go → went, buy → bought, bring → brought, write → wrote).'
    ]
  },
  {
    id: 'g1-bing-smp-comparison',
    mapel: 'bahasa-inggris',
    kelas: [7, 8],
    judul: 'Degrees of Comparison and Quantifiers',
    durasiMenit: 7,
    keywords: ['comparison', 'comparative', 'superlative', 'more', 'most', 'as as', 'much', 'many', 'countable'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membandingkan Sifat dan Menyatakan Jumlah',
        isi: [
          'Degrees of Comparison dipakai untuk membandingkan sifat dua benda atau lebih: setara (positive), lebih (comparative), dan paling (superlative).',
          'Quantifiers menyatakan jumlah benda berdasarkan jenis bendanya: dapat dihitung (countable) atau tidak dapat dihitung (uncountable).'
        ],
        poin: [
          'Positive (setara): as + adjective + as (secepat, setinggi).',
          'Comparative (membandingkan 2 hal): -er + than (1 suku kata) atau more + adj + than (≥ 2 suku kata).',
          'Superlative (paling di antara ≥ 3 hal): the + -est atau the most + adj.',
          'Quantifiers: many / a few untuk countable jamak (books, chairs); much / a little untuk uncountable (water, sugar).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Aturan Pembentukan Comparison & Bentuk Tak Beraturan',
        isi: ['Hitung jumlah suku kata kata sifatnya terlebih dahulu, dan hafalkan pengecualian tak beraturan.'],
        poin: [
          '1 suku kata: tall → taller → the tallest; big → bigger → the biggest.',
          'Berakhiran -y (2 suku kata): busy → busier → the busiest.',
          'Panjang (≥ 2 suku kata): careful → more careful → the most careful.',
          'Tak beraturan: good → better → the best; bad → worse → the worst; far → farther/further → the farthest.'
        ],
        rumus: [
          { label: 'Comparative', teks: 'A + be + [adj-er / more adj] + than + B' },
          { label: 'Superlative', teks: 'A + be + the + [adj-est / most adj] + (in/of ...)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Comparative vs Superlative',
        isi: ['Bandingkan jumlah objek yang disebut dalam kalimat sebelum memilih akhiran.'],
        poin: ['Kata "than" menandakan comparative; "in the class / of all" menandakan superlative.'],
        contohAnalog: {
          tanya: 'Lengkapi: "Among the three bridges in the town, the eastern bridge is the ___ (wide)."',
          langkah: [
            'Hitung objek yang dibandingkan: "three bridges" (3 benda → pakai Superlative).',
            'Cek suku kata "wide": 1 suku kata berakhiran -e.',
            'Tambahkan "-st" setelah kata "the": the widest.'
          ],
          hasil: 'widest ("the widest").'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Umum Comparison & Quantifiers',
        isi: ['Jangan menggabungkan "more" dengan akhiran "-er" sekaligus.'],
        poin: [
          'Salah: "more faster" atau "the most tallest" → Benar: "faster" dan "the tallest".',
          'Kata "money", "information", dan "homework" termasuk uncountable → pakai "much / a little", bukan "many".'
        ]
      }
    ],
    ringkasCepat: [
      'Gunakan -er/more + than untuk 2 benda, dan the + -est/most untuk paling di antara ≥ 3 benda.',
      'Ingat irregular comparison: good–better–best, bad–worse–worst.',
      'Many/a few untuk benda terhitung jamak; much/a little untuk benda tak terhitung.'
    ]
  },
  {
    id: 'g1-bing-smp-functional',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Announcement, Invitation, Greeting Card, and Short Message',
    durasiMenit: 7,
    keywords: ['announcement', 'invitation', 'greeting card', 'short message', 'purpose', 'receiver', 'sender', 'functional text'],
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Teks Fungsional Pendek SMP',
        isi: [
          'Teks fungsional pendek dibuat untuk menyampaikan informasi praktis sehari-hari secara ringkas dan jelas.',
          'Pertanyaan pemahaman umumnya menanyakan tujuan teks (purpose), penerima (receiver), pengirim (sender), dan rincian waktu/tempat.'
        ],
        poin: [
          'Announcement (pengumuman): memberi tahu informasi resmi kepada banyak orang (to inform / to announce).',
          'Invitation (undangan): mengajak seseorang menghadiri acara tertentu (to invite).',
          'Greeting Card (kartu ucapan): menyampaikan selamat, simpati, atau harapan baik (to congratulate / to wish).',
          'Short Message (pesan singkat): mengirim instruksi atau kabar singkat kepada satu orang.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Peta Membaca Cepat Teks Fungsional',
        isi: ['Pindai empat bagian penting ini tanpa harus menerjemahkan kata demi kata.'],
        poin: [
          'Bagian paling atas (Dear / To / Attention): menunjukkan penerima (addressee).',
          'Kalimat inti (is invited to / will be held on / Congratulations on): menunjukkan tujuan (purpose).',
          'Hari, tanggal, jam, lokasi: rincian acara (details).',
          'Bagian paling bawah (Regards / Best wishes / Committee): menunjukkan pengirim (sender).'
        ],
        rumus: [
          { label: 'Tujuan teks', teks: 'Announcement → to inform · Invitation → to invite · Greeting card → to congratulate/wish' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Tujuan dan Penerima Teks',
        isi: ['Analisis cuplikan kartu ucapan singkat berikut.'],
        poin: ['Perhatikan kata kunci "Get well soon" atau "Congratulations" untuk menebak tujuan.'],
        contohAnalog: {
          tanya: 'Teks bertuliskan: "Dear Nadia, wishing you a speedy recovery so we can play badminton again. Warm hug, Mira." Apa tujuan teks tersebut?',
          langkah: [
            'Identifikasi penerima: Nadia ("Dear Nadia") dan pengirim: Mira.',
            'Perhatikan frasa kunci "wishing you a speedy recovery" (semoga lekas sembuh).',
            'Simpulkan tujuan: kartu ucapan harapan kesembuhan (to wish Nadia to get well soon).'
          ],
          hasil: 'To express sympathy and wish Nadia a quick recovery (mendoakan Nadia agar segera sembuh).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati dengan Pengirim vs Penerima',
        isi: ['Soal sering menukar nama pengirim dan penerima pada pilihan jawaban pengecoh.'],
        poin: [
          'Nama setelah "To:" atau "Dear" adalah PENERIMA, bukan penulis pesan.',
          'Kata "RSVP" pada undangan berarti penerima diminta mengonfirmasi kehadiran kepada kontak yang tertera.'
        ]
      }
    ],
    ringkasCepat: [
      'Bedakan fungsi: Announcement (mengumumkan), Invitation (mengundang), Greeting Card (ucapan/harapan), Short Message (pesan singkat).',
      'Cek "To/Dear" untuk penerima dan tanda tangan bawah untuk pengirim.',
      'Pindai tanggal, jam, tempat, dan kata kunci tujuan sebelum menjawab soal.'
    ]
  },
  {
    id: 'g1-bing-smp-conjunction',
    mapel: 'bahasa-inggris',
    kelas: [8, 9],
    judul: 'Conjunctions, Conditional Sentences, and Cause–Effect',
    durasiMenit: 8,
    keywords: ['conjunction', 'because', 'although', 'so that', 'in order to', 'conditional', 'if clause', 'cause and effect'],
    sections: [
      {
        id: 'konsep',
        judul: 'Kata Penghubung Makna dan Kalimat Pengandaian',
        isi: [
          'Kata penghubung (conjunction) menyatukan dua gagasan dengan hubungan logis: sebab–akibat, tujuan, atau pertentangan.',
          'Kalimat pengandaian (Conditional Sentence Type 1) menyatakan kemungkinan nyata di masa depan jika syarat tertentu terpenuhi.'
        ],
        poin: [
          'Sebab–akibat: because (+ klausa S+V), because of (+ frasa benda), so / therefore (+ akibat).',
          'Tujuan: in order to / to (+ V1), so that (+ klausa S + can/will + V1).',
          'Pertentangan: although / even though (+ klausa S+V), despite / in spite of (+ frasa benda), but / however.',
          'Conditional Type 1: If + Simple Present, S + will/can + V1.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Perbedaan Penghubung + Klausa vs + Frasa Benda',
        isi: ['Cek apa yang muncul tepat setelah titik-titik soal: apakah ada Subjek + Kata Kerja, atau hanya Kata Benda/V-ing.'],
        poin: [
          'Because / Although / So that → wajib diikuti Subjek + Kata Kerja.',
          'Because of / Despite → diikuti Kata Benda (Noun) atau V-ing.',
          'In order to → diikuti Kata Kerja dasar (V1).'
        ],
        rumus: [
          { label: 'Sebab', teks: 'because + S + V  ≠  because of + Noun/V-ing' },
          { label: 'Tujuan', teks: 'in order to + V1  ≠  so that + S + can/will + V1' },
          { label: 'If Type 1', teks: 'If + S + V1(s/es), S + will + V1' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Penghubung Tujuan yang Tepat',
        isi: ['Bedakan pemakaian "in order to" dan "so that" melalui struktur di belakangnya.'],
        poin: ['Lihat apakah setelah bagian kosong langsung kata kerja (V1) atau subjek baru.'],
        contohAnalog: {
          tanya: 'Pilih penghubung tepat: "Davin saves part of his allowance ___ he can buy a new compass." (in order to / so that)',
          langkah: [
            'Amati bagian setelah ruang kosong: "he can buy..." → terdiri atas Subjek ("he") + modal ("can") + V1 ("buy").',
            'Ingat: "in order to" hanya boleh diikuti V1 langsung tanpa subjek.',
            'Karena diikuti klausa lengkap (S + can + V1), penghubung yang tepat adalah "so that".'
          ],
          hasil: 'so that ("Davin saves part of his allowance so that he can buy a new compass.").'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menggandakan Penghubung',
        isi: ['Bahasa Inggris tidak memakai dua penghubung yang sama maknanya dalam satu kalimat.'],
        poin: [
          'Salah: "Although it rained, but they came." → Benar: "Although it rained, they came."',
          'Pada Conditional Type 1, jangan menaruh "will" di dalam klausa "If": tulis "If it rains, we will stay", bukan "If it will rain...".'
        ]
      }
    ],
    ringkasCepat: [
      'Because/Although/So that diikuti klausa (S+V); Because of/Despite diikuti frasa benda/V-ing; In order to diikuti V1.',
      'Jangan menggabungkan "although" dan "but" dalam satu kalimat yang sama.',
      'Conditional Type 1: If + Simple Present, S + will + V1.'
    ]
  },
  {
    id: 'g1-ppkn-smp-tata-urutan',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Tata Urutan Peraturan Perundang-undangan di Indonesia',
    durasiMenit: 7,
    keywords: ['tata urutan peraturan', 'hierarki hukum', 'uu no 12 tahun 2011', 'uud 1945', 'perppu', 'perda', 'tap mpr'],
    sections: [
      {
        id: 'konsep',
        judul: 'Hierarki Hukum Menurut UU Nomor 12 Tahun 2011',
        isi: [
          'Indonesia adalah negara hukum (Pasal 1 Ayat (3) UUD NRI Tahun 1945). Peraturan perundang-undangan disusun bertingkat dari yang tertinggi hingga daerah agar tidak saling bertentangan.',
          'Aturan yang lebih rendah wajib bersumber dan tidak boleh bertentangan dengan aturan yang lebih tinggi (asas lex superior derogat legi inferiori).'
        ],
        poin: [
          '1. Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (hukum dasar tertinggi).',
          '2. Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR).',
          '3. Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu).',
          '4. Peraturan Pemerintah (PP) → 5. Peraturan Presiden (Perpres) → 6. Perda Provinsi → 7. Perda Kabupaten/Kota.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Lembaga Pembentuk Aturan Utama',
        isi: ['Pahami siapa yang membentuk tiap tingkatan peraturan agar tidak tertukar.'],
        poin: [
          'UUD NRI 1945: diubah dan ditetapkan oleh MPR.',
          'UU: dibentuk DPR dengan persetujuan bersama Presiden; Perppu: ditetapkan Presiden dalam kegentingan memaksa (perlu persetujuan DPR).',
          'PP & Perpres: ditetapkan oleh Presiden untuk menjalankan UU.',
          'Perda: dibentuk DPRD bersama Kepala Daerah (Gubernur atau Bupati/Wali Kota).'
        ],
        rumus: [
          { label: 'Urutan 7 tingkat', teks: 'UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerapkan Asas Hierarki Hukum',
        isi: ['Tentukan aturan mana yang harus dimenangkan jika terjadi pertentangan norma.'],
        poin: ['Bandingkan tingkat kedua peraturan pada piramida 7 tingkat.'],
        contohAnalog: {
          tanya: 'Jika sebuah Peraturan Daerah Provinsi memuat ketentuan yang bertentangan dengan Undang-Undang, peraturan manakah yang lebih tinggi kedudukannya?',
          langkah: [
            'Cek posisi Undang-Undang pada tata urutan: peringkat ke-3.',
            'Cek posisi Perda Provinsi: peringkat ke-6.',
            'Karena aturan lebih rendah tidak boleh bertentangan dengan aturan lebih tinggi, Undang-Undang berkedudukan lebih tinggi dan Perda tersebut dapat diuji/dibatalkan.'
          ],
          hasil: 'Undang-Undang berkedudukan lebih tinggi daripada Perda Provinsi.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Poin yang Sering Menjebak di Soal',
        isi: ['Perhatikan kedudukan sejajar UU dan Perppu serta lembaga pengujinya.'],
        poin: [
          'UU dan Perppu berada pada satu tingkat yang sama (peringkat ke-3).',
          'Pengujian UU terhadap UUD 1945 dilakukan oleh Mahkamah Konstitusi (MK), sedangkan pengujian peraturan di bawah UU terhadap UU dilakukan oleh Mahkamah Agung (MA).'
        ]
      }
    ],
    ringkasCepat: [
      'Hierarki UU No. 12 Tahun 2011: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.',
      'Peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi.',
      'MK menguji UU terhadap UUD 1945; MA menguji peraturan di bawah UU terhadap UU.'
    ]
  },
  {
    id: 'g1-ppkn-smp-sumpah-pemuda',
    mapel: 'pendidikan-pancasila',
    kelas: [8, 9],
    judul: 'Kebangkitan Nasional dan Semangat Sumpah Pemuda 1928',
    durasiMenit: 7,
    keywords: ['kebangkitan nasional', 'budi utomo', 'sumpah pemuda', '28 oktober 1928', 'kongres pemuda', 'persatuan bangsa'],
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Perjuangan Daerah Menuju Persatuan Nasional',
        isi: [
          'Sebelum tahun 1908, perlawanan terhadap penjajah umumnya masih bersifat kedaerahan sehingga mudah dipatahkan lewat politik adu domba.',
          'Lahirnya Budi Utomo pada 20 Mei 1908 menandai Kebangkitan Nasional, yang kemudian mencapai puncak ikrar persatuan pada Sumpah Pemuda tanggal 28 Oktober 1928.'
        ],
        poin: [
          'Budi Utomo (20 Mei 1908) dipelopori dr. Sutomo dan mahasiswa STOVIA di Jakarta.',
          'Kongres Pemuda II (27–28 Oktober 1928) menghasilkan ikrar Sumpah Pemuda: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia.',
          'Pada Kongres Pemuda II pula lagu "Indonesia Raya" ciptaan W.R. Supratman pertama kali diperdengarkan.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Butir Inti Sumpah Pemuda',
        isi: ['Perhatikan pilihan kata yang tepat pada butir ketiga Sumpah Pemuda.'],
        poin: [
          'Butir 1: Bertumpah darah yang satu, tanah air Indonesia.',
          'Butir 2: Berbangsa yang satu, bangsa Indonesia.',
          'Butir 3: Menjunjung bahasa persatuan, bahasa Indonesia (bukan menghapus bahasa daerah!).'
        ],
        rumus: [
          { label: 'Tonggak sejarah', teks: '20 Mei 1908 (Budi Utomo) → 28 Okt 1928 (Sumpah Pemuda) → 17 Agu 1945 (Proklamasi)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Pengamalan Sumpah Pemuda Masa Kini',
        isi: ['Hubungkan nilai persatuan pemuda 1928 dengan peran pelajar SMP saat ini.'],
        poin: ['Cari tindakan nyata yang merangkul keragaman dan menggunakan bahasa Indonesia yang baik.'],
        contohAnalog: {
          tanya: 'Bagaimana pelajar SMP dapat meneladani butir ketiga Sumpah Pemuda di era media sosial?',
          langkah: [
            'Ingat isi butir ketiga: menjunjung bahasa persatuan, bahasa Indonesia.',
            'Wujud nyatanya adalah menggunakan bahasa Indonesia yang santun dan sesuai kaidah saat berkomunikasi lintas daerah, sambil tetap melestarikan bahasa daerah masing-masing.',
            'Menghindari ujaran kebencian yang memecah belah antardaerah.'
          ],
          hasil: 'Menggunakan bahasa Indonesia yang santun sebagai pemersatu lintas daerah tanpa meninggalkan bahasa daerah.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perbedaan Kongres Pemuda I dan II',
        isi: ['Jangan tertukar tahun pelaksanaan kedua kongres pemuda tersebut.'],
        poin: [
          'Kongres Pemuda I berlangsung tahun 1926 (diketuai M. Tabrani), belum melahirkan teks Sumpah Pemuda.',
          'Kongres Pemuda II berlangsung 27–28 Oktober 1928 (diketuai Sugondo Djojopuspito) dan melahirkan ikrar Sumpah Pemuda.'
        ]
      }
    ],
    ringkasCepat: [
      '20 Mei 1908 (Budi Utomo) menjadi Hari Kebangkitan Nasional.',
      '28 Oktober 1928 (Kongres Pemuda II) melahirkan Sumpah Pemuda: satu tanah air, satu bangsa, menjunjung bahasa persatuan.',
      'Bahasa Indonesia menjadi pemersatu tanpa menghilangkan kekayaan bahasa daerah.'
    ]
  },
  {
    id: 'g1-ppkn-smp-kedaulatan-nkri',
    mapel: 'pendidikan-pancasila',
    kelas: [8, 9],
    judul: 'Kedaulatan Rakyat, Lembaga Negara, dan Keutuhan NKRI',
    durasiMenit: 7,
    keywords: ['kedaulatan rakyat', 'nkri', 'presiden', 'dpr', 'mpr', 'mk', 'ma', 'bpk', 'pemilu', 'otonomi daerah'],
    sections: [
      {
        id: 'konsep',
        judul: 'Bentuk Negara dan Kedaulatan Menurut UUD NRI 1945',
        isi: [
          'Pasal 1 Ayat (1) UUD NRI Tahun 1945 menegaskan bahwa Negara Indonesia adalah Negara Kesatuan yang berbentuk Republik (NKRI).',
          'Pasal 1 Ayat (2) menyatakan kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'
        ],
        poin: [
          'Eksekutif (pelaksana undang-undang): Presiden dan Wakil Presiden.',
          'Legislatif (pembentuk undang-undang & perwakilan): MPR, DPR, dan DPD.',
          'Yudikatif (kekuasaan kehakiman): Mahkamah Agung (MA), Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY) sebagai pengawas perilaku hakim.',
          'Eksaminatif (pemeriksa keuangan negara): Badan Pemeriksa Keuangan (BPK).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Prinsip Pemilu dan Pembagian Kekuasaan',
        isi: ['Kedaulatan rakyat diwujudkan melalui Pemilu setiap 5 tahun sekali dengan asas LUBER JURDIL.'],
        poin: [
          'LUBER: Langsung, Umum, Bebas, Rahasia.',
          'JURDIL: Jujur dan Adil.',
          'Otonomi daerah memberi wewenang daerah mengatur urusan lokal, kecuali urusan pusat (pertahanan, keamanan, moneter, luar negeri, yustisi, agama).'
        ],
        rumus: [
          { label: 'Asas Pemilu', teks: 'Langsung · Umum · Bebas · Rahasia · Jujur · Adil (LUBER JURDIL)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Wewenang Lembaga Negara',
        isi: ['Tentukan lembaga negara yang berwenang memeriksa pengelolaan keuangan negara.'],
        poin: ['Cocokkan fungsi: membuat UU (DPR), menjalankan pemerintahan (Presiden), mengadili (MA/MK), memeriksa keuangan (BPK).'],
        contohAnalog: {
          tanya: 'Lembaga negara manakah yang bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri?',
          langkah: [
            'Kenali bidang tugasnya: pemeriksaan keuangan negara (fungsi eksaminatif).',
            'Cocokkan dengan lembaga dalam UUD NRI 1945: Badan Pemeriksa Keuangan (BPK).',
            'Hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD.'
          ],
          hasil: 'Badan Pemeriksa Keuangan (BPK).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perubahan Kedudukan MPR Setelah Amendemen',
        isi: ['Setelah amendemen UUD NRI 1945, MPR bukan lagi lembaga tertinggi negara.'],
        poin: [
          'Seluruh lembaga negara (MPR, DPR, DPD, Presiden, MA, MK, BPK) berkedudukan sejajar dan saling mengawasi (checks and balances).',
          'Presiden dan Wakil Presiden dipilih langsung oleh rakyat melalui Pemilu, bukan oleh MPR.'
        ]
      }
    ],
    ringkasCepat: [
      'Indonesia adalah Negara Kesatuan berbentuk Republik berkedaulatan rakyat berdasarkan UUD NRI 1945.',
      'Lembaga negara bekerja sejajar dengan prinsip checks and balances (eksekutif, legislatif, yudikatif, eksaminatif).',
      'Pemilu dilaksanakan setiap 5 tahun berasaskan LUBER JURDIL.'
    ]
  },
  {
    id: 'g1-ppkn-smp-harmoni-global',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Harmoni dalam Keberagaman dan Etika Kewargaan Digital',
    durasiMenit: 6,
    keywords: ['harmoni keberagaman', 'toleransi', 'globalisasi', 'kewargaan digital', 'hoaks', 'gotong royong', 'etika digital'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menjaga Harmoni Sosial di Dunia Nyata dan Digital',
        isi: [
          'Harmoni dalam keberagaman berarti hidup selaras di tengah perbedaan suku, agama, ras, gender, dan tingkat ekonomi dengan sikap saling menghormati.',
          'Di era globalisasi dan internet, warga negara muda juga dituntut menerapkan Pancasila di ruang digital: santun berkomentar, kritis menyaring informasi, dan menghargai privasi.'
        ],
        poin: [
          'Toleransi aktif: memberi ruang bagi perbedaan keyakinan dan budaya tanpa memaksakan kehendak.',
          'Empati sosial: peduli terhadap kesulitan sesama dan menghindari prasangka (stereotip).',
          'Kewargaan digital: cek kebenaran sumber sebelum membagikan berita agar tidak menyebarkan hoaks.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Langkah Saring Sebelum Sharing',
        isi: ['Terapkan tiga pemeriksaan singkat sebelum meneruskan pesan berantai atau unggahan.'],
        poin: [
          'Apakah sumber beritanya jelas dan dapat diverifikasi?',
          'Apakah isinya bermanfaat dan tidak merendahkan kelompok tertentu?',
          'Apakah tidak membocorkan data pribadi milik sendiri atau orang lain?'
        ],
        rumus: [
          { label: 'Etika digital', teks: 'Cek Sumber + Jaga Privasi + Bahasa Santun → Ruang Digital Sehat' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyikapi Informasi Menghebohkan di Grup Kelas',
        isi: ['Analisis tindakan tepat saat menerima pesan tanpa sumber resmi.'],
        poin: ['Verifikasi dahulu ke pihak berwenang sebelum membagikan ke orang lain.'],
        contohAnalog: {
          tanya: 'Di grup obrolan beredar pesan bahwa besok sekolah libur mendadak, tetapi tidak ada surat resmi dari kepala sekolah maupun wali kelas. Apa langkah terbaik?',
          langkah: [
            'Tahan diri untuk tidak langsung meneruskan pesan ke grup lain.',
            'Periksa kebenarannya dengan bertanya langsung kepada wali kelas atau melihat kanal resmi sekolah.',
            'Jika terbukti tidak benar, beri tahu teman secara sopan agar kabar keliru berhenti menyebar.'
          ],
          hasil: 'Tidak langsung menyebarkan pesan dan memverifikasi kebenarannya ke wali kelas atau kanal resmi sekolah.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Etnosentrisme dan Perundungan Siber',
        isi: ['Menganggap budaya sendiri paling unggul (etnosentrisme) memicu konflik sosial.'],
        poin: [
          'Komentar kasar di internet (cyberbullying) sama menyakitkannya dengan ejekan langsung.',
          'Saring budaya global yang masuk: ambil ilmu pengetahuan dan kedisiplinannya, tolak gaya hidup yang bertentangan dengan nilai Pancasila.'
        ]
      }
    ],
    ringkasCepat: [
      'Harmoni sosial dibangun lewat toleransi, empati, dan penolakan terhadap prasangka.',
      'Kewargaan digital menuntut prinsip saring sebelum sharing, santun berbahasa, dan menjaga data pribadi.',
      'Hadapi globalisasi secara selektif dengan tetap berpegang pada jati diri Pancasila.'
    ]
  },
  {
    id: 'g1-ipas-smp-gerak-newton',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Gerak Lurus, Kelajuan, Percepatan, dan Hukum Newton',
    durasiMenit: 8,
    labRef: 'sd-gravitasi',
    keywords: ['gerak lurus', 'glb', 'glbb', 'kelajuan', 'kecepatan', 'percepatan', 'hukum newton', 'resultan gaya'],
    sections: [
      {
        id: 'konsep',
        judul: 'Besaran Gerak dan Tiga Hukum Newton',
        isi: [
          'Benda dikatakan bergerak apabila posisinya berubah terhadap suatu titik acuan. Jarak adalah panjang lintasan total (skalar), sedangkan perpindahan adalah perubahan posisi awal ke akhir beserta arahnya (vektor).',
          'Hukum Newton menjelaskan hubungan antara gaya yang bekerja pada benda dan perubahan gerak benda tersebut.'
        ],
        poin: [
          'Hukum I Newton (Kelembaman): bila resultan gaya ΣF = 0, benda diam tetap diam dan benda bergerak lurus beraturan tetap bergerak dengan kecepatan konstan.',
          'Hukum II Newton: percepatan sebanding dengan resultan gaya dan berbanding terbalik dengan massa (a = ΣF ÷ m).',
          'Hukum III Newton (Aksi–Reaksi): gaya aksi sama besar dan berlawanan arah dengan gaya reaksi (F_aksi = −F_reaksi).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Kelajuan, Percepatan, dan Gaya',
        isi: ['Pastikan semua satuan sudah dalam SI (meter, sekon, kilogram, newton) sebelum menghitung.'],
        poin: [
          'Kelajuan rata-rata: v = s ÷ t (m/s).',
          'Percepatan: a = (v_t − v_0) ÷ t (m/s²).',
          'Hukum II Newton: ΣF = m × a (N).'
        ],
        rumus: [
          { label: 'Kelajuan & Percepatan', teks: 'v = s ÷ t  ·  a = (v_t − v_0) ÷ t' },
          { label: 'Hukum II Newton', teks: 'ΣF = m × a  (1 N = 1 kg·m/s²)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Percepatan dari Resultan Gaya',
        isi: ['Hitung percepatan troli yang didorong dua gaya berlawanan arah.'],
        poin: ['Kurangkan gaya yang berlawanan arah untuk mencari resultan gaya ΣF terlebih dahulu.'],
        contohAnalog: {
          tanya: 'Sebuah peti bermassa 5 kg didorong ke kanan dengan gaya 24 N, sementara gaya gesek lantai menahan ke kiri sebesar 9 N. Berapakah percepatan peti?',
          langkah: [
            'Hitung resultan gaya mendatar: ΣF = 24 N − 9 N = 15 N ke kanan.',
            'Gunakan Hukum II Newton: a = ΣF ÷ m.',
            'Substitusi nilai: a = 15 ÷ 5 = 3 m/s².'
          ],
          hasil: 'Percepatan peti adalah 3 m/s² ke arah kanan.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perbedaan Massa dan Berat',
        isi: ['Massa dan berat adalah dua besaran yang berbeda dalam fisika.'],
        poin: [
          'Massa (m, satuan kg) selalu tetap di mana pun benda berada.',
          'Berat (w = m × g, satuan N) adalah gaya gravitasi yang nilainya berubah tergantung percepatan gravitasi tempat benda berada.',
          'Gaya aksi dan reaksi bekerja pada DUA benda yang berbeda, sehingga tidak saling meniadakan pada satu benda.'
        ]
      }
    ],
    ringkasCepat: [
      'Jarak adalah total lintasan (skalar); perpindahan adalah garis lurus awal→akhir (vektor).',
      'Hukum I Newton: ΣF = 0 (lembam); Hukum II: ΣF = m × a; Hukum III: F_aksi = −F_reaksi.',
      'Konversikan km/jam ke m/s dengan membagi 3,6 sebelum menggunakan rumus SI.'
    ]
  },
  {
    id: 'g1-ipas-smp-getaran-optik',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Getaran, Gelombang, Bunyi, dan Pembentukan Bayangan Optik',
    durasiMenit: 8,
    labRef: 'smp-optik',
    keywords: ['getaran', 'frekuensi', 'periode', 'gelombang', 'cepat rambat', 'cermin cekung', 'lensa cembung', 'fokus'],
    sections: [
      {
        id: 'konsep',
        judul: 'Getaran, Gelombang, dan Sifat Bayangan Cermin/Lensa',
        isi: [
          'Getaran adalah gerak bolak-balik secara periodik di sekitar titik seimbang, sedangkan gelombang adalah getaran yang merambat membawa energi.',
          'Pada optik geometri, cermin memantulkan cahaya sedangkan lensa membiaskan cahaya untuk membentuk bayangan nyata (bisa ditangkap layar, terbalik) atau maya (tegak).'
        ],
        poin: [
          'Frekuensi (f) = jumlah getaran tiap sekon (Hz); Periode (T) = waktu 1 getaran (s).',
          'Gelombang transversal: arah getar tegak lurus arah rambat (tali, cahaya); longitudinal: sejajar arah rambat (bunyi).',
          'Cermin cekung dan lensa cembung bersifat mengumpulkan cahaya (konvergen, f bertanda positif).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Gelombang dan Persamaan Cermin/Lensa',
        isi: ['Gunakan satuan yang seragam (cm dengan cm, atau meter dengan meter).'],
        poin: [
          'Hubungan frekuensi dan periode: f = n ÷ t, T = t ÷ n, f = 1 ÷ T.',
          'Cepat rambat gelombang: v = λ × f = λ ÷ T.',
          'Persamaan optik: 1/f = 1/s + 1/s’ dengan perbesaran M = |s’ ÷ s|.'
        ],
        rumus: [
          { label: 'Gelombang', teks: 'v = λ × f   ·   f = 1 ÷ T' },
          { label: 'Cermin/Lensa', teks: '1/f = 1/s + 1/s’   ·   M = |s’ ÷ s|' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Cepat Rambat Gelombang',
        isi: ['Cari cepat rambat gelombang permukaan kolam dari panjang gelombang dan frekuensinya.'],
        poin: ['Pastikan panjang gelombang λ dinyatakan dalam meter bila hasil diminta dalam m/s.'],
        contohAnalog: {
          tanya: 'Sebuah gelombang tali memiliki panjang gelombang 0,4 m dan bergetar dengan frekuensi 15 Hz. Berapakah cepat rambat gelombang tersebut?',
          langkah: [
            'Catat data: λ = 0,4 m dan f = 15 Hz.',
            'Gunakan rumus v = λ × f.',
            'Hitung: v = 0,4 × 15 = 6 m/s.'
          ],
          hasil: 'Cepat rambat gelombang adalah 6 m/s.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Tanda Fokus dan Jumlah Gelombang',
        isi: ['Dua detail ini paling sering memicu kesalahan hitung di soal IPA SMP.'],
        poin: [
          'Satu gelombang transversal terdiri atas 1 bukit + 1 lembah (bukan hanya 1 bukit!).',
          'Fokus cermin cembung dan lensa cekung bernilai NEGATIF (−f).',
          'Jika jarak bayangan s’ bernilai negatif, artinya bayangan bersifat maya dan tegak.'
        ]
      }
    ],
    ringkasCepat: [
      'Frekuensi f = n ÷ t (Hz), periode T = 1 ÷ f (s), dan cepat rambat v = λ × f.',
      'Satu gelombang transversal = 1 bukit + 1 lembah.',
      'Gunakan 1/f = 1/s + 1/s’ dengan tanda f positif (konvergen) dan f negatif (divergen).'
    ]
  },
  {
    id: 'g1-ipas-smp-peredaran-energi',
    mapel: 'ipas',
    kelas: [8, 9],
    judul: 'Sistem Peredaran Darah, Denyut Jantung, dan Keseimbangan Energi Tubuh',
    durasiMenit: 8,
    labRef: 'smp-jantung',
    keywords: ['peredaran darah', 'jantung', 'arteri', 'vena', 'serambi', 'bilik', 'energi tubuh', 'kalori', 'metabolisme'],
    sections: [
      {
        id: 'konsep',
        judul: 'Peredaran Darah Ganda dan Aliran Energi Biologis',
        isi: [
          'Sistem peredaran darah manusia bersifat tertutup (mengalir dalam pembuluh) dan ganda (melewati jantung dua kali dalam satu siklus lengkap: peredaran kecil ke paru-paru dan peredaran besar ke seluruh tubuh).',
          'Catatan edukatif umum: penjelasan mengenai denyut jantung dan keseimbangan energi tubuh pada modul ini adalah materi pelajaran IPA umum, bukan panduan medis, diagnosis, atau program diet pribadi.'
        ],
        poin: [
          'Jantung memiliki 4 ruang: serambi kanan, bilik kanan, serambi kiri, dan bilik kiri.',
          'Arteri (nadi) membawa darah keluar dari jantung; vena (balik) membawa darah kembali ke jantung; kapiler tempat pertukaran zat.',
          'Energi kimia dari makanan (diukur dalam kilokalori / kkal atau joule) diubah sel tubuh menjadi energi gerak, panas, dan fungsi organ.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Alur Peredaran Darah Kecil dan Besar',
        isi: ['Bedakan rute ke paru-paru (kecil) dan rute ke seluruh tubuh (besar).'],
        poin: [
          'Peredaran darah kecil: Bilik kanan → arteri pulmonalis → paru-paru (ambil O₂, lepas CO₂) → vena pulmonalis → Serambi kiri.',
          'Peredaran darah besar: Bilik kiri → aorta → seluruh tubuh (antar O₂, ambil CO₂) → vena kava → Serambi kanan.',
          '1 kkal ≈ 4,184 kilojoule (kJ).'
        ],
        rumus: [
          { label: 'Kecil (Paru)', teks: 'Bilik Kanan → Paru-paru → Serambi Kiri' },
          { label: 'Besar (Tubuh)', teks: 'Bilik Kiri → Seluruh Tubuh → Serambi Kanan' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menelusuri Aliran Darah Kaya Oksigen',
        isi: ['Ikuti perjalanan darah yang baru menerima oksigen dari paru-paru.'],
        poin: ['Ingat sisi kiri jantung menerima dan memompa darah kaya oksigen (O₂).'],
        contohAnalog: {
          tanya: 'Setelah terjadi pertukaran gas di alveolus paru-paru, darah kaya oksigen masuk pertama kali ke ruang jantung bagian mana?',
          langkah: [
            'Kenali asal darah: baru pulang dari paru-paru melalui vena pulmonalis.',
            'Ingat fungsi serambi (atrium): menerima darah masuk ke jantung.',
            'Sisi jantung yang menerima darah kaya O₂ dari paru-paru adalah Serambi Kiri.'
          ],
          hasil: 'Serambi kiri (atrium kiri), lalu diteruskan ke bilik kiri untuk dipompa ke seluruh tubuh.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Pengecualian Pembuluh Paru & Catatan Kesehatan',
        isi: ['Jangan menyamaratakan semua arteri kaya oksigen!'],
        poin: [
          'Arteri pulmonalis adalah satu-satunya arteri yang membawa darah kaya CO₂ (dari bilik kanan ke paru-paru).',
          'Vena pulmonalis adalah satu-satunya vena yang membawa darah kaya O₂ (dari paru-paru ke serambi kiri).',
          'Untuk keluhan denyut jantung atau pengaturan gizi pribadi, selalu konsultasikan dengan dokter atau ahli gizi.'
        ]
      }
    ],
    ringkasCepat: [
      'Bilik kanan memompa darah ke paru-paru (kecil); bilik kiri memompa darah ke seluruh tubuh (besar).',
      'Arteri membawa darah keluar dari jantung; vena membawa darah masuk ke jantung.',
      'Materi ini bersifat edukatif umum dan bukan saran medis atau diet pribadi.'
    ]
  },
  {
    id: 'g1-ipas-smp-pewarisan-atom',
    mapel: 'ipas',
    kelas: [9],
    judul: 'Pewarisan Sifat Mendel, Atom, Ion, dan Molekul Sederhana',
    durasiMenit: 8,
    labRef: 'smp-asam-basa',
    keywords: ['pewarisan sifat', 'mendel', 'genotipe', 'fenotipe', 'dominan', 'resesif', 'atom', 'proton', 'elektron', 'ion'],
    sections: [
      {
        id: 'konsep',
        judul: 'Genetika Dasar dan Partikel Penyusun Materi',
        isi: [
          'Sifat makhluk hidup diwariskan dari induk ke keturunan melalui gen di dalam kromosom. Sifat yang tampak disebut fenotipe, sedangkan susunan genetiknya disebut genotipe.',
          'Semua zat tersusun atas partikel terkecil bernama atom, yang terdiri atas inti bermuatan positif (proton), netral (neutron), serta elektron bermuatan negatif yang mengelilingi inti.'
        ],
        poin: [
          'Alel dominan ditulis huruf kapital (misalnya B), sedangkan alel resesif ditulis huruf kecil (b).',
          'Persilangan monohibrid dominasi penuh Bb × Bb menghasilkan rasio fenotipe 3 : 1 dan rasio genotipe 1 : 2 : 1.',
          'Atom netral memiliki jumlah proton = jumlah elektron; jika melepas/menerima elektron terbentuk ion (kation + atau anion −).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Notasi Atom dan Diagram Punnett',
        isi: ['Gunakan nomor atom (Z) dan nomor massa (A) untuk menghitung jumlah partikel atom netral.'],
        poin: [
          'Jumlah proton (p) = Z (nomor atom).',
          'Jumlah elektron (e) pada atom netral = Z.',
          'Jumlah neutron (n) = A − Z (nomor massa dikurangi nomor atom).'
        ],
        rumus: [
          { label: 'Atom netral', teks: 'p = Z  ·  e = Z  ·  n = A − Z' },
          { label: 'Monohibrid F₂', teks: 'Bb × Bb → Genotipe 1 BB : 2 Bb : 1 bb (Fenotipe 3 : 1)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Partikel Subatom',
        isi: ['Hitung jumlah proton, elektron, dan neutron dari unsur netral berdasarkan nomor atom dan massanya.'],
        poin: ['Nomor massa (A) selalu ≥ nomor atom (Z).'],
        contohAnalog: {
          tanya: 'Atom netral Natrium (Na) memiliki nomor atom Z = 11 dan nomor massa A = 23. Berapakah jumlah neutronnya?',
          langkah: [
            'Catat data: Z = 11 (jumlah proton = 11 dan elektron = 11).',
            'Gunakan rumus neutron: n = A − Z.',
            'Hitung: n = 23 − 11 = 12.'
          ],
          hasil: 'Atom Natrium netral memiliki 12 neutron (11 proton dan 11 elektron).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Molekul Unsur, Molekul Senyawa, dan Ion',
        isi: ['Perhatikan jenis atom penyusun rumus kimianya.'],
        poin: [
          'Molekul unsur tersusun dari atom sejenis (O₂, H₂, N₂); molekul senyawa tersusun dari atom berbeda (H₂O, CO₂).',
          'Pada persilangan intermediet (dominasi tak penuh), keturunan heterozigot (Mm) menampilkan warna campuran (rasio fenotipe 1 : 2 : 1, bukan 3 : 1).'
        ]
      }
    ],
    ringkasCepat: [
      'Fenotipe adalah sifat tampak; genotipe adalah kode alel (BB, Bb, bb).',
      'Persilangan monohibrid dominasi penuh Bb × Bb → fenotipe 3 : 1, genotipe 1 : 2 : 1.',
      'Pada atom netral: proton = elektron = Z, sedangkan neutron = A − Z.'
    ]
  },
  // =========================================================================
  // GELOMBANG 2 — PENDALAMAN SELURUH BAB MAPEL_MODUL: MATEMATIKA (0–21)
  // =========================================================================
  {
    id: 'mat-0-nilai-tempat',
    mapel: 'matematika',
    kelas: [2, 3, 4],
    judul: 'Bilangan Cacah & Nilai Tempat',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 0 },
    labRef: 'sd-nilai',
    keywords: ['bilangan cacah', 'nilai tempat', 'ribuan', 'ratusan', 'puluhan', 'satuan', 'membandingkan bilangan', 'mengurutkan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Nilai Angka Berdasarkan Posisinya',
        isi: [
          'Bilangan cacah dimulai dari 0, 1, 2, 3, dan seterusnya. Nilai setiap angka dalam sebuah bilangan ditentukan oleh tempatnya dari kanan ke kiri: satuan, puluhan, ratusan, ribuan, hingga puluh ribuan.',
          'Angka yang sama dapat bernilai berbeda jika berpindah posisi, misalnya angka 6 pada 604 bernilai 600, sedangkan pada 406 bernilai 6.'
        ],
        poin: [
          '1 puluhan = 10 satuan; 1 ratusan = 10 puluhan = 100 satuan.',
          '1 ribuan = 10 ratusan = 1.000 satuan.',
          'Saat membandingkan dua bilangan, bandingkan dulu jumlah digitnya, lalu mulai dari nilai tempat paling kiri.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Bentuk Panjang dan Tanda Pembanding',
        isi: ['Uraikan bilangan ke bentuk panjang agar mudah membaca nilai setiap digit.'],
        poin: [
          'Bentuk panjang: 3.482 = 3.000 + 400 + 80 + 2.',
          'Tanda ">" berarti lebih dari, "<" berarti kurang dari, dan "=" berarti sama dengan.'
        ],
        rumus: [
          { label: 'Bentuk panjang', teks: 'abcd = a × 1.000 + b × 100 + c × 10 + d × 1' },
          { label: 'Pembanding', teks: 'a > b (lebih besar) · a < b (lebih kecil) · a = b (sama)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Nilai Tempat dan Selisih Nilai Angka',
        isi: ['Perhatikan nilai dua angka berbeda pada bilangan empat angka berikut.'],
        poin: ['Tandai posisi dari kanan: satuan, puluhan, ratusan, ribuan.'],
        contohAnalog: {
          tanya: 'Pada bilangan 5.738, berapakah selisih nilai angka 7 dan nilai angka 3?',
          langkah: [
            'Tentukan posisi angka 7: berada di tempat ratusan → nilainya 700.',
            'Tentukan posisi angka 3: berada di tempat puluhan → nilainya 30.',
            'Hitung selisihnya: 700 − 30 = 670.'
          ],
          hasil: 'Selisih nilai angka 7 dan 3 pada 5.738 adalah 670.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Nilai Tempat dan Nilai Angka',
        isi: ['Soal sering menanyakan salah satu dari dua istilah yang mirip ini.'],
        poin: [
          'Nilai tempat dijawab dengan nama posisi (ratusan, puluhan, ribuan).',
          'Nilai angka dijawab dengan besaran bilangannya (700, 30, 5.000).',
          'Jangan lupa menuliskan tanda titik pemisah ribuan pada bilangan ≥ 1.000 sesuai EYD V (misalnya 4.250).'
        ]
      }
    ],
    ringkasCepat: [
      'Urutan nilai tempat dari kanan: satuan, puluhan, ratusan, ribuan, puluh ribuan.',
      'Nilai tempat adalah nama posisinya; nilai angka adalah besar nilainya.',
      'Bandingkan bilangan mulai dari jumlah angka lalu dari digit paling kiri.'
    ]
  },
  {
    id: 'mat-1-pecahan-desimal-persen',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'Pecahan, Desimal & Persen',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 1 },
    labRef: 'sd-pecahan',
    keywords: ['pecahan', 'pembilang', 'penyebut', 'pecahan senilai', 'desimal', 'persen', 'menyederhanakan pecahan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Wajah untuk Satu Bagian yang Sama',
        isi: [
          'Pecahan biasa (a/b), desimal (0,25), dan persen (25%) adalah tiga cara menuliskan bagian dari satu keseluruhan yang sama besar.',
          'Pembilang (atas) menyatakan bagian yang diambil, sedangkan penyebut (bawah, b ≠ 0) menyatakan jumlah seluruh potongan sama besar.'
        ],
        poin: [
          'Persen (%) artinya per seratus: 40% = 40/100 = 2/5 = 0,4.',
          'Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan sama (≠ 0).',
          'Operasi tambah/kurang pecahan mensyaratkan penyebut sama terlebih dahulu.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Konversi Cepat Pecahan ↔ Desimal ↔ Persen',
        isi: ['Ubah penyebut menjadi 10, 100, atau 1.000 agar konversi ke desimal dan persen sangat cepat.'],
        poin: [
          '1/2 = 0,5 = 50% · 1/4 = 0,25 = 25% · 3/4 = 0,75 = 75%.',
          '1/5 = 0,2 = 20% · 1/8 = 0,125 = 12,5%.',
          'Penjumlahan beda penyebut: a/b + c/d = (a × d + c × b) ÷ (b × d).'
        ],
        rumus: [
          { label: 'Ke persen', teks: '(a ÷ b) × 100%  atau ubah penyebut jadi 100' },
          { label: 'Pembagian pecahan', teks: '(a/b) ÷ (c/d) = (a/b) × (d/c)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Pecahan ke Persen dan Desimal',
        isi: ['Ubah pecahan penyebut 20 menjadi persen dan desimal tanpa pembagian panjang.'],
        poin: ['Cari faktor pengali agar penyebut 20 menjadi 100 (yaitu × 5).'],
        contohAnalog: {
          tanya: 'Nyatakan pecahan 7/20 dalam bentuk persen dan bilangan desimal.',
          langkah: [
            'Kalikan pembilang dan penyebut dengan 5 agar penyebut menjadi 100: (7 × 5)/(20 × 5) = 35/100.',
            'Karena penyebut sudah 100, bentuk persennya langsung 35%.',
            'Bentuk desimal dari 35/100 adalah 0,35 (dua angka di belakang koma).'
          ],
          hasil: '7/20 = 35% = 0,35.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan yang Sering Muncul',
        isi: ['Jangan menjumlahkan penyebut secara langsung saat menambah pecahan!'],
        poin: [
          'Salah: 1/3 + 1/3 = 2/6 → Benar: 1/3 + 1/3 = 2/3.',
          'Saat membandingkan desimal, sejajarkan koma: 0,6 (= 0,60) lebih besar daripada 0,58.',
          'Saat membagi pecahan, hanya pecahan PEMBAGI (sebelah kanan) yang dibalik.'
        ]
      }
    ],
    ringkasCepat: [
      'Pecahan, desimal, dan persen menyatakan bagian yang sama dari satu utuh.',
      'Samakan penyebut sebelum menjumlahkan atau mengurangkan pecahan.',
      'Ubah penyebut ke 100 untuk mendapatkan persen dan desimal dengan cepat.'
    ]
  },
  {
    id: 'mat-2-hitung-bersusun',
    mapel: 'matematika',
    kelas: [3, 4, 5],
    judul: 'Operasi Hitung Bersusun & Porogapit',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 2 },
    labRef: 'sd-nilai',
    keywords: ['bersusun', 'porogapit', 'penjumlahan menyimpan', 'pengurangan meminjam', 'perkalian bersusun', 'pembagian bersusun', 'operasi campuran'],
    sections: [
      {
        id: 'konsep',
        judul: 'Keteraturan Kolom dan Urutan Operasi',
        isi: [
          'Operasi hitung bersusun menyelaraskan satuan dengan satuan, puluhan dengan puluhan, dan ratusan dengan ratusan agar proses menyimpan atau meminjam tetap akurat.',
          'Pembagian bersusun (porogapit) bekerja dari nilai tempat paling kiri (terbesar) ke kanan, berbeda dengan tambah, kurang, dan kali yang dimulai dari kanan.'
        ],
        poin: [
          'Tambah & kurang bersusun: mulai dari kolom satuan (kanan ke kiri).',
          'Perkalian bersusun: kalikan tiap digit pengali, lalu geser satu kolom ke kiri untuk hasil puluhan.',
          'Operasi campuran: kerjakan tanda kurung dahulu, lalu × dan ÷ (kiri ke kanan), terakhir + dan − (kiri ke kanan).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Empat Langkah Berulang Porogapit',
        isi: ['Ulangi siklus Bagi → Kali → Kurang → Turunkan sampai semua digit habis dibagi.'],
        poin: [
          '1. Bagi angka kiri dengan pembagi → tulis hasil di atas.',
          '2. Kalikan hasil tersebut dengan pembagi → tulis di bawah.',
          '3. Kurangkan untuk mencari sisa (sisa wajib < pembagi).',
          '4. Turunkan digit berikutnya, ulangi hingga selesai.'
        ],
        rumus: [
          { label: 'Cek hasil bagi', teks: '(Hasil Bagi × Pembagi) + Sisa = Bilangan yang Dibagi' },
          { label: 'Prioritas hitung', teks: '( ) → × / ÷ (kiri ke kanan) → + / − (kiri ke kanan)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Pembagian Porogapit',
        isi: ['Hitung 468 ÷ 4 menggunakan empat langkah porogapit dan periksa hasilnya.'],
        poin: ['Kerjakan satu digit demi satu digit dari ratusan ke satuan.'],
        contohAnalog: {
          tanya: 'Berapakah hasil dari 468 ÷ 4 menggunakan cara porogapit?',
          langkah: [
            'Bagi ratusan: 4 ÷ 4 = 1 (tulis 1), sisa 0.',
            'Turunkan puluhan (6): 6 ÷ 4 = 1 (tulis 1), 1 × 4 = 4, sisa 6 − 4 = 2.',
            'Turunkan satuan (8) di samping sisa 2 menjadi 28: 28 ÷ 4 = 7 (tulis 7), 7 × 4 = 28, sisa 0.',
            'Cek balik: 117 × 4 = 468 (cocok).'
          ],
          hasil: '468 ÷ 4 = 117.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Angka Nol dan Prioritas Operasi',
        isi: ['Dua hal ini sering menyebabkan hasil meleset pada hitungan bersusun.'],
        poin: [
          'Pada porogapit seperti 618 ÷ 6, setelah menurunkan 1 yang lebih kecil dari 6, WAJIB tulis angka 0 di atas sebelum menurunkan 8 (hasil 103, bukan 13).',
          'Pada 12 + 8 × 3, kerjakan 8 × 3 = 24 terlebih dahulu, lalu 12 + 24 = 36 (bukan 20 × 3 = 60).'
        ]
      }
    ],
    ringkasCepat: [
      'Tambah, kurang, dan kali bersusun dimulai dari kanan (satuan); porogapit dimulai dari kiri.',
      'Ingat urutan operasi campuran: tanda kurung, lalu ×/÷, terakhir +/−.',
      'Selalu periksa hasil pembagian dengan mengalikan balik: hasil × pembagi + sisa.'
    ]
  },
  {
    id: 'mat-3-rasio-skala-peluang',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Rasio, Skala, Data & Peluang',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 3 },
    labRef: 'smp-statistik',
    keywords: ['rasio', 'perbandingan', 'skala peta', 'rata-rata', 'mean', 'median', 'modus', 'peluang'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membandingkan Besaran, Mengolah Data, dan Mengukur Peluang',
        isi: [
          'Rasio membandingkan dua besaran dalam bentuk paling sederhana (a : b). Skala peta adalah rasio khusus antara jarak pada gambar dan jarak sebenarnya dalam satuan sama (cm).',
          'Statistika merangkum kumpulan data lewat rata-rata (mean), nilai tengah (median), dan nilai paling sering muncul (modus), sedangkan peluang mengukur besarnya kemungkinan suatu kejadian terjadi (0 ≤ P(A) ≤ 1).'
        ],
        poin: [
          'Skala 1 : 50.000 berarti 1 cm pada peta mewakili 50.000 cm (= 500 m = 0,5 km) sebenarnya.',
          'Median wajib dicari SETELAH data diurutkan dari terkecil ke terbesar.',
          'Peluang 0 berarti mustahil; peluang 1 berarti pasti terjadi.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Inti Skala, Statistika, dan Peluang',
        isi: ['Samakan satuan terlebih dahulu pada soal skala (1 km = 100.000 cm).'],
        poin: [
          'Skala = Jarak Peta ÷ Jarak Sebenarnya.',
          'Mean = Jumlah seluruh data ÷ Banyak data.',
          'Peluang empirik/teoretik: P(A) = n(A) ÷ n(S).'
        ],
        rumus: [
          { label: 'Skala', teks: 'JP = Skala × JS   ·   JS = JP ÷ Skala' },
          { label: 'Mean & Peluang', teks: 'Mean = Σx ÷ n   ·   P(A) = n(A) ÷ n(S)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Jarak Sebenarnya dari Skala Peta',
        isi: ['Hitung jarak antar dua stasiun kereta berdasarkan skala peta.'],
        poin: ['Konversikan sentimeter ke kilometer dengan membagi 100.000.'],
        contohAnalog: {
          tanya: 'Pada peta berskala 1 : 250.000, jarak Stasiun A ke Stasiun B adalah 6 cm. Berapa km jarak sebenarnya?',
          langkah: [
            'Hitung jarak sebenarnya dalam cm: JS = 6 × 250.000 = 1.500.000 cm.',
            'Ubah cm ke km (bagi 100.000): 1.500.000 ÷ 100.000 = 15 km.',
            'Periksa kewajaran: 1 cm = 2,5 km, jadi 6 cm = 6 × 2,5 = 15 km.'
          ],
          hasil: 'Jarak sebenarnya antara kedua stasiun adalah 15 km.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Umum pada Skala dan Median',
        isi: ['Cek dua langkah wajib ini sebelum mengunci jawaban.'],
        poin: [
          'Jangan lupa mengurutkan data sebelum mencari median! Jika jumlah data genap, median = rata-rata dua data tengah.',
          'Nilai peluang tidak pernah lebih dari 1 dan tidak pernah negatif (0 ≤ P(A) ≤ 1).'
        ]
      }
    ],
    ringkasCepat: [
      'Skala membandingkan jarak peta dan jarak sebenarnya dalam satuan sama (1 km = 100.000 cm).',
      'Mean = jumlah data ÷ banyak data; median = nilai tengah setelah diurutkan; modus = paling sering muncul.',
      'Peluang P(A) = n(A) ÷ n(S) selalu bernilai antara 0 dan 1.'
    ]
  },
  {
    id: 'mat-4-fpb-kpk-pola',
    mapel: 'matematika',
    kelas: [4, 5, 6],
    judul: 'FPB, KPK & Pola Bilangan',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 4 },
    keywords: ['fpb', 'kpk', 'faktorisasi prima', 'bilangan prima', 'pohon faktor', 'pola bilangan', 'kelipatan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membedakan Soal Cerita FPB dan KPK',
        isi: [
          'Faktor Persekutuan Terbesar (FPB) digunakan saat kita ingin membagi beberapa kumpulan barang ke dalam paket terbanyak dengan isi sama banyak di tiap paket.',
          'Kelipatan Persekutuan Terkecil (KPK) digunakan saat dua atau lebih peristiwa berulang secara berkala dan ditanyakan kapan keduanya bertemu bersamaan lagi.'
        ],
        poin: [
          'Bilangan prima: bilangan > 1 yang hanya habis dibagi 1 dan dirinya sendiri (2, 3, 5, 7, 11, 13, 17, 19, ...).',
          'Kata kunci FPB: "dibagi sama banyak", "sebanyak-banyaknya", "paket sama rata".',
          'Kata kunci KPK: "bersama-sama lagi", "menyala serentak", "bertemu kembali".'
        ]
      },
      {
        id: 'rumus',
        judul: 'Aturan Faktorisasi Prima untuk FPB & KPK',
        isi: ['Ubah setiap bilangan menjadi perkalian faktor prima dengan pohon faktor atau tabel sengkedan.'],
        poin: [
          'FPB: ambil HANYA faktor prima yang SAMA dengan pangkat TERKECIL.',
          'KPK: ambil SEMUA faktor prima; jika ada yang sama pilih pangkat TERBESAR.',
          'Pola bilangan: periksa selisih antarsuku (+d), rasio (×r), atau pola selisih bertingkat.'
        ],
        rumus: [
          { label: 'FPB', teks: 'Faktor prima SAMA × pangkat TERKECIL' },
          { label: 'KPK', teks: 'SEMUA faktor prima × pangkat TERBESAR' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan KPK pada Jadwal Latihan',
        isi: ['Gunakan faktorisasi prima untuk mencari hari bertemu kembali.'],
        poin: ['Tambahkan KPK hari ke tanggal awal pertemuan.'],
        contohAnalog: {
          tanya: 'Lampu taman A berkedip setiap 8 detik dan lampu B berkedip setiap 12 detik. Jika pukul 19.00.00 berkedip bersamaan, setelah berapa detik keduanya berkedip bersama lagi?',
          langkah: [
            'Buat faktorisasi prima: 8 = 2³ dan 12 = 2² × 3.',
            'Karena menanyakan "bersama lagi", cari KPK dari 8 dan 12.',
            'Ambil semua faktor prima dengan pangkat terbesar: KPK = 2³ × 3 = 8 × 3 = 24.'
          ],
          hasil: 'Kedua lampu berkedip bersamaan lagi setiap 24 detik (pukul 19.00.24).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Angka 1 Bukan Bilangan Prima!',
        isi: ['Banyak siswa keliru memasukkan angka 1 ke daftar bilangan prima.'],
        poin: [
          'Bilangan prima terkecil adalah 2 (satu-satunya bilangan prima genap), bukan 1.',
          'Pada soal paket FPB, cek pertanyaan akhirnya: apakah ditanya jumlah paket (FPB-nya) atau isi per paket (jumlah barang ÷ FPB).'
        ]
      }
    ],
    ringkasCepat: [
      'FPB untuk membagi sama rata sebanyak-banyaknya; KPK untuk jadwal bertemu bersama lagi.',
      'FPB = faktor sama pangkat terkecil; KPK = semua faktor pangkat terbesar.',
      'Bilangan prima terkecil adalah 2 (angka 1 bukan prima).'
    ]
  },
  {
    id: 'mat-5-pengukuran-kecepatan',
    mapel: 'matematika',
    kelas: [3, 4, 5, 6],
    judul: 'Pengukuran Waktu, Panjang, Berat & Kecepatan',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 5 },
    labRef: 'sd-jam',
    keywords: ['satuan panjang', 'satuan berat', 'waktu', 'durasi', 'kecepatan', 'jarak', 'debit', 'konversi satuan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Tangga Satuan dan Hubungan Jarak–Kecepatan–Waktu',
        isi: [
          'Konversi satuan panjang (km–hm–dam–m–dm–cm–mm) dan berat (kg–hg–dag–g–dg–cg–mg) mengikuti tangga kelipatan 10: turun 1 tangga dikali 10, naik 1 tangga dibagi 10.',
          'Kecepatan menyatakan seberapa jauh benda menempuh jarak dalam setiap satuan waktu tertentu (misalnya km/jam atau m/detik).'
        ],
        poin: [
          'Waktu: 1 jam = 60 menit; 1 menit = 60 detik; 1 jam = 3.600 detik.',
          'Berat khusus: 1 ton = 1.000 kg; 1 kuintal = 100 kg; 1 kg = 10 ons (hg) = 1.000 gram.',
          'Segitiga JKW membantu mengingat hubungan Jarak (J), Kecepatan (K), dan Waktu (W).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Segitiga JKW dan Durasi Waktu',
        isi: ['Samakan satuan waktu dan jarak sebelum memasukkan angka ke rumus.'],
        poin: [
          'Jarak (J) = Kecepatan (K) × Waktu (W).',
          'Kecepatan (K) = Jarak (J) ÷ Waktu (W).',
          'Waktu (W) = Jarak (J) ÷ Kecepatan (K).'
        ],
        rumus: [
          { label: 'JKW', teks: 'J = K × W   ·   K = J ÷ W   ·   W = J ÷ K' },
          { label: 'Durasi', teks: 'Lama kegiatan = Waktu Selesai − Waktu Mulai (pinjam 1 jam = 60 menit)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Waktu Tempuh Perjalanan',
        isi: ['Hitung pukul berapa bus tiba berdasarkan jarak dan kecepatan rata-rata.'],
        poin: ['Ubah pecahan jam menjadi menit dengan mengalikan 60.'],
        contohAnalog: {
          tanya: 'Sebuah mobil menempuh jarak 150 km dengan kecepatan rata-rata 60 km/jam. Jika berangkat pukul 08.15, pukul berapa mobil tiba?',
          langkah: [
            'Hitung waktu tempuh: W = J ÷ K = 150 ÷ 60 = 2,5 jam.',
            'Ubah 2,5 jam ke jam dan menit: 2 jam + (0,5 × 60 menit) = 2 jam 30 menit.',
            'Tambahkan ke waktu berangkat: 08.15 + 2 jam 30 menit = 10.45.'
          ],
          hasil: 'Mobil tiba pada pukul 10.45.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Mengurangkan Menit dan Desimal Jam',
        isi: ['Waktu memakai basis 60, bukan basis 100!'],
        poin: [
          '1,5 jam adalah 1 jam 30 menit (bukan 1 jam 50 menit!).',
          'Saat mengurangkan 10.10 − 08.40, pinjam 1 jam menjadi 60 menit → 09.70 − 08.40 = 1 jam 30 menit.'
        ]
      }
    ],
    ringkasCepat: [
      'Tangga panjang & berat: turun 1 tingkat × 10, naik 1 tingkat ÷ 10.',
      'Segitiga JKW: J = K × W, K = J ÷ W, W = J ÷ K.',
      '1 jam = 60 menit (basis 60), sehingga 0,5 jam = 30 menit dan 0,25 jam = 15 menit.'
    ]
  },
  {
    id: 'mat-6-bangun-datar-sudut',
    mapel: 'matematika',
    kelas: [3, 4, 5, 6],
    judul: 'Bangun Datar, Sudut, Keliling & Luas',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 6 },
    labRef: 'sd-datar',
    keywords: ['bangun datar', 'sudut', 'siku-siku', 'lancip', 'tumpul', 'keliling', 'luas', 'segitiga', 'lingkaran', 'trapesium'],
    sections: [
      {
        id: 'konsep',
        judul: 'Jenis Sudut serta Perbedaan Keliling dan Luas',
        isi: [
          'Sudut dibentuk oleh dua sinar garis yang bertemu di satu titik sudut dan diukur dalam derajat (°).',
          'Keliling adalah panjang total seluruh sisi terluar (satuan cm, m), sedangkan luas adalah besarnya daerah di dalam bangun datar (satuan cm², m²).'
        ],
        poin: [
          'Sudut lancip: 0° < θ < 90° · Sudut siku-siku: tepat 90° · Sudut tumpul: 90° < θ < 180° · Sudut lurus: 180°.',
          'Jumlah ketiga sudut dalam segitiga selalu 180°, dan jumlah keempat sudut segiempat selalu 360°.',
          'Pada bangun gabungan, keliling hanya menjumlahkan sisi TEPI LUAR (garis sambungan dalam tidak ikut dihitung).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Kumpulan Rumus Luas Bangun Datar Utama',
        isi: ['Pastikan alas dan tinggi selalu saling tegak lurus (membentuk sudut 90°).'],
        poin: [
          'Persegi: K = 4 × s · L = s × s.',
          'Persegi panjang: K = 2 × (p + l) · L = p × l.',
          'Segitiga: L = 1/2 × a × t · Jajar genjang: L = a × t.',
          'Trapesium: L = 1/2 × (a + b) × t · Lingkaran: K = π × d = 2 × π × r · L = π × r².'
        ],
        rumus: [
          { label: 'Segitiga & Trapesium', teks: 'L_Δ = 1/2 × a × t   ·   L_trap = 1/2 × (a + b) × t' },
          { label: 'Lingkaran', teks: 'K = 2 × π × r   ·   L = π × r²  (π = 22/7 atau 3,14)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Luas Trapesium',
        isi: ['Hitung luas kebun berbentuk trapesium dari dua sisi sejajar dan tingginya.'],
        poin: ['Jumlahkan dua sisi sejajar terlebih dahulu sebelum dikalikan tinggi lalu dibagi 2.'],
        contohAnalog: {
          tanya: 'Sebuah taman berbentuk trapesium memiliki dua sisi sejajar sepanjang 14 m dan 10 m serta tinggi 7 m. Berapa luas taman tersebut?',
          langkah: [
            'Catat data: sisi sejajar a = 14 m, b = 10 m, tinggi t = 7 m.',
            'Gunakan rumus L = 1/2 × (a + b) × t.',
            'Hitung: L = 1/2 × (14 + 10) × 7 = 1/2 × 24 × 7 = 12 × 7 = 84 m².'
          ],
          hasil: 'Luas taman berbentuk trapesium adalah 84 m².'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Jebakan Klasik Bangun Datar',
        isi: ['Cek detail gambar sebelum mulai mengalikan angka.'],
        poin: [
          'Pada lingkaran, periksa apakah yang diketahui jari-jari (r) atau diameter (d = 2 × r).',
          'Pada segitiga dan jajar genjang, sisi miring BUKAN tinggi; tinggi harus tegak lurus alas.',
          'Pada keliling bangun gabungan, jangan menjumlahkan sisi dalam yang menempel.'
        ]
      }
    ],
    ringkasCepat: [
      'Sudut: lancip (< 90°), siku-siku (90°), tumpul (90°–180°), lurus (180°).',
      'Keliling mengukur sisi luar (cm/m); luas mengukur bidang dalam (cm²/m²).',
      'Alas dan tinggi selalu saling tegak lurus; pada lingkaran cek r vs d.'
    ]
  },
  {
    id: 'mat-7-bangun-ruang-volume',
    mapel: 'matematika',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Bangun Ruang & Volume',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 7 },
    labRef: 'sd-jaring',
    keywords: ['bangun ruang', 'volume', 'luas permukaan', 'kubus', 'balok', 'prisma', 'limas', 'tabung', 'jaring-jaring', 'liter'],
    sections: [
      {
        id: 'konsep',
        judul: 'Unsur Bangun Ruang, Jaring-Jaring, dan Volume',
        isi: [
          'Bangun ruang memiliki tiga dimensi (panjang, lebar, tinggi) sehingga memiliki isi atau volume (satuan cm³, dm³, m³, liter) serta luas permukaan (total luas seluruh sisi luarnya).',
          'Jika bangun ruang dibuka sepanjang rusuk-rusuknya hingga mendatar, terbentuklah jaring-jaring bangun ruang.'
        ],
        poin: [
          'Kelompok prisma (alas dan tutup kongruen & sejajar: kubus, balok, prisma, tabung): V = Luas Alas × tinggi.',
          'Kelompok limas (puncak runcing: limas, kerucut): V = 1/3 × Luas Alas × tinggi.',
          'Hubungan satuan isi penting: 1 liter = 1 dm³ = 1.000 cm³ = 1.000 ml.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Volume dan Luas Permukaan Utama',
        isi: ['Pola umum "Luas Alas × tinggi" memudahkan mengingat hampir semua rumus volume.'],
        poin: [
          'Kubus: V = s³ · LP = 6 × s².',
          'Balok: V = p × l × t · LP = 2 × (p×l + p×t + l×t).',
          'Tabung: V = π × r² × t · Kerucut: V = 1/3 × π × r² × t · Bola: V = 4/3 × π × r³.'
        ],
        rumus: [
          { label: 'Prisma & Tabung', teks: 'V = L_alas × t   ·   V_tabung = π × r² × t' },
          { label: 'Limas & Kerucut', teks: 'V = 1/3 × L_alas × t   ·   1 dm³ = 1 liter = 1.000 cm³' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Volume Tabung dalam Liter',
        isi: ['Hitung kapasitas drum silinder menggunakan π = 22/7 karena jari-jari kelipatan 7.'],
        poin: ['Ubah cm³ ke liter dengan membagi 1.000.'],
        contohAnalog: {
          tanya: 'Sebuah wadah tabung berjari-jari 14 cm dan tinggi 25 cm diisi air penuh. Berapa liter volume air di dalamnya?',
          langkah: [
            'Karena r = 14 cm (kelipatan 7), gunakan π = 22/7.',
            'Hitung volume dalam cm³: V = (22/7) × 14 × 14 × 25 = 22 × 2 × 14 × 25 = 15.400 cm³.',
            'Konversikan ke liter (÷ 1.000): 15.400 ÷ 1.000 = 15,4 liter.'
          ],
          hasil: 'Volume air di dalam wadah tabung adalah 15,4 liter.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perhatikan Konversi Kubik dan Tutup Wadah',
        isi: ['Satuan kubik (³) meloncat 1.000 per tangga, bukan 10!'],
        poin: [
          '1 m³ = 1.000 dm³ = 1.000.000 cm³.',
          'Jika soal menanyakan luas permukaan bak/kaleng TANPA TUTUP, jangan hitung sisi tutupnya (LP tabung tanpa tutup = π × r² + 2 × π × r × t).'
        ]
      }
    ],
    ringkasCepat: [
      'Prisma/tabung: V = Luas Alas × t; Limas/kerucut: V = 1/3 × Luas Alas × t.',
      'Ingat konversi isi: 1 liter = 1 dm³ = 1.000 cm³.',
      'Pilih π = 22/7 saat r kelipatan 7, dan π = 3,14 untuk nilai lainnya.'
    ]
  },
  {
    id: 'mat-8-bilangan-bulat-aljabar',
    mapel: 'matematika',
    kelas: [7, 8, 9],
    judul: 'Bilangan Bulat & Operasi Aljabar',
    durasiMenit: 8,
    babRef: { mapel: 'matematika', index: 8 },
    labRef: 'smp-aljabar',
    keywords: ['bilangan bulat', 'negatif', 'aljabar', 'variabel', 'koefisien', 'suku sejenis', 'distributif', 'menyederhanakan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Bilangan Negatif dan Unsur Bentuk Aljabar',
        isi: [
          'Pada garis bilangan, semakin ke kanan nilai bilangan bulat makin besar, dan semakin ke kiri makin kecil (misalnya −12 < −4).',
          'Bentuk aljabar menggunakan huruf (variabel) untuk mewakili bilangan yang belum diketahui. Hanya suku-suku sejenis (variabel dan pangkat sama persis) yang boleh dijumlahkan atau dikurangkan.'
        ],
        poin: [
          'Pada 5x − 3y + 7: variabel adalah x dan y; koefisien x adalah 5; koefisien y adalah −3; konstanta adalah 7.',
          'Mengurangi bilangan negatif sama dengan menambah lawannya: a − (−b) = a + b.',
          'Perkalian/pembagian dua bilangan bertanda SAMA hasilnya positif (+); bertanda BEDA hasilnya negatif (−).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Aturan Tanda dan Sifat Distributif Aljabar',
        isi: ['Kalikan faktor di luar kurung ke SETIAP suku di dalam kurung beserta tandanya.'],
        poin: [
          '(+) × (+) = (+) · (−) × (−) = (+) · (+) × (−) = (−).',
          'Sifat distributif: a(b + c) = ab + ac dan −a(b − c) = −ab + ac.',
          'Penggabungan suku sejenis: px + qx = (p + q)x.'
        ],
        rumus: [
          { label: 'Distributif', teks: 'a(b + c) = ab + ac   ·   a − (−b) = a + b' },
          { label: 'Suku sejenis', teks: '4x² + 3x − x² + 5x = 3x² + 8x' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyederhanakan Ekspresi Aljabar Bertanda Kurung',
        isi: ['Buka tanda kurung dengan hati-hati pada tanda minus di depan kurung kedua.'],
        poin: ['Tanda minus di depan kurung membalik tanda semua suku di dalam kurung tersebut.'],
        contohAnalog: {
          tanya: 'Sederhanakan bentuk aljabar: 3(2p − 4) − 2(p − 5).',
          langkah: [
            'Jabarkan kurung pertama: 3 × 2p + 3 × (−4) = 6p − 12.',
            'Jabarkan kurung kedua (perhatikan tanda −2): (−2) × p + (−2) × (−5) = −2p + 10.',
            'Gabungkan suku sejenis: (6p − 2p) + (−12 + 10) = 4p − 2.'
          ],
          hasil: 'Bentuk paling sederhananya adalah 4p − 2.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Paling Sering di Aljabar SMP',
        isi: ['Jangan pernah menggabungkan suku yang pangkat variabelnya berbeda!'],
        poin: [
          '3x + 2x² TIDAK bisa menjadi 5x³ karena x dan x² bukan suku sejenis.',
          'Pada −(a − b), hasil yang benar adalah −a + b (bukan −a − b).'
        ]
      }
    ],
    ringkasCepat: [
      'Perkalian/pembagian tanda sama → positif; tanda berbeda → negatif.',
      'Hanya suku sejenis (variabel dan pangkat sama) yang dapat dijumlahkan/dikurangkan.',
      'Berhati-hatilah saat membuka tanda kurung yang didahului tanda negatif (−).'
    ]
  },
  {
    id: 'mat-9-spldv-linear-pythagoras',
    mapel: 'matematika',
    kelas: [8, 9],
    judul: 'SPLDV, Fungsi Linear & Pythagoras',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 9 },
    labRef: 'smp-koordinat',
    keywords: ['spldv', 'eliminasi', 'substitusi', 'fungsi linear', 'gradien', 'kemiringan', 'pythagoras', 'segitiga siku-siku'],
    sections: [
      {
        id: 'konsep',
        judul: 'Persamaan Garis, SPLDV, dan Segitiga Siku-Siku',
        isi: [
          'Fungsi linear f(x) = mx + c membentuk garis lurus dengan gradien (kemiringan) m dan titik potong sumbu-y di (0, c).',
          'Sistem Persamaan Linear Dua Variabel (SPLDV) mencari pasangan (x, y) yang memenuhi dua persamaan sekaligus dengan metode eliminasi, substitusi, atau gabungan. Teorema Pythagoras menghubungkan tiga sisi segitiga siku-siku.'
        ],
        poin: [
          'Gradien garis melalui (x₁, y₁) dan (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).',
          'Dua garis sejajar memiliki m₁ = m₂; dua garis tegak lurus memiliki m₁ × m₂ = −1.',
          'Pada segitiga siku-siku dengan sisi miring (hipotenusa) c terpanjang: a² + b² = c².'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Gradien, SPLDV, dan Tripel Pythagoras',
        isi: ['Hafalkan tripel Pythagoras dasar untuk mempercepat hitungan geometri.'],
        poin: [
          'Tripel dasar: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) beserta kelipatannya.',
          'Persamaan garis bergradien m lewat (x₁, y₁): y − y₁ = m(x − x₁).',
          'SPLDV: samakan koefisien satu variabel → eliminasi (tambah/kurang) → substitusi balik.'
        ],
        rumus: [
          { label: 'Gradien', teks: 'm = (y₂ − y₁) ÷ (x₂ − x₁)   ·   y = mx + c' },
          { label: 'Pythagoras', teks: 'c² = a² + b²   ·   a² = c² − b²' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyelesaikan SPLDV Metode Gabungan',
        isi: ['Selesaikan sistem dua persamaan linear berikut untuk menemukan nilai x dan y.'],
        poin: ['Pilih variabel dengan koefisien paling sederhana untuk dieliminasi lebih dahulu.'],
        contohAnalog: {
          tanya: 'Tentukan nilai x dan y yang memenuhi: 2x + y = 13 dan x − y = 2.',
          langkah: [
            'Karena koefisien y sudah berlawanan (+1 dan −1), jumlahkan kedua persamaan: (2x + x) + (y − y) = 13 + 2 → 3x = 15.',
            'Selesaikan x: x = 15 ÷ 3 = 5.',
            'Substitusi x = 5 ke persamaan kedua: 5 − y = 2 → y = 3.',
            'Cek ke persamaan pertama: 2(5) + 3 = 13 (benar).'
          ],
          hasil: 'Penyelesaiannya adalah x = 5 dan y = 3.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Tentukan Sisi Miring Sebelum Menghitung Pythagoras',
        isi: ['Kesalahan tersering adalah selalu menjumlahkan kuadrat kedua angka yang diketahui.'],
        poin: [
          'Sisi miring (c) selalu menghadap sudut 90° dan merupakan sisi TERPANJANG.',
          'Jika sisi miring sudah diketahui dan kita mencari sisi tegak, gunakan PENGURANGAN: a = √(c² − b²).'
        ]
      }
    ],
    ringkasCepat: [
      'Pada y = mx + c, m adalah gradien dan c adalah titik potong sumbu-y.',
      'SPLDV paling cepat diselesaikan dengan eliminasi satu variabel lalu substitusi balik.',
      'Pythagoras: c² = a² + b² (c adalah sisi miring terpanjang di depan sudut 90°).'
    ]
  },
  {
    id: 'mat-10-kuadrat-kesebangunan-tka',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Persamaan Kuadrat, Kesebangunan & Statistika TKA',
    durasiMenit: 9,
    babRef: { mapel: 'matematika', index: 10 },
    labRef: 'smp-statistik',
    keywords: ['persamaan kuadrat', 'pemfaktoran', 'diskriminan', 'rumus abc', 'kesebangunan', 'kongruen', 'statistika', 'kuartil'],
    sections: [
      {
        id: 'konsep',
        judul: 'Akar Persamaan Kuadrat, Bangun Sebangun, dan Analisis Data',
        isi: [
          'Persamaan kuadrat ax² + bx + c = 0 (a ≠ 0) dapat diselesaikan dengan pemfaktoran, melengkapkan kuadrat, atau rumus kuadrat (ABC). Nilai diskriminan D = b² − 4ac menentukan banyaknya akar real.',
          'Dua bangun dikatakan sebangun jika sudut-sudut bersesuaian sama besar dan perbandingan sisi-sisi bersesuaian senilai; jika bentuk dan ukurannya sama persis disebut kongruen.'
        ],
        poin: [
          'D > 0: dua akar real berbeda · D = 0: satu akar real kembar · D < 0: tidak punya akar real.',
          'Hubungan akar x₁ dan x₂: x₁ + x₂ = −b/a dan x₁ × x₂ = c/a.',
          'Pada kesebangunan, susun perbandingan sisi bersesuaian dari bangun kecil ke bangun besar secara konsisten.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Kuadrat (ABC), Diskriminan, dan Proporsi Sebangun',
        isi: ['Gunakan pemfaktoran jika c mudah dipecah; gunakan rumus ABC jika angka tidak bulat.'],
        poin: [
          'Rumus ABC: x₁,₂ = (−b ± √(b² − 4ac)) ÷ (2a).',
          'Kesebangunan segitiga sejajar alas: a / (a + b) = c / d.',
          'Jangkauan data = x_maks − x_min; rata-rata gabungan = (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂).'
        ],
        rumus: [
          { label: 'Diskriminan & ABC', teks: 'D = b² − 4ac   ·   x = (−b ± √D) ÷ (2a)' },
          { label: 'Kesebangunan', teks: 'sisi₁ / sisi₁’ = sisi₂ / sisi₂’ = k (faktor skala)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Kesebangunan pada Pengukuran Tinggi Pohon',
        isi: ['Gunakan bayangan benda pada waktu yang sama karena membentuk dua segitiga siku-siku sebangun.'],
        poin: ['Pastikan satuan tinggi dan panjang bayangan semuanya sama (meter atau cm).'],
        contohAnalog: {
          tanya: 'Sebuah tongkat setinggi 1,5 m menghasilkan bayangan 2 m. Pada saat yang sama, bayangan tiang bendera panjangnya 10 m. Berapa tinggi tiang bendera?',
          langkah: [
            'Susun perbandingan seletak: (Tinggi tiang) / (Tinggi tongkat) = (Bayangan tiang) / (Bayangan tongkat).',
            'Masukkan nilai: t / 1,5 = 10 / 2.',
            'Sederhanakan ruas kanan: t / 1,5 = 5 → t = 5 × 1,5 = 7,5 m.'
          ],
          hasil: 'Tinggi tiang bendera adalah 7,5 m.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Tanda dan Sisi Bersesuaian',
        isi: ['Periksa dua hal ini pada soal kelas 9.'],
        poin: [
          'Pada pemfaktoran (x − 4)(x + 2) = 0, akarnya adalah x = 4 atau x = −2 (tandanya berlawanan dari angka dalam kurung!).',
          'Pada kesebangunan segitiga bertumpuk, panjang sisi segitiga besar adalah jumlah potongan atas + bawah (a + b), bukan hanya potongan bawah (b).'
        ]
      }
    ],
    ringkasCepat: [
      'Gunakan D = b² − 4ac untuk mengecek jenis akar dan x₁ + x₂ = −b/a, x₁·x₂ = c/a.',
      'Bangun sebangun memiliki sudut bersesuaian sama dan perbandingan sisi bersesuaian tetap.',
      'Pada rata-rata gabungan, kalikan tiap rata-rata dengan banyaknya data kelompoknya terlebih dahulu.'
    ]
  },
  {
    id: 'mat-11-bangun-pola-waktu-dasar',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Bangun Datar, Pola & Waktu Dasar',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 11 },
    labRef: 'paud-bentuk',
    keywords: ['lingkaran', 'segitiga', 'segiempat', 'pola gambar', 'jam analog', 'jarum pendek', 'jarum panjang', 'nama hari'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenali Bentuk, Pola Berulang, dan Membaca Jam',
        isi: [
          'Benda di sekitar kita meniru bentuk bangun datar dasar: jam dinding bundar berbentuk lingkaran, potongan rambu berbentuk segitiga, dan buku tulis berbentuk segiempat.',
          'Pola adalah susunan bentuk, warna, atau bilangan yang berulang secara teratur sehingga kita dapat menebak urutan berikutnya.'
        ],
        poin: [
          'Lingkaran: 1 sisi lengkung, 0 sudut · Segitiga: 3 sisi, 3 sudut · Segiempat: 4 sisi, 4 sudut.',
          'Jam analog: jarum pendek menunjuk jam, jarum panjang menunjuk menit (di angka 12 = tepat, di angka 6 = setengah / lewat 30 menit).',
          'Urutan 7 hari: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Trik Cepat Membaca Pola dan Jam Tepat',
        isi: ['Lingkari satu kelompok pola terkecil yang berulang terus-menerus.'],
        poin: [
          'Pola AB: A–B–A–B–... (setelah B pasti A).',
          'Pola ABC: A–B–C–A–B–C–... (berulang setiap 3 keping).',
          'Jarum panjang di angka 12 + jarum pendek di angka n → pukul n tepat (n.00).'
        ],
        rumus: [
          { label: 'Membaca jam', teks: 'Jarum panjang di 12 → :00 (tepat) · Jarum panjang di 6 → :30 (setengah)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Melanjutkan Pola Bentuk',
        isi: ['Temukan keping berikutnya dari deretan manik-manik warna berikut.'],
        poin: ['Tandai batas kelompok berulang setiap 3 warna.'],
        contohAnalog: {
          tanya: 'Perhatikan pola: Bulat − Kotak − Segitiga − Bulat − Kotak − Segitiga − Bulat − .... Bentuk apakah selanjutnya?',
          langkah: [
            'Kelompokkan bagian yang berulang: [Bulat, Kotak, Segitiga].',
            'Lihat bentuk terakhir yang tertulis: "Bulat" (urutan ke-1 dalam kelompok baru).',
            'Urutan ke-2 setelah Bulat adalah "Kotak".'
          ],
          hasil: 'Bentuk selanjutnya adalah Kotak.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Jarum Pendek dan Jarum Panjang',
        isi: ['Ukuran jarum jam menentukan apakah kita membaca jam atau menit.'],
        poin: [
          'Jarum PENDEK selalu menunjukkan JAM.',
          'Jarum PANJANG menunjukkan MENIT.',
          'Persegi dan persegi panjang sama-sama segiempat, bedanya keempat sisi persegi sama panjang.'
        ]
      }
    ],
    ringkasCepat: [
      'Segitiga bersisi 3, segiempat bersisi 4, dan lingkaran bersisi lengkung tanpa sudut.',
      'Temukan unit pola berulang untuk menebak keping berikutnya dengan tepat.',
      'Jarum pendek menunjuk jam, sedangkan jarum panjang di angka 12 berarti pukul tepat.'
    ]
  },
  {
    id: 'mat-12-berhitung-10',
    mapel: 'matematika',
    kelas: [1],
    judul: 'Berhitung sampai 10',
    durasiMenit: 5,
    babRef: { mapel: 'matematika', index: 12 },
    labRef: 'paud-hitung',
    keywords: ['berhitung', 'bilangan 1 sampai 10', 'lebih banyak', 'lebih sedikit', 'pasangan bilangan', 'menghitung benda'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menghitung Benda Satu per Satu Secara Urut',
        isi: [
          'Setiap angka 1 sampai 10 mewakili banyaknya benda yang nyata. Saat menghitung, tunjuk setiap benda tepat satu kali agar tidak ada yang terlewat atau terhitung dua kali.',
          'Kita juga dapat menguraikan angka 10 menjadi pasangan bilangan (sahabat 10), misalnya 6 dan 4 atau 7 dan 3.'
        ],
        poin: [
          'Urutan maju: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.',
          'Urutan mundur: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0.',
          'Angka terakhir yang disebut saat menunjuk benda terakhir adalah jumlah seluruh benda tersebut.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Sahabat 10 (Pasangan Penjumlahan = 10)',
        isi: ['Mengingat pasangan bilangan yang berjumlah 10 mempercepat semua hitungan kelas 1 dan 2.'],
        poin: [
          '1 + 9 = 10 · 2 + 8 = 10 · 3 + 7 = 10 · 4 + 6 = 10 · 5 + 5 = 10.'
        ],
        rumus: [
          { label: 'Menggabung', teks: 'Kelompok A + Kelompok B = Jumlah Seluruh Benda' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menggabungkan Dua Kelompok Benda',
        isi: ['Hitung jumlah seluruh kelereng dengan cara hitung lanjut dari angka terbesar.'],
        poin: ['Simpan angka yang lebih besar di kepala, lalu hitung maju menggunakan jari.'],
        contohAnalog: {
          tanya: 'Di dalam toples ada 6 kelereng hijau, lalu dimasukkan lagi 3 kelereng putih. Berapa jumlah kelereng sekarang?',
          langkah: [
            'Mulai dari angka yang lebih besar, yaitu 6.',
            'Hitung maju 3 langkah: 7, 8, 9.',
            'Angka terakhir yang disebut adalah 9.'
          ],
          hasil: 'Jumlah kelereng seluruhnya adalah 9 butir.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Agar Hitungan Tidak Melompat',
        isi: ['Beri tanda titik kecil atau geser benda yang sudah dihitung ke sisi lain.'],
        poin: [
          'Jangan mulai menghitung dari 0 saat membilang benda pertama; benda pertama adalah 1.',
          'Angka 0 berarti tidak ada benda sama sekali (kosong).'
        ]
      }
    ],
    ringkasCepat: [
      'Tunjuk setiap benda tepat satu kali secara urut mulai dari 1.',
      'Hafalkan sahabat 10: (1,9), (2,8), (3,7), (4,6), dan (5,5).',
      'Hitung lanjut dari bilangan terbesar membuat penjumlahan jauh lebih cepat.'
    ]
  },
  {
    id: 'mat-13-puluhan-satuan',
    mapel: 'matematika',
    kelas: [2],
    judul: 'Puluhan dan Satuan',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 13 },
    labRef: 'sd-nilai',
    keywords: ['puluhan', 'satuan', 'mengelompokkan sepuluh', 'bilangan dua angka', 'bentuk panjang'],
    sections: [
      {
        id: 'konsep',
        judul: 'Mengikat Sepuluh Satuan Menjadi Satu Puluhan',
        isi: [
          'Setiap kumpulan 10 benda dapat diikat menjadi 1 puluhan. Bilangan dua angka tersusun dari angka puluhan di kiri dan angka satuan di kanan.',
          'Dengan mengelompokkan per 10, kita tidak perlu menghitung puluhan benda satu per satu dari awal.'
        ],
        poin: [
          '10 satuan = 1 puluhan (10).',
          'Pada bilangan 57: angka 5 adalah puluhan (50) dan angka 7 adalah satuan (7).',
          'Jika satuan mencapai 10 atau lebih, tukar 10 satuan menjadi 1 puluhan baru.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Mengurai dan Menyusun Puluhan–Satuan',
        isi: ['Pisahkan bilangan menjadi bagian puluhan dan satuan agar mudah dijumlahkan.'],
        poin: [
          'Bilangan = (puluhan × 10) + satuan.',
          'Contoh: 6 puluhan + 8 satuan = 60 + 8 = 68.'
        ],
        rumus: [
          { label: 'Struktur 2 angka', teks: 'ab = a puluhan + b satuan = (a × 10) + b' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Puluhan dan Satuan',
        isi: ['Kelompokkan pensil warna dalam ikatan isi 10 batang.'],
        poin: ['Digit kiri menyatakan banyak ikatan penuh isi 10.'],
        contohAnalog: {
          tanya: 'Ada 74 batang lidi yang diikat setiap 10 batang. Berapa ikat puluhan penuh dan berapa batang lidi sisanya?',
          langkah: [
            'Uraikan 74 menjadi 70 + 4.',
            '70 lidi membentuk 7 ikat puluhan (7 × 10).',
            'Sisa 4 lidi berada di tempat satuan.'
          ],
          hasil: 'Terbentuk 7 puluhan (7 ikat penuh) dan 4 satuan (4 lidi sisa).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Posisi Kiri dan Kanan',
        isi: ['Bilangan 38 berbeda jauh dengan 83 meskipun angkanya sama.'],
        poin: [
          '38 = 3 puluhan + 8 satuan, sedangkan 83 = 8 puluhan + 3 satuan.',
          'Jika tidak ada sisa satuan, tetap tulis angka 0 di kanan (misalnya 5 puluhan = 50, bukan 5).'
        ]
      }
    ],
    ringkasCepat: [
      '10 satuan = 1 puluhan.',
      'Pada bilangan dua angka, digit kiri adalah puluhan dan digit kanan adalah satuan.',
      'Selalu tulis 0 di tempat satuan jika bilangannya puluhan pas (seperti 40, 70).'
    ]
  },
  {
    id: 'mat-14-perkalian-penjumlahan',
    mapel: 'matematika',
    kelas: [3],
    judul: 'Perkalian sebagai Penjumlahan Berulang',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 14 },
    labRef: 'paud-hitung',
    keywords: ['perkalian', 'penjumlahan berulang', 'kelompok sama', 'komutatif', 'tabel perkalian'],
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Perkalian dari Kelompok Sama Banyak',
        isi: [
          'Perkalian adalah cara singkat menuliskan penjumlahan berulang dari bilangan yang sama besar.',
          'Bentuk a × b berarti ada a kelompok yang masing-masing berisi b benda (b + b + ... sebanyak a kali).'
        ],
        poin: [
          'Sifat pertukaran (komutatif): hasil a × b sama dengan b × a (misalnya 4 × 6 = 6 × 4 = 24).',
          'Setiap bilangan dikali 1 hasilnya tetap bilangan itu sendiri (a × 1 = a).',
          'Setiap bilangan dikali 0 hasilnya selalu 0 (a × 0 = 0).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Mengubah Penjumlahan Berulang ke Perkalian',
        isi: ['Hitung dulu ADA BERAPA kelompok, lalu kalikan dengan ISI tiap kelompok.'],
        poin: [
          '7 + 7 + 7 + 7 = 4 × 7 = 28 (ada 4 kali bilangan 7).',
          'Pecah perkalian besar menjadi bagian mudah: 6 × 7 = (5 × 7) + (1 × 7) = 35 + 7 = 42.'
        ],
        rumus: [
          { label: 'Arti a × b', teks: 'a × b = b + b + ... + b  (sebanyak a suku)' },
          { label: 'Sifat khusus', teks: 'a × 1 = a   ·   a × 0 = 0   ·   a × b = b × a' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Soal Cerita Perkalian',
        isi: ['Tentukan banyak kelompok dan isi setiap kelompok dari cerita berikut.'],
        poin: ['Tulis kalimat perkalian lalu hitung dengan penjumlahan berulang atau tabel.'],
        contohAnalog: {
          tanya: 'Di rak perpustakaan ada 5 keranjang buku. Setiap keranjang berisi 6 buku dongeng. Berapa jumlah seluruh buku dongeng?',
          langkah: [
            'Kenali banyak kelompok: 5 keranjang.',
            'Kenali isi tiap kelompok: 6 buku.',
            'Tulis perkaliannya: 5 × 6 = 6 + 6 + 6 + 6 + 6 = 30.'
          ],
          hasil: 'Jumlah seluruh buku dongeng adalah 30 buku.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Perkalian dengan Penjumlahan Biasa',
        isi: ['Banyak siswa terburu-buru menjumlahkan 5 + 6 = 11 saat soal meminta 5 kelompok berisi 6.'],
        poin: [
          'Kata "masing-masing", "setiap kotak berisi", atau "tiap baris ada" adalah petunjuk kuat operasi perkalian.',
          'Hasil 8 × 0 adalah 0 (bukan 8!).'
        ]
      }
    ],
    ringkasCepat: [
      'Perkalian a × b berarti menjumlahkan bilangan b sebanyak a kali.',
      'Hasil perkalian bersifat komutatif (a × b = b × a), dikali 1 tetap, dikali 0 menjadi 0.',
      'Kata "masing-masing" atau "setiap wadah berisi" biasanya mengarah ke perkalian.'
    ]
  },
  {
    id: 'mat-15-keliling-luas',
    mapel: 'matematika',
    kelas: [4],
    judul: 'Keliling dan Luas Bangun Persegi & Persegi Panjang',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 15 },
    labRef: 'sd-datar',
    keywords: ['keliling persegi', 'luas persegi', 'keliling persegi panjang', 'luas persegi panjang', 'sisi', 'petak satuan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Pagar di Tepi (Keliling) vs Ubin di Dalam (Luas)',
        isi: [
          'Bayangkan sebuah kebun: panjang pagar yang mengelilingi tepinya adalah KELILING, sedangkan banyaknya ubin persegi yang menutupi seluruh tanah di dalamnya adalah LUAS.',
          'Memahami analogi pagar dan ubin membuatmu tidak pernah tertukar antara rumus keliling dan luas.'
        ],
        poin: [
          'Persegi punya 4 sisi sama panjang (s).',
          'Persegi panjang punya 2 sisi panjang (p) dan 2 sisi lebar (l).',
          'Satuan keliling: cm atau m; satuan luas memakai pangkat dua: cm² atau m².'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Maju dan Rumus Balik Mencari Sisi',
        isi: ['Gunakan rumus balik saat keliling atau luas sudah diketahui dan kita mencari panjang sisi.'],
        poin: [
          'Persegi: K = 4 × s → s = K ÷ 4; L = s × s → s = √L.',
          'Persegi panjang: K = 2 × (p + l) → p + l = K ÷ 2; L = p × l → l = L ÷ p.'
        ],
        rumus: [
          { label: 'Persegi', teks: 'K = 4 × s   ·   L = s × s' },
          { label: 'Persegi panjang', teks: 'K = 2 × (p + l)   ·   L = p × l' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mencari Lebar dari Keliling Persegi Panjang',
        isi: ['Hitung lebar lapangan mini jika keliling dan panjangnya sudah diketahui.'],
        poin: ['Bagi dua keliling terlebih dahulu untuk mendapatkan jumlah (p + l).'],
        contohAnalog: {
          tanya: 'Keliling sebuah papan tulis persegi panjang adalah 46 dm. Jika panjangnya 15 dm, berapakah lebarnya?',
          langkah: [
            'Gunakan hubungan setengah keliling: p + l = K ÷ 2 = 46 ÷ 2 = 23 dm.',
            'Kurangkan dengan panjang: l = 23 − 15 = 8 dm.',
            'Cek ulang: 2 × (15 + 8) = 2 × 23 = 46 dm (cocok).'
          ],
          hasil: 'Lebar papan tulis tersebut adalah 8 dm.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan yang Sering Terjadi',
        isi: ['Jangan lupa angka 2 pada keliling persegi panjang!'],
        poin: [
          'K = p + l hanyalah SETENGAH keliling; keliling penuh harus dikalikan 2.',
          'Pastikan panjang dan lebar memakai satuan sama (jika satu dalam m dan satu dalam cm, samakan dulu).'
        ]
      }
    ],
    ringkasCepat: [
      'Keliling = panjang tepi luar (cm/m); Luas = isi bidang dalam (cm²/m²).',
      'Persegi: K = 4 × s, L = s × s; Persegi panjang: K = 2 × (p + l), L = p × l.',
      'Untuk mencari lebar dari keliling persegi panjang, bagi keliling dengan 2 lalu kurangi panjang.'
    ]
  },
  {
    id: 'mat-16-pecahan-senilai',
    mapel: 'matematika',
    kelas: [5],
    judul: 'Pecahan Senilai dan Penyederhanaan',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 16 },
    labRef: 'sd-pecahan',
    keywords: ['pecahan senilai', 'menyederhanakan', 'pembilang', 'penyebut', 'fpb pecahan', 'kali silang'],
    sections: [
      {
        id: 'konsep',
        judul: 'Bagian Sama Besar dengan Nama Pecahan Berbeda',
        isi: [
          'Dua pecahan disebut senilai apabila menunjukkan bagian yang sama besar dari satu benda utuh, misalnya 2/3 sama besar dengan 4/6 dan 6/9.',
          'Menyederhanakan pecahan berarti mencari pecahan senilai dengan angka pembilang dan penyebut sekecil mungkin.'
        ],
        poin: [
          'Kalikan pembilang dan penyebut dengan bilangan sama (> 1) untuk memperluas pecahan senilai.',
          'Bagi pembilang dan penyebut dengan FPB keduanya untuk mendapatkan bentuk paling sederhana.',
          'Uji cepat senilai: a/b = c/d jika dan hanya jika a × d = b × c (perkalian silang sama).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Aturan Pecahan Senilai & Uji Silang',
        isi: ['Pengali atau pembagi pada pembilang dan penyebut WAJIB bilangan yang sama dan tidak nol.'],
        poin: [
          'a/b = (a × k) / (b × k) untuk k ≠ 0.',
          'a/b = (a ÷ k) / (b ÷ k) untuk k faktor persekutuan a dan b.'
        ],
        rumus: [
          { label: 'Senilai', teks: 'a/b = (a × k)/(b × k)   ·   Uji: a × d = b × c' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyederhanakan Pecahan ke Bentuk Paling Sederhana',
        isi: ['Sederhanakan pecahan 18/24 hingga pembilang dan penyebut tidak punya faktor sama lagi selain 1.'],
        poin: ['Cari FPB dari pembilang dan penyebutnya.'],
        contohAnalog: {
          tanya: 'Tentukan bentuk paling sederhana dari pecahan 18/24.',
          langkah: [
            'Cari FPB dari 18 dan 24: faktor persekutuan terbesarnya adalah 6.',
            'Bagi pembilang dan penyebut dengan 6: (18 ÷ 6) / (24 ÷ 6) = 3/4.',
            'Cek: FPB dari 3 dan 4 adalah 1, berarti sudah paling sederhana.'
          ],
          hasil: 'Bentuk paling sederhana dari 18/24 adalah 3/4.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Tidak Boleh Menambah/Mengurang Pembilang dan Penyebut!',
        isi: ['Pecahan senilai HANYA berlaku untuk perkalian dan pembagian, BUKAN penjumlahan.'],
        poin: [
          '2/3 ≠ (2+2)/(3+2) = 4/5! Penambahan angka yang sama mengubah nilai pecahan.',
          'Pastikan hasil penyederhanaan sudah benar-benar tidak bisa dibagi lagi (misalnya 6/8 masih bisa dibagi 2 menjadi 3/4).'
        ]
      }
    ],
    ringkasCepat: [
      'Pecahan senilai dibuat dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan sama (≠ 0).',
      'Bentuk paling sederhana diperoleh dengan membagi pembilang dan penyebut oleh FPB-nya.',
      'Gunakan perkalian silang (a × d = b × c) untuk mengecek apakah dua pecahan senilai.'
    ]
  },
  {
    id: 'mat-17-ratarata-median',
    mapel: 'matematika',
    kelas: [6],
    judul: 'Rata-Rata (Mean) dan Median Data',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 17 },
    labRef: 'smp-statistik',
    keywords: ['rata-rata', 'mean', 'median', 'nilai tengah', 'urutkan data', 'data genap', 'data ganjil'],
    sections: [
      {
        id: 'konsep',
        judul: 'Ukuran Pemusatan Data untuk Memahami Sekumpulan Nilai',
        isi: [
          'Rata-rata (mean) meratakan seluruh nilai data sehingga tiap data seolah-olah bernilai sama besar.',
          'Median adalah nilai yang berada tepat di tengah setelah seluruh data diurutkan dari terkecil hingga terbesar.'
        ],
        poin: [
          'Mean sangat dipengaruhi oleh satu nilai yang terlalu besar atau terlalu kecil (pencilan).',
          'Median lebih stabil karena hanya melihat posisi tengah setelah data diurutkan.',
          'Untuk jumlah data ganjil (n), median adalah data ke-(n + 1) ÷ 2; untuk n genap, median = rata-rata data ke-(n/2) dan ke-(n/2 + 1).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Mean, Jumlah Data, dan Median',
        isi: ['Ingat juga rumus balik mencari jumlah nilai ketika mean sudah diketahui.'],
        poin: [
          'Mean = Jumlah seluruh nilai ÷ Banyak data.',
          'Jumlah seluruh nilai = Mean × Banyak data.'
        ],
        rumus: [
          { label: 'Mean', teks: 'x̄ = (x₁ + x₂ + ... + xₙ) ÷ n' },
          { label: 'Median genap', teks: 'Me = (data tengah ke-1 + data tengah ke-2) ÷ 2' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mencari Median pada Data Genap Acak',
        isi: ['Urutkan dahulu data hasil lemparan sebelum mengambil dua nilai tengahnya.'],
        poin: ['Tulis ulang semua angka termasuk yang muncul berulang.'],
        contohAnalog: {
          tanya: 'Tentukan median dari data nilai ulangan berikut: 7, 9, 6, 8, 9, 7.',
          langkah: [
            'Urutkan data dari terkecil ke terbesar: 6, 7, 7, 8, 9, 9.',
            'Hitung banyaknya data: n = 6 (genap), jadi ambil data ke-3 dan ke-4, yaitu 7 dan 8.',
            'Hitung rata-rata keduanya: (7 + 8) ÷ 2 = 15 ÷ 2 = 7,5.'
          ],
          hasil: 'Median data tersebut adalah 7,5.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Langsung Ambil Angka Tengah Sebelum Diurutkan',
        isi: ['Mengambil angka tengah dari data yang masih acak adalah kesalahan paling umum pada soal median.'],
        poin: [
          'Selalu hitung ulang jumlah angka sebelum dan sesudah mengurutkan agar tidak ada data yang tertinggal.',
          'Jika data disajikan dalam tabel frekuensi, kalikan setiap nilai dengan frekuensinya saat menghitung jumlah nilai.'
        ]
      }
    ],
    ringkasCepat: [
      'Mean = jumlah semua nilai ÷ banyaknya data.',
      'Median selalu dicari SETELAH data diurutkan dari terkecil ke terbesar.',
      'Jika banyak data genap, median adalah rata-rata dari dua nilai tengah.'
    ]
  },
  {
    id: 'mat-18-plsv',
    mapel: 'matematika',
    kelas: [7],
    judul: 'Persamaan Linear Satu Variabel (PLSV)',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 18 },
    labRef: 'smp-aljabar',
    keywords: ['plsv', 'persamaan linear', 'satu variabel', 'kedua ruas', 'ekuivalen', 'penyelesaian x', 'timbangan persamaan'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menjaga Keseimbangan Kedua Ruas Persamaan',
        isi: [
          'Persamaan Linear Satu Variabel (PLSV) memiliki satu variabel berpangkat 1 dan tanda sama dengan (=), misalnya ax + b = c.',
          'Bayangkan PLSV seperti timbangan setimbang: operasi apa pun yang dilakukan pada ruas kiri WAJIB dilakukan sama persis pada ruas kanan agar keseimbangan tetap terjaga.'
        ],
        poin: [
          'Tujuan utama adalah menyisakan variabel x seorang diri di satu ruas (x = ...).',
          'Tambah/kurang kedua ruas dengan konstanta lawan untuk mengelompokkan angka di satu sisi.',
          'Bagi kedua ruas dengan koefisien variabel (≠ 0) pada langkah terakhir.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Langkah Sistematis Menyelesaikan ax + b = c',
        isi: ['Kerjakan pemisahan konstanta lebih dahulu sebelum membagi koefisien x.'],
        poin: [
          'Langkah 1: Kurangi b di kedua ruas → ax = c − b.',
          'Langkah 2: Bagi kedua ruas dengan a → x = (c − b) ÷ a.',
          'Langkah 3: Substitusi balik nilai x ke persamaan awal untuk memastikan ruas kiri = ruas kanan.'
        ],
        rumus: [
          { label: 'Bentuk baku', teks: 'ax + b = c  →  ax = c − b  →  x = (c − b) ÷ a  (a ≠ 0)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyelesaikan PLSV dengan Variabel di Kedua Ruas',
        isi: ['Kumpulkan suku bervariabel di ruas kiri dan konstanta di ruas kanan.'],
        poin: ['Selalu uji jawaban akhir ke persamaan semula.'],
        contohAnalog: {
          tanya: 'Tentukan nilai m yang memenuhi persamaan 5m − 7 = 2m + 14.',
          langkah: [
            'Kurangi 2m pada kedua ruas: (5m − 2m) − 7 = 14 → 3m − 7 = 14.',
            'Tambahkan 7 pada kedua ruas: 3m = 14 + 7 → 3m = 21.',
            'Bagi kedua ruas dengan 3: m = 21 ÷ 3 = 7.',
            'Uji balik: kiri = 5(7) − 7 = 28; kanan = 2(7) + 14 = 28 (cocok).'
          ],
          hasil: 'Penyelesaian persamaan adalah m = 7.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perubahan Tanda Saat Memindahkan Suku',
        isi: ['Saat konstanta atau suku berpindah ruas, operasinya berubah menjadi lawannya (+ ↔ −, × ↔ ÷).'],
        poin: [
          'Pada −4x = 20, bagi kedua ruas dengan −4 sehingga x = −5 (jangan hilangkan tanda negatifnya!).',
          'Pada pertidaksamaan linear (PtLSV), membagi atau mengalikan dengan bilangan NEGATIF akan MEMBALIK tanda ketidaksamaan (≥ menjadi ≤).'
        ]
      }
    ],
    ringkasCepat: [
      'PLSV tetap setara selama kedua ruas dikenai operasi hitung yang sama.',
      'Kelompokkan suku bervariabel di satu ruas dan konstanta di ruas lain, lalu bagi dengan koefisiennya.',
      'Selalu substitusi balik jawaban akhir ke persamaan awal untuk memastikan kebenarannya.'
    ]
  },
  {
    id: 'mat-19-pythagoras',
    mapel: 'matematika',
    kelas: [8],
    judul: 'Teorema Pythagoras',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 19 },
    labRef: 'smp-koordinat',
    keywords: ['teorema pythagoras', 'hipotenusa', 'sisi miring', 'segitiga siku-siku', 'tripel pythagoras', 'jarak dua titik'],
    sections: [
      {
        id: 'konsep',
        judul: 'Hubungan Kuadrat Tiga Sisi Segitiga Siku-Siku',
        isi: [
          'Pada setiap segitiga siku-siku, luas persegi pada sisi miring (hipotenusa) sama dengan jumlah luas persegi pada kedua sisi penyikunya.',
          'Teorema Pythagoras juga digunakan untuk mengecek jenis segitiga (lancip, siku-siku, tumpul) serta menghitung jarak antara dua titik pada bidang Kartesius.'
        ],
        poin: [
          'Sisi miring c selalu terletak tepat di hadapan sudut 90° dan merupakan sisi terpanjang.',
          'Jika c² = a² + b² → segitiga siku-siku; c² < a² + b² → lancip; c² > a² + b² → tumpul.',
          'Segitiga siku-siku istimewa: sudut 45°–45°–90° bersisi 1 : 1 : √2; sudut 30°–60°–90° bersisi 1 : √3 : 2.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Bentuk Rumus Pythagoras & Jarak Titik',
        isi: ['Pilih bentuk tambah untuk mencari sisi miring, dan bentuk kurang untuk mencari sisi penyiku.'],
        poin: [
          'Mencari sisi miring: c = √(a² + b²).',
          'Mencari sisi penyiku: a = √(c² − b²) atau b = √(c² − a²).',
          'Jarak titik (x₁, y₁) ke (x₂, y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²).'
        ],
        rumus: [
          { label: 'Pythagoras', teks: 'c = √(a² + b²)   ·   a = √(c² − b²)' },
          { label: 'Tripel inti', teks: '(3,4,5) · (5,12,13) · (7,24,25) · (8,15,17)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mencari Tinggi Tangga pada Dinding',
        isi: ['Hitung tinggi ujung tangga yang bersandar miring pada dinding tegak lurus lantai.'],
        poin: ['Panjang tangga adalah sisi miring (c), bukan sisi tegak!'],
        contohAnalog: {
          tanya: 'Sebuah tangga sepanjang 13 m disandarkan pada tembok tegak. Jarak kaki tangga ke pangkal tembok adalah 5 m. Berapa tinggi ujung tangga dari lantai?',
          langkah: [
            'Identifikasi sisi segitiga siku-siku: sisi miring c = 13 m, alas a = 5 m, tinggi b = ?.',
            'Gunakan bentuk pengurangan: b = √(c² − a²) = √(13² − 5²).',
            'Hitung: b = √(169 − 25) = √144 = 12 m.'
          ],
          hasil: 'Tinggi ujung tangga dari lantai adalah 12 m.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Menarik Akar di Langkah Akhir',
        isi: ['Banyak siswa berhenti di c² = 144 tanpa menarik akarnya menjadi 12.'],
        poin: [
          'Periksa kembali apakah jawaban akhir sudah diakarkan dan masuk akal (sisi tegak harus < sisi miring).',
          '√(a² + b²) ≠ a + b! Hitung kuadrat masing-masing dulu baru dijumlahkan dan diakarkan.'
        ]
      }
    ],
    ringkasCepat: [
      'Pythagoras hanya berlaku pada segitiga siku-siku dengan c sebagai sisi miring terpanjang.',
      'Cari sisi miring pakai penjumlahan kuadrat; cari sisi penyiku pakai pengurangan kuadrat.',
      'Hafalkan tripel (3,4,5), (5,12,13), (8,15,17), (7,24,25) untuk berhitung cepat.'
    ]
  },
  {
    id: 'mat-20-persamaan-kuadrat',
    mapel: 'matematika',
    kelas: [9],
    judul: 'Persamaan Kuadrat',
    durasiMenit: 7,
    babRef: { mapel: 'matematika', index: 20 },
    labRef: 'smp-aljabar',
    keywords: ['persamaan kuadrat', 'akar-akar', 'pemfaktoran', 'selisih kuadrat', 'rumus kuadrat', 'diskriminan', 'parabola'],
    sections: [
      {
        id: 'konsep',
        judul: 'Bentuk Umum dan Cara Mencari Akar Persamaan Kuadrat',
        isi: [
          'Persamaan kuadrat berbentuk ax² + bx + c = 0 dengan a ≠ 0. Nilai x yang membuat ruas kiri sama dengan 0 disebut akar-akar persamaan kuadrat.',
          'Jika bentuknya sederhana seperti x² + bx + c = 0, cari dua bilangan p dan q sedemikian hingga p + q = b dan p × q = c.'
        ],
        poin: [
          'Bentuk selisih kuadrat: x² − k² = (x − k)(x + k) = 0 → x = k atau x = −k.',
          'Bentuk tanpa konstanta (c = 0): ax² + bx = x(ax + b) = 0 → x = 0 atau x = −b/a.',
          'Jika sulit difaktorkan langsung, rumus kuadrat x = (−b ± √(b² − 4ac)) ÷ (2a) selalu bekerja.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Pola Pemfaktoran Cepat',
        isi: ['Kenali polanya agar tidak membuang waktu menghitung rumus panjang.'],
        poin: [
          'x² + (p + q)x + (p × q) = (x + p)(x + q).',
          'x² − k² = (x − k)(x + k).',
          'Menyusun persamaan kuadrat baru dari akar x₁ dan x₂: x² − (x₁ + x₂)x + (x₁ × x₂) = 0.'
        ],
        rumus: [
          { label: 'Pemfaktoran a=1', teks: 'x² + bx + c = (x + p)(x + q), dengan p + q = b dan p × q = c' },
          { label: 'Susun PK baru', teks: 'x² − (x₁ + x₂)x + (x₁ × x₂) = 0' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Pemfaktoran Persamaan Kuadrat',
        isi: ['Cari akar-akar x² − 5x + 6 = 0 dengan menentukan dua bilangan p dan q.'],
        poin: ['Karena c positif (+6) dan b negatif (−5), kedua bilangan p dan q sama-sama negatif.'],
        contohAnalog: {
          tanya: 'Tentukan akar-akar persamaan kuadrat x² − 7x + 12 = 0.',
          langkah: [
            'Cari dua bilangan yang hasil kalinya +12 dan jumlahnya −7: yaitu −3 dan −4.',
            'Tulis bentuk faktornya: (x − 3)(x − 4) = 0.',
            'Samakan tiap faktor dengan nol: x − 3 = 0 → x = 3, atau x − 4 = 0 → x = 4.'
          ],
          hasil: 'Akar-akar persamaan kuadratnya adalah x₁ = 3 dan x₂ = 4.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Hilangkan Akar x = 0!',
        isi: ['Pada persamaan seperti x² − 6x = 0, jangan membagi kedua ruas dengan x!'],
        poin: [
          'Membagi kedua ruas dengan x akan menghilangkan solusi x = 0; faktorkan menjadi x(x − 6) = 0 sehingga didapat x = 0 atau x = 6.',
          'Pastikan ruas kanan sudah menjadi 0 sebelum menentukan nilai a, b, dan c.'
        ]
      }
    ],
    ringkasCepat: [
      'Nolkan ruas kanan terlebih dahulu menjadi ax² + bx + c = 0 sebelum memfaktorkan.',
      'Untuk a = 1, cari p dan q dengan p + q = b dan p × q = c.',
      'Jangan membagi persamaan dengan variabel x agar akar x = 0 tidak hilang.'
    ]
  },
  {
    id: 'mat-21-konkret-1-20',
    mapel: 'matematika',
    kelas: [1, 2],
    judul: 'Penjumlahan & Pengurangan Konkret 1–20',
    durasiMenit: 6,
    babRef: { mapel: 'matematika', index: 21 },
    labRef: 'paud-hitung',
    keywords: ['penjumlahan 1 sampai 20', 'pengurangan 1 sampai 20', 'melengkapi sepuluh', 'hitung maju', 'hitung mundur', 'sisa benda'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menambah dan Mengurangi Benda Sampai 20',
        isi: [
          'Penjumlahan menggabungkan dua kelompok benda menjadi jumlah yang lebih banyak, sedangkan pengurangan mengambil sebagian benda dari kelompok awal untuk mengetahui sisanya.',
          'Untuk penjumlahan melewati angka 10 (seperti 8 + 5), strategi "lengkapi menjadi 10" membuat hitungan jauh lebih mudah di kepala.'
        ],
        poin: [
          'Hitung maju untuk penjumlahan; hitung mundur untuk pengurangan.',
          'Lengkapi 10: 8 + 5 = (8 + 2) + 3 = 10 + 3 = 13.',
          'Hubungan kebalikan: jika 9 + 6 = 15, maka 15 − 6 = 9 dan 15 − 9 = 6.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Strategi Lengkapi 10 dan Kurangi ke 10',
        isi: ['Pecah angka kedua agar menyentuh angka 10 lebih dahulu.'],
        poin: [
          'Tambah lewat 10: a + b → ambil bagian b agar a jadi 10, lalu tambah sisanya.',
          'Kurang lewat 10: 14 − 6 → kurangi 4 dulu jadi 10, lalu kurangi 2 sisanya → 8.'
        ],
        rumus: [
          { label: 'Lengkapi 10', teks: '8 + 5 = (8 + 2) + 3 = 10 + 3 = 13' },
          { label: 'Turun ke 10', teks: '14 − 6 = (14 − 4) − 2 = 10 − 2 = 8' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Pengurangan Lewat 10',
        isi: ['Gunakan strategi turun ke 10 untuk menghitung sisa kue di piring.'],
        poin: ['Pecah angka pengurang agar langkah pertama menghasilkan tepat 10.'],
        contohAnalog: {
          tanya: 'Ibu menata 15 potong kue bolu, lalu 7 potong dimakan bersama keluarga. Berapa potong kue yang tersisa?',
          langkah: [
            'Tuliskan operasi pengurangannya: 15 − 7.',
            'Pecah 7 menjadi 5 dan 2 agar 15 turun ke 10 lebih dahulu: 15 − 5 = 10.',
            'Kurangkan sisanya: 10 − 2 = 8.'
          ],
          hasil: 'Sisa kue bolu adalah 8 potong.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Cek Kata Kunci Tambah vs Kurang',
        isi: ['Baca soal cerita sampai tuntas agar tidak salah memilih tanda + atau −.'],
        poin: [
          'Kata "diberi lagi", "datang lagi", atau "seluruhnya" → penjumlahan (+).',
          'Kata "diberikan", "dimakan", "pecah", atau "sisa" → pengurangan (−).'
        ]
      }
    ],
    ringkasCepat: [
      'Gunakan strategi "lengkapi 10" untuk penjumlahan dan "turun ke 10" untuk pengurangan sampai 20.',
      'Penjumlahan dan pengurangan saling berkebalikan sehingga bisa dipakai mengecek jawaban.',
      'Perhatikan kata kunci "seluruhnya" (+) dan "sisa" (−) pada soal cerita.'
    ]
  },
  // =========================================================================
  // GELOMBANG 2 — PENDALAMAN MAPEL_MODUL: IPAS (0–10) & BAHASA INDONESIA (0–5)
  // =========================================================================
  {
    id: 'ipas-0-tata-surya-gerhana',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Bumi, Bulan, Tata Surya & Gerhana',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 0 },
    labRef: 'sd-gerhana',
    keywords: ['rotasi bumi', 'revolusi bumi', 'tata surya', 'planet', 'gerhana matahari', 'gerhana bulan', 'umbra', 'penumbra'],
    sections: [
      {
        id: 'konsep',
        judul: 'Gerak Bumi, Susunan Planet, dan Terjadinya Gerhana',
        isi: [
          'Bumi berputar pada porosnya (rotasi, ≈ 24 jam) sehingga terjadi siang dan malam, perbedaan zona waktu, serta gerak semu harian Matahari. Bumi juga mengelilingi Matahari (revolusi, ≈ 365¼ hari) yang memicu pergantian musim.',
          'Tata surya terdiri atas Matahari dan 8 planet berurutan dari terdekat: Merkurius, Venus, Bumi, Mars (planet dalam berbatu), lalu Jupiter, Saturnus, Uranus, Neptunus (planet luar raksasa gas/es).'
        ],
        poin: [
          'Gerhana Matahari: posisi Matahari → Bulan → Bumi segaris (bayangan Bulan jatuh ke Bumi pada siang hari).',
          'Gerhana Bulan: posisi Matahari → Bumi → Bulan segaris (Bulan masuk bayangan Bumi pada malam bulan purnama).',
          'Umbra adalah bayangan inti gelap (gerhana total); penumbra adalah bayangan kabur (gerhana sebagian).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Posisi Gerhana dan Pengelompokan Planet',
        isi: ['Ingat benda yang berada di TENGAH untuk membedakan kedua jenis gerhana.'],
        poin: [
          'Bulan di tengah → Gerhana Matahari (M–B–Bu).',
          'Bumi di tengah → Gerhana Bulan (M–Bu–B).',
          'Sabuk asteroid memisahkan planet dalam (Merkurius–Mars) dan planet luar (Jupiter–Neptunus).'
        ],
        rumus: [
          { label: 'Gerhana Matahari', teks: 'Matahari — Bulan — Bumi  (fase Bulan Baru)' },
          { label: 'Gerhana Bulan', teks: 'Matahari — Bumi — Bulan  (fase Bulan Purnama)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Akibat Rotasi dan Revolusi Bumi',
        isi: ['Kelompokkan gejala alam berikut berdasarkan jenis gerak Bumi penyebabnya.'],
        poin: ['Peristiwa harian (siang/malam, WIB–WITA–WIT) = rotasi; peristiwa tahunan (musim, rasi bintang berbeda) = revolusi.'],
        contohAnalog: {
          tanya: 'Ketika di Surabaya (WIB) menunjukkan pukul 07.00, di Jayapura (WIT) sudah pukul 09.00. Peristiwa ini merupakan akibat dari gerakan apa?',
          langkah: [
            'Amati jenis gejalanya: perbedaan waktu antardaerah di permukaan Bumi dalam siklus 24 jam.',
            'Ingat Bumi berotasi 360° dalam 24 jam (= 15° bujur setiap 1 jam) dari barat ke timur.',
            'Karena wilayah timur lebih dulu menghadap Matahari, perbedaan waktu WIB–WITA–WIT disebabkan oleh rotasi Bumi.'
          ],
          hasil: 'Perbedaan waktu antardaerah disebabkan oleh rotasi Bumi pada porosnya.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Keselamatan Mengamati Gerhana & Fakta Planet',
        isi: ['Jangan pernah menatap Gerhana Matahari secara langsung tanpa kacamata gerhana bersertifikat!'],
        poin: [
          'Planet terpanas di tata surya adalah Venus (karena efek rumah kaca atmosfer CO₂ tebal), bukan Merkurius.',
          'Bulan tidak memancarkan cahaya sendiri, melainkan memantulkan cahaya Matahari.'
        ]
      }
    ],
    ringkasCepat: [
      'Rotasi Bumi menyebabkan siang–malam dan zona waktu; revolusi Bumi menyebabkan pergantian musim.',
      'Gerhana Matahari: Bulan di tengah; Gerhana Bulan: Bumi di tengah.',
      'Urutan 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.'
    ]
  },
  {
    id: 'ipas-1-gizi-cerna-napas',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Makanan Bergizi, Pencernaan & Pernapasan',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 1 },
    labRef: 'sd-cerna',
    keywords: ['pencernaan', 'mulut', 'lambung', 'usus halus', 'usus besar', 'pernapasan', 'alveolus', 'diafragma', 'gizi seimbang'],
    sections: [
      {
        id: 'konsep',
        judul: 'Saluran Pencernaan, Pernapasan, dan Zat Gizi Dasar',
        isi: [
          'Makanan diolah secara mekanis (dikunyah/diremas) dan kimiawi (dibantu enzim) agar sari makanan dapat diserap tubuh. Sementara itu, sistem pernapasan mengambil oksigen (O₂) dan mengeluarkan karbon dioksida (CO₂).',
          'Catatan edukatif umum: penjelasan gizi dan organ tubuh pada modul ini adalah pengetahuan dasar IPA untuk pelajar, bukan saran medis atau aturan diet pribadi.'
        ],
        poin: [
          'Urutan pencernaan: mulut → kerongkongan (gerak peristaltik) → lambung (asam lambung & enzim) → usus halus (penyerapan sari makanan) → usus besar (penyerapan air) → anus.',
          'Urutan pernapasan: hidung → faring → laring → trakea → bronkus → bronkiolus → alveolus (pertukaran O₂ dan CO₂).',
          'Zat gizi pokok: karbohidrat (sumber energi), protein (pembangun jaringan), lemak (cadangan energi), vitamin & mineral (pengatur), serta air.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Alur Pencernaan dan Pernapasan',
        isi: ['Hafalkan urutan organ serta peran utama tiap titik kuncinya.'],
        poin: [
          'Usus halus = penyerapan sari makanan; usus besar = penyerapan air & pembusukan sisa oleh bakteri baik.',
          'Pernapasan dada digerakkan otot antartulang rusuk; pernapasan perut digerakkan otot diafragma.'
        ],
        rumus: [
          { label: 'Pencernaan', teks: 'Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Anus' },
          { label: 'Pernapasan', teks: 'Hidung → Trakea → Bronkus → Bronkiolus → Alveolus (O₂ ↔ CO₂)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Fungsi Organ Pencernaan',
        isi: ['Identifikasi organ yang berperan besar dalam penyerapan air dari sisa makanan.'],
        poin: ['Bedakan tugas usus halus (sari makanan) dan usus besar (air).'],
        contohAnalog: {
          tanya: 'Setelah sari-sari makanan diserap, sisa makanan masuk ke organ yang menyerap kembali air sebelum dibuang. Organ apakah itu?',
          langkah: [
            'Ingat alur pencernaan setelah usus halus: sisa makanan menuju usus besar.',
            'Di usus besar, air diserap kembali dan sisa makanan dipadatkan menjadi feses.',
            'Pastikan bukan lambung (mencerna dengan asam/enzim) dan bukan usus halus (menyerap sari makanan).'
          ],
          hasil: 'Usus besar.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Catatan Penting Organ & Kesehatan Umum',
        isi: ['Jangan tertukar antara kerongkongan dan tenggorokan!'],
        poin: [
          'Kerongkongan (esofagus) = saluran MAKANAN menuju lambung; tenggorokan (trakea) = saluran UDARA menuju paru-paru.',
          'Untuk kebutuhan gizi khusus atau keluhan pencernaan/pernapasan, periksakan langsung ke tenaga kesehatan profesional.'
        ]
      }
    ],
    ringkasCepat: [
      'Pencernaan: mulut → kerongkongan → lambung → usus halus (serap sari) → usus besar (serap air) → anus.',
      'Pernapasan: hidung → trakea → bronkus → alveolus tempat pertukaran O₂ dan CO₂.',
      'Materi ini bersifat pengetahuan IPA umum dan bukan saran medis atau diet pribadi.'
    ]
  },
  {
    id: 'ipas-2-gaya-energi-magnet',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Gaya, Gerak, Energi & Magnet',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 2 },
    labRef: 'sd-magnet',
    keywords: ['gaya gesek', 'gaya gravitasi', 'gaya pegas', 'perubahan energi', 'magnet', 'kutub utara', 'kutub selatan', 'feromagnetik'],
    sections: [
      {
        id: 'konsep',
        judul: 'Pengaruh Gaya, Bentuk Energi, dan Sifat Magnet',
        isi: [
          'Gaya berupa tarikan atau dorongan dapat mengubah kecepatan benda (diam jadi bergerak atau melambat), mengubah arah gerak, dan mengubah bentuk benda.',
          'Energi tidak dapat diciptakan atau dimusnahkan, melainkan berubah bentuk (misalnya listrik → panas pada setrika, atau listrik → gerak pada kipas angin). Magnet memiliki dua kutub (Utara dan Selatan) yang menarik benda feromagnetik seperti besi, baja, dan nikel.'
        ],
        poin: [
          'Gaya gesek selalu berlawanan dengan arah gerak benda: permukaan kasar memperbesar gesekan (sol sepatu agar tidak licin), permukaan halus memperkecil gesekan (pelumas rantai).',
          'Kutub magnet senama (U–U atau S–S) tolak-menolak; kutub tidak senama (U–S) tarik-menarik.',
          'Cara membuat magnet sederhana: digosok searah, induksi (didekatkan), dan elektromagnet (dialiri arus listrik searah).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Interaksi Kutub & Transformasi Energi',
        isi: ['Cek masukan energi dan hasil kerja utama alat untuk menentukan perubahan energinya.'],
        poin: [
          'U ↔ S = tarik-menarik; U ↔ U atau S ↔ S = tolak-menolak.',
          'Panel surya: cahaya → listrik; blender: listrik → gerak; lampu LED: listrik → cahaya.'
        ],
        rumus: [
          { label: 'Kutub magnet', teks: 'Senama (U–U / S–S) → Tolak   ·   Berlawanan (U–S) → Tarik' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Perubahan Energi Alat Rumah Tangga',
        isi: ['Amati sumber daya dan fungsi utama alat listrik sehari-hari.'],
        poin: ['Tentukan energi yang masuk dahulu, lalu energi utama yang dimanfaatkan.'],
        contohAnalog: {
          tanya: 'Perubahan bentuk energi apa yang terjadi ketika penanak nasi listrik (rice cooker) sedang dinyalakan untuk memasak?',
          langkah: [
            'Kenali energi masukan: alat dicolokkan ke stopkontak → energi listrik.',
            'Kenali energi luaran utama yang digunakan untuk memasak beras → energi panas (kalor).',
            'Tuliskan arah perubahannya: energi listrik → energi panas.'
          ],
          hasil: 'Energi listrik berubah menjadi energi panas (kalor).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bahan Magnetik vs Nonmagnetik',
        isi: ['Tidak semua logam dapat ditarik oleh magnet biasa!'],
        poin: [
          'Aluminium, tembaga, emas, dan perak adalah logam, tetapi TIDAK ditarik kuat oleh magnet (nonferomagnetik).',
          'Sifat kemagnetan dapat hilang bila magnet dipanaskan kuat, dipukul berulang kali, atau dialiri arus bolak-balik.'
        ]
      }
    ],
    ringkasCepat: [
      'Gaya mengubah gerak, arah, atau bentuk benda; gaya gesek selalu melawan arah gerak.',
      'Kutub magnet berbeda (U–S) tarik-menarik; kutub senama (U–U / S–S) tolak-menolak.',
      'Energi berubah bentuk dari satu jenis ke jenis lain tanpa hilang.'
    ]
  },
  {
    id: 'ipas-3-tumbuhan-fotosintesis',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Bagian Tumbuhan, Fotosintesis & Perkembangbiakan',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 3 },
    labRef: 'sd-foto',
    keywords: ['akar', 'batang', 'daun', 'fotosintesis', 'klorofil', 'penyerbukan', 'generatif', 'vegetatif', 'cangkok'],
    sections: [
      {
        id: 'konsep',
        judul: 'Organ Tumbuhan, Dapur Fotosintesis, dan Cara Berkembang Biak',
        isi: [
          'Tumbuhan memiliki organ khusus: akar menyerap air dan mineral serta menopang tubuh, batang menyalurkan zat (xilem untuk air, floem untuk hasil fotosintesis), dan daun mengolah makanan lewat fotosintesis berkat zat hijau daun (klorofil).',
          'Tumbuhan berkembang biak secara generatif (kawin, lewat penyerbukan serbuk sari ke kepala putik menghasilkan biji) dan vegetatif (tak kawin, alami seperti tunas/umbi/rizoma atau buatan seperti cangkok/setek).'
        ],
        poin: [
          'Bahan fotosintesis: air (H₂O) + karbon dioksida (CO₂) + cahaya matahari + klorofil.',
          'Hasil fotosintesis: glukosa (karbohidrat/makanan) + oksigen (O₂).',
          'Vegetatif alami: pisang (tunas), jahe (rizoma/akar tinggal), kentang (umbi batang), stroberi (geragih/stolon).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Persamaan Reaksi Fotosintesis',
        isi: ['Ingat sisi kiri panah adalah BAHAN masuk, sisi kanan panah adalah HASIL keluar.'],
        poin: [
          'CO₂ masuk lewat mulut daun (stomata); H₂O diserap akar.',
          'O₂ dilepaskan ke udara; glukosa diedarkan ke seluruh bagian tumbuhan atau disimpan sebagai cadangan makanan.'
        ],
        rumus: [
          { label: 'Fotosintesis', teks: 'Air (H₂O) + CO₂ —[Cahaya & Klorofil]→ Glukosa + Oksigen (O₂)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Cara Perkembangbiakan Vegetatif',
        isi: ['Tentukan cara berkembang biak tumbuhan bumbu dapur berdasarkan bagian yang ditanam.'],
        poin: ['Amati apakah menggunakan biji (generatif) atau bagian batang/akar/tunas (vegetatif).'],
        contohAnalog: {
          tanya: 'Kunir (kunyit) dan lengkuas berkembang biak menggunakan batang yang tumbuh mendatar di dalam tanah. Disebut apakah cara vegetatif alami tersebut?',
          langkah: [
            'Kenali ciri organ yang dimaksud: batang beruas-ruas yang tumbuh menjalar di bawah permukaan tanah.',
            'Cocokkan dengan jenis vegetatif alami: akar tinggal atau rizoma.',
            'Bandingkan dengan geragih/stolon (menjalar DI ATAS tanah seperti stroberi).'
          ],
          hasil: 'Akar tinggal (rizoma).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Xilem dan Floem serta Stomata',
        isi: ['Dua pembuluh angkut di batang memiliki arah aliran berlawanan.'],
        poin: [
          'Xilem mengangkut AIR dan mineral dari akar naik ke daun.',
          'Floem mengangkut HASIL FOTOSINTESIS dari daun ke seluruh bagian tumbuhan.',
          'Cangkok hanya berhasil pada tumbuhan dikotil yang memiliki kambium (mangga, jambu), tidak pada monokotil seperti kelapa atau jagung.'
        ]
      }
    ],
    ringkasCepat: [
      'Fotosintesis: H₂O + CO₂ + cahaya + klorofil → glukosa + O₂.',
      'Xilem menyalurkan air dari akar ke daun; floem menyalurkan hasil fotosintesis ke seluruh tubuh.',
      'Generatif lewat biji/penyerbukan; vegetatif lewat tunas, umbi, rizoma, stolon, cangkok, atau setek.'
    ]
  },
  {
    id: 'ipas-4-wujud-zat',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Wujud Zat & Perubahannya',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 4 },
    labRef: 'sd-wujud',
    keywords: ['padat', 'cair', 'gas', 'mencair', 'membeku', 'menguap', 'mengembun', 'menyublim', 'mengkristal'],
    sections: [
      {
        id: 'konsep',
        judul: 'Sifat Tiga Wujud Zat dan Enam Perubahan Wujud',
        isi: [
          'Zat padat memiliki bentuk dan volume tetap karena partikelnya tersusun rapat. Zat cair memiliki volume tetap tetapi bentuknya mengikuti wadah. Zat gas mengisi seluruh ruangan sehingga bentuk dan volumenya berubah.',
          'Perubahan wujud terjadi karena zat menerima panas (kalor) atau melepaskan panas ke lingkungan.'
        ],
        poin: [
          'Menerima kalor (dipanaskan): mencair (padat → cair), menguap (cair → gas), menyublim (padat → gas).',
          'Melepaskan kalor (didinginkan): membeku (cair → padat), mengembun (gas → cair), mengkristal/deposisi (gas → padat).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Segitiga Perubahan Wujud Zat',
        isi: ['Kelompokkan keenam proses menjadi dua kelompok: butuh panas vs lepas panas.'],
        poin: [
          'Butuh panas (+kalor): padat → cair (mencair), cair → gas (menguap), padat → gas (menyublim).',
          'Lepas panas (−kalor): cair → padat (membeku), gas → cair (mengembun), gas → padat (mengkristal).'
        ],
        rumus: [
          { label: 'Serap kalor', teks: 'Mencair (P→C) · Menguap (C→G) · Menyublim (P→G)' },
          { label: 'Lepas kalor', teks: 'Membeku (C→P) · Mengembun (G→C) · Mengkristal (G→P)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Perubahan Wujud dalam Keseharian',
        isi: ['Analisis tetesan air di bagian luar gelas berisi es sirup.'],
        poin: ['Tentukan wujud awal dan wujud akhir zat sebelum memilih nama perubahannya.'],
        contohAnalog: {
          tanya: 'Pada pagi hari yang dingin, daun-daun di kebun tertutup butiran air padahal semalam tidak hujan. Perubahan wujud apakah yang terjadi?',
          langkah: [
            'Tentukan zat awalnya: uap air (gas) yang melayang di udara malam.',
            'Karena suhu pagi dingin, uap air melepaskan panas dan berubah menjadi titik-titik air (cair).',
            'Perubahan gas → cair disebut mengembun (kondensasi).'
          ],
          hasil: 'Mengembun (uap air berwujud gas berubah menjadi cair karena melepas kalor).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Menyublim dan Mengkristal',
        isi: ['Keduanya sama-sama melompati wujud cair, tetapi arahnya berlawanan.'],
        poin: [
          'Kapur barus di lemari lama-lama mengecil dan berbau harum → padat menjadi gas (menyublim).',
          'Uap belerang atau uap air sangat dingin langsung menjadi bunga es/salju → gas menjadi padat (mengkristal/deposisi).'
        ]
      }
    ],
    ringkasCepat: [
      'Padat (bentuk & volume tetap), cair (volume tetap, bentuk ikut wadah), gas (bentuk & volume berubah).',
      'Menerima panas: mencair, menguap, menyublim.',
      'Melepaskan panas: membeku, mengembun, mengkristal.'
    ]
  },
  {
    id: 'ipas-5-ekosistem-rantai',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Ekosistem, Rantai Makanan & Pelestarian Alam',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 5 },
    labRef: 'sd-ekosistem',
    keywords: ['ekosistem', 'rantai makanan', 'produsen', 'konsumen', 'pengurai', 'simbiosis', 'mutualisme', 'parasitisme', 'komensalisme'],
    sections: [
      {
        id: 'konsep',
        judul: 'Aliran Energi di Ekosistem dan Hubungan Simbiosis',
        isi: [
          'Ekosistem adalah hubungan timbal balik antara komponen biotik (makhluk hidup) dan abiotik (cahaya, air, tanah, suhu). Rantai makanan menggambarkan urutan makan dan dimakan untuk menyalurkan energi.',
          'Simbiosis adalah hubungan erat antara dua spesies berbeda yang hidup berdampingan di suatu habitat.'
        ],
        poin: [
          'Produsen: tumbuhan hijau/alga yang membuat makanan sendiri lewat fotosintesis.',
          'Konsumen I (herbivora/omnivora) memakan produsen; Konsumen II & III memakan hewan lain; Pengurai (bakteri & jamur) menguraikan sisa makhluk hidup menjadi unsur hara.',
          'Simbiosis mutualisme (keduanya untung), komensalisme (satu untung, satu netral), parasitisme (satu untung, satu dirugikan).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Arah Panah Rantai Makanan',
        isi: ['Anak panah (→) berarti "dimakan oleh" sekaligus menunjukkan arah aliran energi.'],
        poin: [
          'Produsen → Konsumen I → Konsumen II → Konsumen III → Pengurai.',
          'Jika salah satu populasi menurun drastis, populasi mangsanya naik dan populasi pemangsanya ikut turun.'
        ],
        rumus: [
          { label: 'Aliran energi', teks: 'Matahari → Produsen → Konsumen I → Konsumen II → Pengurai' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memprediksi Dampak Perubahan Populasi',
        isi: ['Analisis keseimbangan rantai makanan di kebun jagung berikut.'],
        poin: ['Tentukan siapa pemangsa dan siapa mangsa dari hewan yang berkurang.'],
        contohAnalog: {
          tanya: 'Pada rantai makanan: Jagung → Belalang → Katak → Ular. Apa dampak jangka pendek jika populasi katak berkurang drastis?',
          langkah: [
            'Lihat posisi katak: katak memakan belalang dan dimakan ular.',
            'Jika katak berkurang drastis, pemangsa belalang berkurang sehingga populasi belalang MENINGKAT.',
            'Sebaliknya, sumber makanan ular berkurang sehingga populasi ular MENURUN.'
          ],
          hasil: 'Populasi belalang meningkat (tanaman jagung terancam) dan populasi ular menurun.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Komensalisme dan Parasitisme pada Tumbuhan Menempel',
        isi: ['Tidak semua tumbuhan yang menempel di pohon adalah parasit!'],
        poin: [
          'Anggrek dan paku tanduk rusa hanya menumpang tempat di batang pohon tanpa mengambil nutrisi inangnya → KOMENSALISME.',
          'Benalu dan tali putri menyerap air serta sari makanan dari pohon inangnya hingga merugikan → PARASITISME.'
        ]
      }
    ],
    ringkasCepat: [
      'Rantai makanan selalu diawali produsen (tumbuhan/alga) dan diakhiri pengurai (bakteri/jamur).',
      'Mutualisme (+/+), komensalisme (+/0), parasitisme (+/−).',
      'Menjaga keseimbangan populasi dan reboisasi mencegah kerusakan ekosistem.'
    ]
  },
  {
    id: 'ipas-6-cahaya-bunyi-listrik',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Cahaya, Bunyi & Listrik Sederhana',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 6 },
    labRef: 'sd-listrik',
    keywords: ['sifat cahaya', 'pembiasan', 'pemantulan', 'bunyi', 'gaung', 'gema', 'rangkaian seri', 'rangkaian paralel', 'konduktor', 'isolator'],
    sections: [
      {
        id: 'konsep',
        judul: 'Sifat Cahaya, Perambatan Bunyi, dan Rangkaian Listrik',
        isi: [
          'Cahaya merambat lurus, menembus benda bening, dapat dipantulkan, dibiaskan (dibelokkan saat berpindah medium seperti udara ke air), dan diuraikan menjadi warna pelangi. Bunyi berasal dari benda bergetar dan hanya merambat melalui medium (padat, cair, gas; tidak di ruang hampa).',
          'Arus listrik hanya mengalir pada rangkaian tertutup. Bahan yang mudah menghantarkan listrik disebut konduktor (tembaga, besi), sedangkan penghambat disebut isolator (plastik, karet, kayu kering).'
        ],
        poin: [
          'Rangkaian seri: disusun berurutan satu jalur; jika satu lampu putus, semua lampu padam.',
          'Rangkaian paralel: disusun bercabang; jika satu lampu putus, lampu di cabang lain tetap menyala (dipakai pada instalasi rumah).',
          'Gema: bunyi pantul terdengar lengkap setelah bunyi asli selesai (jarak jauh); gaung: sebagian menumpuk dengan bunyi asli (ruang sempit).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Perbandingan Cepat Seri vs Paralel',
        isi: ['Amati apakah arus listrik hanya punya satu jalan atau lebih dari satu cabang.'],
        poin: [
          'Seri: 1 jalur · hemat kabel · nyala lampu lebih redup bila beban ditambah · 1 putus → semua mati.',
          'Paralel: ≥ 2 cabang · nyala lampu sama terang · tiap cabang bisa dimatikan sendiri.'
        ],
        rumus: [
          { label: 'Medium bunyi', teks: 'Cepat rambat bunyi: Zat Padat > Zat Cair > Gas (Hampa = 0)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Rangkaian Lampu',
        isi: ['Tentukan jenis rangkaian yang dipakai untuk lampu ruang tamu dan kamar tidur di rumah.'],
        poin: ['Cek apakah mematikan satu lampu membuat lampu ruang lain ikut padam.'],
        contohAnalog: {
          tanya: 'Di sebuah ruang belajar terdapat lampu meja dan lampu langit-langit. Saat lampu meja dimatikan, lampu langit-langit tetap menyala terang. Rangkaian apakah yang digunakan?',
          langkah: [
            'Amati perilaku saat satu cabang diputus (dimatikan): lampu lain tetap menyala.',
            'Ingat: pada rangkaian seri, memutus satu titik membuat seluruh rangkaian padam.',
            'Karena setiap lampu bekerja mandiri pada cabangnya sendiri, rangkaian tersebut adalah rangkaian paralel.'
          ],
          hasil: 'Rangkaian paralel.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Peredam Bunyi dan Pemantul Bunyi',
        isi: ['Permukaan keras memantulkan bunyi, sedangkan permukaan lunak menyerap bunyi.'],
        poin: [
          'Studio musik dan bioskop melapisi dinding dengan busa, karpet, atau kain tebal untuk mencegah gaung.',
          'Jangan menyentuh stopkontak atau sakelar listrik dengan tangan basah karena air keran menghantarkan listrik.'
        ]
      }
    ],
    ringkasCepat: [
      'Cahaya merambat lurus, dapat dipantulkan, dibiaskan, menembus benda bening, dan diuraikan.',
      'Bunyi memerlukan medium (tidak merambat di ruang hampa); paling cepat melalui zat padat.',
      'Rangkaian seri 1 jalur (1 putus semua padam); rangkaian paralel bercabang (tetap menyala mandiri).'
    ]
  },
  {
    id: 'ipas-7-siklus-air-geografis',
    mapel: 'ipas',
    kelas: [3, 4, 5, 6],
    judul: 'Siklus Air, Cuaca & Keragaman Geografis Indonesia',
    durasiMenit: 7,
    babRef: { mapel: 'ipas', index: 7 },
    labRef: 'sd-air',
    keywords: ['siklus air', 'evaporasi', 'transpirasi', 'kondensasi', 'presipitasi', 'infiltrasi', 'geografis indonesia', 'maritim', 'agraris'],
    sections: [
      {
        id: 'konsep',
        judul: 'Tujuh Tahap Siklus Air dan Letak Geografis Nusantara',
        isi: [
          'Air di Bumi terus berputar tanpa habis melalui siklus hidrologi: evaporasi (penguapan dari laut/sungai), transpirasi (penguapan dari tumbuhan), kondensasi (pembentukan awan), presipitasi (hujan/salju), infiltrasi (peresapan ke tanah), limpasan (aliran permukaan), dan akumulasi (terkumpul kembali di laut/danau).',
          'Secara geografis, Indonesia berada di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik), menjadikannya negara kepulauan maritim dan agraris beriklim tropis.'
        ],
        poin: [
          'Iklim tropis Indonesia memiliki dua musim utama: musim hujan (angin muson barat) dan musim kemarau (angin muson timur).',
          'Indonesia terbagi tiga zona waktu: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9).',
          'Permukaan tanah berumput dan hutan membantu infiltrasi air hujan menjadi cadangan air tanah.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Urutan Siklus Air dan Zona Waktu Indonesia',
        isi: ['Pahami peran panas matahari sebagai penggerak utama penguapan air.'],
        poin: [
          'Evaporasi & Transpirasi → Kondensasi (awan) → Presipitasi (hujan) → Infiltrasi / Limpasan → Akumulasi.',
          'WITA = WIB + 1 jam · WIT = WIB + 2 jam.'
        ],
        rumus: [
          { label: 'Siklus Air', teks: 'Evaporasi/Transpirasi → Kondensasi → Presipitasi → Infiltrasi & Limpasan → Akumulasi' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Dampak Betonisasi Terhadap Infiltrasi',
        isi: ['Hubungkan permukaan tanah dengan tahap peresapan siklus air.'],
        poin: ['Infiltrasi membutuhkan pori-pori tanah terbuka agar air hujan bisa meresap.'],
        contohAnalog: {
          tanya: 'Jika seluruh halaman dan jalan di sebuah permukiman ditutup beton tanpa lubang resapan, tahap siklus air manakah yang langsung terhambat?',
          langkah: [
            'Amati kondisi permukaan: beton bersifat kedap air sehingga air hujan tidak dapat masuk ke dalam tanah.',
            'Cocokkan dengan nama tahap siklus air: proses meresapnya air hujan ke pori tanah disebut infiltrasi.',
            'Akibatnya, infiltrasi terhambat dan aliran permukaan (limpasan) membesar sehingga berisiko memicu genangan/banjir.'
          ],
          hasil: 'Tahap infiltrasi (peresapan air ke tanah) terhambat.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Evaporasi dan Transpirasi',
        isi: ['Keduanya sama-sama menghasilkan uap air, tetapi sumbernya berbeda.'],
        poin: [
          'Evaporasi = penguapan air dari permukaan perairan (laut, danau, sungai).',
          'Transpirasi = penguapan air dari permukaan daun tumbuhan melalui stomata.',
          'Letak ASTRONOMIS memakai garis lintang & bujur (6°LU–11°LS, 95°BT–141°BT); letak GEOGRAFIS memakai benua & samudra.'
        ]
      }
    ],
    ringkasCepat: [
      'Siklus air berputar melalui evaporasi, transpirasi, kondensasi, presipitasi, infiltrasi, limpasan, dan akumulasi.',
      'Indonesia terletak di antara Benua Asia–Australia dan Samudra Hindia–Pasifik (negara maritim & agraris).',
      'Menjaga ruang terbuka hijau dan biopori memperlancar infiltrasi air tanah.'
    ]
  },
  {
    id: 'ipas-8-asam-basa-massa-jenis-kalor',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Zat, Asam-Basa, Massa Jenis & Suhu Kalor',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 8 },
    labRef: 'smp-asam-basa',
    keywords: ['massa jenis', 'asam', 'basa', 'ph', 'lakmus', 'suhu', 'celcius', 'fahrenheit', 'kelvin', 'kalor'],
    sections: [
      {
        id: 'konsep',
        judul: 'Massa Jenis, Skala pH Asam–Basa, dan Kalor',
        isi: [
          'Massa jenis (ρ) adalah ciri khas suatu zat yang membandingkan massa terhadap volumenya (ρ = m ÷ V). Benda dengan massa jenis lebih kecil daripada zat cair akan terapung, sedangkan yang lebih besar akan tenggelam.',
          'Sifat keasaman larutan diukur dengan skala pH 0–14: asam (pH < 7, memerahkan lakmus biru), netral (pH = 7), dan basa (pH > 7, membirukan lakmus merah). Kalor (Q) berpindah dari benda bersuhu tinggi ke rendah lewat konduksi, konveksi, atau radiasi.'
        ],
        poin: [
          'Perubahan fisika tidak menghasilkan zat baru (es mencair); perubahan kimia menghasilkan zat baru (besi berkarat, kertas terbakar).',
          'Perbandingan skala suhu: C : R : (F − 32) = 5 : 4 : 9, dan K = C + 273.',
          'Kalor untuk menaikkan suhu: Q = m × c × ΔT; kalor untuk mengubah wujud (suhu tetap): Q = m × L.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Massa Jenis, Konversi Suhu, dan Kalor',
        isi: ['Jaga keseragaman satuan (gram & cm³ → g/cm³; atau kg & m³ → kg/m³, dengan 1 g/cm³ = 1.000 kg/m³).'],
        poin: [
          'Massa jenis: ρ = m ÷ V · m = ρ × V · V = m ÷ ρ.',
          'Suhu: F = (9/5 × C) + 32 · R = (4/5) × C · K = C + 273.',
          'Kalor: Q = m × c × ΔT (satuan Joule).'
        ],
        rumus: [
          { label: 'Massa jenis', teks: 'ρ = m ÷ V  (1 g/cm³ = 1.000 kg/m³)' },
          { label: 'Kalor & Suhu', teks: 'Q = m × c × ΔT   ·   K = °C + 273   ·   °F = (9/5 × °C) + 32' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Kalor Pemanasan Air',
        isi: ['Hitung energi panas yang dibutuhkan untuk menghangatkan air dari suhu ruang.'],
        poin: ['Hitung perubahan suhu ΔT = T_akhir − T_awal terlebih dahulu.'],
        contohAnalog: {
          tanya: 'Berapa joule kalor yang diperlukan untuk memanaskan 0,5 kg air (c = 4.200 J/kg°C) dari suhu 25°C menjadi 65°C?',
          langkah: [
            'Hitung selisih suhu: ΔT = 65°C − 25°C = 40°C.',
            'Gunakan rumus Q = m × c × ΔT.',
            'Hitung: Q = 0,5 × 4.200 × 40 = 2.100 × 40 = 84.000 J (= 84 kJ).'
          ],
          hasil: 'Kalor yang diperlukan adalah 84.000 joule (84 kJ).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Ingat Aturan Lakmus dan Tanda ±32 pada Fahrenheit',
        isi: ['Saat mengubah °F ke °C, KURANGI 32 dulu sebelum mengalikan 5/9.'],
        poin: [
          'C = 5/9 × (F − 32) — tanda kurung wajib didahulukan!',
          'Asam memerahkan lakmus biru (tetap merah pada lakmus merah); basa membirukan lakmus merah (tetap biru pada lakmus biru).'
        ]
      }
    ],
    ringkasCepat: [
      'Massa jenis ρ = m ÷ V; pH < 7 asam (lakmus merah), pH = 7 netral, pH > 7 basa (lakmus biru).',
      'Perbandingan suhu C : R : (F−32) = 5 : 4 : 9 dan K = C + 273.',
      'Kalor menaikkan suhu Q = m × c × ΔT; kalor ubah wujud Q = m × L.'
    ]
  },
  {
    id: 'ipas-9-usaha-tuas-ohm',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Gaya, Usaha, Pesawat Sederhana & Hukum Ohm',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 9 },
    labRef: 'smp-ohm',
    keywords: ['usaha', 'daya', 'pesawat sederhana', 'tuas', 'pengungkit', 'katrol', 'bidang miring', 'hukum ohm', 'hambatan', 'arus listrik'],
    sections: [
      {
        id: 'konsep',
        judul: 'Usaha Mekanik, Keuntungan Mekanis, dan Hukum Ohm',
        isi: [
          'Dalam fisika, usaha (W) terjadi apabila gaya (F) berhasil memindahkan benda sejauh s searah gaya. Jika benda tidak berpindah (s = 0), usaha mekaniknya nol.',
          'Pesawat sederhana (tuas, bidang miring, katrol) mempermudah pekerjaan dengan memperbesar keuntungan mekanis (KM). Pada listrik dinamis, Hukum Ohm menyatakan kuat arus (I) sebanding dengan tegangan (V) dan berbanding terbalik dengan hambatan (R).'
        ],
        poin: [
          'Tuas setimbang: gaya kuasa × lengan kuasa = gaya beban × lengan beban (F × Lk = w × Lb).',
          'Hambatan seri dijumlahkan langsung: R_s = R₁ + R₂.',
          'Hambatan paralel memakai kebalikan: 1/R_p = 1/R₁ + 1/R₂.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Usaha, Tuas, dan Hukum Ohm',
        isi: ['Cek satuan: gaya (N), jarak (m), usaha (J), tegangan (V), arus (A), hambatan (Ω).'],
        poin: [
          'Usaha & Daya: W = F × s (Joule); P = W ÷ t (Watt).',
          'Tuas: F × Lk = w × Lb; KM = w ÷ F = Lk ÷ Lb.',
          'Hukum Ohm: V = I × R · I = V ÷ R · R = V ÷ I.'
        ],
        rumus: [
          { label: 'Usaha & Tuas', teks: 'W = F × s   ·   F × Lk = w × Lb   ·   KM = Lk ÷ Lb' },
          { label: 'Hukum Ohm', teks: 'V = I × R   ·   R_seri = R₁ + R₂   ·   1/R_par = 1/R₁ + 1/R₂' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghitung Kuat Arus pada Rangkaian Hambatan Seri',
        isi: ['Hitung arus listrik yang mengalir melewati dua resistor seri yang dihubungkan ke baterai.'],
        poin: ['Cari hambatan pengganti total (R_total) terlebih dahulu sebelum memakai I = V ÷ R.'],
        contohAnalog: {
          tanya: 'Dua hambatan R₁ = 4 Ω dan R₂ = 8 Ω dirangkai seri lalu dihubungkan ke sumber tegangan 24 V. Berapa kuat arus yang mengalir?',
          langkah: [
            'Hitung hambatan pengganti seri: R_total = R₁ + R₂ = 4 + 8 = 12 Ω.',
            'Gunakan Hukum Ohm: I = V ÷ R_total.',
            'Hitung: I = 24 ÷ 12 = 2 A.'
          ],
          hasil: 'Kuat arus listrik yang mengalir adalah 2 ampere (2 A).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa Membalik Hasil 1/R_p!',
        isi: ['Pada rangkaian hambatan paralel, banyak siswa lupa membalik pecahan terakhir.'],
        poin: [
          'Jika 1/R_p = 1/6 + 1/3 = 3/6 = 1/2, maka R_p = 2 Ω (bukan 1/2 Ω!).',
          'Pada tuas, lengan beban (Lb) diukur dari beban ke titik tumpu, dan lengan kuasa (Lk) dari kuasa ke titik tumpu.'
        ]
      }
    ],
    ringkasCepat: [
      'Usaha W = F × s (bila tidak berpindah, W = 0); Daya P = W ÷ t.',
      'Tuas setimbang: F × Lk = w × Lb dengan KM = Lk ÷ Lb.',
      'Hukum Ohm: V = I × R; seri dijumlahkan langsung, paralel pakai 1/R_p = 1/R₁ + 1/R₂.'
    ]
  },
  {
    id: 'ipas-10-sel-organ-bioteknologi',
    mapel: 'ipas',
    kelas: [7, 8, 9],
    judul: 'Sel, Sistem Organ, Ekosistem & Bioteknologi',
    durasiMenit: 8,
    babRef: { mapel: 'ipas', index: 10 },
    labRef: 'smp-jantung',
    keywords: ['sel hewan', 'sel tumbuhan', 'kloroplas', 'mitokondria', 'sistem organ', 'ekskresi', 'bioteknologi', 'fermentasi'],
    sections: [
      {
        id: 'konsep',
        judul: 'Struktur Sel, Hierarki Organisme, dan Bioteknologi',
        isi: [
          'Sel adalah unit struktural dan fungsional terkecil makhluk hidup. Urutan organisasi kehidupan: sel → jaringan → organ → sistem organ → organisme.',
          'Bioteknologi memanfaatkan makhluk hidup (terutama mikroorganisme seperti jamur dan bakteri) untuk menghasilkan produk bermanfaat bagi manusia, terbagi menjadi bioteknologi konvensional (fermentasi) dan modern (rekayasa genetika).',
          'Catatan edukatif umum: pembahasan organ tubuh manusia di modul ini merupakan pengetahuan biologi sekolah dan bukan diagnosis medis pribadi.'
        ],
        poin: [
          'Sel tumbuhan memiliki dinding sel (kaku), kloroplas (fotosintesis), dan vakuola besar yang tidak dimiliki sel hewan.',
          'Mitokondria berfungsi menghasilkan energi (respirasi sel); inti sel (nukleus) mengatur seluruh aktivitas sel.',
          'Organ ekskresi manusia: ginjal (urine), paru-paru (CO₂ & uap air), kulit (keringat), dan hati (empedu).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pasangan Mikroorganisme & Produk Bioteknologi Konvensional',
        isi: ['Hafalkan pasangan mikroba utama yang paling sering muncul di IPA SMP.'],
        poin: [
          'Tempe: jamur Rhizopus oryzae (kedelai).',
          'Tapai & roti: ragi Saccharomyces cerevisiae (fermentasi karbohidrat → alkohol/CO₂).',
          'Yoghurt: bakteri Lactobacillus bulgaricus; Kecap: jamur Aspergillus wentii.'
        ],
        rumus: [
          { label: 'Tingkat kehidupan', teks: 'Sel → Jaringan → Organ → Sistem Organ → Organisme' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Sel Tumbuhan dan Sel Hewan di Mikroskop',
        isi: ['Identifikasi jenis preparat sel berdasarkan organel yang terlihat.'],
        poin: ['Cari tiga ciri khas sel tumbuhan: dinding sel, plastida/kloroplas, dan vakuola besar.'],
        contohAnalog: {
          tanya: 'Saat mengamati preparat di bawah mikroskop, terlihat sel berbentuk segi enam teratur dengan lapisan luar tebal kaku dan butiran hijau di dalamnya. Preparat apakah itu?',
          langkah: [
            'Kenali ciri bentuk tetap & lapisan kaku: menunjukkan keberadaan dinding sel.',
            'Kenali butiran hijau: menunjukkan kloroplas berisi klorofil.',
            'Karena dinding sel dan kloroplas hanya dimiliki sel tumbuhan, preparat tersebut adalah jaringan tumbuhan.'
          ],
          hasil: 'Sel tumbuhan (misalnya daun tumbuhan hijau).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Bioteknologi Konvensional dan Modern',
        isi: ['Keduanya sama-sama memakai makhluk hidup, tetapi tekniknya berbeda.'],
        poin: [
          'Konvensional: fermentasi langsung dengan alat sederhana, tidak mengubah susunan DNA (tempe, tapai, kecap, yoghurt).',
          'Modern: melibatkan rekayasa genetika/DNA rekombinan atau kultur jaringan (insulin rekombinan, tanaman transgenik).'
        ]
      }
    ],
    ringkasCepat: [
      'Sel tumbuhan punya dinding sel, kloroplas, dan vakuola besar; sel hewan tidak.',
      'Organisasi kehidupan: sel → jaringan → organ → sistem organ → organisme.',
      'Bioteknologi konvensional berbasis fermentasi (tempe, tapai, yoghurt); modern berbasis rekayasa genetika.'
    ]
  },
  {
    id: 'bindo-0-ide-pokok-simpulan',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Ide Pokok, Gagasan Pendukung & Simpulan Paragraf',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 0 },
    keywords: ['ide pokok', 'gagasan utama', 'kalimat utama', 'gagasan pendukung', 'deduktif', 'induktif', 'campuran', 'simpulan paragraf'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menemukan Inti Paragraf Tanpa Terkecoh Kalimat Penjelas',
        isi: [
          'Setiap paragraf yang baik hanya membahas satu ide pokok (gagasan utama) yang terdapat di dalam kalimat utama. Kalimat-kalimat lainnya berfungsi sebagai gagasan pendukung berupa contoh, rincian, atau alasan.',
          'Simpulan paragraf merangkum ide pokok dan inti penjelas penting menjadi satu pernyataan akhir yang mewakili keseluruhan isi paragraf.'
        ],
        poin: [
          'Paragraf deduktif: kalimat utama berada di AWAL paragraf (umum → khusus).',
          'Paragraf induktif: kalimat utama berada di AKHIR paragraf (khusus → umum, sering ditandai "jadi", "oleh karena itu", "dengan demikian").',
          'Paragraf campuran: kalimat utama di awal lalu ditegaskan ulang di akhir.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Cepat Mencari Ide Pokok',
        isi: ['Gunakan uji kata rujukan untuk membedakan kalimat utama dan kalimat penjelas.'],
        poin: [
          '1. Baca kalimat pertama dan kalimat terakhir terlebih dahulu.',
          '2. Kalimat yang mengandung kata rujukan ("hal tersebut", "selain itu", "misalnya", "itu") biasanya kalimat PENJELAS.',
          '3. Ringkas inti kalimat utama dengan kata-kata ringkas tanpa mengubah maknanya.'
        ],
        rumus: [
          { label: 'Struktur paragraf', teks: '1 Kalimat Utama (Ide Pokok) + Beberapa Kalimat Penjelas (Gagasan Pendukung)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Ide Pokok Paragraf Deduktif',
        isi: ['Amati paragraf singkat tentang kebun apotek hidup sekolah berikut.'],
        poin: ['Cari kalimat yang bersifat paling umum dan membawahi semua rincian lain.'],
        contohAnalog: {
          tanya: 'Bacalah: "Taman baca keliling membawa banyak manfaat bagi warga desa. Anak-anak dapat meminjam buku cerita tanpa pergi jauh ke kota. Para orang tua juga dapat membaca buku keterampilan bertani setiap akhir pekan." Apa ide pokoknya?',
          langkah: [
            'Periksa kalimat 1: "Taman baca keliling membawa banyak manfaat bagi warga desa." → bersifat umum.',
            'Periksa kalimat 2 dan 3: keduanya merinci contoh manfaat untuk anak-anak dan orang tua → kalimat penjelas.',
            'Ambil inti kalimat utama secara ringkas.'
          ],
          hasil: 'Manfaat taman baca keliling bagi warga desa.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Jebakan Pilihan Jawaban Terlalu Sempit atau Terlalu Luas',
        isi: ['Pengecoh di soal membaca biasanya hanya mengambil satu contoh kecil dari kalimat penjelas.'],
        poin: [
          'Pastikan ide pokok mencakup SEMUA kalimat dalam paragraf, bukan hanya satu rincian.',
          'Simpulan yang tepat tidak boleh menambah informasi baru yang sama sekali tidak disebut di teks.'
        ]
      }
    ],
    ringkasCepat: [
      'Ide pokok adalah inti paragraf yang berada di kalimat utama (awal = deduktif, akhir = induktif).',
      'Kalimat yang memakai kata "misalnya", "selain itu", atau "hal itu" adalah kalimat penjelas.',
      'Simpulan merangkum keseluruhan isi paragraf secara padat tanpa menambah fakta di luar teks.'
    ]
  },
  {
    id: 'bindo-1-kalimat-efektif-eyd',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Kalimat Efektif, Kata Baku & EYD Edisi V',
    durasiMenit: 8,
    babRef: { mapel: 'bahasa-indonesia', index: 1 },
    keywords: ['kalimat efektif', 'kata baku', 'eyd v', 'pleonasme', 'kata depan di', 'imbuhan di', 'tanda koma', 'huruf kapital'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menulis Hemat, Baku, dan Sesuai Kaidah EYD Edisi V',
        isi: [
          'Kalimat efektif menyampaikan gagasan secara tepat, ringkas, logis, serta tidak boros kata (menghindari pleonasme seperti "para hadirin sekalian" atau "naik ke atas").',
          'EYD Edisi V mengatur penggunaan kata baku (sesuai KBBI), penulisan huruf kapital, pemisahan kata depan "di/ke/dari", dan pemakaian tanda koma secara konsisten.'
        ],
        poin: [
          'Kata depan "di", "ke", "dari" penunjuk tempat ditulis TERPISAH: di perpustakaan, ke pasar, dari rumah.',
          'Awalan "di-" pembentuk kata kerja pasif ditulis SERANGKAI: ditulis, dibaca, dimakan.',
          'Kata baku penting: apotek (bukan apotik), praktik (bukan praktek), nasihat (bukan nasehat), aktivitas (bukan aktifitas), sistem (bukan sistim), risiko (bukan resiko).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Uji Cepat "di-" Pisah vs Sambung & Anti-Boros Kata',
        isi: ['Ubah kata berawalan "di" menjadi awalan "me-" untuk menguji apakah ia imbuhan atau kata depan.'],
        poin: [
          'Bisa diubah ke "me-" (dimasak ↔ memasak) → imbuhan → TULIS SAMBUNG.',
          'Tidak bisa diubah ke "me-" (di dapur ≠ mendapur) → kata depan tempat → TULIS PISAH.',
          'Kalimat efektif: hindari dua kata bermakna ganda ("agar supaya", "demi untuk", "sangat besar sekali").'
        ],
        rumus: [
          { label: 'Uji di-', teks: 'Bisa jadi me- → sambung (disiram)  ·  Tempat → pisah (di kebun)' },
          { label: 'Tanda koma', teks: 'Perincian ≥ 3 unsur: buku, pensil, dan penggaris (ada koma sebelum "dan")' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyunting Kalimat Tidak Efektif',
        isi: ['Hilangkan pemborosan kata dan perbaiki kata tidak baku pada kalimat berikut.'],
        poin: ['Cek satu per satu: kata ganda, kata depan, dan kebakuan ejaan.'],
        contohAnalog: {
          tanya: 'Perbaiki kalimat ini agar efektif dan baku: "Para siswa-siswa sedang melakukan aktifitas praktek di laboratorium."',
          langkah: [
            'Hilangkan jamak ganda "Para siswa-siswa" → cukup "Para siswa" atau "Siswa-siswa".',
            'Ubah kata tidak baku: "aktifitas" → "aktivitas", "praktek" → "praktik".',
            'Periksa kata depan "di laboratorium" (tempat → sudah ditulis terpisah).'
          ],
          hasil: 'Para siswa sedang melakukan aktivitas praktik di laboratorium.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kata Baku yang Sering Salah Tulis',
        isi: ['Jangan terkecoh kebiasaan lisan sehari-hari saat memilih kata baku.'],
        poin: [
          'Tulis: ijazah (bukan ijasah), jadwal (bukan jadual), kualitas (bukan kwalitas), teknik (bukan tehnik), karier (bukan karir).',
          'Jangan meletakkan kata depan "di" atau "bagi" sebelum subjek kalimat (salah: "Bagi siswa yang terlambat harap melapor." → benar: "Siswa yang terlambat harap melapor.").'
        ]
      }
    ],
    ringkasCepat: [
      'Kalimat efektif memiliki struktur jelas (S–P) dan bebas kata mubazir (hindari "para hadirin sekalian", "agar supaya").',
      'Kata depan tempat "di/ke/dari" ditulis terpisah; awalan kata kerja pasif "di-" ditulis serangkai.',
      'Gunakan bentuk baku KBBI: apotek, praktik, nasihat, aktivitas, risiko, jadwal, kualitas.'
    ]
  },
  {
    id: 'bindo-2-kosakata-imbuhan',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Kosakata, Sinonim, Antonim & Imbuhan',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 2 },
    keywords: ['sinonim', 'antonim', 'imbuhan', 'awalan me', 'akhiran', 'konfiks', 'peluluhan ktsp', 'makna konteks'],
    sections: [
      {
        id: 'konsep',
        judul: 'Hubungan Makna Kata dan Proses Pengimbuhan (Afiksasi)',
        isi: [
          'Sinonim adalah kata-kata bermakna sama atau mirip (misalnya rajin = tekun), sedangkan antonim adalah kata bermakna berlawanan (misalnya hemat × boros). Makna tepat suatu kata harus selalu dilihat dalam konteks kalimatnya.',
          'Imbuhan terdiri atas awalan (prefiks: meN-, ber-, ter-, di-, peN-), akhiran (sufiks: -kan, -i, -an), sisipan (infiks: -el-, -er-, -em-), dan gabungan (konfiks: ke-an, pe-an, ber-an).'
        ],
        poin: [
          'Hukum peluluhan K-T-S-P: awalan meN- dan peN- meluluhkan huruf awal k, t, s, p jika diikuti huruf VOKAL (contoh: meN- + tulis → menulis, meN- + sapu → menyapu, meN- + pukul → memukul, meN- + kirim → mengirim).',
          'Jika huruf k, t, s, p diikuti gugus konsonan (kluster seperti kritik, transfer, proses), huruf awal TIDAK luluh (mengkritik, memproses).',
          'Awalan ter- dapat bermakna paling (tertinggi), tidak sengaja (terjatuh), atau sudah (terbuka).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Peluluhan K-T-S-P pada Awalan meN- / peN-',
        isi: ['Cek huruf pertama dan huruf kedua kata dasar sebelum menggabungkan awalan meN-.'],
        poin: [
          'k + vokal → meng- (kupas → mengupas).',
          't + vokal → men- (tarik → menarik).',
          's + vokal → meny- (sirami → menyirami).',
          'p + vokal → mem- (potong → memotong).'
        ],
        rumus: [
          { label: 'KTSP + Vokal', teks: 'meN- + {k, t, s, p} + vokal → LULUH (mengupas, menulis, menyapu, memotong)' },
          { label: 'Kluster', teks: 'meN- + {kr, tr, pr, st} → TIDAK LULUH (memproses, mentransfer)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Bentuk Imbuhan yang Tepat',
        isi: ['Terapkan hukum peluluhan K-T-S-P pada kata dasar "pesona" dan "produksi".'],
        poin: ['Bandingkan huruf kedua masing-masing kata dasar: "e" (vokal) vs "r" (konsonan).'],
        contohAnalog: {
          tanya: 'Bagaimana bentuk baku gabungan "meN- + pesona" dan "meN- + produksi"?',
          langkah: [
            'Pada "pesona", huruf pertama "p" diikuti vokal "e" → berlaku peluluhan p → memesona (bukan mempesona).',
            'Pada "produksi", huruf pertama "p" diikuti konsonan "r" (kluster pr-) → tidak luluh → memproduksi.',
            'Periksa kesesuaian keduanya dengan KBBI.'
          ],
          hasil: 'memesona dan memproduksi.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Pengecualian K-T-S-P yang Populer',
        isi: ['Ada beberapa kata yang sangat sering keliru dalam tulisan sehari-hari.'],
        poin: [
          'Yang baku: mengubah (dari ubah, bukan merubah!), memengaruhi (dari pengaruh), menyukseskan (dari sukses), menerjemahkan (dari terjemah).',
          'Kata "punya" merupakan pengecualian tetap: mempunyai (bukan memunyai).'
        ]
      }
    ],
    ringkasCepat: [
      'Sinonim bermakna sama/mirip; antonim bermakna berlawanan; cek makna sesuai konteks kalimat.',
      'Awalan meN- / peN- meluluhkan huruf awal k, t, s, p apabila diikuti huruf vokal (KTSP).',
      'Gugus konsonan (pr-, tr-, kr-) tidak luluh: memproses, mentransfer, mengkritik.'
    ]
  },
  {
    id: 'bindo-3-teks-prosedur',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Teks Prosedur, Petunjuk & Formulir',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 3 },
    keywords: ['teks prosedur', 'langkah-langkah', 'kalimat imperatif', 'konjungsi kronologis', 'petunjuk pemakaian', 'formulir', 'daftar riwayat hidup'],
    sections: [
      {
        id: 'konsep',
        judul: 'Struktur Teks Prosedur dan Kelengkapan Formulir',
        isi: [
          'Teks prosedur menjelaskan cara membuat, menggunakan, atau melakukan sesuatu melalui urutan langkah yang sistematis dan mudah diikuti agar tujuannya tercapai.',
          'Formulir adalah lembar isian resmi untuk mencatat data diri secara seragam (misalnya formulir pendaftaran lomba, formulir pengiriman barang, atau daftar riwayat hidup).'
        ],
        poin: [
          'Struktur teks prosedur: Tujuan → Bahan dan Alat (opsional untuk prosedur melakukan sesuatu) → Langkah-langkah urut → Penutup/Hasil (opsional).',
          'Ciri kebahasaan: kata kerja perintah (imperatif: tuangkan, aduk, tekan), kata penghubung urutan waktu (pertama, kemudian, setelah itu, akhirnya), serta ukuran/kriteria jelas (selama 5 menit, 200 ml).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Prinsip Mengurutkan Langkah dan Mengisi Formulir',
        isi: ['Setiap langkah harus memiliki hubungan sebab-akibat logis dengan langkah sebelumnya.'],
        poin: [
          'Persiapan bahan/alat selalu mendahului proses pengerjaan.',
          'Proses inti selalu mendahului tahap penyajian atau perapian.',
          'Formulir wajib diisi sesuai identitas asli, jelas, jujur, dan ditutup tanggal + tanda tangan pengisi.'
        ],
        rumus: [
          { label: 'Alur prosedur', teks: 'Tujuan → Alat & Bahan → Langkah 1 → Langkah 2 → ... → Hasil' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Langkah Rumpang Teks Prosedur',
        isi: ['Tentukan kalimat imperatif yang tepat untuk mengisi langkah kosong cara menyeduh teh hangat.'],
        poin: ['Pastikan memakai kata kerja perintah tanpa subjek panjang dan nyambung dengan langkah sebelum dan sesudahnya.'],
        contohAnalog: {
          tanya: 'Perhatikan urutan: (1) Siapkan gelas bersih dan satu kantong teh. (2) ... (3) Celupkan kantong teh hingga air berubah kecokelatan. (4) Tambahkan gula secukupnya lalu aduk rata. Kalimat apa yang tepat untuk nomor (2)?',
          langkah: [
            'Perhatikan langkah (1) baru menyiapkan gelas dan kantong teh kering.',
            'Langkah (3) sudah mencelupkan teh ke dalam air panas.',
            'Berarti langkah (2) yang hilang adalah menuangkan air panas ke dalam gelas dengan kalimat perintah.'
          ],
          hasil: 'Tuangkan air panas secukupnya ke dalam gelas.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Umum Saat Mengisi Formulir & Menulis Prosedur',
        isi: ['Periksa kesesuaian nama kolom sebelum mengisi data pada formulir.'],
        poin: [
          'Kolom "Tempat, tanggal lahir" diisi nama kota/kabupaten lalu koma dan tanggal (contoh: Surabaya, 14 Mei 2014).',
          'Jangan mencampur urutan langkah acak pada teks prosedur, dan pastikan petunjuk keselamatan ditulis jelas.'
        ]
      }
    ],
    ringkasCepat: [
      'Teks prosedur disusun urut: tujuan, alat/bahan, langkah-langkah logis, dan penutup.',
      'Gunakan kalimat imperatif (perintah), konjungsi urutan waktu, dan takaran yang jelas.',
      'Formulir diisi lengkap, jujur, rapi, serta sesuai petunjuk kolom.'
    ]
  },
  {
    id: 'bindo-4-cerita-puisi-majas',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Unsur Cerita, Puisi & Majas',
    durasiMenit: 8,
    babRef: { mapel: 'bahasa-indonesia', index: 4 },
    keywords: ['unsur intrinsik', 'tokoh', 'watak', 'latar', 'alur', 'amanat', 'puisi', 'majas', 'personifikasi', 'metafora'],
    sections: [
      {
        id: 'konsep',
        judul: 'Unsur Intrinsik Cerita dan Jenis Majas Utama',
        isi: [
          'Setiap karya fiksi (cerpen, dongeng, novel) dibangun oleh unsur intrinsik: tema, tokoh dan penokohan (watak), latar (tempat, waktu, suasana), alur (maju, mundur, campuran), sudut pandang, dan amanat.',
          'Majas (gaya bahasa) adalah cara melukiskan makna secara kias agar kalimat puisi maupun prosa terasa lebih hidup dan berkesan.'
        ],
        poin: [
          'Personifikasi: mengumpamakan benda mati seolah hidup/berperilaku seperti manusia ("Angin malam berbisik di balik jendela").',
          'Metafora: perbandingan langsung tanpa kata "seperti/bagai" ("Buku adalah jendela dunia", "buah hati").',
          'Simile (asosiasi): perbandingan memakai kata penghubung "seperti, bagai, laksana, ibarat".',
          'Hiperbola: melebih-lebihkan kenyataan untuk penekanan ("Teriakannya membelah langit").'
        ]
      },
      {
        id: 'rumus',
        judul: 'Kunci Membedakan Sudut Pandang dan Empat Majas',
        isi: ['Cari kata ganti orang untuk sudut pandang, dan kata pembanding untuk majas.'],
        poin: [
          'Sudut pandang orang ke-1: menggunakan "aku / saya / kami".',
          'Sudut pandang orang ke-3: menggunakan nama tokoh atau "ia / dia / mereka".',
          'Ada "seperti/bagai/laksana" → Simile; tanpa kata itu → Metafora; benda mati bertingkah manusia → Personifikasi; dilebih-lebihkan → Hiperbola.'
        ],
        rumus: [
          { label: 'Majas cepat', teks: 'Personifikasi (benda hidup) · Simile (ada "seperti") · Metafora (langsung) · Hiperbola (berlebihan)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Majas pada Larik Puisi',
        isi: ['Tentukan jenis majas yang terdapat dalam kutipan larik puisi alam berikut.'],
        poin: ['Perhatikan tindakan manusia yang diberikan kepada benda alam.'],
        contohAnalog: {
          tanya: 'Larik puisi berbunyi: "Ombak kecil berlari-lari mengejar tepi pantai." Majas apakah yang digunakan?',
          langkah: [
            'Perhatikan subjeknya: "Ombak kecil" adalah benda alam tak bernyawa.',
            'Perhatikan tindakannya: "berlari-lari mengejar" adalah perbuatan makhluk hidup/manusia.',
            'Gaya bahasa yang menghidupkan benda mati seperti manusia disebut majas personifikasi.'
          ],
          hasil: 'Majas personifikasi.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Tema dan Amanat!',
        isi: ['Dua unsur intrinsik ini sering tertukar saat menjawab soal pemahaman cerita.'],
        poin: [
          'Tema adalah pokok persoalan utama cerita (singkat, misalnya "persahabatan" atau "kejujuran").',
          'Amanat adalah pesan moral/nasihat yang ingin disampaikan pengarang kepada pembaca (berupa ajakan atau pelajaran hidup).'
        ]
      }
    ],
    ringkasCepat: [
      'Unsur intrinsik cerita: tema, tokoh & watak, latar (tempat, waktu, suasana), alur, sudut pandang, dan amanat.',
      'Sudut pandang orang ke-1 memakai "aku/saya"; orang ke-3 memakai nama tokoh/"ia/mereka".',
      'Bedakan majas: personifikasi (benda berperilaku manusia), simile (pakai "seperti"), metafora (kias langsung), hiperbola (berlebihan).'
    ]
  },
  {
    id: 'bindo-5-fakta-opini-literasi',
    mapel: 'bahasa-indonesia',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Fakta, Opini, Infografis & Literasi Kritis',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 5 },
    keywords: ['fakta', 'opini', 'infografis', 'grafik', 'data', 'literasi kritis', 'hoaks', 'teks eksposisi', 'persuasi'],
    sections: [
      {
        id: 'konsep',
        judul: 'Memisahkan Fakta Teruji dari Opini Pribadi',
        isi: [
          'Fakta adalah pernyataan mengenai peristiwa atau keadaan nyata yang dapat dibuktikan kebenarannya melalui data, angka, tanggal, lokasi, atau pengamatan langsung.',
          'Opini adalah pendapat, penilaian, saran, atau perkiraan pribadi seseorang yang bisa berbeda-beda antarorang dan belum tentu terbukti.'
        ],
        poin: [
          'Penanda fakta: angka terukur, tanggal/tahun pasti, lokasi nyata, hasil penelitian atau dokumen resmi.',
          'Penanda opini: kata "menurut saya", "sebaiknya", "mungkin", "seharusnya", "paling enak", "sangat indah".',
          'Infografis menggabungkan teks ringkas, angka, ikon, dan grafik agar data mudah dibandingkan dalam sekali pandang.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Uji Cepat Fakta vs Opini & Membaca Infografis',
        isi: ['Ajukan pertanyaan: "Apakah semua orang yang mengecek alat ukur/catatan akan mendapatkan hasil yang sama?"'],
        poin: [
          'Jika YA (dapat diukur/diverifikasi) → FAKTA.',
          'Jika TIDAK (bergantung selera, penilaian, atau harapan) → OPINI.',
          'Saat membaca grafik/infografis: baca judul, satuan sumbu (ribuan/persen), dan tahun sumber data lebih dahulu.'
        ],
        rumus: [
          { label: 'Pembeda inti', teks: 'Fakta = Objektif & Terbukti Data   ≠   Opini = Subjektif / Saran / Perkiraan' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Kalimat Fakta dan Opini',
        isi: ['Bandingkan dua kalimat tentang perpustakaan daerah berikut.'],
        poin: ['Cari kata sifat penilaian subjektif ("paling nyaman", "sebaiknya") vs data terukur.'],
        contohAnalog: {
          tanya: 'Manakah yang merupakan kalimat fakta? (A) Perpustakaan kota memiliki 12.400 koleksi buku cetak pada tahun 2025. (B) Ruang baca lantai dua adalah tempat paling nyaman di seluruh kota.',
          langkah: [
            'Periksa kalimat (A): memuat angka pasti (12.400 koleksi) dan tahun (2025) yang dapat dicek di katalog resmi → Fakta.',
            'Periksa kalimat (B): memuat penilaian subjektif "paling nyaman" yang bisa berbeda menurut setiap pengunjung → Opini.',
            'Simpulkan pilihan fakta yang tepat.'
          ],
          hasil: 'Kalimat (A) adalah fakta, sedangkan kalimat (B) adalah opini.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Angka dalam Kalimat Belum Tentu Fakta Jika Masih Perkiraan!',
        isi: ['Hati-hati dengan kalimat seperti "Diperkirakan sekitar 500 orang akan hadir besok."'],
        poin: [
          'Kata "diperkirakan", "diduga", atau "akan" menandakan prediksi yang belum terjadi, sehingga termasuk OPINI/dugaan.',
          'Pada infografis, selalu cek keterangan kaki/satuan (misalnya "dalam ribuan ton") agar tidak salah membaca besaran nilai.'
        ]
      }
    ],
    ringkasCepat: [
      'Fakta bersifat objektif dan dapat dibuktikan dengan data, tanggal, atau pengamatan nyata.',
      'Opini berupa pendapat, penilaian ("paling indah"), saran ("sebaiknya"), atau dugaan ("mungkin/diperkirakan").',
      'Saat membaca infografis, selalu periksa judul, legenda, satuan angka, dan sumber data.'
    ]
  },
  // =========================================================================
  // GELOMBANG 2 — PENDALAMAN MAPEL_MODUL: BAHASA INGGRIS (0–6) & PPKN (0–5)
  // =========================================================================
  {
    id: 'bing-0-daily-present-simple',
    mapel: 'bahasa-inggris',
    kelas: [3, 4, 5, 6],
    judul: 'Daily Activities & Present Simple',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 0 },
    labRef: 'paud-jam',
    keywords: ['daily activities', 'present simple', 'routines', 'always', 'usually', 'sometimes', 'never', 'does', 'verb s es'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menceritakan Kebiasaan Harian dengan Present Simple',
        isi: [
          'Present Simple digunakan untuk menyatakan kegiatan rutin sehari-hari (daily routines) dan fakta umum, seperti bangun tidur, sarapan, berangkat sekolah, dan belajar.',
          'Bentuk kata kerja bergantung pada subjeknya: subjek tunggal orang ketiga (he, she, it, atau nama satu orang) memerlukan tambahan -s atau -es pada kata kerja kalimat positif.'
        ],
        poin: [
          'I / You / We / They + Verb 1 (I wake up, They study, We walk to school).',
          'He / She / It + Verb 1 + s/es (She brushes her teeth, He goes to school, It rains).',
          'Adverb of frequency: always (selalu), usually (biasanya), often (sering), sometimes (kadang-kadang), never (tidak pernah).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Aturan Akhiran -s / -es dan Kalimat Negatif/Tanya',
        isi: ['Perhatikan akhiran kata kerja untuk subjek he/she/it, dan kembalikan ke V1 setelah do/does.'],
        poin: [
          'Akhiran -ch, -sh, -ss, -x, -o → tambah -es (watch → watches, wash → washes, go → goes).',
          'Konsonan + y → ubah y menjadi -ies (study → studies, tidy → tidies); vokal + y → cukup -s (play → plays).',
          'Negatif: do not (don’t) / does not (doesn’t) + V1; Tanya: Do / Does + S + V1?'
        ],
        rumus: [
          { label: 'Positif', teks: 'I/You/We/They + V1   ·   He/She/It + V1-s/es' },
          { label: 'Tanya/Negatif', teks: 'Does + she/he + V1?   ·   She/He + doesn’t + V1' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Kalimat Rutinitas',
        isi: ['Pilih bentuk kata kerja yang tepat sesuai subjek tunggal "My aunt".'],
        poin: ['Ganti "My aunt" dengan kata ganti "She" untuk mengecek aturan -s/-es.'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat berikut: "My aunt always ___ (water) the orchids at 6 a.m."',
          langkah: [
            'Kenali subjeknya: "My aunt" adalah 1 orang perempuan (setara dengan "She").',
            'Kenali keterangan kebiasaan "always" → gunakan Present Simple.',
            'Tambahkan -s pada kata kerja "water" → "waters".'
          ],
          hasil: 'waters ("My aunt always waters the orchids at 6 a.m.").'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Umum pada He/She/It',
        isi: ['Cek apakah sudah ada "does" atau "doesn’t" di dalam kalimat.'],
        poin: [
          'Jangan menulis "He doesn’t likes milk"; setelah "doesn’t", akhiran -s hilang → "He doesn’t like milk".',
          'Kata "have" berubah menjadi "has" (bukan "haves") untuk subjek he/she/it.'
        ]
      }
    ],
    ringkasCepat: [
      'Gunakan Present Simple untuk rutinitas harian dan fakta umum.',
      'Subjek he/she/it memakai V1 + s/es (goes, watches, studies, has) pada kalimat positif.',
      'Pada kalimat negatif dan tanya dengan does/doesn’t, kata kerja kembali ke V1.'
    ]
  },
  {
    id: 'bing-1-numbers-time-days-food',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Numbers, Time, Days & Food',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 1 },
    labRef: 'sd-jam',
    keywords: ['time', 'o clock', 'half past', 'quarter past', 'quarter to', 'days of the week', 'some', 'any', 'food', 'drinks'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menyebut Jam, Hari, dan Makanan dalam Bahasa Inggris',
        isi: [
          'Dalam bahasa Inggris, membaca jam memiliki pola khas: "o’clock" untuk tepat (:00), "half past" untuk lewat 30 menit (:30), "quarter past" untuk lewat 15 menit (:15), dan "quarter to" untuk kurang 15 menit (:45).',
          'Untuk menanyakan dan menyebut jumlah makanan/minuman, kita memakai "some" pada kalimat positif dan "any" pada kalimat negatif atau pertanyaan.'
        ],
        poin: [
          'Hari dalam seminggu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday (selalu diawali huruf kapital!).',
          'a.m. (00.00–11.59, pagi–menjelang siang) dan p.m. (12.00–23.59, siang–malam).',
          'Some = beberapa (positif & tawaran sopan "Would you like some tea?"); Any = ada/tidak ada (negatif & tanya).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Membaca Jam (British/Standard Style)',
        isi: ['Untuk menit 1–30 gunakan "past" (lewat); untuk menit 31–59 gunakan "to" (menuju jam BERIKUTNYA).'],
        poin: [
          '09:00 → nine o’clock · 09:15 → a quarter past nine · 09:30 → half past nine.',
          '09:45 → a quarter to TEN (15 menit lagi menuju pukul 10!).'
        ],
        rumus: [
          { label: 'Menit :15 / :30 / :45', teks: ':15 = quarter past [H] · :30 = half past [H] · :45 = quarter to [H+1]' },
          { label: 'Some vs Any', teks: 'Positif → some   ·   Negatif/Tanya → any' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Jam Digital ke Kalimat Bahasa Inggris',
        isi: ['Perhatikan jam yang menunjukkan lewat 45 menit berikut.'],
        poin: ['Tambahkan 1 pada angka jamnya saat menggunakan "quarter to".'],
        contohAnalog: {
          tanya: 'Bagaimana cara membaca pukul 04:45 menggunakan pola "quarter to"?',
          langkah: [
            'Perhatikan menit :45 artinya kurang 15 menit (a quarter to) menuju jam berikutnya.',
            'Jam setelah angka 4 adalah angka 5 (five).',
            'Gabungkan menjadi "a quarter to five".'
          ],
          hasil: 'It is a quarter to five.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Populer pada "Quarter To" dan Nama Hari',
        isi: ['Jangan menulis "quarter to four" untuk 04:45 karena "quarter to four" berarti 03:45!'],
        poin: [
          'Bedakan ejaan Tuesday (Selasa) dan Thursday (Kamis).',
          'Wednesday memiliki huruf "d" di tengah yang tidak dibaca keras.'
        ]
      }
    ],
    ringkasCepat: [
      'Jam: :00 (o’clock), :15 (quarter past), :30 (half past), :45 (quarter to jam berikutnya).',
      'Nama hari dan bulan dalam bahasa Inggris selalu diawali huruf kapital.',
      'Pakai "some" pada kalimat positif dan "any" pada kalimat negatif atau tanya.'
    ]
  },
  {
    id: 'bing-2-classroom-animals-prepositions',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'My Classroom, Animals & Prepositions',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 2 },
    keywords: ['classroom', 'animals', 'prepositions', 'in', 'on', 'under', 'beside', 'between', 'there is', 'there are'],
    sections: [
      {
        id: 'konsep',
        judul: 'Kata Depan Posisi serta There Is dan There Are',
        isi: [
          'Prepositions of place menjelaskan letak suatu benda atau hewan terhadap benda lain, seperti di dalam (in), di atas permukaan (on), di bawah (under), di samping (beside / next to), di depan (in front of), di belakang (behind), dan di antara dua benda (between).',
          'Untuk menyatakan keberadaan benda di ruang kelas atau kebun, kita menggunakan "There is" (tunggal) dan "There are" (jamak).'
        ],
        poin: [
          'There is + a/an/one + kata benda tunggal (There is a globe on the shelf).',
          'There are + angka ≥ 2 / many / some + kata benda jamak (There are six markers in the box).',
          'Kosakata kelas: whiteboard, eraser, ruler, desk, bookshelf, map; hewan: rabbit, turtle, owl, deer, giraffe.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Kalimat Lokasi Benda',
        isi: ['Cek jumlah bendanya terlebih dahulu sebelum memilih "is" atau "are".'],
        poin: [
          'Tunggal (1 benda): The [noun] is [preposition] the [place].',
          'Jamak (≥ 2 benda): The [nouns] are [preposition] the [place].'
        ],
        rumus: [
          { label: 'Keberadaan', teks: 'There is + 1 benda   ·   There are + ≥ 2 benda (plural)' },
          { label: 'Preposisi inti', teks: 'in (dalam) · on (atas nempel) · under (bawah) · between (di antara 2)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih There Is vs There Are dan Preposisi',
        isi: ['Lengkapi kalimat tentang letak bola dan kucing di ruang kelas.'],
        poin: ['Periksa kata benda tepat setelah ruang kosong: tunggal atau jamak (-s).'],
        contohAnalog: {
          tanya: 'Lengkapi: "___ four colorful posters ___ the classroom wall." (There is / There are; in / on)',
          langkah: [
            'Perhatikan jumlah benda: "four colorful posters" berjumlah 4 (jamak) → gunakan "There are".',
            'Perhatikan posisi poster yang menempel pada permukaan dinding → gunakan "on".',
            'Gabungkan kedua jawaban menjadi kalimat lengkap.'
          ],
          hasil: 'There are four colorful posters on the classroom wall.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan On vs Above serta In vs On',
        isi: ['Kata "on" berarti menyentuh permukaan (termasuk dinding dan lantai), sedangkan "above" melayang di atas tanpa menyentuh.'],
        poin: [
          'Beberapa kata benda jamak tidak beraturan (irregular plural): child → children, mouse → mice, fish → fish, sheep → sheep.',
          'Gunakan "between" untuk di antara DUA benda, dan "among" untuk di tengah tiga benda atau lebih.'
        ]
      }
    ],
    ringkasCepat: [
      'Preposisi utama: in (di dalam), on (di atas permukaan), under (di bawah), beside (di samping), behind (di belakang), between (di antara dua).',
      'Pakai "There is" untuk satu benda dan "There are" untuk dua benda atau lebih.',
      'Perhatikan bentuk jamak tak beraturan seperti children, mice, dan fish.'
    ]
  },
  {
    id: 'bing-3-yesterday-future',
    mapel: 'bahasa-inggris',
    kelas: [5, 6],
    judul: 'Yesterday’s Story & Future Plans',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 3 },
    keywords: ['past simple', 'yesterday', 'last week', 'regular verb', 'irregular verb', 'future plan', 'going to', 'will'],
    sections: [
      {
        id: 'konsep',
        judul: 'Menceritakan Kejadian Kemarin dan Rencana Esok Hari',
        isi: [
          'Untuk menceritakan pengalaman yang sudah selesai di masa lampau (yesterday, last Sunday, two days ago), bahasa Inggris memakai Past Simple (Verb 2).',
          'Untuk menceritakan rencana masa depan (tomorrow, next weekend, tonight), kita menggunakan "will + V1" atau "am/is/are going to + V1".'
        ],
        poin: [
          'Regular verbs (beraturan) ditambah -ed: visited, cooked, cleaned, played, watched.',
          'Irregular verbs (tak beraturan) berubah bentuk: go → went, eat → ate, see → saw, buy → bought, take → took, make → made.',
          'Be going to biasanya dipakai untuk rencana yang sudah diputuskan sebelumnya; will untuk keputusan spontan atau janji.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Perbandingan Pola Masa Lalu vs Masa Depan',
        isi: ['Cek penanda waktu (time marker) untuk menentukan apakah perlu V2 atau will/going to + V1.'],
        poin: [
          'Lampau (+): S + V2 · (−): S + didn’t + V1 · (?): Did + S + V1?',
          'Masa depan (+): S + will + V1 atau S + am/is/are + going to + V1.'
        ],
        rumus: [
          { label: 'Past Simple', teks: 'Yesterday / Last week → V2 (positif) · did/didn’t + V1 (tanya/negatif)' },
          { label: 'Future Plan', teks: 'Tomorrow / Next week → will + V1  atau  am/is/are going to + V1' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Kalimat ke Bentuk Lampau dan Masa Depan',
        isi: ['Bandingkan dua kalimat tentang kegiatan berkebun kemarin dan besok.'],
        poin: ['Pastikan "going to" selalu didahului "to be" (am, is, atau are).'],
        contohAnalog: {
          tanya: 'Lengkapi kedua kalimat: (1) "Yesterday, Maya ___ (buy) three notebooks." (2) "Tomorrow, she is going to ___ (draw) a map."',
          langkah: [
            'Pada kalimat (1) ada penanda lampau "Yesterday" dan kalimatnya positif → ubah "buy" ke V2 tak beraturan yaitu "bought".',
            'Pada kalimat (2) ada "Tomorrow" dan "is going to" → setelah "going to" wajib memakai V1 yaitu "draw".',
            'Periksa hasil akhir keduanya.'
          ],
          hasil: '(1) bought, (2) draw.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Lupa "To Be" Sebelum Going To!',
        isi: ['Kesalahan yang sering muncul adalah menulis "I going to visit" tanpa "am".'],
        poin: [
          'Selalu lengkapi to be: I am going to ..., He/She is going to ..., You/We/They are going to ....',
          'Jangan menambahkan -ed pada irregular verb (salah: "goed", "buyed"; benar: "went", "bought").'
        ]
      }
    ],
    ringkasCepat: [
      'Past Simple (yesterday, last week, ago) memakai V2 pada kalimat positif dan did/didn’t + V1 pada tanya/negatif.',
      'Future plan (tomorrow, next week) memakai will + V1 atau am/is/are going to + V1.',
      'Hafalkan irregular verbs dasar: went, ate, saw, bought, made, took, gave, came.'
    ]
  },
  {
    id: 'bing-4-notices-directions-dialogues',
    mapel: 'bahasa-inggris',
    kelas: [4, 5, 6],
    judul: 'Reading Short Notices, Directions & Dialogues',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 4 },
    keywords: ['notice', 'caution', 'sign', 'directions', 'turn left', 'turn right', 'go straight', 'across from', 'dialogue'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Papan Pemberitahuan, Arah Jalan, dan Percakapan',
        isi: [
          'Notice atau sign adalah pemberitahuan singkat di tempat umum yang berisi imbauan, larangan, peringatan, atau informasi jadwal (misalnya "Keep Clean", "No Littering", "Wet Floor").',
          'Directions membantu kita bertanya dan memberi petunjuk arah menuju suatu tempat menggunakan frasa perintah singkat.'
        ],
        poin: [
          'Larangan: "No ..." atau "Do not ..." artinya pengunjung DILARANG melakukan hal tersebut.',
          'Peringatan: "Caution" / "Beware of ..." meminta pembaca berhati-hati.',
          'Frasa arah: go straight (jalan lurus), turn left (belok kiri), turn right (belok kanan), at the corner (di sudut jalan), across from / opposite (di seberang).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pola Bertanya dan Memberi Arah',
        isi: ['Mulai pertanyaan kepada orang lain dengan "Excuse me" agar sopan.'],
        poin: [
          'Bertanya arah: "Excuse me, how do I get to the post office?" atau "Where is the library?"',
          'Menjawab: "Go straight along Melati Street, then turn right. It is next to the bank."'
        ],
        rumus: [
          { label: 'Makna Notice', teks: 'No + V-ing / Do not + V1 = must not (dilarang) · Keep + Adj = harus dijaga' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Menafsirkan Makna Papan Pemberitahuan',
        isi: ['Tentukan arti tepat dari papan notice yang dipasang di pintu perpustakaan.'],
        poin: ['Hubungkan notice dengan lokasi dan tindakan yang boleh/tidak boleh dilakukan.'],
        contohAnalog: {
          tanya: 'Di dinding koridor terdapat papan bertuliskan "STAFF ONLY". Siapakah yang diperbolehkan masuk ke ruangan itu?',
          langkah: [
            'Pahami makna kata "staff" (pegawai/petugas) dan "only" (hanya).',
            'Artinya hanya pegawai atau petugas resmi yang boleh memasuki ruangan tersebut.',
            'Pengunjung atau siswa tidak diperbolehkan masuk tanpa izin.'
          ],
          hasil: 'Hanya pegawai atau petugas yang diperbolehkan masuk; pengunjung tidak boleh masuk.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Perhatikan Kata "Must Not" vs "Should"',
        isi: ['Pilihan jawaban soal notice sering menguji pemahaman makna larangan keras vs anjuran.'],
        poin: [
          '"No Entry" dan "Keep Out" berarti "Visitors must not enter" (dilarang masuk).',
          '"Across from" berarti di seberang jalan (berhadapan), sedangkan "next to" berarti tepat bersebelahan di sisi jalan yang sama.'
        ]
      }
    ],
    ringkasCepat: [
      'Notice singkat menyampaikan aturan (Keep Quiet), larangan (No Littering), peringatan (Wet Floor), atau jadwal.',
      'Arah penting: go straight, turn left, turn right, next to, between, across from.',
      'Selalu awali pertanyaan arah dengan "Excuse me" dan akhiri dengan "Thank you".'
    ]
  },
  {
    id: 'bing-5-descriptive-recount-procedure',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Descriptive, Recount & Procedure Texts',
    durasiMenit: 8,
    babRef: { mapel: 'bahasa-inggris', index: 5 },
    keywords: ['descriptive text', 'recount text', 'procedure text', 'generic structure', 'identification', 'orientation', 'imperative', 'past tense'],
    sections: [
      {
        id: 'konsep',
        judul: 'Membedakan Tujuan, Struktur, dan Ciri Bahasa Tiga Genre Teks',
        isi: [
          'Descriptive text menggambarkan satu orang, tempat, atau benda SPESIFIK secara rinci. Recount text menceritakan kembali pengalaman nyata di masa lalu secara kronologis. Procedure text menjelaskan langkah-langkah membuat atau mengoperasikan sesuatu.',
          'Mengenali struktur umum (generic structure) dan tense dominan membuatmu langsung tahu jenis teks sejak paragraf pertama.'
        ],
        poin: [
          'Descriptive: Identification → Description · Tujuan: to describe a specific ... · Bahasa: Simple Present + adjectives.',
          'Recount: Orientation → Events → Re-orientation · Tujuan: to retell past experiences · Bahasa: Simple Past (V2) + time connectives (first, then, finally).',
          'Procedure: Goal/Aim → Materials/Ingredients → Steps · Tujuan: to show how to make/operate ... · Bahasa: imperative verbs (cut, stir, press) + sequence words.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Matriks Cepat Tiga Genre Teks SMP',
        isi: ['Gunakan pasangan kata kunci Tujuan + Tense untuk mengklasifikasikan bacaan.'],
        poin: [
          'Ada kata "My favorite ..., My cat Milo, Borobudur Temple" + Present Tense → Descriptive.',
          'Ada "Last holiday, Yesterday, We went..." + Past Tense (V2) → Recount.',
          'Ada "How to ..., Ingredients, Steps, Pour, Mix" + Imperative → Procedure.'
        ],
        rumus: [
          { label: 'Descriptive', teks: 'Identification → Description  |  Simple Present + Adjectives' },
          { label: 'Recount', teks: 'Orientation → Events → Re-orientation  |  Simple Past (V2)' },
          { label: 'Procedure', teks: 'Goal → Materials → Steps  |  Imperative Verbs + Sequence Words' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Genre dan Tujuan Teks',
        isi: ['Tentukan jenis teks dari paragraf pembuka berikut.'],
        poin: ['Amati bentuk kata kerja ("visited", "saw", "felt") dan penanda waktu ("Last month").'],
        contohAnalog: {
          tanya: 'Sebuah bacaan dibuka dengan kalimat: "Last month, my robotics club joined a regional competition in Malang. First, we registered our robot at the main hall..." Jenis teks apakah ini dan apa tujuannya?',
          langkah: [
            'Temukan penanda waktu lampau ("Last month") dan kata kerja V2 ("joined", "registered").',
            'Teks menceritakan rangkaian pengalaman nyata secara berurutan (Orientation → Events), tanpa konflik dongeng.',
            'Simpulkan genre dan tujuannya: Recount text — to retell the writer’s past experience.'
          ],
          hasil: 'Recount text, dengan tujuan menceritakan kembali pengalaman lomba klub robotika di masa lalu (to retell past experiences).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Descriptive Text dan Report Text!',
        isi: ['Keduanya sama-sama memakai Simple Present Tense, tetapi ruang lingkup objeknya berbeda.'],
        poin: [
          'Descriptive membahas SATU objek khusus (contoh: "My Pet Cat, Snowy" atau "Prambanan Temple").',
          'Report membahas objek secara UMUM/ilmiah satu kelompok (contoh: "Cats" atau "Volcanoes").'
        ]
      }
    ],
    ringkasCepat: [
      'Descriptive (spesifik, Present Tense), Recount (pengalaman lalu, Past Tense), Procedure (langkah-langkah, Imperative).',
      'Cek struktur: Identification–Description, Orientation–Events–Reorientation, dan Goal–Materials–Steps.',
      'Bedakan Descriptive (satu objek spesifik) dengan Report (fakta umum satu kategori).'
    ]
  },
  {
    id: 'bing-6-narrative-report-passive',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Narrative, Report Texts & Passive Voice',
    durasiMenit: 8,
    babRef: { mapel: 'bahasa-inggris', index: 6 },
    keywords: ['narrative text', 'complication', 'resolution', 'moral value', 'report text', 'passive voice', 'be verb 3', 'past participle'],
    sections: [
      {
        id: 'konsep',
        judul: 'Teks Naratif, Teks Report Ilmiah, dan Kalimat Pasif',
        isi: [
          'Narrative text (dongeng, legenda, fabel) bertujuan menghibur pembaca sekaligus menyampaikan pesan moral (moral value) dengan alur Orientation → Complication (konflik) → Resolution (penyelesaian).',
          'Report text menyajikan informasi faktual umum tentang fenomena alam, hewan, atau teknologi (General Classification → Description) dan sering menggunakan Passive Voice untuk menekankan objek atau proses.'
        ],
        poin: [
          'Narrative memakai Past Tense, kata waktu dongeng ("Once upon a time"), dan memuat KONFLIK (berbeda dengan Recount yang hanya urutan pengalaman tanpa klimaks fiksi).',
          'Passive Voice selalu mengikuti pola inti: Subject (objek penerima aksi) + be + Verb 3 (past participle) + [by agent].',
          'Bentuk "be" menyesuaikan tense: Present Passive = am/is/are + V3; Past Passive = was/were + V3; Modal Passive = can/will/must + be + V3.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Rumus Transformasi Aktif → Pasif (Passive Voice)',
        isi: ['Tukarkan objek kalimat aktif menjadi subjek kalimat pasif, lalu cocokkan "be" dengan tense dan jumlah subjek baru.'],
        poin: [
          'Simple Present: S + am / is / are + V3 (Coffee is grown in highland areas).',
          'Simple Past: S + was / were + V3 (The bridge was built in 1998).',
          'Modal: S + can / will / should + be + V3 (Plastic waste can be recycled).'
        ],
        rumus: [
          { label: 'Inti Passive', teks: 'Subject + be (is/are/was/were/will be) + Verb 3' },
          { label: 'Narrative', teks: 'Orientation → Complication (konflik) → Resolution → (Coda/Moral)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Kalimat Aktif ke Passive Voice',
        isi: ['Ubah kalimat aktif Simple Past berikut menjadi bentuk pasif yang benar.'],
        poin: ['Tentukan objek kalimat aktif dan cek apakah tunggal atau jamak.'],
        contohAnalog: {
          tanya: 'Ubahlah ke bentuk Passive Voice: "The museum staff cleaned the ancient statues yesterday."',
          langkah: [
            'Pindahkan objek "The ancient statues" menjadi subjek di depan.',
            'Cek tense ("cleaned" + "yesterday" = Simple Past) dan jumlah subjek baru ("statues" = jamak) → pakai "were".',
            'Tambahkan V3 dari "clean" yaitu "cleaned", diikuti "by the museum staff yesterday".'
          ],
          hasil: 'The ancient statues were cleaned by the museum staff yesterday.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Cek Verb 3 Tak Beraturan pada Passive Voice!',
        isi: ['Passive Voice WAJIB memakai Verb 3 (past participle), BUKAN Verb 2!'],
        poin: [
          'Contoh V2 vs V3 yang sering keliru: wrote → written, broke → broken, spoke → spoken, ate → eaten, gave → given, took → taken.',
          'Salah: "The window was broke." → Benar: "The window was broken."'
        ]
      }
    ],
    ringkasCepat: [
      'Narrative (Orientation–Complication–Resolution) menghibur dan memuat konflik + moral value.',
      'Report (General Classification–Description) menyampaikan fakta ilmiah umum tentang satu kelas objek.',
      'Passive Voice selalu memakai pola: be (am/is/are/was/were/modal+be) + Verb 3.'
    ]
  },
  {
    id: 'ppkn-0-nilai-lambang-pancasila',
    mapel: 'pendidikan-pancasila',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Nilai & Lambang Pancasila Sehari-hari',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 0 },
    keywords: ['nilai pancasila', 'sila pertama', 'sila kedua', 'sila ketiga', 'sila keempat', 'sila kelima', 'bintang', 'rantai', 'beringin', 'padi kapas'],
    sections: [
      {
        id: 'konsep',
        judul: 'Lima Sila Pancasila dan Penerapannya Setiap Hari',
        isi: [
          'Pancasila adalah dasar negara dan pandangan hidup bangsa Indonesia. Kelima silanya bukan sekadar hafalan, melainkan pedoman sikap di rumah, sekolah, dan masyarakat.',
          'Setiap sila dilambangkan oleh simbol khusus pada perisai Garuda Pancasila yang maknanya erat dengan isi sila tersebut.'
        ],
        poin: [
          'Sila 1 (Bintang) — Ketuhanan: rajin beribadah, bersyukur, menghormati teman yang berbeda agama.',
          'Sila 2 (Rantai) — Kemanusiaan: peduli korban bencana, menjenguk teman sakit, bersikap santun tanpa membeda-bedakan.',
          'Sila 3 (Pohon Beringin) — Persatuan: cinta produk dalam negeri, bangga budaya bangsa, menjaga kerukunan.',
          'Sila 4 (Kepala Banteng) — Kerakyatan: bermusyawarah memilih ketua kelas, menghargai pendapat orang lain.',
          'Sila 5 (Padi dan Kapas) — Keadilan Sosial: hidup hemat, gemar menabung, membagi tugas secara adil, menghargai karya orang lain.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Kata Kunci Cepat Pembeda Sila 1 sampai Sila 5',
        isi: ['Cari inti tindakannya agar tidak tertukar antara Sila 2, Sila 3, dan Sila 5.'],
        poin: [
          'Ibadah / toleransi beragama → Sila 1.',
          'Empati / tolong-menolong kemanusiaan → Sila 2.',
          'Persatuan / bela negara / bangga budaya → Sila 3.',
          'Rapat / musyawarah / pemungutan suara → Sila 4.',
          'Keadilan / hemat / hak & kewajiban seimbang / menghargai hasil karya → Sila 5.'
        ],
        rumus: [
          { label: 'Peta 5 Sila', teks: '1 Iman · 2 Empati · 3 Persatuan · 4 Musyawarah · 5 Keadilan & Hemat' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengaitkan Sikap dengan Sila yang Tepat',
        isi: ['Tentukan sila Pancasila yang tercermin dari kebiasaan menabung dan berbagi adil.'],
        poin: ['Bedakan antara menolong orang kesusahan (Sila 2) dan bersikap hemat/adil (Sila 5).'],
        contohAnalog: {
          tanya: 'Farhan selalu menyisihkan sebagian uang sakunya untuk ditabung dan tidak bergaya hidup mewah. Sikap Farhan mencerminkan pengamalan sila keberapa?',
          langkah: [
            'Kenali inti perilaku: hidup hemat, tidak boros, dan tidak bergaya hidup mewah.',
            'Cocokkan dengan butir pengamalan Pancasila: hidup hemat dan keseimbangan kesejahteraan termasuk nilai Keadilan Sosial.',
            'Simpulkan: Sila ke-5 Pancasila (lambang Padi dan Kapas).'
          ],
          hasil: 'Sila ke-5 Pancasila (Keadilan Sosial bagi Seluruh Rakyat Indonesia).'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Pembeda Halus Sila 2 vs Sila 5',
        isi: ['Banyak siswa tertukar antara kedua sila ini saat membaca soal cerita.'],
        poin: [
          'Sila 2 fokus pada martabat manusia dan rasa iba/tolong-menolong (menjenguk teman sakit, menggalang bantuan bencana).',
          'Sila 5 fokus pada pemerataan, keadilan pembagian, kerja keras, hemat, dan menjaga fasilitas umum.'
        ]
      }
    ],
    ringkasCepat: [
      'Kelima sila Pancasila saling terhubung dan diterapkan dalam sikap nyata sehari-hari.',
      'Ingat kunci cepat: 1 Ibadah, 2 Kemanusiaan, 3 Persatuan, 4 Musyawarah, 5 Keadilan & Hemat.',
      'Pasangkan dengan tepat simbol perisai: Bintang, Rantai, Beringin, Banteng, Padi dan Kapas.'
    ]
  },
  {
    id: 'ppkn-1-hak-kewajiban-norma',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Hak, Kewajiban & Norma di Masyarakat',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 1 },
    keywords: ['hak', 'kewajiban', 'tanggung jawab', 'norma agama', 'norma kesusilaan', 'norma kesopanan', 'norma hukum'],
    sections: [
      {
        id: 'konsep',
        judul: 'Keseimbangan Hak, Kewajiban, dan Empat Norma Sosial',
        isi: [
          'Kewajiban adalah segala sesuatu yang harus kita laksanakan dengan penuh tanggung jawab, sedangkan hak adalah segala sesuatu yang layak kita terima. Keduanya harus berjalan seimbang: dahulukan kewajiban sebelum menuntut hak.',
          'Norma adalah aturan atau kaidah yang berlaku di masyarakat sebagai pedoman bertingkah laku agar tercipta ketertiban.'
        ],
        poin: [
          'Norma Agama: bersumber dari Tuhan/kitab suci (sanksi dosa/akhirat).',
          'Norma Kesusilaan: bersumber dari hati nurani manusia (sanksi rasa bersalah/menyesal).',
          'Norma Kesopanan: bersumber dari pergaulan/adat masyarakat (sanksi cemooh/dikucilkan).',
          'Norma Hukum: bersumber dari lembaga negara resmi (sanksi tegas: denda atau penjara).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Cara Mengenali Sumber dan Sanksi Empat Norma',
        isi: ['Lihat dari mana aturan itu berasal dan apa sanksinya bila dilanggar.'],
        poin: [
          'Ada denda, tilang, atau undang-undang → Norma Hukum.',
          'Terkait etika pergaulan (salam, cara makan, pakaian) → Norma Kesopanan.',
          'Terkait suara hati (jujur, tidak bohong meski tak ada yang melihat) → Norma Kesusilaan.'
        ],
        rumus: [
          { label: 'Keseimbangan', teks: 'Laksanakan Kewajiban dengan Tanggung Jawab → Terima Hak Secara Utuh' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Jenis Norma',
        isi: ['Tentukan norma yang diterapkan saat berkendara di jalan raya.'],
        poin: ['Cek apakah aturannya tertulis dalam undang-undang negara dan memiliki sanksi resmi.'],
        contohAnalog: {
          tanya: 'Pengendara sepeda motor wajib memakai helm SNI dan berhenti saat lampu lalu lintas menyala merah. Aturan ini termasuk norma apa?',
          langkah: [
            'Periksa sumber aturan: ditetapkan oleh negara dalam Undang-Undang Lalu Lintas.',
            'Periksa sifat sanksinya: memaksa dan tegas berupa tilang/denda oleh aparat penegak hukum.',
            'Norma yang bersumber dari negara dengan sanksi tegas adalah Norma Hukum.'
          ],
          hasil: 'Norma hukum.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menuntut Hak Sambil Mengabaikan Kewajiban',
        isi: ['Di kelas, hak mendapat nilai dan lingkungan bersih selalu berpasangan dengan kewajiban belajar dan menjaga kebersihan.'],
        poin: [
          'Norma kesopanan dapat berbeda antar daerah (misalnya tata cara menyapa), sedangkan norma hukum berlaku seragam bagi seluruh warga negara.'
        ]
      }
    ],
    ringkasCepat: [
      'Kewajiban harus dilaksanakan dengan tanggung jawab secara seimbang bersama pemenuhan hak.',
      'Empat norma masyarakat: agama, kesusilaan (hati nurani), kesopanan (pergaulan), dan hukum (negara).',
      'Norma hukum memiliki sanksi paling tegas dan bersifat memaksa secara tertulis.'
    ]
  },
  {
    id: 'ppkn-2-bhinneka-nusantara',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Bhinneka Tunggal Ika & Keragaman Nusantara',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 2 },
    labRef: 'sd-budaya',
    keywords: ['bhinneka tunggal ika', 'keragaman budaya', 'rumah adat', 'tarian daerah', 'alat musik tradisional', 'suku bangsa', 'toleransi'],
    sections: [
      {
        id: 'konsep',
        judul: 'Semboyan Pemersatu dan Kekayaan Budaya Daerah Indonesia',
        isi: [
          'Semboyan negara "Bhinneka Tunggal Ika" (diambil dari Kitab Sutasoma karya Mpu Tantular) bermakna berbeda-beda tetapi tetap satu jua.',
          'Indonesia terdiri atas ribuan pulau dengan ratusan suku bangsa, bahasa daerah, rumah adat, pakaian tradisional, tarian, lagu daerah, serta kuliner khas yang semuanya merupakan kekayaan nasional bersama.'
        ],
        poin: [
          'Contoh rumah adat: Rumah Gadang (Sumatera Barat), Joglo (Jawa Tengah/DIY), Rumah Betang (Kalimantan Tengah), Tongkonan (Sulawesi Selatan), Honai (Papua).',
          'Contoh tari & musik: Tari Saman (Aceh), Tari Kecak (Bali), Tari Piring (Sumatera Barat), Angklung (Jawa Barat), Sasando (NTT), Tifa (Papua/Maluku).',
          'Sikap tepat terhadap keragaman: bangga, saling menghormati, mau mempelajari budaya daerah lain, dan tidak merendahkan suku mana pun.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Pasangan Daerah dan Warisan Budayanya',
        isi: ['Kelompokkan warisan budaya menurut pulau besar agar lebih mudah diingat.'],
        poin: [
          'Sumatra: Rumah Gadang, Tari Piring (Sumbar), Tari Saman (Aceh), Tari Tor-Tor (Sumut).',
          'Jawa & Bali: Joglo, Wayang, Angklung (Jabar), Tari Pendet & Kecak (Bali).',
          'Kalimantan, Sulawesi, Papua: Rumah Betang, Tongkonan, Honai, Tifa.'
        ],
        rumus: [
          { label: 'Makna semboyan', teks: 'Bhinneka Tunggal Ika = Berbeda-beda Tetapi Tetap Satu Jua' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Melestarikan Budaya Daerah di Lingkungan Sekolah',
        isi: ['Pilih tindakan konkret pelajar SD untuk menjaga keragaman budaya Nusantara.'],
        poin: ['Pelestarian budaya dimulai dari rasa ingin tahu dan partisipasi aktif.'],
        contohAnalog: {
          tanya: 'Sekolah mengadakan festival budaya Nusantara dan temanmu menampilkan tari daerah asal pulau lain yang belum pernah kamu lihat. Sikap apa yang mencerminkan Bhinneka Tunggal Ika?',
          langkah: [
            'Ingat inti Bhinneka Tunggal Ika: menghargai perbedaan sebagai kekayaan bersama.',
            'Menonton penampilan dengan tertib, memberi tepuk tangan apresiasi, dan belajar mengenal makna tariannya.',
            'Tidak menertawakan kostum, musik, atau gerakan yang berbeda dari budaya daerah sendiri.'
          ],
          hasil: 'Menonton dengan penuh penghargaan, memberi apresiasi, dan ikut bangga terhadap budaya daerah lain.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Waspadai Sikap Sukuisme dan Fanatisme Sempit',
        isi: ['Menganggap budaya daerah sendiri paling hebat dan meremehkan daerah lain mengancam persatuan bangsa.'],
        poin: [
          'Jangan tertukar Rumah Gadang (Sumatera Barat, atap melengkung tanduk) dengan Tongkonan (Toraja, Sulawesi Selatan, atap seperti perahu).'
        ]
      }
    ],
    ringkasCepat: [
      'Bhinneka Tunggal Ika berasal dari Kitab Sutasoma dan berarti berbeda-beda tetapi tetap satu jua.',
      'Kenali ikon budaya Nusantara: Rumah Gadang, Joglo, Betang, Tongkonan, Honai, Saman, Angklung, Sasando, Tifa.',
      'Melestarikan dan menghormati budaya daerah lain memperkuat persatuan Indonesia.'
    ]
  },
  {
    id: 'ppkn-3-musyawarah-gotong-royong',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Musyawarah, Gotong Royong & Peduli Lingkungan',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 3 },
    keywords: ['musyawarah', 'mufakat', 'voting', 'gotong royong', 'kerja bakti', 'peduli lingkungan', '3r', 'daur ulang'],
    sections: [
      {
        id: 'konsep',
        judul: 'Pengambilan Keputusan Bersama dan Semangat Gotong Royong',
        isi: [
          'Musyawarah adalah pembahasan bersama untuk mencapai kesepakatan (mufakat) dalam menyelesaikan persoalan bersama, sesuai Sila ke-4 Pancasila. Jika mufakat benar-benar belum tercapai setelah diskusi, barulah dilakukan pemungutan suara terbanyak (voting).',
          'Gotong royong adalah ciri khas budaya kerja sama sukarela masyarakat Indonesia, termasuk dalam menjaga kebersihan dan kelestarian lingkungan sekitar.'
        ],
        poin: [
          'Etika musyawarah: angkat tangan sebelum berbicara, sampaikan pendapat sopan, tidak memotong ucapan orang lain, dan tidak memaksakan kehendak.',
          'Keputusan bersama wajib dilaksanakan dengan lapang dada oleh semua peserta, termasuk yang usulannya tidak terpilih.',
          'Peduli lingkungan: pilah sampah organik dan anorganik, hemat air dan listrik, serta terapkan prinsip 3R (Reduce, Reuse, Recycle).'
        ]
      },
      {
        id: 'rumus',
        judul: 'Urutan Keputusan Bersama & Prinsip 3R Lingkungan',
        isi: ['Utamakan mufakat sebelum voting, dan utamakan mengurangi sampah sejak awal.'],
        poin: [
          'Reduce (kurangi sampah sekali pakai, bawa botol minum sendiri).',
          'Reuse (gunakan kembali wadah/tas belanja berulang kali).',
          'Recycle (daur ulang kertas/botol bekas menjadi benda baru).'
        ],
        rumus: [
          { label: 'Keputusan bersama', teks: 'Diskusi Terbuka → Mufakat (Utama) → Voting (Jika Buntu) → Laksanakan Bersama' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Lapang Dada Pasca-Musyawarah',
        isi: ['Amati cara menyikapi hasil musyawarah kelas ketika pilihan mayoritas berbeda dari usulan kita.'],
        poin: ['Kepentingan bersama selalu berada di atas keinginan pribadi.'],
        contohAnalog: {
          tanya: 'Dalam musyawarah menentukan warna cat pot tanaman kelas, Dimas mengusulkan warna hijau, tetapi hasil mufakat memilih warna biru langit. Apa yang sebaiknya dilakukan Dimas?',
          langkah: [
            'Ingat prinsip musyawarah: keputusan bersama mengikat seluruh anggota.',
            'Terima hasil keputusan warna biru langit dengan lapang dada tanpa marah atau mogok bekerja.',
            'Ikut membantu mengecat pot kelas bersama teman-teman sesuai kesepakatan.'
          ],
          hasil: 'Menerima keputusan mufakat dengan lapang dada dan tetap berpartisipasi mengecat pot bersama.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Voting Bukan Pilihan Pertama dalam Musyawarah',
        isi: ['Dalam tradisi demokrasi Pancasila, dialog mencari titik temu (mufakat) selalu didahulukan sebelum pemungutan suara.'],
        poin: [
          'Jangan memaksakan pendapat walau merasa usulan sendiri paling bagus.',
          'Jangan meninggalkan kegiatan gotong royong hanya karena tidak diberi imbalan uang.'
        ]
      }
    ],
    ringkasCepat: [
      'Musyawarah mengutamakan mufakat; voting ditempuh hanya jika mufakat tidak tercapai.',
      'Semua peserta wajib melaksanakan keputusan bersama dengan penuh tanggung jawab.',
      'Gotong royong dan kebiasaan 3R (Reduce, Reuse, Recycle) menjaga lingkungan tetap bersih dan lestari.'
    ]
  },
  {
    id: 'ppkn-4-sejarah-pancasila-uud',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Sejarah Pancasila, Norma & UUD NRI 1945',
    durasiMenit: 8,
    babRef: { mapel: 'pendidikan-pancasila', index: 4 },
    keywords: ['bpupki', 'ppki', '1 juni 1945', 'piagam jakarta', '18 agustus 1945', 'uud 1945', 'pembukaan uud', 'norma'],
    sections: [
      {
        id: 'konsep',
        judul: 'Perumusan dan Penetapan Pancasila serta UUD NRI Tahun 1945',
        isi: [
          'Pancasila dirumuskan melalui sidang pertama BPUPKI (29 Mei–1 Juni 1945) yang menampilkan gagasan Moh. Yamin, Soepomo, dan Ir. Soekarno (1 Juni 1945, Hari Lahir Pancasila). Panitia Sembilan kemudian merumuskan Piagam Jakarta (22 Juni 1945).',
          'Pada 18 Agustus 1945, sehari setelah Proklamasi, PPKI secara resmi mengesahkan UUD NRI Tahun 1945 (beserta rumusan final Pancasila di alinea keempat Pembukaan), memilih Presiden dan Wakil Presiden, serta membentuk KNIP.'
        ],
        poin: [
          'Perubahan penting 18 Agustus 1945: kalimat tujuh kata pada sila pertama Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" demi menjaga persatuan seluruh bangsa Indonesia.',
          'Pembukaan UUD NRI 1945 terdiri atas 4 alinea yang memuat tujuan negara dan rumusan Pancasila, sehingga Pembukaan TIDAK diubah dalam amendemen.',
          'UUD NRI 1945 telah diamendemen sebanyak 4 kali (1999, 2000, 2001, dan 2002) pada bagian pasal-pasalnya.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Garis Waktu Bersejarah 1945',
        isi: ['Hafalkan 4 tanggal kunci perumusan hingga pengesahan dasar negara dan konstitusi.'],
        poin: [
          '29 Mei–1 Juni 1945: Sidang I BPUPKI (rumusan dasar negara; 1 Juni = Hari Lahir Pancasila).',
          '22 Juni 1945: Panitia Sembilan menyepakati Piagam Jakarta.',
          '10–17 Juli 1945: Sidang II BPUPKI (rancangan UUD).',
          '18 Agustus 1945: Sidang PPKI mengesahkan UUD NRI 1945 dan Pancasila final.'
        ],
        rumus: [
          { label: 'Kronologi 1945', teks: '1 Juni (Pidato Pancasila) → 22 Juni (Piagam Jakarta) → 17 Agu (Proklamasi) → 18 Agu (Pengesahan PPKI)' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Nilai Keteladanan Para Pendiri Bangsa',
        isi: ['Analisis sikap kenegarawanan dalam penyepakatan sila pertama tanggal 18 Agustus 1945.'],
        poin: ['Para pendiri bangsa mendahulukan keutuhan NKRI di atas kepentingan golongan.'],
        contohAnalog: {
          tanya: 'Nilai utama apakah yang ditunjukkan para tokoh PPKI ketika menyepakati perubahan rumusan sila pertama menjadi "Ketuhanan Yang Maha Esa" pada 18 Agustus 1945?',
          langkah: [
            'Ingat latar belakangnya: ada aspirasi dari wakil Indonesia bagian timur demi persatuan bangsa yang majemuk.',
            'Para tokoh bangsa bermusyawarah dengan lapang dada dan menerima perubahan tersebut dalam waktu singkat.',
            'Nilai yang menonjol: mengutamakan persatuan dan kesatuan bangsa serta sikap toleransi di atas kepentingan golongan.'
          ],
          hasil: 'Mengutamakan persatuan bangsa, musyawarah, dan toleransi di atas kepentingan golongan.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Tugas BPUPKI dan PPKI!',
        isi: ['BPUPKI bertugas MERUMUSKAN/MEMPERSIAPKAN, sedangkan PPKI bertugas MENGESAHKAN/MENETAPKAN.'],
        poin: [
          'Ketua BPUPKI adalah dr. K.R.T. Radjiman Wedyodiningrat; Ketua PPKI adalah Ir. Soekarno.',
          'Hari Lahir Pancasila diperingati 1 Juni, sedangkan pengesahan Pancasila sebagai dasar negara terjadi pada 18 Agustus 1945.'
        ]
      }
    ],
    ringkasCepat: [
      'BPUPKI merumuskan dasar negara dan rancangan UUD; PPKI mengesahkan UUD NRI 1945 dan Pancasila pada 18 Agustus 1945.',
      '1 Juni 1945 diperingati sebagai Hari Lahir Pancasila; 22 Juni 1945 lahir Piagam Jakarta.',
      'Pembukaan UUD NRI 1945 tidak diubah karena memuat dasar negara dan tujuan kemerdekaan.'
    ]
  },
  {
    id: 'ppkn-5-keberagaman-demokrasi-bela-negara',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Keberagaman, Demokrasi & Bela Negara',
    durasiMenit: 8,
    babRef: { mapel: 'pendidikan-pancasila', index: 5 },
    keywords: ['demokrasi pancasila', 'bela negara', 'pasal 27 ayat 3', 'sishankamrata', 'sara', 'integrasi nasional', 'wawasan nusantara'],
    sections: [
      {
        id: 'konsep',
        judul: 'Demokrasi Pancasila, Integrasi Nasional, dan Bela Negara',
        isi: [
          'Demokrasi Pancasila adalah pemerintahan dari rakyat, oleh rakyat, dan untuk rakyat yang berlandaskan nilai Ketuhanan, Kemanusiaan, Persatuan, Musyawarah Mufakat, dan Keadilan Sosial.',
          'Pasal 27 Ayat (3) UUD NRI Tahun 1945 menegaskan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, tidak hanya melalui militer, melainkan juga lewat pendidikan, prestasi, dan pengabdian profesi.'
        ],
        poin: [
          'Bentuk bela negara pelajar: belajar sungguh-sungguh, menaati hukum, menjaga kerukunan SARA, mencintai produk lokal, dan mengharumkan nama bangsa lewat prestasi.',
          'Sistem pertahanan Indonesia adalah Sishankamrata (Sistem Pertahanan dan Keamanan Rakyat Semesta): TNI/Polri sebagai komponen utama, warga negara sebagai komponen cadangan dan pendukung.',
          'Ancaman nonmiliter masa kini meliputi hoaks, perpecahan SARA, penyalahgunaan narkoba, dan krisis lingkungan.'
        ]
      },
      {
        id: 'rumus',
        judul: 'Landasan Konstitusi Bela Negara & Pilar Demokrasi',
        isi: ['Ingat dua pasal utama pertahanan dan pembelaan negara di UUD NRI 1945.'],
        poin: [
          'Pasal 27 Ayat (3): Hak dan kewajiban warga negara dalam upaya pembelaan negara.',
          'Pasal 30 Ayat (1) & (2): Hak dan kewajiban dalam usaha pertahanan dan keamanan negara melalui Sishankamrata.'
        ],
        rumus: [
          { label: 'Bela Negara', teks: 'Militer (TNI) + Nonmiliter (Pelajar, Profesi, Pengabdian Sosial) → Keutuhan NKRI' }
        ]
      },
      {
        id: 'contoh',
        judul: 'Contoh Wujud Bela Negara Nonmiliter bagi Siswa SMP',
        isi: ['Identifikasi kegiatan sehari-hari pelajar yang termasuk upaya pembelaan negara.'],
        poin: ['Bela negara tidak selalu mengangkat senjata; membangun mutu bangsa dan menjaga persatuan adalah bela negara nonmiliter.'],
        contohAnalog: {
          tanya: 'Seorang siswa SMP tekun belajar sains hingga memenangkan olimpiade internasional serta aktif menolak berita bohong di sekolah. Apakah tindakan itu termasuk bela negara?',
          langkah: [
            'Ingat cakupan bela negara menurut UU Pertahanan Negara: meliputi pendidikan kewarganegaraan, pengabdian sesuai profesi, dan prestasi mengharumkan bangsa.',
            'Belajar tekun dan berprestasi termasuk bela negara jalur nonmiliter sesuai peran pelajar.',
            'Menolak hoaks ikut melindungi ketahanan informasi dan persatuan masyarakat.'
          ],
          hasil: 'Ya, itu merupakan wujud nyata bela negara nonmiliter sesuai peran pelajar.'
        }
      },
      {
        id: 'hati-hati',
        judul: 'Bela Negara Bukan Hanya Tugas TNI dan Polri',
        isi: ['Kesalahan anggapan umum adalah menyerahkan sepenuhnya keutuhan bangsa kepada aparat keamanan.'],
        poin: [
          'TNI berperan di bidang pertahanan negara, Polri di bidang keamanan dan ketertiban masyarakat, sedangkan seluruh warga negara berperan aktif sesuai bidang masing-masing.',
          'Kebebasan berpendapat dalam demokrasi selalu dibatasi oleh hukum, etika, dan penghormatan terhadap hak orang lain.'
        ]
      }
    ],
    ringkasCepat: [
      'Demokrasi Pancasila memadukan kebebasan berpendapat dengan tanggung jawab, hukum, dan musyawarah mufakat.',
      'Pasal 27 Ayat (3) & Pasal 30 UUD NRI 1945 menjadi landasan hak dan kewajiban bela negara (Sishankamrata).',
      'Pelajar melaksanakan bela negara nonmiliter lewat belajar tekun, berprestasi, taat hukum, dan menjaga kerukunan.'
    ]
  }
];

if (typeof window !== 'undefined') {
  window.KokoModulData220 = MODUL_DATA_220;
}
