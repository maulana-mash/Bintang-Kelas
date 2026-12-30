# -*- coding: utf-8 -*-
"""TKA Kelas 6 SD - Bahasa Indonesia (30 soal: 15 PG, 8 MCMA, 7 Kategori)."""

TEKS_MANGROVE = (
    '<div class="exStimBox202"><strong>Teks 1 · Sabuk Hijau Pesisir Surabaya</strong>'
    '<p>Hutan bakau (mangrove) di kawasan pesisir timur Surabaya memiliki peran penting bagi lingkungan kota. '
    'Akar napas pohon bakau mampu menahan laju ombak laut sehingga mencegah abrasi atau pengikisan daratan. '
    'Selain itu, lumpur di sela akar bakau menjadi tempat bertelur dan berlindung bagi kepiting, ikan kecil, serta udang. '
    'Kini, banyak pelajar berkunjung ke kawasan ekowisata ini untuk menanam bibit baru sambil belajar menjaga ekosistem pesisir. '
    'Namun, sampah plastik kiriman dari aliran sungai masih sering tersangkut di akar pohon sehingga kerja bakti pembersihan rutin sangat diperlukan.</p></div>'
)

TEKS_KOMPOS = (
    '<div class="exStimBox202"><strong>Teks 2 · Membuat Pupuk Kompos Sederhana</strong>'
    '<p>(1) Siapkan wadah berlubang kecil agar udara dapat keluar masuk. '
    '(2) Cacah daun kering dan sisa sayuran dapur menjadi potongan kecil agar lebih cepat terurai. '
    '(3) Masukkan lapisan tanah tipis setebal 3 cm, lalu tumpuk dengan bahan organik yang sudah dicacah. '
    '(4) Perciki air secukupnya supaya adonan lembap, tetapi tidak sampai tergenang. '
    '(5) Tutup rapat wadah dan aduk setiap seminggu sekali selama kurang lebih empat minggu hingga berwarna cokelat gelap dan berbau tanah segar.</p></div>'
)

TEKS_CERITA = (
    '<div class="exStimBox202"><strong>Teks 3 · Payung Biru di Halte</strong>'
    '<p>Hujan turun deras ketika Ardi bersiap pulang dari latihan pramuka. Ia hanya memiliki sebuah payung biru yang cukup untuk dua orang. '
    'Di sudut halte, seorang kakek pedagang koran berdiri memeluk kardus dagangannya yang mulai lembap. Ardi sempat bimbang karena ia '
    'harus berjalan kaki melewati gang yang cukup jauh. Akhirnya, Ardi menghampiri kakek itu dan menawarkan payungnya sampai ke teras masjid di seberang jalan. '
    'Meski bahu kanannya basah kuyup, hati Ardi terasa hangat saat kakek itu tersenyum dan mendoakannya.</p></div>'
)

INFOGRAFIS_AIR = (
    '<table class="exTbl202"><thead><tr><th>Kegiatan Rumah Tangga</th><th>Rata-rata Air Terpakai</th><th>Tips Hemat</th></tr></thead>'
    '<tbody><tr><td>Mandi dengan pancuran (5 menit)</td><td>45 liter</td><td>Matikan keran saat menyabuni badan</td></tr>'
    '<tr><td>Mandi dengan gayung dari bak</td><td>70 liter</td><td>Gunakan gayung berukuran kecil</td></tr>'
    '<tr><td>Menyikat gigi (keran dibiarkan mengalir)</td><td>12 liter</td><td>Gunakan 1 gelas air saja (0,25 liter)</td></tr>'
    '<tr><td>Menyiram tanaman dengan selang</td><td>60 liter</td><td>Pakai gembor atau air bilasan cucian beras</td></tr></tbody></table>'
)

