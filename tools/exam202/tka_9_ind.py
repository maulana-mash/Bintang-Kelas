# -*- coding: utf-8 -*-
"""TKA Kelas 9 SMP - Bahasa Indonesia (30 soal: 15 PG, 8 MCMA, 7 Kategori)."""

TEKS_SURYA = (
    '<div class="exStimBox202"><strong>Teks 1 · Transisi Energi Surya di Sekolah</strong>'
    '<p>Penggunaan panel surya atap di lingkungan sekolah mulai berkembang sebagai langkah nyata pengurangan emisi karbon. '
    'Energi matahari yang melimpah di negara tropis dapat diubah langsung menjadi listrik untuk menghidupkan lampu kelas dan kipas angin pada siang hari. '
    'Meski biaya pemasangan awal tergolong tinggi, beban tagihan listrik bulanan menurun signifikan sehingga modal dapat kembali dalam beberapa tahun. '
    'Keunggulan tambahan lainnya ialah fungsi panel tersebut sebagai laboratorium terbuka bagi siswa untuk mempelajari prinsip energi terbarukan secara langsung.</p></div>'
)

TEKS_CERPEN = (
    '<div class="exStimBox202"><strong>Teks 2 · Jam Dinding Ruang OSIS</strong>'
    '<p>Menjelang rapat penentuan tema pentas seni, Raka menatap jam dinding yang jarumnya terus bergerak. '
    'Dua kubu di kelas berbeda pendapat tajam: satu kelompok ingin menampilkan drama sejarah, sementara kelompok lain mengusulkan konser akustik modern. '
    'Alih-alih memaksakan pendapat pribadi sebagai ketua panitia, Raka menuliskan kelebihan dan kendala tiap usulan di papan tulis. '
    'Dua puluh menit kemudian, tercapailah jalan tengah yang mengejutkan semua orang: pertunjukan drama sejarah yang diiringi musik akustik karya siswa sendiri. '
    'Sorak ringan pecah, dan tidak ada lagi wajah cemberut di ruang itu.</p></div>'
)

TEKS_DISKUSI = (
    '<div class="exStimBox202"><strong>Teks 3 · Menakar Waktu Layar bagi Remaja</strong>'
    '<p>(1) Perkembangan gawai mempermudah remaja mengakses sumber belajar daring serta berdiskusi lintas kota secara instan. '
    '(2) Namun, paparan layar berlebihan menjelang tidur terbukti dapat menurunkan kualitas istirahat dan konsentrasi keesokan harinya. '
    '(3) Penelitian kesehatan menyarankan pembatasan hiburan layar di luar tugas sekolah agar waktu tidur tetap mencukupi minimal 8 jam. '
    '(4) Oleh sebab itu, remaja perlu menyepakati jadwal penggunaan gawai yang seimbang antara kebutuhan belajar, olahraga, dan interaksi langsung bersama keluarga.</p></div>'
)

TABEL_PERPUS = (
    '<table class="exTbl202"><thead><tr><th>Kategori Buku</th><th>Semester 1</th><th>Semester 2</th><th>Perubahan</th></tr></thead>'
    '<tbody><tr><td>Sains Populer</td><td>140</td><td>185</td><td>+45</td></tr>'
    '<tr><td>Fiksi Remaja</td><td>220</td><td>210</td><td>−10</td></tr>'
    '<tr><td>Sejarah &amp; Budaya</td><td>95</td><td>130</td><td>+35</td></tr>'
    '<tr><td>Teknologi &amp; Koding</td><td>80</td><td>150</td><td>+70</td></tr></tbody></table>'
)

