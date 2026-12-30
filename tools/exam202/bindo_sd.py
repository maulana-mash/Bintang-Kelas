# -*- coding: utf-8 -*-
"""Bahasa Indonesia STS & SAS SD Kelas 1–6 (12 paket: 305 soal unik, EYD V)."""

def pg(tanya, kunci, distractors, langkah, stimulus=None, n_opts=4):
    k = str(kunci)
    opts = [k]
    for d in distractors:
        ds = str(d)
        if ds != k and ds not in opts:
            opts.append(ds)
    assert len(opts) >= n_opts, f"Kurang opsi: {tanya}"
    item = {"type": "pg", "tanya": tanya, "opsi": opts[:n_opts], "kunci": k, "langkah": list(langkah)}
    if stimulus:
        item["stimulus"] = stimulus
    return item

def isian(tanya, kunci, terima, langkah):
    return {"type": "isian", "tanya": tanya, "kunci": kunci, "terima": terima, "placeholder": "Tulis kata singkat", "langkah": list(langkah)}

def bs(tanya, kunci, langkah):
    return {"type": "bs", "tanya": tanya, "opsi": ["Benar", "Salah"], "kunci": kunci, "langkah": list(langkah)}

def pack(kode, kelas, durasi, desc, soal):
    return {"id": f"{kode}-{kelas}-bahasa-indonesia", "kode": kode, "kelas": kelas, "mapel": "bahasa-indonesia", "mapelLabel": "Bahasa Indonesia", "durasiMenit": durasi, "deskripsi": desc, "soal": soal}

