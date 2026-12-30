// Data terpadu v1.4-v1.8 dari paket Koko-Peta (7 dunia baru, 35 tujuan/temuan, 8 ucapan Koko, 95 soal tambahan, 9 lencana).
export const NEW_WORLDS = [
  ...upgradeWorlds,
  {
    "id": "prasejarah",
    "name": "Prasejarah",
    "costume": "Ahli Fosil",
    "title": "Langkah Raksasa",
    "desc": "Ketukan kayu dan nada rendah seperti jejak dinosaurus.",
    "light": "#ffba72",
    "dark": "#3b1a27",
    "buddy": "Dino",
    "cost": 12,
    "release": "1.5",
    "wilayah": "Lembah Telur Purba",
    "pengantar": "Dino mencari jalan pulang. Temukan lima petunjuk di lembah ini.",
    "penutup": "Dino sudah bertemu keluarganya di telaga!",
    "lencana": "Jejak Dino",
    "warnaJalur": "#ffbf67",
    "tinggiJalur": [
      37,
      68,
      27,
      63,
      36
    ],
    "routeKind": "fossil",
    "icon": "fossil",
    "stops": [
      {
        "id": "angka",
        "judul": "Sarang Bintik",
        "aset": "prasejarah-angka.webp",
        "latihan": "BK-JELAJAH-PRASEJARAH-ANGKA",
        "mapel": "Matematika",
        "misi": "Hitung telur yang belum menetas.",
        "temuan": "Cangkang bintik"
      },
      {
        "id": "kata",
        "judul": "Gua Gema",
        "aset": "prasejarah-kata.webp",
        "latihan": "BK-JELAJAH-PRASEJARAH-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Panggil Dino dari mulut gua.",
        "temuan": "Cap tangan"
      },
      {
        "id": "explorer",
        "judul": "Air Terjun Giok",
        "aset": "prasejarah-explorer.webp",
        "latihan": "BK-JELAJAH-PRASEJARAH-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Pahami pesan dari seberang air.",
        "temuan": "Tetes giok"
      },
      {
        "id": "sains",
        "judul": "Tapak Raksasa",
        "aset": "prasejarah-sains.webp",
        "latihan": "BK-JELAJAH-PRASEJARAH-SAINS",
        "mapel": "Sains",
        "misi": "Baca jejak di tanah liat.",
        "temuan": "Fosil tapak"
      },
      {
        "id": "harmoni",
        "judul": "Telaga Tanduk",
        "aset": "prasejarah-harmoni.webp",
        "latihan": "BK-JELAJAH-PRASEJARAH-HARMONI",
        "mapel": "Pancasila",
        "misi": "Bantu dua kawanan minum bersama.",
        "temuan": "Tanduk kembar"
      }
    ]
  },
  {
    "id": "pertanian",
    "name": "Pertanian",
    "costume": "Petani Koko",
    "title": "Kebun Bernyanyi",
    "desc": "Kicau pagi, petikan gitar, dan siulan di antara tanaman.",
    "light": "#e1f78f",
    "dark": "#1e422d",
    "buddy": "Pipi",
    "cost": 12,
    "release": "1.5",
    "wilayah": "Festival Panen Pipi",
    "pengantar": "Pipi perlu bantuan menyiapkan pesta panen sebelum sore.",
    "penutup": "Panen siap dibagikan. Terima kasih sudah membantu Pipi!",
    "lencana": "Pita Panen",
    "warnaJalur": "#f5df7e",
    "tinggiJalur": [
      58,
      30,
      60,
      26,
      59
    ],
    "routeKind": "field",
    "icon": "sprout",
    "stops": [
      {
        "id": "angka",
        "judul": "Kincir Emas",
        "aset": "pertanian-angka.webp",
        "latihan": "BK-JELAJAH-PERTANIAN-ANGKA",
        "mapel": "Matematika",
        "misi": "Isi semua karung dengan hasil gilingan.",
        "temuan": "Biji gandum"
      },
      {
        "id": "kata",
        "judul": "Pohon Pendongeng",
        "aset": "pertanian-kata.webp",
        "latihan": "BK-JELAJAH-PERTANIAN-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Temukan kata yang hilang dari cerita pohon apel.",
        "temuan": "Apel cerita"
      },
      {
        "id": "explorer",
        "judul": "Pasar Pelangi",
        "aset": "pertanian-explorer.webp",
        "latihan": "BK-JELAJAH-PERTANIAN-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Layani pembeli pertama hari ini.",
        "temuan": "Keranjang anyam"
      },
      {
        "id": "sains",
        "judul": "Rumah Embun",
        "aset": "pertanian-sains.webp",
        "latihan": "BK-JELAJAH-PERTANIAN-SAINS",
        "mapel": "Sains",
        "misi": "Selidiki titik air di kaca rumah bibit.",
        "temuan": "Tunas kaca"
      },
      {
        "id": "harmoni",
        "judul": "Titian Bebek",
        "aset": "pertanian-harmoni.webp",
        "latihan": "BK-JELAJAH-PERTANIAN-HARMONI",
        "mapel": "Pancasila",
        "misi": "Buka jalan bagi rombongan anak bebek.",
        "temuan": "Bulu kuning"
      }
    ]
  },
  {
    "id": "bajak",
    "name": "Bajak Laut",
    "costume": "Kapten Koko",
    "title": "Ombak dan Layar",
    "desc": "Akordeon dan ketukan ringan mengiringi kapal mencari harta.",
    "light": "#66f1f7",
    "dark": "#062f53",
    "buddy": "Ara",
    "cost": 15,
    "release": "1.5",
    "wilayah": "Rahasia Teluk Kompas",
    "pengantar": "Ara kehilangan arah. Ikuti petunjuk dari pantai sampai dermaga.",
    "penutup": "Semua layar sudah kembali ke dermaga. Ara menemukan rute pulang!",
    "lencana": "Kompas Ara",
    "warnaJalur": "#63e9f2",
    "tinggiJalur": [
      63,
      30,
      55,
      24,
      60
    ],
    "routeKind": "tide",
    "icon": "compass",
    "stops": [
      {
        "id": "angka",
        "judul": "Peti Ombak",
        "aset": "bajak-angka.webp",
        "latihan": "BK-JELAJAH-BAJAK-ANGKA",
        "mapel": "Matematika",
        "misi": "Bagikan koin dari peti yang terdampar.",
        "temuan": "Koin kerang"
      },
      {
        "id": "kata",
        "judul": "Pos Botol",
        "aset": "bajak-kata.webp",
        "latihan": "BK-JELAJAH-BAJAK-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Baca pesan rahasia dari dalam botol.",
        "temuan": "Gulungan peta"
      },
      {
        "id": "explorer",
        "judul": "Mercusuar Rubi",
        "aset": "bajak-explorer.webp",
        "latihan": "BK-JELAJAH-BAJAK-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Terjemahkan aba-aba penjaga suar.",
        "temuan": "Lensa rubi"
      },
      {
        "id": "sains",
        "judul": "Layar Ungu",
        "aset": "bajak-sains.webp",
        "latihan": "BK-JELAJAH-BAJAK-SAINS",
        "mapel": "Sains",
        "misi": "Bantu kapal meninggalkan teluk.",
        "temuan": "Pita angin"
      },
      {
        "id": "harmoni",
        "judul": "Dermaga Kembar",
        "aset": "bajak-harmoni.webp",
        "latihan": "BK-JELAJAH-BAJAK-HARMONI",
        "mapel": "Pancasila",
        "misi": "Atur dua perahu yang ingin merapat.",
        "temuan": "Simpul pelaut"
      }
    ]
  },
  {
    "id": "robotika",
    "name": "Robotika",
    "costume": "Teknisi Robot",
    "title": "Sirkuit Ceria",
    "desc": "Bass lentur, bunyi klik, dan nada pendek seperti sapaan robot.",
    "light": "#6beedb",
    "dark": "#062347",
    "buddy": "Bip",
    "cost": 15,
    "release": "1.6",
    "wilayah": "Kota Daya Bip",
    "pengantar": "Lampu kota padam. Bantu Bip menelusuri lima titik perbaikan.",
    "penutup": "Jaringan pulih. Lampu Kota Daya menyala lagi!",
    "lencana": "Baterai Bip",
    "warnaJalur": "#70fae3",
    "tinggiJalur": [
      30,
      65,
      30,
      65,
      30
    ],
    "routeKind": "wire",
    "icon": "cpu",
    "stops": [
      {
        "id": "angka",
        "judul": "Pabrik Gerigi",
        "aset": "robotika-angka.webp",
        "latihan": "BK-JELAJAH-ROBOTIKA-ANGKA",
        "mapel": "Matematika",
        "misi": "Lengkapi susunan roda gigi.",
        "temuan": "Gerigi emas"
      },
      {
        "id": "kata",
        "judul": "Radio Kresek",
        "aset": "robotika-kata.webp",
        "latihan": "BK-JELAJAH-ROBOTIKA-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Susun pesan darurat yang jelas.",
        "temuan": "Antena merah"
      },
      {
        "id": "explorer",
        "judul": "Hanggar Lebah",
        "aset": "robotika-explorer.webp",
        "latihan": "BK-JELAJAH-ROBOTIKA-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Arahkan drone kuning ke tempat mendarat.",
        "temuan": "Baling-baling"
      },
      {
        "id": "sains",
        "judul": "Inti Kilat",
        "aset": "robotika-sains.webp",
        "latihan": "BK-JELAJAH-ROBOTIKA-SAINS",
        "mapel": "Sains",
        "misi": "Cari penyebab lampu tidak menyala.",
        "temuan": "Sel daya"
      },
      {
        "id": "harmoni",
        "judul": "Bengkel Rukun",
        "aset": "robotika-harmoni.webp",
        "latihan": "BK-JELAJAH-ROBOTIKA-HARMONI",
        "mapel": "Pancasila",
        "misi": "Bagi pekerjaan memperbaiki Bip.",
        "temuan": "Kunci sahabat"
      }
    ]
  },
  {
    "id": "kerajaan",
    "name": "Kerajaan",
    "costume": "Kesatria Koko",
    "title": "Pesta Lentera",
    "desc": "Petikan harpa dan tiupan lembut di taman istana.",
    "light": "#ffbbf6",
    "dark": "#371858",
    "buddy": "Lumi",
    "cost": 18,
    "release": "1.6",
    "wilayah": "Negeri Bulan Perak",
    "pengantar": "Lumi menyiapkan jamuan bulan purnama. Bantu ia mengundang para tamu.",
    "penutup": "Jamuan dimulai. Semua tamu mendapat tempat di meja bundar!",
    "lencana": "Mahkota Lumi",
    "warnaJalur": "#f8c4ff",
    "tinggiJalur": [
      52,
      23,
      55,
      68,
      30
    ],
    "routeKind": "royal",
    "icon": "crown",
    "stops": [
      {
        "id": "angka",
        "judul": "Menara Dentang",
        "aset": "kerajaan-angka.webp",
        "latihan": "BK-JELAJAH-KERAJAAN-ANGKA",
        "mapel": "Matematika",
        "misi": "Cari tahu kapan pesta dimulai.",
        "temuan": "Jarum jam"
      },
      {
        "id": "kata",
        "judul": "Teater Beludru",
        "aset": "kerajaan-kata.webp",
        "latihan": "BK-JELAJAH-KERAJAAN-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Temukan tokoh utama cerita boneka.",
        "temuan": "Tirai merah"
      },
      {
        "id": "explorer",
        "judul": "Gerbang Naga",
        "aset": "kerajaan-explorer.webp",
        "latihan": "BK-JELAJAH-KERAJAAN-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Pahami kata sandi penjaga istana.",
        "temuan": "Sisik zamrud"
      },
      {
        "id": "sains",
        "judul": "Danau Cermin",
        "aset": "kerajaan-sains.webp",
        "latihan": "BK-JELAJAH-KERAJAAN-SAINS",
        "mapel": "Sains",
        "misi": "Cari tahu mengapa tampak dua bulan.",
        "temuan": "Batu rembulan"
      },
      {
        "id": "harmoni",
        "judul": "Meja Bundar",
        "aset": "kerajaan-harmoni.webp",
        "latihan": "BK-JELAJAH-KERAJAAN-HARMONI",
        "mapel": "Pancasila",
        "misi": "Bantu para tamu memilih acara.",
        "temuan": "Segel perak"
      }
    ]
  },
  {
    "id": "transportasi",
    "name": "Transportasi",
    "costume": "Masinis Koko",
    "title": "Kereta Senja",
    "desc": "Irama roda kereta dan melodi ringan menemani perjalanan.",
    "light": "#ffb36d",
    "dark": "#142b4a",
    "buddy": "Tutu",
    "cost": 18,
    "release": "1.6",
    "wilayah": "Lintas Negeri Tutu",
    "pengantar": "Tutu membawa kiriman yang harus berpindah kendaraan lima kali.",
    "penutup": "Kiriman Tutu tiba di seberang teluk tepat waktu!",
    "lencana": "Tiket Tutu",
    "warnaJalur": "#ffcc7c",
    "tinggiJalur": [
      63,
      44,
      23,
      45,
      65
    ],
    "routeKind": "rail",
    "icon": "train",
    "stops": [
      {
        "id": "angka",
        "judul": "Peron Uap",
        "aset": "transportasi-angka.webp",
        "latihan": "BK-JELAJAH-TRANSPORTASI-ANGKA",
        "mapel": "Matematika",
        "misi": "Hitung waktu perjalanan kereta.",
        "temuan": "Karcis uap"
      },
      {
        "id": "kata",
        "judul": "Halte Pelangi",
        "aset": "transportasi-kata.webp",
        "latihan": "BK-JELAJAH-TRANSPORTASI-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Baca pengumuman sopir bus.",
        "temuan": "Pita halte"
      },
      {
        "id": "explorer",
        "judul": "Bandara Awan",
        "aset": "transportasi-explorer.webp",
        "latihan": "BK-JELAJAH-TRANSPORTASI-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Baca petunjuk menuju pesawat.",
        "temuan": "Sayap awan"
      },
      {
        "id": "sains",
        "judul": "Rel Kilat",
        "aset": "transportasi-sains.webp",
        "latihan": "BK-JELAJAH-TRANSPORTASI-SAINS",
        "mapel": "Sains",
        "misi": "Selidiki rahasia kereta magnet.",
        "temuan": "Magnet biru"
      },
      {
        "id": "harmoni",
        "judul": "Feri Jingga",
        "aset": "transportasi-harmoni.webp",
        "latihan": "BK-JELAJAH-TRANSPORTASI-HARMONI",
        "mapel": "Pancasila",
        "misi": "Bantu penumpang berganti kapal.",
        "temuan": "Pelampung jingga"
      }
    ]
  },
  {
    "id": "laboratorium",
    "name": "Laboratorium",
    "costume": "Ilmuwan Koko",
    "title": "Rahasia Tabung",
    "desc": "Nada kaca dan gelembung kecil mengajakmu mengamati pola.",
    "light": "#80f6de",
    "dark": "#202059",
    "buddy": "Titik",
    "cost": 20,
    "release": "1.6",
    "wilayah": "Akademi Penemu Titik",
    "pengantar": "Titik mengumpulkan bukti untuk membuka pameran penemuan.",
    "penutup": "Lima catatan percobaan terkumpul. Pameran Titik siap dibuka!",
    "lencana": "Medali Titik",
    "warnaJalur": "#9affde",
    "tinggiJalur": [
      35,
      65,
      23,
      65,
      35
    ],
    "routeKind": "lab",
    "icon": "flask-conical",
    "stops": [
      {
        "id": "angka",
        "judul": "Neraca Ajaib",
        "aset": "laboratorium-angka.webp",
        "latihan": "BK-JELAJAH-LABORATORIUM-ANGKA",
        "mapel": "Matematika",
        "misi": "Buat kedua sisi neraca seimbang.",
        "temuan": "Anak timbangan"
      },
      {
        "id": "kata",
        "judul": "Mesin Catat",
        "aset": "laboratorium-kata.webp",
        "latihan": "BK-JELAJAH-LABORATORIUM-KATA",
        "mapel": "Bahasa Indonesia",
        "misi": "Ketik hasil pengamatan yang tepat.",
        "temuan": "Pita ketik"
      },
      {
        "id": "explorer",
        "judul": "Kubah Bintang",
        "aset": "laboratorium-explorer.webp",
        "latihan": "BK-JELAJAH-LABORATORIUM-EXPLORER",
        "mapel": "Bahasa Inggris",
        "misi": "Baca petunjuk dari pengamat langit.",
        "temuan": "Lensa malam"
      },
      {
        "id": "sains",
        "judul": "Lab Es Lumer",
        "aset": "laboratorium-sains.webp",
        "latihan": "BK-JELAJAH-LABORATORIUM-SAINS",
        "mapel": "Sains",
        "misi": "Amati es saat menerima panas.",
        "temuan": "Tetes kristal"
      },
      {
        "id": "harmoni",
        "judul": "Studio Warna",
        "aset": "laboratorium-harmoni.webp",
        "latihan": "BK-JELAJAH-LABORATORIUM-HARMONI",
        "mapel": "Pancasila",
        "misi": "Sepakati cara membandingkan hasil kelompok.",
        "temuan": "Palet sahabat"
      }
    ]
  }
];

