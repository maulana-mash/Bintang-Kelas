# Laporan Serah Terima Gemini — Bintang Kelas v2.1 (Laboratorium Koko)

**Tanggal:** 31 Desember 2026  
**Ruang Lingkup:** Mesin logika, rumus presisi, 135 tantangan terukur, pemetaan 6.850 soal, integrasi profil/ekonomi/laporan/cadangan, pembaruan 6 permainan Arena Permainan Koko, dan rangkaian pengujian otomatis untuk **45 Laboratorium Koko v2.1**.  
**Status:** **SIAP AUDIT CODEX & BUILD RILIS AGY**

---

## 1. Kepatuhan Batas Wilayah Kerja

| Area | Pemilik | Status di Repo |
|---|---|---|
| `web/js/labs210/*` (`catalog.js`, `art.js`, `space.js`, `studio.js`, `awards.js`), `web/assets/lab210-*.webp`, `docs/labs210/*`, `tools/audit-labs210/*` | **Codex** | **Steril / tidak disentuh** |
| `web/bintang.js`, `web/Bintang-Kelas.html`, `www/`, `android/`, `ios/`, `package.json`, `package-lock.json`, git index/commit | **AGY** | **Steril / tidak disentuh** (seluruh uji build & regresi dijalankan pada salinan sementara di `%TEMP%`) |
| `web/js/labMap210.js`, `web/js/labData210.js`, `web/js/labLogic210.js`, `web/tests/test-labs210.cjs`, `materi-v210/*`, dan 10 berkas adapter inti `web/` | **Gemini** | **Selesai & terverifikasi** |

---

## 2. Daftar Berkas Baru dan Berkas Diubah

### Berkas Baru (Milik Gemini)
1. `web/js/labMap210.js` — Peta metadata terverifikasi untuk `1.330` soal yang cocok ke 44/45 lab (`0` ketidakcocokan field/domain).
2. `web/js/labData210.js` — Mesin rumus 45 lab, konversi presisi, data materi Nusantara/forensik, resolver alias & split ID lama, serta `135` tantangan terukur (`45` lab × `3` tujuan dengan tahap prediksi sebelum aksi).
3. `web/js/labLogic210.js` — Pengelola state per profil (`bk_labs210_v1`), ledger bonus konservatif, 9 lencana ilmuwan (`KokoLab210.badges`), Buku Catatan Ilmuwan, perbandingan 2 snapshot, galeri & studio, mini-lab `hideAnswer`, tab lab bab, kartu beranda `KokoLab210.home`, dan cleanup `destroy()`.
4. `web/tests/test-labs210.cjs` — Uji unit rumus + Playwright E2E penuh (build sementara web & `--portable`, 45 lab, 5 viewport `320–1280px`, bonus konservatif, Profil A/B, Dasbor Orang Tua + unduh PDF A4 nyata, `transfer.js`, mini-lab, 6 Arena Permainan, dan HTML portabel).
5. `materi-v210/generate-map-210.cjs`, `materi-v210/lab-question-map-210.json`, `materi-v210/audit-pemetaan-soal-210.json` — Skrip & artefak audit pemetaan 6.850 soal.
6. `materi-v210/UNTUK-CODEX.md` — Catatan antarmuka opsional untuk pengembangan visual fase berikutnya (non-blokir).
7. `materi-v210/LAPORAN-GEMINI.md` — Laporan serah terima ini.

### Berkas Diubah (Adapter Minimal, `10` Berkas)
1. `web/build.cjs` — Menambahkan urutan modul `labs210/catalog`, `labs210/art`, `labs210/space`, `labs210/studio`, `labs210/awards`, `labMap210`, `labData210`, `labLogic210` tepat sebelum `labs200`.
2. `web/js/labs200.js` — Delegasi `labGallery200`, `labPage200`, `labMatch200`, dan `openMini200` ke `globalThis.KokoLabLogic210`.
3. `web/js/learn.js` — Mengirim `qid210` & flag `attempted` ke `labMatch200` / `openMini200`, serta mendelegasikan tab lab pada halaman bab ke `mountLabInLesson210` + `destroyLessonLabs210`.
4. `web/js/app.js` — Pembaruan teks kartu beranda (`Coba 45 lab berjenjang bersama Koko.`), pemanggilan `bindHomeActivities210()`, dan pembersihan `destroyActiveLabs210()` di router.
5. `web/js/family.js` — Menambahkan `bk_labs210_v1` pada `childKeys` agar terisolasi per profil anak + `destroyActiveLabs210()` saat ganti profil.
6. `web/js/daily.js` — Resolusi judul `lab-*` dari `KokoLab210.labs` pada rekap Misi Harian.
7. `web/js/transfer.js` — Menyertakan `labs210` pada ekspor/impor profil (`mergeLabStore210`) dan mengizinkan pola `href` `lab/*` pada validasi skor.
8. `web/js/parent_report.js` — Menambahkan ringkasan **Laboratorium Koko** pada data laporan (`summarizeLabsForReport210`), tampilan HTML Dasbor Orang Tua, dan dokumen **PDF 1.4 A4 offline** (`buildStandalonePdfBytes`).
9. `web/js/studio19.js` — Pembaruan 6 permainan **Arena Permainan Koko** terpisah dari 45 lab (Studio Cahaya RGB 4 target, Jembatan & Keseimbangan Beban 3 level, Balapan Gravitasi Antarplanet serentak + reset hasil lama, Pasangan Teman Koko `4/6/8/12` pasangan, Coding Bersama Bip dengan perintah ulang `2×`/`3×`, dan Takaran Air 3 variasi wadah).
10. `web/styles.css` — Menjaga kartu `.clear:hover` tetap putih solid, gaya wadah `.lb210*` (tanpa menimpa kelas `.kl210` milik Codex), serta tata letak grid pada `.homeBody .activities > .lb210HomeWrap` agar tombol `.kl210info` tidak memicu overflow di `320px–1920px`.

