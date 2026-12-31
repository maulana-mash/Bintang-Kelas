# Laboratorium Koko 2.1 — paket visual Codex

Status siap integrasi Gemini, basis lokal Bintang Kelas 2.0.2 pada 7197e85. Tidak ada perubahan oleh Codex pada modul aplikasi lama, daftar build utama, progres anak, wallet, versi, APK atau publikasi. Seluruh pratinjau beroperasi terpisah dari data anak. Buka PRATINJAU.html di folder ini, atau gunakan satu berkas Laboratorium-Koko-45-Lab.html hasil perintah portable.cjs.

## Untuk Gemini yang sudah memulai pekerjaan

Lanjutkan implementasi yang sedang berjalan. Jangan membuat ulang peta soal atau menimpa direktori kerja. Baca PROMPT-GEMINI-APP.md versi terakhir beserta Audit-Lab.md dan Diskusi-v2.1.md. Rujuk katalog aktual alih-alih menyalin parameter dari riwayat chat. Muat kelima modul berikut pada web/build.cjs setelah ui dan sebelum labs200, satu kali saja.

```js
'labs210/catalog',
'labs210/art',
'labs210/space',
'labs210/studio',
'labs210/awards',
```

| Berkas di web/js/labs210 | Fungsi |
|---|---|
| catalog.js | 45 ID unik. PAUD/TK 8, SD 22, SMP 15. Skema fields dan defaults |
| art.js | Gambar Canvas, atlas makanan dan tubuh, instrumen, diagram, peta |
| space.js | Proyeksi geometri 3D, jaring-jaring, ruangan, orbit |
| studio.js | KokoLab210.gallery, mount, home, kontrol, interaksi, suara dan lifecycle |
| awards.js | KokoLab210.badges, sembilan ilustrasi SVG tanpa logika hadiah |

Dua aset baru di web/assets adalah lab210-food.webp (16 gambar) dan lab210-body.webp (9 gambar). Keduanya dibuat dengan Imagegen untuk proyek ini. Gunakan assetPath dari ui.js. Font Fredoka dan Nunito, Koko, pendamping, objek magnet, dan ilustrasi rumah Nusantara memakai berkas proyek yang sudah ada. Garis pantai Indonesia disederhanakan dan dibulatkan untuk Canvas dari Natural Earth 1:50m Admin 0 Countries, fitur IDN ([sumber](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson), [domain publik](https://www.naturalearthdata.com/about/terms-of-use/)). Titik mewakili kelompok wilayah untuk navigasi, bukan batas administrasi atau pusat provinsi.

### Catatan implementasi

- Salin state per percobaan. Handler onChange menerima snapshot lengkap setelah normalisasi rentang. Nilai dapat berubah bersamaan, misalnya menit 59 ke 00. Gunakan view.set untuk perubahan dari logika, lalu baca view.get. view.feedback tidak memberikan bintang. Gunakan destroy sebelum meninggalkan halaman dan setiap kali menutup dialog.
- Sembunyikan jawaban misi dengan hideAnswer dan tinjau juga kontrol yang mungkin membocorkan angka. Jika tugas meminta anak menemukan input, tampilkan soal latihan analog dengan nilai berbeda atau sembunyikan field terkait lewat wadah khusus Gemini.
- Perbandingan geometri menyesuaikan tiap benda ke bingkainya. Rasio volume harus dihitung dari data asli. Irisan menggunakan skala tetap. Bola menggunakan irisan lintang. Tabung berongga menampilkan permukaan dalam dan luar secara terpisah. Kontrol fill adalah ketinggian cairan dalam persen, bukan persentase volume. Untuk tuas panjang total ilustrasi adalah 10 satuan. pivot pada jenis II berarti posisi beban dan pada jenis III posisi kuasa. Titik tumpu jenis II dan III berada di 0.
- Gambar edukatif bersifat ilustratif. Skala orbit, bayangan gerhana, instrumen, tubuh, optik, cuaca, pertumbuhan dan perubahan wujud perlu didampingi keterangan, data, rumus dan validasi materi. Ilustrasi pencernaan memperlihatkan jalur utama. Peta saat ini memberi 7 pilihan wilayah dan budaya menyediakan 3 contoh rumah. Materi lengkap provinsi, bank soal, mode lanjutan pelajaran, 6 permainan lama dan logika pengukuran berada di bagian integrasi. Catat kebutuhan visual tambahan pada materi-v210/UNTUK-CODEX.md.
- Kamera menggunakan proyeksi ortografis dan pengurutan bidang di Canvas lokal, tanpa Three.js. Tepi transparan atau benda berpotongan dapat memperlihatkan urutan bidang kurang sempurna. Uji ulang di Android. Gerak otomatis menghormati prefers-reduced-motion. Bunyi dibatasi durasi dan dipicu interaksi.
- Bonus terbatas yang diusulkan adalah 1 bintang untuk keberhasilan tantangan pertama di tiap Lab per profil, maksimal 45. Implementasi ledger, migrasi, hadiah, profil, tantangan, narasi dan Misi Harian harus diperiksa pada hasil Gemini. Pratinjau tidak mengubah saldo.

## Bukti dan cara mengulang

Jalankan dari root proyek. Semua pemeriksaan browser menggunakan playwright-core lokal dan Microsoft Edge. Output pratinjau dan tangkapan layar default masuk ke artifacts/labs210. CHANNEL bisa mengubah browser Chromium yang dipakai.

| Perintah | Hasil saat serah terima |
|---|---|
| node tools/audit-labs210/test.cjs | Lulus 45 Lab pada 320, 360, 390, 768 dan 1180 px tanpa luapan halaman. Interaksi parameter pada 360 px, jam tengah malam, drag menit, sentuhan piring, favorit, cari, catatan, layar besar, penghentian animasi, uji gerak gravitasi |
| node tools/audit-labs210/solids.cjs | Menghasilkan lembar 15 model tertutup dan terbuka untuk diperiksa visual |
| node tools/audit-labs210/portable.cjs | Lulus pratinjau offline dengan 19 berkas tertanam termasuk font. 45 Lab, 9 lencana, 225 keadaan geometri dirender tanpa kesalahan |
| node tools/audit-labs210/build-check.cjs | Berhasil menggabungkan bintang.js dan Bintang-Kelas.html di salinan sementara dengan modul visual. Tidak membuktikan rute aplikasi sudah memanggil adapter |
| node tools/audit-labs210/map-check.cjs | 1.330 entri pada snapshot pemetaan sementara dari materi-v210, nol ketidakcocokan ID, nama field, pilihan, rentang atau langkah. Jalankan ulang bila berkas berubah |

Tidak ada pengujian kebenaran pedagogis seluruh soal, pengecekan seluruh orientasi objek, pengujian data produksi, instalasi Android, signing atau deployment. Uji browser bukan pengganti pengujian MuMu dan Xiaomi. Setelah integrasi Gemini, Codex mengaudit hasil aktual lebih dulu, kemudian AGY menjalankan rebuild dan pengujian perangkat sesuai instruksi pemilik.