def build():
    soal = [
        # --- 15 PG ---
        {
            "type": "pg",
            "stimulus": TEKS_MANGROVE,
            "tanya": "Ide pokok paragraf yang dibahas pada Teks 1 adalah ....",
            "opsi": [
                "Cara menangkap ikan dan udang di pesisir timur Surabaya",
                "Manfaat penting hutan bakau beserta tantangan sampah plastik di pesisir Surabaya",
                "Jenis pohon pelindung di tengah kota besar Indonesia",
                "Jumlah pelajar yang mengikuti lomba menulis bertema laut",
            ],
            "kunci": "Manfaat penting hutan bakau beserta tantangan sampah plastik di pesisir Surabaya",
            "langkah": [
                "Kalimat awal memperkenalkan peran penting hutan bakau, kalimat tengah menjelaskan fungsi akar dan habitat, dan kalimat akhir menyinggung tantangan sampah plastik.",
                "Jadi ide pokoknya mencakup manfaat hutan bakau sekaligus tantangan sampah plastik.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_MANGROVE,
            "tanya": "Makna kata abrasi pada Teks 1 adalah ....",
            "opsi": [
                "Penanaman kembali hutan yang gundul",
                "Pengikisan daratan pantai akibat hempasan ombak laut",
                "Pertumbuhan udang di dalam tambak air tawar",
                "Pencemaran udara akibat asap kendaraan bermotor",
            ],
            "kunci": "Pengikisan daratan pantai akibat hempasan ombak laut",
            "langkah": [
                "Teks langsung menjelaskan padanannya: 'abrasi atau pengikisan daratan'.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_MANGROVE,
            "tanya": "Menurut Teks 1, mengapa kerja bakti pembersihan rutin sangat diperlukan di hutan bakau?",
            "opsi": [
                "Karena akar pohon bakau sering rontok pada musim hujan",
                "Karena ikan kecil sering berpindah ke sungai",
                "Karena sampah plastik dari sungai masih sering tersangkut di akar bakau",
                "Karena jumlah pengunjung dilarang membawa tas kain",
            ],
            "kunci": "Karena sampah plastik dari sungai masih sering tersangkut di akar bakau",
            "langkah": [
                "Kalimat terakhir menegaskan hubungan sebab-akibat sampah plastik dengan perlunya kerja bakti pembersihan.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_KOMPOS,
            "tanya": "Tujuan utama penulisan Teks 2 adalah ....",
            "opsi": [
                "Menceritakan pengalaman masa kecil berkebun di desa",
                "Memandu pembaca membuat pupuk kompos secara bertahap",
                "Membujuk pembaca agar membeli pupuk kemasan mahal",
                "Mendeskripsikan warna bunga yang tumbuh di taman kota",
            ],
            "kunci": "Memandu pembaca membuat pupuk kompos secara bertahap",
            "langkah": [
                "Teks 2 menggunakan langkah bernomor dan kata kerja perintah (siapkan, cacah, masukkan, perciki, tutup) sehingga termasuk teks prosedur.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_KOMPOS,
            "tanya": "Mengapa daun kering dan sisa sayuran perlu dicacah kecil pada langkah (2)?",
            "opsi": [
                "Supaya aromanya berubah menjadi wangi bunga",
                "Supaya tidak menarik serangga sama sekali",
                "Supaya bahan organik lebih cepat terurai menjadi kompos",
                "Supaya wadah tidak memerlukan lubang udara",
            ],
            "kunci": "Supaya bahan organik lebih cepat terurai menjadi kompos",
            "langkah": [
                "Langkah (2) menyatakan secara tersurat tujuan pencacahan: 'agar lebih cepat terurai'.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_CERITA,
            "tanya": "Amanat yang dapat dipetik dari tindakan Ardi pada Teks 3 adalah ....",
            "opsi": [
                "Hindari keluar rumah ketika langit mulai mendung",
                "Kerelaan berbagi kepada orang yang membutuhkan membawa kebaikan",
                "Sebaiknya koran tidak dijual ketika musim hujan tiba",
                "Selalu berjalan cepat agar tidak terkena tetesan air hujan",
            ],
            "kunci": "Kerelaan berbagi kepada orang yang membutuhkan membawa kebaikan",
            "langkah": [
                "Meskipun harus menempuh jalan jauh dan bahunya basah, Ardi tetap memilih menolong kakek pedagang koran.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_CERITA,
            "tanya": "Perasaan Ardi setelah mengantar kakek hingga teras masjid adalah ....",
            "opsi": ["Menyesal dan kesal", "Cemas dan takut", "Tulus dan bahagia", "Kecewa dan marah"],
            "kunci": "Tulus dan bahagia",
            "langkah": [
                "Ungkapan 'hati Ardi terasa hangat saat kakek itu tersenyum' menggambarkan rasa lega, tulus, dan bahagia.",
            ],
        },
        {
            "type": "pg",
            "stimulus": INFOGRAFIS_AIR,
            "tanya": "Berdasarkan tabel penghematan air di atas, jika Nisa beralih dari menyikat gigi dengan keran mengalir menjadi menggunakan 1 gelas air setiap hari (1 kali sehari), berapa liter air yang dihemat dalam 4 hari?",
            "opsi": ["11,75 liter", "23,5 liter", "47 liter", "48 liter"],
            "kunci": "47 liter",
            "langkah": [
                "Penghematan per kali = 12 − 0,25 = 11,75 liter.",
                "Selama 4 hari = 4 × 11,75 = 47 liter.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Kalimat manakah yang penulisan ejaan dan huruf kapitalnya sesuai EYD Edisi V?",
            "opsi": [
                "Ibu membeli Jeruk Bali dan Gula Jawa di pasar traditional.",
                "Pada hari senin, kami berkunjung ke museum Negeri surabaya.",
                "Ayah membawa oleh-oleh gula jawa dari Kota Yogyakarta.",
                "Adik sangat menyukai pisang ambon dari pulau jawa.",
            ],
            "kunci": "Ayah membawa oleh-oleh gula jawa dari Kota Yogyakarta.",
            "langkah": [
                "Menurut EYD V, nama jenis makanan seperti gula jawa dan jeruk bali ditulis huruf kecil, sedangkan nama geografis resmi (Kota Yogyakarta) diawali huruf kapital.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Kalimat berikut yang merupakan bentuk kalimat efektif adalah ....",
            "opsi": [
                "Para siswa-siswa sedang berkumpul di lapangan upacara.",
                "Hadirin sekalian dipersilakan untuk segera duduk kembali.",
                "Siswa kelas enam mengikuti kerja bakti membersihkan perpustakaan.",
                "Rina sangat rajin sekali membaca buku ensiklopedia setiap sore.",
            ],
            "kunci": "Siswa kelas enam mengikuti kerja bakti membersihkan perpustakaan.",
            "langkah": [
                "Opsi lain mengandung pemborosan kata (para siswa-siswa, hadirin sekalian, sangat rajin sekali).",
            ],
        },
        {
            "type": "pg",
            "tanya": "Pilih pasangan kata baku yang tepat sesuai KBBI!",
            "opsi": [
                "apotik dan aktifitas",
                "apotek dan aktivitas",
                "nasehat dan praktek",
                "resiko dan ijin",
            ],
            "kunci": "apotek dan aktivitas",
            "langkah": [
                "Bentuk baku menurut KBBI adalah apotek, aktivitas, nasihat, praktik, risiko, dan izin.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Perhatikan kalimat: \"Pagi itu angin membelai dedaunan bambu dengan lembut.\" Majas yang digunakan pada kalimat tersebut adalah ....",
            "opsi": ["Hiperbola", "Personifikasi", "Simile", "Metafora"],
            "kunci": "Personifikasi",
            "langkah": [
                "Angin (benda mati) digambarkan memiliki perilaku manusia yaitu 'membelai'. Itulah majas personifikasi.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sinonim kata 'kolaborasi' dalam kalimat \"Proyek taman sekolah berhasil berkat kolaborasi siswa dan guru\" adalah ....",
            "opsi": ["Persaingan", "Kerja sama", "Perpisahan", "Perdebatan"],
            "kunci": "Kerja sama",
            "langkah": [
                "Kolaborasi berarti bekerja bersama-sama untuk mencapai tujuan bersama.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Penggunaan tanda koma yang tepat sesuai EYD Edisi V terdapat pada kalimat ....",
            "opsi": [
                "Ibu membeli bayam, wortel, dan tahu di warung.",
                "Ibu, membeli bayam wortel dan tahu di warung.",
                "Karena hujan deras maka kami, berteduh di teras.",
                "Adik sudah makan, tetapi ia masih, ingin roti.",
            ],
            "kunci": "Ibu membeli bayam, wortel, dan tahu di warung.",
            "langkah": [
                "Tanda koma digunakan untuk memisahkan unsur-unsur dalam perincian lebih dari dua hal, termasuk sebelum kata 'dan'.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Perhatikan penggalan pantun berikut:\n\"Pergi ke pasar membeli mangga,\nMangga manis dibelah dua.\n...\n...\"\nLarik isi yang tepat untuk melengkapi pantun tersebut adalah ....",
            "opsi": [
                "Ayo kita rajin membaca,\nAgar ilmu semakin tua.",
                "Berbagi ilmu ringan tenaga,\nAgar sukses bersama semua.",
                "Bunga mawar di tepi tangga,\nDaunnya hijau di pagi ceria.",
                "Jika hati suka berbangga,\nTeman pun datang membawa doa.",
            ],
            "kunci": "Berbagi ilmu ringan tenaga,\nAgar sukses bersama semua.",
            "langkah": [
                "Sajak sampiran berpola -ga dan -ua (a-b), sehingga larik isi harus berakhiran -ga dan -ua (tenaga / semua) sekaligus menyampaikan nasihat yang padu.",
            ],
        },
        # --- 8 MCMA ---
        {
            "type": "mcma",
            "stimulus": TEKS_MANGROVE,
            "tanya": "Berdasarkan Teks 1, manfaat hutan bakau bagi lingkungan pesisir meliputi .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Menahan laju ombak laut untuk mencegah abrasi",
                "Menjadi tempat bertelur dan berlindung bagi kepiting serta ikan kecil",
                "Mengubah air laut langsung menjadi air minum manis",
                "Menjadi tempat belajar menjaga ekosistem pesisir bagi pelajar",
            ],
            "kunci": [
                "Menahan laju ombak laut untuk mencegah abrasi",
                "Menjadi tempat bertelur dan berlindung bagi kepiting serta ikan kecil",
                "Menjadi tempat belajar menjaga ekosistem pesisir bagi pelajar",
            ],
            "langkah": [
                "Ketiga fungsi tersebut disebutkan langsung dalam teks, sedangkan mengubah air laut menjadi air minum tidak pernah disebut.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TEKS_KOMPOS,
            "tanya": "Ciri keberhasilan pembuatan kompos dan syarat kelembapan pada Teks 2 adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Wadah harus diberi lubang kecil agar udara keluar masuk",
                "Adonan harus tergenang air supaya cepat membusuk",
                "Hasil akhir berwarna cokelat gelap",
                "Hasil akhir berbau tanah segar",
            ],
            "kunci": [
                "Wadah harus diberi lubang kecil agar udara keluar masuk",
                "Hasil akhir berwarna cokelat gelap",
                "Hasil akhir berbau tanah segar",
            ],
            "langkah": [
                "Teks menegaskan agar adonan 'tidak sampai tergenang'. Tiga pernyataan lainnya sesuai isi teks.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TEKS_CERITA,
            "tanya": "Sifat tokoh Ardi yang tergambar dalam Teks 3 adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": ["Peduli terhadap sesama", "Suka mengeluh", "Rela berkorban", "Santun"],
            "kunci": ["Peduli terhadap sesama", "Rela berkorban", "Santun"],
            "langkah": [
                "Ardi menawarkan payungnya walau bahunya basah kuyup dan tidak pernah mengeluh.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": INFOGRAFIS_AIR,
            "tanya": "Manakah pernyataan yang sesuai dengan isi tabel penghematan air? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Mandi dengan pancuran 5 menit lebih hemat 25 liter dibanding gayung",
                "Air bilasan cucian beras dapat dipakai untuk menyiram tanaman",
                "Menyikat gigi dengan keran mengalir memakai lebih sedikit air daripada 1 gelas",
                "Matikan keran saat menyabuni badan merupakan tips mandi pancuran",
            ],
            "kunci": [
                "Mandi dengan pancuran 5 menit lebih hemat 25 liter dibanding gayung",
                "Air bilasan cucian beras dapat dipakai untuk menyiram tanaman",
                "Matikan keran saat menyabuni badan merupakan tips mandi pancuran",
            ],
            "langkah": [
                "Selisih gayung dan pancuran = 70 − 45 = 25 liter. Pernyataan sikat gigi keran mengalir memakai lebih sedikit air daripada 1 gelas terbalik karena 12 liter > 0,25 liter.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Manakah kalimat yang mengandung kata TIDAK baku? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Jadwal keberangkatan kereta tertulis sangat jelas.",
                "Kami harus antri selama dua puluh menit di loket.",
                "Kakak membeli obat flu di apotik dekat persimpangan.",
                "Sistem pengairan sawah itu sudah diperbaiki warga.",
            ],
            "kunci": [
                "Kami harus antri selama dua puluh menit di loket.",
                "Kakak membeli obat flu di apotik dekat persimpangan.",
            ],
            "langkah": [
                "Bentuk baku KBBI adalah antre (bukan antri) dan apotek (bukan apotik). Kata jadwal dan sistem sudah baku.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Kalimat manakah yang menyatakan FAKTA (bukan opini)? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Proklamasi Kemerdekaan Indonesia dibacakan pada 17 Agustus 1945.",
                "Menurutku, rasa buah mangga jauh lebih lezat daripada jeruk.",
                "Air murni pada tekanan 1 atm mendidih pada suhu 100 °C.",
                "Liburan ke pantai pasti terasa paling menyenangkan bagi semua anak.",
            ],
            "kunci": [
                "Proklamasi Kemerdekaan Indonesia dibacakan pada 17 Agustus 1945.",
                "Air murni pada tekanan 1 atm mendidih pada suhu 100 °C.",
            ],
            "langkah": [
                "Fakta dapat dibuktikan kebenarannya secara objektif melalui sejarah atau pengukuran ilmiah.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Penggunaan kata depan 'di' yang BENAR (dipisah karena menunjuk tempat) terdapat pada kalimat .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Buku catatan itu disimpan di dalam laci.",
                "Sampah organik di olah menjadi pupuk kompos.",
                "Upacara bendera diadakan di halaman sekolah.",
                "Kue bolu buatan ibu disantap bersama keluarga.",
            ],
            "kunci": [
                "Buku catatan itu disimpan di dalam laci.",
                "Upacara bendera diadakan di halaman sekolah.",
                "Kue bolu buatan ibu disantap bersama keluarga.",
            ],
            "langkah": [
                "Imbuhan di- pada kata kerja pasif ('diolah') harus ditulis serangkai, sedangkan kata depan 'di' penunjuk tempat dipisah.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Ciri-ciri sebuah iklan layanan masyarakat yang baik antara lain .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Memakai kalimat singkat, jelas, dan mudah diingat",
                "Bertujuan mengajak masyarakat melakukan hal positif",
                "Memuat informasi bohong agar cepat ramai",
                "Didukung ilustrasi yang relevan dengan pesan",
            ],
            "kunci": [
                "Memakai kalimat singkat, jelas, dan mudah diingat",
                "Bertujuan mengajak masyarakat melakukan hal positif",
                "Didukung ilustrasi yang relevan dengan pesan",
            ],
            "langkah": [
                "Iklan layanan masyarakat harus jujur, singkat, edukatif, dan tidak mengandung informasi menyesatkan.",
            ],
        },
        # --- 7 Kategori ---
        {
            "type": "kategori",
            "stimulus": TEKS_MANGROVE,
            "tanya": "Tentukan Benar atau Salah untuk setiap pernyataan berdasarkan Teks 1.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Teks tersebut termasuk jenis teks eksplanasi/informasi faktual.", "kunci": "Benar"},
                {"teks": "Akar pohon bakau justru mempercepat pengikisan daratan.", "kunci": "Salah"},
                {"teks": "Pelajar turut serta menanam bibit baru di kawasan ekowisata.", "kunci": "Benar"},
            ],
            "langkah": [
                "Akar bakau menahan ombak untuk mencegah abrasi, bukan mempercepat pengikisan.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TEKS_KOMPOS,
            "tanya": "Periksa urutan dan isi Teks 2. Tentukan Sesuai atau Tidak Sesuai.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Pengadukan adonan dilakukan setiap hari selama satu bulan.", "kunci": "Tidak Sesuai"},
                {"teks": "Lapisan tanah dimasukkan tipis setebal kurang lebih 3 cm.", "kunci": "Sesuai"},
                {"teks": "Wadah harus ditutup rapat setelah diberi percikan air.", "kunci": "Sesuai"},
            ],
            "langkah": [
                "Pengadukan dilakukan setiap seminggu sekali (bukan setiap hari).",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TEKS_CERITA,
            "tanya": "Perhatikan unsur intrinsik pada Teks 3. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Latar tempat awal cerita berada di sebuah halte.", "kunci": "Benar"},
                {"teks": "Sudut pandang pengarang menggunakan orang pertama ('aku').", "kunci": "Salah"},
                {"teks": "Konflik cerita muncul saat Ardi bimbang berbagi payung dengan kakek.", "kunci": "Benar"},
            ],
            "langkah": [
                "Cerita menyebut nama tokoh 'Ardi' dan 'ia' sehingga menggunakan sudut pandang orang ketiga.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": INFOGRAFIS_AIR,
            "tanya": "Tentukan Benar atau Salah berdasarkan data penghematan air pada tabel.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Menyiram tanaman dengan selang memakai air paling banyak di antara semua kegiatan pada tabel.", "kunci": "Salah"},
                {"teks": "Selisih mandi gayung dan mandi pancuran 5 menit adalah 25 liter.", "kunci": "Benar"},
                {"teks": "Menggunakan 1 gelas air saat sikat gigi menghemat lebih dari 10 liter tiap kali.", "kunci": "Benar"},
            ],
            "langkah": [
                "Mandi gayung (70 liter) lebih besar daripada menyiram dengan selang (60 liter), sehingga pernyataan pertama Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Amati penulisan kalimat langsung berikut. Tentukan Benar atau Salah sesuai EYD Edisi V.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Ibu bertanya, \"Apakah tugas matematikamu sudah selesai?\"", "kunci": "Benar"},
                {"teks": "\"Saya akan membantu menyapu halaman,\" kata Bimo.", "kunci": "Benar"},
                {"teks": "\"Besok kita latihan sepak bola\". ujar Fahri.", "kunci": "Salah"},
            ],
            "langkah": [
                "Pada kalimat ketiga seharusnya memakai tanda koma di dalam tanda petik sebelum 'ujar', bukan tanda titik di luar petik.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Tentukan apakah setiap pernyataan merupakan kalimat utama yang memiliki unsur lengkap S-P-O.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Dokter memeriksa kesehatan pasien di klinik.", "kunci": "Sesuai"},
                {"teks": "Di bawah pohon beringin yang sangat rindang itu.", "kunci": "Tidak Sesuai"},
                {"teks": "Sinta membaca buku sejarah nasional.", "kunci": "Sesuai"},
            ],
            "langkah": [
                "Pernyataan kedua hanya berupa keterangan tempat tanpa subjek maupun predikat.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Perhatikan pasangan antonim (lawan kata). Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Lawan kata dari 'hemat' adalah 'boros'.", "kunci": "Benar"},
                {"teks": "Lawan kata dari 'nyata' adalah 'fiktif'.", "kunci": "Benar"},
                {"teks": "Lawan kata dari 'stabil' adalah 'tetap'.", "kunci": "Salah"},
            ],
            "langkah": [
                "Stabil bersinonim dengan tetap; lawan katanya adalah labil atau berubah-ubah.",
            ],
        },
    ]
    return {
        "id": "TKA-6-bahasa-indonesia",
        "kode": "TKA",
        "kelas": 6,
        "mapel": "bahasa-indonesia",
        "mapelLabel": "Bahasa Indonesia",
        "durasiMenit": 75,
        "deskripsi": "30 soal format resmi TKA Kemendikdasmen: 15 PG sederhana, 8 PGK MCMA, dan 7 PGK kategori berbasis teks bacaan dan tabel.",
        "soal": soal,
    }