export const KOKO_VOICES = [
  {
    "id": "salam",
    "src": "suara-salam.mp3",
    "teks": "Hai, aku Koko! Yuk, pilih dunia kita!",
    "durasi": 4.088,
    "lufs_dbtp": [
      -15.01,
      -2.37
    ]
  },
  {
    "id": "hitung",
    "src": "suara-hitung.mp3",
    "teks": "Ayo, kita hitung bersama!",
    "durasi": 3.984,
    "lufs_dbtp": [
      -16.3,
      -2.12
    ]
  },
  {
    "id": "coba",
    "src": "suara-coba.mp3",
    "teks": "Coba lihat lagi, pelan-pelan, ya.",
    "durasi": 3.984,
    "lufs_dbtp": [
      -15.33,
      -3.98
    ]
  },
  {
    "id": "tepat",
    "src": "suara-tepat.mp3",
    "teks": "Tepat sekali! Kamu hebat!",
    "durasi": 3.984,
    "lufs_dbtp": [
      -17.1,
      -5.08
    ]
  },
  {
    "id": "bintang",
    "src": "suara-bintang.mp3",
    "teks": "Asyik! Kita dapat bintang!",
    "durasi": 3.984,
    "lufs_dbtp": [
      -15.01,
      -2.88
    ]
  },
  {
    "id": "irama",
    "src": "suara-irama.mp3",
    "teks": "Dengar dulu, lalu ikuti iramanya.",
    "durasi": 3.984,
    "lufs_dbtp": [
      -17.29,
      -3.84
    ]
  },
  {
    "id": "kostum",
    "src": "suara-kostum.mp3",
    "teks": "Kostum baru! Siap berpetualang?",
    "durasi": 3.984,
    "lufs_dbtp": [
      -16.68,
      -3
    ]
  },
  {
    "id": "dadah",
    "src": "suara-dadah.mp3",
    "teks": "Sampai jumpa!",
    "durasi": 1.753,
    "lufs_dbtp": [
      -19.02,
      -2.46
    ]
  }
];

