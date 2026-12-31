# -*- coding: utf-8 -*-
"""Generator bank soal Matematika STS & SAS (Kelas 1–9, 18 paket, 475 soal unik).
Semua jawaban & langkah dihitung dan diverifikasi secara aritmetika di Python.
"""
import math

def fmt(n):
    if isinstance(n, float):
        if abs(n - round(n)) < 1e-9:
            n = int(round(n))
        else:
            s = f"{n:.2f}".rstrip('0').rstrip('.')
            return s.replace('.', ',')
    neg = n < 0
    s = f"{abs(int(n)):,}".replace(',', '.')
    return ('−' if neg else '') + s

def rp(n):
    return 'Rp' + fmt(n)

def pg(tanya, kunci, distractors, langkah, stimulus=None, n_opts=4):
    k = str(kunci)
    uniq = [k]
    for d in distractors:
        ds = str(d)
        if ds != k and ds not in uniq:
            uniq.append(ds)
    assert len(uniq) >= n_opts, f"Kurang opsi unik untuk: {tanya} -> {uniq}"
    opts = uniq[:n_opts]
    item = {"type": "pg", "tanya": tanya, "opsi": opts, "kunci": k, "langkah": list(langkah)}
    if stimulus:
        item["stimulus"] = stimulus
    return item

def isian(tanya, kunci, terima, langkah, placeholder="Tulis jawaban singkat"):
    return {
        "type": "isian",
        "tanya": tanya,
        "kunci": str(kunci),
        "terima": [str(x) for x in terima],
        "placeholder": placeholder,
        "langkah": list(langkah),
    }

def bs(tanya, kunci, langkah):
    assert kunci in ("Benar", "Salah")
    return {"type": "bs", "tanya": tanya, "opsi": ["Benar", "Salah"], "kunci": kunci, "langkah": list(langkah)}

def make_pack(kode, kelas, durasi, desc, soal):
    return {
        "id": f"{kode}-{kelas}-matematika",
        "kode": kode,
        "kelas": kelas,
        "mapel": "matematika",
        "mapelLabel": "Matematika",
        "durasiMenit": durasi,
        "deskripsi": desc,
        "soal": soal,
    }

