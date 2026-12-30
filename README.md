<p align="center">
  <a href="https://github.com/maulana-mash/Bintang-Kelas/releases/tag/v2.0.0-rc1">
    <img src="web/assets/logo-mark.svg" alt="Logo Bintang Kelas" width="140" />
  </a>
</p>

<h1 align="center">Bintang Kelas</h1>

<p align="center">
  <strong>Petualangan Belajar Interaktif PAUD, TK, SD, dan SMP Bersama Koko</strong><br />
  Aplikasi edukasi lintas platform berbasis Web, Android, dan iOS dengan pembahasan langkah demi langkah, 17 dunia belajar, profil keluarga ber-PIN, serta akses penuh tanpa iklan maupun biaya langganan.
</p>

<p align="center">
  <a href="https://github.com/maulana-mash/Bintang-Kelas/releases/tag/v2.0.0-rc1"><img src="https://img.shields.io/badge/Uji%20Internal-v2.0.0--rc1-18181b?style=for-the-badge&labelColor=333333" alt="Uji internal v2.0.0-rc1" /></a>
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Web-18181b?style=for-the-badge&labelColor=333333" alt="Platform" />
  <img src="https://img.shields.io/badge/Capacitor-8.7-18181b?style=for-the-badge&labelColor=333333" alt="Capacitor 8" />
  <img src="https://img.shields.io/badge/Offline%20First-Tanpa%20Iklan-18181b?style=for-the-badge&labelColor=333333" alt="Offline First" />
</p>

<p align="center">
  <a href="#pratinjau-antarmuka">Pratinjau</a> &bull;
  <a href="#fitur-utama">Fitur Utama</a> &bull;
  <a href="#unduh-dan-instalasi">Unduh APK</a> &bull;
  <a href="#pengembangan-dan-build">Build Source</a> &bull;
  <a href="#deployment-web-vercel">Vercel</a> &bull;
  <a href="#struktur-proyek">Struktur</a> &bull;
  <a href="#lisensi">Lisensi</a>
</p>

---

## Versi uji Android 2.0.0-rc1

**4.250 soal · UJI INTERNAL (menunggu peninjauan pedagogis guru)**