export const CODEX_AUDIO_QUIZ = [
  {
    "id": "BK-AUDIO-ORBIT-1",
    "tema": "orbit",
    "level": "Awal",
    "stimulus": {
      "objek": "bintang",
      "awal": 2,
      "tambah": 3
    },
    "tanya": "Ada berapa bintang semuanya?",
    "opsi": [
      "4",
      "5",
      "6"
    ],
    "kunci": "5",
    "hint": "Hitung 2 bintang dulu, lalu tambahkan 3 lagi.",
    "langkah": [
      "Hitung 2 bintang dulu, lalu tambahkan 3 lagi.",
      "Jawaban yang tepat adalah 5."
    ]
  },
  {
    "id": "BK-AUDIO-ORBIT-2",
    "tema": "orbit",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Dua roket membawa tiga penjelajah per roket. Berapa penjelajah semuanya?",
    "opsi": [
      "5",
      "6",
      "8"
    ],
    "kunci": "6",
    "hint": "Dua kelompok berisi tiga orang. Hitung 3 + 3.",
    "langkah": [
      "Dua kelompok berisi tiga orang. Hitung 3 + 3.",
      "Jawaban yang tepat adalah 6."
    ]
  },
  {
    "id": "BK-AUDIO-ORBIT-3",
    "tema": "orbit",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Kapsul menempuh 180 km dalam 3 jam. Berapa kecepatan rata-ratanya?",
    "opsi": [
      "60 km/jam",
      "90 km/jam",
      "540 km/jam"
    ],
    "kunci": "60 km/jam",
    "hint": "Bagi jarak dengan waktu tempuh, yaitu 180 dibagi 3.",
    "langkah": [
      "Bagi jarak dengan waktu tempuh, yaitu 180 dibagi 3.",
      "Jawaban yang tepat adalah 60 km/jam."
    ]
  },
  {
    "id": "BK-AUDIO-LAUT-1",
    "tema": "laut",
    "level": "Awal",
    "stimulus": {
      "objek": "gelembung",
      "awal": 3,
      "tambah": 1
    },
    "tanya": "Ada berapa gelembung semuanya?",
    "opsi": [
      "4",
      "5",
      "3"
    ],
    "kunci": "4",
    "hint": "Hitung 3 gelembung dulu, lalu tambahkan 1 lagi.",
    "langkah": [
      "Hitung 3 gelembung dulu, lalu tambahkan 1 lagi.",
      "Jawaban yang tepat adalah 4."
    ]
  },
  {
    "id": "BK-AUDIO-LAUT-2",
    "tema": "laut",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Ada 12 mutiara. Seperempatnya berwarna merah. Berapa mutiara merah?",
    "opsi": [
      "4",
      "6",
      "3"
    ],
    "kunci": "3",
    "hint": "Bagi 12 mutiara ke dalam 4 kelompok yang sama banyak.",
    "langkah": [
      "Bagi 12 mutiara ke dalam 4 kelompok yang sama banyak.",
      "Jawaban yang tepat adalah 3."
    ]
  },
  {
    "id": "BK-AUDIO-LAUT-3",
    "tema": "laut",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Dari 40 gelembung, 30% pecah. Berapa yang masih utuh?",
    "opsi": [
      "12",
      "28",
      "30"
    ],
    "kunci": "28",
    "hint": "Yang masih utuh 70% dari 40. Hitung 7 kali 4.",
    "langkah": [
      "Yang masih utuh 70% dari 40. Hitung 7 kali 4.",
      "Jawaban yang tepat adalah 28."
    ]
  },
  {
    "id": "BK-AUDIO-RIMBA-1",
    "tema": "rimba",
    "level": "Awal",
    "stimulus": {
      "objek": "daun",
      "awal": 1,
      "tambah": 2
    },
    "tanya": "Ada berapa daun semuanya?",
    "opsi": [
      "4",
      "2",
      "3"
    ],
    "kunci": "3",
    "hint": "Hitung 1 daun dulu, lalu tambahkan 2 lagi.",
    "langkah": [
      "Hitung 1 daun dulu, lalu tambahkan 2 lagi.",
      "Jawaban yang tepat adalah 3."
    ]
  },
  {
    "id": "BK-AUDIO-RIMBA-2",
    "tema": "rimba",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Koko melihat 3 kupu-kupu pada pagi hari dan 5 pada sore hari. Kapan lebih banyak?",
    "opsi": [
      "Pagi",
      "Sore",
      "Sama"
    ],
    "kunci": "Sore",
    "hint": "Bandingkan 3 dan 5. Lima lebih banyak daripada tiga.",
    "langkah": [
      "Bandingkan 3 dan 5. Lima lebih banyak daripada tiga.",
      "Jawaban yang tepat adalah Sore."
    ]
  },
  {
    "id": "BK-AUDIO-RIMBA-3",
    "tema": "rimba",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Tinggi bibit selama tiga pekan adalah 4, 7, dan 10 cm. Jika polanya tetap, berapa pada pekan kelima?",
    "opsi": [
      "12 cm",
      "13 cm",
      "16 cm"
    ],
    "kunci": "16 cm",
    "hint": "Tambah 3 cm setiap pekan. Pekan keempat 13 cm dan kelima 16 cm.",
    "langkah": [
      "Tambah 3 cm setiap pekan. Pekan keempat 13 cm dan kelima 16 cm.",
      "Jawaban yang tepat adalah 16 cm."
    ]
  },
  {
    "id": "BK-AUDIO-ES-1",
    "tema": "es",
    "level": "Awal",
    "stimulus": {
      "objek": "kristal",
      "awal": 4,
      "tambah": 2
    },
    "tanya": "Ada berapa kristal semuanya?",
    "opsi": [
      "5",
      "6",
      "7"
    ],
    "kunci": "6",
    "hint": "Hitung 4 kristal dulu, lalu tambahkan 2 lagi.",
    "langkah": [
      "Hitung 4 kristal dulu, lalu tambahkan 2 lagi.",
      "Jawaban yang tepat adalah 6."
    ]
  },
  {
    "id": "BK-AUDIO-ES-2",
    "tema": "es",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Jarum panjang jam menunjuk 6, jarum pendek di antara 8 dan 9. Pukul berapa pada pagi hari?",
    "opsi": [
      "08.30",
      "06.08",
      "09.30"
    ],
    "kunci": "08.30",
    "hint": "Jarum panjang di angka 6 berarti 30 menit setelah pukul delapan.",
    "langkah": [
      "Jarum panjang di angka 6 berarti 30 menit setelah pukul delapan.",
      "Jawaban yang tepat adalah 08.30."
    ]
  },
  {
    "id": "BK-AUDIO-ES-3",
    "tema": "es",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Suhu awal −5 °C, lalu naik 8 °C dan turun 2 °C. Berapa suhu akhirnya?",
    "opsi": [
      "−15 °C",
      "1 °C",
      "5 °C"
    ],
    "kunci": "1 °C",
    "hint": "Mulai dari −5, maju 8 menjadi 3, lalu mundur 2 menjadi 1.",
    "langkah": [
      "Mulai dari −5, maju 8 menjadi 3, lalu mundur 2 menjadi 1.",
      "Jawaban yang tepat adalah 1 °C."
    ]
  },
  {
    "id": "BK-AUDIO-SURYA-1",
    "tema": "surya",
    "level": "Awal",
    "stimulus": {
      "objek": "mentari",
      "awal": 2,
      "tambah": 2
    },
    "tanya": "Ada berapa mentari semuanya?",
    "opsi": [
      "4",
      "5",
      "3"
    ],
    "kunci": "4",
    "hint": "Hitung 2 mentari dulu, lalu tambahkan 2 lagi.",
    "langkah": [
      "Hitung 2 mentari dulu, lalu tambahkan 2 lagi.",
      "Jawaban yang tepat adalah 4."
    ]
  },
  {
    "id": "BK-AUDIO-SURYA-2",
    "tema": "surya",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Di kebun surya ada 5 baris panel. Setiap baris berisi 4 panel. Berapa jumlah panel?",
    "opsi": [
      "9",
      "16",
      "20"
    ],
    "kunci": "20",
    "hint": "Jumlahkan 4 sebanyak 5 kali.",
    "langkah": [
      "Jumlahkan 4 sebanyak 5 kali.",
      "Jawaban yang tepat adalah 20."
    ]
  },
  {
    "id": "BK-AUDIO-SURYA-3",
    "tema": "surya",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Panjang bayangan dua tiang berbanding 2 banding 3. Jika bayangan pendek 6 m, berapa yang panjang?",
    "opsi": [
      "9 m",
      "8 m",
      "12 m"
    ],
    "kunci": "9 m",
    "hint": "Dua bagian setara dengan 6 m. Satu bagian 3 m, jadi tiga bagian 9 m.",
    "langkah": [
      "Dua bagian setara dengan 6 m. Satu bagian 3 m, jadi tiga bagian 9 m.",
      "Jawaban yang tepat adalah 9 m."
    ]
  },
  {
    "id": "BK-AUDIO-NUSANTARA-1",
    "tema": "nusantara",
    "level": "Awal",
    "stimulus": {
      "objek": "angklung",
      "awal": 2,
      "tambah": 1
    },
    "tanya": "Ada berapa angklung semuanya?",
    "opsi": [
      "4",
      "2",
      "3"
    ],
    "kunci": "3",
    "hint": "Hitung 2 angklung dulu, lalu tambahkan 1 lagi.",
    "langkah": [
      "Hitung 2 angklung dulu, lalu tambahkan 1 lagi.",
      "Jawaban yang tepat adalah 3."
    ]
  },
  {
    "id": "BK-AUDIO-NUSANTARA-2",
    "tema": "nusantara",
    "level": "Dasar",
    "stimulus": null,
    "tanya": "Pola ketukan Koko adalah pelan, pelan, kuat. Apa ketukan keenam jika pola diulang?",
    "opsi": [
      "Pelan",
      "Kuat",
      "Diam"
    ],
    "kunci": "Kuat",
    "hint": "Ketukan ketiga dan keenam sama-sama menutup satu pola.",
    "langkah": [
      "Ketukan ketiga dan keenam sama-sama menutup satu pola.",
      "Jawaban yang tepat adalah Kuat."
    ]
  },
  {
    "id": "BK-AUDIO-NUSANTARA-3",
    "tema": "nusantara",
    "level": "Lanjut",
    "stimulus": null,
    "tanya": "Koko mengetuk setiap 4 detik, Rara setiap 6 detik. Jika mulai bersama, kapan mereka kembali bersamaan?",
    "opsi": [
      "10 detik",
      "24 detik",
      "12 detik"
    ],
    "kunci": "12 detik",
    "hint": "Kelipatan 4 adalah 4, 8, 12. Kelipatan 6 adalah 6, 12. Pertama bertemu di 12.",
    "langkah": [
      "Kelipatan 4 adalah 4, 8, 12. Kelipatan 6 adalah 6, 12. Pertama bertemu di 12.",
      "Jawaban yang tepat adalah 12 detik."
    ]
  }
];

