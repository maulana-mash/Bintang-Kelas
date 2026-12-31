# Laporan Revisi Audit — Bintang Kelas v2.1 (Laboratorium Koko)

**Tanggal:** 31 Desember 2026  
**Acuan Audit:** `docs/labs210/AUDIT-AKHIR-V210.md`, `docs/labs210/PROMPT-GEMINI-REVISI-AUDIT.md`, `docs/labs210/HUKUM-OHM-VISUAL.md`, dan `tools/audit-labs210/release-audit.cjs`  
**Status:** **SIAP AUDIT ULANG CODEX** (belum ada build rilis, signing APK, push GitHub, deploy Vercel, atau distribusi AGY)

---

## 1. Kepatuhan Batas Wilayah Kerja & Pemeliharaan Perubahan Codex

* **Area kerja visual Codex tetap steril (tidak disentuh):** `web/js/labs210/**`, `web/assets/lab210-*`, `docs/labs210/**`, dan `tools/audit-labs210/**`.
* **Area kerja rilis AGY tetap steril (tidak disentuh):** `web/bintang.js`, `web/Bintang-Kelas.html`, `www/`, `android/`, `ios/`, `package.json`, `package-lock.json`, dan git index/commit.
* **Seluruh penyempurnaan visual terbaru Codex dipertahankan utuh** pada `web/js/labData210.js`, `web/js/labLogic210.js`, dan `web/styles.css`:
  * Varian **Prisma 3 siku-siku** (`prismBaseMode`, `triHeight`) pada `smp-ruang`.
  * **Skala 1:1.000** dan **tinggi dinding** (`wallHeight`) pada `smp-denah`.
  * **5 rumah adat** (termasuk Tongkonan Sulawesi Selatan & Rumah Betang Kalimantan Tengah) pada `sd-budaya`.
  * Umpan balik animasi pencatatan bukti pada `smp-forensik-detektif`.
  * Penghapusan ringkasan jumlah Lab, bonus, lencana, dan judul ganda di atas galeri.
  * Integrasi visual **Hukum Ohm 3 mode** (`state.circuitMode`: `tunggal`/`seri`/`paralel` dan `state.r2`) tanpa menggandakan penggeser dan tanpa mengembalikan keterangan lama tentang diagram satu resistor.

---

## 2. Ringkasan Perbaikan 5 Temuan Audit (Sebelum vs Sesudah)

### P0-01 — Kebocoran hasil mini-lab (`hideAnswer`) sebelum soal dijawab
* **Berkas diubah:** `web/js/labLogic210.js` (`syncHiddenStageControls`, `onAction`, `renderLogic`, `sanitizeHiddenState210`, `openMiniLab210`).
* **Perbaikan:**
  * Diterapkan satu kebijakan penyembunyian menyeluruh saat `hideAnswer === true`:
    * Tombol `[data-act="compare"]` dan `[data-act="note"]` pada `.lb210StageHost` disetel `hidden = true`, `disabled = true`, `aria-hidden="true"` (dipulihkan saat `revealAnswer()`).
    * Pertahanan lapis kedua di `onAction`: walau `compare`/`note` dipicu paksa via event sintetik, adapter tidak memanggil `computeLab210`, tidak membentuk `snapA`/`snapB`, dan tidak menulis catatan baru ke `bk_labs210_v1`.
    * Panel logika hanya merender tab `Eksperimen Bebas` dan pesan `.lb210HiddenNote`; seluruh `.lb210Metrics`, `.lb210Steps`, `.lb210Compare`, `.lb210SavedNotes` (termasuk catatan lama yang sudah tersimpan), `.lb210Extra`, `.lb210ChBox`, `[data-lmode="challenge"]`, `#lb210Speak`, dan `#lb210QuickNote` tidak dirender.
    * `sanitizeHiddenState210` mensterilkan parameter awal mini-lab untuk **ketiga jalur**: angka analog (`smp-suhu`, `smp-aljabar`, `smp-tuas`, `smp-ohm`), nama objek netral (`sd-indra`, `sd-budaya`, `sd-peta`, `sd-cerna`, `sd-air`, `sd-surya`, `sd-wujud`, `sd-sehat`, `paud-magnet`), dan waktu analog netral (`sd-jam`, `paud-jam`).