def build():
    soal = [
        # --- 15 PG ---
        {
            "type": "pg",
            "stimulus": TEKS_SURYA,
            "tanya": "Gagasan utama yang dikemukakan penulis pada Teks 1 adalah ....",
            "opsi": [
                "Kekurangan fatal panel surya sehingga tidak cocok di Indonesia",
                "Potensi, tantangan biaya awal, dan nilai edukasi panel surya di sekolah",
                "Perbandingan harga kipas angin dengan lampu neon di kelas",
                "Sejarah penemuan listrik tenaga air di negara tropis",
            ],
            "kunci": "Potensi, tantangan biaya awal, dan nilai edukasi panel surya di sekolah",
            "langkah": [
                "Paragraf merangkum manfaat energi surya, kendala biaya awal yang dapat kembali, serta perannya sebagai sarana pembelajaran siswa.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_SURYA,
            "tanya": "Makna istilah 'energi terbarukan' dalam konteks Teks 1 adalah ....",
            "opsi": [
                "Energi yang berasal dari bahan bakar fosil seperti batu bara",
                "Sumber energi alam yang dapat diperbarui secara berkelanjutan seperti sinar matahari",
                "Energi listrik yang hanya dapat digunakan satu kali pakai",
                "Biaya listrik bulanan yang terus meningkat setiap tahun",
            ],
            "kunci": "Sumber energi alam yang dapat diperbarui secara berkelanjutan seperti sinar matahari",
            "langkah": [
                "Panel surya memanfaatkan cahaya matahari yang tersedia terus-menerus dan tidak habis dalam skala manusia.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_SURYA,
            "tanya": "Konjungsi 'Meski' pada kalimat ketiga Teks 1 berfungsi menyatakan hubungan ....",
            "opsi": ["Sebab-akibat", "Syarat", "Pertentangan (konsesif)", "Tujuan"],
            "kunci": "Pertentangan (konsesif)",
            "langkah": [
                "Kata 'meski' mempertentangkan biaya pemasangan awal yang tinggi dengan penurunan tagihan listrik bulanan.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_CERPEN,
            "tanya": "Karakter kepemimpinan Raka dalam Teks 2 paling tepat digambarkan sebagai pribadi yang ....",
            "opsi": [
                "Otoriter dan menolak masukan",
                "Demokratis dan solutif",
                "Ragu-ragu dan pasrah",
                "Emosional dan memihak",
            ],
            "kunci": "Demokratis dan solutif",
            "langkah": [
                "Raka menampung dua pandangan, memetakan kelebihan serta kendala di papan tulis, lalu memandu lahirnya solusi gabungan.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_CERPEN,
            "tanya": "Bukti kalimat yang menunjukkan konflik dalam Teks 2 terselesaikan secara damai adalah ....",
            "opsi": [
                "Menjelang rapat penentuan tema pentas seni, Raka menatap jam dinding.",
                "Dua kubu di kelas berbeda pendapat tajam.",
                "Sorak ringan pecah, dan tidak ada lagi wajah cemberut di ruang itu.",
                "Raka menuliskan kelebihan dan kendala tiap usulan di papan tulis.",
            ],
            "kunci": "Sorak ringan pecah, dan tidak ada lagi wajah cemberut di ruang itu.",
            "langkah": [
                "Resolusi konflik ditunjukkan oleh penerimaan bersama dan suasana hangat setelah jalan tengah tercapai.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_DISKUSI,
            "tanya": "Kalimat mana pada Teks 3 yang memuat SIMPULAN atau saran utama penulis?",
            "opsi": ["Kalimat (1)", "Kalimat (2)", "Kalimat (3)", "Kalimat (4)"],
            "kunci": "Kalimat (4)",
            "langkah": [
                "Penanda 'Oleh sebab itu' pada kalimat (4) mengantarkan simpulan dan saran keseimbangan jadwal gawai.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TEKS_DISKUSI,
            "tanya": "Struktur argumen yang tampak pada Teks 3 secara berurutan adalah ....",
            "opsi": [
                "Saran → Argumen kontra → Fakta sejarah → Orientasi",
                "Argumen pro → Argumen kontra → Bukti pendukung → Simpulan/saran",
                "Orientasi → Komplikasi → Klimaks → Koda",
                "Definisi → Langkah alat → Penutup",
            ],
            "kunci": "Argumen pro → Argumen kontra → Bukti pendukung → Simpulan/saran",
            "langkah": [
                "Teks (1) manfaat gawai, (2) risiko layar berlebih, (3) anjuran kesehatan tidur, (4) simpulan jalan tengah.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TABEL_PERPUS,
            "tanya": "Berdasarkan tabel peminjaman perpustakaan di atas, kategori buku yang mengalami kenaikan persentase PALING TINGGI dari Semester 1 ke Semester 2 adalah ....",
            "opsi": ["Sains Populer", "Fiksi Remaja", "Sejarah & Budaya", "Teknologi & Koding"],
            "kunci": "Teknologi & Koding",
            "langkah": [
                "Sains Populer: 45/140 ≈ 32%. Sejarah & Budaya: 35/95 ≈ 37%. Teknologi & Koding: 70/80 = 87,5% (tertinggi).",
            ],
        },
        {
            "type": "pg",
            "tanya": "Kalimat yang menggunakan bentuk kata baku dan efektif sesuai EYD Edisi V adalah ....",
            "opsi": [
                "Mereka saling bersalaman satu sama lain di depan ruang kelas.",
                "Kami telah menganalisis data percobaan fisika tersebut secara cermat.",
                "Dia merubah jadwal latihan karena ada kegiatan mendadak.",
                "Panitia menyusun rencana anggaran dengan sangat amat teliti sekali.",
            ],
            "kunci": "Kami telah menganalisis data percobaan fisika tersebut secara cermat.",
            "langkah": [
                "Bentuk baku adalah 'menganalisis' dan 'mengubah' (bukan 'merubah'). Opsi lain juga pleonastis.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Perhatikan kalimat berikut: \"Meskipun sudah membaca petunjuk, masih banyak peserta yang keliru mengisi formulir.\" Kalimat tersebut termasuk jenis kalimat ....",
            "opsi": [
                "Kalimat tunggal",
                "Kalimat majemuk setara",
                "Kalimat majemuk bertingkat",
                "Kalimat perintah",
            ],
            "kunci": "Kalimat majemuk bertingkat",
            "langkah": [
                "Terdapat klausa subordinatif ('Meskipun sudah membaca petunjuk') sebagai anak kalimat dan klausa utama sebagai induk kalimat.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Penulisan gabungan kata serapan dan unsur terikat yang benar sesuai EYD Edisi V adalah ....",
            "opsi": [
                "pasca panen, anti korupsi, non aktif",
                "pascapanen, antikorupsi, nonaktif",
                "pasca-panen, anti-korupsi, non-aktif",
                "pasca Panen, anti Korupsi, non Aktif",
            ],
            "kunci": "pascapanen, antikorupsi, nonaktif",
            "langkah": [
                "Unsur terikat (pasca-, anti-, non-) ditulis serangkai dengan kata dasar yang diawali huruf kecil.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Kalimat berikut yang mengandung makna KONOTATIF (kiasan) adalah ....",
            "opsi": [
                "Tangan kanan ayah terkilir ketika mengangkat lemari kayu.",
                "Dika menjadi tangan kanan ketua panitia dalam mengurus perlengkapan.",
                "Panjang meja kerja itu tepat 120 sentimeter.",
                "Air hujan menggenangi halaman parkir bagian timur.",
            ],
            "kunci": "Dika menjadi tangan kanan ketua panitia dalam mengurus perlengkapan.",
            "langkah": [
                "'Tangan kanan' pada kalimat tentang Dika bermakna kiasan yaitu orang kepercayaan/pembantu utama.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Tujuan utama paragraf persuasi dalam sebuah artikel lingkungan sekolah adalah ....",
            "opsi": [
                "Menghibur pembaca dengan kisah fiksi luar angkasa",
                "Mengajak pembaca mengubah perilaku menjaga kebersihan melalui alasan logis",
                "Menjelaskan silsilah raja-raja Nusantara",
                "Membuat laporan keuangan koperasi secara rinci",
            ],
            "kunci": "Mengajak pembaca mengubah perilaku menjaga kebersihan melalui alasan logis",
            "langkah": [
                "Teks persuasi bertujuan memengaruhi atau mengajak pembaca berdasarkan bukti dan penalaran.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Manakah penggunaan tanda titik koma (;) yang tepat sesuai EYD Edisi V?",
            "opsi": [
                "Ayah; membeli kopi di pasar pagi.",
                "Hari sudah malam; anak-anak masih berdiskusi di beranda.",
                "Kita harus rajin belajar; agar cepat lulus.",
                "Rina membawa; buku, pensil, dan penggaris.",
            ],
            "kunci": "Hari sudah malam; anak-anak masih berdiskusi di beranda.",
            "langkah": [
                "Tanda titik koma dapat menggantikan kata penghubung untuk memisahkan kalimat setara di dalam kalimat majemuk.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Makna imbuhan me-kan pada kalimat \"Petugas menaikkan bendera Merah Putih dengan khidmat\" adalah ....",
            "opsi": [
                "Melakukan pekerjaan untuk orang lain",
                "Menyebabkan sesuatu menjadi naik (kausatif)",
                "Berubah menyerupai benda",
                "Melakukan secara berulang-ulang",
            ],
            "kunci": "Menyebabkan sesuatu menjadi naik (kausatif)",
            "langkah": [
                "Menaikkan bermakna membuat bendera bergerak ke atas/menjadi naik.",
            ],
        },
        # --- 8 MCMA ---
        {
            "type": "mcma",
            "stimulus": TEKS_SURYA,
            "tanya": "Pernyataan yang didukung langsung oleh Teks 1 adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Panel surya membantu mengurangi emisi karbon",
                "Energi matahari di negara tropis terbatas dan cepat habis",
                "Tagihan listrik bulanan menurun setelah pemasangan panel",
                "Panel surya dapat menjadi sarana belajar langsung siswa",
            ],
            "kunci": [
                "Panel surya membantu mengurangi emisi karbon",
                "Tagihan listrik bulanan menurun setelah pemasangan panel",
                "Panel surya dapat menjadi sarana belajar langsung siswa",
            ],
            "langkah": [
                "Teks menyebut energi matahari justru 'melimpah', bukan terbatas dan cepat habis.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TEKS_CERPEN,
            "tanya": "Nilai moral dan sosial yang terkandung pada Teks 2 antara lain .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Musyawarah dapat melahirkan gagasan kreatif yang merangkul semua pihak",
                "Ketua panitia wajib memaksakan keinginannya demi efisiensi waktu",
                "Menghargai perbedaan pendapat mencegah perpecahan kelompok",
                "Perpaduan tradisi sejarah dan karya modern dapat berjalan selaras",
            ],
            "kunci": [
                "Musyawarah dapat melahirkan gagasan kreatif yang merangkul semua pihak",
                "Menghargai perbedaan pendapat mencegah perpecahan kelompok",
                "Perpaduan tradisi sejarah dan karya modern dapat berjalan selaras",
            ],
            "langkah": [
                "Teks jelas menolak pemaksaan kehendak pribadi ketua panitia.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TABEL_PERPUS,
            "tanya": "Simpulan akurat berdasarkan tabel peminjaman perpustakaan di atas adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Semua kategori buku mengalami kenaikan peminjaman",
                "Kategori Fiksi Remaja tetap paling banyak dipinjam pada kedua semester",
                "Total kenaikan bersih keempat kategori adalah +140 peminjaman",
                "Teknologi & Koding mencatat pertambahan jumlah eksemplar terbesar",
            ],
            "kunci": [
                "Kategori Fiksi Remaja tetap paling banyak dipinjam pada kedua semester",
                "Total kenaikan bersih keempat kategori adalah +140 peminjaman",
                "Teknologi & Koding mencatat pertambahan jumlah eksemplar terbesar",
            ],
            "langkah": [
                "Fiksi Remaja justru turun −10 (tetapi tetap tertinggi: 220 dan 210). Total perubahan = 45 − 10 + 35 + 70 = +140.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Manakah kalimat yang menggunakan penulisan angka dan lambang bilangan yang BENAR sesuai EYD Edisi V? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Dua puluh lima peserta hadir dalam seminar literasi pagi ini.",
                "25 peserta hadir dalam seminar literasi pagi ini.",
                "Tim kami membeli 12 buku referensi dan 5 kamus bahasa.",
                "Persentase kehadiran mencapai 95 persen.",
            ],
            "kunci": [
                "Dua puluh lima peserta hadir dalam seminar literasi pagi ini.",
                "Tim kami membeli 12 buku referensi dan 5 kamus bahasa.",
                "Persentase kehadiran mencapai 95 persen.",
            ],
            "langkah": [
                "Menurut EYD V, bilangan di awal kalimat tidak boleh ditulis dengan angka Arab ('25 peserta'). Harus dieja dengan huruf.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Pasangan kalimat berikut yang memuat KESALAHAN kata tidak baku adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Silakan mengisi daftar hadir sebelum memasuki aula.",
                "Atlit renang itu memecahkan rekor tingkat provinsi.",
                "Kami harus melakukan resiko besar tanpa persiapan.",
                "Metode penelitian itu telah teruji di laboratorium.",
            ],
            "kunci": [
                "Atlit renang itu memecahkan rekor tingkat provinsi.",
                "Kami harus melakukan resiko besar tanpa persiapan.",
            ],
            "langkah": [
                "Bentuk baku KBBI adalah 'atlet' (bukan atlit) dan 'risiko' (bukan resiko). 'Silakan' dan 'metode' sudah baku.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Ciri kebahasaan yang umum dijumpai pada teks laporan hasil observasi (LHO) meliputi .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Menggunakan istilah ilmiah sesuai bidang yang diamati",
                "Menyajikan data objektif tanpa ungkapan emosional berlebihan",
                "Menggunakan verba relasional seperti 'ialah', 'merupakan', dan 'adalah'",
                "Selalu menggunakan dialog khayalan antartokoh binatang",
            ],
            "kunci": [
                "Menggunakan istilah ilmiah sesuai bidang yang diamati",
                "Menyajikan data objektif tanpa ungkapan emosional berlebihan",
                "Menggunakan verba relasional seperti 'ialah', 'merupakan', dan 'adalah'",
            ],
            "langkah": [
                "Dialog khayalan binatang adalah ciri fabel (teks naratif), bukan teks laporan hasil observasi.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TEKS_DISKUSI,
            "tanya": "Langkah konkret yang selaras dengan gagasan Teks 3 adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Mematikan gawai hiburan minimal satu jam sebelum waktu tidur",
                "Tetap menjaga waktu tidur remaja sekitar 8 jam setiap malam",
                "Mengganti seluruh kegiatan olahraga dengan bermain gim daring",
                "Menyusun jadwal seimbang antara belajar, olahraga, dan waktu keluarga",
            ],
            "kunci": [
                "Mematikan gawai hiburan minimal satu jam sebelum waktu tidur",
                "Tetap menjaga waktu tidur remaja sekitar 8 jam setiap malam",
                "Menyusun jadwal seimbang antara belajar, olahraga, dan waktu keluarga",
            ],
            "langkah": [
                "Teks menganjurkan keseimbangan jadwal dan tidak pernah menyarankan mengganti olahraga dengan gim daring.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Kalimat manakah yang menggunakan majas SIMILE (perbandingan langsung dengan kata bagai/seperti/laksana)? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Semangat para relawan menyala bagai api di tengah malam dingin.",
                "Rembulan tersenyum ramah menemani langkah kami.",
                "Suaranya jernih seperti gemericik air pegunungan.",
                "Perpustakaan adalah jendela dunia bagi pelajar.",
            ],
            "kunci": [
                "Semangat para relawan menyala bagai api di tengah malam dingin.",
                "Suaranya jernih seperti gemericik air pegunungan.",
            ],
            "langkah": [
                "Kalimat 'Rembulan tersenyum ramah...' adalah personifikasi, sedangkan 'Perpustakaan adalah jendela dunia...' adalah metafora (tanpa kata pembanding).",
            ],
        },
        # --- 7 Kategori ---
        {
            "type": "kategori",
            "stimulus": TEKS_SURYA,
            "tanya": "Evaluasi setiap pernyataan terhadap Teks 1. Tentukan Sesuai atau Tidak Sesuai.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Biaya awal panel surya dianggap murah sehingga tidak memerlukan perencanaan anggaran.", "kunci": "Tidak Sesuai"},
                {"teks": "Listrik dari panel surya dapat menghidupkan lampu dan kipas angin pada siang hari.", "kunci": "Sesuai"},
                {"teks": "Penghematan tagihan listrik membantu mengembalikan biaya pemasangan awal.", "kunci": "Sesuai"},
            ],
            "langkah": [
                "Teks menyebut biaya pemasangan awal 'tergolong tinggi', bukan murah.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TABEL_PERPUS,
            "tanya": "Periksa kebenaran pernyataan berdasarkan data peminjaman buku di atas.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Total seluruh peminjaman pada Semester 1 adalah 535 eksemplar.", "kunci": "Benar"},
                {"teks": "Total seluruh peminjaman pada Semester 2 adalah 675 eksemplar.", "kunci": "Benar"},
                {"teks": "Jumlah peminjaman Sains Populer dan Sejarah pada Semester 2 melampaui 350 eksemplar.", "kunci": "Salah"},
            ],
            "langkah": [
                "Semester 1: 140+220+95+80 = 535. Semester 2: 185+210+130+150 = 675.",
                "Sains Populer + Sejarah (Smt 2) = 185 + 130 = 315 ≤ 350 → Salah.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TEKS_CERPEN,
            "tanya": "Tentukan Benar atau Salah mengenai unsur cerita pada Teks 2.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Konflik cerita berupa perbedaan usulan tema pentas seni.", "kunci": "Benar"},
                {"teks": "Solusi akhir membatalkan pentas seni sama sekali.", "kunci": "Salah"},
                {"teks": "Latar waktu cerita berlangsung menjelang rapat penentuan tema.", "kunci": "Benar"},
            ],
            "langkah": [
                "Pentas seni tetap berlangsung dalam wujud kolaborasi drama sejarah dan musik akustik.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Tentukan apakah setiap pernyataan merupakan kalimat PASIF yang benar secara tata bahasa.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Laporan eksperimen itu telah disusun oleh kelompok dua.", "kunci": "Sesuai"},
                {"teks": "Kelompok dua telah menyusun laporan eksperimen itu.", "kunci": "Tidak Sesuai"},
                {"teks": "Pohon mangga di taman disiram secara rutin setiap sore.", "kunci": "Sesuai"},
            ],
            "langkah": [
                "Kalimat kedua adalah kalimat aktif (berpredikat meN-), bukan kalimat pasif.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Tentukan Benar atau Salah untuk kaidah penulisan surat resmi.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Surat resmi menggunakan kop surat, nomor surat, dan bahasa baku.", "kunci": "Benar"},
                {"teks": "Bagian penutup surat resmi menggunakan sapaan santai seperti 'Dadah ya!'.", "kunci": "Salah"},
                {"teks": "Tanggal surat resmi tidak perlu diawali nama kota jika sudah tercantum pada kop surat.", "kunci": "Benar"},
            ],
            "langkah": [
                "Menurut pedoman surat dinas dan EYD V, bagian penutup harus formal dan nama kota pada tanggal tidak perlu diulang bila sudah ada di kop surat.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TEKS_DISKUSI,
            "tanya": "Nilai validitas pernyataan berikut berdasarkan penalaran Teks 3.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Penggunaan gawai sama sekali tidak memiliki manfaat bagi pelajar.", "kunci": "Salah"},
                {"teks": "Kurang tidur akibat layar berlebih berdampak pada konsentrasi keesokan harinya.", "kunci": "Benar"},
                {"teks": "Teks bersifat seimbang karena menampilkan sisi positif sekaligus risiko.", "kunci": "Benar"},
            ],
            "langkah": [
                "Kalimat (1) langsung menyebut kemudahan akses sumber belajar daring dan diskusi lintas kota.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Uji ketepatan hubungan makna antarkata berikut. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Kata 'baku' dan 'standar' memiliki hubungan sinonim.", "kunci": "Benar"},
                {"teks": "Kata 'eksplisit' dan 'tersirat' memiliki hubungan sinonim.", "kunci": "Salah"},
                {"teks": "Kata 'bunga' (bagian tumbuhan) dan 'bunga' (imbalan tabungan) merupakan homonim.", "kunci": "Benar"},
            ],
            "langkah": [
                "Eksplisit berarti tersurat (jelas tertulis), sehingga berantonim dengan tersirat.",
            ],
        },
    ]
    return {
        "id": "TKA-9-bahasa-indonesia",
        "kode": "TKA",
        "kelas": 9,
        "mapel": "bahasa-indonesia",
        "mapelLabel": "Bahasa Indonesia",
        "durasiMenit": 75,
        "deskripsi": "30 soal format resmi TKA Kemendikdasmen: 15 PG sederhana, 8 PGK MCMA, dan 7 PGK kategori literasi membaca SMP.",
        "soal": soal,
    }