export const CODEX_MAP_QUIZ = [
  {
    "id": "BK-PETA-ORBIT-ANGKA",
    "tema": "orbit",
    "tujuan": "angka",
    "level": "Planet Angka",
    "tanya": "Kapal berisi 14 kotak. Sebanyak 6 diturunkan. Berapa yang tersisa?",
    "opsi": [
      "8",
      "20",
      "7"
    ],
    "kunci": "8",
    "hint": "Hitung mundur enam langkah dari 14.",
    "langkah": [
      "Hitung mundur enam langkah dari 14.",
      "Jawaban yang tepat adalah 8."
    ]
  },
  {
    "id": "BK-PETA-ORBIT-KATA",
    "tema": "orbit",
    "tujuan": "kata",
    "level": "Planet Kata",
    "tanya": "Mana kalimat ajakan?",
    "opsi": [
      "Di mana roketnya?",
      "Langit tampak gelap.",
      "Ayo, amati langit!"
    ],
    "kunci": "Ayo, amati langit!",
    "hint": "Cari ungkapan yang mengajak orang lain.",
    "langkah": [
      "Cari ungkapan yang mengajak orang lain.",
      "Jawaban yang tepat adalah Ayo, amati langit!."
    ]
  },
  {
    "id": "BK-PETA-ORBIT-EXPLORER",
    "tema": "orbit",
    "tujuan": "explorer",
    "level": "Planet Explorer",
    "tanya": "The moon is bright. Benda apa yang disebut?",
    "opsi": [
      "Bumi",
      "Bulan",
      "Matahari"
    ],
    "kunci": "Bulan",
    "hint": "Moon berarti bulan.",
    "langkah": [
      "Moon berarti bulan.",
      "Jawaban yang tepat adalah Bulan."
    ]
  },
  {
    "id": "BK-PETA-ORBIT-SAINS",
    "tema": "orbit",
    "tujuan": "sains",
    "level": "Planet Sains",
    "tanya": "Mengapa kita mengalami siang dan malam?",
    "opsi": [
      "Bintang berhenti bergerak",
      "Bulan berkedip",
      "Bumi berputar pada porosnya"
    ],
    "kunci": "Bumi berputar pada porosnya",
    "hint": "Sisi Bumi yang menghadap Matahari mengalami siang.",
    "langkah": [
      "Sisi Bumi yang menghadap Matahari mengalami siang.",
      "Jawaban yang tepat adalah Bumi berputar pada porosnya."
    ]
  },
  {
    "id": "BK-PETA-ORBIT-HARMONI",
    "tema": "orbit",
    "tujuan": "harmoni",
    "level": "Planet Harmoni",
    "tanya": "Awak roket punya ide berbeda. Apa yang perlu dilakukan?",
    "opsi": [
      "Bandingkan ide bersama",
      "Pilih yang paling lantang",
      "Abaikan semua ide"
    ],
    "kunci": "Bandingkan ide bersama",
    "hint": "Semua anggota berhak menyampaikan pendapat.",
    "langkah": [
      "Semua anggota berhak menyampaikan pendapat.",
      "Jawaban yang tepat adalah Bandingkan ide bersama."
    ]
  },
  {
    "id": "BK-PETA-LAUT-ANGKA",
    "tema": "laut",
    "tujuan": "angka",
    "level": "Karang Angka",
    "tanya": "Empat ikan datang, disusul tujuh ikan lagi. Berapa semuanya?",
    "opsi": [
      "12",
      "11",
      "10"
    ],
    "kunci": "11",
    "hint": "Tambahkan 4 dan 7.",
    "langkah": [
      "Tambahkan 4 dan 7.",
      "Jawaban yang tepat adalah 11."
    ]
  },
  {
    "id": "BK-PETA-LAUT-KATA",
    "tema": "laut",
    "tujuan": "kata",
    "level": "Karang Kata",
    "tanya": "Pilih pemenggalan suku kata yang tepat untuk karang.",
    "opsi": [
      "ka-rang",
      "kar-ang",
      "k-arang"
    ],
    "kunci": "ka-rang",
    "hint": "Bunyi ng tetap menyatu pada akhir suku kata kedua.",
    "langkah": [
      "Bunyi ng tetap menyatu pada akhir suku kata kedua.",
      "Jawaban yang tepat adalah ka-rang."
    ]
  },
  {
    "id": "BK-PETA-LAUT-EXPLORER",
    "tema": "laut",
    "tujuan": "explorer",
    "level": "Karang Explorer",
    "tanya": "Koko melihat three fish. Berapa jumlah ikannya?",
    "opsi": [
      "4",
      "2",
      "3"
    ],
    "kunci": "3",
    "hint": "Ingat hitungan one, two, three.",
    "langkah": [
      "Ingat hitungan one, two, three.",
      "Jawaban yang tepat adalah 3."
    ]
  },
  {
    "id": "BK-PETA-LAUT-SAINS",
    "tema": "laut",
    "tujuan": "sains",
    "level": "Karang Sains",
    "tanya": "Apa alat pernapasan utama ikan badut?",
    "opsi": [
      "Sayap",
      "Insang",
      "Paruh"
    ],
    "kunci": "Insang",
    "hint": "Bagian ini membantu mengambil oksigen yang larut dalam air.",
    "langkah": [
      "Bagian ini membantu mengambil oksigen yang larut dalam air.",
      "Jawaban yang tepat adalah Insang."
    ]
  },
  {
    "id": "BK-PETA-LAUT-HARMONI",
    "tema": "laut",
    "tujuan": "harmoni",
    "level": "Karang Harmoni",
    "tanya": "Ada bungkus makanan di pantai. Apa yang bisa mencegah sampah baru?",
    "opsi": [
      "Bawa pulang sampah sendiri",
      "Lempar ke laut",
      "Tinggalkan di pasir"
    ],
    "kunci": "Bawa pulang sampah sendiri",
    "hint": "Jaga habitat hewan dengan menyimpan sampah hingga ada tempat sampah.",
    "langkah": [
      "Jaga habitat hewan dengan menyimpan sampah hingga ada tempat sampah.",
      "Jawaban yang tepat adalah Bawa pulang sampah sendiri."
    ]
  },
  {
    "id": "BK-PETA-RIMBA-ANGKA",
    "tema": "rimba",
    "tujuan": "angka",
    "level": "Pohon Angka",
    "tanya": "Ada 3 ranting. Pada tiap ranting ada 2 burung. Berapa burung semuanya?",
    "opsi": [
      "8",
      "6",
      "5"
    ],
    "kunci": "6",
    "hint": "Jumlahkan 2 sebanyak tiga kali.",
    "langkah": [
      "Jumlahkan 2 sebanyak tiga kali.",
      "Jawaban yang tepat adalah 6."
    ]
  },
  {
    "id": "BK-PETA-RIMBA-KATA",
    "tema": "rimba",
    "tujuan": "kata",
    "level": "Pohon Kata",
    "tanya": "Manakah kata jamak yang ditulis dengan benar?",
    "opsi": [
      "pohon-pohon",
      "pohon2",
      "pohon pohon"
    ],
    "kunci": "pohon-pohon",
    "hint": "Tulis bentuk ulang menggunakan tanda hubung.",
    "langkah": [
      "Tulis bentuk ulang menggunakan tanda hubung.",
      "Jawaban yang tepat adalah pohon-pohon."
    ]
  },
  {
    "id": "BK-PETA-RIMBA-EXPLORER",
    "tema": "rimba",
    "tujuan": "explorer",
    "level": "Pohon Explorer",
    "tanya": "The leaf is green. Apa arti leaf?",
    "opsi": [
      "Buah",
      "Daun",
      "Akar"
    ],
    "kunci": "Daun",
    "hint": "Green menjelaskan warna daun.",
    "langkah": [
      "Green menjelaskan warna daun.",
      "Jawaban yang tepat adalah Daun."
    ]
  },
  {
    "id": "BK-PETA-RIMBA-SAINS",
    "tema": "rimba",
    "tujuan": "sains",
    "level": "Pohon Sains",
    "tanya": "Bagian tumbuhan apa yang biasanya menjadi tempat utama fotosintesis?",
    "opsi": [
      "Buah",
      "Bunga",
      "Daun"
    ],
    "kunci": "Daun",
    "hint": "Bagian ini memiliki permukaan lebar untuk menangkap cahaya.",
    "langkah": [
      "Bagian ini memiliki permukaan lebar untuk menangkap cahaya.",
      "Jawaban yang tepat adalah Daun."
    ]
  },
  {
    "id": "BK-PETA-RIMBA-HARMONI",
    "tema": "rimba",
    "tujuan": "harmoni",
    "level": "Pohon Harmoni",
    "tanya": "Bagaimana menjaga tanaman di jalur wisata?",
    "opsi": [
      "Mematahkan ranting",
      "Menginjak tunas",
      "Berjalan di jalur yang tersedia"
    ],
    "kunci": "Berjalan di jalur yang tersedia",
    "hint": "Pilih tindakan yang memberi ruang tanaman tumbuh.",
    "langkah": [
      "Pilih tindakan yang memberi ruang tanaman tumbuh.",
      "Jawaban yang tepat adalah Berjalan di jalur yang tersedia."
    ]
  },
  {
    "id": "BK-PETA-ES-ANGKA",
    "tema": "es",
    "tujuan": "angka",
    "level": "Igloo Angka",
    "tanya": "Ada 20 balok es. Lima balok dipakai. Berapa sisanya?",
    "opsi": [
      "10",
      "25",
      "15"
    ],
    "kunci": "15",
    "hint": "Kurangi satu kelompok berisi lima dari dua puluh.",
    "langkah": [
      "Kurangi satu kelompok berisi lima dari dua puluh.",
      "Jawaban yang tepat adalah 15."
    ]
  },
  {
    "id": "BK-PETA-ES-KATA",
    "tema": "es",
    "tujuan": "kata",
    "level": "Igloo Kata",
    "tanya": "Kata sifat pada “Es itu dingin” adalah …",
    "opsi": [
      "itu",
      "dingin",
      "es"
    ],
    "kunci": "dingin",
    "hint": "Cari kata yang menerangkan keadaan es.",
    "langkah": [
      "Cari kata yang menerangkan keadaan es.",
      "Jawaban yang tepat adalah dingin."
    ]
  },
  {
    "id": "BK-PETA-ES-EXPLORER",
    "tema": "es",
    "tujuan": "explorer",
    "level": "Igloo Explorer",
    "tanya": "It is cold. Bagaimana rasanya?",
    "opsi": [
      "Dingin",
      "Manis",
      "Panas"
    ],
    "kunci": "Dingin",
    "hint": "Cold adalah kebalikan dari hot.",
    "langkah": [
      "Cold adalah kebalikan dari hot.",
      "Jawaban yang tepat adalah Dingin."
    ]
  },
  {
    "id": "BK-PETA-ES-SAINS",
    "tema": "es",
    "tujuan": "sains",
    "level": "Igloo Sains",
    "tanya": "Apa nama perubahan air cair menjadi es?",
    "opsi": [
      "Menguap",
      "Membeku",
      "Mencair"
    ],
    "kunci": "Membeku",
    "hint": "Air cair berubah menjadi padat.",
    "langkah": [
      "Air cair berubah menjadi padat.",
      "Jawaban yang tepat adalah Membeku."
    ]
  },
  {
    "id": "BK-PETA-ES-HARMONI",
    "tema": "es",
    "tujuan": "harmoni",
    "level": "Igloo Harmoni",
    "tanya": "Tiga teman ingin menghias igloo. Bagaimana melibatkan semua teman?",
    "opsi": [
      "Bagi tugas sesuai minat",
      "Simpan semua bahan sendiri",
      "Larangan untuk teman baru"
    ],
    "kunci": "Bagi tugas sesuai minat",
    "hint": "Bicarakan siapa ingin mengerjakan bagian tertentu.",
    "langkah": [
      "Bicarakan siapa ingin mengerjakan bagian tertentu.",
      "Jawaban yang tepat adalah Bagi tugas sesuai minat."
    ]
  },
  {
    "id": "BK-PETA-SURYA-ANGKA",
    "tema": "surya",
    "tujuan": "angka",
    "level": "Bintang Angka",
    "tanya": "Ada 6 kotak. Tiap kotak berisi 5 bintang. Berapa jumlahnya?",
    "opsi": [
      "25",
      "11",
      "30"
    ],
    "kunci": "30",
    "hint": "Gunakan enam kelompok yang masing-masing berisi lima.",
    "langkah": [
      "Gunakan enam kelompok yang masing-masing berisi lima.",
      "Jawaban yang tepat adalah 30."
    ]
  },
  {
    "id": "BK-PETA-SURYA-KATA",
    "tema": "surya",
    "tujuan": "kata",
    "level": "Bintang Kata",
    "tanya": "Manakah kata dasar “bersinar”?",
    "opsi": [
      "nar",
      "sinar",
      "bersin"
    ],
    "kunci": "sinar",
    "hint": "Pisahkan awalan ber-.",
    "langkah": [
      "Pisahkan awalan ber-.",
      "Jawaban yang tepat adalah sinar."
    ]
  },
  {
    "id": "BK-PETA-SURYA-EXPLORER",
    "tema": "surya",
    "tujuan": "explorer",
    "level": "Bintang Explorer",
    "tanya": "The sun is shining. Apa arti sun?",
    "opsi": [
      "Matahari",
      "Langit",
      "Bulan"
    ],
    "kunci": "Matahari",
    "hint": "Kata ini merujuk bintang yang menerangi Bumi.",
    "langkah": [
      "Kata ini merujuk bintang yang menerangi Bumi.",
      "Jawaban yang tepat adalah Matahari."
    ]
  },
  {
    "id": "BK-PETA-SURYA-SAINS",
    "tema": "surya",
    "tujuan": "sains",
    "level": "Bintang Sains",
    "tanya": "Benda langit mana yang menghasilkan cahaya sendiri?",
    "opsi": [
      "Matahari",
      "Bumi",
      "Bulan"
    ],
    "kunci": "Matahari",
    "hint": "Bintang memancarkan cahaya sendiri.",
    "langkah": [
      "Bintang memancarkan cahaya sendiri.",
      "Jawaban yang tepat adalah Matahari."
    ]
  },
  {
    "id": "BK-PETA-SURYA-HARMONI",
    "tema": "surya",
    "tujuan": "harmoni",
    "level": "Bintang Harmoni",
    "tanya": "Lampu kelas menyala saat cahaya siang sudah cukup. Apa yang bisa kamu usulkan?",
    "opsi": [
      "Tutup semua jendela",
      "Nyalakan semua lampu",
      "Matikan lampu yang tidak diperlukan"
    ],
    "kunci": "Matikan lampu yang tidak diperlukan",
    "hint": "Gunakan energi seperlunya.",
    "langkah": [
      "Gunakan energi seperlunya.",
      "Jawaban yang tepat adalah Matikan lampu yang tidak diperlukan."
    ]
  },
  {
    "id": "BK-PETA-NUSANTARA-ANGKA",
    "tema": "nusantara",
    "tujuan": "angka",
    "level": "Rumah Gadang",
    "tanya": "Untuk membuat model Rumah Gadang, Koko menyiapkan 4 kelompok hiasan. Tiap kelompok memuat 3 motif. Berapa motif semuanya?",
    "opsi": [
      "9",
      "12",
      "7"
    ],
    "kunci": "12",
    "hint": "Jumlahkan 3 sebanyak empat kali.",
    "langkah": [
      "Jumlahkan 3 sebanyak empat kali.",
      "Jawaban yang tepat adalah 12."
    ]
  },
  {
    "id": "BK-PETA-NUSANTARA-KATA",
    "tema": "nusantara",
    "tujuan": "kata",
    "level": "Tongkonan",
    "tanya": "Manakah penulisan nama daerah yang tepat?",
    "opsi": [
      "Sulawesi selatan",
      "sulawesi selatan",
      "Sulawesi Selatan"
    ],
    "kunci": "Sulawesi Selatan",
    "hint": "Kedua kata merupakan bagian dari nama tempat.",
    "langkah": [
      "Kedua kata merupakan bagian dari nama tempat.",
      "Jawaban yang tepat adalah Sulawesi Selatan."
    ]
  },
  {
    "id": "BK-PETA-NUSANTARA-EXPLORER",
    "tema": "nusantara",
    "tujuan": "explorer",
    "level": "Honai",
    "tanya": "This is a house. Apa arti house?",
    "opsi": [
      "Rumah",
      "Gunung",
      "Hutan"
    ],
    "kunci": "Rumah",
    "hint": "Honai adalah salah satu contoh tempat tinggal.",
    "langkah": [
      "Honai adalah salah satu contoh tempat tinggal.",
      "Jawaban yang tepat adalah Rumah."
    ]
  },
  {
    "id": "BK-PETA-NUSANTARA-SAINS",
    "tema": "nusantara",
    "tujuan": "sains",
    "level": "Joglo",
    "tanya": "Pada model Joglo, mengapa air hujan bergerak dari bagian tinggi atap ke bawah?",
    "opsi": [
      "Bunyi hujan",
      "Tarikan gravitasi",
      "Dorongan warna genting"
    ],
    "kunci": "Tarikan gravitasi",
    "hint": "Air mengalir ke tempat lebih rendah karena gravitasi.",
    "langkah": [
      "Air mengalir ke tempat lebih rendah karena gravitasi.",
      "Jawaban yang tepat adalah Tarikan gravitasi."
    ]
  },
  {
    "id": "BK-PETA-NUSANTARA-HARMONI",
    "tema": "nusantara",
    "tujuan": "harmoni",
    "level": "Rumah Betang",
    "tanya": "Banyak keluarga berbagi ruang di Rumah Betang. Bagaimana menentukan aturan bersama?",
    "opsi": [
      "Abaikan usul keluarga lain",
      "Putuskan sepihak",
      "Musyawarah penghuni"
    ],
    "kunci": "Musyawarah penghuni",
    "hint": "Dengarkan kebutuhan setiap keluarga.",
    "langkah": [
      "Dengarkan kebutuhan setiap keluarga.",
      "Jawaban yang tepat adalah Musyawarah penghuni."
    ]
  }
];

