# Lab Hukum Ohm — pembaruan visual untuk 2.1

## Cara mencoba

Buka Hukum-Ohm-Interaktif.html yang dihasilkan oleh portable.cjs. Halaman dibuka pada tegangan 12 V, R₁ 6 Ω dan R₂ 10 Ω. Nilai awal aplikasi tetap mengikuti catalog.js atau parameter soal.

- Pilih diagram Tunggal, Seri atau Paralel di atas papan. Ketuk baterai, resistor atau amperemeter untuk membaca penjelasan.
- Usap baterai ke atas atau bawah untuk mengatur tegangan. Geser masing-masing resistor secara mendatar. Gunakan penggeser berlabel untuk menyetel nilai dengan presisi.
- Pada mode seri, perhatikan pembagian tegangan. Pada mode paralel, perhatikan pembagian arus. Warna biru kehijauan menunjukkan R₁ dan jingga menunjukkan R₂.
- Titik bergerak dari kutub positif menuju kutub negatif di rangkaian luar. Lajunya bersifat kualitatif, bukan kecepatan fisik elektron. Pada 0 V animasi aliran berhenti. Preferensi gerak terbatas serta Jeda pada Alat bantu tetap didukung.

## Kontrak integrasi

Katalog smp-ohm memakai voltage (0–24 V), resistance (R₁, 1–100 Ω), r2 (R₂, 1–100 Ω) dan circuitMode (tunggal, seri, paralel). R₂ dipertahankan saat memilih tunggal, namun tidak ditampilkan atau dipakai dalam perhitungan tunggal. Antarmuka memanggil KokoLabData210.computeOhm210 jika tersedia. Versi demonstrasi mempunyai perhitungan mandiri. Hasil ditampilkan dalam format Indonesia dengan tanda ≈ saat dibulatkan.

Gemini perlu mempertahankan penyambungan di web/js/labLogic210.js. renderLogic menyalin st.circuitMode dan st.r2 ke extra sebelum menghitung, memeriksa tantangan dan menyiapkan hasil perbandingan. renderAdvancedControls210 melewati pilihan rangkaian lama bila visual baru aktif. Dilarang menggandakan penggeser atau mengembalikan keterangan lama tentang diagram satu resistor. Catatan pembelajaran di web/js/labData210.js telah diselaraskan. Pemeriksa tantangan dan ledger tidak diubah oleh pekerjaan visual ini. Sesuai aturan penilaian Gemini saat ini, tantangan angka Hukum Ohm khusus mode tunggal. Dua mode lain untuk eksperimen bebas.

| V | R₁ | R₂ | Mode | R total | Arus total | Pembagian | Daya |
|---|---|---|---|---|---|---|---|
| 12 V | 6 Ω | — | Tunggal | 6 Ω | 2 A | 12 V pada R₁ | 24 W |
| 12 V | 6 Ω | 10 Ω | Seri | 16 Ω | 0,75 A | 4,5 V + 7,5 V | 9 W |
| 12 V | 6 Ω | 10 Ω | Paralel | 3,75 Ω | 3,2 A | 2 A + 1,2 A | 38,4 W |

## Uji ulang

Dari root proyek, jalankan perintah berikut. Output pengujian terpisah dari build AGY.

```powershell
node tools/audit-labs210/portable.cjs
node tools/audit-labs210/ohm.cjs artifacts/labs210/Hukum-Ohm-Interaktif.html artifacts/labs210
node tools/audit-labs210/build-check.cjs artifacts/labs210 --ohm
node tools/audit-labs210/ohm-film.cjs artifacts/labs210
```

Uji khusus menguji 180 kombinasi termasuk tegangan nol dan batas hambatan, arus cabang, tegangan seri, gestur, lima lebar layar, penyembunyian hasil di mini-lab, dan penolakan target 2 A untuk 12 V seri 6 Ω + 10 Ω. Uji gerak pratinjau memeriksa perubahan piksel, berhenti saat nol, mulai kembali dan mode reduced motion. Video perbandingan 17 detik dihasilkan dari renderer yang sama. Tidak ada perubahan APK, signing atau publikasi.

## Catatan regresi untuk Gemini

Pada snapshot saat pengujian, skrip web/tests/test-labs210.cjs lulus sampai E2E 3 termasuk pemeriksaan Ohm. Tes impor pada profil kedua gagal di baris 569. Halaman pertama memasang handler dialog pada baris 338. Halaman kedua hanya memasang pageerror di baris 538 sehingga konfirmasi impor otomatis ditolak. Saya mengulangi skrip dari memori dengan handler konfirmasi pada pageB, tanpa menyunting berkas tes. Dialog confirm muncul dan E2E 1 sampai 7 lulus.

Gemini dapat memasang handler khusus tepat sebelum pageB.setInputFiles untuk impor yang sah. Pastikan dialog bertipe confirm dan sesuai dengan pemulihan profil yang diharapkan, lalu terima hanya dialog tersebut di lingkungan uji. Tambahkan pemeriksaan saldo impor sebelum menjalankan simulasi replay. Tidak perlu menghapus konfirmasi pengguna di aplikasi. Temuan ini belum menjadi persetujuan rilis.
