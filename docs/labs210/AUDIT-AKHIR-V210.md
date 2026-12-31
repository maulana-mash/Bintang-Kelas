# Audit akhir Bintang Kelas 2.1

**PERLU PERBAIKAN — tahan build rilis, signing dan distribusi AGY.** Build lokal pada salinan khusus pengujian dapat digunakan. Keputusan ini berlaku untuk snapshot kode kerja pada basis 7197e85 dengan integrasi Gemini dan penyempurnaan visual Codex. Nomor baris mengikuti sumber pada waktu audit.

Acuan utama adalah materi-v210/LAPORAN-GEMINI.md dan materi-v210/UNTUK-CODEX.md. Ketiga pengujian yang diminta lulus, tetapi pengujian penerimaan tambahan mereproduksi lima masalah di bawah. Perbaikan logika pada daftar temuan belum diterapkan. Jangan menandai masalah selesai hanya karena rangkaian tes awal lulus.

## Temuan dan syarat uji ulang Gemini

### 1. P0 — hasil mini-lab terlihat sebelum soal dijawab

Berkas web/js/labLogic210.js baris 751–771, 818–825, 858–890, 926–947 dan 1140–1149. hideAnswer menyembunyikan blok hasil utama. Jalur perbandingan dan penyimpanan masih menghitung serta menampilkan hasil.

- Buka mini-lab suhu untuk soal 25 °C ke °F sebelum menjawab. Ketuk Bandingkan dua kali. Kedua kolom memperlihatkan 77 °F. Ketuk Catat. Catatan yang tampil juga memperlihatkan 77 °F beserta rumusnya.
- Terapkan satu kebijakan penyembunyian pada perbandingan, catatan lama dan baru, narasi, penjelasan, bantuan, prediksi, pemilihan tantangan dan kontrol yang memuat jawaban. Gunakan nilai analog jika perlu. Uji tiga jalur jawaban berupa angka, nama objek dan waktu. Setelah percobaan jawaban, pulihkan informasi sesuai status soal. Pastikan jawaban, skor, waktu dan fokus soal semula tetap utuh.

### 2. P0 — Hukum Ohm memberi bintang untuk arus yang salah

Berkas web/js/labData210.js baris 1442–1469 dan 1879–1881, web/js/labLogic210.js baris 595–600 dan 803–810. Panel menghitung hambatan gabungan, pemeriksa tantangan memakai hanya R1. Visual di web/js/labs210/art.js pada cabang smp-ohm juga belum membedakan dua resistor seri dan paralel.

- Buka tantangan Arus Tepat 2 Ampere. Atur seri, R1 6 Ω, R2 10 Ω dan tegangan 12 V. Panel benar menampilkan 16 Ω, 0,75 A dan 9 W. Banner menyatakan 2 A dan memberikan +1 bintang. Bukti pada audit-ohm.png.
- Gunakan hasil mesin hitung yang sama untuk penilaian, penjelasan dan diagram. Jika tantangan memang khusus resistor tunggal, batasi mode secara eksplisit. Uji 2 A, 0,5 A, 4/3 A serta contoh negatif seri dan paralel. Pastikan tidak ada bonus dan centang harian saat hasil berbeda.

### 3. P1 — target awal bisa lolos setelah tindakan yang tidak memenuhi instruksi

Berkas web/js/labLogic210.js baris 730–745, 803–810, web/js/labData210.js baris 1744 dan web/tests/test-labs210.cjs baris 35–49.

