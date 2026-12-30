# -*- coding: utf-8 -*-
"""Bahasa Indonesia STS & SAS SMP Kelas 7–9 (6 paket: 165 soal unik, EYD V)."""

def pg(tanya, kunci, distractors, langkah, stimulus=None):
    k = str(kunci)
    opts = [k]
    for d in distractors:
        ds = str(d)
        if ds != k and ds not in opts:
            opts.append(ds)
    assert len(opts) >= 4, f"Kurang opsi: {tanya}"
    item = {"type": "pg", "tanya": tanya, "opsi": opts[:4], "kunci": k, "langkah": list(langkah)}
    if stimulus:
        item["stimulus"] = stimulus
    return item

def pack(kode, kelas, durasi, desc, soal):
    return {"id": f"{kode}-{kelas}-bahasa-indonesia", "kode": kode, "kelas": kelas, "mapel": "bahasa-indonesia", "mapelLabel": "Bahasa Indonesia", "durasiMenit": durasi, "deskripsi": desc, "soal": soal}

def build_all():
    packs = []
    # --- KELAS 7 STS (25 soal) ---
    packs.append(pack("STS", 7, 75, "Separuh awal Semester 1 SMP kelas 7: teks deskripsi, puisi rakyat (pantun/gurindam/syair), dan cerita fantasi.", [
        pg("Struktur teks deskripsi yang berisi gambaran umum objek disebut ....", "identifikasi", ["deskripsi bagian", "simpulan", "orientasi"], ["Identifikasi memperkenalkan nama, lokasi, atau gambaran umum objek."]),
        pg("Kalimat yang mengandung citraan penglihatan adalah ....", "Langit senja memerah keemasan di ufuk barat.", ["Aroma roti hangat memenuhi dapur.", "Suara ombak berdebur pelan.", "Udara pagi terasa sangat dingin."], ["Warna 'memerah keemasan' ditangkap indra penglihatan."]),
        pg("Citraan pendengaran terdapat pada kalimat ....", "Gemericik air sungai menenangkan hati.", ["Rumput hijau bergoyang pelan.", "Permukaan batu itu sangat kasar.", "Kopi pahit itu mulai dingin."], ["'Gemericik' adalah rangsangan suara."]),
        pg("Ciri khas gurindam yang membedakannya dari pantun adalah ....", "terdiri atas dua baris berima sama (a-a) yang berisi sebab-akibat/nasihat", ["terdiri atas empat baris bersajak a-b-a-b", "tidak boleh memuat nasihat", "berisi cerita binatang"], ["Baris pertama gurindam = syarat/sebab; baris kedua = jawaban/akibat."]),
        pg("Syair memiliki pola rima akhir ....", "a-a-a-a", ["a-b-a-b", "a-b-b-a", "a-a-b-b"], ["Semua keempat baris syair berupa isi berima a-a-a-a."]),
        pg("Ciri utama cerita fantasi adalah ....", "memuat keajaiban atau imajinasi yang mustahil terjadi di dunia nyata", ["selalu dilengkapi tabel sensus penduduk", "tidak memiliki tokoh", "berisi tata cara memasak"], ["Fantasi menghadirkan sihir, portal waktu, atau makhluk ajaib."]),
        pg("Latar cerita fantasi yang memadukan dunia nyata dan dunia ajaib disebut latar ....", "lintas waktu atau irisan", ["sejarah murni", "geografis tunggal", "statis"], ["Tokoh berpindah antar dimensi/zaman."]),
        pg("Penulisan kata depan 'di' dalam teks deskripsi yang tepat adalah ....", "di lereng bukit", ["dilereng bukit", "di gambarkan", "di bangun"], ["Penunjuk tempat selalu dipisah."]),
        pg("Kata khusus (hiponim) dari kata umum 'melihat dengan saksama' adalah ....", "mengamati", ["melupakan", "mendengar", "menyentuh"], ["Mengamati berarti melihat dengan teliti."]),
        pg("Kata ganti orang ketiga jamak adalah ....", "mereka", ["aku", "kamu", "ia"], ["'Mereka' merujuk lebih dari satu orang yang dibicarakan."]),
        pg("Majas perbandingan langsung tanpa kata 'seperti/bagai' disebut ....", "metafora", ["simile", "personifikasi", "aliterasi"], ["Contoh: 'Ia adalah bintang lapangan.'"]),
        pg("Bagian cerita fantasi yang memuat penyelesaian konflik disebut ....", "resolusi", ["orientasi", "komplikasi", "abstrak"], ["Orientasi → komplikasi → resolusi."]),
        pg("Kalimat langsung yang bertanda baca benar sesuai EYD V adalah ....", "\"Cepat masuk ke dalam portal!\" seru Nando.", ["\"Cepat masuk ke dalam portal\"! seru Nando.", "Cepat masuk ke dalam portal! seru Nando.", "\"Cepat masuk ke dalam portal!,\" seru Nando."], ["Tanda seru di dalam petik, tidak perlu koma tambahan."]),
        pg("Tujuan utama penggunaan kata sifat pada teks deskripsi adalah ....", "memperjelas rincian ciri fisik dan suasana objek", ["menambah jumlah angka", "menyingkat nama tempat", "menyembunyikan topik"], ["Adjektiva memperkaya penggambaran."]),
        pg("Konjungsi penanda urutan waktu pada cerita fantasi adalah ....", "Seketika itu", ["Karena itu", "Walaupun", "Melainkan"], ["Menandai perpindahan momen secara kronologis."]),
        pg("Bentuk baku dari kata 'obyek' dan 'subyek' adalah ....", "objek dan subjek", ["obyek dan subyek", "objek dan subyek", "obyek dan subjek"], ["KBBI memakai huruf j."]),
        pg("Contoh kalimat majemuk yang mengandung kata 'laksana' termasuk majas ....", "simile/asosiasi", ["hiperbola", "litotes", "ironi"], ["'Laksana' adalah kata pembanding eksplisit."]),
        pg("Makna ungkapan 'naik pitam' adalah ....", "sangat marah", ["merasa mengantuk", "pergi berlibur", "naik pangkat"], ["Naik pitam = emosi marah."]),
        pg("Pola rima pada bait pantun 'a-b-a-b' disebut rima ....", "silang", ["kembar", "peluk", "terus"], ["a-b-a-b = silang; a-a-a-a = terus."]),
        pg("Bentuk kata dasar dari 'memesona' yang benar menurut KBBI adalah ....", "pesona", ["mesona", "esona", "peson"], ["Huruf p luluh setelah meN-: mem + pesona → memesona (bukan mempesona)."]),
        pg("Kalimat 'Taman kota ini sejuk karena dipenuhi pohon rindang' memaparkan unsur ....", "suasana dan alasan", ["dialog tokoh", "daftar harga", "prosedur alat"], ["Menjelaskan kondisi sejuk beserta penyebab."]),
        pg("Fungsi tanda koma dalam kalimat 'Akhirnya, pintu gua itu terbuka' adalah ....", "memisahkan konjungsi antarkalimat di awal kalimat", ["memisahkan subjek dan predikat", "mengakhiri kalimat", "mengapit kutipan"], ["Konjungsi antarkalimat selalu diikuti koma."]),
        pg("Verba relasional yang umum dalam kalimat definisi adalah ....", "merupakan", ["berlari", "melompat", "menangis"], ["Contoh: 'Komodo merupakan reptil purba.'"]),
        pg("Sinonim kata 'megah' pada deskripsi candi adalah ....", "agung", ["rapuh", "sempit", "kusam"], ["Megah berarti tampak besar, indah, dan agung."]),
        pg("Pesan moral utama dari gurindam 'Barang siapa mengenal diri, maka ia mengenal Tuhan' adalah ....", "introspeksi diri menumbuhkan kesadaran spiritual", ["jangan bepergian sendirian", "selalu memakai topi", "hafalkan angka romawi"], ["Mengenal kelemahan dan tujuan diri sendiri."]),
    ]))

    # --- KELAS 7 SAS (30 soal) ---
    packs.append(pack("SAS", 7, 90, "Satu semester penuh SMP kelas 7: teks prosedur, LHO, surat pribadi/dinas, buku fiksi/nonfiksi, dan ejaan.", [
        pg("Struktur teks prosedur yang berisi langkah demi langkah pengerjaan adalah ....", "langkah-langkah", ["tujuan", "penutup", "daftar isi"], ["Tujuan → bahan/alat (opsional) → langkah-langkah → penutup."]),
        pg("Ciri kebahasaan khas kalimat pada langkah teks prosedur adalah penggunaan kalimat ....", "imperatif (perintah)", ["tanya retoris", "seruan sedih", "keluhan"], ["Contoh: 'Aduk rata adonan selama 5 menit.'"]),
        pg("Konjungsi temporal dalam teks prosedur ditunjukkan oleh ....", "kemudian, selanjutnya, akhirnya", ["tetapi, melainkan, namun", "karena, sebab, sehingga", "walaupun, meskipun"], ["Temporal merujuk urutan waktu."]),
        pg("Bagian teks laporan hasil observasi (LHO) yang memuat definisi umum objek disebut ....", "pernyataan umum", ["deskripsi bagian", "deskripsi manfaat", "orientasi"], ["Membuka LHO dengan klasifikasi dan definisi."]),
        pg("Kalimat definisi yang tepat pada LHO adalah ....", "Kucing ialah mamalia karnivora berbulu halus.", ["Kucingku lucu sekali hari ini.", "Jangan lupa memberi makan kucing!", "Apakah kamu suka memelihara kucing?"], ["Objektif dan memakai kopula 'ialah'."]),
        pg("Kata keterangan alat dalam kalimat 'Potong wortel dengan pisau tajam' adalah ....", "dengan pisau tajam", ["Potong", "wortel", "tajam saja"], ["Menjelaskan alat yang dipakai."]),
        pg("Bagian surat dinas yang membedakannya dari surat pribadi adalah ....", "kop surat dan nomor surat", ["tanggal surat", "salam penutup", "tanda tangan"], ["Surat pribadi tidak memakai kop instansi dan nomor surat."]),
        pg("Bahasa yang digunakan pada surat dinas wajib bersifat ....", "baku, resmi, singkat, dan jelas", ["santai dan penuh bahasa gaul", "bertele-tele dan puitis", "menyinggung penerima"], ["Sesuai kaidah korespondensi resmi."]),
        pg("Penulisan salam penutup surat dinas yang baku adalah ....", "Hormat kami,", ["Salam hangat bro,", "Dadah sampai ketemu,", "Peluk rindu,"], ["Penutup formal memakai 'Hormat kami,' atau 'Hormat saya,'."]),
        pg("Pada penulisan nomor surat dinas '05/OSIS/X/2026', angka '05' umumnya menunjukkan ....", "nomor urut surat", ["tanggal pengiriman", "jumlah lampiran", "jam cetak"], ["Format baku dimulai dari nomor urut surat."]),
        pg("Kata baku untuk 'kegiatan yang resmi' dalam surat adalah ....", "formal", ["formil", "pormal", "pormil"], ["KBBI: formal."]),
        pg("Kalimat berikut yang memuat kata keterangan cara adalah ....", "Lipat kertas origami dengan hati-hati.", ["Letakkan buku di atas meja.", "Datanglah pada hari Jumat.", "Siapkan dua gelas air."], ["'Dengan hati-hati' menjelaskan cara."]),
        pg("Perbedaan utama fabel dan berita adalah ....", "fabel bersifat fiktif bertokoh hewan, berita faktual peristiwa nyata", ["berita hanya berisi puisi", "fabel selalu berisi rumus kimia", "keduanya dilarang memakai judul"], ["Sifat fakta vs rekaan."]),
        pg("Tahap akhir pada struktur fabel yang berisi perubahan watak atau nasihat disebut ....", "koda", ["orientasi", "komplikasi", "resolusi"], ["Koda bersifat opsional sebagai pesan penutup."]),
        pg("Kata sandang 'si' dan 'sang' dalam fabel ditulis ....", "terpisah dari kata yang mengikutinya", ["dirangkai tanpa spasi", "selalu huruf kapital semua", "diberi tanda titik"], ["Contoh: si kancil, Sang Raja (sesuai EYD V)."]),
        pg("Sinonim kata 'observasi' adalah ....", "pengamatan", ["pengarang", "penghapusan", "pembelian"], ["Observasi = pengamatan cermat."]),
        pg("Penulisan kata depan 'kepada' yang benar terdapat pada kalimat ....", "Undangan dikirim kepada wali murid.", ["Buku itu jatuh kepada lantai.", "Kami pergi kepada Bandung.", "Surat datang kepada hari Senin."], ["'Kepada' ditujukan bagi orang/instansi."]),
        pg("Kalimat definisi pada LHO biasanya menghindari kata ganti orang pertama seperti ....", "aku dan saya", ["ia dan tersebut", "merupakan dan adalah", "terdiri atas"], ["LHO harus impersonal dan objektif."]),
        pg("Antonim kata 'objektif' pada penilaian karya adalah ....", "subjektif", ["adil", "terukur", "jujur"], ["Subjektif bergantung selera pribadi."]),
        pg("Frasa '300 ml air hangat' dalam teks prosedur merupakan unsur ....", "takaran/kuantitas bahan", ["langkah penutup", "kata sapaan", "kalimat definisi"], ["Menunjukkan ukuran tepat agar hasil konsisten."]),
        pg("Penggunaan tanda baca pada kalimat 'Yth. Ketua OSIS SMP Harapan' tidak diawali kata ....", "Kepada", ["Hormat", "Dengan", "Atas"], ["Cukup 'Yth.' tanpa 'Kepada'."]),
        pg("Pola pengembangan dari fakta khusus menuju kesimpulan umum disebut penalaran ....", "induktif", ["deduktif", "deskriptif", "analogis"], ["Khusus → umum = induktif."]),
        pg("Contoh kalimat perintah larangan yang santun dalam teks prosedur adalah ....", "Hindari menyentuh panci panas dengan tangan kosong.", ["Hei, jangan bodoh menyentuh panci!", "Terserah kamu saja.", "Panci panas itu bagus."], ["'Hindari' memberi peringatan dengan profesional."]),
        pg("Bagian 'kegunaan' sebuah objek dalam LHO dijelaskan pada paragraf ....", "deskripsi manfaat", ["judul", "identitas penulis", "lampiran"], ["Manfaat menegaskan nilai guna objek yang diamati."]),
        pg("Bentuk baku dari kata 'standardisasi' yang sering salah ditulis adalah ....", "standardisasi", ["standarisasi", "setandarisasi", "standartisasi"], ["KBBI: standardisasi (mempertahankan huruf d)."]),
        pg("Ciri buku nonfiksi yang dapat diuji kredibilitasnya ialah ....", "mencantumkan daftar pustaka dan sumber data jelas", ["memakai dialog sihir", "sampul berwarna cerah saja", "judul sangat panjang"], ["Rujukan menjamin keandalan isi."]),
        pg("Makna ungkapan 'kambing hitam' adalah ....", "orang yang disalahkan padahal belum tentu bersalah", ["hewan ternak berbulu hitam", "makanan khas daerah", "pemenang lomba"], ["Kiasan orang yang dipersalahkan."]),
        pg("Tujuan kalimat tanggapan terhadap buku fiksi adalah ....", "mengapresiasi kelebihan serta memberi masukan konstruktif", ["menghina pengarang secara pribadi", "menyalin seluruh halaman", "menyembunyikan judul buku"], ["Tanggapan santun dan berbasis bukti teks."]),
        pg("Penulisan awalan 'me-' pada kata dasar 'tulis' menjadi ....", "menulis", ["mentulis", "metulis", "mengtulis"], ["Huruf t luluh menjadi n."]),
        pg("Pada kalimat 'Air mendidih karena dipanaskan pada suhu 100 °C', hubungan antarklausanya adalah ....", "sebab-akibat", ["pilihan", "pertentangan", "tujuan"], ["Ditandai kata hubung 'karena'."]),
    ]))

    # --- KELAS 8 STS (25 soal) ---
    packs.append(pack("STS", 8, 75, "Separuh awal Semester 1 SMP kelas 8: teks berita, iklan/slogan/poster, teks eksposisi, dan kebahasaan.", [
        pg("Unsur 'Where' dalam sebuah berita menjawab pertanyaan ....", "di mana peristiwa terjadi", ["siapa yang terlibat", "kapan waktunya", "mengapa terjadi"], ["Where = lokasi peristiwa."]),
        pg("Bagian berita yang memuat rincian tidak terlalu penting terletak di bagian ....", "ekor berita", ["judul", "teras berita", "tubuh utama"], ["Struktur piramida terbalik: kepala → tubuh → ekor."]),
        pg("Perbedaan utama antara SLOGAN dan POSTER adalah ....", "slogan menonjolkan kalimat singkat padat, poster memadukan teks dan gambar di ruang publik", ["slogan wajib berupa novel", "poster hanya disiarkan di radio", "keduanya dilarang memakai kata"], ["Slogan = moto verbal; poster = media visual-verbal."]),
        pg("Contoh slogan bertema pendidikan yang tepat adalah ....", "Buku adalah jembatan menuju masa depan.", ["Dijual sepatu ukuran 40 harga murah.", "Ayo saksikan konser besok malam!", "Diskon 50% hanya hari Minggu."], ["Slogan memuat pesan motivasi singkat."]),
        pg("Bagian teks eksposisi yang memuat pendapat atau sudut pandang penulis terhadap isu disebut ....", "tesis", ["argumentasi", "penegasan ulang", "koda"], ["Struktur eksposisi: tesis → argumentasi → penegasan ulang."]),
        pg("Kalimat berita langsung menggunakan kutipan asli narasumber yang ditandai dengan ....", "tanda petik ganda", ["tanda kurung siku", "tanda bintang", "huruf kapital semua"], ["Kutipan langsung wajib akurat dan diapit tanda petik."]),
        pg("Kata kerja mental yang lazim muncul pada teks eksposisi adalah ....", "meyakini", ["memukul", "menggunting", "berlari"], ["Verba mental menggambarkan proses berpikir/perasaan."]),
        pg("Penulisan kalimat tidak langsung yang benar dari 'Budi berkata, \"Saya siap ikut lomba.\"' adalah ....", "Budi berkata bahwa ia siap ikut lomba.", ["Budi berkata, \"ia siap ikut lomba.\"", "Budi berkata saya siap lomba.", "Bahwa Budi siap lomba berkata ia."], ["Ubah kata ganti 'saya' menjadi 'ia' dan tambahkan 'bahwa'."]),
        pg("Kaidah berita mewajibkan penulis bersikap ....", "netral dan berimbang dari berbagai sumber", ["memihak salah satu pihak", "melebih-lebihkan ketakutan", "mengarang angka korban"], ["Prinsip etika jurnalistik."]),
        pg("Contoh kalimat persuasif pada poster kesehatan adalah ....", "Cuci tangan pakai sabun, lindungi keluarga dari kuman!", ["Sabun adalah senyawa kimia pembersih.", "Kapan kamu membeli sabun?", "Berapa harga sabun batangan itu?"], ["Mengajak pembaca bertindak positif."]),
        pg("Istilah teknis bidang lingkungan dalam teks eksposisi contohnya ....", "emisi karbon", ["sepak bola", "resep soto", "warna baju"], ["Istilah spesifik memperjelas topik."]),
        pg("Kalimat yang memuat konjungsi kausalitas (sebab) adalah ....", "Jalanan tergenang air lantaran saluran tersumbat sampah.", ["Kami datang sebelum matahari terbit.", "Ibu memasak lalu ayah menyapu.", "Ia tinggi, tetapi adiknya lebih tinggi."], ["'Lantaran' bermakna 'karena'."]),
        pg("Makna denotasi dan konotasi sering dibedakan berdasarkan ....", "makna sebenarnya versus makna kiasan/tambahan", ["jumlah huruf dalam kata", "warna tinta", "jenis font"], ["Denotasi lugas; konotasi figuratif."]),
        pg("Tujuan bagian 'penegasan ulang' dalam teks eksposisi adalah ....", "memperkuat kembali tesis berdasarkan argumen yang dipaparkan", ["memperkenalkan tokoh cerita", "mengubah topik ke hal baru", "menutup dengan teka-teki"], ["Menyatukan tesis dan bukti."]),
        pg("Bentuk baku dari 'diagnosa' dan 'sistim' adalah ....", "diagnosis dan sistem", ["diagnosa dan sistim", "diagnosis dan sistim", "diagnosa dan sistem"], ["KBBI: diagnosis, sistem."]),
        pg("Kata baku dalam bahasa berita yang artinya 'menjadi saksi langsung' adalah ....", "menyaksikan", ["menyaksi", "mennyaksikan", "terkesaksikan"], ["Imbuhan meN- + saksi + -kan."]),
        pg("Dalam iklan niaga, hal yang dilarang secara etika periklanan adalah ....", "memberikan klaim palsu yang menipu konsumen", ["menyebutkan manfaat produk jujur", "mencantumkan harga asli", "memakai bahasa santun"], ["Kejujuran melindungi konsumen."]),
        pg("Konjungsi temporal 'sejak' digunakan pada kalimat ....", "Ia gemar menulis sejak duduk di kelas lima.", ["Ia lulus sejak rajin.", "Pergilah sejak hujan.", "Kami suka apel sejak jeruk."], ["Menunjukkan awal rentang waktu."]),
        pg("Kalimat berita yang efektif dan lugas adalah ....", "Warga bergotong royong membersihkan selokan sejak pagi.", ["Para warga-warga sekalian berbondong-bondong saling gotong royong.", "Dengan ini diumumkan kepada para warga.", "Selokan kotor banget sumpah deh."], ["Padat, objektif, dan bebas bahasa percakapan."]),
        pg("Sinonim kata 'urgensi' adalah ....", "tingkat kepentingan mendesak", ["kegagalan", "kelambatan", "hiburan"], ["Urgensi = keharusan mendesak."]),
        pg("Antonim kata 'valid' (sah/tepat) adalah ....", "keliru/tidak sah", ["akurat", "resmi", "benar"], ["Valid >< invalid/tidak sah."]),
        pg("Kalimat berikut yang memakai tanda titik dua (:) sesuai EYD V dalam teks berita adalah ....", "Barang yang diamankan petugas: tiga sepeda dan dua helm.", ["Petugas mengamankan: tiga sepeda.", "Di lokasi: ada tiga sepeda.", "Mereka berkata: hati-hati."], ["Pernyataan lengkap mendahului rincian."]),
        pg("Fungsi utama judul pada teks eksposisi adalah ....", "menarik perhatian sekaligus menggambarkan inti topik", ["menulis seluruh isi paragraf", "menyebutkan tahun terbit", "mengisi ruang kosong"], ["Judul ringkas dan informatif."]),
        pg("Perbedaan informasi tersurat dan tersirat adalah ....", "tersurat tertulis langsung di teks, tersirat disimpulkan dari makna teks", ["tersurat selalu berupa gambar", "tersirat tidak ada hubungannya dengan teks", "keduanya sama persis"], ["Penting dalam membaca kritis."]),
        pg("Kalimat yang menyatakan fakta statistik ialah ....", "Sebanyak 80% responden setuju program bank sampah dilanjutkan.", ["Bank sampah pasti membuat semua orang kaya.", "Menurutku program itu sangat keren.", "Semoga besok banyak yang hadir."], ["Data persen hasil survei bersifat faktual."]),
    ]))

    # --- KELAS 8 SAS (30 soal) ---
    packs.append(pack("SAS", 8, 90, "Satu semester penuh SMP kelas 8: teks puisi modern, ulasan karya, teks persuasi, dan drama singkat.", [
        pg("Unsur batin puisi yang mencerminkan sikap penyair terhadap pokok persoalan disebut ....", "nada", ["rima", "diksi", "tipografi"], ["Unsur batin: tema, rasa, nada, amanat."]),
        pg("Bentuk tata letak baris dan bait puisi pada halaman disebut ....", "tipografi", ["imaji", "amanat", "alur"], ["Tipografi membentuk visual puisi."]),
        pg("Struktur teks ulasan (resensi) yang berisi penilaian kelebihan dan kekurangan karya disebut ....", "evaluasi/analisis", ["identitas karya", "orientasi", "sinopsis"], ["Identitas → orientasi → sinopsis → analisis → evaluasi."]),
        pg("Kalimat berikut yang cocok berada pada bagian 'rekomendasi' teks ulasan buku adalah ....", "Buku ini sangat cocok dibaca pelajar yang menyukai kisah sains.", ["Buku ini dicetak setebal 210 halaman.", "Pengarang lahir di Makassar.", "Bab pertama membahas tata surya."], ["Rekomendasi memberi saran sasaran pembaca."]),
        pg("Teks persuasi berbeda dari eksposisi karena persuasi lebih menekankan pada ....", "ajakan nyata agar pembaca bertindak atau mengikuti saran", ["penjabaran rumus fisika", "urutan peristiwa sejarah murni", "biodata pengarang"], ["Eksposisi memaparkan; persuasi mengajak."]),
        pg("Bagian teks persuasi berupa serangkaian data dan alasan pendukung ajakan disebut ....", "rangkaian argumen", ["pengenalan isu", "pernyataan ajakan", "penegasan ulang"], ["Struktur: pengenalan isu → rangkaian argumen → ajakan → penegasan ulang."]),
        pg("Petunjuk perilaku, gerak-gerik, atau ekspresi tokoh dalam naskah drama disebut ....", "kramagung", ["wawancang", "prolog", "epilog"], ["Kramagung ditulis dalam tanda kurung/cetak miring dan tidak diucapkan."]),
        pg("Bagian pembuka yang menjelaskan latar belakang atau pengantar cerita drama disebut ....", "prolog", ["epilog", "dialog", "klimaks"], ["Prolog di awal; epilog di akhir drama."]),
        pg("Ucapan langsung yang dilontarkan antartokoh di atas panggung drama disebut ....", "wawancang", ["kramagung", "sutradara", "panggung"], ["Wawancang berupa dialog tokoh."]),
        pg("Konjungsi penerang yang sering dipakai pada teks ulasan adalah ....", "bahwa, yakni, yaitu", ["tetapi, melainkan", "seandainya, apabila", "setelah, sebelum"], ["Menjelaskan makna kalimat sebelumnya."]),
        pg("Majas ironi tampak pada kalimat ....", "Rapi sekali kamarmu, buku berserakan di mana-mana.", ["Wajahnya bersinar bagai rembulan.", "Suaranya merdu sekali.", "Angin berbisik lembut."], ["Ironi menyindir dengan menyatakan kebalikan kenyataan."]),
        pg("Bentuk baku menurut KBBI dari kata 'syah' yang bermakna berlaku menurut hukum adalah ....", "sah", ["syah", "sahh", "saah"], ["KBBI menetapkan bentuk baku 'sah', bukan 'syah'."]),
        pg("Kalimat saran dalam teks persuasi ditandai dengan kata ....", "hendaknya/sebaiknya", ["pastilah", "mustahil", "mungkin saja"], ["'Sebaiknya' memberi anjuran yang santun."]),
        pg("Pada ulasan film, informasi tahun rilis, sutradara, dan durasi masuk ke bagian ....", "identitas karya", ["rekomendasi", "kelemahan", "penutup"], ["Data teknis film dicantumkan di identitas."]),
        pg("Suasana haru dalam puisi banyak didukung oleh pemilihan ....", "diksi dan citraan yang emosional", ["ukuran kertas", "nomor halaman", "jenis penjilidan"], ["Kata-kata bermuatan rasa membangun suasana."]),
        pg("Puncak ketegangan konflik dalam sebuah pementasan drama disebut ....", "klimaks", ["orientasi", "resolusi", "prolog"], ["Klimaks adalah titik balik tertinggi konflik."]),
        pg("Sinonim kata 'apresiasi' dalam ulasan seni adalah ....", "penghargaan/penilaian positif", ["penolakan", "pengabaian", "pencurian"], ["Apresiasi = menghargai karya."]),
        pg("Antonim kata 'eksklusif' adalah ....", "inklusif", ["tertutup", "terbatas", "khusus"], ["Inklusif = merangkul semua pihak."]),
        pg("Penggunaan tanda baca koma sebelum ungkapan 'misalnya' yang tepat adalah ....", "Olahraga ringan, misalnya jalan pagi, baik bagi jantung.", ["Olahraga ringan misalnya, jalan pagi baik.", "Olahraga, ringan misalnya jalan pagi.", "Olahraga ringan misalnya jalan, pagi."], ["Apit unsur sisipan 'misalnya jalan pagi' dengan koma."]),
        pg("Kalimat berikut yang memuat kata serapan baku 'karisma' adalah ....", "Pemimpin itu memiliki karisma yang menenangkan.", ["Ia mempunyai kharisma besar.", "Kharismanya tampak jelas.", "Pemimpin itu ber-kharisma."], ["KBBI: karisma (tanpa h)."]),
        pg("Bagian penutup pementasan drama yang menyampaikan simpulan atau amanat disebut ....", "epilog", ["prolog", "orientasi", "konflik"], ["Epilog mengakhiri drama."]),
        pg("Kalimat yang menyatakan fakta pendukung dalam persuasi anti-sampah adalah ....", "Plastik membutuhkan ratusan tahun untuk terurai alami.", ["Menurutku tempat sampah warna biru lebih keren.", "Ayo buang sampah sekarang!", "Rasanya tidak enak melihat taman kotor."], ["Lama urai plastik adalah fakta lingkungan."]),
        pg("Bentuk baku dari kata 'komplek' (perumahan) adalah ....", "kompleks", ["komplek", "komplex", "kompliks"], ["KBBI: kompleks."]),
        pg("Bentuk baku dari kata 'praktek' dan 'nasehat' adalah ....", "praktik dan nasihat", ["praktek dan nasehat", "praktik dan nasehat", "praktek dan nasihat"], ["KBBI: praktik, nasihat."]),
        pg("Makna ungkapan 'tangan terbuka' adalah ....", "suka menerima tamu atau membantu dengan senang hati", ["kehilangan barang", "suka berdebat", "bersikap dingin"], ["Tangan terbuka = ramah dan dermawan."]),
        pg("Gaya bahasa pengulangan kata di awal baris puisi secara berurutan disebut ....", "anafora", ["simile", "metafora", "personifikasi"], ["Anafora menciptakan irama penekanan."]),
        pg("Pihak yang mengatur jalannya latihan dan pemanggungan naskah drama adalah ....", "sutradara", ["properti", "lighting", "kramagung"], ["Sutradara memimpin keseluruhan produksi."]),
        pg("Konjungsi penyebab yang benar dalam kalimat ulasan adalah ....", "karena", ["sedangkan", "melainkan", "lalu"], ["Contoh: 'Film ini menarik karena alurnya sulit ditebak.'"]),
        pg("Salah satu indikator keefektifan kalimat dalam ulasan ialah ....", "kehematan kata tanpa pengulangan makna ganda", ["memakai kalimat sepanjang satu halaman", "selalu memakai bahasa asing", "tidak memakai tanda titik"], ["Kalimat efektif padat dan jernih."]),
        pg("Alur mundur (flashback) dalam drama bertujuan ....", "mengungkapkan peristiwa masa lalu yang memengaruhi konflik kini", ["mempersingkat daftar pemain", "mengubah warna kostum", "menghilangkan amanat"], ["Membantu penonton memahami motivasi tokoh."]),
    ]))

    # --- KELAS 9 STS (25 soal) ---
    packs.append(pack("STS", 9, 75, "Separuh awal Semester 1 SMP kelas 9: laporan percobaan, pidato persuasif, cerpen, dan teks tanggapan.", [
        pg("Tujuan utama teks laporan percobaan adalah ....", "memaparkan proses dan hasil uji ilmiah secara objektif", ["mengarang cerita mitos", "mempromosikan produk mainan", "menyampaikan ucapan ulang tahun"], ["Laporan percobaan berbasis data eksperimen."]),
        pg("Urutan struktur teks laporan percobaan yang tepat adalah ....", "tujuan → alat dan bahan → langkah → hasil → simpulan", ["simpulan → tujuan → alat → langkah", "orientasi → komplikasi → resolusi", "tesis → koda → prolog"], ["Runtut sesuai metode ilmiah."]),
        pg("Kalimat yang memuat kata bilangan (numeralia) dan satuan baku dalam percobaan adalah ....", "Tuangkan 50 mL larutan cuka ke dalam gelas kimia.", ["Tuangkan sedikit cuka sesukamu.", "Cuka sangat asam sekali.", "Gunakan gelas secukupnya."], ["Satuan baku menjamin percobaan dapat diulang."]),
        pg("Tiga metode mempersuasi dalam pidato persuasif meliputi ....", "etika, emosi, dan logika", ["fakta, fiksi, dan iklan", "puisi, pantun, dan drama", "rima, diksi, dan alur"], ["Ethos (etika), pathos (emosi), logos (logika)."]),
        pg("Pendekatan 'logos' dalam pidato persuasif dilakukan dengan ....", "menyajikan bukti statistik, fakta, dan penalaran masuk akal", ["berteriak keras tanpa alasan", "menyanyikan lagu sedih", "mengancam pendengar"], ["Logos bertumpu pada logika dan bukti."]),
        pg("Kalimat yang menggunakan kata tugas 'sebaliknya' menyatakan hubungan ....", "pertentangan antarkalimat", ["kesamaan", "urutan waktu", "definisi"], ["'Sebaliknya' diikuti tanda koma."]),
        pg("Tahap 'orientasi' dalam cerpen berfungsi ....", "memperkenalkan tokoh, latar tempat, dan waktu", ["menyelesaikan semua masalah", "menampilkan klimaks", "memberi nilai rapor"], ["Membuka dunia cerita."]),
        pg("Sudut pandang orang ketiga serba tahu ditandai dengan ....", "narator mengetahui pikiran dan perasaan seluruh tokoh", ["tokoh utama menyebut dirinya 'aku'", "hanya mencatat dialog tanpa pikiran", "menggunakan kata 'kamu'"], ["Omniscient narrator."]),
        pg("Kata benda abstrak yang kerap muncul pada teks tanggapan adalah ....", "keadilan", ["kursi", "papan", "batu"], ["Abstrak tidak dapat disentuh secara fisik."]),
        pg("Kalimat pujian yang konstruktif dalam teks tanggapan adalah ....", "Teknik pengolahan warna dalam lukisan ini sangat harmonis.", ["Lukisanmu lumayanlah walau agak jelek.", "Jangan melukis lagi.", "Warnanya aneh banget."], ["Spesifik, objektif, dan menghargai."]),
        pg("Fungsi kalimat aktif transitif pada teks laporan percobaan adalah ....", "menyatakan tindakan peneliti terhadap bahan uji", ["mengungkapkan perasaan sedih", "bertanya kepada pembaca", "menghias sampul"], ["Contoh: 'Siswa mengukur suhu larutan.'"]),
        pg("Bentuk baku dari 'kreatif' dalam konteks pidato adalah ....", "kreatif", ["kreatip", "kreativ", "kereatif"], ["KBBI: kreatif."]),
        pg("Bentuk baku dari kata 'komitmen' dan 'konsekuensi' adalah ....", "komitmen dan konsekuensi", ["komitment dan konsekwensi", "komitmen dan konsekwensi", "komitment dan konsekuensi"], ["KBBI: komitmen, konsekuensi."]),
        pg("Pada cerpen, konflik batin berarti ....", "pertentangan yang terjadi di dalam pikiran/perasaan tokoh sendiri", ["perkelahian fisik dua pihak", "bencana banjir bandang", "hujan badai di laut"], ["Konflik internal tokoh."]),
        pg("Majas eufemisme (penghalusan makna) tampak pada kalimat ....", "Kakek telah berpulang ke rahmatullah kemarin pagi.", ["Tangisnya membelah langit.", "Ia bekerja banting tulang.", "Ombak berlari di pantai."], ["Mengganti ungkapan 'meninggal' dengan bentuk lebih halus."]),
        pg("Kalimat nominalisasi (pembendaan) ditunjukkan oleh kata ....", "pengembangan", ["mengembangkan", "dikembangkan", "kembangkan"], ["Awalan peN-an membentuk kata benda."]),
        pg("Istilah 'variabel bebas' dalam laporan percobaan adalah ....", "faktor yang sengaja diubah peneliti untuk diamati pengaruhnya", ["faktor yang dijaga selalu sama", "hasil akhir yang diukur", "alat ukur suhu"], ["Variabel bebas = perlakuan uji."]),
        pg("Istilah 'variabel terikat' adalah ....", "hasil yang diukur akibat perubahan variabel bebas", ["faktor yang sengaja diubah", "nama laboratorium", "jam pulang"], ["Menjadi data utama pengamatan."]),
        pg("Bagian teks tanggapan berupa rangkuman konteks karya dan waktu kemunculannya adalah ....", "konteks", ["deskripsi", "penilaian", "lampiran"], ["Konteks → deskripsi → penilaian."]),
        pg("Penulisan kata depan di luar imbuhan 'ke-' yang tepat adalah ....", "ke laboratorium", ["kelaboratorium", "ke-laboratorium", "keLaboratorium"], ["Dipisah karena penunjuk arah/tempat."]),
        pg("Penggunaan istilah 'non-' pada kalimat berikut yang tepat adalah ....", "Sampah nonorganik harus dipisahkan dari sampah daun.", ["Sampah non organik harus dipisah.", "Sampah non-Organik.", "Sampah Non Organik."], ["Unsur terikat 'non-' ditulis serangkai sebelum huruf kecil."]),
        pg("Sinonim kata 'konsisten' adalah ....", "ajek/taat asas", ["berubah-ubah", "labil", "sementara"], ["Konsisten = tetap sesuai prinsip."]),
        pg("Lawan kata 'konstruktif' (membangun) adalah ....", "destruktif", ["positif", "solutif", "kreatif"], ["Destruktif berarti merusak."]),
        pg("Pengulangan bunyi konsonan berurutan pada awal kata dalam puisi/cerpen disebut ....", "aliterasi", ["asonansi", "metafora", "sinekdoke"], ["Contoh: 'Bibir berbisik lembut.'"]),
        pg("Penulisan singkatan gelar akademik 'Magister Sains' yang benar adalah ....", "M.Si.", ["MSi", "M,Si.", "M.Si"], ["EYD V: huruf kapital dan titik sesuai konvensi gelar."]),
    ]))

    # --- KELAS 9 SAS (30 soal) ---
    packs.append(pack("SAS", 9, 90, "Satu semester penuh SMP kelas 9: teks diskusi, cerita inspiratif, evaluasi kritis, dan tata bahasa lanjutan.", [
        pg("Ciri khas teks diskusi dibandingkan teks persuasi satu arah adalah ....", "menyajikan dua sudut pandang berbeda (pro dan kontra) sebelum memberi simpulan", ["hanya memuat pendapat yang setuju", "tidak boleh memuat fakta", "selalu berupa cerita rakyat"], ["Diskusi menimbang argumen mendukung dan menentang secara berimbang."]),
        pg("Struktur teks diskusi yang runtut adalah ....", "isu → argumen mendukung → argumen menentang → simpulan/saran", ["tujuan → alat → langkah", "orientasi → koda → tesis", "judul → penutup → isi"], ["Memetakan isu secara objektif."]),
        pg("Konjungsi pertentangan antarkalimat dalam teks diskusi contohnya ....", "Akan tetapi,", ["Selain itu,", "Oleh karena itu,", "Pertama,"], ["Ditempatkan di awal kalimat diikuti koma."]),
        pg("Tujuan utama teks cerita inspiratif adalah ....", "menggugah simpati, empati, dan motivasi pembaca melalui kisah nyata atau rekaan bermakna", ["menjelaskan prosedur laboratorium", "mempromosikan harga diskon", "melaporkan cuaca harian"], ["Menonjolkan keteladanan hidup."]),
        pg("Tahap 'perumitan peristiwa' dalam cerita inspiratif setara dengan ....", "komplikasi", ["orientasi", "koda", "abstrak"], ["Menampilkan tantangan yang dihadapi tokoh."]),
        pg("Koda dalam cerita inspiratif berisi ....", "hikmah atau pesan moral yang dapat diteladani", ["biodata sutradara", "daftar harga tiket", "urutan nomor telepon"], ["Refleksi nilai kehidupan."]),
        pg("Kata modalitas yang menyatakan kemungkinan kuat adalah ....", "tentu saja/pasti", ["barangkali", "seandainya", "mustahil"], ["Modalitas menandai tingkat keyakinan."]),
        pg("Kalimat yang mengandung kohesi leksikal berupa pengulangan kata kunci adalah ....", "Literasi penting bagi pelajar. Literasi melatih daya pikir kritis.", ["Ia makan nasi. Awan putih lewat.", "Meja itu cokelat. Besok hujan.", "Kami pulang. Buku baru."], ["Pengulangan 'literasi' menjaga kepaduan."]),
        pg("Kalimat yang padu secara koherensi ditunjukkan oleh ....", "Energi listrik mahal. Oleh sebab itu, warga menghemat lampu.", ["Energi listrik mahal. Karena itu ikan berenang.", "Lampu dimatikan. Sepatu saya hijau.", "Pohon tinggi. Nilai ujian saya naik."], ["Koherensi = keterkaitan logis antaride."]),
        pg("Penulisan kata 'serapan' yang tepat untuk 'kualitas, risiko, analisis, dan izin' adalah ....", "semuanya sudah baku sesuai KBBI", ["hanya kualitas yang baku", "risiko seharusnya resiko", "analisis seharusnya analisa"], ["Keempat kata tersebut merupakan bentuk baku."]),
        pg("Penggunaan kata hubung 'meskipun' dan 'tetapi' dalam satu kalimat tunggal disebut ....", "kalimat tidak efektif (konjungsi ganda)", ["kalimat baku sempurna", "majas personifikasi", "antonim ganda"], ["Pilih salah satu: 'Meskipun lelah, ia tetap belajar' atau 'Ia lelah, tetapi tetap belajar'."]),
        pg("Kalimat majemuk bertingkat dengan hubungan syarat ditandai oleh ....", "apabila", ["melainkan", "sedangkan", "sehingga"], ["'Apabila' menyatakan kondisi syarat."]),
        pg("Sinonim kata 'kohesi' dalam kajian teks adalah ....", "keterpaduan bentuk", ["perpecahan", "pertentangan", "penolakan"], ["Kohesi = ikatan bentuk kalimat."]),
        pg("Antonim kata 'optimisme' adalah ....", "pesimisme", ["harapan", "keyakinan", "semangat"], ["Pesimisme = pandangan kurang yakin."]),
        pg("Makna imbuhan 'peN-an' pada 'penilaian' adalah ....", "proses atau hasil menilai", ["orang yang menilai", "alat tulis", "ruang ujian"], ["Membentuk nomina proses."]),
        pg("Bentuk baku untuk 'standarisasi' dan 'aktifitas' berturut-turut adalah ....", "standardisasi dan aktivitas", ["standarisasi dan aktifitas", "standardisasi dan aktifitas", "standarisasi dan aktivitas"], ["KBBI: standardisasi, aktivitas."]),
        pg("Ciri paragraf yang bersifat kritis dalam teks diskusi adalah ....", "menguji klaim berdasarkan bukti terpercaya, bukan asumsi", ["menyerang pribadi lawan bicara", "menggunakan huruf kapital semua", "menghindari seluruh data"], ["Penalaran berbasis bukti."]),
        pg("Majas sinekdoke pars pro toto (sebagian untuk keseluruhan) tampak pada ....", "Setiap kepala wajib membayar iuran kebersihan.", ["Indonesia memenangkan medali emas.", "Bintang bersinar terang.", "Daun menari."], ["'Kepala' mewakili seluruh diri orang."]),
        pg("Majas sinekdoke totem pro parte (keseluruhan untuk sebagian) tampak pada ....", "Indonesia menjuarai turnamen bulu tangkis dunia.", ["Batang hidungnya tidak terlihat.", "Ia melihat seribu mata.", "Suaranya menggelegar."], ["Menyebut nama negara untuk mewakili tim atletnya."]),
        pg("Kata 'evaluasi' dalam penutup teks diskusi berarti ....", "penilaian akhir setelah menimbang pro dan kontra", ["cerita pembuka", "daftar pustaka", "nomor urut"], ["Evaluasi menyimpulkan jalan tengah."]),
        pg("Penulisan kata depan 'dari' pada kalimat perbandingan yang TIDAK baku adalah ....", "Buku ini lebih tebal dari buku itu.", ["Buku ini lebih tebal daripada buku itu.", "Ia baru tiba dari Bandung.", "Air mengalir dari hulu ke hilir."], ["Perbandingan memakai 'daripada' serangkai."]),
        pg("Penulisan frasa 'tanggung jawab' apabila mendapat imbuhan peN-an menjadi ....", "pertanggungjawaban", ["pertanggung jawaban", "per-tanggung-jawaban", "pertanggungjawab an"], ["Konfiks merangkai gabungan kata."]),
        pg("Apabila gabungan kata hanya diberi awalan 'ber-', maka penulisannya ....", "terpisah (bertanggung jawab)", ["serangkai (bertanggungjawab)", "diberi garis miring", "kapital semua"], ["EYD V: hanya awalan/akhiran → tetap terpisah."]),
        pg("Kata 'fakta' pada teks diskusi dapat dikenali melalui ....", "keberadaan angka, tanggal, lokasi, atau hasil riset terverifikasi", ["kata 'mungkin', 'kurasa', 'sepertinya'", "harapan pribadi", "kalimat seruan"], ["Fakta terukur dan objektif."]),
        pg("Bagian teks cerita inspiratif yang membangun rasa empati terhadap tokoh biasanya muncul saat ....", "tokoh menghadapi ujian berat tetapi tetap berbuat baik", ["judul dicetak miring", "daftar isi disusun", "penulis memperkenalkan kota"], ["Kebaikan di tengah kesulitan menyentuh emosi."]),
        pg("Penulisan kata serapan 'hipotesis' dan 'apotek' yang benar adalah ....", "hipotesis dan apotek", ["hipotesa dan apotik", "hipotesis dan apotik", "hipotesa dan apotek"], ["KBBI: hipotesis, apotek."]),
        pg("Kalimat simpulan yang tepat untuk teks diskusi tentang jam malam pelajar adalah ....", "Jam malam perlu diterapkan secara bijak dengan tetap memberi ruang kegiatan belajar yang terpantau.", ["Semua pelajar dilarang keluar rumah sepanjang tahun.", "Orang tua tidak perlu peduli.", "Diskusi ini tidak berguna."], ["Solusi seimbang dan moderat."]),
        pg("Fungsi tanda petik tunggal ('...') menurut EYD V adalah ....", "mengapit petikan di dalam petikan lain atau makna/terjemahan kata", ["mengapit kalimat berita biasa", "menggantikan tanda titik", "menandai awal paragraf"], ["Contoh: \"Ia berkata, 'Ayo berangkat!'\"."]),
        pg("Sinonim kata 'empati' adalah ....", "kemampuan merasakan keadaan orang lain", ["sikap cuek", "rasa cemburu", "kemarahan"], ["Empati menumbuhkan kepedulian sosial."]),
        pg("Kalimat yang memuat konjungsi penjelas 'yakni' dengan tanda koma yang benar adalah ....", "Kami membawa dua alat ukur, yakni penggaris dan meteran.", ["Kami membawa, yakni penggaris dan meteran.", "Kami membawa yakni, penggaris dan meteran.", "Kami, membawa dua alat ukur yakni penggaris."], ["Koma mendahului 'yakni' sebagai perinci."]),
    ]))

    return packs