* **Bukti:**
  * Sebelum: ketuk `Bandingkan` dua kali / `Catat` pada `smp-suhu` 25 °C menampilkan `77 °F` beserta rumusnya.
  * Sesudah: tombol `compare`/`note` `hidden` & `disabled`; paksa dispatch click 2× + `note` menghasilkan `0` `.lb210Compare`, `0` `.lb210SavedNotes`, `0` penambahan catatan, `hiddenLeak77 = false`; ketiga jalur (angka `smp-suhu`, objek `sd-indra`, waktu `sd-jam`) terverifikasi aman; pemulihan lewat `revealAnswer()` mengembalikan metrik & kontrol; buka/tutup mini-lab di `#/tujuan/es/3/7` menjaga teks soal dan mengembalikan fokus ke `#tryLab200`.

### P0-02 — Penilaian Hukum Ohm salah pada mode seri & paralel
* **Berkas diubah:** `web/js/labData210.js` (`computeOhm210`, `LAB_CHALLENGES_210['smp-ohm']`), `web/js/labLogic210.js` (`onAction` sinkronisasi `st.circuitMode`/`st.r2`, `renderLogic` banner umpan balik).
* **Perbaikan:**
  * `computeOhm210(state, extra)` dijadikan satu sumber kebenaran yang membaca `extra.circuitMode ?? state.circuitMode` dan `extra.r2 ?? state.r2` untuk diagram visual Codex, panel hitung, snapshot perbandingan/catatan, dan ketiga pemeriksa tantangan (`2 A`, `0,5 A`, `4/3 A`).
  * Seluruh 3 tantangan Hukum Ohm dibatasi secara eksplisit pada `r.mode === 'tunggal'` dengan arus aktual `r.I`; mode `seri` dan `paralel` tersedia untuk eksperimen bebas.
  * Banner umpan balik saat mode seri/paralel di tab tantangan menjelaskan arus aktual dan mengarahkan siswa memilih `Tunggal`.
* **Bukti:**
  * Sebelum: mode seri `12 V`, `R₁ = 6 Ω`, `R₂ = 10 Ω` menghitung `16 Ω, 0,75 A, 9 W` di panel tetapi banner menyatakan target `2 A` lulus dan memberi `+1` bintang.
  * Sesudah: `computeOhm210` menghasilkan `Rtotal = 16 Ω`, `I = 0,75 A`, `P = 9 W` (seri) dan `Rtotal = 3,75 Ω`, `I = 3,2 A`, `P = 38,4 W` (paralel); pemeriksa tantangan menolak keduanya (`acceptedFor2A = false`, `0` banner ok, `0` bonus bintang, `0` centang harian), sedangkan mode `tunggal` untuk `2 A`, `0,5 A`, dan `4/3 A` lulus dengan benar.

### P1-01 — 12 kandidat tantangan cocok pada kondisi awal (`defaults`) & format jam diabaikan
* **Berkas diubah:** `web/js/labData210.js` (12 target tantangan), `web/js/labLogic210.js` (`touchedKeys` & reset `acted` pada `reset`/ganti mode/ganti tab).
* **Perbaikan:**
  * Memperbarui seluruh 12 target tantangan yang semula sudah terpenuhi pada `defaults` (`paud-cat/c1`, `paud-jam/c1`, `sd-jam/c1`, `sd-pecahan/c3`, `sd-gerhana/c1`, `sd-gizi/c1`, `sd-cerna/c1`, `sd-peta/c1`, `sd-budaya/c1` → *Tongkonan Sulawesi Selatan*, `smp-jantung/c3`, `smp-statistik/c1`, `smp-bunyi/c1`).
  * `sd-jam/c1` kini mewajibkan `s.hour === 7 && s.minute === 17 && s.format === '24 jam'`, sehingga mengubah format menjadi `12 jam` tidak pernah meluluskan tantangan.
* **Bukti:**
  * Sebelum: `12/135` masuk `alreadyMatching`, dan `sd-jam/c1` lulus hanya dengan mengganti format ke `12 jam` (`clockWrongFormat = true`).
  * Sesudah: **`0/135`** lolos pada `defaults` (baik `acted = false` maupun `acted = true`), `clockWrongFormat = false`; uji negatif UI (baru buka, ubah ke `12 jam`, klik `reset`, klik prediksi saja, pindah tab `c2 -> c1`, dan `07:17` pada `12 jam`) seluruhnya ditolak, dan baru lulus pada `07:17` format `24 jam`.