- Seluruh 135 pemeriksa menolak acted=false. Namun 12 pemeriksa bernilai benar pada parameter awal bila hanya acted diganti menjadi true. Ini daftar risiko, bukan 12 kasus lolos otomatis ketika halaman dibuka.
- Kasus terkonfirmasi lewat UI pada sd-jam/c1. Target 08.17 format 24 jam. Kondisi awal 08.17. Cukup ganti format ke 12 jam tanpa memindah jarum dan tantangan menyatakan berhasil. Pemeriksaan mengabaikan format yang diwajibkan.
- Terapkan aksi relevan atau keberhasilan transisi dari kondisi belum memenuhi target. Untuk tugas pengamatan, syaratnya dapat berupa pemilihan objek yang diminta secara sadar. Uji negative case per tantangan berupa pembukaan, perubahan parameter tidak relevan, reset, prediksi saja dan pergantian tab. Daftar 12 ID ada di release-audit.json.

### 4. P1 — cadangan yang tidak valid dapat melewati batas 45 bintang

Berkas web/js/transfer.js baris 75–120 dan 201–202, web/js/wallet.js baris 83–106, web/js/labLogic210.js baris 69–75, 126–138 dan 156–186.

- Jalur normal berhasil. Pemanggilan fungsi pencatatan atas 135 ID sebanyak dua putaran menghasilkan 45 entri ledger dan 45 bintang yang bertahan setelah reload. Pada dua profil dalam satu keluarga, A mendapat 1, B mendapat 1 dan A tidak mendapat bonus ulang. Impor ulang cadangan sah lulus.
- Kasus berbeda pada pengujian fungsi mergeLearning asli dengan cadangan uji sintetis. Untuk 45 kunci G-lab210- yang valid, masing-masing bernilai 3, hasil gabungan bag.best mencapai 135. Batas tampilan 45 tidak membatasi saldo. Uji ini menjalankan fungsi penggabungan dengan data tiruan dan stub untuk utilitas di luar saldo, tanpa mengimpor data ke profil pengguna.
- Validasi akhiran ID terhadap katalog, batasi skor lab ke 0 atau 1 di scores dan bag.best, cocokkan ledger dan kunci tujuan impor. Tolak ID tantangan tak dikenal. Uji melalui file impor aktual pada profil kosong maupun terisi, profil baru dengan ID berbeda, cadangan rusak dan impor ulang.

### 5. P1 — sebagian tuas tidak dapat diseimbangkan memakai kontrol yang tersedia

Berkas web/js/labData210.js baris 1411–1438 dan web/js/labs210/catalog.js baris 245. achievable hanya memeriksa rentang 1–20. Kontrol gaya menerima bilangan bulat.

- Dari 540 kombinasi jenis, posisi dan beban, ada 243 yang dinyatakan dapat dicapai walaupun gaya yang diminta tidak berada pada langkah kontrol. Contoh jenis I, posisi 4, beban 8 N. Diperlukan 32/6 N. Nilai 5 dan 6 sama-sama gagal.
- Bedakan nilai matematis dari nilai yang dapat dipilih. Gunakan pecahan eksak melalui pengaturan khusus atau nyatakan perlu perubahan beban/posisi secara tepat. Jangan menyebut semua kegagalan di luar rentang sebagai lebih dari 20 N karena sebagian kurang dari 1 N.

## Cakupan audit dan hasil positif