---

## 3. Ringkasan Implementasi Teknis Kunci

### 3.1 Pemetaan 6.850 Soal (`web/js/labMap210.js`)
* Total dipindai: **6.850 soal** (`bank19`: `4.250`, `MAPEL_MODUL + materi.js`: `265`, `examBank202`: `2.335`).
* Terpetakan terverifikasi: **1.330 soal** ke **44/45 lab** (`0` mismatch pada `tools/audit-labs210/map-check.cjs`).
* Disembunyikan secara aman: **1.540 soal ambigu** dan **3.980 soal non-lab** (lebih bersih dibanding `1.724` pemetaan heuristik lama yang memicu salah arah).
* Seluruh 6 kasus salah pemetaan pada `Audit-Lab.md` telah terverifikasi benar (Celsius→Kelvin → `smp-suhu`, pertidaksamaan linear → `smp-aljabar`, mentega mencair / air membeku → `sd-wujud`, pembagian vitamin → `paud-hitung`, tekstur kapas/batu → `sd-indra`).

### 3.2 Mesin Rumus Presisi & 135 Tantangan (`web/js/labData210.js`)
* **Pecahan & Takaran Rasional:** `simplifyFrac210` menskalakan pembilang/penyebut desimal dengan $10^k$ sebelum `gcd210` sehingga `12,5 mL` dihitung eksak sebagai `0,0125 L` (penanda `=` untuk eksak, `≈` untuk pembulatan seperti `1/3 ≈ 0,3333`).
* **Jam Dua Bahasa (`sd-jam`):** Menangani penuh menit `00–59` dalam Bahasa Indonesia dan Inggris (mis. `07:01`, `08:17`, `10:43`, `11:59`) beserta kalkulator durasi yang melintasi tengah malam (`23:30 → 01:15 = 1 jam 45 menit`).
* **Geometri 3D (`smp-ruang`):** Mendukung 15 bangun ruang, mode `π = 3,14` dan `22/7` (Tabung `r = 7, t = 20` → `1.186,92 / 3.077,20` untuk `3,14` dan `1.188 / 3.080` untuk `22/7`), 6 eksperimen lanjutan (termasuk perbandingan Tabung vs Kerucut = `3 ×`), kubus berbasis `width`, serta toggle eksplisit **Prisma 3 beraturan vs segitiga siku-siku**.
* **Denah (`smp-denah`), Tuas (`smp-tuas`), Hukum Ohm (`smp-ohm`), Suhu (`smp-suhu`):** Membedakan skala panjang (`1:k`) vs skala luas (`1:k²`), mendeteksi kondisi tuas tidak tercapai, menghindari pembulatan prematur pada Ohm (`12 V / 9 Ω ≈ 1,3333 A`), dan menampilkan 4 skala suhu (`°C`, `°F`, `°R`, `K` sekolah `298` & eksak `298,15`).
* **Tantangan Anti Auto-Pass:** 135 tantangan (`45 × 3`) wajib melewati interaksi nyata (`acted = true`); kondisi awal (`acted = false`) terverifikasi mengembalikan `false` pada seluruh 135 tantangan.

### 3.3 Ekonomi Bintang Konservatif, Misi Harian & Rapor (`web/js/labLogic210.js`)
* Bonus bintang dikunci per `profileId::canonicalLabId` di `bk_labs210_v1.bonusLedger` dan dicek silang terhadap `wallet().best` dan `prog()`. Maksimal **+1 bintang per lab** hanya pada tantangan pertama yang berhasil seumur hidup per profil (**maks 45 bintang**). Replay, tantangan ke-2/3 di lab sama, reload, ganti tanggal, dan impor ulang cadangan tidak pernah menambah saldo.
* Pencatatan Misi Harian `recordDailyActivity('lab-' + canonicalLabId)` dipanggil sebelum `earn('G-lab210-...', ...)` agar slot `eksplorasi` tercatat langsung memakai ID lab kanonikal.
* Mode mini-lab dalam misi mendukung `hideAnswer` sebelum soal dicoba dan mengembalikan fokus/state soal persis seperti semula saat dialog ditutup.

