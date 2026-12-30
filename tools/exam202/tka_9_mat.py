# -*- coding: utf-8 -*-
"""TKA Kelas 9 SMP - Matematika (30 soal: 15 PG, 8 MCMA, 7 Kategori)."""

SVG_SEGITIGA_SIKU = (
    '<svg viewBox="0 0 260 140" class="exSvg202" role="img" aria-label="Segitiga siku-siku ABC siku-siku di B">'
    '<polygon points="48,112 200,112 48,26" fill="#e0e7ff" stroke="#3730a3" stroke-width="2"/>'
    '<rect x="48" y="98" width="14" height="14" fill="none" stroke="#3730a3" stroke-width="1.5"/>'
    '<text x="38" y="122" font-size="11" fill="#1e1b4b">B</text>'
    '<text x="208" y="118" font-size="11" fill="#1e1b4b">C</text>'
    '<text x="38" y="24" font-size="11" fill="#1e1b4b">A</text>'
    '<text x="26" y="72" font-size="11" fill="#1e1b4b">9 cm</text>'
    '<text x="124" y="128" font-size="11" text-anchor="middle" fill="#1e1b4b">12 cm</text>'
    '<text x="136" y="60" font-size="11" fill="#3730a3">AC = ?</text>'
    '</svg>'
)

SVG_GRAFIK_LINE = (
    '<svg viewBox="0 0 340 155" class="exSvg202" role="img" aria-label="Grafik garis suhu ruang lab selama 5 jam">'
    '<line x1="42" y1="20" x2="42" y2="120" stroke="#475569" stroke-width="1.5"/>'
    '<line x1="42" y1="120" x2="318" y2="120" stroke="#475569" stroke-width="1.5"/>'
    '<text x="36" y="123" font-size="10" text-anchor="end" fill="#475569">15</text>'
    '<text x="36" y="90" font-size="10" text-anchor="end" fill="#475569">20</text>'
    '<text x="36" y="57" font-size="10" text-anchor="end" fill="#475569">25</text>'
    '<text x="36" y="24" font-size="10" text-anchor="end" fill="#475569">30</text>'
    '<line x1="42" y1="87" x2="318" y2="87" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<line x1="42" y1="54" x2="318" y2="54" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<line x1="42" y1="21" x2="318" y2="21" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<polyline fill="none" stroke="#0d9488" stroke-width="2.5" points="66,100 124,74 182,41 240,54 298,87"/>'
    '<circle cx="66" cy="100" r="4" fill="#0f766e"/><text x="66" y="136" font-size="10" text-anchor="middle" fill="#334155">08.00</text><text x="66" y="92" font-size="10" text-anchor="middle" fill="#134e4a">18°</text>'
    '<circle cx="124" cy="74" r="4" fill="#0f766e"/><text x="124" y="136" font-size="10" text-anchor="middle" fill="#334155">10.00</text><text x="124" y="66" font-size="10" text-anchor="middle" fill="#134e4a">22°</text>'
    '<circle cx="182" cy="41" r="4" fill="#0f766e"/><text x="182" y="136" font-size="10" text-anchor="middle" fill="#334155">12.00</text><text x="182" y="33" font-size="10" text-anchor="middle" fill="#134e4a">27°</text>'
    '<circle cx="240" cy="54" r="4" fill="#0f766e"/><text x="240" y="136" font-size="10" text-anchor="middle" fill="#334155">14.00</text><text x="240" y="46" font-size="10" text-anchor="middle" fill="#134e4a">25°</text>'
    '<circle cx="298" cy="87" r="4" fill="#0f766e"/><text x="298" y="136" font-size="10" text-anchor="middle" fill="#334155">16.00</text><text x="298" y="79" font-size="10" text-anchor="middle" fill="#134e4a">20°</text>'
    '</svg>'
)