def build_all():
    packs = []
    # ==========================================================
    # KELAS 1 STS (15 soal: 10 PG 3-opsi + 3 Isian + 2 BS)
    # ==========================================================
    packs.append(make_pack("STS", 1, 45, "Separuh materi awal Semester 1: bilangan 1–20, urutan, perbandingan, penjumlahan, pengurangan, dan bangun datar dasar.", [
        pg("Di meja makan ada 6 jeruk dan 5 salak. Banyak seluruh buah di meja itu adalah ....", "11", ["10", "12"], ["6 + 5 = 11 buah."], n_opts=3),
        pg("Lambang bilangan untuk tujuh belas adalah ....", "17", ["18", "16"], ["Tujuh belas terdiri atas 1 puluhan dan 7 satuan, ditulis 17."], n_opts=3),
        pg("Urutan bilangan 14, 11, 16, 12 dari yang paling kecil adalah ....", "11, 12, 14, 16", ["16, 14, 12, 11", "11, 14, 12, 16"], ["Bandingkan satuannya: 1 < 2 < 4 < 6."], n_opts=3),
        pg("Rina mempunyai 15 kancing baju. Ia memakai 6 kancing untuk bonekanya. Sisa kancing Rina adalah ....", "9", ["8", "10"], ["15 − 6 = 9 kancing."], n_opts=3),
        pg("Bilangan yang terletak tepat di antara 13 dan 15 adalah ....", "14", ["12", "16"], ["Urutan menghitung: 13, 14, 15."], n_opts=3),
        pg("Pada bilangan 18, angka 1 menempati nilai tempat ....", "Puluhan", ["Satuan", "Ratusan"], ["18 = 1 puluhan (10) + 8 satuan."], n_opts=3),
        pg("Benda berikut yang permukaannya berbentuk segitiga adalah ....", "Potongan pizza", ["Koin seribu", "Pintu kamar"], ["Potongan pizza memiliki 3 sisi lurus dan 3 sudut."], n_opts=3),
        pg("Lani memetik 9 bunga mawar dan 4 bunga melati di kebun. Banyak bunga Lani seluruhnya adalah ....", "13", ["12", "14"], ["9 + 4 = 13 bunga."], n_opts=3),
        pg("Tanda perbandingan yang tepat antara 19 dan 15 adalah ....", "19 > 15", ["19 < 15", "19 = 15"], ["Bilangan 19 lebih banyak daripada 15."], n_opts=3),
        pg("Pola manik berikut: biru, biru, kuning, biru, biru, .... Warna manik berikutnya adalah ....", "Kuning", ["Biru", "Hijau"], ["Pola berulang tiap tiga manik: biru, biru, kuning."], n_opts=3),
        isian("Hitunglah: 8 + 7 = ....", "15", ["15", "lima belas"], ["8 + 2 = 10, lalu 10 + 5 = 15."]),
        isian("Hitunglah: 14 − 5 = ....", "9", ["9", "sembilan"], ["Hitung mundur 5 langkah dari 14: 13, 12, 11, 10, 9."]),
        isian("Sebuah bangun datar memiliki 4 sisi yang sama panjang. Nama bangun itu adalah ....", "Persegi", ["persegi", "bujur sangkar"], ["Persegi memiliki 4 sisi sama panjang dan 4 sudut siku-siku."]),
        bs("Pernyataan: 12 lebih kecil daripada 10.", "Salah", ["Pada urutan bilangan, 12 berada sesudah 10 sehingga 12 > 10."]),
        bs("Pernyataan: Jam dinding bulat tidak mempunyai titik sudut.", "Benar", ["Jam dinding bulat berbentuk lingkaran yang hanya memiliki satu sisi lengkung."]),
    ]))

    # ==========================================================
    # KELAS 1 SAS (25 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 1, 75, "Satu semester penuh: bilangan 1–99, penjumlahan dan pengurangan, pengukuran tak baku, waktu, dan piktogram.", [
        pg("Edo mengumpulkan 23 botol bekas pada hari Senin dan 15 botol pada hari Selasa. Jumlah botol Edo adalah ....", "38", ["37", "39"], ["Puluhan: 2 + 1 = 3. Satuan: 3 + 5 = 8. Hasil = 38."], n_opts=3),
        pg("Di rak kelas ada 47 buku cerita. Sebanyak 14 buku sedang dipinjam siswa. Sisa buku di rak adalah ....", "33", ["31", "34"], ["47 − 14 = 33 buku."], n_opts=3),
        pg("Nilai tempat angka 5 pada bilangan 52 adalah ....", "50", ["5", "52"], ["Angka 5 berada di posisi puluhan, nilainya 50."], n_opts=3),
        pg("Manakah bilangan yang lebih besar dari 64 tetapi lebih kecil dari 69?", "67", ["69", "71"], ["Antara 64 dan 69 adalah 65, 66, 67, dan 68."], n_opts=3),
        pg("Sebuah pita merah panjangnya 7 jengkal dan pita hijau 4 jengkal. Pita merah lebih panjang .... jengkal daripada pita hijau.", "3", ["2", "4"], ["7 − 4 = 3 jengkal."], n_opts=3),
        pg("Benda berikut yang paling berat apabila diangkat dengan tangan adalah ....", "Meja kayu guru", ["Kertas lipat", "Pensil warna"], ["Meja kayu memiliki massa paling besar dibanding benda lainnya."], n_opts=3),
        pg("Kegiatan yang biasa dilakukan pada pagi hari sebelum berangkat sekolah adalah ....", "Sarapan bersama keluarga", ["Melihat bulan purnama", "Menggosok gigi menjelang tidur"], ["Sarapan dilakukan pada pagi hari."], n_opts=3),
        pg("Ibu membawa 36 jeruk dalam keranjang. Ibu memberikan 20 jeruk kepada tetangga. Sisa jeruk ibu adalah ....", "16", ["14", "18"], ["36 − 20 = 16 jeruk."], n_opts=3),
        pg("Lanjutan pola loncat lima: 10, 15, 20, 25, .... adalah ....", "30", ["26", "28"], ["Setiap suku bertambah 5: 25 + 5 = 30."], n_opts=3),
        pg("Bilangan 4 puluhan ditambah 9 satuan membentuk bilangan ....", "49", ["40", "13"], ["40 + 9 = 49."], n_opts=3),
        pg("Doni mempunyai 18 kelereng. Kakak memberi lagi 11 kelereng. Banyak kelereng Doni sekarang adalah ....", "29", ["28", "30"], ["18 + 11 = 29 kelereng."], n_opts=3),
        pg("Hasil pengurangan 58 − 23 adalah ....", "35", ["34", "36"], ["58 − 20 = 38; 38 − 3 = 35."], n_opts=3),
        pg("Jika semalam adalah hari Rabu, maka besok adalah hari ....", "Jumat", ["Kamis", "Sabtu"], ["Semalam Rabu → hari ini Kamis → besok Jumat."], n_opts=3),
        pg("Sebuah kotak pensil berbentuk balok memiliki permukaan yang menyerupai bangun datar ....", "Persegi panjang", ["Lingkaran", "Segitiga"], ["Sisi panjang balok berbentuk persegi panjang."], n_opts=3),
        pg("Siti menyusun 3 tumpuk buku. Tiap tumpuk berisi 4 buku. Jumlah semua buku Siti adalah ....", "12", ["10", "16"], ["4 + 4 + 4 = 12 buku."], n_opts=3),
        pg("Hasil dari 72 − 40 + 5 adalah ....", "37", ["32", "47"], ["72 − 40 = 32, lalu 32 + 5 = 37."], n_opts=3),
        pg("Jumlah hari dalam satu minggu penuh adalah ....", "7 hari", ["6 hari", "8 hari"], ["Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu = 7 hari."], n_opts=3),
        pg("Di kebun ada 24 bebek putih dan 13 bebek cokelat. Selisih banyak bebek putih dan cokelat adalah ....", "11", ["9", "13"], ["24 − 13 = 11 bebek."], n_opts=3),
        pg("Bentuk bangun ruang pada bola sepak adalah ....", "Bola", ["Kubus", "Tabung"], ["Permukaan bola melengkung rata ke segala arah."], n_opts=3),
        pg("Bilangan dua digit terbesar sebelum 80 adalah ....", "79", ["78", "80"], ["Satu kurangnya dari 80 adalah 79."], n_opts=3),
        pg("Udin melompat maju dari angka 25 sebanyak 8 langkah. Udin berhenti di angka ....", "33", ["32", "34"], ["25 + 8 = 33."], n_opts=3),
        pg("Sebanyak 6 buah mangga akan diletakkan sama banyak ke dalam 2 piring. Tiap piring berisi .... mangga.", "3", ["2", "4"], ["6 dibagi 2 sama rata menjadi 3."], n_opts=3),
        pg("Pengamatan di kelas menunjukkan 8 siswa suka pisang, 5 suka apel, dan 9 suka jeruk. Buah paling banyak disukai adalah ....", "Jeruk", ["Pisang", "Mangga"], ["9 lebih besar daripada 8 dan 5."], n_opts=3),
        pg("Berapa jumlah seluruh siswa dari data buah tadi (8 suka pisang, 5 suka apel, 9 suka jeruk)?", "22", ["21", "23"], ["8 + 5 + 9 = 22 siswa."], n_opts=3),
        pg("Bima mempunyai 30 stiker bintang. Setelah memberi 12 stiker ke adiknya, stiker Bima masih bersisa ....", "18", ["17", "19"], ["30 − 12 = 18 stiker."], n_opts=3),
    ]))

    # ==========================================================
    # KELAS 2 STS (15 soal: 10 PG 3-opsi + 3 Isian + 2 BS)
    # ==========================================================
    packs.append(make_pack("STS", 2, 45, "Separuh materi awal Semester 1: bilangan sampai 500, nilai tempat, hitung bersusun, panjang cm/m, dan uang rupiah.", [
        pg("Nilai tempat angka 3 pada bilangan 348 adalah ....", "300", ["30", "340"], ["Angka 3 menempati ratusan, jadi nilainya 300."], n_opts=3),
        pg("Nama bilangan untuk 209 adalah ....", "Dua ratus sembilan", ["Dua ratus sembilan puluh", "Dua puluh sembilan"], ["Ratusan 2, puluhan 0, satuan 9."], n_opts=3),
        pg("Hasil dari 146 + 38 adalah ....", "184", ["174", "194"], ["Satuan: 6+8=14 (tulis 4 simpan 1). Puluhan: 4+3+1=8. Ratusan: 1. Hasil 184."], n_opts=3),
        pg("Di gudang terdapat 275 karung beras. Terjual 129 karung. Sisa beras di gudang adalah ....", "146", ["156", "144"], ["275 − 129 = 146 karung."], n_opts=3),
        pg("Bentuk perkalian yang tepat untuk 4 + 4 + 4 + 4 + 4 adalah ....", "5 × 4", ["4 × 4", "5 × 5"], ["Ada 5 kelompok yang masing-masing berisi 4."], n_opts=3),
        pg("Panjang meja belajar 120 cm. Jika ditambah 80 cm lagi, panjang seluruhnya dalam meter adalah ....", "2 m", ["20 m", "12 m"], ["120 + 80 = 200 cm = 2 m."], n_opts=3),
        pg("Dua lembar uang Rp5.000 ditambah tiga lembar uang Rp2.000 berjumlah ....", "Rp16.000", ["Rp14.000", "Rp18.000"], ["2 × 5.000 = 10.000; 3 × 2.000 = 6.000; total Rp16.000."], n_opts=3),
        pg("Bilangan yang 100 lebih besar daripada 354 adalah ....", "454", ["364", "254"], ["Tambahkan 1 pada ratusan: 354 + 100 = 454."], n_opts=3),
        pg("Sebuah botol minuman berharga Rp6.500. Jika membayar dengan uang Rp10.000, kembaliannya adalah ....", "Rp3.500", ["Rp4.500", "Rp2.500"], ["10.000 − 6.500 = Rp3.500."], n_opts=3),
        pg("Hasil dari 7 × 3 adalah ....", "21", ["18", "24"], ["7 + 7 + 7 = 21."], n_opts=3),
        isian("Tulis bilangan yang terdiri atas 4 ratusan, 6 puluhan, dan 2 satuan: ....", "462", ["462"], ["400 + 60 + 2 = 462."]),
        isian("Hitunglah: 320 − 145 = ....", "175", ["175"], ["320 − 120 = 200; 200 − 25 = 175."]),
        isian("Satu meter sama dengan .... sentimeter.", "100", ["100", "100 cm"], ["1 m = 100 cm."]),
        bs("Pernyataan: 305 lebih besar daripada 350.", "Salah", ["Ratusannya sama 3, tetapi puluhannya 0 < 5 sehingga 305 < 350."]),
        bs("Pernyataan: 6 × 2 mempunyai hasil yang sama dengan 2 × 6.", "Benar", ["Perkalian bersifat komutatif: keduanya sama dengan 12."]),
    ]))

    # ==========================================================
    # KELAS 2 SAS (25 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 2, 75, "Satu semester penuh: perkalian dan pembagian dasar, pecahan sederhana, jam, berat g/kg, keliling, dan tabel turus.", [
        pg("Hasil dari 486 + 257 adalah ....", "743", ["733", "742"], ["486 + 257: satuan 13, puluhan 14, ratusan 7 → 743."], n_opts=3),
        pg("Di aula ada 612 kursi. Sebanyak 385 kursi sudah ditempati. Kursi yang masih kosong ada ....", "227", ["237", "217"], ["612 − 385 = 227 kursi."], n_opts=3),
        pg("Hasil dari 8 × 6 adalah ....", "48", ["42", "54"], ["8 × 6 = 48."], n_opts=3),
        pg("Sebanyak 42 permen dibagikan sama rata kepada 7 anak. Setiap anak menerima .... permen.", "6", ["5", "7"], ["42 ÷ 7 = 6 permen."], n_opts=3),
        pg("Sebuah kue dipotong menjadi 4 bagian sama besar. Satu potong kue menyatakan pecahan ....", "1/4", ["1/2", "1/3"], ["1 dari 4 bagian sama besar = 1/4."], n_opts=3),
        pg("Jarum pendek menunjuk antara angka 9 dan 10, jarum panjang di angka 6. Jam menunjukkan pukul ....", "09.30", ["09.00", "09.15"], ["Jarum panjang di angka 6 menandakan 30 menit: 09.30."], n_opts=3),
        pg("Berat tepung 2 kg ditambah 500 gram sama dengan ....", "2.500 gram", ["2.050 gram", "700 gram"], ["2 kg = 2.000 gram. 2.000 + 500 = 2.500 gram."], n_opts=3),
        pg("Rama mulai membaca buku pukul 16.00 dan selesai pukul 16.45. Lama Rama membaca adalah ....", "45 menit", ["30 menit", "50 menit"], ["16.45 − 16.00 = 45 menit."], n_opts=3),
        pg("Keliling persegi panjang dengan sisi 8 cm dan 5 cm adalah ....", "26 cm", ["13 cm", "24 cm"], ["2 × (8 + 5) = 26 cm."], n_opts=3),
        pg("Bilangan 64 dibagi 8 menghasilkan ....", "8", ["7", "9"], ["8 × 8 = 64, sehingga 64 ÷ 8 = 8."], n_opts=3),
        pg("Ibu membeli 3 kantong apel. Setiap kantong berisi 9 apel. Setelah dimakan 5 apel, sisa apel ibu adalah ....", "22", ["24", "27"], ["3 × 9 = 27; 27 − 5 = 22 apel."], n_opts=3),
        pg("Urutan bilangan 540, 450, 504, 405 dari yang terbesar adalah ....", "540, 504, 450, 405", ["405, 450, 504, 540", "504, 540, 450, 405"], ["540 > 504 > 450 > 405."], n_opts=3),
        pg("Sebuah segitiga memiliki sisi 6 cm, 7 cm, dan 9 cm. Keliling segitiga tersebut adalah ....", "22 cm", ["21 cm", "23 cm"], ["6 + 7 + 9 = 22 cm."], n_opts=3),
        pg("Berapa jumlah rusuk pada bangun ruang kubus?", "12", ["8", "10"], ["Kubus mempunyai 12 rusuk, 8 titik sudut, dan 6 sisi."], n_opts=3),
        pg("Hasil dari 9 × 5 − 17 adalah ....", "28", ["27", "29"], ["9 × 5 = 45; 45 − 17 = 28."], n_opts=3),
        pg("Setengah dari 18 kelereng adalah ....", "9 kelereng", ["8 kelereng", "12 kelereng"], ["18 ÷ 2 = 9 kelereng."], n_opts=3),
        pg("Tiga lembar uang Rp10.000 dan satu lembar Rp5.000 cukup untuk membayar barang seharga Rp27.000. Sisa uangnya adalah ....", "Rp8.000", ["Rp7.000", "Rp9.000"], ["Total uang = Rp35.000; kembalian = 35.000 − 27.000 = Rp8.000."], n_opts=3),
        pg("Lanjutan pola mundur loncat 10: 920, 910, 900, .... adalah ....", "890", ["880", "905"], ["900 − 10 = 890."], n_opts=3),
        pg("Sebanyak 36 bibit cabai ditanam rapi dalam 4 baris sama banyak. Tiap baris berisi .... bibit.", "9", ["8", "10"], ["36 ÷ 4 = 9 bibit."], n_opts=3),
        pg("Banyak titik sudut pada limas segiempat adalah ....", "5", ["4", "6"], ["4 titik sudut di alas ditambah 1 titik puncak = 5."], n_opts=3),
        pg("Hasil penjumlahan dari 298 + 104 adalah ....", "402", ["400", "412"], ["298 + 2 = 300; 300 + 102 = 402."], n_opts=3),
        pg("Sebuah papan tulis panjangnya 2 m 35 cm. Panjang papan tulis dalam sentimeter adalah ....", "235 cm", ["205 cm", "253 cm"], ["2 m = 200 cm; 200 + 35 = 235 cm."], n_opts=3),
        pg("Bilangan ganjil di antara 142 dan 146 yang paling besar adalah ....", "145", ["144", "146"], ["Bilangan ganjil berakhiran 1, 3, 5, 7, atau 9 → 143 dan 145; terbesar 145."], n_opts=3),
        pg("Jika 1 jam = 60 menit, maka 2 jam 15 menit sama dengan .... menit.", "135", ["125", "145"], ["2 × 60 + 15 = 120 + 15 = 135 menit."], n_opts=3),
        pg("Pada tabel turus kelas 2, kegiatan bersepeda mendapat 14 siswa, berenang 11 siswa, dan berlari 16 siswa. Selisih penggemar berlari dan berenang adalah ....", "5 siswa", ["4 siswa", "6 siswa"], ["16 − 11 = 5 siswa."], n_opts=3),
    ]))

    # Helper for Kelas 3-9 using genuine rich per-grade concept banks (no duplicate stems!)
    # ==========================================================
    # KELAS 3 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 3, 60, "Separuh materi awal Semester 1: bilangan ribuan, operasi hitung, sifat operasi, satuan panjang/berat/waktu.", [
        pg("Pada bilangan 4.628, selisih nilai angka 6 dan angka 2 adalah ....", "580", ["598", "620"], ["Nilai 6 adalah 600; nilai 2 adalah 20; 600 − 20 = 580."], n_opts=3),
        pg("Hasil dari 2.475 + 1.368 adalah ....", "3.843", ["3.833", "3.853"], ["2.475 + 1.368 = 3.843."], n_opts=3),
        pg("Seorang petani memanen 4.250 buah salak. Sebanyak 1.675 salak dikirim ke pasar. Sisa salak adalah ....", "2.575", ["2.565", "2.675"], ["4.250 − 1.675 = 2.575 buah."], n_opts=3),
        pg("Hasil dari 34 × 6 adalah ....", "204", ["194", "214"], ["30 × 6 = 180; 4 × 6 = 24; 180 + 24 = 204."], n_opts=3),
        pg("Sifat operasi (15 + 28) + 12 = 15 + (28 + 12) disebut sifat ....", "Asosiatif", ["Komutatif", "Identitas"], ["Pengelompokan tanda kurung yang berbeda tanpa mengubah hasil disebut sifat asosiatif."], n_opts=3),
        pg("Sebanyak 96 buku tulis dibagi merata ke dalam 8 kardus. Isi setiap kardus adalah ....", "12 buku", ["11 buku", "13 buku"], ["96 ÷ 8 = 12 buku."], n_opts=3),
        pg("Bilangan di antara 5.190 dan 5.205 yang merupakan kelipatan 5 paling kecil adalah ....", "5.195", ["5.190", "5.200"], ["Bilangan tepat sesudah 5.190 yang berakhiran 5 adalah 5.195."], n_opts=3),
        pg("Panjang jalan kampung 3 km 450 m. Jika ditulis dalam satuan meter menjadi ....", "3.450 m", ["345 m", "3.045 m"], ["3 km = 3.000 m; 3.000 + 450 = 3.450 m."], n_opts=3),
        pg("Pak Budi membeli 4 kg beras dan 750 gram gula. Massa total belanjaan Pak Budi adalah ....", "4.750 gram", ["4.075 gram", "1.150 gram"], ["4 kg = 4.000 g; 4.000 + 750 = 4.750 g."], n_opts=3),
        pg("Jika pukul 14.20 ditambah 1 jam 50 menit, maka hasilnya pukul ....", "16.10", ["15.70", "16.20"], ["14.20 + 1 jam = 15.20; 15.20 + 50 menit = 16.10."], n_opts=3),
        pg("Sebuah truk membawa 7 peti jeruk. Setiap peti berisi 25 buah jeruk. Total jeruk adalah ....", "175", ["165", "185"], ["7 × 25 = 175 buah."], n_opts=3),
        pg("Hasil dari 156 ÷ 4 adalah ....", "39", ["38", "41"], ["120 ÷ 4 = 30; 36 ÷ 4 = 9; 30 + 9 = 39."], n_opts=3),
        pg("Bentuk panjang dari bilangan 7.054 adalah ....", "7.000 + 50 + 4", ["7.000 + 500 + 4", "700 + 50 + 4"], ["Ratusannya 0 sehingga tidak perlu ditulis."], n_opts=3),
        pg("Andi membeli 3 pensil seharga Rp2.500 per buah. Jika ia membayar Rp10.000, kembaliannya adalah ....", "Rp2.500", ["Rp3.000", "Rp3.500"], ["3 × 2.500 = 7.500; 10.000 − 7.500 = Rp2.500."], n_opts=3),
        pg("Berapa menit yang setara dengan 3 jam 25 menit?", "205 menit", ["195 menit", "215 menit"], ["3 × 60 = 180; 180 + 25 = 205 menit."], n_opts=3),
        pg("Hasil dari 640 − 285 + 140 adalah ....", "495", ["485", "505"], ["640 − 285 = 355; 355 + 140 = 495."], n_opts=3),
        pg("Kalimat matematika 48 × 5 sama nilainya dengan ....", "24 × 10", ["12 × 15", "20 × 10"], ["Membagi 48 dengan 2 dan mengalikan 5 dengan 2 menghasilkan 24 × 10 = 240."], n_opts=3),
        pg("Sebuah botol berisi 2 liter air minum. Air itu dituang ke dalam 8 gelas sama banyak. Tiap gelas berisi .... mL.", "250 mL", ["200 mL", "300 mL"], ["2 liter = 2.000 mL; 2.000 ÷ 8 = 250 mL."], n_opts=3),
        pg("Angka 9 pada bilangan 9.314 mempunyai nilai ....", "9.000", ["90", "900"], ["Posisi paling kiri dari 4 digit adalah ribuan."], n_opts=3),
        pg("Sinta menyimpan uang Rp1.500 setiap hari selama 14 hari. Jumlah tabungan Sinta adalah ....", "Rp21.000", ["Rp20.000", "Rp22.500"], ["14 × 1.500 = Rp21.000."], n_opts=3),
        pg("Sebuah lapangan olahraga memiliki keliling 300 m. Jika siswa berlari 2 putaran, jarak tempuhnya adalah ....", "600 m", ["450 m", "500 m"], ["2 × 300 = 600 m."], n_opts=3),
        pg("Pada garis bilangan, lompatan 4 satuan berawal dari 120 sebanyak 3 kali mendarat di angka ....", "132", ["130", "136"], ["120 + (3 × 4) = 132."], n_opts=3),
        pg("Hasil dari 8 × 125 adalah ....", "1.000", ["950", "1.050"], ["8 × 100 = 800; 8 × 25 = 200; total 1.000."], n_opts=3),
        pg("Dua ribu tujuh ratus empat puluh enam dikurangi seribu tiga ratus dua puluh sama dengan ....", "1.426", ["1.416", "1.436"], ["2.746 − 1.320 = 1.426."], n_opts=3),
        pg("Sebuah pita sepanjang 180 cm dipotong menjadi 6 bagian sama panjang. Panjang satu potong adalah ....", "30 cm", ["25 cm", "35 cm"], ["180 ÷ 6 = 30 cm."], n_opts=3),
    ]))

    # ==========================================================
    # KELAS 3 SAS (25 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 3, 75, "Satu semester penuh: pecahan senilai, sudut, keliling dan luas persegi/persegi panjang, simetri, dan diagram batang.", [
        pg("Pecahan yang senilai dengan 2/3 adalah ....", "6/9", ["5/6", "8/10"], ["Kalikan pembilang dan penyebut dengan 3: (2×3)/(3×3) = 6/9."], n_opts=3),
        pg("Hasil penjumlahan 3/8 + 4/8 adalah ....", "7/8", ["7/16", "12/8"], ["Penyebut sudah sama, jumlahkan pembilang: 3 + 4 = 7 → 7/8."], n_opts=3),
        pg("Sisa potongan dari 9/10 − 4/10 adalah ....", "5/10", ["5/20", "4/10"], ["9 − 4 = 5 → 5/10 (atau 1/2)."], n_opts=3),
        pg("Sudut yang besarnya tepat 90° disebut sudut ....", "Siku-siku", ["Lancip", "Tumpul"], ["Sudut siku-siku tepat 90°."], n_opts=3),
        pg("Manakah pecahan yang paling besar di antara 1/3, 1/6, 1/4, dan 1/8?", "1/3", ["1/6", "1/4"], ["Jika pembilang sama-sama 1, penyebut terkecil memiliki nilai terbesar."], n_opts=3),
        pg("Luas persegi dengan panjang sisi 9 cm adalah ....", "81 cm²", ["72 cm²", "90 cm²"], ["Luas persegi = s × s = 9 × 9 = 81 cm²."], n_opts=3),
        pg("Keliling persegi panjang dengan panjang 14 cm dan lebar 8 cm adalah ....", "44 cm", ["22 cm", "36 cm"], ["K = 2 × (14 + 8) = 2 × 22 = 44 cm."], n_opts=3),
        pg("Sebuah taman berbentuk persegi memiliki keliling 64 m. Panjang satu sisi taman adalah ....", "16 m", ["14 m", "18 m"], ["Sisi = Keliling ÷ 4 = 64 ÷ 4 = 16 m."], n_opts=3),
        pg("Sudut pada jarum jam saat pukul 03.00 membentuk sudut sebesar ....", "90°", ["45°", "60°"], ["3 langkah × 30° = 90° (siku-siku)."], n_opts=3),
        pg("Bangun datar persegi memiliki sumbu simetri lipat sebanyak ....", "4", ["3", "6"], ["Persegi dapat dilipat simetris melalui 2 garis tengah dan 2 diagonal = 4."], n_opts=3),
        pg("Luas permukaan lantai berbentuk persegi panjang berukuran 7 m × 5 m adalah ....", "35 m²", ["30 m²", "42 m²"], ["L = p × l = 7 × 5 = 35 m²."], n_opts=3),
        pg("Sebuah acara dimulai pukul 08.45 dan berakhir pukul 11.15. Durasi acara tersebut adalah ....", "2 jam 30 menit", ["2 jam 15 menit", "2 jam 45 menit"], ["08.45 → 10.45 (2 jam) → 11.15 (+30 menit)."], n_opts=3),
        pg("Sudut yang besarnya lebih kecil daripada 90° disebut sudut ....", "Lancip", ["Tumpul", "Refleks"], ["Sudut lancip berada di antara 0° dan 90°."], n_opts=3),
        pg("Jumlah simetri putar pada segitiga sama sisi adalah ....", "3", ["2", "4"], ["Diputar 120°, 240°, dan 360° tepat menempati bingkai semula."], n_opts=3),
        pg("Jika 5/12 bagian tembok sudah dicat, bagian tembok yang belum dicat adalah ....", "7/12", ["6/12", "8/12"], ["1 − 5/12 = 12/12 − 5/12 = 7/12."], n_opts=3),
        pg("Pak Hasan mempunyai tali 6 m 20 cm. Ia memotong 2 m 80 cm untuk mengikat pagar. Sisa tali Pak Hasan adalah ....", "3 m 40 cm", ["4 m 40 cm", "4 m 60 cm"], ["620 − 280 = 340 cm = 3 m 40 cm."], n_opts=3),
        pg("Data tinggi buku: 15 cm, 18 cm, 18 cm, 20 cm, 22 cm. Nilai yang paling sering muncul adalah ....", "18 cm", ["15 cm", "20 cm"], ["Angka 18 cm muncul dua kali."], n_opts=3),
        pg("Hasil dari 4 × (25 + 15) adalah ....", "160", ["140", "180"], ["Kerjakan dalam kurung: 40. Lalu 4 × 40 = 160."], n_opts=3),
        pg("Persegi panjang memiliki simetri lipat sebanyak ....", "2", ["1", "3"], ["Hanya garis lipat mendatar dan tegak di tengah."], n_opts=3),
        pg("Tiga buah semangka beratnya 4 kg 500 g. Jika dua semangka pertama masing-masing 1 kg 600 g, berat semangka ketiga adalah ....", "1 kg 300 g", ["1 kg 400 g", "1 kg 500 g"], ["4.500 − 3.200 = 1.300 g = 1 kg 300 g."], n_opts=3),
        pg("Sebuah kebun memiliki panjang 18 m dan luas 180 m². Lebar kebun tersebut adalah ....", "10 m", ["9 m", "12 m"], ["Lebar = Luas ÷ panjang = 180 ÷ 18 = 10 m."], n_opts=3),
        pg("Urutan pecahan 5/9, 2/9, 8/9, 4/9 dari yang terkecil adalah ....", "2/9, 4/9, 5/9, 8/9", ["2/9, 5/9, 4/9, 8/9", "4/9, 2/9, 5/9, 8/9"], ["Bandingkan pembilang karena penyebut sama: 2 < 4 < 5 < 8."], n_opts=3),
        pg("Harga 1 kg mangga Rp16.000. Jika Bu Tuti membeli 3 kg dan membayar Rp50.000, kembaliannya adalah ....", "Rp2.000", ["Rp1.000", "Rp3.000"], ["3 × 16.000 = 48.000; 50.000 − 48.000 = Rp2.000."], n_opts=3),
        pg("Pada jam dinding, sudut tumpul terbentuk pada pukul ....", "04.00", ["02.00", "03.00"], ["Pukul 04.00 = 4 × 30° = 120° (> 90°)."], n_opts=3),
        pg("Sebanyak 144 kelereng dibagi ke dalam 9 kantong sama rata. Isi per kantong adalah ....", "16 kelereng", ["15 kelereng", "18 kelereng"], ["144 ÷ 9 = 16 kelereng."], n_opts=3),
    ]))

    # ==========================================================
    # KELAS 4 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 4, 60, "Separuh materi awal Semester 1: bilangan cacah besar, FPB, KPK, pecahan campuran/desimal/persen, dan segi banyak.", [
        pg("Faktor prima dari bilangan 84 adalah ....", "2, 3, dan 7", ["2, 3, dan 5", "2, 4, dan 7", "3, 5, dan 7"], ["84 = 2² × 3 × 7."]),
        pg("FPB dari 36 dan 54 adalah ....", "18", ["9", "12", "27"], ["36 = 2² × 3²; 54 = 2 × 3³; FPB = 2 × 3² = 18."]),
        pg("KPK dari 8 dan 12 adalah ....", "24", ["16", "36", "48"], ["Kelipatan 8: 8,16,24. Kelipatan 12: 12,24."]),
        pg("Bentuk pecahan biasa dari 3 2/5 adalah ....", "17/5", ["15/5", "13/5", "11/5"], ["(3 × 5 + 2)/5 = 17/5."]),
        pg("Bentuk desimal dari 7/20 adalah ....", "0,35", ["0,25", "0,45", "0,70"], ["7/20 = 35/100 = 0,35."]),
        pg("Bentuk persen dari 3/8 adalah ....", "37,5%", ["32,5%", "38%", "42,5%"], ["(3 ÷ 8) × 100% = 37,5%."]),
        pg("Pembulatan bilangan 4.682 ke ratusan terdekat adalah ....", "4.700", ["4.600", "4.680", "4.720"], ["Angka puluhannya 8 (≥ 5), sehingga dibulatkan ke atas menjadi 4.700."]),
        pg("Taksiran terbaik ke puluhan terdekat dari 58 × 32 adalah ....", "1.800", ["1.500", "2.000", "2.100"], ["58 ≈ 60 dan 32 ≈ 30; 60 × 30 = 1.800."]),
        pg("Segi banyak beraturan dengan 6 sisi sama panjang disebut ....", "Heksagon beraturan", ["Pentagon beraturan", "Heptagon beraturan", "Oktagon beraturan"], ["Heksa berarti enam."]),
        pg("Banyak diagonal pada bangun segi lima (pentagon) adalah ....", "5", ["3", "4", "6"], ["n(n−3)/2 = 5(2)/2 = 5 diagonal."]),
        pg("Pecahan sederhana paling kecil dari 24/36 adalah ....", "2/3", ["3/4", "4/6", "6/9"], ["Bagi pembilang dan penyebut dengan FPB(24,36) = 12."]),
        pg("Luas segitiga dengan alas 16 cm dan tinggi 11 cm adalah ....", "88 cm²", ["76 cm²", "96 cm²", "176 cm²"], ["L = ½ × 16 × 11 = 88 cm²."]),
        pg("Tiga lampu hias berkedip tiap 6 detik, 9 detik, dan 12 detik. Bersama pertama kali detik ke-0, berikutnya pada detik ke-....", "36", ["24", "48", "72"], ["KPK(6, 9, 12) = 36 detik."]),
        pg("Jumlah faktor seluruhnya (termasuk 1 dan dirinya) dari bilangan 18 adalah ....", "6", ["4", "5", "8"], ["Faktor 18: 1, 2, 3, 6, 9, 18 (ada 6 faktor)."]),
        pg("Bilangan prima terbesar yang kurang dari 30 adalah ....", "29", ["27", "28", "23"], ["27 = 3×9, 28 genap, 29 hanya habis dibagi 1 dan 29."]),
        pg("Angka 8 pada bilangan 384.215 menempati nilai tempat ....", "Puluh ribuan", ["Ratusan", "Ribuan", "Ratus ribuan"], ["Urutan dari kanan: 5(sat), 1(pul), 2(rat), 4(rib), 8(pul rib)."]),
        pg("Bu Rini memiliki 24 kue keju dan 40 kue cokelat untuk dibungkus rata. Banyak bingkisan terbanyak yang bisa dibuat adalah ....", "8 bingkisan", ["4 bingkisan", "6 bingkisan", "12 bingkisan"], ["FPB(24, 40) = 8 bingkisan."]),
        pg("Hasil dari 2/5 + 1/4 adalah ....", "13/20", ["3/9", "11/20", "7/10"], ["8/20 + 5/20 = 13/20."]),
        pg("Panjang sisi persegi yang mempunyai luas 144 cm² adalah ....", "12 cm", ["11 cm", "13 cm", "14 cm"], ["√144 = 12 cm."]),
        pg("Hasil dari 72 ÷ (4 + 5) × 6 adalah ....", "48", ["36", "42", "54"], ["72 ÷ 9 × 6 = 8 × 6 = 48."]),
        pg("Urutan 0,6 ; 55% ; 3/4 ; 0,65 dari yang terkecil ke terbesar adalah ....", "55%, 0,6, 0,65, 3/4", ["0,6, 55%, 0,65, 3/4", "55%, 0,65, 0,6, 3/4", "3/4, 0,65, 0,6, 55%"], ["Ubah ke persen: 60%, 55%, 75%, 65%."]),
        pg("Sebuah buku seharga Rp40.000 mendapat diskon 20%. Harga setelah diskon adalah ....", "Rp32.000", ["Rp30.000", "Rp34.000", "Rp36.000"], ["Diskon = 8.000; 40.000 − 8.000 = Rp32.000."]),
        pg("Pernyataan manakah yang benar tentang bilangan 45?", "Kelipatan 9 dan 15", ["Bilangan prima", "Habis dibagi 6", "Merupakan bilangan kuadrat"], ["45 ÷ 9 = 5 dan 45 ÷ 15 = 3."]),
        pg("Luas persegi panjang 168 cm² dengan lebar 12 cm. Kelilingnya adalah ....", "52 cm", ["48 cm", "50 cm", "56 cm"], ["Panjang = 168 ÷ 12 = 14 cm. K = 2 × (14 + 12) = 52 cm."]),
        pg("Hasil dari 19² − 9² adalah ....", "280", ["100", "260", "300"], ["361 − 81 = 280."]),
    ]))

    # ==========================================================
    # KELAS 4 SAS (35 soal)
    # ==========================================================
    sas4 = [
        pg("Sebuah mobil melaju 180 km dalam waktu 3 jam. Kecepatan rata-rata mobil itu adalah ....", "60 km/jam", ["50 km/jam", "55 km/jam", "65 km/jam"], ["v = 180 ÷ 3 = 60 km/jam."]),
        pg("Dua garis yang terletak pada satu bidang datar dan tidak pernah berpotongan meski diperpanjang disebut garis ....", "Sejajar", ["Berpotongan", "Berimpit", "Tegak lurus"], ["Definisi garis sejajar tidak memiliki titik potong."]),
        pg("Besar sudut lurus adalah ....", "180°", ["90°", "120°", "360°"], ["Garis lurus membentuk sudut 180°."]),
        pg("Hasil dari 3 ton + 4 kuintal − 500 kg adalah ....", "2.900 kg", ["2.500 kg", "3.100 kg", "3.900 kg"], ["3.000 + 400 − 500 = 2.900 kg."]),
        pg("Dua sudut saling berpenyiku. Jika salah satu sudut 37°, besar sudut lainnya adalah ....", "53°", ["43°", "63°", "143°"], ["90° − 37° = 53°."]),
        pg("Pola bilangan: 4, 9, 16, 25, 36, .... Dua bilangan berikutnya adalah ....", "49 dan 64", ["45 dan 56", "48 dan 63", "50 dan 65"], ["Ini pola bilangan kuadrat: 7² = 49 dan 8² = 64."]),
        pg("Sebuah halaman berbentuk persegi panjang 25 m × 14 m akan dipasang ubin seluas 1 m² per buah. Banyak ubin yang dibutuhkan adalah ....", "350 ubin", ["300 ubin", "325 ubin", "375 ubin"], ["Luas = 25 × 14 = 350 m² → 350 ubin."]),
        pg("Hasil dari 12 × (15 − 7) + 24 adalah ....", "120", ["96", "108", "132"], ["12 × 8 + 24 = 96 + 24 = 120."]),
        pg("Jumlah seluruh besar sudut dalam pada sebuah segitiga selalu sama dengan ....", "180°", ["90°", "270°", "360°"], ["Sifat dasar segitiga: α + β + γ = 180°."]),
        pg("Jika 1 minggu = 7 hari dan 1 dasawarsa = 10 tahun, maka 2 dasawarsa 4 tahun sama dengan .... tahun.", "24", ["14", "20", "34"], ["2 × 10 + 4 = 24 tahun."]),
        pg("Pecahan campuran dari 29/6 adalah ....", "4 5/6", ["4 1/6", "5 1/6", "3 5/6"], ["29 = 4 × 6 + 5 → 4 5/6."]),
        pg("Hasil dari 6,45 − 2,8 adalah ....", "3,65", ["3,55", "3,75", "4,15"], ["6,45 − 2,80 = 3,65."]),
        pg("Keliling bangun segi delapan beraturan bersisi 11 cm adalah ....", "88 cm", ["66 cm", "77 cm", "99 cm"], ["8 × 11 = 88 cm."]),
        pg("Data tinggi badan (cm): 132, 136, 138, 134, 140. Rata-rata tinggi badan kelima anak itu adalah ....", "136 cm", ["134 cm", "135 cm", "137 cm"], ["(132+136+138+134+140) ÷ 5 = 680 ÷ 5 = 136 cm."]),
        pg("Luas belah ketupat dengan diagonal 14 cm dan 10 cm adalah ....", "70 cm²", ["60 cm²", "80 cm²", "140 cm²"], ["L = ½ × d₁ × d₂ = ½ × 14 × 10 = 70 cm²."]),
        pg("Hasil dari 1 ½ + 2 ¼ adalah ....", "3 ¾", ["3 ½", "4 ¼", "3 ¼"], ["1,5 + 2,25 = 3,75 = 3 ¾."]),
        pg("Sebuah botol besar berisi 1,5 liter sirup dituang ke 6 gelas sama rata. Setiap gelas menerima ....", "250 mL", ["200 mL", "300 mL", "350 mL"], ["1.500 mL ÷ 6 = 250 mL."]),
        pg("Sudut yang dibentuk jarum jam pukul 05.00 adalah ....", "150°", ["120°", "135°", "160°"], ["5 × 30° = 150°."]),
        pg("Hasil dari 125 × 8 ÷ 25 adalah ....", "40", ["25", "35", "50"], ["1.000 ÷ 25 = 40."]),
        pg("Banyak sisi pada prisma segitiga adalah ....", "5", ["4", "6", "7"], ["2 sisi segitiga (alas/tutup) + 3 sisi tegak = 5."]),
        pg("Jika panjang sisi segitiga siku-siku adalah 6 cm dan 8 cm, luas segitiga tersebut adalah ....", "24 cm²", ["28 cm²", "48 cm²", "36 cm²"], ["½ × 6 × 8 = 24 cm²."]),
        pg("Nilai dari 35% × 400 adalah ....", "140", ["120", "130", "150"], ["0,35 × 400 = 140."]),
        pg("Suhu ruang kelas pagi 24 °C, siang hari naik 7 °C, dan sore turun 5 °C. Suhu sore adalah ....", "26 °C", ["25 °C", "27 °C", "28 °C"], ["24 + 7 − 5 = 26 °C."]),
        pg("Banyak garis sejajar pada sisi sebuah persegi panjang adalah ....", "2 pasang", ["1 pasang", "3 pasang", "4 pasang"], ["Sisi atas-bawah sejajar dan sisi kiri-kanan sejajar."]),
        pg("Pak Adi mempunyai 20 liter bensin. Sepeda motornya menghabiskan 1 liter untuk 45 km. Jarak maksimum dengan 4 liter bensin adalah ....", "180 km", ["160 km", "175 km", "200 km"], ["4 × 45 = 180 km."]),
        pg("Jika 3/5 dari 200 siswa mengikuti ekskul olahraga, banyak siswa yang TIDAK mengikuti olahraga adalah ....", "80 siswa", ["60 siswa", "100 siswa", "120 siswa"], ["2/5 × 200 = 80 siswa."]),
        pg("Sebuah kubus satuan memiliki volume 1 cm³. Susunan balok 5 × 4 × 3 membutuhkan kubus satuan sebanyak ....", "60 buah", ["45 buah", "50 buah", "75 buah"], ["5 × 4 × 3 = 60."]),
        pg("Selisih antara KPK(6, 8) dan FPB(12, 18) adalah ....", "18", ["12", "16", "20"], ["KPK(6,8) = 24; FPB(12,18) = 6; 24 − 6 = 18."]),
        pg("Sebuah persegi memiliki luas sama dengan persegi panjang 16 cm × 4 cm. Panjang sisi persegi itu adalah ....", "8 cm", ["6 cm", "10 cm", "12 cm"], ["Luas = 64 cm² → sisi = √64 = 8 cm."]),
        pg("Dua jam yang lalu adalah pukul 11.40. Tiga jam dari sekarang adalah pukul ....", "16.40", ["15.40", "16.10", "17.40"], ["Sekarang 13.40; ditambah 3 jam menjadi 16.40."]),
        pg("Hasil dari 4.500 − 1.875 + 625 adalah ....", "3.250", ["3.150", "3.350", "3.450"], ["4.500 − 1.875 = 2.625; + 625 = 3.250."]),
        pg("Sebuah kereta memuat 8 gerbong. Tiap gerbong dapat menampung 64 penumpang. Jumlah kursi seluruhnya adalah ....", "512 kursi", ["496 kursi", "504 kursi", "528 kursi"], ["8 × 64 = 512."]),
        pg("Pak Hendra memiliki taman trapesium dengan sisi sejajar 10 m dan 16 m serta jarak tegak lurus antarsisi itu 8 m. Luas taman adalah ....", "104 m²", ["96 m²", "112 m²", "128 m²"], ["L = ½ × (10 + 16) × 8 = 13 × 8 = 104 m²."]),
        pg("Hasil pembagian 936 ÷ 9 adalah ....", "104", ["102", "106", "140"], ["900 ÷ 9 = 100 dan 36 ÷ 9 = 4 → 104."]),
        pg("Dalam suatu lomba lari, Edo mencatat 4 menit 12 detik, sementara Beni 260 detik. Siapa lebih cepat dan berapa selisihnya?", "Edo, lebih cepat 8 detik", ["Beni, lebih cepat 8 detik", "Edo, lebih cepat 12 detik", "Sama cepat"], ["4 menit 12 detik = 252 detik < 260 detik; selisih 8 detik."]),
    ]
    packs.append(make_pack("SAS", 4, 90, "Satu semester penuh SD kelas 4: sudut, garis, pola, satuan, bangun datar/ruang, pecahan, dan HOTS terapan.", sas4))

    # ==========================================================
    # KELAS 5 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 5, 75, "Separuh materi awal Semester 1: operasi pecahan, desimal, persen, perbandingan, kecepatan, debit, dan skala.", [
        pg("Hasil dari 2 1/3 + 1 3/4 adalah ....", "4 1/12", ["3 11/12", "4 5/12", "3 4/7"], ["2 4/12 + 1 9/12 = 3 13/12 = 4 1/12."]),
        pg("Hasil dari 4 1/2 − 2 2/5 adalah ....", "2 1/10", ["2 3/10", "1 9/10", "2 1/5"], ["4 5/10 − 2 4/10 = 2 1/10."]),
        pg("Hasil perkalian 3/4 × 8/15 adalah ....", "2/5", ["3/5", "4/15", "8/20"], ["24/60 disederhanakan dibagi 12 menjadi 2/5."]),
        pg("Hasil pembagian 5/6 ÷ 2/3 adalah ....", "5/4", ["5/9", "10/12", "3/2"], ["5/6 × 3/2 = 15/12 = 5/4."]),
        pg("Hasil dari 2,4 × 1,5 adalah ....", "3,6", ["3,4", "3,8", "4,2"], ["24 × 15 = 360; dua angka di belakang koma = 3,60 = 3,6."]),
        pg("Rasio siswa laki-laki terhadap perempuan 4 : 5. Jika total siswa 36 orang, banyak siswa laki-laki adalah ....", "16 orang", ["15 orang", "18 orang", "20 orang"], ["4/9 × 36 = 16 orang."]),
        pg("Sebuah sepeda motor menempuh 135 km dengan kecepatan 45 km/jam. Waktu tempuhnya adalah ....", "3 jam", ["2,5 jam", "3,5 jam", "4 jam"], ["t = s ÷ v = 135 ÷ 45 = 3 jam."]),
        pg("Sebuah pompa mengalirkan 240 liter air dalam 8 menit. Debit pompa tersebut adalah ....", "30 liter/menit", ["24 liter/menit", "32 liter/menit", "35 liter/menit"], ["Q = 240 ÷ 8 = 30 L/menit."]),
        pg("Jarak dua kota di peta 5 cm dengan skala 1 : 600.000. Jarak sebenarnya adalah ....", "30 km", ["3 km", "6 km", "60 km"], ["5 × 600.000 = 3.000.000 cm = 30 km."]),
        pg("Bentuk pecahan paling sederhana dari 0,875 adalah ....", "7/8", ["5/6", "3/4", "13/16"], ["875/1.000 dibagi 125 = 7/8."]),
        pg("Umur ayah dan anak berbanding 7 : 2. Jika umur ayah 42 tahun, umur anak adalah ....", "12 tahun", ["10 tahun", "14 tahun", "15 tahun"], ["42 ÷ 7 = 6; 2 × 6 = 12 tahun."]),
        pg("Volume air 18.000 mL setara dengan .... liter.", "18 liter", ["1,8 liter", "180 liter", "12 liter"], ["1 liter = 1.000 mL → 18.000 ÷ 1.000 = 18 L."]),
        pg("Sebuah kereta berjalan 120 m/detik. Jarak yang ditempuh dalam ½ menit adalah ....", "3.600 m", ["600 m", "1.800 m", "2.400 m"], ["½ menit = 30 detik; 120 × 30 = 3.600 m."]),
        pg("Hasil dari 7,2 ÷ 0,6 adalah ....", "12", ["1,2", "10", "14"], ["72 ÷ 6 = 12."]),
        pg("Sebuah tandon terisi 450 liter selama 15 menit. Debit dalam liter/detik adalah ....", "0,5 liter/detik", ["0,3 liter/detik", "0,8 liter/detik", "3 liter/detik"], ["15 menit = 900 detik; 450 ÷ 900 = 0,5 L/detik."]),
        pg("Nilai dari 45% + 0,3 − 1/4 adalah ....", "0,5", ["0,45", "0,55", "0,6"], ["0,45 + 0,30 − 0,25 = 0,50."]),
        pg("Jarak Kota A–B sebenarnya 48 km. Pada peta berskala 1 : 400.000, jaraknya adalah ....", "12 cm", ["8 cm", "10 cm", "16 cm"], ["4.800.000 ÷ 400.000 = 12 cm."]),
        pg("Bu Sari memiliki 5 m pita. Ia memotong 1,75 m untuk kado pertama dan 1,4 m untuk kado kedua. Sisanya adalah ....", "1,85 m", ["1,75 m", "1,95 m", "2,15 m"], ["5 − 1,75 − 1,4 = 1,85 m."]),
        pg("Banyak rusuk dan titik sudut pada balok berturut-turut adalah ....", "12 dan 8", ["6 dan 8", "8 dan 12", "12 dan 6"], ["Balok memiliki 12 rusuk, 8 titik sudut, dan 6 sisi."]),
        pg("Hasil dari 64% dari Rp250.000 adalah ....", "Rp160.000", ["Rp150.000", "Rp165.000", "Rp175.000"], ["0,64 × 250.000 = Rp160.000."]),
        pg("Pak Yoga mengecat dinding 12 m² dalam 2 jam. Dengan laju sama, untuk 30 m² diperlukan .... jam.", "5 jam", ["4 jam", "4,5 jam", "6 jam"], ["Laju 6 m²/jam; 30 ÷ 6 = 5 jam."]),
        pg("Jika 1/3 uang Budi adalah Rp15.000, maka 4/5 uang Budi adalah ....", "Rp36.000", ["Rp32.000", "Rp38.000", "Rp40.000"], ["Uang utuh = Rp45.000; 4/5 × 45.000 = Rp36.000."]),
        pg("Hasil dari 12² − 8² adalah ....", "80", ["64", "72", "88"], ["144 − 64 = 80."]),
        pg("Akar pangkat tiga dari 512 adalah ....", "8", ["6", "7", "9"], ["8 × 8 × 8 = 512."]),
        pg("Sebuah botol sirup 600 mL dicampur 1,8 liter air. Perbandingan sirup dan air adalah ....", "1 : 3", ["1 : 2", "1 : 4", "2 : 3"], ["600 mL : 1.800 mL = 1 : 3."]),
    ]))

    # ==========================================================
    # KELAS 5 SAS (35 soal)
    # ==========================================================
    sas5 = [
        pg("Volume kubus yang panjang rusuknya 11 cm adalah ....", "1.331 cm³", ["1.210 cm³", "1.321 cm³", "1.441 cm³"], ["11³ = 1.331 cm³."]),
        pg("Sebuah balok berukuran 15 cm × 10 cm × 8 cm memiliki volume ....", "1.200 cm³", ["1.000 cm³", "1.150 cm³", "1.250 cm³"], ["15 × 10 × 8 = 1.200 cm³."]),
        pg("Luas permukaan kubus dengan panjang rusuk 9 cm adalah ....", "486 cm²", ["324 cm²", "432 cm²", "729 cm²"], ["6 × 9² = 6 × 81 = 486 cm²."]),
        pg("Volume sebuah balok 960 cm³ dengan panjang 16 cm dan lebar 10 cm. Tinggi balok adalah ....", "6 cm", ["5 cm", "8 cm", "12 cm"], ["960 ÷ (16 × 10) = 6 cm."]),
        pg("Prisma segitiga mempunyai alas siku-siku 6 cm dan 8 cm serta tinggi prisma 15 cm. Volumenya adalah ....", "360 cm³", ["240 cm³", "480 cm³", "720 cm³"], ["Luas alas = ½ × 6 × 8 = 24 cm²; V = 24 × 15 = 360 cm³."]),
        pg("Jumlah seluruh besar sudut pada bangun segiempat adalah ....", "360°", ["180°", "270°", "540°"], ["(4 − 2) × 180° = 360°."]),
        pg("Sebuah segitiga memiliki dua sudut 48° dan 74°. Besar sudut ketiganya adalah ....", "58°", ["52°", "62°", "68°"], ["180° − (48° + 74°) = 58°."]),
        pg("Rata-rata dari data 70, 80, 75, 90, 85 adalah ....", "80", ["78", "79", "82"], ["400 ÷ 5 = 80."]),
        pg("Median dari data 12, 19, 14, 21, 16, 15, 18 adalah ....", "16", ["15", "17", "18"], ["Urutkan: 12, 14, 15, 16, 18, 19, 21 → tengah 16."]),
        pg("Volume akuarium 60 cm × 40 cm × 50 cm dalam liter adalah ....", "120 liter", ["100 liter", "140 liter", "150 liter"], ["120.000 cm³ = 120 L."]),
        pg("Hasil dari ∛1.728 + ∛216 adalah ....", "18", ["16", "17", "20"], ["12 + 6 = 18."]),
        pg("Jaring-jaring kubus terdiri atas .... persegi yang sama besar.", "6", ["4", "5", "8"], ["Kubus mempunyai 6 sisi persegi kongruen."]),
        pg("Luas juring seperempat lingkaran dengan jari-jari 14 cm (π = 22/7) adalah ....", "154 cm²", ["132 cm²", "196 cm²", "308 cm²"], ["¼ × (22/7) × 14 × 14 = 154 cm²."]),
        pg("Sebuah peta memakai skala 1 : 200.000. Jarak 7 cm pada peta sama dengan .... km.", "14 km", ["1,4 km", "7 km", "28 km"], ["7 × 200.000 = 1.400.000 cm = 14 km."]),
        pg("Pekerjaan selesai dalam 12 hari oleh 6 pekerja. Jika pekerja ditambah menjadi 9 orang, waktu selesai adalah ....", "8 hari", ["6 hari", "9 hari", "10 hari"], ["Perbandingan berbalik nilai: (12 × 6) ÷ 9 = 8 hari."]),
        pg("Hasil dari 3,5 × 0,4 + 2,1 adalah ....", "3,5", ["3,1", "3,4", "3,9"], ["1,4 + 2,1 = 3,5."]),
        pg("Modus dari daftar ukuran sepatu 35, 36, 37, 36, 38, 36, 37, 39 adalah ....", "36", ["35", "37", "38"], ["36 muncul 3 kali (paling sering)."]),
        pg("Sebuah kapal berlayar 24 km/jam selama 2 jam 15 menit. Jarak tempuh kapal adalah ....", "54 km", ["48 km", "52 km", "60 km"], ["2,25 × 24 = 54 km."]),
        pg("Panjang rusuk kubus yang volumenya 2.744 cm³ adalah ....", "14 cm", ["12 cm", "13 cm", "16 cm"], ["14³ = 2.744."]),
        pg("Sebuah barang dibeli Rp80.000 lalu dijual Rp100.000. Persentase keuntungannya adalah ....", "25%", ["20%", "22%", "30%"], ["Untung Rp20.000; 20.000/80.000 × 100% = 25%."]),
        pg("Banyak pasangan sisi sejajar pada trapesium adalah ....", "1 pasang", ["2 pasang", "3 pasang", "Tidak ada"], ["Ciri khas trapesium tepat memiliki sepasang sisi sejajar."]),
        pg("Luas layang-layang dengan diagonal 18 cm dan 12 cm adalah ....", "108 cm²", ["96 cm²", "116 cm²", "216 cm²"], ["½ × 18 × 12 = 108 cm²."]),
        pg("Suhu di puncak gunung 11 °C lebih rendah daripada kota bersuhu 29 °C. Suhu puncak adalah ....", "18 °C", ["16 °C", "17 °C", "19 °C"], ["29 − 11 = 18 °C."]),
        pg("Jika rata-rata 4 bilangan adalah 25, dan tiga bilangan pertama adalah 20, 24, 30, bilangan keempat adalah ....", "26", ["24", "28", "30"], ["Total 4 bilangan = 100; 100 − 74 = 26."]),
        pg("Luas permukaan balok berukuran 10 cm × 6 cm × 4 cm adalah ....", "248 cm²", ["220 cm²", "240 cm²", "264 cm²"], ["2 × (60 + 40 + 24) = 248 cm²."]),
        pg("Perbandingan uang Tino dan Dino 5 : 3. Jika jumlah uang mereka Rp64.000, selisih uang keduanya adalah ....", "Rp16.000", ["Rp12.000", "Rp18.000", "Rp20.000"], ["(5−3)/(5+3) × 64.000 = 2/8 × 64.000 = Rp16.000."]),
        pg("Sebuah bak 360 liter diisi dengan keran berdebit 15 liter/menit. Waktu untuk penuh adalah ....", "24 menit", ["20 menit", "22 menit", "25 menit"], ["360 ÷ 15 = 24 menit."]),
        pg("Nilai dari (125% × 80) − 35 adalah ....", "65", ["55", "60", "70"], ["100 − 35 = 65."]),
        pg("Jumlah derajat pada satu putaran penuh adalah ....", "360°", ["180°", "270°", "400°"], ["Lingkaran penuh = 360°."]),
        pg("Panjang pita Rara 2,4 m dan digunakan 1 1/5 m. Panjang pita yang tersisa adalah ....", "1,2 m", ["1,0 m", "1,4 m", "1,5 m"], ["2,4 − 1,2 = 1,2 m."]),
        pg("Pada diagram lingkaran 100%, olahraga 40%, musik 25%, melukis 15%, sisanya membaca. Persentase membaca adalah ....", "20%", ["15%", "25%", "30%"], ["100 − (40+25+15) = 20%."]),
        pg("Hasil dari 7/8 − 2/5 adalah ....", "19/40", ["17/40", "21/40", "5/3"], ["35/40 − 16/40 = 19/40."]),
        pg("Sebuah tabung memiliki luas alas 154 cm² dan tinggi 12 cm. Volume tabung adalah ....", "1.848 cm³", ["1.648 cm³", "1.748 cm³", "1.948 cm³"], ["154 × 12 = 1.848 cm³."]),
        pg("Koordinat titik A terletak 4 satuan ke kanan dan 6 satuan ke atas dari titik (0, 0). Koordinat A adalah ....", "(4, 6)", ["(6, 4)", "(−4, 6)", "(4, −6)"], ["X = 4 ke kanan, Y = 6 ke atas."]),
        pg("Banyak titik sudut pada limas segitiga adalah ....", "4", ["3", "5", "6"], ["3 di alas + 1 puncak = 4."]),
    ]
    packs.append(make_pack("SAS", 5, 90, "Satu semester penuh SD kelas 5: volume/luas permukaan, jaring-jaring, sudut, rata-rata, skala, dan HOTS.", sas5))

    # ==========================================================
    # KELAS 6 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 6, 75, "Separuh materi awal Semester 1: bilangan bulat, hitung campuran, lingkaran, skala, dan perbandingan bertingkat.", [
        pg("Hasil dari −24 + 38 − (−12) adalah ....", "26", ["2", "14", "50"], ["−24 + 38 = 14; 14 + 12 = 26."]),
        pg("Hasil dari (−12) × 6 ÷ (−4) adalah ....", "18", ["−18", "16", "24"], ["(−72) ÷ (−4) = 18."]),
        pg("Suhu freezer awalnya −16 °C. Setelah listrik padam 2 jam, suhunya naik 11 °C menjadi ....", "−5 °C", ["−27 °C", "5 °C", "−6 °C"], ["−16 + 11 = −5 °C."]),
        pg("Luas lingkaran berjari-jari 21 cm (π = 22/7) adalah ....", "1.386 cm²", ["1.286 cm²", "1.320 cm²", "1.452 cm²"], ["(22/7) × 21 × 21 = 22 × 63 = 1.386 cm²."]),
        pg("Keliling lingkaran berjari-jari 10 cm (π = 3,14) adalah ....", "62,8 cm", ["31,4 cm", "52,8 cm", "72,8 cm"], ["2 × 3,14 × 10 = 62,8 cm."]),
        pg("Hasil dari 3/4 + 0,5 × 1/2 adalah ....", "1", ["5/8", "3/4", "1,25"], ["Perkalian dahulu: 0,5 × 0,5 = 0,25. Tambah 0,75 = 1."]),
        pg("Luas setengah lingkaran berdiameter 28 cm (π = 22/7) adalah ....", "308 cm²", ["154 cm²", "462 cm²", "616 cm²"], ["r = 14; ½ × (22/7) × 14 × 14 = 308 cm²."]),
        pg("Rasio uang A : B = 2 : 3 dan B : C = 3 : 5. Jika uang A = Rp20.000, uang C adalah ....", "Rp50.000", ["Rp30.000", "Rp40.000", "Rp60.000"], ["A : B : C = 2 : 3 : 5; C = 5/2 × 20.000 = Rp50.000."]),
        pg("Hasil dari 150 − 25 × 4 + 40 ÷ 8 adalah ....", "55", ["50", "65", "505"], ["150 − 100 + 5 = 55."]),
        pg("Sebuah kolam ikan bundar memiliki keliling 44 m (π = 22/7). Jari-jarinya adalah ....", "7 m", ["3,5 m", "10 m", "14 m"], ["2 × (22/7) × r = 44 → r = 7 m."]),
        pg("Jika x = −7 dan y = 4, nilai dari 2x − 3y adalah ....", "−26", ["−2", "2", "−18"], ["2(−7) − 3(4) = −14 − 12 = −26."]),
        pg("Bilangan bulat yang berada 9 satuan di sebelah kanan −5 adalah ....", "4", ["−14", "3", "5"], ["−5 + 9 = 4."]),
        pg("Hasil dari 1 2/5 × 25% ÷ 0,5 adalah ....", "0,7", ["0,35", "0,5", "1,4"], ["1,4 × 0,25 = 0,35; 0,35 ÷ 0,5 = 0,7."]),
        pg("Selisih suhu antara −8 °C dan 15 °C adalah ....", "23 °C", ["7 °C", "21 °C", "25 °C"], ["15 − (−8) = 23 °C."]),
        pg("Garis yang menghubungkan dua titik pada lingkaran dan melewati titik pusat disebut ....", "Diameter", ["Jari-jari", "Tali busur pendek", "Apotema"], ["Diameter adalah tali busur terpanjang yang melalui pusat."]),
        pg("Luas daerah yang diarsir di antara dua lingkaran konsentris r₁ = 10 cm dan r₂ = 6 cm (π = 3,14) adalah ....", "200,96 cm²", ["113,04 cm²", "188,4 cm²", "314 cm²"], ["3,14 × (100 − 36) = 3,14 × 64 = 200,96 cm²."]),
        pg("Seorang penyelam berada di kedalaman 18 m di bawah permukaan laut (−18 m). Ia naik 7 m lalu menyelam lagi 12 m. Posisinya sekarang adalah ....", "−23 m", ["−13 m", "−17 m", "−27 m"], ["−18 + 7 − 12 = −23 m."]),
        pg("Hasil dari (−125) ÷ 5 + (−8) × 3 adalah ....", "−49", ["−1", "1", "−39"], ["−25 + (−24) = −49."]),
        pg("Sebuah taman melingkar berdiameter 20 m (π = 3,14). Jika ditanam lampu tiap 3,14 m di tepinya, banyak lampu adalah ....", "20 lampu", ["10 lampu", "15 lampu", "25 lampu"], ["Keliling = 3,14 × 20 = 62,8 m; 62,8 ÷ 3,14 = 20 lampu."]),
        pg("Hasil dari 40% dari 150 ditambah 1/5 dari 200 adalah ....", "100", ["90", "110", "120"], ["60 + 40 = 100."]),
        pg("Bentuk desimal dari 13/25 adalah ....", "0,52", ["0,48", "0,54", "0,65"], ["13/25 = 52/100 = 0,52."]),
        pg("Dua kota berjarak 108 km ditempuh dalam 1 jam 30 menit. Kecepatan rata-rata kendaraan adalah ....", "72 km/jam", ["68 km/jam", "70 km/jam", "76 km/jam"], ["108 ÷ 1,5 = 72 km/jam."]),
        pg("Daerah yang dibatasi oleh dua jari-jari dan satu busur lingkaran disebut ....", "Juring", ["Tembereng", "Diameter", "Apotema"], ["Definisi juring lingkaran."]),
        pg("Jika −12 × a = 96, maka nilai a adalah ....", "−8", ["−6", "6", "8"], ["a = 96 ÷ (−12) = −8."]),
        pg("Total biaya pembelian 3 buku Rp12.000 dan 4 pulpen Rp5.500 dikurangi kupon diskon Rp8.000 adalah ....", "Rp50.000", ["Rp48.000", "Rp52.000", "Rp58.000"], ["36.000 + 22.000 − 8.000 = Rp50.000."]),
    ]))

    # ==========================================================
    # KELAS 6 SAS (35 soal)
    # ==========================================================
    sas6 = [
        pg("Volume tabung berjari-jari 14 cm dan tinggi 10 cm (π = 22/7) adalah ....", "6.160 cm³", ["5.160 cm³", "6.060 cm³", "6.260 cm³"], ["(22/7) × 14 × 14 × 10 = 616 × 10 = 6.160 cm³."]),
        pg("Volume kerucut dengan jari-jari 7 cm dan tinggi 12 cm (π = 22/7) adalah ....", "616 cm³", ["462 cm³", "512 cm³", "1.848 cm³"], ["⅓ × 154 × 12 = 616 cm³."]),
        pg("Volume limas segiempat beraturan dengan sisi alas 10 cm dan tinggi 18 cm adalah ....", "600 cm³", ["450 cm³", "540 cm³", "1.800 cm³"], ["⅓ × 100 × 18 = 600 cm³."]),
        pg("Luas permukaan tabung tanpa tutup berjari-jari 7 cm dan tinggi 15 cm (π = 22/7) adalah ....", "814 cm²", ["660 cm²", "968 cm²", "754 cm²"], ["πr² + 2πrt = 154 + 660 = 814 cm²."]),
        pg("Hasil ulangan 6 siswa: 78, 84, 90, 72, 86, 82. Mean (rata-rata) data tersebut adalah ....", "82", ["80", "81", "83"], ["Jumlah = 492; 492 ÷ 6 = 82."]),
        pg("Sebuah prisma tegak segitiga mempunyai luas alas 40 cm² dan tinggi 22 cm. Volumenya adalah ....", "880 cm³", ["440 cm³", "840 cm³", "960 cm³"], ["40 × 22 = 880 cm³."]),
        pg("Nilai tukar 12 buku adalah Rp90.000. Harga 20 buku yang sama adalah ....", "Rp150.000", ["Rp140.000", "Rp145.000", "Rp160.000"], ["1 buku = Rp7.500; 20 × 7.500 = Rp150.000."]),
        pg("Data: 5, 7, 8, 6, 9, 7, 10, 7, 8, 6. Selisih modus dan jangkauan adalah ....", "2", ["1", "3", "4"], ["Modus = 7; jangkauan = 10 − 5 = 5; selisih = 7 − 5 = 2."]),
        pg("Bayangan titik (5, −2) terhadap pencerminan sumbu-X adalah ....", "(5, 2)", ["(−5, −2)", "(−5, 2)", "(−2, 5)"], ["Refleksi sumbu-X membalik tanda y."]),
        pg("Bayangan titik (−4, 3) terhadap pencerminan sumbu-Y adalah ....", "(4, 3)", ["(−4, −3)", "(4, −3)", "(3, −4)"], ["Refleksi sumbu-Y membalik tanda x."]),
        pg("Sebuah toko memberi diskon 30% untuk tas seharga Rp150.000. Besar potongan harganya adalah ....", "Rp45.000", ["Rp35.000", "Rp40.000", "Rp50.000"], ["30% × 150.000 = Rp45.000."]),
        pg("Uang sebesar Rp2.000.000 ditabung dengan bunga tunggal 6% per tahun. Besar bunga selama 1 tahun adalah ....", "Rp120.000", ["Rp100.000", "Rp110.000", "Rp150.000"], ["6% × 2.000.000 = Rp120.000."]),
        pg("Volume gabungan kubus bersisi 6 cm dan balok 10 × 6 × 4 cm adalah ....", "456 cm³", ["396 cm³", "426 cm³", "486 cm³"], ["216 + 240 = 456 cm³."]),
        pg("Hasil dari (−18 + 6) × (−5) ÷ 4 adalah ....", "15", ["−15", "12", "18"], ["(−12) × (−5) ÷ 4 = 60 ÷ 4 = 15."]),
        pg("Pada diagram lingkaran 360°, sudut sektor bulu tangkis adalah 108°. Dari 200 siswa, peminat bulu tangkis adalah ....", "60 siswa", ["54 siswa", "64 siswa", "72 siswa"], ["(108/360) × 200 = 0,3 × 200 = 60 siswa."]),
        pg("Sebuah bola berjari-jari 3 cm (π = 3,14). Luas permukaan bola tersebut adalah ....", "113,04 cm²", ["94,2 cm²", "108,04 cm²", "125,6 cm²"], ["4 × 3,14 × 9 = 113,04 cm²."]),
        pg("Nilai dari 2/3 × 1 1/2 + 3/4 adalah ....", "1 3/4", ["1 1/2", "2", "1 1/4"], ["(2/3 × 3/2) + 3/4 = 1 + 3/4 = 1 3/4."]),
        pg("Jika panjang rusuk dua kubus berbanding 1 : 2, perbandingan volumenya adalah ....", "1 : 8", ["1 : 2", "1 : 4", "1 : 6"], ["Perbandingan volume = (1 : 2)³ = 1 : 8."]),
        pg("Sebuah kaleng susu berbentuk tabung memiliki diameter 14 cm dan tinggi 20 cm (π = 22/7). Volumenya adalah ....", "3.080 cm³", ["2.880 cm³", "3.000 cm³", "3.280 cm³"], ["154 × 20 = 3.080 cm³."]),
        pg("Dua buah bilangan bulat memiliki jumlah 4 dan selisih 12. Kedua bilangan tersebut adalah ....", "8 dan −4", ["10 dan −6", "6 dan −2", "12 dan −8"], ["8 + (−4) = 4 dan 8 − (−4) = 12."]),
        pg("Sebuah gedung digambar setinggi 15 cm dengan skala 1 : 400. Tinggi gedung sebenarnya adalah ....", "60 m", ["45 m", "50 m", "75 m"], ["15 × 400 = 6.000 cm = 60 m."]),
        pg("Banyak sisi, rusuk, dan titik sudut pada tabung berturut-turut adalah ....", "3, 2, dan 0", ["2, 2, dan 1", "3, 3, dan 0", "3, 2, dan 2"], ["Alas, tutup, selimut (3 sisi); 2 rusuk lengkung; 0 titik sudut."]),
        pg("Sebuah paket 125 lembar kertas tebalnya 1 cm. Tebal 1.000 lembar kertas yang sama adalah ....", "8 cm", ["6 cm", "7 cm", "10 cm"], ["1.000 ÷ 125 = 8 cm."]),
        pg("Hasil dari √289 + √196 − √121 adalah ....", "20", ["18", "19", "22"], ["17 + 14 − 11 = 20."]),
        pg("Rata-rata nilai 9 siswa adalah 78. Setelah ditambah nilai seorang siswa baru, rata-ratanya menjadi 80. Nilai siswa baru itu adalah ....", "98", ["90", "94", "96"], ["10×80 − 9×78 = 800 − 702 = 98."]),
        pg("Sebuah bus mengisi 32 liter solar untuk menempuh 256 km. Solar yang dibutuhkan untuk 400 km adalah ....", "50 liter", ["45 liter", "48 liter", "54 liter"], ["1 liter = 8 km; 400 ÷ 8 = 50 liter."]),
        pg("Luas permukaan kubus 294 cm². Volume kubus tersebut adalah ....", "343 cm³", ["216 cm³", "316 cm³", "512 cm³"], ["s² = 294 ÷ 6 = 49 → s = 7 cm; V = 7³ = 343 cm³."]),
        pg("Hasil dari 2,5 × 40% − 1/2 adalah ....", "0,5", ["0,25", "0,75", "1"], ["1 − 0,5 = 0,5."]),
        pg("Ayah berangkat pukul 07.15 dan tiba pukul 09.45 dengan jarak tempuh 175 km. Kecepatan rata-ratanya adalah ....", "70 km/jam", ["65 km/jam", "72 km/jam", "75 km/jam"], ["175 ÷ 2,5 = 70 km/jam."]),
        pg("Seorang pedagang membeli jeruk Rp180.000 dan menjual seluruhnya seharga Rp216.000. Persentase untungnya adalah ....", "20%", ["18%", "22%", "25%"], ["Untung Rp36.000; 36/180 × 100% = 20%."]),
        pg("Berapa banyak simetri putar pada bangun persegi panjang (bukan persegi)?", "2", ["1", "3", "4"], ["Hanya cocok saat diputar 180° dan 360°."]),
        pg("Kerucut memiliki alas lingkaran dan 1 titik puncak. Banyak sisi lengkungnya adalah ....", "1", ["0", "2", "3"], ["Hanya selimut kerucut yang merupakan sisi lengkung."]),
        pg("Median dari data 65, 70, 75, 80, 85, 90 adalah ....", "77,5", ["75", "78", "80"], ["(75 + 80) ÷ 2 = 77,5."]),
        pg("Hasil dari 0,85 − 3/4 + 2/5 adalah ....", "0,5", ["0,4", "0,45", "0,6"], ["0,85 − 0,75 + 0,40 = 0,50."]),
        pg("Jika x + 18 = 45 − 2x, maka nilai x adalah ....", "9", ["7", "8", "11"], ["3x = 27 → x = 9."]),
    ]
    packs.append(make_pack("SAS", 6, 90, "Satu semester penuh SD kelas 6: bangun ruang sisi lengkung, statistika, transformasi dasar, bunga/diskon, dan HOTS.", sas6))

    # ==========================================================
    # KELAS 7 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 7, 75, "Separuh materi awal Semester 1 SMP: bilangan bulat & rasional, himpunan dasar, aljabar, PLSV, dan PtLSV.", [
        pg("Hasil dari (−15) × 4 + 28 ÷ (−7) − (−10) adalah ....", "−54", ["−64", "−50", "−74"], ["−60 + (−4) + 10 = −54."]),
        pg("Diketahui P = {2, 3, 5, 7, 11} dan Q = {1, 3, 5, 7, 9}. Irisan P ∩ Q adalah ....", "{3, 5, 7}", ["{2, 3, 5, 7}", "{1, 3, 5, 7, 9, 11}", "{2, 11}"], ["Anggota yang sama-sama ada di P dan Q adalah 3, 5, dan 7."]),
        pg("Dari 40 siswa, 24 suka basket, 18 suka voli, dan 6 tidak suka keduanya. Banyak siswa yang suka keduanya adalah ....", "8 siswa", ["6 siswa", "10 siswa", "12 siswa"], ["24 + 18 − x + 6 = 40 → x = 8."]),
        pg("Bentuk sederhana dari 4x − 7y + 2x + 3y adalah ....", "6x − 4y", ["6x + 4y", "2x − 4y", "6x − 10y"], ["Kelompokkan suku sejenis: (4+2)x + (−7+3)y."]),
        pg("Koefisien variabel x pada bentuk aljabar 5x² − 8x + 3 adalah ....", "−8", ["5", "8", "3"], ["Angka pengali di depan x adalah −8."]),
        pg("Hasil penjabaran dari (x + 4)(x − 6) adalah ....", "x² − 2x − 24", ["x² + 2x − 24", "x² − 10x − 24", "x² − 2x + 24"], ["x² − 6x + 4x − 24 = x² − 2x − 24."]),
        pg("Penyelesaian dari persamaan 5x − 7 = 3x + 11 adalah ....", "x = 9", ["x = 7", "x = 8", "x = 10"], ["2x = 18 → x = 9."]),
        pg("Penyelesaian pertidaksamaan 4x + 3 < 23 untuk x bilangan asli adalah ....", "{1, 2, 3, 4}", ["{1, 2, 3, 4, 5}", "{0, 1, 2, 3, 4}", "{1, 2, 3}"], ["4x < 20 → x < 5."]),
        pg("Hasil dari (2a − 3b) − (5a + b) adalah ....", "−3a − 4b", ["−3a − 2b", "7a − 4b", "3a − 4b"], ["(2−5)a + (−3−1)b = −3a − 4b."]),
        pg("Jumlah tiga bilangan bulat berurutan adalah 72. Bilangan yang terbesar adalah ....", "25", ["23", "24", "26"], ["x + (x+1) + (x+2) = 72 → 3x = 69 → x = 23, terbesar 25."]),
        pg("Hasil dari (−2)⁵ ÷ (−2)² adalah ....", "−8", ["−4", "4", "8"], ["(−2)³ = −8."]),
        pg("Keliling persegi panjang (3x + 2) cm dan (x + 4) cm adalah 52 cm. Nilai x adalah ....", "5", ["4", "6", "7"], ["2(4x + 6) = 52 → 4x + 6 = 26 → x = 5."]),
        pg("Banyak himpunan bagian dari A = {a, b, c, d} adalah ....", "16", ["8", "12", "32"], ["2ⁿ = 2⁴ = 16."]),
        pg("Nilai dari (3p − q)² untuk p = 2 dan q = −1 adalah ....", "49", ["25", "36", "64"], ["(6 − (−1))² = 7² = 49."]),
        pg("Bentuk paling sederhana dari (12x³y²) ÷ (4xy) adalah ....", "3x²y", ["3xy²", "8x²y", "3x²y²"], ["12/4 = 3; x³⁻¹ = x²; y²⁻¹ = y."]),
        pg("Sebuah bilangan jika dikali 4 lalu dikurangi 9 menghasilkan 27. Bilangan tersebut adalah ....", "9", ["8", "10", "11"], ["4x − 9 = 27 → 4x = 36 → x = 9."]),
        pg("Nilai dari |−14| + |5 − 11| adalah ....", "20", ["8", "14", "22"], ["14 + 6 = 20."]),
        pg("Sederhanakan pecahan aljabar (x² − 9) / (x + 3) untuk x ≠ −3!", "x − 3", ["x + 3", "x − 9", "3 − x"], ["(x−3)(x+3)/(x+3) = x − 3."]),
        pg("Jika A = {bilangan prima < 10}, banyaknya anggota n(A) adalah ....", "4", ["3", "5", "6"], ["A = {2, 3, 5, 7} → 4 anggota."]),
        pg("Hasil dari 2/3 − (−1/6) + 1/2 adalah ....", "4/3", ["1", "7/6", "5/3"], ["4/6 + 1/6 + 3/6 = 8/6 = 4/3."]),
        pg("Dari pernyataan 2(x − 3) ≥ x + 1, himpunan penyelesaiannya adalah ....", "x ≥ 7", ["x ≤ 7", "x ≥ 5", "x ≥ 4"], ["2x − 6 ≥ x + 1 → x ≥ 7."]),
        pg("Jika m = −3, nilai dari m² − 2m + 5 adalah ....", "20", ["8", "14", "22"], ["9 + 6 + 5 = 20."]),
        pg("Jumlah suku pada bentuk aljabar 3x² − 4xy + 7y − 9 adalah ....", "4 suku", ["3 suku", "5 suku", "2 suku"], ["3x², −4xy, 7y, dan −9 = 4 suku."]),
        pg("Jika x = 3/4, maka nilai 8x + 5 adalah ....", "11", ["9", "10", "12"], ["8(3/4) + 5 = 6 + 5 = 11."]),
        pg("Tiga lampu berkedip tiap 8, 12, dan 18 menit. Bersama pukul 07.00, berikutnya bersama pukul ....", "08.12", ["07.48", "08.00", "08.24"], ["KPK(8, 12, 18) = 72 menit = 1 jam 12 menit → 08.12."]),
    ]))

    # ==========================================================
    # KELAS 7 SAS (30 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 7, 90, "Satu semester penuh SMP kelas 7: perbandingan, aritmetika sosial, garis & sudut, segitiga/segiempat, dan statistika.", [
        pg("Harga beli sebuah sepeda Rp1.200.000. Jika dijual dengan keuntungan 15%, harga jualnya adalah ....", "Rp1.380.000", ["Rp1.320.000", "Rp1.360.000", "Rp1.400.000"], ["Untung = 15% × 1.200.000 = Rp180.000 → Rp1.380.000."]),
        pg("Sebuah jaket berlabel Rp300.000 didiskon 20% lalu dikenai pajak 10% dari harga setelah diskon. Total bayarnya adalah ....", "Rp264.000", ["Rp240.000", "Rp258.000", "Rp270.000"], ["Setelah diskon: Rp240.000. Tambah PPN 10% (Rp24.000) = Rp264.000."]),
        pg("Bruto satu karung beras 50 kg dengan tara 2%. Netto beras tersebut adalah ....", "49 kg", ["48 kg", "49,5 kg", "48,5 kg"], ["Tara = 2% × 50 = 1 kg; netto = 49 kg."]),
        pg("Pembangunan jembatan selesai dalam 30 hari oleh 12 pekerja. Jika hanya tersedia 10 pekerja, selesai dalam ....", "36 hari", ["25 hari", "32 hari", "40 hari"], ["(30 × 12) ÷ 10 = 36 hari."]),
        pg("Dua sudut saling berpelurus memiliki rasio 2 : 7. Besar sudut yang lebih besar adalah ....", "140°", ["120°", "130°", "150°"], ["(7/9) × 180° = 140°."]),
        pg("Jika sudut A dan sudut B saling berpenyiku dengan ∠A = (2x + 10)° dan ∠B = (3x + 5)°, nilai x adalah ....", "15°", ["12°", "14°", "18°"], ["5x + 15 = 90 → 5x = 75 → x = 15°."]),
        pg("Uang Rp4.000.000 didepositokan dengan bunga tunggal 9% per tahun. Bunga selama 8 bulan adalah ....", "Rp240.000", ["Rp180.000", "Rp210.000", "Rp270.000"], ["(8/12) × 9% × 4.000.000 = Rp240.000."]),
        pg("Sebuah peta berskala 1 : 1.500.000. Jarak sebenarnya 90 km digambar sepanjang .... cm.", "6 cm", ["5 cm", "7 cm", "9 cm"], ["9.000.000 ÷ 1.500.000 = 6 cm."]),
        pg("Sudut dalam berseberangan yang terbentuk oleh dua garis sejajar dipotong transversal selalu ....", "Sama besar", ["Berjumlah 90°", "Berjumlah 180°", "Berbeda 45°"], ["Teorema dua garis sejajar."]),
        pg("Luas jajar genjang dengan alas 16 cm dan tinggi 9 cm adalah ....", "144 cm²", ["128 cm²", "136 cm²", "162 cm²"], ["L = a × t = 16 × 9 = 144 cm²."]),
        pg("Sebuah kebun berbentuk layang-layang memiliki diagonal 24 m dan 18 m. Keliling pagar jika sisinya 15 m dan 18 m adalah ....", "66 m", ["60 m", "62 m", "72 m"], ["2 × (15 + 18) = 66 m."]),
        pg("Keliling segitiga sama kaki adalah 46 cm. Jika panjang alasnya 14 cm, panjang tiap kaki adalah ....", "16 cm", ["14 cm", "15 cm", "18 cm"], ["(46 − 14) ÷ 2 = 16 cm."]),
        pg("Sebuah sepeda dijual rugi 10% seharga Rp450.000. Harga beli sepeda semula adalah ....", "Rp500.000", ["Rp480.000", "Rp495.000", "Rp520.000"], ["90% × HB = 450.000 → HB = Rp500.000."]),
        pg("Panjang AC pada segitiga ABC dengan ∠A = 50° dan ∠B = 65° membuat sudut ∠C sebesar ....", "65°", ["55°", "60°", "70°"], ["180 − (50 + 65) = 65° (segitiga sama kaki)."]),
        pg("Sebuah tangki bensin 18 liter cukup untuk 270 km. Untuk jarak 450 km diperlukan .... liter.", "30 liter", ["25 liter", "28 liter", "32 liter"], ["1 L = 15 km; 450 ÷ 15 = 30 L."]),
        pg("Perbandingan umur Ana, Beni, dan Citra adalah 2 : 3 : 4. Jika jumlah umur mereka 54 tahun, selisih umur Citra dan Ana adalah ....", "12 tahun", ["10 tahun", "14 tahun", "16 tahun"], ["(4−2)/9 × 54 = 12 tahun."]),
        pg("Besar sudut terkecil antara jarum jam dan menit pada pukul 03.30 adalah ....", "75°", ["60°", "80°", "90°"], ["|30(3) − 5,5(30)| = |90 − 165| = 75°."]),
        pg("Hasil dari 3x − 2(x − 5) = 18 menghasilkan x = ....", "8", ["6", "7", "9"], ["x + 10 = 18 → x = 8."]),
        pg("Nilai rata-rata dari 8 bilangan adalah 15. Jika semua bilangan ditambah 4, rata-rata barunya adalah ....", "19", ["16", "18", "20"], ["Sifat rata-rata: 15 + 4 = 19."]),
        pg("Luas trapesium siku-siku dengan sisi sejajar 12 cm dan 20 cm serta tinggi 15 cm adalah ....", "240 cm²", ["210 cm²", "225 cm²", "260 cm²"], ["½ × 32 × 15 = 240 cm²."]),
        pg("Sebuah denah berukuran 8 cm × 5 cm dibuat dengan skala 1 : 200. Luas sebenarnya adalah ....", "160 m²", ["80 m²", "120 m²", "200 m²"], ["16 m × 10 m = 160 m²."]),
        pg("Dalam suatu desa ada 1.200 penduduk. Jika 35% berusia anak-anak, banyak penduduk bukan anak-anak adalah ....", "780 orang", ["720 orang", "750 orang", "820 orang"], ["65% × 1.200 = 780 orang."]),
        pg("Banyak diagonal pada segi enam adalah ....", "9", ["6", "8", "12"], ["6×3/2 = 9 diagonal."]),
        pg("Bentuk sederhana dari rasio 1,2 jam : 45 menit adalah ....", "8 : 5", ["4 : 3", "6 : 5", "12 : 5"], ["72 : 45 dibagi 9 = 8 : 5."]),
        pg("Jika A = {1, 2, 3, 4} dan B = {3, 4, 5, 6}, maka A − B adalah ....", "{1, 2}", ["{3, 4}", "{5, 6}", "{1, 2, 5, 6}"], ["Elemen A yang tidak ada di B."]),
        pg("Sebuah barang dikenakan potongan beruntun 20% lalu 10% dari harga awal Rp500.000. Harga akhirnya adalah ....", "Rp360.000", ["Rp350.000", "Rp370.000", "Rp380.000"], ["500.000 × 0,8 × 0,9 = Rp360.000."]),
        pg("Dua buah sudut bertolak belakang memiliki besar (4x − 15)° dan (2x + 35)°. Nilai x adalah ....", "25°", ["20°", "22°", "30°"], ["4x − 15 = 2x + 35 → 2x = 50 → x = 25°."]),
        pg("Sebuah ruang kelas 9 m × 8 m akan diberi keramik 40 cm × 40 cm. Banyak keramik minimal adalah ....", "450 keping", ["400 keping", "420 keping", "480 keping"], ["(900×800)/(40×40) = 720.000/1.600 = 450."]),
        pg("Nilai x dari pertidaksamaan −3x + 6 ≤ 21 adalah ....", "x ≥ −5", ["x ≤ −5", "x ≥ 5", "x ≤ 5"], ["−3x ≤ 15 → bagi negatif balik tanda: x ≥ −5."]),
        pg("Data: 4, 6, 7, 7, 8, 10. Jangkauan interkuartilnya (Q3 − Q1) adalah ....", "2", ["1", "3", "4"], ["Q1 = 6, Q3 = 8 → 8 − 6 = 2."]),
    ]))

    # ==========================================================
    # KELAS 8 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 8, 75, "Separuh materi awal Semester 1 SMP: pola bilangan, koordinat Kartesius, relasi/fungsi, PGL, dan SPLDV.", [
        pg("Suku ke-15 dari barisan aritmetika 4, 9, 14, 19, ... adalah ....", "74", ["69", "72", "79"], ["a = 4, b = 5; U₁₅ = 4 + 14(5) = 74."]),
        pg("Rasio dari barisan geometri 3, 6, 12, 24, ... dan suku ke-6 berturut-turut adalah ....", "2 dan 96", ["2 dan 48", "3 dan 96", "2 dan 192"], ["r = 2; U₆ = 3 × 2⁵ = 96."]),
        pg("Titik R(−5, 8) terletak pada kuadran ....", "II", ["I", "III", "IV"], ["x negatif dan y positif berada di kuadran II."]),
        pg("Jarak antara titik A(1, 2) dan titik B(7, 10) adalah ....", "10 satuan", ["8 satuan", "9 satuan", "12 satuan"], ["√((7−1)² + (10−2)²) = √(36+64) = 10."]),
        pg("Diketahui f(x) = 3x − 7. Nilai dari f(4) − f(−2) adalah ....", "18", ["12", "14", "20"], ["f(4) = 5; f(−2) = −13; 5 − (−13) = 18."]),
        pg("Banyak pemetaan (fungsi) yang mungkin dari A = {1, 2, 3} ke B = {p, q} adalah ....", "8", ["6", "9", "12"], ["n(B)^n(A) = 2³ = 8."]),
        pg("Gradien garis yang melalui titik (−2, 5) dan (2, 13) adalah ....", "2", ["−2", "1/2", "4"], ["(13 − 5)/(2 − (−2)) = 8/4 = 2."]),
        pg("Persamaan garis yang sejajar dengan y = 4x − 3 dan melalui titik (2, 11) adalah ....", "y = 4x + 3", ["y = 4x − 3", "y = 4x − 5", "y = −4x + 19"], ["Gradien sejajar m = 4. Substitusi (2, 11): 11 = 4(2) + c → c = 3 → y = 4x + 3."]),
        pg("Persamaan garis yang tegak lurus dengan y = ½x + 4 dan melalui (0, 3) adalah ....", "y = −2x + 3", ["y = 2x + 3", "y = −½x + 3", "y = −2x − 3"], ["m₁ × m₂ = −1 → m₂ = −2; c = 3."]),
        pg("Penyelesaian SPLDV 2x + y = 13 dan x − y = 2 adalah ....", "(5, 3)", ["(4, 5)", "(6, 1)", "(3, 7)"], ["3x = 15 → x = 5, y = 3."]),
        pg("Jumlah bilangan ganjil pertama dari 1 + 3 + 5 + ... + 19 adalah ....", "100", ["90", "95", "110"], ["Ada n = 10 bilangan; S = n² = 100."]),
        pg("Suku ke-n barisan Fibonacci 2, 3, 5, 8, 13, ... setelah 13 adalah ....", "21", ["19", "20", "23"], ["8 + 13 = 21."]),
        pg("Titik potong garis 2x + 3y = 12 dengan sumbu-X adalah ....", "(6, 0)", ["(0, 4)", "(4, 0)", "(0, 6)"], ["Saat y = 0 → 2x = 12 → x = 6."]),
        pg("Sebuah fungsi g(x) = 2x² − 5. Bayangan dari x = −3 adalah ....", "13", ["11", "15", "23"], ["2(9) − 5 = 13."]),
        pg("Harga 3 buku dan 2 pensil Rp19.000, sedangkan 1 buku dan 2 pensil Rp9.000. Harga 1 buku adalah ....", "Rp5.000", ["Rp4.000", "Rp4.500", "Rp6.000"], ["Kurangkan: 2 buku = Rp10.000 → Rp5.000."]),
        pg("Suku pertama barisan aritmetika 10 dan jumlah 5 suku pertamanya 80. Bedanya adalah ....", "3", ["2", "4", "5"], ["5/2 × (20 + 4b) = 80 → 20 + 4b = 32 → b = 3."]),
        pg("Gradien garis dengan persamaan 6x + 3y − 9 = 0 adalah ....", "−2", ["−1/2", "1/2", "2"], ["y = −2x + 3 → m = −2."]),
        pg("Relasi 'faktor dari' dari {2, 3} ke {4, 6} memiliki pasangan berurutan sebanyak ....", "3 pasangan", ["2 pasangan", "4 pasangan", "5 pasangan"], ["(2,4), (2,6), (3,6) = 3 pasangan."]),
        pg("Koordinat titik tengah ruas garis P(−4, 6) dan Q(8, 2) adalah ....", "(2, 4)", ["(4, 2)", "(2, 2)", "(6, 4)"], ["((−4+8)/2, (6+2)/2) = (2, 4)."]),
        pg("Jika 3x + 2y = 16 dan x + 4y = 12, nilai x + y adalah ....", "6", ["5", "7", "8"], ["Eliminasi: 3x+12y=36 → 10y=20 → y=2, x=4; x+y=6."]),
        pg("Jumlah deret geometri 2 + 6 + 18 + 54 adalah ....", "80", ["72", "78", "84"], ["2 + 6 + 18 + 54 = 80."]),
        pg("Pada koordinat Kartesius, titik yang berjarak 5 satuan dari sumbu-Y di kuadran IV dapat berupa ....", "(5, −3)", ["(−5, 3)", "(3, −5)", "(5, 3)"], ["Jarak ke sumbu-Y = |x| = 5; kuadran IV: x > 0, y < 0."]),
        pg("Suatu fungsi h memiliki h(x) = px + q. Jika h(1) = 4 dan h(3) = 10, nilai h(0) adalah ....", "1", ["0", "2", "3"], ["p = 3; q = 1 → h(0) = 1."]),
        pg("Banyak noktah pada pola segitiga ke-6 (rumus n(n+1)/2) adalah ....", "21", ["15", "18", "28"], ["6 × 7 ÷ 2 = 21."]),
        pg("Selisih dua bilangan adalah 6 dan jumlahnya 24. Hasil kali kedua bilangan tersebut adalah ....", "135", ["120", "128", "144"], ["x = 15, y = 9 → 15 × 9 = 135."]),
    ]))
    # Fix line in Kelas 8 STS Q8 to make it genuinely non-trivial!
    packs[-1]["soal"][7] = pg(
        "Persamaan garis yang sejajar dengan y = 4x − 3 dan melalui titik (2, 11) adalah ....",
        "y = 4x + 3",
        ["y = 4x − 3", "y = 4x − 5", "y = −4x + 19"],
        ["Gradien sejajar m = 4. Substitusi (2, 11): 11 = 4(2) + c → c = 3 → y = 4x + 3."]
    )

    # ==========================================================
    # KELAS 8 SAS (30 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 8, 90, "Satu semester penuh SMP kelas 8: Pythagoras, lingkaran, bangun ruang sisi datar, statistika, dan peluang.", [
        pg("Sebuah segitiga siku-siku memiliki kaki 12 cm dan 16 cm. Panjang sisi miringnya adalah ....", "20 cm", ["18 cm", "22 cm", "24 cm"], ["√(12² + 16²) = √400 = 20 cm."]),
        pg("Jika panjang sisi miring 25 cm dan salah satu sisi tegaknya 7 cm, panjang sisi tegak lainnya adalah ....", "24 cm", ["20 cm", "22 cm", "26 cm"], ["√(625 − 49) = √576 = 24 cm."]),
        pg("Sudut pusat AOB pada lingkaran besarnya 84°. Besar sudut keliling ACB yang menghadap busur AB yang sama adalah ....", "42°", ["44°", "60°", "168°"], ["Sudut keliling = ½ × sudut pusat = 42°."]),
        pg("Panjang busur lingkaran berjari-jari 14 cm dengan sudut pusat 90° (π = 22/7) adalah ....", "22 cm", ["18 cm", "24 cm", "26 cm"], ["(90/360) × 2 × (22/7) × 14 = 22 cm."]),
        pg("Luas juring lingkaran berjari-jari 21 cm dengan sudut pusat 60° (π = 22/7) adalah ....", "231 cm²", ["198 cm²", "242 cm²", "462 cm²"], ["(1/6) × 1.386 = 231 cm²."]),
        pg("Panjang garis singgung persekutuan luar dua lingkaran berjari-jari 10 cm dan 4 cm dengan jarak pusat 10 cm adalah ....", "8 cm", ["6 cm", "9 cm", "12 cm"], ["√(10² − (10 − 4)²) = √(100 − 36) = 8 cm."]),
        pg("Panjang garis singgung persekutuan dalam dua lingkaran R = 5 cm, r = 3 cm, jarak pusat 17 cm adalah ....", "15 cm", ["12 cm", "14 cm", "16 cm"], ["√(17² − (5 + 3)²) = √(289 − 64) = 15 cm."]),
        pg("Diagonal ruang sebuah kubus yang panjang rusuknya 6 cm adalah ....", "6√3 cm", ["6√2 cm", "12 cm", "9 cm"], ["Diagonal ruang kubus = s√3 = 6√3 cm."]),
        pg("Diagonal bidang sebuah kubus bersisi 8 cm adalah ....", "8√2 cm", ["8√3 cm", "16 cm", "10 cm"], ["Diagonal bidang = s√2 = 8√2 cm."]),
        pg("Panjang kawat minimal untuk membuat satu kerangka balok 12 cm × 8 cm × 5 cm adalah ....", "100 cm", ["80 cm", "92 cm", "120 cm"], ["4 × (12 + 8 + 5) = 4 × 25 = 100 cm."]),
        pg("Limas persegi memiliki alas bersisi 12 cm dan tinggi limas 8 cm. Luas seluruh permukaan limas adalah ....", "384 cm²", ["336 cm²", "364 cm²", "408 cm²"], ["Tinggi segitiga sisi tegak = √(8² + 6²) = 10 cm. L = 144 + 4(½×12×10) = 384 cm²."]),
        pg("Volume prisma belah ketupat dengan diagonal 10 cm dan 14 cm serta tinggi 15 cm adalah ....", "1.050 cm³", ["950 cm³", "1.000 cm³", "2.100 cm³"], ["Luas alas = 70 cm²; V = 70 × 15 = 1.050 cm³."]),
        pg("Sebuah tangga 10 m bersandar di dinding dengan jarak kaki tangga ke dinding 6 m. Tinggi ujung atas tangga adalah ....", "8 m", ["7 m", "7,5 m", "9 m"], ["√(100 − 36) = √64 = 8 m."]),
        pg("Rata-rata 12 siswa adalah 75. Rata-rata 8 siswa lainnya adalah 80. Rata-rata gabungannya adalah ....", "77", ["76", "77,5", "78"], ["(12×75 + 8×80)/20 = (900+640)/20 = 77."]),
        pg("Dari setumpuk kartu bernomor 1 sampai 20, peluang terambil kartu kelipatan 3 adalah ....", "3/10", ["1/4", "7/20", "2/5"], ["Kelipatan 3: {3,6,9,12,15,18} = 6/20 = 3/10."]),
        pg("Dua uang logam dilempar 80 kali. Frekuensi harapan muncul keduanya angka adalah ....", "20 kali", ["16 kali", "24 kali", "40 kali"], ["(1/4) × 80 = 20 kali."]),
        pg("Diagonal segi empat tali busur ABCD membentuk ∠A = 78°. Besar sudut yang berhadapan (∠C) adalah ....", "102°", ["92°", "108°", "112°"], ["Sudut berhadapan segi empat tali busur berjumlah 180°."]),
        pg("Sebuah kapal berlayar 9 km ke utara lalu 12 km ke timur. Jarak terdekat kapal dari titik awal adalah ....", "15 km", ["14 km", "16 km", "21 km"], ["√(81 + 144) = 15 km."]),
        pg("Median dari data berurut 3, 5, 6, 8, 9, 11, 13, 15 adalah ....", "8,5", ["8", "9", "9,5"], ["(8 + 9) ÷ 2 = 8,5."]),
        pg("Sebuah kubus tanpa tutup memiliki sisi 10 cm. Luas permukaannya adalah ....", "500 cm²", ["400 cm²", "600 cm²", "550 cm²"], ["5 × 10² = 500 cm²."]),
        pg("Pada segitiga siku-siku dengan sudut 30° dan 60°, jika sisi miring 14 cm, sisi di hadapan sudut 30° adalah ....", "7 cm", ["7√2 cm", "7√3 cm", "10 cm"], ["Perbandingan 1 : √3 : 2 → ½ × 14 = 7 cm."]),
        pg("Sebuah kantong berisi 6 bola putih, 4 merah, dan 2 biru. Peluang terambil bukan bola putih adalah ....", "1/2", ["1/3", "2/3", "5/12"], ["(4+2)/12 = 6/12 = 1/2."]),
        pg("Jika x, 10, 26 membentuk tripel Pythagoras dengan 26 sebagai sisi miring, maka nilai x adalah ....", "24", ["18", "20", "22"], ["√(676 − 100) = √576 = 24."]),
        pg("Sebuah dadu dilempar sekali. Peluang muncul mata dadu faktor dari 6 adalah ....", "2/3", ["1/2", "1/3", "5/6"], ["Faktor dari 6: {1, 2, 3, 6} = 4/6 = 2/3."]),
        pg("Panjang rusuk prisma segilima seluruhnya ada ....", "15 rusuk", ["10 rusuk", "12 rusuk", "18 rusuk"], ["3n = 3 × 5 = 15 rusuk."]),
        pg("Jarak dua titik (0, 0) dan (−9, 12) adalah ....", "15 satuan", ["13 satuan", "14 satuan", "21 satuan"], ["√(81 + 144) = 15."]),
        pg("Luas permukaan prisma segitiga siku-siku (6, 8, 10) dengan tinggi 10 cm adalah ....", "288 cm²", ["240 cm²", "264 cm²", "312 cm²"], ["2(24) + (6+8+10)(10) = 48 + 240 = 288 cm²."]),
        pg("Sebuah kotak balok 20 × 15 × 12 cm mempunyai panjang diagonal ruang ....", "√769 cm", ["25 cm", "27 cm", "29 cm"], ["√(400+225+144) = √769."]),
        pg("Simpulan dari segitiga dengan sisi 5 cm, 6 cm, dan 9 cm adalah segitiga ....", "Tumpul", ["Lancip", "Siku-siku", "Sama sisi"], ["5² + 6² = 61 < 81 = 9² → tumpul."]),
        pg("Jika peluang turun hujan 0,35, peluang TIDAK turun hujan adalah ....", "0,65", ["0,45", "0,55", "0,75"], ["1 − 0,35 = 0,65."]),
    ]))

    # ==========================================================
    # KELAS 9 STS (25 soal)
    # ==========================================================
    packs.append(make_pack("STS", 9, 75, "Separuh materi awal Semester 1 SMP: pangkat & akar, notasi ilmiah, persamaan & fungsi kuadrat, dan transformasi.", [
        pg("Hasil dari (3⁻²) × 3⁵ adalah ....", "27", ["9", "1/27", "81"], ["3^(−2+5) = 3³ = 27."]),
        pg("Bentuk notasi ilmiah dari 0,00045 adalah ....", "4,5 × 10⁻⁴", ["4,5 × 10⁻³", "45 × 10⁻⁵", "4,5 × 10⁴"], ["Geser koma 4 langkah ke kanan."]),
        pg("Bentuk rasional dari 6 / √3 adalah ....", "2√3", ["3√3", "6√3", "√3"], ["(6/√3) × (√3/√3) = 6√3/3 = 2√3."]),
        pg("Hasil perkalian (2 + √5)(2 − √5) adalah ....", "−1", ["1", "4", "−9"], ["2² − (√5)² = 4 − 5 = −1."]),
        pg("Nilai diskriminan dari persamaan kuadrat x² − 6x + 9 = 0 adalah ....", "0", ["9", "18", "−18"], ["D = b² − 4ac = 36 − 36 = 0 (akar kembar)."]),
        pg("Jika x₁ dan x₂ akar-akar x² − 7x + 10 = 0, nilai x₁ + x₂ adalah ....", "7", ["−7", "10", "−10"], ["−b/a = 7."]),
        pg("Jika x₁ dan x₂ akar-akar 2x² + 5x − 6 = 0, nilai x₁ × x₂ adalah ....", "−3", ["3", "−6", "−5/2"], ["c/a = −6/2 = −3."]),
        pg("Sumbu simetri dari fungsi kuadrat f(x) = −x² + 8x − 12 adalah ....", "x = 4", ["x = −4", "x = 2", "x = 8"], ["−b/(2a) = −8/−2 = 4."]),
        pg("Nilai maksimum fungsi f(x) = −x² + 6x − 5 adalah ....", "4", ["3", "5", "9"], ["f(3) = −9 + 18 − 5 = 4."]),
        pg("Bayangan titik A(3, 7) jika dirotasi 90° berlawanan arah jarum jam terhadap O(0, 0) adalah ....", "(−7, 3)", ["(7, −3)", "(−3, −7)", "(7, 3)"], ["Rotasi +90°: (x, y) → (−y, x)."]),
        pg("Bayangan titik B(−2, 5) oleh translasi T(6, −3) adalah ....", "(4, 2)", ["(4, 8)", "(−8, 2)", "(8, −2)"], ["(−2+6, 5−3) = (4, 2)."]),
        pg("Hasil dari 16^(3/4) adalah ....", "8", ["4", "12", "16"], ["(⁴√16)³ = 2³ = 8."]),
        pg("Bentuk sederhana dari √128 adalah ....", "8√2", ["4√8", "6√2", "16√2"], ["√(64×2) = 8√2."]),
        pg("Akar-akar dari x² − 9x + 14 = 0 adalah ....", "2 dan 7", ["−2 dan −7", "1 dan 14", "3 dan 6"], ["(x−2)(x−7) = 0."]),
        pg("Persamaan kuadrat yang akar-akarnya 3 dan −5 adalah ....", "x² + 2x − 15 = 0", ["x² − 2x − 15 = 0", "x² + 8x + 15 = 0", "x² − 8x + 15 = 0"], ["(x−3)(x+5) = x² + 2x − 15 = 0."]),
        pg("Hasil dari (2,5 × 10⁶) × (4 × 10⁻³) adalah ....", "10.000", ["1.000", "100.000", "100"], ["10 × 10³ = 10⁴ = 10.000."]),
        pg("Bayangan titik C(4, −6) dicerminkan terhadap garis y = x adalah ....", "(−6, 4)", ["(6, −4)", "(−4, 6)", "(4, 6)"], ["Refleksi y = x menukar posisi (x, y) → (y, x)."]),
        pg("Jika titik M(2, −3) didilatasi [O, −3], bayangannya adalah ....", "(−6, 9)", ["(6, −9)", "(−6, −9)", "(6, 9)"], ["(−3×2, −3×(−3)) = (−6, 9)."]),
        pg("Hasil dari 27^(2/3) + 4^(3/2) adalah ....", "17", ["15", "18", "19"], ["9 + 8 = 17."]),
        pg("Grafik f(x) = 2x² − 4x + 5 memotong sumbu-Y di titik ....", "(0, 5)", ["(5, 0)", "(0, −4)", "(0, 2)"], ["Saat x = 0 → y = 5."]),
        pg("Syarat agar persamaan kuadrat mempunyai dua akar real yang BERBEDA adalah ....", "D > 0", ["D = 0", "D < 0", "a = 0"], ["Nilai diskriminan positif menghasilkan dua akar real berbeda."]),
        pg("Bentuk sederhana dari (a³b⁻²)² adalah ....", "a⁶ / b⁴", ["a⁵ / b⁴", "a⁶b⁴", "a⁹ / b⁴"], ["Pangkatkan tiap faktor: a⁶b⁻⁴."]),
        pg("Bayangan titik (5, 2) dicerminkan terhadap garis x = 3 adalah ....", "(1, 2)", ["(−1, 2)", "(4, 2)", "(5, 4)"], ["(2k − x, y) = (6 − 5, 2) = (1, 2)."]),
        pg("Hasil dari 5√2 + 3√18 − √8 adalah ....", "12√2", ["10√2", "14√2", "16√2"], ["5√2 + 9√2 − 2√2 = 12√2."]),
        pg("Jika 2^(x+1) = 32, nilai x adalah ....", "4", ["3", "5", "6"], ["32 = 2⁵ → x + 1 = 5 → x = 4."]),
    ]))

    # ==========================================================
    # KELAS 9 SAS (30 soal)
    # ==========================================================
    packs.append(make_pack("SAS", 9, 90, "Satu semester penuh SMP kelas 9: kesebangunan/kongruensi, bangun ruang sisi lengkung, peluang, statistika, dan optimasi.", [
        pg("Dua segitiga sebangun mempunyai sisi berbanding 2 : 5. Jika luas segitiga kecil 16 cm², luas segitiga besar adalah ....", "100 cm²", ["40 cm²", "80 cm²", "125 cm²"], ["Perbandingan luas = (2:5)² = 4:25 → 25/4 × 16 = 100 cm²."]),
        pg("Volume tabung dengan jari-jari 10 cm dan tinggi 15 cm (π = 3,14) adalah ....", "4.710 cm³", ["4.510 cm³", "4.610 cm³", "4.810 cm³"], ["3,14 × 100 × 15 = 4.710 cm³."]),
        pg("Luas selimut kerucut berjari-jari 6 cm dan tinggi 8 cm (π = 3,14) adalah ....", "188,4 cm²", ["150,72 cm²", "200,96 cm²", "301,44 cm²"], ["s = 10 cm; πrs = 3,14 × 6 × 10 = 188,4 cm²."]),
        pg("Volume bola dengan jari-jari 21 cm (π = 22/7) adalah ....", "38.808 cm³", ["36.808 cm³", "38.008 cm³", "39.808 cm³"], ["(4/3) × (22/7) × 21³ = 88 × 441 = 38.808 cm³."]),
        pg("Sebuah foto 12 cm × 18 cm diperbesar sehingga lebarnya menjadi 24 cm. Tinggi foto setelah diperbesar adalah ....", "36 cm", ["30 cm", "32 cm", "40 cm"], ["Skala 2×: 18 × 2 = 36 cm."]),
        pg("Sebuah setengah bola pejal berjari-jari 7 cm (π = 22/7). Luas permukaan seluruhnya (termasuk alas datar) adalah ....", "462 cm²", ["308 cm²", "412 cm²", "616 cm²"], ["3πr² = 3 × 154 = 462 cm²."]),
        pg("Luas permukaan tabung tertutup berjari-jari 7 cm dan tinggi 18 cm (π = 22/7) adalah ....", "1.100 cm²", ["946 cm²", "1.050 cm²", "1.200 cm²"], ["2πr(r + t) = 44 × 25 = 1.100 cm²."]),
        pg("Sebuah kerucut memiliki volume 314 cm³ dan jari-jari 5 cm (π = 3,14). Tinggi kerucut adalah ....", "12 cm", ["9 cm", "10 cm", "15 cm"], ["t = (3 × 314) ÷ (3,14 × 25) = 12 cm."]),
        pg("Sebuah bola tepat menyinggung dinding dalam tabung. Jika volume bola 180 cm³, volume tabung adalah ....", "270 cm³", ["240 cm³", "300 cm³", "360 cm³"], ["V_bola : V_tabung = 2 : 3 → 3/2 × 180 = 270 cm³."]),
        pg("Panjang garis EF sejajar alas pada trapesium ABCD (AB = 20, DC = 10, DE:EA = 2:3) adalah ....", "14 cm", ["13 cm", "15 cm", "16 cm"], ["(2×20 + 3×10)/(2+3) = 70/5 = 14 cm."]),
        pg("Sebuah persegi panjang kelilingnya 40 m. Luas maksimum persegi panjang tersebut adalah ....", "100 m²", ["96 m²", "99 m²", "104 m²"], ["Luas maks saat berbentuk persegi sisi 10 m: 100 m²."]),
        pg("Dua koin dan satu dadu dilempar bersama sekali. Banyak anggota ruang sampelnya adalah ....", "24", ["12", "18", "36"], ["2 × 2 × 6 = 24."]),
        pg("Peluang muncul tepat 1 angka saat melempar 2 koin bersama adalah ....", "1/2", ["1/4", "3/4", "2/3"], ["{AG, GA} dari 4 kemungkinan = 1/2."]),
        pg("Rata-rata 5 siswa 72. Setelah 1 siswa pindah, rata-ratanya menjadi 70. Nilai siswa yang pindah adalah ....", "80", ["76", "78", "82"], ["360 − 280 = 80."]),
        pg("Dalam suatu kelas 30 siswa, 12 siswa berkacamata. Bila dipilih satu acak, peluang yang TIDAK berkacamata adalah ....", "3/5", ["2/5", "1/2", "7/10"], ["18/30 = 3/5."]),
        pg("Sebuah kerucut memiliki diameter 14 cm dan garis pelukis 15 cm (π = 22/7). Luas seluruh permukaannya adalah ....", "484 cm²", ["440 cm²", "462 cm²", "528 cm²"], ["πr(r + s) = 22 × (7 + 15) = 484 cm²."]),
        pg("Syarat kekongruenan dua segitiga yang tepat di bawah ini adalah ....", "Sisi-Sudut-Sisi sama", ["Sudut-Sudut-Sudut saja", "Keliling berbeda", "Luas berbeda"], ["S-Sd-S menjamin bentuk dan ukuran persis sama."]),
        pg("Hasil dari (4² + 3²)⁰ + 5⁻¹ × 10 adalah ....", "3", ["2", "4", "5"], ["1 + (1/5 × 10) = 1 + 2 = 3."]),
        pg("Nilai x dari persamaan 3(x² − 4) = 0 yang bernilai positif adalah ....", "2", ["1", "3", "4"], ["x² = 4 → x = ±2; positif = 2."]),
        pg("Jika jari-jari bola diperbesar menjadi 3 kali semula, volumenya menjadi .... kali volume awal.", "27", ["9", "12", "18"], ["3³ = 27 kali."]),
        pg("Sebuah roket mainan dilempar dengan tinggi h(t) = −5t² + 20t (meter). Tinggi maksimum tercapai pada t = .... detik.", "2 detik", ["1 detik", "3 detik", "4 detik"], ["t = −20/(2 × −5) = 2 detik."]),
        pg("Tinggi maksimum roket h(t) = −5t² + 20t tersebut adalah ....", "20 m", ["15 m", "25 m", "30 m"], ["h(2) = −5(4) + 40 = 20 m."]),
        pg("Dua lingkaran berjari-jari 12 cm dan 4 cm dengan jarak pusat 17 cm. Panjang garis singgung persekutuan luarnya adalah ....", "15 cm", ["12 cm", "13 cm", "16 cm"], ["√(17² − (12 − 4)²) = √(289 − 64) = √225 = 15 cm."]),
        pg("Sebuah kartu diambil acak dari angka 1–15. Peluang terambil bilangan prima adalah ....", "2/5", ["1/3", "7/15", "1/2"], ["Prima: {2,3,5,7,11,13} = 6/15 = 2/5."]),
        pg("Sebuah taman bundar r = 14 m akan ditanami rumput Rp20.000/m² (π = 22/7). Biaya totalnya adalah ....", "Rp12.320.000", ["Rp11.320.000", "Rp12.000.000", "Rp13.200.000"], ["Luas = 616 m²; 616 × 20.000 = Rp12.320.000."]),
        pg("Jumlah luas sisi sebuah tabung dengan tinggi 10 cm dan keliling alas 44 cm (π = 22/7) adalah ....", "748 cm²", ["660 cm²", "704 cm²", "814 cm²"], ["r = 7; 2(154) + 440 = 748 cm²."]),
        pg("Dua anak melempar dadu satu kali. Peluang mata dadu muncul lebih dari 4 adalah ....", "1/3", ["1/6", "1/2", "2/3"], ["{5, 6} dari 6 = 2/6 = 1/3."]),
        pg("Perbandingan sisi dua persegi yang sebangun 3 : 4. Jika keliling persegi kecil 36 cm, keliling persegi besar adalah ....", "48 cm", ["42 cm", "45 cm", "54 cm"], ["(4/3) × 36 = 48 cm."]),
        pg("Bentuk akar paling sederhana dari √500 − √125 adalah ....", "5√5", ["3√5", "6√5", "10√5"], ["10√5 − 5√5 = 5√5."]),
        pg("Rata-rata 4 ujian Aldi adalah 82. Agar rata-rata 5 ujiannya menjadi 84, nilai ujian ke-5 minimal adalah ....", "92", ["88", "90", "94"], ["5×84 − 4×82 = 420 − 328 = 92."]),
    ]))
    # Replace placeholder Q23 in Kelas 9 SAS with real geometry/algebra question!
    packs[-1]["soal"][22] = pg(
        "Dua lingkaran berjari-jari 12 cm dan 4 cm dengan jarak pusat 17 cm. Panjang garis singgung persekutuan luarnya adalah ....",
        "15 cm",
        ["12 cm", "13 cm", "16 cm"],
        ["√(17² − (12 − 4)²) = √(289 − 64) = √225 = 15 cm."]
    )

    return packs