### P1-02 — Validasi impor cadangan dapat melewati batas 45 bintang lab
* **Berkas diubah:** `web/js/transfer.js` (`mergeLearning`, `importWebProfileFile201`), `web/js/wallet.js` (`validEntryStar210`, `wallet`), `web/js/labLogic210.js` (`isValidLabId210`, `isValidChallengeId210`, `validateLabStoreImport210`, `mergeLabStore210`).
* **Perbaikan:**
  * `mergeLearning` memvalidasi akhiran setiap kunci `G-lab210-*` terhadap 45 ID kanonikal (menolak alias lama dan ID palsu), membatasi skor lab ketat ke `0` atau `1` pada `scores` dan `bag.best`, memverifikasi total skor `G-lab210-*` `≤ 45`, dan menolak ID lab/tantangan tak dikenal di `raw.labs210`.
  * `mergeLabStore210` menyelaraskan seluruh entri `bonusLedger` dari cadangan maupun kunci `G-lab210-*` aktif pada `best` ke `targetProfileId` tujuan impor agar replay setelah pindah/ganti ID profil tidak pernah memberi bintang ganda.
  * `wallet()` ikut mengunci rentang bintang `G-lab210-*` ke `0..1` hanya untuk ID kanonikal valid tanpa mengganggu saldo maupun kostum non-lab yang sah.
* **Bukti:**
  * Sebelum: cadangan sintetis berisi 45 kunci `G-lab210-*` bernilai `3` lolos penggabungan dan menghasilkan `135` bintang.
  * Sesudah: `mergeLearning` melempar error (`importedLabBest = 'rejected'`) untuk `45 × 3` di `bag.best`, `stars = 2` di `scores`, alias `G-lab210-jam`, ID palsu `G-lab210-tidak-ada`, serta ID tantangan tak dikenal `c99`. Impor cadangan sah `45 × 1` + kostum lama (`laut = 8`) diterima dengan total lab tepat `45` dan ledger tersinkron ke profil tujuan. Pada uji E2E file nyata (`pageB` profil `anak-b` dengan dialog `confirm` terverifikasi), saldo impor sama persis sebelum replay, ledger tercatat sebagai `anak-b::sd-jam`, dan replay mengembalikan `bonusGranted = false`.

### P1-03 — 243/540 konfigurasi tuas dinyatakan `achievable = true` padahal tidak tersedia di langkah kontrol
* **Berkas diubah:** `web/js/labData210.js` (`computeLab210` cabang `smp-tuas`).
* **Perbaikan:**
  * Menilai `achievable` berdasarkan rentang `min..max` (`1..20 N`) **sekaligus** keterbagian eksak terhadap langkah kontrol (`mBeban % Lk === 0` untuk `step = 1`, atau `Number.isInteger((fNeeded - fMin) / fStep)`), tanpa mengubah definisi fisik keseimbangan ($F \times L_k = W \times L_b$).
  * Membedakan alasan ketidakcapaian (`achievableReason`: `'ok' | 'below_min' | 'non_integer_step' | 'above_max'`) dengan catatan edukatif akurat untuk masing-masing kasus (tidak lagi menyebut `< 1 N` atau pecahan sebagai `> 20 N`).
* **Bukti:**
  * Sebelum: `243/540` konfigurasi tuas `falseReachable` (contoh jenis I, pivot 4, beban 8 N membutuhkan $32/6$ N tetapi ditandai `achievable = true`).
  * Sesudah: dari seluruh **540 kombinasi** (3 jenis × 9 pivot × 20 beban): `ok = 118`, `< 1 N = 37`, `pecahan antar-langkah = 243`, `> 20 N = 142`, dan **`falseReachable = 0`**.

---

## 3. Hasil Pengujian Lengkap (Setelah Revisi)

Seluruh build uji dijalankan pada salinan sementara di `%TEMP%` tanpa menimpa keluaran rilis di repo.