- web/build.cjs 34–42 dan web/js/labMap210.js 3. Lima modul visual, peta, data dan logika masuk sekali. Peta runtime sama dengan JSON. 1.330 entri valid secara struktural menuju 44 Lab. paud-jam tidak memiliki pemetaan langsung. Ketepatan materi seluruh 1.330 soal tidak diaudit manual. Enam contoh audit lama masuk tes Gemini.
- web/js/app.js 312 dan 388, web/js/family.js 20 dan 205, web/js/labs200.js 7–46, web/js/learn.js 282–287 dan 536–542, web/js/labLogic210.js 393–409, 501, 780, 1165 dan 1210–1212. Router, profil, galeri, tab kelas dan mini-lab memiliki jalur pembersihan. Empat siklus mount/destroy dan home/off tidak menyisakan RAF yang terlacak, sinyal listener aktif atau popover. Ini pemeriksaan siklus terarah, bukan pengujian memori jangka panjang.
- web/styles.css mulai 12021. Tidak ditemukan selector yang menimpa .kl210 secara langsung. .kl210info ditata khusus pada wadah beranda. Ringkasan yang diminta dihapus dari web/js/labLogic210.js sekitar 454–465. Judul utama hanya tampak sekali. Panel kamera dilipat. Ada dua tempat untuk memilih planet atau bentuk, berupa gambar interaktif dan alternatif pilihan teks. Kontrol prisma dan tinggi dinding yang dipasok adapter tidak digandakan dalam panel visual.
- web/js/daily.js 78–83, web/js/transfer.js 22–61, 193–205, web/js/parent_report.js 182–187, 452–460, 631–640. Uji normal Misi Harian, progres, ekspor dan impor ulang, ringkasan orang tua serta unduhan PDF lulus. web/js/studio19.js mencakup enam Arena, uji fungsional Gemini lulus. Dua timer terbatas pada kartu dan jalur Bip tidak menunjukkan loop RAF persisten.
- 1.440 kombinasi jam dan menit menghasilkan sudut dan durasi ke tengah malam yang tepat. Uji jam 23.30 ke 01.15 menghasilkan 105 menit. Uji 1.200 tabung untuk dua π, 100 skala panjang dan luas, 7.500 konfigurasi hitung Ohm dan 201 suhu lulus untuk nilai numerik. Contoh 12,5 ml = 0,0125 L, 1/3 ≈ 0,3333 dan 1/2 = 0,5 lulus pada mesin rumus. Hasil matematis tidak menjamin pemeriksa tantangan setara.
- Semua 45 Lab dibuka dalam browser offline, 350 keadaan parameter diuji pada komponen, navigasi 15 bentuk dan 38 provinsi serta ketukan, geser dan cubit globe lulus. Pengujian desktop/mobile melalui Playwright tidak menggantikan perangkat MuMu/Xiaomi.

## Empat usulan visual yang langsung diterapkan

1. Lima pilihan budaya memakai aset lokal. Tongkonan dan Rumah Betang ditambahkan ke tiga rumah lama. Rujukan web/js/nusantara.js dan web/NUSANTARA.md.
2. Prisma 3 sekarang menyelaraskan geometri, jaring-jaring dan ukuran varian beraturan atau siku-siku dengan mode di panel Gemini.
3. Skala mencapai 1 banding 1.000. Tinggi dinding juga mengikuti kontrol. Pemilihan pintasan lalu perubahan manual menggunakan data yang sama.
4. Pemeriksaan bukti yang tepat memberi umpan balik teks dan animasi singkat yang menghormati preferensi gerak terbatas.

Sumber visual lain menggunakan [NASA Science](https://science.nasa.gov/solar-system/planets/) untuk konteks planet dan [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) untuk daratan globe serta garis pantai. Penanda provinsi merupakan perkiraan lokasi. Pratinjau offline memuat 22 berkas tertanam termasuk atlas lab210-play.webp. Gunakan dokumen ini untuk menggantikan status teknis serah terima sebelumnya.

## Menjalankan ulang

```powershell
node tools/audit-labs210/map-check.cjs
node tools/audit-labs210/build-check.cjs
node web/tests/test-labs210.cjs
node tools/audit-labs210/test.cjs
node tools/audit-labs210/portable.cjs
node tools/audit-labs210/touch.cjs
node tools/audit-labs210/build-check.cjs artifacts/labs210
node tools/audit-labs210/build-check.cjs artifacts/labs210 --audit
```

Tiga pemeriksaan yang diminta lulus. Perintah terakhir mengembalikan kode 2 saat temuan tambahan terulang. Setelah perbaikan, sesuaikan tes negatif untuk menerima kontrol yang sengaja disembunyikan, tanpa mengendurkan pemeriksaan hasil. Serahkan hasil perbaikan untuk audit ulang sebelum AGY membuat rilis. Tidak ada APK yang ditandatangani atau diunggah.
