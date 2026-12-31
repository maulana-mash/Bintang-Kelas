# -*- coding: utf-8 -*-
"""TKA Kelas 6 SD - Matematika (30 soal: 15 PG, 8 MCMA, 7 Kategori)."""

SVG_BAR_BUKU = (
    '<svg viewBox="0 0 340 155" class="exSvg202" role="img" aria-label="Diagram batang jumlah buku dipinjam per hari">'
    '<line x1="42" y1="18" x2="42" y2="120" stroke="#475569" stroke-width="1.5"/>'
    '<line x1="42" y1="120" x2="322" y2="120" stroke="#475569" stroke-width="1.5"/>'
    '<text x="36" y="123" font-size="10" text-anchor="end" fill="#475569">0</text>'
    '<text x="36" y="98" font-size="10" text-anchor="end" fill="#475569">10</text>'
    '<text x="36" y="73" font-size="10" text-anchor="end" fill="#475569">20</text>'
    '<text x="36" y="48" font-size="10" text-anchor="end" fill="#475569">30</text>'
    '<text x="36" y="23" font-size="10" text-anchor="end" fill="#475569">40</text>'
    '<line x1="42" y1="95" x2="322" y2="95" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<line x1="42" y1="70" x2="322" y2="70" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<line x1="42" y1="45" x2="322" y2="45" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<line x1="42" y1="20" x2="322" y2="20" stroke="#e2e8f0" stroke-dasharray="3 3"/>'
    '<rect x="58" y="60" width="32" height="60" rx="4" fill="#5840d6"/><text x="74" y="55" font-size="10" text-anchor="middle" fill="#1e1b4b">24</text><text x="74" y="136" font-size="10" text-anchor="middle" fill="#334155">Sen</text>'
    '<rect x="112" y="40" width="32" height="80" rx="4" fill="#5840d6"/><text x="128" y="35" font-size="10" text-anchor="middle" fill="#1e1b4b">32</text><text x="128" y="136" font-size="10" text-anchor="middle" fill="#334155">Sel</text>'
    '<rect x="166" y="75" width="32" height="45" rx="4" fill="#5840d6"/><text x="182" y="70" font-size="10" text-anchor="middle" fill="#1e1b4b">18</text><text x="182" y="136" font-size="10" text-anchor="middle" fill="#334155">Rab</text>'
    '<rect x="220" y="30" width="32" height="90" rx="4" fill="#5840d6"/><text x="236" y="25" font-size="10" text-anchor="middle" fill="#1e1b4b">36</text><text x="236" y="136" font-size="10" text-anchor="middle" fill="#334155">Kam</text>'
    '<rect x="274" y="45" width="32" height="75" rx="4" fill="#5840d6"/><text x="290" y="40" font-size="10" text-anchor="middle" fill="#1e1b4b">30</text><text x="290" y="136" font-size="10" text-anchor="middle" fill="#334155">Jum</text>'
    '</svg>'
)

SVG_TAMAN_L = (
    '<svg viewBox="0 0 280 140" class="exSvg202" role="img" aria-label="Denah taman berbentuk huruf L">'
    '<polygon points="40,20 140,20 140,70 230,70 230,120 40,120" fill="#dcfce7" stroke="#166534" stroke-width="2"/>'
    '<text x="90" y="14" font-size="11" text-anchor="middle" fill="#14532d">10 m</text>'
    '<text x="24" y="74" font-size="11" text-anchor="middle" fill="#14532d">10 m</text>'
    '<text x="186" y="64" font-size="11" text-anchor="middle" fill="#14532d">9 m</text>'
    '<text x="252" y="99" font-size="11" text-anchor="middle" fill="#14532d">5 m</text>'
    '<text x="135" y="135" font-size="11" text-anchor="middle" fill="#14532d">19 m</text>'
    '</svg>'
)

