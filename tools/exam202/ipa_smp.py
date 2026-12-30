# -*- coding: utf-8 -*-
"""IPA STS & SAS SMP Kelas 7–9 (6 paket: 165 soal unik, EYD V)."""

def pg(tanya, kunci, distractors, langkah):
    k = str(kunci)
    opts = [k]
    for d in distractors:
        ds = str(d)
        if ds != k and ds not in opts:
            opts.append(ds)
    assert len(opts) >= 4, f"Kurang opsi: {tanya}"
    return {"type": "pg", "tanya": tanya, "opsi": opts[:4], "kunci": k, "langkah": list(langkah)}

def pack(kode, kelas, durasi, desc, soal):
    return {"id": f"{kode}-{kelas}-ipa", "kode": kode, "kelas": kelas, "mapel": "ipa", "mapelLabel": "IPA", "durasiMenit": durasi, "deskripsi": desc, "soal": soal}

def build_all():
    packs = []
    # --- KELAS 7 STS (25 soal) ---
    packs.append(pack("STS", 7, 75, "Separuh awal Semester 1 SMP kelas 7: hakikat sains, pengukuran, zat & perubahannya, suhu, dan kalor.", [
        pg("Dalam sistem satuan internasional (SI), satuan baku untuk massa, panjang, dan waktu berturut-turut adalah ....", "kilogram, meter, sekon", ["gram, cm, jam", "ons, inci, menit", "ton, km, hari"], ["Besaran pokok SI."]),
        pg("Alat ukur panjang yang memiliki ketelitian paling tinggi hingga 0,01 mm adalah ....", "mikrometer sekrup", ["mistar", "jangka sorong", "meteran gulung"], ["Jangka sorong teliti 0,1 mm / 0,05 mm; mistar 1 mm."]),
        pg("Besaran berikut yang termasuk BESARAN TURUNAN adalah ....", "kecepatan dan massa jenis", ["panjang dan waktu", "suhu dan jumlah zat", "kuat arus dan intensitas cahaya"], ["Diturunkan dari besaran pokok."]),
        pg("Suhu sebuah benda menunjukkan 35 °C. Jika dikonversi ke skala Kelvin menjadi ....", "308 K", ["238 K", "298 K", "318 K"], ["T(K) = t(°C) + 273 = 35 + 273 = 308 K."]),
        pg("Suhu 40 °C apabila diubah ke skala Reamur (°R) bernilai ....", "32 °R", ["28 °R", "36 °R", "50 °R"], ["(4/5) × 40 = 32 °R."]),
        pg("Suhu 25 °C apabila diubah ke skala Fahrenheit (°F) bernilai ....", "77 °F", ["68 °F", "72 °F", "82 °F"], ["(9/5 × 25) + 32 = 45 + 32 = 77 °F."]),
        pg("Ciri zat cair pada tingkat partikelnya adalah ....", "jarak antarpartikel agak renggang, gerak bebas terbatas sehingga volume tetap tetapi bentuk berubah", ["sangat rapat dan tidak bisa bergerak", "sangat berjauhan dan mudah dimampatkan", "tidak bermassa"], ["Model partikel materi."]),
        pg("Perubahan dari gas menjadi padatan tanpa melewati fase cair disebut ....", "deposisi (mengkristal)", ["sublimasi", "evaporasi", "kondensasi"], ["Contoh: terbentuknya bunga es."]),
        pg("Massa benda 270 gram memiliki volume 100 cm³. Massa jenis benda tersebut adalah ....", "2,7 g/cm³", ["1,7 g/cm³", "2,2 g/cm³", "3,7 g/cm³"], ["ρ = m/V = 270/100 = 2,7 g/cm³."]),
        pg("Mengapa celah kecil dibuat di antara sambungan rel kereta api?", "memberi ruang pemuaian baja saat cuaca panas agar rel tidak melengkung", ["menghemat baja saat pabrik mencetak", "memperbesar suara gesekan roda", "memperlambat kereta"], ["Pemuaian panjang zat padat."]),
        pg("Sebuah gelas kaca tebal pecah saat dituangi air mendidih tiba-tiba karena ....", "bagian dalam kaca memuai lebih cepat daripada bagian luar yang masih dingin", ["air terlalu berat", "kaca meleleh seketika", "tekanan udara hilang"], ["Pemuaian tidak merata."]),
        pg("Keping bimetal pada sakelar setrika otomatis melengkung saat panas ke arah logam yang ....", "koefisien muai panjangnya lebih kecil", ["koefisien muai panjangnya lebih besar", "warnanya lebih cerah", "massanya paling ringan"], ["Logam berkoefisien besar memuai lebih panjang."]),
        pg("Sebuah zat cair bermassa 500 g dengan kalor jenis 4.200 J/(kg·°C) naik suhunya dari 20 °C menjadi 40 °C. Kalor yang diperlukan adalah ....", "42.000 J", ["21.000 J", "84.000 J", "4.200 J"], ["Q = 0,5 × 4.200 × 20 = 42.000 J."]),
        pg("Proses peleburan es 0 °C menjadi air 0 °C memerlukan kalor laten tanpa ....", "mengubah suhu zat selama proses berlangsung", ["menyerap panas lingkungan", "mengubah jarak antarpartikel", "mengubah wujud"], ["Q = m × L."]),
        pg("Termometer raksa memiliki keunggulan dibanding air yaitu ....", "tidak membasahi dinding kaca, pemuaian teratur, dan titik didih tinggi", ["lebih murah dari air", "beracun jika pecah", "beku di 0 °C"], ["Sifat fisik cairan pengisi termometer."]),
        pg("Pernyataan berikut yang merupakan contoh perubahan FISIKA adalah ....", "gula larut dalam teh hangat dan kawat tembaga dibengkokkan", ["kayu terbakar menjadi arang", "nasi membusuk", "apel berubah cokelat karena oksidasi"], ["Tidak membentuk zat kimia baru."]),
        pg("Gejala yang umum menandai terjadinya perubahan KIMIA adalah ....", "terbentuk gas, endapan baru, perubahan warna permanen, atau perubahan suhu", ["hanya perubahan bentuk potongan", "zat dapat langsung balik tanpa reaksi", "tidak ada energi terlibat"], ["Ciri reaksi kimia."]),
        pg("Langkah metode ilmiah setelah merumuskan masalah adalah ....", "mengumpulkan informasi/kajian pustaka dan menyusun hipotesis", ["langsung menarik kesimpulan akhir", "memublikasikan hasil sebelum diuji", "menghapus data pengamatan"], ["Observasi → masalah → hipotesis → eksperimen → analisis → simpulan."]),
        pg("Dugaan sementara yang rasional dan dapat diuji melalui percobaan disebut ....", "hipotesis", ["kesimpulan", "variabel kontrol", "teori baku"], ["Menjadi panduan eksperimen."]),
        pg("Bagian percobaan yang dijaga tetap sama agar pengujian adil disebut variabel ....", "kontrol", ["bebas", "terikat", "acak"], ["Mencegah faktor pengganggu."]),
        pg("Simbol keselamatan laboratorium berupa gambar tengkorak dan tulang bersilang menandakan bahan ....", "beracun (toksik)", ["mudah terbakar", "mudah meledak", "ramah lingkungan"], ["Wajib ditangani dengan APD dan ventilasi."]),
        pg("Alat laboratorium untuk mengukur volume zat cair secara akurat adalah ....", "gelas ukur atau pipet volumetrik", ["termometer", "neraca Ohauss", "stopwatch"], ["Gelas kimia kurang akurat untuk volume presisi."]),
        pg("Sebuah balok kayu mengapung di air karena ....", "massa jenis kayu lebih kecil daripada massa jenis air", ["massa kayu sama dengan nol", "kayu memancarkan gas", "gravitasi di air hilang"], ["Syarat terapung: ρ_benda < ρ_fluida."]),
        pg("Rumus untuk menghitung kapasitas kalor benda adalah ....", "C = Q / ΔT", ["C = m × g × h", "C = s / t", "C = F / A"], ["Kalor yang diperlukan untuk menaikkan suhu 1 °C atau 1 K."]),
        pg("Pakaian berwarna hitam terasa lebih hangat di bawah terik matahari dibandingkan putih karena ....", "warna gelap menyerap radiasi panas lebih baik daripada warna terang", ["warna hitam menolak cahaya", "warna putih memancarkan api", "kain hitam selalu tebal"], ["Emisivitas dan absorptivitas permukaan."]),
    ]))

    # --- KELAS 7 SAS (30 soal) ---
    packs.append(pack("SAS", 7, 90, "Satu semester penuh SMP kelas 7: gerak & gaya, klasifikasi makhluk hidup, ekologi, dan tata surya.", [
        pg("Benda yang bergerak lurus dengan kecepatan konstan (percepatan nol) disebut mengalami ....", "GLB (Gerak Lurus Beraturan)", ["GLBB dipercepat", "GLBB diperlambat", "gerak melingkar"], ["v = s/t konstan."]),
        pg("Sebuah sepeda melaju 180 meter dalam 30 detik. Kelajuan rata-rata sepeda adalah ....", "6 m/s", ["5 m/s", "9 m/s", "12 m/s"], ["180 ÷ 30 = 6 m/s."]),
        pg("Sebuah mobil diam dipercepat hingga 20 m/s dalam waktu 5 detik. Percepatannya adalah ....", "4 m/s²", ["2 m/s²", "5 m/s²", "10 m/s²"], ["a = (20 − 0)/5 = 4 m/s²."]),
        pg("Resultan dari dua gaya searah ke kanan 15 N dan 25 N serta satu gaya ke kiri 18 N adalah ....", "22 N ke kanan", ["22 N ke kiri", "40 N ke kanan", "58 N ke kanan"], ["(15 + 25) − 18 = 22 N ke kanan."]),
        pg("Kecenderungan benda mempertahankan keadaan diam atau gerak lurus beraturan (Hukum I Newton) disebut ....", "inersia (kelembaman)", ["akselerasi", "momentum sudut", "energi potensial"], ["ΣF = 0."]),
        pg("Saat penumpang mobil terhentak ke depan ketika rem diinjak mendadak, berlaku Hukum ....", "I Newton", ["II Newton", "III Newton", "Pascal"], ["Inersia gerak."]),
        pg("Gaya aksi-reaksi pada Hukum III Newton memiliki sifat ....", "sama besar, berlawanan arah, dan bekerja pada dua benda yang berbeda", ["bekerja pada satu benda yang sama", "arahnya selalu sama", "besarnya berbeda"], ["F_aksi = −F_reaksi."]),
        pg("Perbedaan utama antara 'massa' dan 'berat' adalah ....", "massa tetap di mana pun (kg), berat dipengaruhi gravitasi tempat (N)", ["keduanya sama persis satuannya", "berat tetap di bulan dan bumi", "massa berubah di luar angkasa"], ["w = m × g."]),
        pg("Urutan tingkatan takson tumbuhan dari yang paling tinggi hingga terendah adalah ....", "Kingdom → Divisi → Kelas → Ordo → Famili → Genus → Spesies", ["Spesies → Genus → Famili → Kingdom", "Kingdom → Spesies → Kelas", "Ordo → Divisi → Kingdom"], ["Pada hewan memakai Filum sebagai pengganti Divisi."]),
        pg("Dalam sistem tata nama ganda (binomial nomenclature), kata pertama pada 'Panthera tigris' menunjukkan tingkat ....", "genus", ["spesies", "famili", "kingdom"], ["Genus kapital awal, spesies huruf kecil."]),
        pg("Kelompok makhluk hidup bersel satu tanpa membran inti sel (prokariotik) masuk ke kingdom ....", "Monera (bakteri dan sianobakteri)", ["Protista", "Fungi", "Plantae"], ["Tidak memiliki nukleus bermembran."]),
        pg("Jamur (Fungi) dibedakan dari tumbuhan (Plantae) karena jamur ....", "tidak memiliki klorofil sehingga bersifat heterotrof", ["memiliki daun hijau", "melakukan fotosintesis penuh", "selalu berbatang kayu"], ["Menyerap makanan dari sisa organik."]),
        pg("Tumbuhan paku (Pteridophyta) berkembang biak menggunakan ....", "spora", ["biji tertutup", "bunga majemuk", "umbi lapis"], ["Memiliki pembuluh angkut tetapi tak berbunga."]),
        pg("Contoh tumbuhan biji terbuka (Gymnospermae) adalah ....", "pinus, pakis haji, dan melinjo", ["mangga dan jambu", "padi dan jagung", "lumut daun"], ["Bakal biji tidak terbungkus daun buah."]),
        pg("Ciri khas kelompok hewan mamalia yang tidak dimiliki reptil adalah ....", "berkelenjar susu, berambut, dan berdarah panas (homoioterm)", ["bertelur bercangkang keras", "bernapas dengan insang", "kulit bersisik keras"], ["Menyusui anaknya."]),
        pg("Alat bantu optik untuk mengamati struktur mikroorganisme berdiameter mikrometer adalah ....", "mikroskop", ["teleskop", "lup tunggal", "periskop"], ["Menggunakan lensa objektif dan okuler."]),
        pg("Bagian mikroskop yang berfungsi memfokuskan bayangan secara halus adalah ....", "mikrometer (pemutar halus)", ["cermin cekung", "meja preparat", "penjepit kaca"], ["Makrometer = fokus kasar."]),
        pg("Kumpulan individu sejenis yang hidup di satu wilayah pada waktu bersamaan disebut ....", "populasi", ["komunitas", "ekosistem", "biosfer"], ["Individu → populasi → komunitas → ekosistem → bioma → biosfer."]),
        pg("Seluruh populasi berbeda yang saling berinteraksi di suatu habitat membentuk ....", "komunitas", ["individu", "populasi tunggal", "organ"], ["Misal: populasi ikan + teratai + katak."]),
        pg("Peningkatan konsentrasi polutan berbahaya dari tingkat trofik bawah ke pemangsa puncak disebut ....", "biomagnifikasi", ["fotosintesis", "fermentasi", "evaporasi"], ["Misal: akumulasi merkuri/DDT pada ikan besar dan elang."]),
        pg("Usaha melestarikan badak bercula satu di habitat aslinya Taman Nasional Ujung Kulon disebut konservasi ....", "in situ", ["ex situ", "hibrida", "buatan"], ["Ex situ dilakukan di luar habitat asli (misal kebun raya/kebun binatang)."]),
        pg("Gas rumah kaca utama selain CO₂ yang banyak dihasilkan dari peternakan dan pembusukan sampah organik adalah ....", "metana (CH₄)", ["oksigen", "helium", "argon"], ["Daya perangkap panas per molekul CH₄ tinggi."]),
        pg("Hujan asam terbentuk akibat pencampuran air hujan dengan gas pencemar udara yaitu ....", "sulfur dioksida (SO₂) dan nitrogen oksida (NOₓ)", ["oksigen murni", "neon", "uap air saja"], ["Menyebabkan korosi logam dan kerusakan tanaman."]),
        pg("Ciri khas pergerakan 'jarak' dibanding 'perpindahan' adalah ....", "jarak besaran skalar (total lintasan), perpindahan besaran vektor (selisih posisi awal–akhir)", ["keduanya selalu nol", "perpindahan selalu lebih besar dari jarak", "jarak punya arah mata angin"], ["Bola kembali ke titik asal: perpindahan = 0."]),
        pg("Planet yang memiliki waktu rotasi tercepat di tata surya (sekitar 9,9 jam) adalah ....", "Jupiter", ["Venus", "Merkurius", "Mars"], ["Raksasa gas."]),
        pg("Fenomena meteoroid yang terbakar habis di atmosfer bumi sebelum jatuh ke tanah tampak sebagai ....", "meteor (bintang jatuh)", ["komet", "meteorit", "asteroid"], ["Jika sampai menyentuh tanah disebut meteorit."]),
        pg("Bulan purnama penuh terjadi ketika posisi Bulan berada pada ....", "berlawanan arah Matahari dari Bumi (fase penuh)", ["tepat di antara Matahari dan Bumi", "kuartal awal", "sejajar umbra"], ["Seluruh sisi menghadap bumi tersinari."]),
        pg("Sebuah gaya 20 N bekerja pada benda 5 kg di lantai licin. Percepatan yang timbul adalah ....", "4 m/s²", ["2 m/s²", "10 m/s²", "100 m/s²"], ["a = F/m = 20/5 = 4 m/s²."]),
        pg("Tujuan utama kunci determinasi (dikotom) dalam biologi adalah ....", "memudahkan identifikasi dan pengelompokan makhluk hidup berdasarkan ciri teramati", ["menghitung umur fosil", "menciptakan spesies baru", "mengukur suhu udara"], ["Dua pilihan ciri berlawanan tiap langkah."]),
        pg("Jika populasi produsen berkurang drastis akibat kemarau, maka ....", "daya dukung ekosistem menurun sehingga populasi konsumen ikut tertekan", ["konsumen puncak bertambah pesat", "cahaya matahari padam", "air laut naik"], ["Keterkaitan piramida energi."]),
    ]))

    # --- KELAS 8 STS (25 soal) ---
    packs.append(pack("STS", 8, 75, "Separuh awal Semester 1 SMP kelas 8: sel, sistem pencernaan/peredaran darah/pernapasan, usaha, dan pesawat sederhana.", [
        pg("Perbedaan struktur sel tumbuhan dan sel hewan yang paling menonjol adalah ....", "sel tumbuhan memiliki dinding sel selulosa, kloroplas, dan vakuola besar sentral", ["sel hewan memiliki dinding sel kaku", "sel tumbuhan tidak memiliki inti sel", "sel hewan memiliki klorofil"], ["Organel khas tumbuhan."]),
        pg("Organel sel yang berfungsi mengatur seluruh aktivitas sel dan menyimpan materi genetik DNA adalah ....", "nukleus (inti sel)", ["vakuola", "dinding sel", "sentriol"], ["Pusat kendali sel."]),
        pg("Organel yang dijuluki 'pembangkit tenaga sel' karena menghasilkan ATP melalui respirasi sel adalah ....", "mitokondria", ["ribosom", "badan golgi", "lisosom"], ["Tempat oksidasi glukosa."]),
        pg("Enzim lipase yang dihasilkan pankreas berfungsi memecah lemak menjadi ....", "asam lemak dan gliserol", ["asam amino", "glukosa", "maltose"], ["Bekerja di usus halus."]),
        pg("Enzim pepsin di lambung memecah protein menjadi ....", "pepton", ["asam lemak", "maltosa", "selulosa"], ["Aktif pada suasana asam (HCl)."]),
        pg("Cairan empedu yang membantu mengemulsikan lemak di usus dua belas jari dihasilkan oleh ....", "hati (hepar)", ["lambung", "ginjal", "paru-paru"], ["Disimpan sementara di kantong empedu."]),
        pg("Sel darah putih (leukosit) berperan utama dalam tubuh sebagai ....", "sistem pertahanan melawan kuman dan benda asing", ["pembawa oksigen utama", "pembeku luka", "pengangkut urea"], ["Imunitas tubuh."]),
        pg("Keping darah (trombosit) penting saat terjadi luka gores untuk ....", "membantu proses pembekuan darah agar perdarahan berhenti", ["mengalirkan oksigen ke otak", "menyerap lemak", "menghasilkan antibodi"], ["Mengaktifkan benang fibrin."]),
        pg("Ruang jantung yang berdinding paling tebal karena memompa darah ke seluruh tubuh adalah ....", "bilik kiri (ventrikel kiri)", ["serambi kanan", "serambi kiri", "bilik kanan"], ["Menuju aorta bertekanan tinggi."]),
        pg("Urutan peredaran darah kecil (pulmonal) manusia adalah ....", "bilik kanan → arteri pulmonalis → paru-paru → vena pulmonalis → serambi kiri", ["bilik kiri → aorta → seluruh tubuh → serambi kanan", "serambi kanan → paru-paru → bilik kiri", "aorta → ginjal → paru-paru"], ["Pertukaran CO₂ dengan O₂."]),
        pg("Nilai kapasitas vital paru-paru dihitung dari penjumlahan ....", "volume tidal + volume cadangan inspirasi + volume cadangan ekspirasi", ["volume residu saja", "detak jantung × napas", "massa tubuh ÷ tinggi"], ["Udara maksimal yang dapat diembuskan setelah inspirasi kuat."]),
        pg("Proses penyaringan darah (filtrasi) untuk menghasilkan urine primer di ginjal berlangsung di bagian ....", "glomerulus (kapsul Bowman)", ["ureter", "kandung kemih", "uretra"], ["Tahap 1 pembentukan urine: filtrasi → reabsorpsi → augmentasi."]),
        pg("Zat berguna seperti glukosa dan asam amino diserap kembali ke dalam darah pada tahap ....", "reabsorpsi di tubulus kontortus proksimal", ["filtrasi", "augmentasi", "ekspirasi"], ["Urine normal tidak boleh mengandung glukosa."]),
        pg("Keberadaan protein di dalam urine dapat menandakan gangguan pada proses filtrasi ginjal yang disebut ....", "albuminuria", ["diabetes melitus", "nefritis saja", "batu empedu"], ["Uji Biuret menunjukkan warna ungu."]),
        pg("Sebuah kotak didorong gaya 40 N tetapi tidak berpindah sama sekali. Usaha yang dilakukan bernilai ....", "0 J", ["40 J", "20 J", "80 J"], ["W = F × s; karena s = 0 maka W = 0 J."]),
        pg("Sebuah mesin melakukan usaha 1.800 J selama 30 detik. Daya mesin tersebut adalah ....", "60 W", ["50 W", "90 W", "540 W"], ["P = W/t = 1.800/30 = 60 Watt."]),
        pg("Katrol tetap tunggal memiliki keuntungan mekanis (KM) sebesar ....", "1", ["2", "3", "4"], ["Hanya mengubah arah gaya agar lebih mudah menarik ke bawah."]),
        pg("Katrol bebas (bergerak) tunggal memiliki keuntungan mekanis sebesar ....", "2", ["1", "3", "0,5"], ["Menopang beban oleh 2 tali; F = ½W."]),
        pg("Bidang miring sepanjang 6 m digunakan menaikkan drum ke bak setinggi 1,5 m. Keuntungan mekanisnya adalah ....", "4", ["2", "3", "9"], ["KM = s/h = 6/1,5 = 4."]),
        pg("Contoh pesawat sederhana pengungkit jenis KEDUA (beban di antara titik tumpu dan kuasa) adalah ....", "gerobak sorong roda satu dan pemecah kemiri", ["gunting dan jungkat-jungkit", "pinset dan penjepit es", "palu pencabut paku"], ["Jenis 1: tumpu tengah; Jenis 2: beban tengah; Jenis 3: kuasa tengah."]),
        pg("Benda bermassa 2 kg berada pada ketinggian 5 m (g = 10 m/s²). Energi potensial gravitasinya adalah ....", "100 J", ["50 J", "75 J", "150 J"], ["Ep = m × g × h = 2 × 10 × 5 = 100 J."]),
        pg("Bola bermassa 1 kg bergerak dengan kecepatan 4 m/s. Energi kinetiknya adalah ....", "8 J", ["4 J", "12 J", "16 J"], ["Ek = ½ × m × v² = ½ × 1 × 16 = 8 J."]),
        pg("Pada benda jatuh bebas tanpa gesekan udara, jumlah energi mekanik (Ep + Ek) selalu ....", "tetap (kekal)", ["nol terus", "menjadi dua kali lipat", "habis saat tiba di tengah"], ["Hukum Kekekalan Energi Mekanik."]),
        pg("Alat yang digunakan untuk menguji kandungan amilum (karbohidrat) dengan perubahan warna biru tua kehitaman adalah ....", "larutan lugol/iodium", ["larutan Biuret", "Benedict tanpa dipanaskan", "kertas lakmus"], ["Biuret = protein; Benedict+panas = glukosa."]),
        pg("Tekanan hidrostatis zat cair makin besar apabila ....", "kedalaman dan massa jenis zat cair semakin besar", ["luas wadah makin lebar saja", "warnanya lebih bening", "suhunya sama"], ["P = ρ × g × h."]),
    ]))

    # --- KELAS 8 SAS (30 soal) ---
    packs.append(pack("SAS", 8, 90, "Satu semester penuh SMP kelas 8: getaran/gelombang, cahaya & optik, unsur/senyawa/campuran, dan struktur bumi.", [
        pg("Jika sebuah bandul bergetar sebanyak 40 kali dalam waktu 10 detik, frekuensi getarannya adalah ....", "4 Hz", ["0,25 Hz", "2 Hz", "10 Hz"], ["f = n/t = 40/10 = 4 Hz."]),
        pg("Periode getaran bandul pada frekuensi 4 Hz adalah ....", "0,25 sekon", ["0,4 sekon", "4 sekon", "16 sekon"], ["T = 1/f = 1/4 = 0,25 s."]),
        pg("Gelombang transversal berbeda dari longitudinal karena arah getarannya ....", "tegak lurus terhadap arah rambat gelombang", ["sejajar arah rambat", "melingkar acak", "tidak memiliki simpangan"], ["Contoh transversal: cahaya & tali; longitudinal: bunyi."]),
        pg("Cepat rambat gelombang berfrekuensi 200 Hz dan panjang gelombang 1,5 m adalah ....", "300 m/s", ["150 m/s", "250 m/s", "400 m/s"], ["v = λ × f = 1,5 × 200 = 300 m/s."]),
        pg("Kapal sonar memancarkan bunyi ke dasar laut dan menerima pantulannya setelah 4 detik (cepat rambat bunyi di air 1.500 m/s). Kedalaman laut adalah ....", "3.000 m", ["1.500 m", "4.500 m", "6.000 m"], ["h = (v × t)/2 = (1.500 × 4)/2 = 3.000 m."]),
        pg("Peristiwa ikut bergetarnya suatu benda akibat benda lain bergetar pada frekuensi sama disebut ....", "resonansi", ["refraksi", "difraksi", "absorpsi"], ["Terjadi pada tabung udara gitar dan garpu tala."]),
        pg("Hukum pemantulan cahaya menyatakan bahwa sudut datang selalu sama dengan ....", "sudut pantul", ["90°", "sudut bias", "dua kali sudut normal"], ["Terletak pada satu bidang datar dengan garis normal."]),
        pg("Bayangan yang terbentuk oleh cermin datar bersifat ....", "maya, tegak, sama besar, dan menghadap terbalik kiri-kanan", ["nyata, terbalik, diperkecil", "nyata, tegak, diperbesar", "selalu hilang"], ["Sifat optik cermin datar."]),
        pg("Sebuah benda diletakkan pada jarak 20 cm di depan lensa cembung berfokus 10 cm. Jarak bayangannya adalah ....", "20 cm (nyata, terbalik, sama besar)", ["10 cm", "30 cm", "40 cm"], ["1/s' = 1/10 − 1/20 = 1/20 → s' = 20 cm."]),
        pg("Cacat mata hipermetropi (rabun dekat) dibantu dengan kacamata berlensa ....", "cembung (+)", ["cekung (−)", "silindris saja", "datar polos"], ["Bayangan jatuh di belakang retina."]),
        pg("Kekuatan lensa kacamata berjarak fokus 50 cm (0,5 m) adalah ....", "2 dioptri", ["0,5 dioptri", "4 dioptri", "5 dioptri"], ["P = 1/f(m) = 1/0,5 = 2 D."]),
        pg("Substansi murni yang tidak dapat diuraikan lagi menjadi zat lebih sederhana secara kimia biasa disebut ....", "unsur", ["senyawa", "campuran heterogen", "larutan"], ["Contoh: emas (Au), oksigen (O), karbon (C)."]),
        pg("Air (H₂O) dan garam dapur (NaCl) termasuk contoh ....", "senyawa", ["unsur tunggal", "campuran mekanik", "logam mulia"], ["Terbentuk dari reaksi kimia beberapa unsur dengan perbandingan tetap."]),
        pg("Campuran homogen yang partikel terlarutnya tidak mengendap dan tidak dapat disaring biasa disebut ....", "larutan", ["suspensi", "koloid keruh", "endapan"], ["Contoh: air garam atau larutan gula."]),
        pg("Metode pemisahan campuran berdasarkan perbedaan titik didih zat cair disebut ....", "destilasi (penyulingan)", ["filtrasi", "sentrifugasi", "pengayakan"], ["Contoh: pengolahan minyak bumi dan air suling."]),
        pg("Metode pemisahan zat warna pada tinta spidol dengan kertas saring dan pelarut disebut ....", "kromatografi", ["dekantasi", "destilasi", "filtrasi kasar"], ["Berdasarkan perbedaan daya rambat/kelarutan."]),
        pg("Senyawa berikut yang bersifat ASAM adalah ....", "HCl (asam klorida) dan asam sitrat pada jeruk", ["NaOH (natrium hidroksida)", "KOH", "air kapur (Ca(OH)₂)"], ["Melepas ion H⁺ dalam air; pH < 7."]),
        pg("Gas paling melimpah di atmosfer bumi (± 78%) adalah ....", "nitrogen (N₂)", ["oksigen (O₂)", "karbon dioksida", "argon"], ["Oksigen ~21%."]),
        pg("Zat aditif alami yang memberi warna kuning pada nasi kuning adalah ....", "kunyit (kurkumin)", ["daun pandan", "tartrazin sintetis", "karamel"], ["Aman dan berasal dari rimpang tumbuhan."]),
        pg("Zat berbahaya yang terdapat pada asap rokok dan mengikat hemoglobin lebih kuat dari oksigen adalah ....", "karbon monoksida (CO)", ["nitrogen", "uap air", "oksigen murni"], ["Mengurangi pasokan O₂ ke jaringan."]),
        pg("Bagian bumi terdalam yang sangat panas dan sebagian besar tersusun atas besi serta nikel adalah ....", "inti bumi (core)", ["kerak samudra", "mantel atas", "troposfer"], ["Inti dalam padat, inti luar cair."]),
        pg("Gerakan dua lempeng tektonik yang saling menjauh sehingga membentuk celah punggung samudra disebut batas ....", "divergen", ["konvergen", "transform", "statis"], ["Konvergen saling bertumbukan; transform saling bergeser."]),
        pg("Bentuk tumbukan dua lempeng benua dapat memicu terbentuknya ....", "pegunungan tinggi lipatan seperti Himalaya", ["danau air manis kecil", "delta pasir", "sungai bawah tanah saja"], ["Batas konvergen."]),
        pg("Gelombang tsunami paling sering dipicu oleh ....", "gempa bumi tektonik dangkal di dasar laut yang menyebabkan pergeseran vertikal kerak", ["angin sepoi-sepoi sore", "pasang surut rutin", "hujan gerimis"], ["Perlu menjauhi pantai ke tempat tinggi bila ada tanda air laut surut mendadak."]),
        pg("Satuan skala yang lazim dipakai mengukur besar energi/magnitudo gempa bumi adalah ....", "skala Magnitudo (M / Richter)", ["skala Celcius", "skala Desibel", "skala pH"], ["Desibel mengukur taraf intensitas bunyi."]),
        pg("Alat yang digunakan untuk merekam getaran gelombang gempa bumi adalah ....", "seismograf", ["barometer", "higrometer", "anemometer"], ["Barometer = tekanan udara; anemometer = kecepatan angin."]),
        pg("Tekanan zat padat berbanding terbalik dengan ....", "luas bidang tekan (P = F/A)", ["besar gaya tekan", "berat benda", "kecepatan"], ["Pisau tajam punya A kecil sehingga tekanan besar."]),
        pg("Prinsip kerja dongkrak hidrolik dan rem mobil memanfaatkan Hukum ....", "Pascal", ["Archimedes", "Ohm", "Kepler"], ["Tekanan diteruskan merata ke segala arah dalam ruang tertutup."]),
        pg("Gaya ke atas (gaya apung) yang dialami benda dalam zat cair sama dengan berat zat cair yang dipindahkan adalah bunyi Hukum ....", "Archimedes", ["Newton", "Boyle", "Hooke"], ["Dasar desain kapal laut dan kapal selam."]),
        pg("Perbedaan 'atom' dan 'molekul unsur' seperti O₂ adalah ....", "atom satu partikel tunggal, molekul unsur tersusun ≥ 2 atom sejenis terikat kimia", ["molekul unsur hanya ada pada garam", "atom lebih besar dari planet", "keduanya tidak bermassa"], ["H₂, O₂, N₂ adalah molekul unsur."]),
    ]))

    # --- KELAS 9 STS (25 soal) ---
    packs.append(pack("STS", 9, 75, "Separuh awal Semester 1 SMP kelas 9: reproduksi & pewarisan sifat, listrik statis, dan listrik dinamis.", [
        pg("Pembelahan sel yang menghasilkan 4 sel anak dengan jumlah kromosom setengah dari induknya (haploid) disebut ....", "meiosis", ["mitosis", "amitosis", "fragmentasi"], ["Berperan dalam pembentukan gamet (sel kelamin)."]),
        pg("Pembelahan sel mitosis berfungsi utama untuk ....", "pertumbuhan dan perbaikan/regenerasi jaringan tubuh", ["pembentukan sperma dan ovum", "pembuatan energi ATP", "penyerapan air"], ["Menghasilkan 2 sel anak identik diploid."]),
        pg("Proses peleburan antara sel sperma dan sel ovum membentuk zigot terjadi pada bagian ....", "tuba falopi (oviduk)", ["uterus (rahim)", "vagina", "ovarium"], ["Setelah fertilisasi zigot menuju rahim untuk implantasi."]),
        pg("Perkembangbiakan vegetatif buatan pada tumbuhan berkayu dengan menempelkan mata tunas ke batang induk disebut ....", "okulasi (tempel)", ["stek daun", "merunduk", "fragmentasi"], ["Menggabungkan sifat unggul dua tanaman."]),
        pg("Ilmuwan yang dijuluki Bapak Genetika karena percobaan persilangan kacang ercis adalah ....", "Gregor Johann Mendel", ["Charles Darwin", "Isaac Newton", "Louis Pasteur"], ["Menyusun Hukum I dan II Mendel."]),
        pg("Bagian kromosom yang membawa unit informasi sifat keturunan disebut ....", "gen", ["vakuola", "dinding sel", "lisosom"], ["Terdiri atas segmen DNA."]),
        pg("Sifat yang tampak secara langsung dari luar tubuh makhluk hidup seperti warna bunga merah atau batang tinggi disebut ....", "fenotipe", ["genotipe", "alel resesif", "kromosom"], ["Genotipe = susunan gen (misal TT atau Tt)."]),
        pg("Pada persilangan dihibrid dominan penuh antara dua individu heterozigot (BbKk × BbKk), rasio fenotipe F₂ adalah ....", "9 : 3 : 3 : 1", ["3 : 1", "1 : 2 : 1", "1 : 1 : 1 : 1"], ["Hukum Mendel II (pemisahan bebas)."]),
        pg("Pada persilangan intermediet antara bunga merah (MM) dan putih (mm), warna seluruh keturunan F₁ adalah ....", "merah muda (Mm)", ["merah seluruhnya", "putih seluruhnya", "hitam"], ["Tidak ada sifat yang sepenuhnya dominan."]),
        pg("Jika ayah bergolongan darah A heterozigot (IᴬIᴼ) dan ibu B heterozigot (IᴮIᴼ), kemungkinan golongan darah anaknya adalah ....", "A, B, AB, atau O", ["hanya AB", "hanya A dan B", "hanya O"], ["Keempat fenotipe mungkin muncul."]),
        pg("Muatan listrik pada penggaris plastik yang telah digosok kain wol adalah ....", "negatif (karena elektron berpindah dari wol ke plastik)", ["positif", "netral sempurna", "magnetis saja"], ["Deret tribolistrik."]),
        pg("Menurut Hukum Coulomb, jika jarak antara dua muatan listrik diperbesar menjadi 2 kali semula, gaya listriknya menjadi ....", "¼ kali semula", ["½ kali semula", "2 kali semula", "4 kali semula"], ["F berbanding terbalik terhadap r²."]),
        pg("Beda potensial listrik sebesar 12 V menggerakkan muatan 5 C. Energi listrik yang digunakan adalah ....", "60 J", ["2,4 J", "17 J", "30 J"], ["W = V × q = 12 × 5 = 60 J."]),
        pg("Kuat arus listrik 2 A mengalir selama 10 detik. Jumlah muatan listrik yang melewati penghantar adalah ....", "20 C", ["5 C", "12 C", "0,2 C"], ["q = I × t = 2 × 10 = 20 Coulomb."]),
        pg("Tiga hambatan 2 Ω, 3 Ω, dan 5 Ω dirangkai seri. Hambatan totalnya adalah ....", "10 Ω", ["1 Ω", "5 Ω", "30 Ω"], ["Rs = R₁ + R₂ + R₃ = 10 Ω."]),
        pg("Tiga hambatan masing-masing 6 Ω disusun paralel. Hambatan penggantinya adalah ....", "2 Ω", ["3 Ω", "6 Ω", "18 Ω"], ["1/Rp = 3/6 → Rp = 2 Ω."]),
        pg("Sebuah lampu bertuliskan 220 V / 44 W dinyalakan pada tegangan normal. Arus yang mengalir adalah ....", "0,2 A", ["0,5 A", "2 A", "5 A"], ["I = P/V = 44/220 = 0,2 A."]),
        pg("Alat yang dipasang secara SERI untuk mengukur kuat arus listrik disebut ....", "amperemeter", ["voltmeter", "ohmmeter", "thermometer"], ["Voltmeter dipasang paralel."]),
        pg("Lampu 100 W menyala 5 jam setiap hari selama 30 hari. Energi listrik yang dipakai adalah ....", "15 kWh", ["5 kWh", "10 kWh", "30 kWh"], ["0,1 kW × 5 × 30 = 15 kWh."]),
        pg("Jika tarif listrik Rp1.500/kWh, biaya pemakaian energi 15 kWh tersebut adalah ....", "Rp22.500", ["Rp15.000", "Rp20.000", "Rp30.000"], ["15 × Rp1.500 = Rp22.500."]),
        pg("Hukum I Kirchhoff menyatakan bahwa pada titik cabang rangkaian listrik ....", "jumlah arus masuk sama dengan jumlah arus keluar", ["tegangan selalu nol", "arus selalu berlipat dua", "hambatan hilang"], ["Kekekalan muatan listrik."]),
        pg("Hewan yang berkembang biak dengan cara memotong bagian tubuhnya dan tiap potongan tumbuh jadi individu baru (seperti Planaria) disebut ....", "fragmentasi", ["ovipar", "tunas", "vivipar"], ["Reproduksi aseksual hewan."]),
        pg("Bahan berikut yang tergolong semikonduktor untuk komponen chip komputer modern adalah ....", "silikon (Si)", ["plastik PVC", "tembaga murni", "kaca biasa"], ["Daya hantarnya dapat dikendalikan."]),
        pg("Rangkaian sel saraf (neuron) penerima rangsang dari panca indra menuju otak disebut neuron ....", "sensorik", ["motorik", "interneuron saja", "efektor"], ["Motorik membawa perintah dari otak ke otot."]),
        pg("Salah satu adaptasi fisiologis unta untuk hidup di gurun panas adalah ....", "menyimpan cadangan lemak di punuk dan sedikit mengeluarkan urine pekat", ["memiliki insang", "kulit tipis berlendir", "bulu kutub sangat tebal"], ["Konservasi air dan energi."]),
    ]))

    # --- KELAS 9 SAS (30 soal) ---
    packs.append(pack("SAS", 9, 90, "Satu semester penuh SMP kelas 9: kemagnetan, transformator, bioteknologi, partikel materi, dan energi ramah lingkungan.", [
        pg("Arah garis gaya magnet di luar batang magnet selalu mengarah dari ....", "kutub Utara menuju kutub Selatan", ["kutub Selatan menuju Utara", "tengah ke kiri saja", "atas ke bawah acak"], ["Di dalam magnet dari Selatan ke Utara."]),
        pg("Cara menghilangkan sifat kemagnetan sebuah magnet permanen adalah dengan ....", "memanaskan suhu tinggi, memukul keras, atau melilit arus bolak-balik (AC)", ["mendinginkannya", "menyimpannya di kotak kayu", "menggosok searah dengan magnet"], ["Mengacak susunan magnet elementer."]),
        pg("Pada kaidah tangan kanan untuk kawat lurus berarus, ibu jari menunjukkan arah ....", "arus listrik (I)", ["medan magnet (B)", "gaya Lorentz", "kecepatan elektron"], ["Empat jari melengkung menunjukkan arah medan magnet."]),
        pg("Sebuah kawat sepanjang 2 m berarus 3 A berada tegak lurus dalam medan magnet 0,5 T. Besar gaya Lorentznya adalah ....", "3 N", ["1,5 N", "4 N", "6 N"], ["F = B × I × L = 0,5 × 3 × 2 = 3 N."]),
        pg("Sebuah transformator step-down berfungsi untuk ....", "menurunkan tegangan listrik AC (jumlah lilitan sekunder lebih sedikit daripada primer)", ["menaikkan tegangan AC", "mengubah panas jadi bunyi", "menyimpan arus DC"], ["Np > Ns dan Vp > Vs."]),
        pg("Transformator ideal memiliki Np = 1.000, Ns = 200, dan Vp = 220 V. Tegangan keluaran sekundernya (Vs) adalah ....", "44 V", ["22 V", "110 V", "1.100 V"], ["Vs = (200/1.000) × 220 = 44 V."]),
        pg("Efisiensi transformator tidak pernah mencapai 100% di dunia nyata terutama karena ....", "sebagian energi berubah menjadi panas akibat rugi arus eddy dan hambatan kawat", ["kabelnya berwarna hitam", "tidak ada besi", "udara terlalu dingin"], ["Transformator riil mengalami rugi energi."]),
        pg("Alat medis yang memanfaatkan elektromagnet kuat untuk mencitrakan organ dalam tubuh tanpa sinar-X adalah ....", "MRI (Magnetic Resonance Imaging)", ["mikroskop cahaya", "stetoskop", "termometer"], ["Diagnostik noninvasif."]),
        pg("Produk bioteknologi konvensional dan mikroorganisme yang tepat adalah ....", "yogurt — Lactobacillus bulgaricus", ["tempe — Saccharomyces cerevisiae", "roti — Rhizopus oligosporus", "kecap — Acetobacter xylinum"], ["Tempe = Rhizopus; roti/tapai = Saccharomyces; nata de coco = Acetobacter."]),
        pg("Perbedaan utama bioteknologi modern dibandingkan bioteknologi konvensional adalah ....", "bioteknologi modern melibatkan rekayasa genetika/DNA rekombinan, sedangkan konvensional fermentasi alami", ["bioteknologi modern tidak butuh mikroorganisme", "konvensional memakai laser DNA", "keduanya dilarang"], ["Insulin rekombinan adalah produk modern."]),
        pg("Contoh pemanfaatan rekayasa genetika modern untuk membantu penderita diabetes melitus adalah ....", "produksi hormon insulin manusia melalui bakteri E. coli rekombinan", ["pembuatan tapai singkong", "fermentasi keju tradisional", "pengasinan ikan"], ["Efektif, aman, dan produksi massal."]),
        pg("Partikel penyusun inti atom (nukleus) terdiri atas ....", "proton (bermuatan positif) dan neutron (netral)", ["elektron dan neutron saja", "proton dan elektron saja", "foton saja"], ["Elektron bergerak di kulit atom."]),
        pg("Atom netral mempunyai jumlah ....", "proton sama dengan jumlah elektron", ["neutron selalu dua kali proton", "elektron selalu nol", "proton lebih banyak"], ["Muatan positif dan negatif seimbang."]),
        pg("Notasi unsur ₁₁Na²³ menunjukkan jumlah proton, elektron, dan neutron berturut-turut adalah ....", "11, 11, dan 12", ["11, 12, dan 11", "23, 11, dan 12", "11, 23, dan 12"], ["Z = 11 (p = e); neutron = A − Z = 23 − 11 = 12."]),
        pg("Konfigurasi elektron atom karbon (Z = 6) pada kulit K dan L adalah ....", "2, 4", ["2, 2, 2", "4, 2", "1, 5"], ["Maksimum kulit K = 2, sisanya 4 di kulit L."]),
        pg("Atom yang melepaskan elektronnya akan membentuk ion bermuatan ....", "positif (kation)", ["negatif (anion)", "netral", "radioaktif"], ["Contoh: Na → Na⁺ + e⁻."]),
        pg("Garam dapur (NaCl) terbentuk melalui ikatan kimia yang terjadi akibat serah terima elektron, disebut ikatan ....", "ion", ["kovalen polar", "logam murni", "hidrogen"], ["Na⁺ tertarik Cl⁻."]),
        pg("Mengapa intan sangat keras sedangkan grafit lembut meski keduanya tersusun dari atom karbon (C)?", "perbedaan susunan ikatan kristal atom karbon (alotrop)", ["grafit berisi besi", "intan berisi oksigen", "keduanya berasal dari atom berbeda"], ["Struktur tetrahedral 3D vs lapisan datar."]),
        pg("Teknologi ramah lingkungan yang memanfaatkan limbah kotoran ternak untuk bahan bakar gas memasak disebut ....", "biogas", ["bioplastik", "panel surya", "energi nuklir"], ["Mengurangi metana lepas ke udara."]),
        pg("Pengolahan air limbah dengan bantuan tumbuhan air untuk menyaring polutan disebut ....", "fitoremediasi", ["biomining", "klorinasi keras", "elektrolisis"], ["Fito = tumbuhan."]),
        pg("Tujuan penerapan prinsip 'kimia hijau' dalam industri modern adalah ....", "mencegah timbunan limbah berbahaya sejak tahap perancangan proses kimia", ["menambah jumlah asap beracun", "memakai pelarut beracun murah", "membuang limbah ke laut dalam"], ["Keberlanjutan lingkungan."]),
        pg("Tanah yang subur memiliki warna gelap karena kaya kandungan ....", "humus (bahan organik terurai)", ["plastik mikro", "logam berat", "minyak bumi"], ["Meningkatkan daya simpan air dan hara."]),
        pg("Peran cacing tanah dan bakteri pengurai di dalam ekosistem tanah adalah ....", "menggemburkan aerasi tanah dan mendaur ulang unsur hara", ["menguras seluruh air", "mengeraskan tanah menjadi batu", "mematikan semua akar"], ["Organisme tanah vital."]),
        pg("Pembuatan panel surya silikon mengubah energi foton cahaya menjadi aliran elektron melalui efek ....", "fotovoltaik", ["doppler", "pascal", "joule"], ["Arus searah (DC)."]),
        pg("Keunggulan kendaraan listrik dibanding mesin berbahan bakar bensin di kawasan padat kota ialah ....", "nol emisi gas buang langsung di jalan raya dan lebih senyap", ["tidak membutuhkan sumber energi listrik sama sekali", "beratnya selalu 10 kg", "menghasilkan asap hitam"], ["Mengurangi polusi udara perkotaan."]),
        pg("Proses pemisahan logam dari bijihnya menggunakan bakteri pengoksidasi besi disebut ....", "bioleaching (biometalurgi)", ["fermentasi keju", "kloning", "pasteurisasi"], ["Lebih hemat energi daripada peleburan biasa."]),
        pg("Dalam rekayasa jaringan, teknik menumbuhkan sel tumbuhan pada media steril untuk menghasilkan banyak bibit identik disebut ....", "kultur jaringan", ["cangkok", "okulasi", "penyerbukan silang"], ["Sifat totipotensi sel tumbuhan."]),
        pg("Mengapa limbah elektronik (e-waste) seperti baterai bekas tidak boleh dibuang ke tempat sampah rumah tangga biasa?", "karena mengandung logam berat beracun (timbal, merkuri, litium) yang mencemari tanah dan air", ["karena terlalu ringan", "karena dapat tumbuh jadi pohon", "karena mudah larut air hujan"], ["Perlu dikumpulkan ke pengelola limbah B3."]),
        pg("Pemanfaatan biofuel (biodiesel dari minyak nabati) mendukung energi masa depan karena ....", "bersifat terbarukan dan menurunkan jejak karbon bersih dibanding fosil", ["selalu gratis", "tidak pernah butuh bahan baku", "menciptakan lapisan ozon baru langsung"], ["Energi nabati."]),
        pg("Satuan kuat medan magnet (induksi magnetik) dalam sistem SI adalah ....", "tesla (T)", ["newton (N)", "watt (W)", "ohm (Ω)"], ["Dinamakan dari Nikola Tesla."]),
    ]))

    return packs