Tersedia 17 dunia, 85 tujuan, 17 lab, 17 medali, 250 kasus Detektif dan 18 pilihan ikon termasuk Batik. Empat peta baru menggunakan Dugi, Kubi, Cici dan Lupi. Instalasi Android memakai satu APK untuk ARM64 dan x86_64. Baca [catatan teknis dan batas pengujian](docs/Bintang-Kelas-v2.md) serta [lembar peninjauan guru](materi-v117/Lembar-Peninjauan-Guru-v2.md). [Mainkan di web](https://bintang-kelas.vercel.app/) atau [unduh APK uji Android](https://github.com/maulana-mash/Bintang-Kelas/releases/download/v2.0.0-rc1/Bintang-Kelas-2.0.0-rc1.apk). Pratinjau di bawah mendokumentasikan versi terdahulu.

## Pratinjau Antarmuka

Tangkapan layar versi lama diambil langsung dari perangkat fisik **Xiaomi 11T (Android 14 / HyperOS)** pada mode layar penuh tanpa bar notifikasi putih:

| Peta Petualangan Surya Koko (`15/15` Misi) | Koleksi Kostum Koko (`6/6` Dimiliki) |
| :---: | :---: |
| ![Peta Surya Koko](docs/screenshots/06-master-peta.png) | ![Kostum Koko](docs/screenshots/07-master-kostum.png) |

| Profil Keluarga & `Master Koko` | Lab Interaktif & Permainan Sentuh |
| :---: | :---: |
| ![Profil Keluarga](docs/screenshots/05-profil-keluarga.png) | ![Lab Interaktif](docs/screenshots/03-lab.png) |

---

## Fitur Utama

- **Peta belajar.** Pilih dari 17 dunia dengan 85 tujuan, teman Koko dan cerita tujuh bagian. Setiap tujuan memuat lima soal per jenjang dari PAUD/TK sampai kelas 9.
- **Bermain bersama.** Buka kartu petunjuk Detektif, selesaikan misi akhir dan kumpulkan kenangan. Penukaran bintang untuk kostum menjaga nilai rapor.
- **Lab interaktif.** Coba 17 eksperimen berjenjang. Pertanyaan tertentu menyediakan tombol Uji di Lab untuk mencoba dan kembali ke soal semula.
- **Profil keluarga.** Setiap anak mempunyai progres, saldo dan kostum sendiri. Orang tua dapat mengatur PIN, meninjau rapor serta membuat cadangan.
- **Android luring.** Musik, pembaca suara Indonesia, ilustrasi dan soal tersedia di dalam APK. Versi web dapat dimainkan langsung melalui [bintang-kelas.vercel.app](https://bintang-kelas.vercel.app/).

---

## Unduh dan Instalasi

### Unduh APK Android 2.0.0-rc1

[Unduh APK dari GitHub (90,56 MB)](https://github.com/maulana-mash/Bintang-Kelas/releases/download/v2.0.0-rc1/Bintang-Kelas-2.0.0-rc1.apk) · [Catatan rilis](https://github.com/maulana-mash/Bintang-Kelas/releases/tag/v2.0.0-rc1)

Paket `id.bintangkelas.koko` memerlukan Android 7.0 atau lebih baru dengan sistem ARM64 atau x86_64. Instal di atas versi sebelumnya untuk mempertahankan profil dan progres. Bila tanda tangan tidak cocok, cadangkan progres sebelum mengganti pemasangan.

```powershell
adb install -r Bintang-Kelas-2.0.0-rc1.apk
```

---

## Pengembangan dan Build

### Prasyarat

- **Node.js** 22+ (diuji pada Node.js 24)
- **JDK 21** dan **Android SDK Platform 36** / **Build-Tools 36.0.0** (khusus kompilasi APK Android)

### Perintah Utama

```sh
npm ci             # Pasang dependensi secara bersih
npm run build      # Bangun bundel web dan verifikasi 67 aset ke folder www/
npm run sync       # Bangun web lalu sinkronkan ke proyek Android dan iOS
npm run verify     # Verifikasi keutuhan berkas & manifest aset-awal.json
npm test           # Jalankan suite pengujian otomatis
```

### Kompilasi APK Android dari Source

```powershell
Set-Location android
.\gradlew.bat :app:assembleDebug
```

Hasil kompilasi tersedia di `android/app/build/outputs/apk/debug/app-debug.apk`. File keystore privat tidak pernah disimpan di repositori ini.

---

## Deployment Web (Vercel)

Repositori ini menyimpan source code lengkap (**web + Android + iOS**), sementara konfigurasi Vercel dikhususkan **hanya untuk versi web** melalui `vercel.json` dan `.vercelignore` (folder `android/`, `ios/`, dan berkas biner APK/IPA diabaikan saat unggah ke Vercel):

| Pengaturan Vercel | Nilai |
| --- | --- |
| **Install Command** | `npm ci` |
| **Build Command** | `npm run build` |
| **Output Directory** | `www` |

Tombol mengambang **Unduh APK** di peta hanya muncul di web. Tautan GitHub di bagian bawah halaman dan panduan mengikuti versi yang sama.

---

## Struktur Proyek

```text
.
├── android/               # Proyek native Android (Capacitor 8, fullscreen & cutout)
├── ios/                   # Proyek native iOS (Capacitor 8)
├── docs/screenshots/      # Tangkapan layar pengujian perangkat Xiaomi 11T
├── tools/                 # Skrip build, verifikasi, pengujian, dan bridge perangkat
├── web/                   # Source code web utama (JS modular, CSS, 67 aset asli)
├── aset-awal.json         # Manifest hash SHA-256 keutuhan 67 aset asli
├── capacitor.config.json  # Konfigurasi Capacitor (id.bintangkelas.koko)
├── package.json           # Skrip build, sync, verify, dan test
├── vercel.json            # Konfigurasi build statis web untuk Vercel
├── .vercelignore          # Mengecualikan android/, ios/, dan APK dari Vercel
└── LISENSI-MOBILE.txt
```

---

## Lisensi

Seluruh informasi lisensi komponen, font (`Fredoka`, `Nunito`), dan ikon (`Lucide`) tercantum pada [LISENSI-MOBILE.txt](LISENSI-MOBILE.txt) serta direktori `web/assets/`.