def build_all():
    packs = []
    # --- KELAS 1 STS (15 soal) ---
    packs.append(pack("STS", 1, 45, "Separuh awal Semester 1: huruf vokal/konsonan, suku kata, sapaan, dan pemahaman kalimat sederhana.", [
        pg("Manakah yang termasuk huruf vokal?", "A, I, U, E, O", ["B, C, D, F, G", "K, L, M, N, P"], ["Huruf vokal bahasa Indonesia ada lima: A, I, U, E, O."], n_opts=3),
        pg("Suku kata pertama dari kata 'sepatu' adalah ....", "se", ["pa", "tu"], ["Pemenggalan kata: se-pa-tu."], n_opts=3),
        pg("Gabungan suku kata 'bu' dan 'ku' membentuk kata ....", "buku", ["kubu", "buka"], ["'bu' + 'ku' dibaca buku."], n_opts=3),
        pg("Kata yang diawali huruf 'k' adalah ....", "kucing", ["ayam", "bebek"], ["Amati huruf paling depan: kucing diawali k."], n_opts=3),
        pg("Saat berjumpa guru pada pagi hari, kita menyapa ....", "Selamat pagi", ["Selamat malam", "Sampai jumpa"], ["Sapaan pagi adalah selamat pagi."], n_opts=3),
        pg("Saat menerima pinjaman pensil dari teman, kita mengucapkan ....", "Terima kasih", ["Maaf", "Permisi"], ["Kata santun saat menerima bantuan ialah terima kasih."], n_opts=3),
        pg("Tanda baca yang tepat di akhir kalimat berita 'Ibu memasak sup' adalah ....", "Tanda titik (.)", ["Tanda tanya (?)", "Tanda seru (!)"], ["Kalimat berita diakhiri tanda titik."], n_opts=3),
        pg("Jumlah suku kata pada kata 'pelangi' adalah ....", "3", ["2", "4"], ["Pemenggalan: pe-la-ngi (3 suku kata)."], n_opts=3),
        pg("Bacalah: 'Dina makan roti.' Siapa yang makan roti?", "Dina", ["Roti", "Budi"], ["Pelaku atau subjek kalimat itu ialah Dina."], n_opts=3),
        pg("Kata yang berbunyi akhir sama dengan kata 'topi' adalah ....", "sapi", ["topan", "meja"], ["Kata topi dan sapi sama-sama berakhiran -pi."], n_opts=3),
        isian("Lengkapi kata berikut agar bermakna buah: p_sang → huruf yang hilang adalah ....", "i", ["i", "I"], ["Kata buah tersebut adalah pisang."]),
        isian("Lengkapi kalimat: 'Kami belajar di dalam ....'", "kelas", ["kelas", "ruang kelas", "rumah"], ["Tempat belajar di sekolah disebut kelas."]),
        isian("Bunyi awal kata 'roti' adalah huruf ....", "r", ["r", "R"], ["Kata ro-ti diawali huruf r."]),
        bs("Pernyataan: Kata 'bola' memiliki 3 suku kata.", "Salah", ["Kata bola dipenggal menjadi bo-la (2 suku kata)."]),
        bs("Pernyataan: Kalimat tanya diakhiri dengan tanda tanya (?).", "Benar", ["Semua kalimat pertanyaan ditutup tanda tanya."]),
    ]))

    # --- KELAS 1 SAS (25 soal) ---
    packs.append(pack("SAS", 1, 75, "Satu semester penuh kelas 1: membaca lancar, huruf kapital nama orang, kata ajaib, dan cerita pendek.", [
        pg("Penulisan nama orang yang benar adalah ....", "Lani", ["lani", "laNi", "LANi"], ["Nama diri selalu diawali huruf kapital."]),
        pg("Lawan kata dari 'panjang' adalah ....", "pendek", ["besar", "tinggi", "tebal"], ["Panjang berlawanan dengan pendek."]),
        pg("Bacalah: 'Kiki menyiram mawar setiap sore.' Kapan Kiki menyiram mawar?", "Setiap sore", ["Setiap pagi", "Tengah malam", "Hari libur"], ["Keterangan waktu dalam kalimat ialah setiap sore."]),
        pg("Saat tidak sengaja menginjak kaki teman, kita mengucapkan ....", "Maaf", ["Tolong", "Terima kasih", "Selamat"], ["Kata santun saat berbuat salah ialah maaf."]),
        pg("Pemenggalan suku kata yang tepat untuk kata 'sekolah' adalah ....", "se-ko-lah", ["sek-o-lah", "se-kol-ah", "seko-lah"], ["Tiga suku kata: se-ko-lah."]),
        pg("Kalimat yang merupakan kalimat tanya adalah ....", "Di mana rumah Edo?", ["Edo pulang ke rumah.", "Tutuplah pintu itu!", "Rumah Edo bersih sekali."], ["Kalimat tanya memakai kata tanya dan tanda tanya."]),
        pg("Kata benda yang digunakan untuk menghapus tulisan pensil adalah ....", "penghapus", ["penggaris", "rautan", "gunting"], ["Penghapus berfungsi menghilangkan goresan pensil."]),
        pg("Hewan berikut yang bersuara 'kukuruyuk' pada pagi hari adalah ....", "Ayam jantan", ["Kambing", "Kucing", "Bebek"], ["Suara kokok khas ayam jantan."]),
        pg("Tanda baca untuk kalimat larangan 'Jangan buang sampah di lantai' adalah ....", "Tanda seru (!)", ["Tanda tanya (?)", "Tanda koma (,)", "Tanda titik dua (:)"], ["Kalimat perintah/larangan ditutup tanda seru."]),
        pg("Kata 'bermain' berasal dari kata dasar ....", "main", ["ber", "berma", "ain"], ["Imbuhan ber- + kata dasar main."]),
        pg("Bacalah: 'Ayah membaca koran di teras.' Kata kerja dalam kalimat tersebut adalah ....", "membaca", ["Ayah", "koran", "teras"], ["Membaca menyatakan tindakan."]),
        pg("Urutan yang tepat dari kata acak 'suka – Beni – apel' adalah ....", "Beni suka apel.", ["Apel Beni suka.", "Suka Beni apel.", "Beni apel suka."], ["Pola S-P-O: Beni (S) suka (P) apel (O)."]),
        pg("Sinonim kata 'gembira' adalah ....", "senang", ["sedih", "marah", "lelah"], ["Gembira bermakna sama dengan senang."]),
        pg("Lawan kata dari 'bersih' adalah ....", "kotor", ["rapi", "harum", "basah"], ["Kebalikan bersih adalah kotor."]),
        pg("Sebelum masuk ke ruang perpustakaan, kita harus berbicara dengan suara ....", "pelan", ["teriak", "keras", "bising"], ["Suara pelan menjaga ketenangan pembaca lain."]),
        pg("Alat yang dipakai untuk memotong kertas adalah ....", "gunting", ["sendok", "bantal", "sapu"], ["Gunting berfungsi memotong kertas."]),
        pg("Kata tanya yang dipakai untuk menanyakan nama seseorang adalah ....", "Siapa", ["Kapan", "Berapa", "Di mana"], ["'Siapa' menanyakan orang/pelaku."]),
        pg("Kalimat yang diawali huruf kapital secara tepat adalah ....", "Siti pergi ke pasar.", ["siti pergi ke pasar.", "siti Pergi ke pasar.", "Siti pergi ke Pasar."], ["Awal kalimat dan nama orang berhuruf kapital."]),
        pg("Bacalah: 'Kelinci melompat cepat.' Cara bergerak kelinci adalah ....", "melompat", ["terbang", "berenang", "merayap"], ["Tersurat dalam kalimat: melompat."]),
        pg("Kata yang terdiri atas 4 suku kata adalah ....", "matahari", ["bunga", "meja", "lampu"], ["ma-ta-ha-ri memiliki 4 suku kata."]),
        pg("Lawan kata dari 'siang' adalah ....", "malam", ["sore", "cerah", "panas"], ["Siang berlawanan dengan malam."]),
        pg("Sebelum menyeberang jalan raya, sebaiknya kita melihat ke ....", "kanan dan kiri", ["atas saja", "bawah saja", "belakang saja"], ["Memastikan jalan aman dari dua arah."]),
        pg("Pada kalimat 'Ibu mencuci piring', objek yang dicuci ibu adalah ....", "piring", ["Ibu", "mencuci", "dapur"], ["Sasaran tindakan mencuci ialah piring."]),
        pg("Huruf konsonan pada kata 'ibu' adalah ....", "b", ["i", "u", "i dan u"], ["i dan u vokal; b konsonan."]),
        pg("Ungkapan sopan ketika hendak lewat di depan orang yang lebih tua adalah ....", "Permisi", ["Cepat pergi", "Minggir", "Tidak mau"], ["Kata 'permisi' menunjukkan sopan santun."]),
    ]))

    # --- KELAS 2 STS (15 soal) ---
    packs.append(pack("STS", 2, 45, "Separuh awal Semester 1 kelas 2: ejaan kalimat, puisi anak, fabel pendek, dan kata sifat/benda.", [
        pg("Tanda titik dipakai pada akhir kalimat ....", "berita", ["tanya", "seru", "seruan terkejut"], ["Kalimat berita diakhiri tanda titik."], n_opts=3),
        pg("Penggunaan huruf kapital yang tepat terdapat pada kalimat ....", "Paman datang pada hari Minggu.", ["paman datang pada hari minggu.", "Paman datang pada hari minggu."], ["Awal kalimat dan nama hari diawali huruf kapital."], n_opts=3),
        pg("Kata berikut yang termasuk kata sifat adalah ....", "rajin", ["kursi", "menulis"], ["Rajin menggambarkan watak/sifat."], n_opts=3),
        pg("Bacalah: 'Semut kecil membantu belalang mencari makanan.' Sifat semut adalah ....", "suka menolong", ["pemalas", "sombong"], ["Semut mau membantu belalang."], n_opts=3),
        pg("Kata dasar dari 'menanam' adalah ....", "tanam", ["nanam", "menan"], ["Imbuhan meN- + tanam = menanam (huruf t luluh)."], n_opts=3),
        pg("Lawan kata dari 'ramai' adalah ....", "sepi", ["riuh", "padat"], ["Sepi berarti tidak ramai."], n_opts=3),
        pg("Penggunaan kata depan 'di' yang benar adalah ....", "di taman", ["ditaman", "di tulis"], ["Kata depan penunjuk tempat ditulis terpisah."], n_opts=3),
        pg("Kalimat yang menyatakan ajakan biasanya diawali kata ....", "Ayo", ["Mengapa", "Siapa"], ["'Ayo' dan 'mari' menandai kalimat ajakan."], n_opts=3),
        pg("Persamaan kata 'pintar' adalah ....", "pandai", ["malas", "kecil"], ["Pintar bersinonim dengan pandai."], n_opts=3),
        pg("Baris-baris yang berirama indah dan mengungkapkan perasaan disebut ....", "puisi", ["daftar harga", "jadwal piket"], ["Puisi tersusun dalam bait dan larik bermajas/berirama."], n_opts=3),
        isian("Lengkapi kalimat tanya: '.... harga buku tulis ini?'", "Berapa", ["berapa", "Berapa"], ["Kata tanya untuk menanyakan jumlah/harga adalah Berapa."]),
        isian("Lawan kata 'hemat' adalah ....", "boros", ["boros"], ["Boros berarti menggunakan uang/barang berlebihan."]),
        isian("Ibu memasak nasi di ....", "dapur", ["dapur"], ["Ruang memasak di rumah disebut dapur."]),
        bs("Pernyataan: Nama bulan seperti 'Januari' diawali huruf kapital.", "Benar", ["Nama bulan termasuk nama diri yang wajib berhuruf kapital."]),
        bs("Pernyataan: Kata 'dimakan' ditulis dipisah menjadi 'di makan'.", "Salah", ["'di-' sebagai imbuhan pasif wajib ditulis serangkai: dimakan."]),
    ]))

    # --- KELAS 2 SAS (25 soal) ---
    packs.append(pack("SAS", 2, 75, "Satu semester penuh kelas 2: fabel, petunjuk sederhana, tanda koma, sinonim/antonim, dan membaca tersurat.", [
        pg("Kalimat perintah yang santun di kelas adalah ....", "Tolong rapikan bukumu di atas meja.", ["Rapikan bukumu sekarang juga!", "Jangan malas merapikan meja!", "Mengapa meja ini berantakan?"], ["Penggunaan kata 'tolong' membuat perintah terdengar santun."]),
        pg("Kata tanya untuk menanyakan alasan atau sebab suatu peristiwa adalah ....", "Mengapa", ["Kapan", "Siapa", "Berapa"], ["'Mengapa' menanyakan sebab/alasan."]),
        pg("Bacalah: 'Rusa meminjamkan topi daun kepada kelinci karena hujan turun.' Mengapa rusa meminjamkan topi?", "Karena hujan turun", ["Karena cuaca panas", "Karena topi itu rusak", "Karena kelinci tidur"], ["Tersurat sesudah kata hubung 'karena'."]),
        pg("Penulisan tanda koma yang tepat terdapat pada kalimat ....", "Ibu membeli jeruk, pisang, dan apel.", ["Ibu membeli, jeruk pisang dan apel.", "Ibu membeli jeruk pisang, dan, apel.", "Ibu, membeli jeruk pisang dan apel."], ["Koma memisahkan unsur dalam daftar rincian."]),
        pg("Kata 'berlari' bermakna ....", "melakukan kegiatan lari", ["tidak suka lari", "tempat lari", "alat untuk lari"], ["Imbuhan ber- menyatakan melakukan perbuatan."]),
        pg("Susunan kalimat yang benar dari 'menyapu – Rudi – halaman – sedang' adalah ....", "Rudi sedang menyapu halaman.", ["Halaman sedang Rudi menyapu.", "Sedang menyapu Rudi halaman.", "Menyapu Rudi sedang halaman."], ["Pola S-P-O: Rudi sedang menyapu halaman."]),
        pg("Ungkapan 'buah tangan' artinya ....", "oleh-oleh", ["jari tangan", "buah segar", "sarung tangan"], ["Buah tangan adalah ungkapan yang berarti oleh-oleh."]),
        pg("Cerita pendek yang tokohnya hewan berperilaku seperti manusia disebut ....", "fabel", ["berita", "kamus", "surat"], ["Contoh fabel: Kancil dan Buaya."]),
        pg("Sinonim kata 'tekun' adalah ....", "gigih", ["lalai", "bosan", "cepat"], ["Tekun dan gigih sama-sama bermakna rajin dan sungguh-sungguh."]),
        pg("Lawan kata 'luas' adalah ....", "sempit", ["lebar", "lapang", "panjang"], ["Sempit berkebalikan dengan luas."]),
        pg("Penulisan nama kota dan tanggal yang benar adalah ....", "Surabaya, 12 Mei 2026", ["surabaya 12 mei 2026", "Surabaya. 12 Mei, 2026", "Surabaya 12, Mei 2026"], ["Kota diikuti koma, lalu tanggal, bulan berkapital, dan tahun."]),
        pg("Kalimat yang berisi larangan di taman adalah ....", "Dilarang menginjak rumput.", ["Mari menyiram bunga.", "Bunga mawar sedang mekar.", "Berapa warna bunga di taman?"], ["'Dilarang' menandai kalimat larangan."]),
        pg("Pada kalimat 'Adik menangis karena balonnya meletus', penyebab adik menangis adalah ....", "balonnya meletus", ["ingin tidur", "cuaca dingin", "terjatuh di lantai"], ["Sesudah kata 'karena' menyatakan sebab."]),
        pg("Kata yang termasuk kata ganti orang pertama tunggal adalah ....", "saya", ["kamu", "mereka", "kalian"], ["'Saya' atau 'aku' menunjuk pembicara sendiri."]),
        pg("Bentuk lampau/selesai ditunjukkan oleh kata ....", "sudah", ["akan", "sedang", "belum"], ["'Sudah' menyatakan tindakan selesai."]),
        pg("Pilih kata hubung yang tepat: 'Lani suka membaca, .... adiknya suka menggambar.'", "sedangkan", ["karena", "agar", "lalu"], ["Menunjukkan perbandingan/kontras dua kesukaan."]),
        pg("Tanda baca yang tepat di akhir kalimat 'Wah, indah sekali pelangi itu' adalah ....", "!", ["?", ".", ","], ["Ungkapan kagum diakhiri tanda seru."]),
        pg("Kata dasar dari 'penulis' adalah ....", "tulis", ["nulis", "penul", "ulis"], ["Imbuhan peN- + tulis (t luluh) = penulis."]),
        pg("Lawan kata 'berani' adalah ....", "takut", ["kuat", "tangguh", "ramah"], ["Takut merupakan antonim berani."]),
        pg("Pada sebuah buku cerita, halaman depan yang memuat judul dan pengarang disebut ....", "sampul", ["indeks", "glosarium", "daftar kata"], ["Sampul buku menampilkan judul, penulis, dan ilustrasi utama."]),
        pg("Kata benda yang ada di ruang kelas adalah ....", "papan tulis", ["menulis", "cepat", "indah"], ["Papan tulis adalah nama benda."]),
        pg("Kalimat 'Kucing tidur di bawah meja' memiliki keterangan tempat yaitu ....", "di bawah meja", ["Kucing", "tidur", "bawah"], ["'Di bawah meja' menjawab pertanyaan di mana."]),
        pg("Pesan yang tepat setelah membaca cerita 'Kelinci Sombong Kalah Lomba' adalah ....", "Jangan meremehkan teman yang lambat.", ["Berlari harus tanpa sepatu.", "Kura-kura tidak boleh ikut lomba.", "Tidur siang selalu membawa hadiah."], ["Amanat cerita melarang sifat sombong."]),
        pg("Pasangan kata yang memiliki arti sama (sinonim) adalah ....", "cerdas – pandai", ["tinggi – rendah", "siang – malam", "manis – pahit"], ["Cerdas dan pandai sama artinya."]),
        pg("Kata yang penulisan huruf kapitalnya benar adalah ....", "Danau Toba", ["danau toba", "Danau toba", "danau Toba"], ["Nama geografis resmi ditulis kapital tiap kata."]),
    ]))

    # --- KELAS 3 STS (25 soal) ---
    packs.append(pack("STS", 3, 60, "Separuh awal Semester 1 kelas 3: ide pokok, kalimat tunggal/majemuk, kata baku dasar, dan imbuhan.", [
        pg("Kalimat yang memuat gagasan utama dalam sebuah paragraf disebut ....", "kalimat utama", ["kalimat penjelas", "kalimat tanya", "kalimat sisipan"], ["Kalimat utama menjadi inti paragraf."]),
        pg("Bacalah: 'Sampah plastik sulit terurai oleh tanah. Sampah tersebut dapat menyumbat saluran air. Karena itu, kurangi plastik sekali pakai.' Gagasan utamanya ialah ....", "bahaya sampah plastik dan ajakan menguranginya", ["cara menanam bunga di halaman", "harga kantong belanja kain", "manfaat air hujan bagi tanaman"], ["Ketiga kalimat berpusat pada dampak sampah plastik."]),
        pg("Kalimat tunggal ditunjukkan oleh ....", "Rani menyapu halaman rumah.", ["Rani menyapu halaman dan adik mencuci piring.", "Ibu memasak karena tamu akan datang.", "Walaupun hujan, Doni tetap pergi."], ["Hanya mempunyai satu klausa (satu subjek dan predikat)."]),
        pg("Kata hubung 'sehingga' digunakan untuk menyatakan hubungan ....", "akibat", ["pilihan", "pertentangan", "waktu"], ["Contoh: 'Ia rajin berlatih sehingga menang lomba.'"]),
        pg("Makna imbuhan ber- pada kata 'bersepeda' adalah ....", "mengendarai atau menggunakan sepeda", ["menjual sepeda", "memperbaiki sepeda", "membeli sepeda"], ["Bersepeda berarti memakai sepeda sebagai alat."]),
        pg("Penulisan kata baku menurut KBBI adalah ....", "nasihat", ["nasehat", "naseat", "nasiat"], ["Bentuk baku adalah 'nasihat'."]),
        pg("Tanda petik ganda (“...”) dipakai untuk mengapit ....", "kalimat langsung", ["judul bab", "singkatan nama", "angka ribuan"], ["Kalimat ucapan tokoh diapit tanda petik ganda."]),
        pg("Antonim kata 'modern' adalah ....", "tradisional", ["canggih", "mutakhir", "terbaru"], ["Tradisional berlawanan dengan modern."]),
        pg("Kata 'melukis' pada kalimat 'Kakak melukis pemandangan gunung' termasuk kata kerja ....", "aktif transitif", ["aktif intransitif", "pasif", "benda"], ["Memerlukan objek ('pemandangan gunung')."]),
        pg("Kalimat yang memiliki pola S-P-O-K adalah ....", "Dina menanam cabai di halaman.", ["Dina menangis.", "Cabai itu merah.", "Di halaman sangat sejuk."], ["Dina(S) menanam(P) cabai(O) di halaman(K)."]),
        pg("Sinonim kata 'hemat' adalah ....", "cermat", ["royal", "boros", "lengah"], ["Hemat berarti cermat dan tidak boros."]),
        pg("Awalan 'pe-' pada kata 'pelari' membentuk makna ....", "orang yang melakukan kegiatan lari", ["tempat berlari", "alat untuk lari", "hasil larian"], ["'pe-' menyatakan pelaku."]),
        pg("Informasi tentang kapan dan di mana sebuah cerita terjadi disebut ....", "latar cerita", ["tokoh cerita", "alur cerita", "amanat cerita"], ["Latar meliputi tempat, waktu, dan suasana."]),
        pg("Tanda titik dua (:) dipakai pada kalimat ....", "Ibu membawa perlengkapan piknik: tikar, bekal, dan payung.", ["Ibu: membawa tikar ke taman.", "Ibu membawa tikar: dan bekal.", "Ke mana: kita pergi?"], ["Dipakai sebelum rincian jika pernyataan awal sudah lengkap."]),
        pg("Kalimat yang menggunakan ungkapan 'rendah hati' dengan benar adalah ....", "Walau juara satu, Fani tetap rendah hati.", ["Sepatunya berada di rak yang rendah hati.", "Rumah itu dibangun rendah hati.", "Meja belajar itu sangat rendah hati."], ["Rendah hati berarti tidak sombong."]),
        pg("Lawan kata 'awal' adalah ....", "akhir", ["mula", "pertama", "depan"], ["Akhir berlawanan dengan awal."]),
        pg("Kata ulang yang menyatakan banyak benda adalah ....", "buku-buku", ["mata-mata", "kupu-kupu", "kura-kura"], ["'Buku-buku' berarti banyak buku."]),
        pg("Penulisan sapaan dalam kalimat langsung yang benar adalah ....", "\"Apa kabar, Bu?\" tanya Nia.", ["\"Apa kabar bu?\" tanya Nia.", "\"Apa kabar Bu?\" Tanya nia.", "\"Apa kabar, bu\" tanya Nia."], ["Kata sapaan 'Bu' ditulis kapital dan didahului koma."]),
        pg("Teks yang menceritakan langkah-langkah membuat sesuatu disebut teks ....", "prosedur", ["puisi", "dongeng", "pengumuman"], ["Teks prosedur berisi tujuan, alat/bahan, dan langkah."]),
        pg("Makna kata 'ramah' pada kalimat 'Petugas itu menyapa dengan ramah' adalah ....", "baik hati dan sopan", ["keras dan galak", "pendiam sekali", "tergesa-gesa"], ["Ramah berarti manis budi dan menyenangkan."]),
        pg("Kalimat yang memakai tanda hubung (-) dengan benar adalah ....", "Anak-anak bermain di taman kota.", ["Anak - anak bermain di taman kota.", "Saya makan nasi-goreng.", "Ibu pergi-ke pasar."], ["Tanda hubung kata ulang ditulis rapat tanpa spasi."]),
        pg("Kata tanya 'Bagaimana' berfungsi menanyakan ....", "keadaan atau cara", ["nama pelaku", "lokasi tempat", "tanggal kejadian"], ["Contoh: 'Bagaimana cara menyalakan lampu ini?'"]),
        pg("Bagian cerita tempat masalah mulai muncul disebut ....", "komplikasi/konflik", ["judul", "penutup", "pengarang"], ["Konflik menggerakkan alur cerita."]),
        pg("Persamaan kata 'wajib' adalah ....", "harus", ["boleh", "kadang", "santai"], ["Wajib bermakna harus dilaksanakan."]),
        pg("Penulisan kalimat pasif yang tepat dari 'Budi meminjam kamus' adalah ....", "Kamus dipinjam oleh Budi.", ["Kamus meminjam Budi.", "Budi dipinjam kamus.", "Kamus terpinjamkan oleh Budi."], ["Objek 'kamus' berpindah menjadi subjek kalimat pasif."]),
    ]))

    # --- KELAS 3 SAS (25 soal) ---
    packs.append(pack("SAS", 3, 75, "Satu semester penuh kelas 3: wawancara, ringkasan, majas dasar, dongeng, dan surat pribadi sederhana.", [
        pg("Orang yang dimintai keterangan dalam kegiatan wawancara disebut ....", "narasumber", ["pewawancara", "penonton", "pembaca"], ["Narasumber adalah pihak pemberi informasi."]),
        pg("Sikap yang tepat saat melakukan wawancara adalah ....", "berbicara sopan dan mencatat jawaban penting", ["memotong pembicaraan setiap saat", "berteriak agar cepat selesai", "tidak mendengarkan penjelasan"], ["Kesantunan menjaga kelancaran wawancara."]),
        pg("Ringkasan sebuah paragraf harus memuat ....", "gagasan pokok tanpa mengubah makna asli", ["komentar pribadi panjang", "contoh yang tidak ada di teks", "tebakan tentang pengarang"], ["Ringkasan menyajikan inti teks secara padat."]),
        pg("Bacalah: 'Ombak berlari mengejar pasir putih.' Majas pada kalimat tersebut ialah ....", "personifikasi", ["hiperbola", "simile", "litotes"], ["Ombak bertingkah seperti manusia (berlari mengejar)."]),
        pg("Makna ungkapan 'besar kepala' adalah ....", "sombong", ["cerdas", "sehat", "pemberani"], ["Besar kepala bermakna kiasan sombong."]),
        pg("Kalimat iklan yang menarik dan ringkas untuk produk susu adalah ....", "Susu segar, tubuh kuat setiap hari!", ["Tolong beli susu di toko sebelah rumah kami sekarang juga agar habis.", "Ini susu kemarin sore.", "Susu adalah minuman cair berwarna putih."], ["Iklan singkat, persuasif, dan jelas manfaatnya."]),
        pg("Awalan 'ter-' pada kata 'tertinggi' menyatakan makna ....", "paling tinggi (superlatif)", ["tidak sengaja tinggi", "sudah ditinggikan", "agak tinggi"], ["'ter-' pada kata sifat menyatakan paling."]),
        pg("Kalimat yang menyatakan fakta adalah ....", "Indonesia memiliki 38 provinsi pada tahun 2026.", ["Kota Bandung adalah kota paling indah di dunia.", "Makanan pedas pasti lebih enak dari makanan manis.", "Musim hujan selalu menyedihkan semua orang."], ["Fakta dapat diverifikasi secara objektif."]),
        pg("Penulisan kata depan 'ke' yang tepat adalah ....", "ke sekolah", ["kesekolah", "ke luarkan", "ke baratan"], ["Penunjuk arah/tempat ditulis terpisah: ke sekolah."]),
        pg("Ciri paragraf deduktif yang membedakannya dari paragraf induktif ialah letak kalimat utamanya berada di ....", "awal paragraf", ["akhir paragraf", "tengah saja", "judul teks"], ["Deduktif bergerak dari umum ke khusus sehingga kalimat utamanya terletak di awal paragraf."]),
        pg("Kata baku dari 'cidera' adalah ....", "cedera", ["cidera", "sedera", "cidra"], ["Menurut KBBI yang baku adalah 'cedera'."]),
        pg("Tujuan utama teks pengumuman adalah ....", "menyampaikan informasi penting kepada khalayak", ["menghibur pembaca dengan lelucon", "menceritakan mimpi", "menggambar peta"], ["Pengumuman bersifat informatif untuk umum."]),
        pg("Kalimat yang tepat untuk menutup surat pribadi kepada sahabat adalah ....", "Sekian dulu ceritaku, kutunggu balasanmu ya.", ["Dengan hormat, harap maklum.", "Atas izin pimpinan saya ucapkan terima kasih.", "Tembusan: Arsip."], ["Surat pribadi menggunakan bahasa hangat dan akrab."]),
        pg("Makna peribahasa 'hemat pangkal kaya' adalah ....", "biasakan berhemat agar sejahtera di masa depan", ["jangan pernah membeli makanan", "simpan uang di bawah pohon", "bekerja hanya sekali setahun"], ["Kebiasaan hemat menumbuhkan kesejahteraan."]),
        pg("Imbuhan '-an' pada kata 'makanan' berarti ....", "sesuatu yang dimakan", ["alat makan", "orang yang makan", "tempat makan"], ["'-an' membentuk kata benda hasil/objek."]),
        pg("Urutan yang tepat langkah mencuci tangan: (1) bilas bersih (2) gosok dengan sabun (3) basahi air (4) keringkan handuk.", "3 – 2 – 1 – 4", ["2 – 3 – 1 – 4", "3 – 1 – 2 – 4", "1 – 2 – 3 – 4"], ["Basahi → gosok sabun → bilas → keringkan."]),
        pg("Tokoh yang berperan sebagai penentang tokoh utama dalam cerita disebut ....", "antagonis", ["protagonis", "figuran", "narator"], ["Antagonis berseberangan dengan protagonis."]),
        pg("Kata yang merupakan antonim 'optimistis' adalah ....", "pesimistis", ["semangat", "yakin", "ceria"], ["Pesimistis berarti mudah putus asa/kurang yakin."]),
        pg("Tanda seru tepat dipakai dalam kalimat ....", "Tutup jendela sebelum hujan masuk!", ["Siapa yang membawa payung itu!", "Ibu membeli buah di pasar!", "Panjang meja ini dua meter!"], ["Perintah ditutup tanda seru."]),
        pg("Bentuk tidak baku dari 'aktivitas' adalah ....", "aktifitas", ["aktivitas", "aktif", "keaktifan"], ["Kata baku memakai huruf v: aktivitas."]),
        pg("Makna denotatif kata 'hijau' tampak pada kalimat ....", "Daun pisang itu berwarna hijau.", ["Rani masih hijau dalam bermain catur.", "Ia melambaikan daun hijau sebagai tanda setuju.", "Tim kami butuh wajah hijau baru."], ["Denotatif berarti makna sebenarnya (warna)."]),
        pg("Kalimat majemuk setara berlawanan memakai kata hubung ....", "tetapi", ["dan", "atau", "lalu"], ["Contoh: 'Ia ingin ikut, tetapi sedang sakit.'"]),
        pg("Untuk mencari arti kata sulit secara tepat, kita membuka ....", "KBBI", ["buku telepon", "kalender", "atlas"], ["Kamus Besar Bahasa Indonesia memuat definisi kata."]),
        pg("Penulisan gelar/singkatan umum 'dan lain-lain' yang benar adalah ....", "dll.", ["dll", "d.l.l.", "d,l,l"], ["Singkatan tiga huruf diakhiri satu tanda titik: dll."]),
        pg("Kalimat tanggapan yang santun atas hasil karya teman adalah ....", "Gambarmu rapi sekali, warnanya bisa ditambah sedikit agar makin cerah.", ["Gambarmu jelek dan berantakan!", "Aku tidak suka sama sekali.", "Buang saja gambar itu."], ["Saran positif bersifat membangun dan sopan."]),
    ]))

    # --- KELAS 4 STS (25 soal) ---
    packs.append(pack("STS", 4, 60, "Separuh awal Semester 1 kelas 4: paragraf induktif/deduktif, kalimat transitif/intransitif, homonim, dan EYD V.", [
        pg("Paragraf yang kalimat utamanya terletak di AKHIR paragraf disebut paragraf ....", "induktif", ["deduktif", "deskriptif", "prosedural"], ["Induktif bergerak dari rincian khusus ke simpulan umum di akhir."]),
        pg("Manakah contoh kalimat INTRANSITIF (tidak memerlukan objek)?", "Adik tertidur pulas di sofa.", ["Ibu memetik mangga matang.", "Rama menendang bola kulit.", "Sinta menulis surat panjang."], ["'Tertidur' tidak diikuti objek sasaran."]),
        pg("Kata 'bisa' (dapat) dan 'bisa' (racun ular) merupakan contoh ....", "homonim", ["sinonim", "antonim", "akronim"], ["Ejaan dan lafal sama, maknanya berbeda."]),
        pg("Penulisan awalan me- yang tepat untuk kata dasar 'sapu' adalah ....", "menyapu", ["mensapu", "mesapu", "mengsapu"], ["Huruf s luluh menjadi ny: meN- + sapu = menyapu."]),
        pg("Penulisan awalan me- yang tepat untuk kata dasar 'ubah' adalah ....", "mengubah", ["merubah", "meubah", "menggubah"], ["Kata dasarnya 'ubah', bukan 'rubah'."]),
        pg("Manakah kata yang merupakan homograf (ejaan sama, lafal berbeda)?", "apel (buah) dan apel (upacara)", ["uang dan duit", "panas dan dingin", "bang (kakak) dan bank (keuangan)"], ["Huruf e pada 'apel' dilafalkan pepet vs taling."]),
        pg("Kata 'baku' untuk 'praktek' adalah ....", "praktik", ["praktek", "praktis", "pratik"], ["Sesuai KBBI: praktik."]),
        pg("Informasi pendukung yang merinci gagasan utama disebut ....", "gagasan pendukung", ["judul teks", "kalimat utama", "kesimpulan akhir"], ["Gagasan pendukung memperjelas gagasan utama."]),
        pg("Manakah kalimat efektif berikut ini?", "Para siswa membersihkan ruang kelas.", ["Para siswa-siswa membersihkan ruang kelas.", "Semua para siswa membersihkan ruang kelas.", "Siswa-siswa semua membersihkan ruang kelas."], ["Tidak mengulang penanda jamak."]),
        pg("Kata hubung 'atau' dalam kalimat majemuk setara menyatakan hubungan ....", "pemilihan", ["penjumlahan", "perlawanan", "sebab"], ["Contoh: 'Kamu ingin membaca atau menggambar?'"]),
        pg("Bentuk tidak baku dari 'antre' adalah ....", "antri", ["antre", "antrean", "mengantre"], ["Menurut KBBI yang baku adalah 'antre'."]),
        pg("Tujuan utama teks deskripsi adalah ....", "menggambarkan objek seolah-olah pembaca merasakannya langsung", ["menghitung luas bangunan", "menceritakan kejadian berurutan masa lalu", "mengajukan syarat pendaftaran"], ["Deskripsi menonjolkan detail panca indera."]),
        pg("Tanda petik digunakan pada judul artikel dalam kalimat, sedangkan judul buku ditulis ....", "miring (italic)", ["tebal semua", "huruf kecil semua", "diberi tanda seru"], ["Sesuai EYD V, judul buku ditulis miring."]),
        pg("Sinonim kata 'inovasi' adalah ....", "pembaruan", ["peniruan", "kemunduran", "penghapusan"], ["Inovasi berarti pembaruan kreatif."]),
        pg("Lawan kata 'efisien' adalah ....", "boros", ["cepat", "ringkas", "hemat"], ["Efisien = tepat guna; antonim = boros."]),
        pg("Kalimat yang mengandung majas hiperbola (melebih-lebihkan) adalah ....", "Suaranya menggelegar membelah angkasa.", ["Daun melambai ditiup angin.", "Wajahnya cerah seperti mentari.", "Ia menjadi bintang kelas."], ["'Membelah angkasa' jelas dilebih-lebihkan."]),
        pg("Makna imbuhan ber- pada kata 'berbaju batik' adalah ....", "memakai baju batik", ["membuat batik", "mencuci batik", "menjual batik"], ["Menyatakan mengenakan/memakai."]),
        pg("Rambu berbentuk huruf 'S' dicoret pada tepi jalan berarti ....", "Dilarang berhenti", ["Dilarang parkir", "Dilarang belok kanan", "Wajib lurus"], ["S dicoret = stop dilarang (tidak boleh berhenti)."]),
        pg("Denah berfungsi untuk ....", "menunjukkan lokasi suatu tempat secara ringkas", ["merekam suhu udara", "menulis puisi bebas", "mencatat daftar hadir"], ["Denah memandu arah menuju lokasi."]),
        pg("Bentuk baku menurut KBBI untuk orang yang pekerjaannya membuat kerajinan tangan adalah ....", "perajin", ["pengrajin", "krajin", "rajin-rajin"], ["Bentuk baku KBBI adalah 'perajin' yang diturunkan dari kata 'rajin'."]),
        pg("Penggunaan tanda koma sebelum kata 'melainkan' yang tepat adalah ....", "Ia tidak bermain, melainkan belajar di kamar.", ["Ia tidak, bermain melainkan belajar.", "Ia tidak bermain melainkan, belajar.", "Ia, tidak bermain melainkan belajar."], ["Koma mendahului konjungsi intrakalimat seperti 'melainkan', 'tetapi', 'sedangkan'."]),
        pg("Kalimat 'Tumbuhan hijau melakukan fotosintesis untuk membuat makanan' adalah contoh informasi ....", "ilmiah/faktual", ["fiksi dongeng", "iklan niaga", "opini pribadi"], ["Fotosintesis merupakan fakta biologi."]),
        pg("Unsur intrinsik cerita berupa urutan peristiwa dari awal sampai akhir disebut ....", "alur", ["amanat", "sudut pandang", "judul"], ["Alur dapat maju, mundur, atau campuran."]),
        pg("Kata serapan baku untuk 'ijazah' yang benar adalah ....", "ijazah", ["ijasah", "ijaza", "izasah"], ["Bentuk baku KBBI memakai z dan h akhir: ijazah."]),
        pg("Makna ungkapan 'banting tulang' adalah ....", "bekerja keras", ["jatuh terpeleset", "berolahraga berat", "merasa kecewa"], ["Banting tulang adalah kiasan bekerja keras."]),
    ]))

    # --- KELAS 4 SAS (35 soal) ---
    sas4 = [
        pg("Pada teks eksposisi, penulis menyampaikan informasi berdasarkan ....", "fakta dan alasan logis", ["khayalan semata", "mimpi tokoh", "bisikan rahasia"], ["Eksposisi bersifat informatif dan argumentatif."]),
        pg("Kalimat utama paragraf campuran terletak di ....", "awal dan ditegaskan kembali di akhir", ["tengah saja", "awal saja", "judul saja"], ["Ciri paragraf campuran (deduktif-induktif)."]),
        pg("Sinonim kata 'akur' adalah ....", "rukun", ["berselisih", "jauh", "asing"], ["Akur bermakna rukun/damai."]),
        pg("Lawan kata 'langka' adalah ....", "melimpah", ["jarang", "sedikit", "mahal"], ["Melimpah berarti tersedia banyak."]),
        pg("Bacalah: 'Meski lelah, tim tetap membersihkan sungai hingga tuntas.' Watak tim adalah ....", "gigih dan peduli lingkungan", ["ceroboh", "acuh", "pemarah"], ["Menyelesaikan tugas sampai tuntas walau lelah."]),
        pg("Penulisan rupiah yang tepat sesuai EYD Edisi V adalah ....", "Rp25.000,00", ["Rp. 25.000,-", "rp 25000", "Rp 25,000.00"], ["Tanpa spasi dan tanpa titik setelah Rp; pakai koma untuk sen."]),
        pg("Kata baku menurut KBBI dari pasangan 'kreatif/kreatip' dan 'objek/obyek' adalah ....", "kreatif dan objek", ["kreatip dan obyek", "kreatif dan obyek", "kreatip dan objek"], ["Bentuk baku memakai f dan j."]),
        pg("Imbuhan me- pada kata dasar 'potong' berubah menjadi ....", "memotong", ["menpotong", "mempotong", "mepotong"], ["Huruf p luluh menjadi m: memotong."]),
        pg("Imbuhan pe- pada kata dasar 'kirim' menjadi ....", "pengirim", ["pekirim", "penkirim", "pengkirim"], ["Huruf k luluh menjadi ng: pengirim."]),
        pg("Penggunaan huruf miring yang tepat terdapat pada ....", "Ia meminjam novel Laskar Pelangi.", ["Ia meminjam novel Laskar Pelangi?", "Ia pergi ke Surabaya naik kereta.", "Ayah berkata, Silakan masuk."], ["Judul buku ditulis miring (ditandai dalam konteks ejaan)."]),
        pg("Kata tanya 'Siapakah' digunakan dalam laporan wawancara untuk menggali informasi tentang ....", "tokoh atau pelaku peristiwa", ["jumlah biaya", "letak geografis", "alasan utama"], ["Menanyakan subjek/orang."]),
        pg("Kalimat pembuka wawancara yang santun adalah ....", "Selamat pagi, bolehkah saya meminta waktu Bapak sebentar untuk wawancara?", ["Cepat jawab pertanyaan saya sekarang!", "Bapak wajib bercerita!", "Mengapa Bapak sibuk sekali?"], ["Menggunakan sapaan dan permohonan izin sopan."]),
        pg("Peribahasa 'air beriak tanda tak dalam' bermakna ....", "orang yang banyak bicara biasanya kurang berilmu", ["sungai dangkal selalu jernih", "hujan deras membawa ikan", "air tenang berbahaya"], ["Makna kiasan tentang kerendahan hati."]),
        pg("Kalimat berikut yang berupa OPINI adalah ....", "Pelajaran seni lukis terasa paling menyenangkan.", ["Satu jam terdiri atas 60 menit.", "Air membeku pada suhu 0 °C.", "Surabaya ibu kota Jawa Timur."], ["Kata 'paling menyenangkan' bersifat subjektif."]),
        pg("Bagian berita yang memuat ringkasan 5W+1H secara singkat terletak pada ....", "teras berita (lead)", ["penutup", "daftar pustaka", "nomor halaman"], ["Lead menyajikan informasi pokok sejak awal."]),
        pg("Kata 'segera' pada kalimat 'Segera periksa keran sebelum banjir' berfungsi sebagai penekanan ....", "perintah/kesegeraan", ["larangan", "keraguan", "kesedihan"], ["Menyuruh bertindak cepat."]),
        pg("Tujuan membuat peta pikiran (mind map) adalah ....", "mempermudah pemahaman hubungan antargagasan", ["membuat tulisan semakin panjang", "menghilangkan semua fakta", "mengganti tanda baca"], ["Mind map merangkum konsep secara visual."]),
        pg("Teks fiksi memiliki ciri utama yaitu ....", "bersifat imajinatif/rekaan pengarang", ["wajib mencantumkan tabel statistik resmi", "hanya berupa resep masakan", "tidak boleh memiliki tokoh"], ["Fiksi lahir dari imajinasi penulis."]),
        pg("Kalimat berikut yang menggunakan kata ulang berubah bunyi adalah ....", "Petani berjalan bolak-balik memeriksa sawah.", ["Kupu-kupu hinggap di bunga.", "Adik membeli buku-buku cerita.", "Ibu menyiram bunga-bunga di teras."], ["'Bolak-balik' mengalami perubahan bunyi (salin suara), sedangkan opsi lain merupakan kata ulang utuh atau semu."]),
        pg("Bentuk baku dari kata 'resiko' adalah ....", "risiko", ["resiko", "risico", "rasiko"], ["KBBI menetapkan 'risiko'."]),
        pg("Dalam formulir pendaftaran, kolom 'Alamat' diisi dengan ....", "nama jalan, nomor rumah, RT/RW, kota", ["warna kesukaan", "hobi olahraga", "nilai ulangan"], ["Alamat menunjukkan tempat tinggal lengkap."]),
        pg("Sinonim kata 'autentik' adalah ....", "asli", ["tiruan", "palsu", "sementara"], ["Autentik berarti sah/asli."]),
        pg("Lawan kata 'vertikal' adalah ....", "horizontal", ["tegak", "lurus", "miring tajam"], ["Horizontal mendatar; vertikal tegak."]),
        pg("Unsur puisi berupa pilihan kata yang tepat dan indah disebut ....", "diksi", ["tema", "amanat", "bait"], ["Diksi adalah pemilihan kata."]),
        pg("Persamaan bunyi di akhir larik puisi disebut ....", "rima", ["bait", "judul", "prolog"], ["Rima menciptakan keindahan musikal puisi."]),
        pg("Kalimat 'Buku itu dibaca oleh Ani' diubah menjadi kalimat aktif ....", "Ani membaca buku itu.", ["Ani dibaca buku itu.", "Buku itu membaca Ani.", "Membaca buku itu Ani."], ["Subjek menjadi pelaku dengan predikat meN-."]),
        pg("Teks laporan pengamatan wajib ditulis berdasarkan ....", "hasil pengamatan langsung dan objektif", ["desas-desus teman", "tebakan sebelum berangkat", "perasaan sendiri"], ["Objektif menjamin keakuratan laporan."]),
        pg("Makna ungkapan 'lapang dada' adalah ....", "sabar dan ikhlas", ["sakit perut", "marah besar", "lari cepat"], ["Lapang dada = menerima dengan ikhlas."]),
        pg("Penggunaan kata depan 'pada' yang benar terdapat pada ....", "Ia lahir pada tahun 2015.", ["Buku ditaruh pada tas.", "Ibu pergi pada pasar.", "Budi tinggal pada Surabaya."], ["'Pada' dipakai untuk keterangan waktu atau orang."]),
        pg("Kata baku dari 'kwitansi' adalah ....", "kuitansi", ["kwitansi", "kwitansy", "kuwitansi"], ["Menurut KBBI: kuitansi."]),
        pg("Bacalah: 'Daerah pegunungan memiliki udara sejuk. Banyak wisatawan datang untuk beristirahat.' Hubungan kedua kalimat adalah ....", "sebab-akibat", ["pertentangan", "pilihan", "urutan waktu"], ["Udara sejuk menjadi sebab kedatangan wisatawan."]),
        pg("Kalimat tanya 'Berapa banyak sampah organik yang terkumpul?' menanyakan ....", "jumlah/kuantitas", ["waktu", "tempat", "cara"], ["'Berapa' menanyakan bilangan/jumlah."]),
        pg("Penulisan gelar 'Sarjana Pendidikan' yang tepat adalah ....", "S.Pd.", ["S.Pd", "SPd.", "S,Pd."], ["EYD V: setiap singkatan gelar diberi tanda titik dan koma pemisah dari nama."]),
        pg("Jika dalam teks prosedur tidak tercantum urutan waktu yang jelas, pembaca akan mengalami ....", "kebingungan saat menjalankan langkah", ["semakin cepat selesai", "tulisan bertambah indah", "bahan bertambah banyak"], ["Prosedur wajib runtut."]),
        pg("Kata 'sebagai' pada 'Bambu dipakai sebagai alat musik' menyatakan ....", "fungsi/peran", ["waktu", "tempat", "larangan"], ["Menjelaskan kegunaan benda."]),
    ]
    packs.append(pack("SAS", 4, 90, "Satu semester penuh kelas 4: eksposisi, diksi/rima, kalimat efektif, EYD V, peribahasa, dan formulir.", sas4))

    # --- KELAS 5 STS (25 soal) ---
    packs.append(pack("STS", 5, 75, "Separuh awal Semester 1 kelas 5: ide pokok teks panjang, imbuhan, kata sifat majemuk, dan teks prosedur.", [
        pg("Kata sifat 'ringan tangan' mempunyai makna ....", "suka menolong", ["pemukul", "malas bekerja", "keras kepala"], ["Kiasan untuk orang yang mudah membantu."]),
        pg("Penggunaan imbuhan pe- pada kata dasar 'sabar' membentuk kata ....", "penyabar", ["pesabar", "pensabar", "pengsabar"], ["s luluh menjadi ny: penyabar."]),
        pg("Kalimat majemuk setara sejalan menggunakan kata hubung ....", "dan", ["tetapi", "sedangkan", "melainkan"], ["'Dan' menggabungkan dua hal setara yang selaras."]),
        pg("Bagian awal buku fiksi yang memuat urutan bab dan nomor halaman adalah ....", "daftar isi", ["glosarium", "biografi", "indeks belakang"], ["Daftar isi memandu pencarian bab."]),
        pg("Daftar kata sulit beserta artinya di bagian belakang buku disebut ....", "glosarium", ["kata pengantar", "sampul", "sinopsis"], ["Glosarium menjelaskan istilah teknis."]),
        pg("Kalimat langsung yang tepat adalah ....", "Kakak berkata, \"Jangan lupa menutup jendela.\"", ["Kakak berkata \"Jangan lupa menutup jendela.\"", "Kakak berkata, Jangan lupa menutup jendela.", "Kakak, berkata \"Jangan lupa menutup jendela.\""], ["Koma sebelum kutipan, tanda titik di dalam tanda petik."]),
        pg("Kata baku dari 'jadual' adalah ....", "jadwal", ["jadual", "jadwl", "jadualnya"], ["KBBI: jadwal."]),
        pg("Bagian kalimat yang bertindak sebagai pelaku atau pokok bahasan adalah ....", "subjek", ["predikat", "objek", "keterangan"], ["Subjek menjawab pertanyaan siapa/apa."]),
        pg("Lawan kata 'ekspansi' (perluasan) adalah ....", "penyusutan", ["pelebaran", "pertambahan", "kemajuan"], ["Ekspansi >< penyusutan/kontraksi."]),
        pg("Sinonim kata 'krusial' adalah ....", "sangat penting", ["remeh", "mudah", "biasa"], ["Krusial = genting/sangat penting."]),
        pg("Pesan utama penulis yang ingin ditanamkan kepada pembaca disebut ....", "amanat", ["latar", "judul", "sudut pandang"], ["Amanat berupa nilai moral cerita."]),
        pg("Pada kalimat 'Meski mendung tebal, lomba tetap berjalan lancar', terdapat konjungsi ....", "pertentangan", ["tujuan", "akibat", "perbandingan"], ["'Meski' menandai hubungan konsesif/pertentangan."]),
        pg("Makna imbuhan '-kan' pada kata 'ambilkan' adalah ....", "melakukan perbuatan untuk orang lain (benefaktif)", ["berulang kali", "menjadi lebih besar", "tanpa sengaja"], ["Ambilkan = ambil untuk seseorang."]),
        pg("Kalimat yang bebas dari makna ganda (ambigu) adalah ....", "Rumah baru paman dicat putih.", ["Istri pak camat yang baru datang.", "Lukisan ayah dijual murah.", "Kucing makan tikus mati."], ["Struktur 'rumah baru paman' tidak menimbulkan salah tafsir sekuat frasa lainnya."]),
        pg("Teks nonfiksi selalu menyajikan informasi yang bersifat ....", "faktual dan dapat dibuktikan", ["imajinasi penulis", "mitos tanpa bukti", "cerita hewan berbicara"], ["Nonfiksi berbasis fakta nyata."]),
        pg("Makna metafora pada 'Buku adalah jendela dunia' adalah ....", "membaca membuka wawasan pengetahuan luas", ["buku terbuat dari kaca", "dunia berada di dalam lemari", "jendela harus diisi kertas"], ["Metafora menyamakan buku dengan sumber wawasan."]),
        pg("Bentuk penulisan tanggal surat resmi yang tepat adalah ....", "17 Agustus 2026", ["17-08-2026", "17 Agust. 2026", "17 agustus 2026"], ["Nama bulan ditulis lengkap dan kapital."]),
        pg("Sinonim kata 'konkret' adalah ....", "nyata", ["abstrak", "maya", "samaran"], ["Konkret = berwujud nyata."]),
        pg("Kalimat efektif untuk melengkapi petunjuk '____ air hingga mendidih sebelum memasukkan mi' adalah ....", "Rebuslah", ["Direbuslah", "Merebuslah", "Terebus"], ["Kalimat perintah memakai bentuk dasar + -lah."]),
        pg("Tanda pisah (—) berbeda dari tanda hubung (-) karena tanda pisah biasanya digunakan untuk ....", "membatasi sisipan keterangan tambahan dalam kalimat", ["menyambung suku kata terpenggal", "menulis kata ulang", "menulis tanggal"], ["Tanda pisah panjang mengapit keterangan tambahan/rentang."]),
        pg("Jika pengarang menyebut dirinya sebagai 'aku' dalam cerita, sudut pandangnya ialah ....", "orang pertama", ["orang kedua", "orang ketiga serba tahu", "pengamat luar"], ["Kata ganti 'aku/saya' menandai sudut pandang orang pertama."]),
        pg("Kata 'sistem' memiliki bentuk tidak baku yaitu ....", "sistim", ["sistem", "sistematis", "ekosistem"], ["Yang baku menurut KBBI adalah 'sistem'."]),
        pg("Kalimat yang memuat akronim (singkatan gabungan suku kata) adalah ....", "Ia membeli bahan di koperasi dan mendaftar lewat surel.", ["Ia membaca buku di perpustakaan.", "Kami naik kereta api.", "Paman bekerja di sawah."], ["'Surel' = surat elektronik (akronim)."]),
        pg("Tujuan utama ringkasan pada akhir presentasi adalah ....", "mengingatkan kembali poin inti materi", ["membaca ulang seluruh buku", "menambah bab baru yang tidak terkait", "mengurangi kejelasan"], ["Simpulan menyatukan gagasan kunci."]),
        pg("Lawan kata 'objektif' adalah ....", "subjektif", ["netral", "jujur", "terbuka"], ["Subjektif dipengaruhi perasaan/pandangan pribadi."]),
    ]))

    # --- KELAS 5 SAS (35 soal) ---
    sas5 = [
        pg("Bagian teks eksplanasi yang menjelaskan proses terjadinya suatu fenomena disebut ....", "deretan penjelas", ["pernyataan umum", "interpretasi", "orientasi"], ["Struktur eksplanasi: pernyataan umum, deretan penjelas, interpretasi."]),
        pg("Kalimat yang memuat fakta tentang lingkungan adalah ....", "Hutan menghasilkan oksigen melalui proses fotosintesis.", ["Menurutku gunung paling seru untuk dikunjungi.", "Langit senja pasti terlihat menyedihkan.", "Sepertinya esok akan terjadi badai besar."], ["Proses fotosintesis terbukti secara ilmiah."]),
        pg("Penulisan kata depan di luar konteks tempat (sebagai imbuhan) yang benar adalah ....", "ditulis, dicatat, dibaca", ["di tulis, di catat, di baca", "di-tulis, di-catat, di-baca", "diTulis, diCatat, diBaca"], ["Imbuhan pasif di- selalu dirangkai."]),
        pg("Makna ungkapan 'kaki tangan' adalah ....", "orang suruhan dalam suatu tindakan", ["olahragawan lari", "pasien cedera", "pengrajin sepatu"], ["Kiasan 'kaki tangan' berarti antek/suruhan."]),
        pg("Pantun memiliki ciri khas jumlah suku kata tiap larik berkisar ....", "8 sampai 12 suku kata", ["2 sampai 4 suku kata", "20 sampai 25 suku kata", "30 suku kata"], ["Pantun standar berisi 4 larik, 8–12 suku kata, rima a-b-a-b."]),
        pg("Dua larik pertama dalam pantun disebut ....", "sampiran", ["isi", "amanat", "refrain"], ["Baris 1–2 sampiran; baris 3–4 isi."]),
        pg("Kalimat yang menggunakan kata baku 'kualitas' dan 'kuantitas' dengan tepat adalah ....", "Perajin itu meningkatkan kualitas dan kuantitas batik.", ["Kwalitas barang sangat menentukan harga.", "Kwantitas panen tahun ini naik.", "Ia menguji kwalitas dan kwantitas air."], ["KBBI: kualitas dan kuantitas (pakai u)."]),
        pg("Tujuan utama surat undangan resmi adalah ....", "meminta kehadiran pihak tertentu secara formal", ["mengirimkan foto liburan", "menuliskan cerita pendek", "melaporkan cuaca harian"], ["Undangan resmi mencantumkan hari, tanggal, waktu, tempat, dan acara."]),
        pg("Sinonim kata 'verifikasi' adalah ....", "pemeriksaan kebenaran", ["pemalsuan", "penghapusan", "penundaan"], ["Verifikasi = pengecekan kebenaran data."]),
        pg("Antonim kata 'konservatif' (berpegang tradisi lama) adalah ....", "progresif", ["tetap", "kolot", "stagnan"], ["Progresif berorientasi perubahan/kemajuan."]),
        pg("Kalimat berikut yang mengandung majas litotes (merendahkan diri) adalah ....", "Silakan mampir ke gubuk kami yang sederhana.", ["Tangisnya membanjiri seluruh desa.", "Awan putih menari di angkasa.", "Ia berhati baja."], ["Menyebut rumah sendiri 'gubuk' merupakan gaya bahasa litotes."]),
        pg("Jenis paragraf yang menggambarkan suatu benda sehingga pembaca dapat membayangkan bentuk dan warnanya disebut ....", "deskripsi", ["narasi", "persuasi", "argumentasi"], ["Deskripsi kaya citraan indrawi."]),
        pg("Konjungsi 'agar' menyatakan hubungan ....", "tujuan", ["syarat", "sebab", "pengandaian"], ["Contoh: 'Ia menabung agar bisa membeli sepeda.'"]),
        pg("Konjungsi 'seandainya' menyatakan hubungan ....", "pengandaian", ["tujuan", "urutan", "perlawanan"], ["Menyatakan sesuatu yang diandaikan."]),
        pg("Kalimat efektif perbaikan dari 'Bagi semua peserta diharapkan segera masuk' adalah ....", "Semua peserta diharapkan segera masuk.", ["Untuk semua para peserta harap masuk.", "Bagi para peserta sekalian diharapkan masuk.", "Semua peserta-peserta segera masuk."], ["Hilangkan kata depan 'bagi' agar subjek kalimat jelas."]),
        pg("Bagian berita yang menjawab pertanyaan 'Mengapa peristiwa itu terjadi?' disebut unsur ....", "Why", ["Who", "Where", "When"], ["5W+1H: Why menanyakan sebab."]),
        pg("Penulisan nama ilmiah padi sesuai EYD Edisi V adalah ....", "Oryza sativa", ["ORYZA SATIVA", "oryza Sativa", "Oryza Sativa"], ["Genus diawali huruf kapital, penunjuk spesies huruf kecil, dan dicetak miring dalam teks cetak."]),
        pg("Dalam teks laporan hasil pengamatan, simpulan ditempatkan di bagian ....", "akhir laporan", ["sampul depan", "daftar isi", "nomor halaman"], ["Simpulan merangkum temuan."]),
        pg("Bentuk baku dari 'ijin' adalah ....", "izin", ["ijin", "idzin", "izinnyaa"], ["KBBI: izin."]),
        pg("Bentuk baku dari 'nasehat' adalah ....", "nasihat", ["nasehat", "naseat", "nasihaat"], ["KBBI: nasihat."]),
        pg("Makna awalan 'se-' pada kata 'serumah' adalah ....", "satu rumah yang sama", ["seluruh isi dunia", "sebagian kecil", "menyerupai rumah"], ["Se- menyatakan satu kesatuan."]),
        pg("Fungsi tanda garis miring (/) pada kalimat 'Harga beras Rp15.000/kg' adalah menggantikan kata ....", "setiap/per", ["dan", "atau pun", "tetapi"], ["Menyatakan harga per satuan."]),
        pg("Teks persuasi biasanya banyak menggunakan kata kerja ....", "ajakan (mari, ayo, hendaknya)", ["larangan hukum pidana", "lampau saja", "pertanyaan retoris saja"], ["Persuasi mendorong tindakan positif."]),
        pg("Unsur 'How' pada berita menjelaskan ....", "bagaimana kronologi proses kejadian berlangsung", ["siapa tokohnya", "kapan tanggalnya", "berapa biayanya"], ["How = proses/kronologi."]),
        pg("Kalimat yang memuat kata serapan baku 'teknologi' adalah ....", "Perkembangan teknologi membantu siswa belajar jarak jauh.", ["Tehnologi membuat hidup lebih praktis.", "Tekhnologi berkembang pesat.", "Ia ahli tekno-logi."], ["KBBI: teknologi."]),
        pg("Sinonim kata 'mitigasi' dalam konteks kebencanaan adalah ....", "upaya mengurangi risiko", ["perusakan hutan", "pembiaran bahaya", "penambahan beban"], ["Mitigasi = pengurangan dampak bencana."]),
        pg("Lawan kata 'temporer' (sementara) adalah ....", "permanen", ["sebentar", "singkat", "darurat"], ["Permanen berarti tetap/abadi."]),
        pg("Peribahasa 'tong kosong nyaring bunyinya' mengingatkan kita untuk ....", "tidak suka pamer saat belum benar-benar paham", ["memukul drum sekeras mungkin", "memilih ember plastik", "bernyanyi di atas panggung"], ["Orang minim ilmu cenderung paling banyak membual."]),
        pg("Kalimat sapaan yang paling sopan saat berdiskusi kelompok adalah ....", "Saya menghargai pendapatmu, namun bolehkah saya menambahkan ide?", ["Pendapatmu salah total!", "Diam saja, dengarkan aku!", "Idemu tidak masuk akal."], ["Etika diskusi menghormati pandangan teman."]),
        pg("Makna kata 'imigrasi' adalah ....", "masuknya penduduk dari luar negeri ke dalam suatu negara", ["keluarnya penduduk ke luar negeri", "perpindahan antarkota dalam negeri", "liburan sehari"], ["Imigrasi = masuk; emigrasi = keluar."]),
        pg("Kata 'emigrasi' berarti ....", "perpindahan penduduk keluar dari negaranya ke negara lain", ["kedatangan wisatawan asing", "mudik antarkabupaten", "sekolah di dekat rumah"], ["Berlawanan dengan imigrasi."]),
        pg("Kegunaan 'daftar pustaka' pada karya tulis adalah ....", "mencantumkan sumber rujukan yang dipakai penulis", ["menambah tebal halaman kosong", "membuat iklan buku", "mengisi biodata pembaca"], ["Menghargai hak cipta dan keabsahan referensi."]),
        pg("Tanda ellipsis (...) pada kutipan menunjukkan ....", "ada bagian kalimat asli yang sengaja dihilangkan", ["kalimat sudah berakhir selamanya", "tanda seru ganda", "pertanyaan tersembunyi"], ["EYD V: tiga titik untuk pelesapan."]),
        pg("Kalimat berikut yang memakai awalan ke- sebagai kata benda adalah ....", "Ketua kelas memimpin doa pagi.", ["Buku itu jatuh ke lantai.", "Kami pergi ke perpustakaan.", "Kakak berjalan ke timur."], ["'Ketua' = kata benda berawalan ke-."]),
        pg("Dalam teks eksplanasi, interpretasi berisi ....", "pandangan atau simpulan umum penulis tentang fenomena", ["daftar pertanyaan wawancara", "angka diskon toko", "iklan promosi"], ["Interpretasi bersifat opsional di akhir teks."]),
    ]
    packs.append(pack("SAS", 5, 90, "Satu semester penuh kelas 5: eksplanasi, pantun, surat undangan, majas, 5W+1H, dan literasi nonfiksi.", sas5))

    # --- KELAS 6 STS (25 soal) ---
    packs.append(pack("STS", 6, 75, "Separuh awal Semester 1 kelas 6: teks laporan hasil pengamatan, pidato persuasif dasar, kata baku, dan formulir.", [
        pg("Teks laporan hasil pengamatan memiliki sifat utama yaitu ....", "objektif, faktual, dan sistematis", ["subjektif dan penuh khayalan", "mengharukan saja", "berisi teka-teki lucu"], ["Laporan harus sesuai kenyataan tanpa opini liar."]),
        pg("Bagian awal sebuah pidato yang berisi sapaan kepada hadirin disebut ....", "salam pembuka dan penghormatan", ["penutup pidato", "simpulan utama", "daftar pustaka"], ["Urutan pidato: pembuka, isi, penutup."]),
        pg("Kalimat yang tepat untuk bagian penutup pidato perpisahan adalah ....", "Demikian sambutan saya, mohon maaf apabila terdapat tutur kata yang kurang berkenan.", ["Selamat pagi Bapak Ibu semua.", "Mari kita hitung hasil panen.", "Pertama-tama mari kita siapkan bahan."], ["Penutup berisi simpulan, harapan, maaf, dan salam."]),
        pg("Fungsi formulir daftar riwayat hidup adalah ....", "menerangkan identitas, pendidikan, dan pengalaman seseorang secara ringkas", ["menjual barang bekas", "menghitung tagihan listrik", "menulis cerpen fiksi"], ["Formulir dipakai saat pendaftaran kegiatan/lomba."]),
        pg("Penulisan tempat dan tanggal lahir yang sesuai kaidah dalam formulir adalah ....", "Surabaya, 14 Maret 2014", ["surabaya 14-03-14", "SURABAYA, 14 maret 2014", "Surabaya. 14/Maret/2014"], ["Nama kota diikuti koma, bulan lengkap berkapital awal."]),
        pg("Bentuk baku dari 'cinderamata' adalah ....", "cenderamata", ["cinderamata", "cindera mata", "sendera mata"], ["KBBI: cenderamata."]),
        pg("Bentuk baku dari 'kreatifitas' adalah ....", "kreativitas", ["kreatifitas", "kreatipitas", "kreativitasan"], ["Akhiran serapan -itas mengubah f menjadi v."]),
        pg("Konjungsi korelatif yang berpasangan tepat adalah ....", "baik ... maupun ...", ["baik ... atau ...", "bukan ... tetapi ...", "tidak ... melainkan ..."], ["Pasangan baku: baik...maupun, bukan...melainkan, tidak...tetapi."]),
        pg("Makna imbuhan me-i pada kalimat 'Petani mengairi sawah yang kering' adalah ....", "memberi air pada sawah", ["membuang air dari sawah", "membuat air", "mengubah menjadi air"], ["'-i' sering bermakna memberi sesuatu pada objek."]),
        pg("Pernyataan 'Oleh sebab itu, jagalah sungai dari limbah rumah tangga' lazim terdapat pada bagian ....", "kesimpulan/ajakan teks persuasi", ["orientasi cerpen", "biodata penulis", "daftar harga"], ["Penanda simpulan dan kalimat ajakan."]),
        pg("Sinonim kata 'dampak' adalah ....", "pengaruh/akibat", ["asal mula", "rencana", "harapan"], ["Dampak berarti akibat yang ditimbulkan."]),
        pg("Lawan kata 'absolut' (mutlak) adalah ....", "relatif", ["pasti", "mutlak", "penuh"], ["Relatif berarti bergantung pada pembanding/keadaan."]),
        pg("Bentuk penulisan 'antar-' yang benar sesuai EYD V adalah ....", "antarprovinsi", ["antar provinsi", "antar-provinsi", "Antar Provinsi"], ["Unsur terikat ditulis serangkai sebelum kata dasar huruf kecil."]),
        pg("Kalimat yang memuat kata khusus dari kata umum 'melihat' adalah ....", "Nia mengintip dari balik tirai jendela.", ["Nia melihat dari balik tirai.", "Nia mendengar dari kamar.", "Nia berlari ke halaman."], ["Mengintip adalah hiponim (kata khusus) dari melihat."]),
        pg("Kata umum yang membawahi mawar, melati, anggrek, dan kenanga adalah ....", "bunga", ["buah", "pohon", "akar"], ["Bunga adalah hipernim."]),
        pg("Kalimat yang menggunakan tanda kurung secara tepat adalah ....", "Badan Pusat Statistik (BPS) merilis data terbaru.", ["BPS (Badan) Pusat Statistik.", "Badan Pusat (Statistik) merilis.", "(BPS) merilis data terbaru (BPS)."], ["Tanda kurung mengapit kepanjangan atau singkatan resmi."]),
        pg("Teks sejarah yang ditulis dengan urutan waktu nyata disebut ....", "kronologis", ["acak", "metaforis", "antonymis"], ["Kronologis mengikuti runtutan waktu."]),
        pg("Bacalah: 'Ia terkenal sebagai kutu buku di sekolah.' Artinya ia ....", "sangat gemar membaca buku", ["menjual obat serangga", "takut pada buku", "sering menghilangkan buku"], ["Kutu buku = pecinta membaca."]),
        pg("Bagian pidato yang memuat tujuan serta ajakan tindakan utama berada pada ....", "isi pidato", ["salam pembuka", "daftar hadir", "ucapan perpisahan"], ["Inti gagasan disampaikan pada bagian isi."]),
        pg("Kata baku dari 'obyektif' menurut KBBI adalah ....", "objektif", ["obyektif", "objektip", "obyek"], ["KBBI: objektif (dengan huruf j dan f)."]),
        pg("Pada kalimat 'Jika tidak dirawat, tanaman itu akan layu', klausa syaratnya adalah ....", "Jika tidak dirawat", ["tanaman itu", "akan layu", "dirawat akan layu"], ["Diawali konjungsi syarat 'jika'."]),
        pg("Kata serapan baku untuk 'analisa' adalah ....", "analisis", ["analisa", "analyza", "analisys"], ["KBBI: analisis."]),
        pg("Paragraf yang berfungsi meyakinkan pembaca dengan menyertakan bukti data disebut ....", "argumentasi", ["narasi", "prosedur", "puisi"], ["Argumentasi bertumpu pada bukti & penalaran."]),
        pg("Makna ungkapan 'naik daun' adalah ....", "sedang terkenal atau beruntung", ["memanjat pohon", "terjatuh sakit", "kehilangan pekerjaan"], ["Naik daun = populer/berjaya."]),
        pg("Penulisan kata depan 'dari' pada kalimat berikut yang tepat adalah ....", "Beras itu dikirim dari lumbung desa.", ["Beras itu dikirim darilumbung.", "Dari pada itu kami pulang.", "Ia lebih tinggi dari pada aku."], ["Bentuk baku 'daripada' untuk perbandingan, sedangkan 'dari' asal tempat."]),
    ]))

    # --- KELAS 6 SAS (35 soal) ---
    sas6 = [
        pg("Teks eksplanasi ilmiah berbeda dari cerpen karena eksplanasi bertujuan ....", "menjelaskan proses kejadian alam atau sosial berbasis fakta", ["menghibur lewat tokoh fantasi", "memuji keindahan warna cat", "menulis dialog lucu"], ["Eksplanasi menjawab bagaimana dan mengapa suatu fenomena terjadi."]),
        pg("Kalimat efektif perbaikan dari 'Adalah sangat penting sekali menjaga kesehatan' adalah ....", "Menjaga kesehatan sangat penting.", ["Sangatlah penting sekali dalam menjaga kesehatan.", "Adalah penting sekali menjaga kesehatan.", "Kesehatan sangat amat penting."], ["Hilangkan kata kerja kopula di awal dan pemborosan 'sangat...sekali'."]),
        pg("Kata 'efektivitas' merupakan bentuk baku dari ....", "efektifitas", ["efektivitas", "efektif", "efisien"], ["Baku: efektivitas (pakai v)."]),
        pg("Sinonim kata 'relevan' adalah ....", "berkaitan erat", ["menyimpang", "berlawanan", "kosong"], ["Relevan = berhubungan langsung."]),
        pg("Antonim kata 'eksplisit' adalah ....", "implisit", ["gamblang", "nyata", "jelas"], ["Implisit = tersirat; eksplisit = tersurat."]),
        pg("Pada teks cerita fiksi, amanat tersirat dapat ditemukan melalui ....", "tindakan dan akibat yang dialami tokoh", ["ukuran huruf judul", "nomor halaman cetak", "harga sampul buku"], ["Amanat tersirat disimpulkan dari alur dan watak tokoh."]),
        pg("Bacalah: 'Suhu kutub meningkat, akibatnya lapisan es perlahan mencair.' Kata 'akibatnya' menunjukkan ....", "hubungan kausalitas (sebab-akibat)", ["hubungan perbandingan", "hubungan tujuan", "hubungan pertentangan"], ["Menjelaskan akibat dari peningkatan suhu."]),
        pg("Ciri kalimat utama yang baik adalah ....", "bersifat umum sehingga dapat dijelaskan oleh kalimat lain", ["berisi contoh angka yang terlalu sempit saja", "hanya berupa kata sambung", "selalu berada di paragraf berbeda"], ["Kalimat utama mencakup seluruh isi paragraf."]),
        pg("Konjungsi yang tepat melengkapi 'Walaupun hujan deras, ____ ia tetap datang tepat waktu' dalam kalimat efektif adalah ....", "tanpa kata hubung tambahan", ["tetapi", "namun", "maka"], ["Satu kalimat majemuk bertingkat tidak memakai dua konjungsi (walaupun...tetapi salah)."]),
        pg("Ungkapan 'tutup buku' dalam laporan koperasi berarti ....", "mengakhiri pencatatan pembukuan periode tertentu", ["membakar seluruh kertas", "menutup perpustakaan selamanya", "membuang kalkulator"], ["Istilah keuangan untuk penutupan catatan periode."]),
        pg("Penulisan sapaan dalam surat resmi yang benar adalah ....", "Yth. Kepala SD Negeri Harapan", ["Kepada Yth. Bapak Kepala SD Negeri Harapan", "yth kepala sd negeri harapan", "Kepada Yang Terhormat Bpk Kepala"], ["Hindari pengulangan 'Kepada' dan 'Yth.' bersama-sama."]),
        pg("Bentuk baku dari 'karier' dan 'miliar' adalah ....", "karier dan miliar", ["karir dan milyar", "karier dan milyar", "karir dan miliar"], ["KBBI: karier, miliar."]),
        pg("Teks perbandingan dua objek biasanya menggunakan kata hubung ....", "sedangkan", ["sehingga", "supaya", "sebab"], ["'Sedangkan' membandingkan dua hal berbeda."]),
        pg("Makna imbuhan 'peN-an' pada kata 'penghijauan' adalah ....", "proses atau kegiatan membuat menjadi hijau", ["tempat menyimpan daun", "alat menyiram pohon", "warna daun tua"], ["peN-an menyatakan proses/kegiatan."]),
        pg("Kalimat yang bermakna denotatif (sebenarnya) adalah ....", "Meja kayu itu tergores paku tajam.", ["Hatinya tergores ucapan kasar.", "Ia makan hati mendengar berita itu.", "Mereka memeras otak mencari solusi."], ["Tergores paku adalah makna fisik sebenarnya."]),
        pg("Jika sebuah infografis menunjukkan grafik batang naik setiap tahun, simpulan yang tepat ialah ....", "terjadi tren peningkatan secara konsisten", ["data turun drastis", "tidak ada perubahan", "data bernilai nol"], ["Arah grafik naik menunjukkan tren positif."]),
        pg("Kata baku dari 'apotik' dan 'syurga' adalah ....", "apotek dan surga", ["apotik dan surga", "apotek dan syurga", "apotik dan syurga"], ["KBBI: apotek, surga."]),
        pg("Pada wawancara formal, daftar pertanyaan disusun sebelum bertemu narasumber agar ....", "pertanyaan terarah dan lengkap", ["bisa menghafal seluruh jawaban", "tidak perlu mendengarkan narasumber", "rapat menjadi lebih lama"], ["Pedoman wawancara memfokuskan topik."]),
        pg("Makna peribahasa 'berakit-rakit ke hulu, berenang-renang ke tepian' adalah ....", "bersusah payah dahulu untuk meraih keberhasilan kemudian", ["selalu bermain air setiap akhir pekan", "perahu tidak boleh berlayar", "hindari bekerja keras"], ["Semangat ketekunan sebelum menikmati hasil."]),
        pg("Manakah penulisan bilangan yang benar di awal kalimat sesuai EYD V?", "Lima belas siswa mengikuti olimpiade sains.", ["15 siswa mengikuti olimpiade sains.", "15-siswa mengikuti olimpiade sains.", "limabelas siswa mengikuti olimpiade sains."], ["Bilangan di awal kalimat wajib ditulis dengan huruf."]),
        pg("Kata 'sub-' pada gabungan kata berikut yang tepat adalah ....", "subbagian", ["sub bagian", "sub-bagian", "sub Bagian"], ["Unsur terikat 'sub-' ditulis serangkai."]),
        pg("Kalimat tanya retoris biasanya digunakan dalam pidato untuk ....", "menggugah kesadaran pendengar tanpa mengharapkan jawaban lisan", ["meminta nomor telepon penonton", "menguji hafalan matematika", "menutup pintu aula"], ["Contoh: 'Siapa yang tidak ingin lingkungannya bersih?'"]),
        pg("Kata serapan baku untuk 'hipotesa' adalah ....", "hipotesis", ["hipotesa", "hipotesys", "hipothisa"], ["KBBI: hipotesis."]),
        pg("Dalam teks biografi, informasi yang diceritakan meliputi ....", "perjalanan hidup, perjuangan, dan keteladanan tokoh nyata", ["resep masakan favorit", "ramalan masa depan fiksi", "iklan sepatu"], ["Biografi mengulas riwayat tokoh inspiratif."]),
        pg("Fungsi utama kutipan ahli dalam teks argumentasi adalah ....", "memperkuat keabsahan pendapat penulis", ["mengganti judul tulisan", "menyamarkan isi artikel", "mengurangi kepercayaan pembaca"], ["Bukti otoritatif meningkatkan kekuatan argumen."]),
        pg("Lawan kata 'homogen' (sejenis) adalah ....", "heterogen", ["seragam", "sama", "identik"], ["Heterogen berarti beragam/berbeda jenis."]),
        pg("Sinonim kata 'integritas' adalah ....", "kejujuran dan konsistensi prinsip", ["kemalasan", "keraguan", "kesombongan"], ["Integritas = selaras antara ucapan dan tindakan."]),
        pg("Tanda titik dipakai pada daftar nomor yang lebih dari satu angka, contohnya ....", "1.1 Pendahuluan", ["1.1. Pendahuluan", "1,1. Pendahuluan", "1-1: Pendahuluan"], ["EYD V: tanpa titik sesudah angka terakhir pada sistem desimal."]),
        pg("Kalimat yang memuat kata sifat 'antusias' adalah ....", "Para siswa sangat antusias mengikuti kunjungan museum.", ["Kucing itu berlari antusias ke dinding.", "Air antusias tumpah di meja.", "Pintu kamar berbunyi antusias."], ["Antusias = bersemangat tinggi."]),
        pg("Tujuan utama teks ringkasan buku (resensi singkat) adalah ....", "memberi gambaran isi dan kualitas buku kepada calon pembaca", ["menggantikan penerbit", "menjual kertas bekas", "menyalin seluruh bab"], ["Resensi membantu pembaca menilai kelayakan buku."]),
        pg("Kalimat 'Ia membeli pensil warna, penghapus karet, dan penggaris besi' memakai tanda koma sesuai aturan ....", "perincian lebih dari dua unsur", ["kalimat langsung", "alamat surat", "kata seruan"], ["Koma sebelum 'dan' pada perincian ≥ 3 unsur."]),
        pg("Bentuk tidak baku dari kata 'frekuensi' adalah ....", "frekwensi", ["frekuensi", "frekuensinya", "berfrekuensi"], ["KBBI: frekuensi."]),
        pg("Struktur teks berita yang paling penting dan utama ditempatkan di bagian atas disebut ....", "piramida terbalik", ["lingkaran penuh", "diagram alir", "kolom iklan"], ["Informasi terpenting di awal, makin ke bawah makin rinci."]),
        pg("Perbedaan utama antara catatan harian dan berita terletak pada ....", "catatan harian bersifat pribadi, berita bersifat faktual untuk publik", ["catatan harian wajib dicetak koran", "berita tidak boleh ada waktu kejadian", "keduanya selalu berupa puisi"], ["Cakupan audiens dan sifat informasi."]),
        pg("Makna ungkapan 'memutar otak' adalah ....", "berpikir keras mencari jalan keluar", ["olahraga leher", "membeli buku baru", "berjalan mundur"], ["Memutar otak = berpikir sungguh-sungguh."]),
    ]
    packs.append(pack("SAS", 6, 90, "Satu semester penuh kelas 6: eksplanasi, pidato, surat resmi, biografi, EYD V, dan literasi kritis.", sas6))

    return packs