TABEL_KURS = (
    '<table class="exTbl202"><thead><tr><th>Paket Langganan Lab Sains</th><th>Biaya Pendaftaran</th><th>Biaya per Bulan</th></tr></thead>'
    '<tbody><tr><td>Paket A (Reguler)</td><td>Rp60.000</td><td>Rp45.000</td></tr>'
    '<tr><td>Paket B (Lengkap)</td><td>Rp120.000</td><td>Rp30.000</td></tr></tbody></table>'
)

TABEL_FREK_9 = (
    '<table class="exTbl202"><thead><tr><th>Skor Kuis</th><th>65</th><th>75</th><th>80</th><th>85</th><th>95</th></tr></thead>'
    '<tbody><tr><td>Frekuensi</td><td>4</td><td>6</td><td>10</td><td>6</td><td>4</td></tr></tbody></table>'
)

def build():
    soal = [
        # --- 15 PG ---
        {
            "type": "pg",
            "tanya": "Bentuk sederhana dari (2³ × 2⁵) ÷ 2⁶ adalah ....",
            "opsi": ["2", "4", "8", "16"],
            "kunci": "4",
            "langkah": [
                "Gunakan sifat pangkat basis sama: 2^(3 + 5 − 6) = 2² = 4.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Hasil dari √48 + √75 − √27 adalah ....",
            "opsi": ["4√3", "6√3", "8√3", "10√3"],
            "kunci": "6√3",
            "langkah": [
                "√48 = 4√3, √75 = 5√3, dan √27 = 3√3.",
                "4√3 + 5√3 − 3√3 = 6√3.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Nilai x yang memenuhi persamaan linear 3(2x − 4) = 4x + 6 adalah ....",
            "opsi": ["3", "6", "9", "12"],
            "kunci": "9",
            "langkah": [
                "Jabarkan ruas kiri: 6x − 12 = 4x + 6.",
                "2x = 18 → x = 9.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TABEL_KURS,
            "tanya": "Berdasarkan tabel biaya langganan lab sains di atas, pada bulan keberapa total biaya Paket A dan Paket B menjadi SAMA besar?",
            "opsi": ["Bulan ke-3", "Bulan ke-4", "Bulan ke-5", "Bulan ke-6"],
            "kunci": "Bulan ke-4",
            "langkah": [
                "Modelkan: 60.000 + 45.000n = 120.000 + 30.000n.",
                "15.000n = 60.000 → n = 4 (sama-sama Rp240.000 pada bulan ke-4).",
            ],
        },
        {
            "type": "pg",
            "tanya": "Diketahui fungsi linear f(x) = ax + b dengan f(2) = 9 dan f(5) = 18. Nilai f(10) adalah ....",
            "opsi": ["30", "33", "36", "39"],
            "kunci": "33",
            "langkah": [
                "Gradien a = (18 − 9) ÷ (5 − 2) = 9 ÷ 3 = 3.",
                "Substitusi f(2) = 9: 3(2) + b = 9 → b = 3.",
                "f(10) = 3(10) + 3 = 33.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Himpunan penyelesaian dari persamaan kuadrat x² − 5x − 24 = 0 adalah ....",
            "opsi": ["{−3, 8}", "{−8, 3}", "{−6, 4}", "{−4, 6}"],
            "kunci": "{−3, 8}",
            "langkah": [
                "Cari dua bilangan berjumlah −5 dan hasil kali −24: −8 dan 3.",
                "(x − 8)(x + 3) = 0 → x = 8 atau x = −3.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Diketahui baris aritmetika: 7, 11, 15, 19, ... Jumlah 12 suku pertama barisan tersebut adalah ....",
            "opsi": ["324", "348", "360", "384"],
            "kunci": "348",
            "langkah": [
                "a = 7, b = 4, n = 12.",
                "S₁₂ = (12/2) × (2(7) + 11(4)) = 6 × (14 + 44) = 6 × 58 = 348.",
            ],
        },
        {
            "type": "pg",
            "stimulus": SVG_SEGITIGA_SIKU,
            "tanya": "Berdasarkan gambar segitiga siku-siku ABC, panjang sisi miring AC dan luas segitiga tersebut berturut-turut adalah ....",
            "opsi": ["15 cm dan 54 cm²", "15 cm dan 108 cm²", "17 cm dan 54 cm²", "18 cm dan 60 cm²"],
            "kunci": "15 cm dan 54 cm²",
            "langkah": [
                "Teorema Pythagoras: AC = √(9² + 12²) = √(81 + 144) = √225 = 15 cm.",
                "Luas = ½ × 12 × 9 = 54 cm².",
            ],
        },
        {
            "type": "pg",
            "tanya": "Bayangan titik P(4, −3) akibat translasi T(−2, 5) kemudian dicerminkan terhadap sumbu-X adalah ....",
            "opsi": ["(2, −2)", "(−2, 2)", "(2, 2)", "(−2, −2)"],
            "kunci": "(2, −2)",
            "langkah": [
                "Setelah translasi: P'(4 − 2, −3 + 5) = P'(2, 2).",
                "Refleksi terhadap sumbu-X mengubah (x, y) → (x, −y): P''(2, −2).",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebuah tiang bendera memiliki bayangan sepanjang 6 m pada saat tongkat setinggi 1,5 m memiliki bayangan 1,2 m. Tinggi tiang bendera tersebut adalah ....",
            "opsi": ["6,5 m", "7,0 m", "7,5 m", "8,0 m"],
            "kunci": "7,5 m",
            "langkah": [
                "Kesebangunan: t / 6 = 1,5 / 1,2 → t = 6 × 1,25 = 7,5 m.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebuah kerucut memiliki jari-jari alas 7 cm dan tinggi 24 cm (π = 22/7). Luas permukaan seluruh kerucut adalah ....",
            "opsi": ["550 cm²", "624 cm²", "704 cm²", "748 cm²"],
            "kunci": "704 cm²",
            "langkah": [
                "Garis pelukis s = √(7² + 24²) = √625 = 25 cm.",
                "L = πr(r + s) = (22/7) × 7 × (7 + 25) = 22 × 32 = 704 cm².",
            ],
        },
        {
            "type": "pg",
            "tanya": "Dua buah dadu bersisi enam dilempar bersamaan sekali. Peluang munculnya kedua mata dadu berjumlah 9 adalah ....",
            "opsi": ["1/12", "1/9", "1/6", "5/36"],
            "kunci": "1/9",
            "langkah": [
                "Pasangan berjumlah 9: (3,6), (4,5), (5,4), (6,3) → 4 kejadian.",
                "Peluang = 4/36 = 1/9.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TABEL_FREK_9,
            "tanya": "Rata-rata skor kuis pada tabel frekuensi di atas adalah ....",
            "opsi": ["78", "79", "80", "81"],
            "kunci": "80",
            "langkah": [
                "Jumlah nilai = 65(4) + 75(6) + 80(10) + 85(6) + 95(4) = 260 + 450 + 800 + 510 + 380 = 2.400.",
                "Total siswa = 4 + 6 + 10 + 6 + 4 = 30. Rata-rata = 2.400 ÷ 30 = 80.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Peluang seorang peserta lulus babak penyisihan adalah 0,82. Dari 200 peserta, banyak peserta yang diperkirakan TIDAK lulus adalah ....",
            "opsi": ["18 peserta", "28 peserta", "36 peserta", "44 peserta"],
            "kunci": "36 peserta",
            "langkah": [
                "Peluang tidak lulus = 1 − 0,82 = 0,18.",
                "Frekuensi harapan = 0,18 × 200 = 36 peserta.",
            ],
        },
        {
            "type": "pg",
            "stimulus": SVG_GRAFIK_LINE,
            "tanya": "Berdasarkan grafik suhu ruang laboratorium di atas, rentang kenaikan suhu paling besar terjadi pada selang waktu ....",
            "opsi": ["08.00–10.00", "10.00–12.00", "12.00–14.00", "14.00–16.00"],
            "kunci": "10.00–12.00",
            "langkah": [
                "08.00–10.00: +4 °C. 10.00–12.00: +5 °C (naik dari 22° ke 27°). 12.00–14.00: −2 °C. 14.00–16.00: −5 °C.",
            ],
        },
        # --- 8 MCMA ---
        {
            "type": "mcma",
            "tanya": "Perhatikan persamaan kuadrat f(x) = x² − 4x − 5. Pernyataan yang benar tentang grafiknya adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Grafik membuka ke atas karena koefisien x² positif",
                "Sumbu simetri berada pada garis x = 2",
                "Titik puncak (minimum) adalah (2, −9)",
                "Grafik memotong sumbu-Y di titik (0, 5)",
            ],
            "kunci": [
                "Grafik membuka ke atas karena koefisien x² positif",
                "Sumbu simetri berada pada garis x = 2",
                "Titik puncak (minimum) adalah (2, −9)",
            ],
            "langkah": [
                "a = 1 > 0 → terbuka ke atas. xₚ = −(−4)/(2×1) = 2.",
                "yₚ = 2² − 4(2) − 5 = −9. Titik potong sumbu-Y adalah (0, −5), bukan (0, 5).",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Dari sistem persamaan x + y = 11 dan 2x − y = 4, pernyataan manakah yang benar? (Pilih lebih dari satu jawaban benar)",
            "opsi": ["Nilai x = 5", "Nilai y = 6", "Nilai x × y = 35", "Nilai 2x + y = 16"],
            "kunci": ["Nilai x = 5", "Nilai y = 6", "Nilai 2x + y = 16"],
            "langkah": [
                "Jumlahkan kedua persamaan: 3x = 15 → x = 5, maka y = 11 − 5 = 6.",
                "2(5) + 6 = 16, sedangkan x × y = 30 (bukan 35).",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Manakah tripel bilangan yang membentuk segitiga siku-siku (tripel Pythagoras)? (Pilih lebih dari satu jawaban benar)",
            "opsi": ["(5, 12, 13)", "(7, 24, 25)", "(6, 8, 12)", "(8, 15, 17)"],
            "kunci": ["(5, 12, 13)", "(7, 24, 25)", "(8, 15, 17)"],
            "langkah": [
                "5²+12²=169=13²; 7²+24²=625=25²; 8²+15²=289=17².",
                "6²+8²=100 ≠ 144=12².",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Sebuah kotak berisi 5 kelereng merah, 3 biru, dan 2 kuning. Jika diambil 1 kelereng secara acak, pernyataan yang tepat adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Peluang terambil merah adalah 0,5",
                "Peluang terambil bukan kuning adalah 4/5",
                "Peluang terambil biru lebih besar daripada merah",
                "Jumlah seluruh peluang merah, biru, dan kuning sama dengan 1",
            ],
            "kunci": [
                "Peluang terambil merah adalah 0,5",
                "Peluang terambil bukan kuning adalah 4/5",
                "Jumlah seluruh peluang merah, biru, dan kuning sama dengan 1",
            ],
            "langkah": [
                "Total = 10. P(merah) = 5/10 = 0,5; P(bukan kuning) = 8/10 = 4/5; P(biru) = 0,3 < 0,5.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TABEL_KURS,
            "tanya": "Terkait pilihan Paket A dan Paket B pada tabel langganan lab sains, simpulan mana yang akurat? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Untuk 2 bulan, Paket A lebih murah daripada Paket B",
                "Untuk 6 bulan, Paket B lebih hemat Rp30.000 dibanding Paket A",
                "Jika berlangganan 10 bulan, biaya Paket B adalah Rp420.000",
                "Paket A selalu lebih murah untuk berapa pun lamanya bulan",
            ],
            "kunci": [
                "Untuk 2 bulan, Paket A lebih murah daripada Paket B",
                "Untuk 6 bulan, Paket B lebih hemat Rp30.000 dibanding Paket A",
                "Jika berlangganan 10 bulan, biaya Paket B adalah Rp420.000",
            ],
            "langkah": [
                "2 bulan: A = Rp150.000 < B = Rp180.000. 6 bulan: A = Rp330.000, B = Rp300.000 (selisih Rp30.000). 10 bulan: B = 120.000 + 300.000 = Rp420.000.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Sebuah tabung dan kerucut mempunyai jari-jari alas serta tinggi yang sama. Jika volume kerucut 120 cm³, pernyataan yang benar adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Volume tabung tersebut adalah 360 cm³",
                "Selisih volume tabung dan kerucut adalah 240 cm³",
                "Volume kerucut sama dengan ⅓ volume tabung",
                "Jika tinggi tabung digandakan, volumenya menjadi 4 kali lipat",
            ],
            "kunci": [
                "Volume tabung tersebut adalah 360 cm³",
                "Selisih volume tabung dan kerucut adalah 240 cm³",
                "Volume kerucut sama dengan ⅓ volume tabung",
            ],
            "langkah": [
                "V_tabung = 3 × V_kerucut = 360 cm³; selisih = 240 cm³. Jika tinggi digandakan, volume menjadi 2 kali lipat (bukan 4 kali).",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Dua bangun datar dinyatakan SEBANGUN apabila memenuhi syarat berikut .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Sudut-sudut yang bersesuaian sama besar",
                "Perbandingan sisi-sisi yang bersesuaian senilai",
                "Luas kedua bangun wajib sama persis",
                "Bentuknya sama walau ukurannya berbeda",
            ],
            "kunci": [
                "Sudut-sudut yang bersesuaian sama besar",
                "Perbandingan sisi-sisi yang bersesuaian senilai",
                "Bentuknya sama walau ukurannya berbeda",
            ],
            "langkah": [
                "Kesebangunan tidak mewajibkan luas yang sama (syarat luas/sisi sama berlaku pada kekongruenan).",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Pertidaksamaan linear 2x − 5 ≤ 7 dengan x bilangan bulat positif memiliki penyelesaian .... (Pilih lebih dari satu jawaban benar)",
            "opsi": ["x = 4", "x = 6", "x = 7", "x = 1"],
            "kunci": ["x = 4", "x = 6", "x = 1"],
            "langkah": [
                "2x ≤ 12 → x ≤ 6. Untuk x bilangan bulat positif: {1, 2, 3, 4, 5, 6}. Jadi x = 7 bukan solusi.",
            ],
        },
        # --- 7 Kategori ---
        {
            "type": "kategori",
            "stimulus": SVG_GRAFIK_LINE,
            "tanya": "Amati grafik suhu ruang lab. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Suhu maksimum terjadi pukul 12.00 yaitu 27 °C.", "kunci": "Benar"},
                {"teks": "Rata-rata suhu dari lima titik pengukuran lebih dari 23 °C.", "kunci": "Salah"},
                {"teks": "Jangkauan (selisih suhu tertinggi dan terendah) adalah 9 °C.", "kunci": "Benar"},
            ],
            "langkah": [
                "Jumlah suhu = 18 + 22 + 27 + 25 + 20 = 112. Rata-rata = 112 ÷ 5 = 22,4 °C < 23 °C → Salah.",
                "Jangkauan = 27 − 18 = 9 °C → Benar.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": TABEL_FREK_9,
            "tanya": "Tentukan Benar atau Salah untuk pernyataan statistik dari tabel skor kuis.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Nilai rata-rata, median, dan modus data tersebut semuanya bernilai 80.", "kunci": "Benar"},
                {"teks": "Banyak siswa yang memperoleh skor ≥ 85 adalah 10 siswa.", "kunci": "Benar"},
                {"teks": "Jangkauan data skor kuis adalah 25.", "kunci": "Salah"},
            ],
            "langkah": [
                "Distribusi simetris berpusat di 80 sehingga mean = median = modus = 80 → Benar.",
                "Skor ≥ 85: 6 + 4 = 10 siswa → Benar. Jangkauan = 95 − 65 = 30 ≠ 25 → Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Sebuah bola pejal memiliki jari-jari 10 cm (π = 3,14). Tentukan Sesuai atau Tidak Sesuai.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Luas permukaan bola adalah 1.256 cm².", "kunci": "Sesuai"},
                {"teks": "Diameter bola tersebut adalah 20 cm.", "kunci": "Sesuai"},
                {"teks": "Volume bola lebih kecil daripada 3.000 cm³.", "kunci": "Tidak Sesuai"},
            ],
            "langkah": [
                "Luas = 4 × 3,14 × 100 = 1.256 cm² → Sesuai.",
                "Volume = (4/3) × 3,14 × 1.000 ≈ 4.186,7 cm³ > 3.000 cm³ → Tidak Sesuai.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Sebuah garis lurus melalui titik (1, 4) dan (3, 10). Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Gradien garis tersebut adalah 3.", "kunci": "Benar"},
                {"teks": "Persamaan garisnya adalah y = 3x + 1.", "kunci": "Benar"},
                {"teks": "Titik (4, 15) terletak pada garis tersebut.", "kunci": "Salah"},
            ],
            "langkah": [
                "m = (10 − 4)/(3 − 1) = 3; y − 4 = 3(x − 1) → y = 3x + 1.",
                "Untuk x = 4 → y = 13 ≠ 15 → Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Tiga keping uang logam homogen dilempar bersamaan sekali. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Banyak seluruh titik sampel adalah 8.", "kunci": "Benar"},
                {"teks": "Peluang muncul tepat dua angka adalah 3/8.", "kunci": "Benar"},
                {"teks": "Peluang muncul ketiganya gambar adalah 1/4.", "kunci": "Salah"},
            ],
            "langkah": [
                "n(S) = 2³ = 8. Tepat 2 angka: {AAG, AGA, GAA} = 3/8. Ketiganya gambar hanya {GGG} = 1/8 ≠ 1/4.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Titik K(−3, 5) didilatasi dengan pusat O(0, 0) dan faktor skala k = 2. Tentukan Sesuai atau Tidak Sesuai.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Bayangan titik K berada pada (−6, 10).", "kunci": "Sesuai"},
                {"teks": "Jarak bayangan K' ke titik asal menjadi 2 kali jarak semula.", "kunci": "Sesuai"},
                {"teks": "Bayangan K' berpindah ke kuadran IV.", "kunci": "Tidak Sesuai"},
            ],
            "langkah": [
                "k = 2 positif sehingga tetap berada di kuadran II (−6, 10), bukan kuadran IV.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Perhatikan sifat operasi aljabar dan bilangan real. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Untuk setiap a ≠ 0 berlaku a⁰ = 1.", "kunci": "Benar"},
                {"teks": "(a + b)² selalu sama dengan a² + b² untuk semua a, b bilangan real.", "kunci": "Salah"},
                {"teks": "a² − b² = (a − b)(a + b) merupakan identitas aljabar yang benar.", "kunci": "Benar"},
            ],
            "langkah": [
                "(a + b)² = a² + 2ab + b², sehingga ≠ a² + b² jika a ≠ 0 dan b ≠ 0.",
            ],
        },
    ]
    return {
        "id": "TKA-9-matematika",
        "kode": "TKA",
        "kelas": 9,
        "mapel": "matematika",
        "mapelLabel": "Matematika",
        "durasiMenit": 75,
        "deskripsi": "30 soal format resmi TKA Kemendikdasmen: 15 PG sederhana, 8 PGK MCMA, dan 7 PGK kategori numerasi SMP.",
        "soal": soal,
    }