TABEL_KOPERASI = (
    '<table class="exTbl202"><thead><tr><th>Alat Tulis</th><th>Harga Satuan</th><th>Diskon (beli ≥ 5)</th></tr></thead>'
    '<tbody><tr><td>Buku tulis</td><td>Rp4.500</td><td>10%</td></tr>'
    '<tr><td>Pensil 2B</td><td>Rp2.500</td><td>Tidak ada</td></tr>'
    '<tr><td>Pulpen gel</td><td>Rp6.000</td><td>15%</td></tr>'
    '<tr><td>Penghapus</td><td>Rp2.000</td><td>Tidak ada</td></tr></tbody></table>'
)

TABEL_NILAI = (
    '<table class="exTbl202"><thead><tr><th>Nilai</th><th>60</th><th>70</th><th>80</th><th>90</th><th>100</th></tr></thead>'
    '<tbody><tr><td>Banyak Siswa</td><td>3</td><td>5</td><td>8</td><td>6</td><td>3</td></tr></tbody></table>'
)

def build():
    soal = [
        # --- 15 PG ---
        {
            "type": "pg",
            "tanya": "Sebuah truk mengangkut 3.640 kg beras ke Gudang Barat, lalu menurunkan 1.285 kg di Toko Harapan dan memuat tambahan 750 kg di penggilingan. Massa beras di truk sekarang adalah ....",
            "opsi": ["3.005 kg", "3.105 kg", "3.205 kg", "3.305 kg"],
            "kunci": "3.105 kg",
            "langkah": [
                "Sisa setelah diturunkan: 3.640 − 1.285 = 2.355 kg.",
                "Ditambah muatan baru: 2.355 + 750 = 3.105 kg.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TABEL_KOPERASI,
            "tanya": "Dina membeli 6 buku tulis dan 2 pensil 2B di koperasi sekolah. Total uang yang harus dibayar Dina adalah ....",
            "opsi": ["Rp24.300", "Rp27.000", "Rp29.300", "Rp32.000"],
            "kunci": "Rp29.300",
            "langkah": [
                "Harga 6 buku tulis sebelum diskon: 6 × Rp4.500 = Rp27.000.",
                "Karena membeli ≥ 5 buku, diskon 10% = Rp2.700, sehingga harga buku = Rp24.300.",
                "Harga 2 pensil: 2 × Rp2.500 = Rp5.000.",
                "Total bayar = Rp24.300 + Rp5.000 = Rp29.300.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Pak Arman memiliki 2 ¾ kg tepung terigu. Ia memakai 1 ½ kg untuk membuat roti dan membeli lagi 0,75 kg. Banyak tepung terigu Pak Arman sekarang adalah ....",
            "opsi": ["1,75 kg", "2 kg", "2,25 kg", "2,5 kg"],
            "kunci": "2 kg",
            "langkah": [
                "Ubah ke bentuk desimal: 2 ¾ = 2,75 dan 1 ½ = 1,5.",
                "Hitung berurutan: 2,75 − 1,5 + 0,75 = 1,25 + 0,75 = 2 kg.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Lampu taman A menyala setiap 12 menit, lampu B setiap 15 menit, dan lampu C setiap 20 menit. Jika ketiganya menyala bersamaan pukul 18.10, pada pukul berapa ketiganya menyala bersamaan lagi?",
            "opsi": ["18.40", "18.55", "19.10", "19.30"],
            "kunci": "19.10",
            "langkah": [
                "Cari KPK dari 12, 15, dan 20: 12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5.",
                "KPK = 2² × 3 × 5 = 60 menit = 1 jam.",
                "Pukul 18.10 + 1 jam = 19.10.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebanyak 48 kue lapis dan 72 kue lemper dikemas ke dalam kotak dengan isi jenis kue yang sama banyak pada setiap kotak. Banyak kotak paling banyak yang dapat dibuat adalah ....",
            "opsi": ["12 kotak", "16 kotak", "24 kotak", "36 kotak"],
            "kunci": "24 kotak",
            "langkah": [
                "Cari FPB dari 48 dan 72.",
                "48 = 2⁴ × 3 dan 72 = 2³ × 3², sehingga FPB = 2³ × 3 = 24 kotak.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Perbandingan kelereng biru dan kelereng hijau milik Bimo adalah 3 : 5. Jika selisih kedua jenis kelereng tersebut 18 butir, jumlah seluruh kelereng Bimo adalah ....",
            "opsi": ["45 butir", "54 butir", "72 butir", "90 butir"],
            "kunci": "72 butir",
            "langkah": [
                "Selisih perbandingan: 5 − 3 = 2 bagian = 18 butir, sehingga 1 bagian = 9 butir.",
                "Jumlah perbandingan: 3 + 5 = 8 bagian.",
                "Total kelereng = 8 × 9 = 72 butir.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebuah bus berangkat dari Terminal Bungurasih pukul 06.45 dan menempuh jarak 150 km dengan kecepatan rata-rata 60 km/jam tanpa berhenti. Bus tiba di tujuan pukul ....",
            "opsi": ["08.45", "09.00", "09.15", "09.30"],
            "kunci": "09.15",
            "langkah": [
                "Waktu tempuh = 150 ÷ 60 = 2,5 jam = 2 jam 30 menit.",
                "06.45 + 2 jam 30 menit = 09.15.",
            ],
        },
        {
            "type": "pg",
            "stimulus": SVG_TAMAN_L,
            "tanya": "Berdasarkan denah taman berbentuk huruf L di atas, luas seluruh taman tersebut adalah ....",
            "opsi": ["125 m²", "145 m²", "165 m²", "190 m²"],
            "kunci": "145 m²",
            "langkah": [
                "Bagi menjadi dua persegi panjang: kiri 10 m × 10 m = 100 m² dan kanan 9 m × 5 m = 45 m².",
                "Luas gabungan = 100 + 45 = 145 m².",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebuah bak mandi berbentuk balok berukuran panjang 80 cm, lebar 50 cm, dan tinggi 60 cm terisi air ¾ bagian. Volume air di dalam bak tersebut adalah ....",
            "opsi": ["160 liter", "180 liter", "200 liter", "240 liter"],
            "kunci": "180 liter",
            "langkah": [
                "Volume penuh = 80 × 50 × 60 = 240.000 cm³ = 240 liter.",
                "Volume air ¾ bagian = ¾ × 240 = 180 liter.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Keliling sebuah roda sepeda dengan diameter 56 cm (gunakan π = 22/7) adalah ....",
            "opsi": ["88 cm", "132 cm", "176 cm", "220 cm"],
            "kunci": "176 cm",
            "langkah": [
                "Keliling lingkaran = π × d = (22/7) × 56.",
                "22 × 8 = 176 cm.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Panjang sisi kolam pada gambar berskala 1 : 250 adalah 4 cm. Panjang kolam sebenarnya adalah ....",
            "opsi": ["6 m", "8 m", "10 m", "12 m"],
            "kunci": "10 m",
            "langkah": [
                "Panjang sebenarnya = 4 cm × 250 = 1.000 cm.",
                "Ubah ke meter: 1.000 ÷ 100 = 10 m.",
            ],
        },
        {
            "type": "pg",
            "stimulus": SVG_BAR_BUKU,
            "tanya": "Diagram batang di atas menunjukkan banyak buku yang dipinjam siswa selama lima hari. Rata-rata peminjaman buku per hari adalah ....",
            "opsi": ["26 buku", "28 buku", "30 buku", "32 buku"],
            "kunci": "28 buku",
            "langkah": [
                "Jumlah total peminjaman: 24 + 32 + 18 + 36 + 30 = 140 buku.",
                "Rata-rata = 140 ÷ 5 = 28 buku per hari.",
            ],
        },
        {
            "type": "pg",
            "stimulus": TABEL_NILAI,
            "tanya": "Berdasarkan tabel nilai ulangan kelas 6 tersebut, median (nilai tengah) dari data adalah ....",
            "opsi": ["70", "80", "85", "90"],
            "kunci": "80",
            "langkah": [
                "Total siswa = 3 + 5 + 8 + 6 + 3 = 25 siswa (ganjil).",
                "Median berada pada urutan ke-13. Kumulatif: nilai 60 (1–3), nilai 70 (4–8), nilai 80 (9–16).",
                "Urutan ke-13 bernilai 80.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Hasil dari (−14) × 5 + 36 ÷ (−4) adalah ....",
            "opsi": ["−79", "−61", "61", "79"],
            "kunci": "−79",
            "langkah": [
                "Hitung perkalian dan pembagian dahulu: (−14) × 5 = −70 dan 36 ÷ (−4) = −9.",
                "Jumlahkan: −70 + (−9) = −79.",
            ],
        },
        {
            "type": "pg",
            "tanya": "Sebuah sepatu dijual seharga Rp240.000 lalu mendapat potongan harga 25%. Uang kembalian jika Rani membayar dengan dua lembar pecahan Rp100.000 adalah ....",
            "opsi": ["Rp10.000", "Rp15.000", "Rp20.000", "Rp25.000"],
            "kunci": "Rp20.000",
            "langkah": [
                "Diskon 25% × Rp240.000 = Rp60.000.",
                "Harga setelah diskon = Rp240.000 − Rp60.000 = Rp180.000.",
                "Kembalian = Rp200.000 − Rp180.000 = Rp20.000.",
            ],
        },
        # --- 8 MCMA ---
        {
            "type": "mcma",
            "tanya": "Perhatikan bilangan 120. Manakah pasangan pernyataan tentang faktor dan bilangan yang benar? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "120 habis dibagi 15 dan 24",
                "Faktorisasi prima 120 adalah 2³ × 3 × 5",
                "120 merupakan bilangan kuadrat sempurna",
                "Kelipatan persekutuan terkecil 12 dan 10 adalah 120",
            ],
            "kunci": [
                "120 habis dibagi 15 dan 24",
                "Faktorisasi prima 120 adalah 2³ × 3 × 5",
            ],
            "langkah": [
                "120 ÷ 15 = 8 dan 120 ÷ 24 = 5 (keduanya habis dibagi).",
                "2³ × 3 × 5 = 8 × 3 × 5 = 120.",
                "120 bukan bilangan kuadrat karena 10² = 100 dan 11² = 121. KPK(12, 10) = 60, bukan 120.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Pecahan-pecahan berikut yang nilainya senilai dengan 60% adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": ["3/5", "0,06", "12/20", "0,60", "5/8"],
            "kunci": ["3/5", "12/20", "0,60"],
            "langkah": [
                "60% = 60/100 = 3/5 = 0,60.",
                "12/20 = (12 ÷ 4)/(20 ÷ 4) = 3/5.",
                "0,06 = 6% dan 5/8 = 62,5%, jadi keduanya ≠ 60%.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Sebuah kotak obat berbentuk kubus mempunyai panjang rusuk 15 cm. Pernyataan yang tepat mengenai kotak tersebut adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Volume kotak 3.375 cm³",
                "Luas seluruh permukaan kotak 1.350 cm²",
                "Jumlah panjang semua rusuknya 120 cm",
                "Memiliki 6 sisi berbentuk persegi yang sama besar",
            ],
            "kunci": [
                "Volume kotak 3.375 cm³",
                "Luas seluruh permukaan kotak 1.350 cm²",
                "Memiliki 6 sisi berbentuk persegi yang sama besar",
            ],
            "langkah": [
                "Volume = 15³ = 3.375 cm³.",
                "Luas permukaan = 6 × 15² = 6 × 225 = 1.350 cm².",
                "Kubus memiliki 12 rusuk sehingga jumlah panjang rusuknya 12 × 15 = 180 cm, bukan 120 cm.",
            ],
        },
        {
            "type": "mcma",
            "stimulus": TABEL_KOPERASI,
            "tanya": "Dengan membawa uang Rp25.000, paket belanjaan mana yang DAPAT dibeli lunas di koperasi? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "5 buku tulis dan 1 penghapus",
                "4 pulpen gel dan 1 penghapus",
                "6 pensil 2B dan 4 penghapus",
                "5 pulpen gel",
            ],
            "kunci": [
                "5 buku tulis dan 1 penghapus",
                "6 pensil 2B dan 4 penghapus",
            ],
            "langkah": [
                "5 buku (diskon 10%) = Rp22.500 × 0,9 = Rp20.250 + Rp2.000 = Rp22.250 ≤ Rp25.000 (cukup).",
                "4 pulpen gel = 4 × Rp6.000 = Rp24.000 + Rp2.000 = Rp26.000 (kurang Rp1.000).",
                "6 pensil + 4 penghapus = Rp15.000 + Rp8.000 = Rp23.000 ≤ Rp25.000 (cukup).",
                "5 pulpen gel (diskon 15%) = Rp30.000 × 0,85 = Rp25.500 (kurang Rp500).",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Perhatikan sifat-sifat bangun datar berikut. Manakah sifat yang selalu dimiliki oleh jajargenjang (bukan belah ketupat)? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Dua pasang sisi berhadapan sejajar dan sama panjang",
                "Keempat sudutnya selalu siku-siku (90°)",
                "Sudut yang berhadapan sama besar",
                "Jumlah besar keempat sudut dalamnya 360°",
            ],
            "kunci": [
                "Dua pasang sisi berhadapan sejajar dan sama panjang",
                "Sudut yang berhadapan sama besar",
                "Jumlah besar keempat sudut dalamnya 360°",
            ],
            "langkah": [
                "Jajargenjang memiliki dua pasang sisi sejajar sama panjang, sudut berhadapan sama besar, dan jumlah sudut dalam 360°.",
                "Sudut jajargenjang tidak harus 90° (hanya persegi dan persegi panjang yang selalu 90°).",
            ],
        },
        {
            "type": "mcma",
            "stimulus": SVG_BAR_BUKU,
            "tanya": "Berdasarkan diagram peminjaman buku selama 5 hari tersebut, simpulan yang sesuai adalah .... (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Peminjaman tertinggi terjadi pada hari Kamis",
                "Selisih peminjaman hari Kamis dan Rabu adalah 18 buku",
                "Peminjaman hari Selasa lebih sedikit daripada hari Jumat",
                "Total peminjaman Senin hingga Rabu adalah 74 buku",
            ],
            "kunci": [
                "Peminjaman tertinggi terjadi pada hari Kamis",
                "Selisih peminjaman hari Kamis dan Rabu adalah 18 buku",
                "Total peminjaman Senin hingga Rabu adalah 74 buku",
            ],
            "langkah": [
                "Kamis = 36 (tertinggi). Selisih Kamis − Rabu = 36 − 18 = 18.",
                "Senin + Selasa + Rabu = 24 + 32 + 18 = 74 buku.",
                "Selasa (32) > Jumat (30), sehingga pernyataan Selasa lebih sedikit daripada Jumat tidak sesuai.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Manakah ukuran berat di bawah ini yang sama dengan atau lebih besar dari 2,5 ton? (Pilih lebih dari satu jawaban benar)",
            "opsi": ["2.500 kg", "24 kuintal", "27 kuintal", "2.450 kg", "3.000.000 g"],
            "kunci": ["2.500 kg", "27 kuintal", "3.000.000 g"],
            "langkah": [
                "2,5 ton = 2.500 kg = 25 kuintal = 2.500.000 g.",
                "2.500 kg (=), 27 kuintal (2.700 kg >), dan 3.000.000 g (3.000 kg >) memenuhi syarat ≥ 2,5 ton.",
            ],
        },
        {
            "type": "mcma",
            "tanya": "Titik A berada pada koordinat (2, 3), titik B pada (6, 3), dan titik C pada (6, 7). Agar ABCD membentuk persegi, manakah pernyataan yang benar? (Pilih lebih dari satu jawaban benar)",
            "opsi": [
                "Koordinat titik D adalah (2, 7)",
                "Panjang sisi persegi adalah 4 satuan",
                "Luas persegi ABCD adalah 20 satuan persegi",
                "Keliling persegi ABCD adalah 16 satuan",
            ],
            "kunci": [
                "Koordinat titik D adalah (2, 7)",
                "Panjang sisi persegi adalah 4 satuan",
                "Keliling persegi ABCD adalah 16 satuan",
            ],
            "langkah": [
                "Panjang AB = 6 − 2 = 4 dan BC = 7 − 3 = 4, maka D = (2, 7).",
                "Luas = 4 × 4 = 16 satuan persegi (bukan 20), dan keliling = 4 × 4 = 16 satuan.",
            ],
        },
        # --- 7 Kategori ---
        {
            "type": "kategori",
            "stimulus": TABEL_NILAI,
            "tanya": "Perhatikan tabel nilai ulangan Matematika kelas 6. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Modus dari data nilai ulangan tersebut adalah 80.", "kunci": "Benar"},
                {"teks": "Persentase siswa yang mendapat nilai ≤ 70 adalah 32%.", "kunci": "Benar"},
                {"teks": "Jika KKM adalah 80, banyak siswa yang tuntas adalah 14 siswa.", "kunci": "Salah"},
            ],
            "langkah": [
                "Frekuensi tertinggi adalah nilai 80 (8 siswa) → Benar.",
                "Siswa bernilai ≤ 70 = 3 + 5 = 8 dari 25 → (8/25) × 100% = 32% → Benar.",
                "Siswa bernilai ≥ 80 = 8 + 6 + 3 = 17 siswa, bukan 14 → Salah.",
            ],
        },
        {
            "type": "kategori",
            "stimulus": SVG_TAMAN_L,
            "tanya": "Amati kembali denah taman berbentuk huruf L. Tentukan Sesuai atau Tidak Sesuai untuk tiap pernyataan berikut.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Keliling seluruh taman adalah 58 m.", "kunci": "Sesuai"},
                {"teks": "Sisi tegak di sebelah kanan bagian atas memiliki panjang 6 m.", "kunci": "Tidak Sesuai"},
                {"teks": "Jika tiap m² ditanami 2 pot bunga, dibutuhkan 290 pot.", "kunci": "Sesuai"},
            ],
            "langkah": [
                "Sisi tegak kanan atas = 10 − 5 = 5 m, bukan 6 m → Tidak Sesuai.",
                "Keliling = 10 + 5 + 9 + 5 + 19 + 10 = 58 m → Sesuai.",
                "Luas 145 m² × 2 pot = 290 pot → Sesuai.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Seorang pelari mengelilingi lapangan persegi panjang berukuran 60 m × 40 m sebanyak 4 putaran penuh. Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Satu putaran penuh lapangan berjarak 200 m.", "kunci": "Benar"},
                {"teks": "Total jarak 4 putaran sama dengan 0,8 km.", "kunci": "Benar"},
                {"teks": "Jika kecepatannya 4 m/detik, ia menyelesaikan 4 putaran dalam 150 detik.", "kunci": "Salah"},
            ],
            "langkah": [
                "Keliling = 2 × (60 + 40) = 200 m → Benar.",
                "4 × 200 m = 800 m = 0,8 km → Benar.",
                "Waktu = 800 ÷ 4 = 200 detik, bukan 150 detik → Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Diketahui tiga bilangan pecahan: P = 3/4, Q = 0,72, dan R = 78%. Tentukan Benar atau Salah untuk perbandingan berikut.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Urutan dari yang terkecil ke terbesar adalah Q, P, R.", "kunci": "Benar"},
                {"teks": "Selisih antara R dan P adalah 0,03.", "kunci": "Benar"},
                {"teks": "P + Q hasilnya lebih kecil daripada 1,4.", "kunci": "Salah"},
            ],
            "langkah": [
                "P = 0,75; Q = 0,72; R = 0,78. Urutan naik: Q, P, R → Benar.",
                "R − P = 0,78 − 0,75 = 0,03 → Benar.",
                "P + Q = 0,75 + 0,72 = 1,47 > 1,4 → Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Sebuah tabung penyimpanan air memiliki jari-jari 7 cm dan tinggi 20 cm (π = 22/7). Tentukan Benar atau Salah.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Luas alas tabung tersebut adalah 154 cm².", "kunci": "Benar"},
                {"teks": "Volume penuh tabung lebih dari 3 liter.", "kunci": "Benar"},
                {"teks": "Luas selimut tabung kurang dari 800 cm².", "kunci": "Salah"},
            ],
            "langkah": [
                "Luas alas = (22/7) × 7 × 7 = 154 cm² → Benar.",
                "Volume = 154 × 20 = 3.080 cm³ = 3,08 liter > 3 liter → Benar.",
                "Luas selimut = 2 × (22/7) × 7 × 20 = 880 cm² > 800 cm² → Salah.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Perhatikan garis bilangan bulat dari −10 sampai 10. Tentukan Benar atau Salah untuk setiap pernyataan.",
            "labelKategori": ["Benar", "Salah"],
            "pernyataan": [
                {"teks": "Suhu −6 °C lebih hangat daripada suhu −9 °C.", "kunci": "Benar"},
                {"teks": "Jarak antara titik −4 dan titik 5 adalah 1 satuan.", "kunci": "Salah"},
                {"teks": "Bilangan yang letaknya 7 satuan ke kiri dari 3 adalah −4.", "kunci": "Benar"},
            ],
            "langkah": [
                "−6 > −9 sehingga −6 °C lebih hangat → Benar.",
                "Jarak antara −4 dan 5 adalah |5 − (−4)| = 9 satuan → Salah.",
                "3 − 7 = −4 → Benar.",
            ],
        },
        {
            "type": "kategori",
            "tanya": "Sebuah keran mampu mengisi bak berkapasitas 180 liter dalam 15 menit secara konstan. Tentukan Sesuai atau Tidak Sesuai.",
            "labelKategori": ["Sesuai", "Tidak Sesuai"],
            "pernyataan": [
                {"teks": "Debit keran tersebut adalah 12 liter/menit.", "kunci": "Sesuai"},
                {"teks": "Dalam waktu 25 menit, air yang mengalir mencapai 300 liter.", "kunci": "Sesuai"},
                {"teks": "Untuk mengisi bak 90 liter diperlukan waktu 10 menit.", "kunci": "Tidak Sesuai"},
            ],
            "langkah": [
                "Debit = 180 ÷ 15 = 12 liter/menit → Sesuai.",
                "Dalam 25 menit = 12 × 25 = 300 liter → Sesuai.",
                "90 ÷ 12 = 7,5 menit, bukan 10 menit → Tidak Sesuai.",
            ],
        },
    ]
    return {
        "id": "TKA-6-matematika",
        "kode": "TKA",
        "kelas": 6,
        "mapel": "matematika",
        "mapelLabel": "Matematika",
        "durasiMenit": 75,
        "deskripsi": "30 soal format resmi TKA Kemendikdasmen: 15 PG sederhana, 8 PGK MCMA, dan 7 PGK kategori dengan stimulus tabel serta diagram.",
        "soal": soal,
    }