export const CODEX_35_MISSIONS = [
  {
    "id": "BK-JELAJAH-PRASEJARAH-ANGKA",
    "tema": "prasejarah",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Dino menjaga 8 telur. Tiga sudah menetas. Berapa telur yang masih utuh?",
    "opsi": [
      "11",
      "5",
      "6"
    ],
    "kunci": "5",
    "hint": "Ambil tiga dari delapan. Hitung telur yang tersisa.",
    "langkah": [
      "Ambil tiga dari delapan. Hitung telur yang tersisa.",
      "Jawaban yang tepat adalah 5."
    ],
    "tempat": "Sarang Bintik",
    "misi": "Hitung telur yang belum menetas.",
    "temuan": "Cangkang bintik"
  },
  {
    "id": "BK-JELAJAH-PRASEJARAH-KATA",
    "tema": "prasejarah",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "Koko berseru, “Dino, di mana kamu?” Kalimat itu digunakan untuk apa?",
    "opsi": [
      "Berterima kasih",
      "Memberi perintah",
      "Bertanya"
    ],
    "kunci": "Bertanya",
    "hint": "Perhatikan kata “di mana” dan tanda di akhir kalimat.",
    "langkah": [
      "Perhatikan kata “di mana” dan tanda di akhir kalimat.",
      "Jawaban yang tepat adalah Bertanya."
    ],
    "tempat": "Gua Gema",
    "misi": "Panggil Dino dari mulut gua.",
    "temuan": "Cap tangan"
  },
  {
    "id": "BK-JELAJAH-PRASEJARAH-EXPLORER",
    "tema": "prasejarah",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Dino menemukan petunjuk “Follow the river”. Apa yang harus ia ikuti?",
    "opsi": [
      "Sungai",
      "Gunung",
      "Awan"
    ],
    "kunci": "Sungai",
    "hint": "River adalah aliran air panjang yang bisa bermuara di laut.",
    "langkah": [
      "River adalah aliran air panjang yang bisa bermuara di laut.",
      "Jawaban yang tepat adalah Sungai."
    ],
    "tempat": "Air Terjun Giok",
    "misi": "Pahami pesan dari seberang air.",
    "temuan": "Tetes giok"
  },
  {
    "id": "BK-JELAJAH-PRASEJARAH-SAINS",
    "tema": "prasejarah",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Informasi apa yang paling mudah kita dapat dari satu cetakan kaki yang utuh?",
    "opsi": [
      "Warna kulit hewan",
      "Jumlah jari yang membekas",
      "Bunyi suara hewan"
    ],
    "kunci": "Jumlah jari yang membekas",
    "hint": "Perhatikan bentuk ujung tapak. Setiap jari yang menekan tanah meninggalkan bekas.",
    "langkah": [
      "Perhatikan bentuk ujung tapak. Setiap jari yang menekan tanah meninggalkan bekas.",
      "Jawaban yang tepat adalah Jumlah jari yang membekas."
    ],
    "tempat": "Tapak Raksasa",
    "misi": "Baca jejak di tanah liat.",
    "temuan": "Fosil tapak"
  },
  {
    "id": "BK-JELAJAH-PRASEJARAH-HARMONI",
    "tema": "prasejarah",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Jalur menuju air hanya muat satu hewan. Bagaimana agar kedua kawanan mendapat giliran?",
    "opsi": [
      "Menutup jalur untuk kelompok lain",
      "Berebut posisi depan",
      "Bergantian secara teratur"
    ],
    "kunci": "Bergantian secara teratur",
    "hint": "Setiap kelompok membutuhkan air dan kesempatan yang sama.",
    "langkah": [
      "Setiap kelompok membutuhkan air dan kesempatan yang sama.",
      "Jawaban yang tepat adalah Bergantian secara teratur."
    ],
    "tempat": "Telaga Tanduk",
    "misi": "Bantu dua kawanan minum bersama.",
    "temuan": "Tanduk kembar"
  },
  {
    "id": "BK-JELAJAH-PERTANIAN-ANGKA",
    "tema": "pertanian",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Kincir menghasilkan 3 karung tepung setiap pagi. Berapa karung terkumpul dalam 4 pagi?",
    "opsi": [
      "12",
      "7",
      "9"
    ],
    "kunci": "12",
    "hint": "Tambahkan tiga sebanyak empat kali.",
    "langkah": [
      "Tambahkan tiga sebanyak empat kali.",
      "Jawaban yang tepat adalah 12."
    ],
    "tempat": "Kincir Emas",
    "misi": "Isi semua karung dengan hasil gilingan.",
    "temuan": "Biji gandum"
  },
  {
    "id": "BK-JELAJAH-PERTANIAN-KATA",
    "tema": "pertanian",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "“Pipi ... apel yang sudah matang dari ranting.” Kata apa yang paling cocok?",
    "opsi": [
      "mengupas",
      "memetik",
      "menanam"
    ],
    "kunci": "memetik",
    "hint": "Pilih tindakan mengambil buah langsung dari pohonnya.",
    "langkah": [
      "Pilih tindakan mengambil buah langsung dari pohonnya.",
      "Jawaban yang tepat adalah memetik."
    ],
    "tempat": "Pohon Pendongeng",
    "misi": "Temukan kata yang hilang dari cerita pohon apel.",
    "temuan": "Apel cerita"
  },
  {
    "id": "BK-JELAJAH-PERTANIAN-EXPLORER",
    "tema": "pertanian",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Pembeli berkata, “Two carrots, please.” Apa yang harus Pipi masukkan ke keranjang?",
    "opsi": [
      "Dua tomat",
      "Tiga wortel",
      "Dua wortel"
    ],
    "kunci": "Dua wortel",
    "hint": "Two berarti dua. Carrot adalah sayur yang biasanya berwarna jingga.",
    "langkah": [
      "Two berarti dua. Carrot adalah sayur yang biasanya berwarna jingga.",
      "Jawaban yang tepat adalah Dua wortel."
    ],
    "tempat": "Pasar Pelangi",
    "misi": "Layani pembeli pertama hari ini.",
    "temuan": "Keranjang anyam"
  },
  {
    "id": "BK-JELAJAH-PERTANIAN-SAINS",
    "tema": "pertanian",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Uap air menyentuh kaca yang dingin lalu menjadi titik air. Perubahan apa yang terjadi?",
    "opsi": [
      "Mengembun",
      "Membeku",
      "Menguap"
    ],
    "kunci": "Mengembun",
    "hint": "Wujud awalnya gas dan akhirnya cair.",
    "langkah": [
      "Wujud awalnya gas dan akhirnya cair.",
      "Jawaban yang tepat adalah Mengembun."
    ],
    "tempat": "Rumah Embun",
    "misi": "Selidiki titik air di kaca rumah bibit.",
    "temuan": "Tunas kaca"
  },
  {
    "id": "BK-JELAJAH-PERTANIAN-HARMONI",
    "tema": "pertanian",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Koko akan menyeberang ketika anak bebek berjalan ke arah sebaliknya. Apa yang bisa ia lakukan?",
    "opsi": [
      "Berlari di sela bebek",
      "Menunggu hingga mereka lewat",
      "Mengusir bebek ke air"
    ],
    "kunci": "Menunggu hingga mereka lewat",
    "hint": "Memberi ruang membantu semua pengguna titian menyeberang dengan nyaman.",
    "langkah": [
      "Memberi ruang membantu semua pengguna titian menyeberang dengan nyaman.",
      "Jawaban yang tepat adalah Menunggu hingga mereka lewat."
    ],
    "tempat": "Titian Bebek",
    "misi": "Buka jalan bagi rombongan anak bebek.",
    "temuan": "Bulu kuning"
  },
  {
    "id": "BK-JELAJAH-BAJAK-ANGKA",
    "tema": "bajak",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Ada 18 koin emas. Jika dibagi sama rata kepada 3 awak kapal, berapa koin untuk setiap awak?",
    "opsi": [
      "9",
      "5",
      "6"
    ],
    "kunci": "6",
    "hint": "Buat tiga kelompok dengan jumlah sama. Coba jumlahkan kembali hasilnya.",
    "langkah": [
      "Buat tiga kelompok dengan jumlah sama. Coba jumlahkan kembali hasilnya.",
      "Jawaban yang tepat adalah 6."
    ],
    "tempat": "Peti Ombak",
    "misi": "Bagikan koin dari peti yang terdampar.",
    "temuan": "Koin kerang"
  },
  {
    "id": "BK-JELAJAH-BAJAK-KATA",
    "tema": "bajak",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "“Setelah melewati karang, belok ke timur.” Apa yang harus dilakukan lebih dulu?",
    "opsi": [
      "Melewati karang",
      "Belok ke timur",
      "Membuka layar"
    ],
    "kunci": "Melewati karang",
    "hint": "Kata “setelah” memberi tahu urutan dua tindakan.",
    "langkah": [
      "Kata “setelah” memberi tahu urutan dua tindakan.",
      "Jawaban yang tepat adalah Melewati karang."
    ],
    "tempat": "Pos Botol",
    "misi": "Baca pesan rahasia dari dalam botol.",
    "temuan": "Gulungan peta"
  },
  {
    "id": "BK-JELAJAH-BAJAK-EXPLORER",
    "tema": "bajak",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Penjaga berseru, “Turn left at the lighthouse!” Ke mana kapal harus berbelok saat sampai di mercusuar?",
    "opsi": [
      "Ke kanan",
      "Ke kiri",
      "Putar balik"
    ],
    "kunci": "Ke kiri",
    "hint": "Bayangkan dua arah belokan. Right berarti kanan, sedangkan left adalah kebalikannya.",
    "langkah": [
      "Bayangkan dua arah belokan. Right berarti kanan, sedangkan left adalah kebalikannya.",
      "Jawaban yang tepat adalah Ke kiri."
    ],
    "tempat": "Mercusuar Rubi",
    "misi": "Terjemahkan aba-aba penjaga suar.",
    "temuan": "Lensa rubi"
  },
  {
    "id": "BK-JELAJAH-BAJAK-SAINS",
    "tema": "bajak",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Saat angin bertiup, layar kapal mengembang. Apa yang mendorong layar itu?",
    "opsi": [
      "Warna kain",
      "Garam dalam air",
      "Udara yang bergerak"
    ],
    "kunci": "Udara yang bergerak",
    "hint": "Angin dapat memberikan dorongan pada permukaan yang lebar.",
    "langkah": [
      "Angin dapat memberikan dorongan pada permukaan yang lebar.",
      "Jawaban yang tepat adalah Udara yang bergerak."
    ],
    "tempat": "Layar Ungu",
    "misi": "Bantu kapal meninggalkan teluk.",
    "temuan": "Pita angin"
  },
  {
    "id": "BK-JELAJAH-BAJAK-HARMONI",
    "tema": "bajak",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Ada satu tempat kosong. Perahu merah datang lebih dulu. Apa kesepakatan yang adil?",
    "opsi": [
      "Merapat sesuai urutan datang",
      "Mendahulukan yang paling keras berteriak",
      "Menghalangi kedua perahu"
    ],
    "kunci": "Merapat sesuai urutan datang",
    "hint": "Gunakan aturan antrean yang berlaku untuk kedua awak.",
    "langkah": [
      "Gunakan aturan antrean yang berlaku untuk kedua awak.",
      "Jawaban yang tepat adalah Merapat sesuai urutan datang."
    ],
    "tempat": "Dermaga Kembar",
    "misi": "Atur dua perahu yang ingin merapat.",
    "temuan": "Simpul pelaut"
  },
  {
    "id": "BK-JELAJAH-ROBOTIKA-ANGKA",
    "tema": "robotika",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Mesin membuat 4, 8, lalu 12 gerigi per tahap. Jika selalu bertambah 4, berapa pada tahap berikutnya?",
    "opsi": [
      "14",
      "16",
      "20"
    ],
    "kunci": "16",
    "hint": "Lanjutkan satu langkah dari 12.",
    "langkah": [
      "Lanjutkan satu langkah dari 12.",
      "Jawaban yang tepat adalah 16."
    ],
    "tempat": "Pabrik Gerigi",
    "misi": "Lengkapi susunan roda gigi.",
    "temuan": "Gerigi emas"
  },
  {
    "id": "BK-JELAJAH-ROBOTIKA-KATA",
    "tema": "robotika",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "Mana kalimat permintaan bantuan yang paling santun untuk dikirim lewat radio?",
    "opsi": [
      "Periksa sekarang juga!",
      "Kenapa lama sekali?",
      "Tolong periksa antenanya, ya."
    ],
    "kunci": "Tolong periksa antenanya, ya.",
    "hint": "Cari kalimat yang meminta bantuan dengan menghargai pendengar.",
    "langkah": [
      "Cari kalimat yang meminta bantuan dengan menghargai pendengar.",
      "Jawaban yang tepat adalah Tolong periksa antenanya, ya."
    ],
    "tempat": "Radio Kresek",
    "misi": "Susun pesan darurat yang jelas.",
    "temuan": "Antena merah"
  },
  {
    "id": "BK-JELAJAH-ROBOTIKA-EXPLORER",
    "tema": "robotika",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Bip menerima pesan “Land now”. Apa yang harus dilakukan drone?",
    "opsi": [
      "Mendarat sekarang",
      "Terbang lebih tinggi",
      "Menunggu esok hari"
    ],
    "kunci": "Mendarat sekarang",
    "hint": "Saat dipakai sebagai perintah terbang, land berarti turun ke darat.",
    "langkah": [
      "Saat dipakai sebagai perintah terbang, land berarti turun ke darat.",
      "Jawaban yang tepat adalah Mendarat sekarang."
    ],
    "tempat": "Hanggar Lebah",
    "misi": "Arahkan drone kuning ke tempat mendarat.",
    "temuan": "Baling-baling"
  },
  {
    "id": "BK-JELAJAH-ROBOTIKA-SAINS",
    "tema": "robotika",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Baterai dan lampu baik. Bagian mana yang perlu diperbaiki jika ada celah di antara dua ujung kabel?",
    "opsi": [
      "Warna lampu",
      "Sambungan kabel",
      "Bentuk wadah"
    ],
    "kunci": "Sambungan kabel",
    "hint": "Pada model rangkaian ini, arus hanya mengalir bila jalurnya tertutup.",
    "langkah": [
      "Pada model rangkaian ini, arus hanya mengalir bila jalurnya tertutup.",
      "Jawaban yang tepat adalah Sambungan kabel."
    ],
    "tempat": "Inti Kilat",
    "misi": "Cari penyebab lampu tidak menyala.",
    "temuan": "Sel daya"
  },
  {
    "id": "BK-JELAJAH-ROBOTIKA-HARMONI",
    "tema": "robotika",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Rani suka menggambar. Bima suka merakit. Apa cara yang adil untuk membagi tugas?",
    "opsi": [
      "Biarkan satu orang mengerjakan semua",
      "Larang Rani berbicara",
      "Sepakati peran sesuai minat"
    ],
    "kunci": "Sepakati peran sesuai minat",
    "hint": "Tanyakan keinginan keduanya sebelum menentukan tugas.",
    "langkah": [
      "Tanyakan keinginan keduanya sebelum menentukan tugas.",
      "Jawaban yang tepat adalah Sepakati peran sesuai minat."
    ],
    "tempat": "Bengkel Rukun",
    "misi": "Bagi pekerjaan memperbaiki Bip.",
    "temuan": "Kunci sahabat"
  },
  {
    "id": "BK-JELAJAH-KERAJAAN-ANGKA",
    "tema": "kerajaan",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Jam menunjukkan pukul 18.15. Pesta dimulai 30 menit lagi. Pukul berapa pesta dimulai?",
    "opsi": [
      "18.45",
      "18.30",
      "19.15"
    ],
    "kunci": "18.45",
    "hint": "Tambahkan 30 menit pada 15 menit setelah pukul enam sore.",
    "langkah": [
      "Tambahkan 30 menit pada 15 menit setelah pukul enam sore.",
      "Jawaban yang tepat adalah 18.45."
    ],
    "tempat": "Menara Dentang",
    "misi": "Cari tahu kapan pesta dimulai.",
    "temuan": "Jarum jam"
  },
  {
    "id": "BK-JELAJAH-KERAJAAN-KATA",
    "tema": "kerajaan",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "“Lumi menulis undangan. Ia lalu mengantarkannya ke istana.” Kata “ia” merujuk kepada siapa?",
    "opsi": [
      "Penjaga",
      "Lumi",
      "Pangeran"
    ],
    "kunci": "Lumi",
    "hint": "Cari nama tokoh yang sudah disebut pada kalimat pertama.",
    "langkah": [
      "Cari nama tokoh yang sudah disebut pada kalimat pertama.",
      "Jawaban yang tepat adalah Lumi."
    ],
    "tempat": "Teater Beludru",
    "misi": "Temukan tokoh utama cerita boneka.",
    "temuan": "Tirai merah"
  },
  {
    "id": "BK-JELAJAH-KERAJAAN-EXPLORER",
    "tema": "kerajaan",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Naga berkata, “Open the gate.” Apa arti perintah itu?",
    "opsi": [
      "Tutup jendela",
      "Kunci gerbang",
      "Buka gerbang"
    ],
    "kunci": "Buka gerbang",
    "hint": "Open berarti buka. Gate adalah pintu masuk besar.",
    "langkah": [
      "Open berarti buka. Gate adalah pintu masuk besar.",
      "Jawaban yang tepat adalah Buka gerbang."
    ],
    "tempat": "Gerbang Naga",
    "misi": "Pahami kata sandi penjaga istana.",
    "temuan": "Sisik zamrud"
  },
  {
    "id": "BK-JELAJAH-KERAJAAN-SAINS",
    "tema": "kerajaan",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Mengapa bentuk Bulan terlihat juga di permukaan danau yang tenang?",
    "opsi": [
      "Air memantulkan cahaya",
      "Danau membuat Bulan baru",
      "Bulan jatuh ke air"
    ],
    "kunci": "Air memantulkan cahaya",
    "hint": "Permukaan air yang tenang dapat bekerja seperti cermin.",
    "langkah": [
      "Permukaan air yang tenang dapat bekerja seperti cermin.",
      "Jawaban yang tepat adalah Air memantulkan cahaya."
    ],
    "tempat": "Danau Cermin",
    "misi": "Cari tahu mengapa tampak dua bulan.",
    "temuan": "Batu rembulan"
  },
  {
    "id": "BK-JELAJAH-KERAJAAN-HARMONI",
    "tema": "kerajaan",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Semua tamu mengusulkan permainan berbeda. Apa langkah awal bermusyawarah?",
    "opsi": [
      "Pilih sebelum tamu lain bicara",
      "Dengarkan setiap usul",
      "Hapus usul yang berbeda"
    ],
    "kunci": "Dengarkan setiap usul",
    "hint": "Setiap tamu berhak menyampaikan pendapatnya.",
    "langkah": [
      "Setiap tamu berhak menyampaikan pendapatnya.",
      "Jawaban yang tepat adalah Dengarkan setiap usul."
    ],
    "tempat": "Meja Bundar",
    "misi": "Bantu para tamu memilih acara.",
    "temuan": "Segel perak"
  },
  {
    "id": "BK-JELAJAH-TRANSPORTASI-ANGKA",
    "tema": "transportasi",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Kereta berangkat pukul 08.10 dan tiba pukul 08.40. Berapa lama perjalanannya?",
    "opsi": [
      "20 menit",
      "50 menit",
      "30 menit"
    ],
    "kunci": "30 menit",
    "hint": "Hitung selisih menit dalam jam yang sama.",
    "langkah": [
      "Hitung selisih menit dalam jam yang sama.",
      "Jawaban yang tepat adalah 30 menit."
    ],
    "tempat": "Peron Uap",
    "misi": "Hitung waktu perjalanan kereta.",
    "temuan": "Karcis uap"
  },
  {
    "id": "BK-JELAJAH-TRANSPORTASI-KATA",
    "tema": "transportasi",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "“Bus berhenti di halte berikutnya.” Mana kata yang menerangkan tindakan bus?",
    "opsi": [
      "berhenti",
      "halte",
      "bus"
    ],
    "kunci": "berhenti",
    "hint": "Cari kata yang menyatakan apa yang dilakukan bus.",
    "langkah": [
      "Cari kata yang menyatakan apa yang dilakukan bus.",
      "Jawaban yang tepat adalah berhenti."
    ],
    "tempat": "Halte Pelangi",
    "misi": "Baca pengumuman sopir bus.",
    "temuan": "Pita halte"
  },
  {
    "id": "BK-JELAJAH-TRANSPORTASI-EXPLORER",
    "tema": "transportasi",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Tulisan “Departures” mengarahkan penumpang ke bagian mana?",
    "opsi": [
      "Kedatangan",
      "Keberangkatan",
      "Pengambilan bagasi"
    ],
    "kunci": "Keberangkatan",
    "hint": "Depart berarti berangkat meninggalkan tempat.",
    "langkah": [
      "Depart berarti berangkat meninggalkan tempat.",
      "Jawaban yang tepat adalah Keberangkatan."
    ],
    "tempat": "Bandara Awan",
    "misi": "Baca petunjuk menuju pesawat.",
    "temuan": "Sayap awan"
  },
  {
    "id": "BK-JELAJAH-TRANSPORTASI-SAINS",
    "tema": "transportasi",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Kutub utara dua magnet didekatkan. Gaya apa yang muncul di antara keduanya?",
    "opsi": [
      "Tarik-menarik",
      "Tidak ada gaya",
      "Tolak-menolak"
    ],
    "kunci": "Tolak-menolak",
    "hint": "Dua kutub sejenis saling menjauh.",
    "langkah": [
      "Dua kutub sejenis saling menjauh.",
      "Jawaban yang tepat adalah Tolak-menolak."
    ],
    "tempat": "Rel Kilat",
    "misi": "Selidiki rahasia kereta magnet.",
    "temuan": "Magnet biru"
  },
  {
    "id": "BK-JELAJAH-TRANSPORTASI-HARMONI",
    "tema": "transportasi",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Penumpang kapal akan turun melalui pintu yang sama dengan calon penumpang. Apa yang sebaiknya dilakukan?",
    "opsi": [
      "Beri jalan penumpang turun dulu",
      "Segera berebut masuk",
      "Berdiri menutup pintu"
    ],
    "kunci": "Beri jalan penumpang turun dulu",
    "hint": "Kosongkan jalur agar penumpang bisa keluar dengan tertib.",
    "langkah": [
      "Kosongkan jalur agar penumpang bisa keluar dengan tertib.",
      "Jawaban yang tepat adalah Beri jalan penumpang turun dulu."
    ],
    "tempat": "Feri Jingga",
    "misi": "Bantu penumpang berganti kapal.",
    "temuan": "Pelampung jingga"
  },
  {
    "id": "BK-JELAJAH-LABORATORIUM-ANGKA",
    "tema": "laboratorium",
    "tujuan": "angka",
    "level": "Dasar",
    "tanya": "Di kiri ada beban 12 gram. Di kanan sudah ada 7 gram. Berapa gram lagi yang diperlukan di kanan?",
    "opsi": [
      "19 gram",
      "5 gram",
      "7 gram"
    ],
    "kunci": "5 gram",
    "hint": "Cari selisih massa pada kedua sisi.",
    "langkah": [
      "Cari selisih massa pada kedua sisi.",
      "Jawaban yang tepat adalah 5 gram."
    ],
    "tempat": "Neraca Ajaib",
    "misi": "Buat kedua sisi neraca seimbang.",
    "temuan": "Anak timbangan"
  },
  {
    "id": "BK-JELAJAH-LABORATORIUM-KATA",
    "tema": "laboratorium",
    "tujuan": "kata",
    "level": "Dasar",
    "tanya": "Kalimat mana yang melaporkan hasil pengamatan, tanpa penilaian pribadi?",
    "opsi": [
      "Biru paling indah.",
      "Aku suka botolnya.",
      "Cairan berubah biru."
    ],
    "kunci": "Cairan berubah biru.",
    "hint": "Teman lain bisa memeriksa hasilnya dengan mengamati cairan yang sama.",
    "langkah": [
      "Teman lain bisa memeriksa hasilnya dengan mengamati cairan yang sama.",
      "Jawaban yang tepat adalah Cairan berubah biru."
    ],
    "tempat": "Mesin Catat",
    "misi": "Ketik hasil pengamatan yang tepat.",
    "temuan": "Pita ketik"
  },
  {
    "id": "BK-JELAJAH-LABORATORIUM-EXPLORER",
    "tema": "laboratorium",
    "tujuan": "explorer",
    "level": "Dasar",
    "tanya": "Titik membaca “Look at the moon.” Apa yang harus diamati melalui teleskop?",
    "opsi": [
      "Bulan",
      "Matahari",
      "Pohon"
    ],
    "kunci": "Bulan",
    "hint": "Moon adalah nama satelit alami Bumi dalam bahasa Inggris.",
    "langkah": [
      "Moon adalah nama satelit alami Bumi dalam bahasa Inggris.",
      "Jawaban yang tepat adalah Bulan."
    ],
    "tempat": "Kubah Bintang",
    "misi": "Baca petunjuk dari pengamat langit.",
    "temuan": "Lensa malam"
  },
  {
    "id": "BK-JELAJAH-LABORATORIUM-SAINS",
    "tema": "laboratorium",
    "tujuan": "sains",
    "level": "Dasar",
    "tanya": "Es pada simulasi menjadi genangan air. Apa nama perubahan ini?",
    "opsi": [
      "Membeku",
      "Mencair",
      "Mengembun"
    ],
    "kunci": "Mencair",
    "hint": "Awalnya padat, lalu menjadi cair.",
    "langkah": [
      "Awalnya padat, lalu menjadi cair.",
      "Jawaban yang tepat adalah Mencair."
    ],
    "tempat": "Lab Es Lumer",
    "misi": "Amati es saat menerima panas.",
    "temuan": "Tetes kristal"
  },
  {
    "id": "BK-JELAJAH-LABORATORIUM-HARMONI",
    "tema": "laboratorium",
    "tujuan": "harmoni",
    "level": "Dasar",
    "tanya": "Dua kelompok melihat warna akhir yang berbeda. Apa langkah terbaik?",
    "opsi": [
      "Hapus salah satu hasil",
      "Paksa teman mengganti jawaban",
      "Bandingkan catatan dan ulangi bersama"
    ],
    "kunci": "Bandingkan catatan dan ulangi bersama",
    "hint": "Perbedaan hasil bisa menjadi alasan untuk memeriksa kembali cara mengamati.",
    "langkah": [
      "Perbedaan hasil bisa menjadi alasan untuk memeriksa kembali cara mengamati.",
      "Jawaban yang tepat adalah Bandingkan catatan dan ulangi bersama."
    ],
    "tempat": "Studio Warna",
    "misi": "Sepakati cara membandingkan hasil kelompok.",
    "temuan": "Palet sahabat"
  }
];