---

## 4. Hasil Pengujian Terverifikasi

Seluruh pengujian build dan regresi dijalankan pada salinan sementara (`%TEMP%`) sehingga keluaran AGY di repo tetap steril.

| Perintah Uji | Status | Hasil Aktual |
|---|---|---|
| `node tools/audit-labs210/map-check.cjs` | **PASS** | `Checked 1330 mappings. Field/domain mismatches: 0 []` |
| `node tools/audit-labs210/build-check.cjs` | **PASS** | `bintang.js` (`4.865.495` B), `Bintang-Kelas.html` (`23.125.680` B); 5 modul Codex + 3 modul Gemini terbundel tepat 1× tanpa konflik |
| `node web/tests/test-labs210.cjs` | **PASS (`0` error, `0` net req)** | `UNIT 1–3` (45 lab, 135 tantangan, semua kasus matematika batas, alias/split, 6 kasus Audit-Lab) + `E2E 1–6` (Beranda, 45 Lab + 5 viewport `320–1280px` 0 overflow, bonus `+1` idempoten, Bandingkan, Catat, Misi Harian, Dasbor Orang Tua + unduh PDF 1.4 nyata memuat `Laboratorium Koko (1/45 lab)`, `transfer.js`, isolasi Profil A/B, Mini-lab `smp-suhu` `hideAnswer`, 6 Arena Permainan, HTML portabel) |
| `tools/build.cjs` (di salinan sementara) | **PASS** | `776` aset lengkap (termasuk 6 MP3 Nusantara wajib & verifikasi SHA-256 `aset-awal.json` / `aset-v18.json`) + `www/device.js` |
| `tools/cek-ujian202.cjs` | **PASS (`exit=0`)** | 86 paket (`2.335` soal), `0` duplikat, `86/86` regex `transfer.js`/`coach.js`, mode sunyi `exam()` PASS |
| `tools/test-ujian202.cjs` | **PASS (`exit=0`)** | `8/8` cek Playwright PASS (gating STS/SAS/TKA, mode sunyi `0` BGM/TTS, round-trip `transfer.js`, `0` page error) |
| `tools/test-family.cjs` (via `www/index.html` sementara) | **PASS (`exit=0`)** | Upgrade v1, profil & saldo terpisah, PIN + cooldown, coaching, backup/recovery, switch profil, rapor OK |
| `web/tests/qa.cjs` (di salinan sementara) | **PASS seluruh layout & fitur non-legacy; 1 selector lab lama** | Seluruh `22` lebar beranda (`320px–1920px`) **`0` overflow**, retry/first-try score, profil, escaping nama, mode fokus (`320–1280px`), dan suara OK. Satu-satunya gagal adalah baris 172 (`locator('.moonR')` di `#/lab/gerhana`) karena lab gerhana lama telah digantikan modul Codex v2.1 (`sd-gerhana`). |
| `tools/test201-v201.cjs` (di salinan sementara) | **PASS `8/8` setelah adaptasi selector lab v2.1 (hanya di scratch)** | Versi asli berhenti di baris 251 (`locator('.levels200 button')` dari galeri 17 lab lama). Saat selector baris 251–254 pada salinan sementara disesuaikan ke `#labGallery210Host .kl-level button` & `.kl-title`, seluruh **`PASS 1–8` lulus (`0` page error)**, termasuk tab lab bebas kurung (`Semua | PAUD & TK | SD | SMP`), 5 mapel SMP 9, pembeda suara soal vs bantuan Koko, dialog 10 soal di `320px`, dan ekspor/impor profil Web → APK Android. |

---

## 5. Catatan Tindak Lanjut untuk Codex & AGY

1. **Untuk Codex (Audit & Opsional Visual):**
   * Audit kontrak integrasi dapat langsung meninjau `web/js/labData210.js`, `web/js/labLogic210.js`, `web/js/labMap210.js`, dan menjalankan `node web/tests/test-labs210.cjs`.
   * Daftar usulan visual non-blokir untuk fase berikutnya tersedia di `materi-v210/UNTUK-CODEX.md`.
2. **Untuk AGY (Build Rilis & Pembaruan Skrip Uji Lama):**
   * Jalankan `node tools/build.cjs` (atau pipeline rilis resmi) untuk memperbarui `web/bintang.js`, `web/Bintang-Kelas.html`, `www/`, dan paket Android/iOS.
   * Bila skrip regresi lama `web/tests/qa.cjs` (baris 171–185) dan `tools/test201-v201.cjs` (baris 250–255) ingin dipertahankan di CI v2.1, perbarui selector galeri/lab lama (`.levels200`, `.moonR`, `.denR`) ke selector v2.1 (`#labGallery210Host`, `canvas`) atau serahkan cakupan lab ke `web/tests/test-labs210.cjs`.
