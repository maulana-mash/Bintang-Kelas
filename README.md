<p align="center">
  <a href="https://github.com/maulana-mash/Bintang-Kelas/releases/latest">
    <img src="web/assets/logo-mark.svg" alt="Logo Bintang Kelas" width="140" />
  </a>
</p>

<h1 align="center">Bintang Kelas</h1>

<p align="center">
  <strong>Petualangan Belajar Interaktif PAUD, TK, SD, dan SMP Bersama Koko</strong><br />
  Aplikasi edukasi lintas platform berbasis Web, Android, dan iOS dengan pembahasan langkah demi langkah, enam tema dunia belajar, profil keluarga ber-PIN, serta akses penuh tanpa iklan maupun biaya langganan.
</p>

<p align="center">
  <a href="https://github.com/maulana-mash/Bintang-Kelas/releases/latest"><img src="https://img.shields.io/badge/Rilis%20Terbaru-v1.3-18181b?style=for-the-badge&labelColor=333333" alt="Rilis Terbaru" /></a>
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

## Pratinjau Antarmuka

Tangkapan layar diambil langsung dari perangkat fisik **Xiaomi 11T (Android 14 / HyperOS)** pada mode layar penuh tanpa bar notifikasi putih:

| Peta Petualangan Surya Koko (`15/15` Misi) | Koleksi Kostum Koko (`6/6` Dimiliki) |
| :---: | :---: |
| ![Peta Surya Koko](docs/screenshots/06-master-peta.png) | ![Kostum Koko](docs/screenshots/07-master-kostum.png) |

| Profil Keluarga & `Master Koko` | Lab Interaktif & Permainan Sentuh |
| :---: | :---: |
| ![Profil Keluarga](docs/screenshots/05-profil-keluarga.png) | ![Lab Interaktif](docs/screenshots/03-lab.png) |

---

## Fitur Utama

- **Enam Dunia Belajar & Kostum Koko:** Jelajahi *Galaksi Ungu*, *Samudra Bintang*, *Hutan Kunang-kunang*, *Aurora Salju*, *Pesona Nusantara* (rumah adat), hingga *Istana Senja*. Setiap kostum mengubah latar peta, teman petualangan, dan cerita misi.
- **Profil Keluarga & Area Orang Tua:** Satu perangkat mendukung banyak profil anak dengan progres, saldo bintang, kostum, dan tingkat latihan terpisah, dilengkapi proteksi PIN 4–6 angka untuk pengelolaan serta cadangan JSON.
- **Profil Preset `Master Koko`:** Profil bawaan terpisah yang sudah membuka seluruh **6/6 kostum** dan **150 misi bintang penuh (`3★`)** di semua jenjang (PAUD/TK sampai SMP 9) tanpa menimpa progres profil anak utama.
- **Pembelajaran Adaptif & Saran Koko:** Memantau jawaban pertama, topik yang masih keliru, dan menyesuaikan tingkat kesulitan otomatis (*Otomatis*, *Santai*, *Tantangan*).
- **Bank Materi Luas Berstandar PPA 2025 & EYD V:** 46 bab (220 soal berjenjang L1?L3 dengan `jebakan` diagnostik yang difilter otomatis per fase), 18 aktivitas PAUD/TK (56 soal), 66 misi planet unik, 45 misi Rumah Adat Nusantara, serta 3 paket simulasi ujian (`STS`, `SAS`, dan `TKA`).
- **Enam Lab Interaktif 100% Offline & Permainan Sentuh:** Mencakup *Jalur angka* (seret/ketuk kartu & geser roket), simulasi *Gerhana Matahari*, *Visualisasi Pecahan*, *Blok Nilai Tempat*, *Lab Jam & Waktu* (ID/EN), *Lab Rangkaian Listrik* (Seri vs Paralel), dan *Lab Kutub Magnet*.
- **Musik & Suasana Dunia Dinamis:** Musik latar dan efek suasana alam offline yang otomatis menyesuaikan enam tema kostum Koko.
- **Layar Penuh Nyaman di HP:** Mode *immersive fullscreen* Android dengan dukungan *display cutout* (`shortEdges`), bebas bar status putih, dan tata letak responsif anti-tumpuk untuk layar potret maupun lanskap.
- **Privasi & Offline-First:** Tidak meminta akun daring, tidak memuat iklan, dan tidak memiliki izin akses internet pada paket Android (`id.bintangkelas.koko`).

---

## Unduh dan Instalasi

### Unduh APK Android (v1.3)

- **Tautan unduhan langsung:** [Unduh `Bintang-Kelas-Android-1.3.apk`](https://github.com/maulana-mash/Bintang-Kelas/releases/latest/download/Bintang-Kelas-Android-1.3.apk)
- **Halaman rilis:** [GitHub Releases](https://github.com/maulana-mash/Bintang-Kelas/releases/latest)
- **Package ID:** `id.bintangkelas.koko`
- **Versi:** `1.3` (`versionCode: 4`)
- **Minimal Android:** Android 7.0 (API 24) · **Target:** Android 16 (API 36)

Untuk memperbarui dari versi 1.0/1.1/1.2 tanpa menghapus progres belajar, instal APK baru langsung di atas versi sebelumnya (atau gunakan ADB):

```powershell
adb install -r Bintang-Kelas-Android-1.3.apk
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

Versi web menyertakan tombol **Unduh APK Android (v1.3)** yang otomatis disembunyikan saat aplikasi dijalankan di dalam APK native (`.onPhone`).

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