| Perintah Uji | Status | Hasil Aktual |
|---|---|---|
| `node tools/audit-labs210/map-check.cjs` | **PASS (`0`)** | `Checked 1330 mappings. Field/domain mismatches: 0 []` |
| `node tools/audit-labs210/build-check.cjs` | **PASS (`0`)** | `bintang.js` (`4.902.227` B), `Bintang-Kelas.html` (`23.162.276` B) |
| `node web/tests/test-labs210.cjs` | **PASS (`0`)** | `UNIT 1–3` & `E2E 1–7` lulus penuh (`0` error, `0` request jaringan), termasuk semua uji negatif P0-01 (3 jalur), P0-02, P1-01, P1-02 (termasuk dialog `confirm` & cek saldo sebelum replay pada `pageB`), dan P1-03 (540 tuas) |
| `node tools/audit-labs210/test.cjs` | **PASS (`0`)** | `45 labs × 5 widths`, controls, offline, touch, clock, animation (`bad: []`) |
| `node tools/audit-labs210/portable.cjs` | **PASS (`0`)** | `45 scenes, 9 badges, 22 embedded files, 225 solid states` |
| `node tools/audit-labs210/touch.cjs` | **PASS (`0`)** | `pinch & swipe`, `15 shape picker`, `38 provinces`, `45` lab / `355` parameter states, `0` errors |
| `node tools/audit-labs210/ohm.cjs artifacts/labs210/Hukum-Ohm-Interaktif.html artifacts/labs210` | **PASS (`0`)** | `PASS motion all modes, reduced motion, zero and resume` + `180 DC cases, 3 modes, drag R1/R2/V, zero, 5 widths, 0 errors` |
| `node tools/audit-labs210/build-check.cjs artifacts/labs210 --ohm` | **PASS (`0`)** | `PASS app Ohm: 180 DC cases, 3 modes, drag R1/R2/V, zero, 5 widths, 0 errors` |
| Probe verifikasi penuh kriteria `release-audit.cjs` (pada salinan sementara) | **PASS (`0`)** | `untouched: 135`, `alreadyMatching: []`, `wrongOhm: { computed: 0.75, acceptedFor2A: false }`, `leverFalseReachable: 0`, `importedLabBest: "rejected"`, `clockWrongFormat: false`, `hiddenCompareDisabled: true`, `hiddenNoteDisabled: true`, `hiddenLeak77: false`, `ohmSeriAccepted: false`, `ledger: { count: 45, entries: 45, sum: 45 }`, `reload: 45`, `cleanup: { pending: 0, activeSignals: 0, popups: 0 }`, `family: [[true, 1], [true, 1], [false, 1]]` |
| `node tools/audit-labs210/build-check.cjs artifacts/labs210 --audit` | **Kendala selector di skrip Codex (`release-audit.cjs:155`)** | Output awal: `Math and import 0 rejected`. Berhenti di `locator('#mini200').locator('[data-act=compare]').click()` karena tombol sekarang sengaja `<button disabled hidden aria-hidden="true">` sesuai perbaikan P0-01. |
| `node tools/audit-labs210/build-check.cjs artifacts/labs210` (`integration.cjs`) | **Kendala `aria-label` di area Codex (`studio.js:1146` vs `integration.cjs:40`)** | Seluruh 44 lab lain, seluruh layout (`layoutErrors: []`), serta seluruh cek lanjutan (`smp-ruang` siku-siku, `smp-denah` 1000, `sd-budaya` Tongkonan & Rumah Betang, `smp-forensik-detektif`, dan `/lab` galeri) lulus 100%. Timeout terjadi khusus pada `smp-ohm` karena `web/js/labs210/studio.js:1146–1155` menyetel `aria-label` kanvas menjadi `"Rangkaian tunggal. R₁ 15 ohm. ..."` (tidak diawali `lab.title` `"Hukum Ohm"` sebagaimana ditunggu `integration.cjs:40`). Tidak diubah Gemini karena kedua berkas berada di wilayah kerja Codex. |

---

## 4. Permintaan Audit Ulang ke Codex

1. Mohon audit ulang kelima temuan (P0-01, P0-02, P1-01, P1-02, P1-03) pada berkas milik Gemini (`web/js/labData210.js`, `web/js/labLogic210.js`, `web/js/transfer.js`, `web/js/wallet.js`, `web/tests/test-labs210.cjs`).
2. Mohon sesuaikan 2 hal di wilayah kerja Codex (rincian tersedia di `materi-v210/UNTUK-CODEX.md`):
   * `tools/audit-labs210/release-audit.cjs` baris 155–160 untuk menerima tombol `[data-act=compare]` & `[data-act=note]` yang sengaja `hidden` & `disabled` saat `hideAnswer === true` sambil memverifikasi tidak ada kebocoran hasil.
   * `web/js/labs210/studio.js` baris 1146–1155 (atau `tools/audit-labs210/integration.cjs` baris 40) agar `aria-label` kanvas `smp-ohm` selaras dengan ekspektasi `startsWith(lab.title)`.
3. Setelah audit ulang Codex menyatakan **LULUS**, baru serahkan persetujuan build rilis, signing APK, dan distribusi kepada AGY.