export const CODEX_SMP_DRAFT = [
  {
    "id": "BK-SMP-01",
    "kelas": 7,
    "mapel": "bahasa-indonesia",
    "tanya": "Perpustakaan menambah jam buka setiap Jumat agar siswa dapat meminjam buku setelah kegiatan klub. Apa tujuan perubahan itu?",
    "opsi": [
      "Menghapus kegiatan klub",
      "Memberi waktu meminjam setelah klub",
      "Mengurangi jumlah buku"
    ],
    "kunci": "Memberi waktu meminjam setelah klub",
    "hint": "Cari tujuan setelah kata “agar”.",
    "langkah": [
      "Cari tujuan setelah kata “agar”.",
      "Jawaban yang tepat adalah Memberi waktu meminjam setelah klub."
    ]
  },
  {
    "id": "BK-SMP-02",
    "kelas": 7,
    "mapel": "bahasa-indonesia",
    "tanya": "Pengumuman menyebut 25 siswa hadir. Seorang siswa berkata acaranya paling seru. Informasi mana yang bisa dicek melalui daftar hadir?",
    "opsi": [
      "Jumlah siswa yang datang",
      "Acara paling seru",
      "Acara paling menarik"
    ],
    "kunci": "Jumlah siswa yang datang",
    "hint": "Daftar hadir berisi nama yang bisa dihitung.",
    "langkah": [
      "Daftar hadir berisi nama yang bisa dihitung.",
      "Jawaban yang tepat adalah Jumlah siswa yang datang."
    ]
  },
  {
    "id": "BK-SMP-03",
    "kelas": 7,
    "mapel": "bahasa-inggris",
    "tanya": "The science club meets twice a week. How often does it meet?",
    "opsi": [
      "Dua kali sebulan",
      "Setiap hari",
      "Dua kali seminggu"
    ],
    "kunci": "Dua kali seminggu",
    "hint": "Twice berarti dua kali dan a week berarti dalam seminggu.",
    "langkah": [
      "Twice berarti dua kali dan a week berarti dalam seminggu.",
      "Jawaban yang tepat adalah Dua kali seminggu."
    ]
  },
  {
    "id": "BK-SMP-04",
    "kelas": 7,
    "mapel": "bahasa-inggris",
    "tanya": "The library closes at four. Rina arrives at half past three. How much time is left?",
    "opsi": [
      "15 minutes",
      "30 minutes",
      "60 minutes"
    ],
    "kunci": "30 minutes",
    "hint": "Half past three pukul 15.30 dan four pukul 16.00.",
    "langkah": [
      "Half past three pukul 15.30 dan four pukul 16.00.",
      "Jawaban yang tepat adalah 30 minutes."
    ]
  },
  {
    "id": "BK-SMP-05",
    "kelas": 7,
    "mapel": "ipa",
    "tanya": "Tiga pengukuran panjang pensil adalah 14,0 cm, 14,1 cm, dan 13,9 cm. Berapa rata-ratanya?",
    "opsi": [
      "14,0 cm",
      "14,1 cm",
      "42,0 cm"
    ],
    "kunci": "14,0 cm",
    "hint": "Jumlahkan ketiganya lalu bagi tiga.",
    "langkah": [
      "Jumlahkan ketiganya lalu bagi tiga.",
      "Jawaban yang tepat adalah 14,0 cm."
    ]
  },
  {
    "id": "BK-SMP-06",
    "kelas": 7,
    "mapel": "ipa",
    "tanya": "Air diletakkan di piring dan gelas yang sama-sama terbuka. Volume dan suhu awal sama. Apa variabel yang sengaja dibedakan untuk meneliti penguapan?",
    "opsi": [
      "Volume air awal",
      "Suhu air awal",
      "Luas permukaan air yang terbuka"
    ],
    "kunci": "Luas permukaan air yang terbuka",
    "hint": "Piring lebar membuat lebih banyak permukaan air bersentuhan dengan udara.",
    "langkah": [
      "Piring lebar membuat lebih banyak permukaan air bersentuhan dengan udara.",
      "Jawaban yang tepat adalah Luas permukaan air yang terbuka."
    ]
  },
  {
    "id": "BK-SMP-07",
    "kelas": 8,
    "mapel": "bahasa-indonesia",
    "tanya": "Usulan kantin menyebut “Semua siswa menyukai menu baru.” Data apa yang paling tepat untuk menilai klaim itu?",
    "opsi": [
      "Harga satu makanan",
      "Jawaban survei seluruh siswa",
      "Pendapat satu penjual"
    ],
    "kunci": "Jawaban survei seluruh siswa",
    "hint": "Kata semua membuat cakupan bukti menjadi penting.",
    "langkah": [
      "Kata semua membuat cakupan bukti menjadi penting.",
      "Jawaban yang tepat adalah Jawaban survei seluruh siswa."
    ]
  },
  {
    "id": "BK-SMP-08",
    "kelas": 8,
    "mapel": "bahasa-indonesia",
    "tanya": "Riko menuliskan hasil pengamatan selama tiga hari lalu mengusulkan penelitian sebulan. Apa manfaat memperpanjang waktu pengamatan?",
    "opsi": [
      "Membandingkan lebih banyak hari",
      "Menjamin dugaan pasti benar",
      "Menghapus data lama"
    ],
    "kunci": "Membandingkan lebih banyak hari",
    "hint": "Data yang lebih panjang membantu memeriksa pola.",
    "langkah": [
      "Data yang lebih panjang membantu memeriksa pola.",
      "Jawaban yang tepat adalah Membandingkan lebih banyak hari."
    ]
  },
  {
    "id": "BK-SMP-09",
    "kelas": 8,
    "mapel": "bahasa-inggris",
    "tanya": "Yesterday the team built a model bridge. Which word signals a past event most clearly?",
    "opsi": [
      "Team",
      "Bridge",
      "Yesterday"
    ],
    "kunci": "Yesterday",
    "hint": "Penanda waktu yang berarti kemarin menunjukkan masa lalu.",
    "langkah": [
      "Penanda waktu yang berarti kemarin menunjukkan masa lalu.",
      "Jawaban yang tepat adalah Yesterday."
    ]
  },
  {
    "id": "BK-SMP-10",
    "kelas": 8,
    "mapel": "bahasa-inggris",
    "tanya": "If the sky is clear, we will observe the stars. Kapan pengamatan dapat berlangsung menurut kalimat itu?",
    "opsi": [
      "Ketika hujan lebat",
      "Jika langit cerah",
      "Setelah semua tidur"
    ],
    "kunci": "Jika langit cerah",
    "hint": "Bagian sesudah if menyatakan syarat.",
    "langkah": [
      "Bagian sesudah if menyatakan syarat.",
      "Jawaban yang tepat adalah Jika langit cerah."
    ]
  },
  {
    "id": "BK-SMP-11",
    "kelas": 8,
    "mapel": "ipa",
    "tanya": "Kereta model bergerak lurus sejauh 24 m selama 6 detik. Berapa kelajuan rata-ratanya?",
    "opsi": [
      "4 m/s",
      "18 m/s",
      "144 m/s"
    ],
    "kunci": "4 m/s",
    "hint": "Kelajuan rata-rata diperoleh dari jarak dibagi waktu.",
    "langkah": [
      "Kelajuan rata-rata diperoleh dari jarak dibagi waktu.",
      "Jawaban yang tepat adalah 4 m/s."
    ]
  },
  {
    "id": "BK-SMP-12",
    "kelas": 8,
    "mapel": "ipa",
    "tanya": "Lampu A memakai 5 W dan lampu B memakai 8 W. Keduanya menyala selama 2 jam. Berapa selisih energi yang dipakai?",
    "opsi": [
      "3 Wh",
      "13 Wh",
      "6 Wh"
    ],
    "kunci": "6 Wh",
    "hint": "Selisih daya 3 W dikalikan 2 jam.",
    "langkah": [
      "Selisih daya 3 W dikalikan 2 jam.",
      "Jawaban yang tepat adalah 6 Wh."
    ]
  }
];

export const BADGE_DEFS = [
  {
    "id": "pemula",
    "nama": "Penjelajah Pemula",
    "syarat": "Selesaikan latihan atau misi pertamamu.",
    "ikon": "star"
  },
  {
    "id": "pantang",
    "nama": "Pantang Menyerah",
    "syarat": "Perbaiki jawaban yang sempat keliru hingga berhasil.",
    "ikon": "sparkles"
  },
  {
    "id": "angka",
    "nama": "Ahli Angka",
    "syarat": "Selesaikan minimal 3 latihan Matematika atau misi Angka.",
    "ikon": "calculator"
  },
  {
    "id": "buku",
    "nama": "Sahabat Buku",
    "syarat": "Selesaikan minimal 3 latihan Bahasa Indonesia atau Bahasa Inggris.",
    "ikon": "book-open-text"
  },
  {
    "id": "ilmuwan",
    "nama": "Ilmuwan Cilik",
    "syarat": "Selesaikan minimal 3 latihan IPAS/Sains atau Lab.",
    "ikon": "flask-conical"
  },
  {
    "id": "nusantara",
    "nama": "Penjelajah Nusantara",
    "syarat": "Selesaikan minimal 3 misi Rumah Adat Nusantara.",
    "ikon": "house"
  },
  {
    "id": "kolektor",
    "nama": "Kolektor Kostum",
    "syarat": "Miliki minimal 3 kostum Koko di koleksimu.",
    "ikon": "shirt"
  },
  {
    "id": "dunia13",
    "nama": "Penjelajah Lima Dunia",
    "syarat": "Kunjungi atau selesaikan aktivitas di berbagai dunia Koko (minimal 5 dunia).",
    "ikon": "globe"
  },
  {
    "id": "harian",
    "nama": "Penjelajah Harian",
    "syarat": "Selesaikan 3 misi harian dalam satu hari.",
    "ikon": "badge-check",
    "art": "lencana-harian"
  }
];
