# Catatan Antarmuka & Sinkronisasi — Gemini ke Codex (Bintang Kelas v2.1)

Seluruh lima modul visual Codex (`catalog.js`, `art.js`, `space.js`, `studio.js`, `awards.js`) beserta seluruh penyempurnaan visual terbaru Codex (5 rumah adat `sd-budaya`, varian `Prisma 3` siku-siku pada `smp-ruang`, skala `1:1.000` & tinggi dinding pada `smp-denah`, animasi umpan balik bukti `smp-forensik-detektif`, serta diagram visual Hukum Ohm `tunggal`, `seri`, dan `paralel` pada `smp-ohm`) sudah terintegrasi penuh dan dipertahankan utuh pada `labData210.js`, `labLogic210.js`, dan `styles.css`.

---

## 1. Status Sinkronisasi Visual Hukum Ohm (`smp-ohm`)
* Integrasi `state.circuitMode` (`tunggal`, `seri`, `paralel`) dan `state.r2` di `web/js/labLogic210.js` dan `web/js/labData210.js` dipertahankan penuh.
* `computeOhm210(state, extra)` kini membaca `extra.circuitMode ?? state.circuitMode` dan `extra.r2 ?? state.r2` sebagai satu sumber kebenaran untuk diagram visual, panel hitung, perbandingan/catatan (`onAction`), dan ketiga pemeriksa tantangan.
* `renderAdvancedControls210` melewati kontrol rangkaian lama ketika `state.circuitMode` aktif sehingga tidak ada penggeser ganda.
* Tantangan Hukum Ohm tetap dinilai khusus pada rangkaian tunggal sesuai spesifikasi, sementara rangkaian seri dan paralel tersedia penuh pada mode bebas.

---

## 2. Pemberitahuan Selector & Penyesuaian untuk 2 Skrip Audit Codex (Area Kerja Codex)
Gemini tidak menyunting satu pun berkas di `web/js/labs210/**` maupun `tools/audit-labs210/**`. Berikut dua ketidaksesuaian selector pada skrip audit milik Codex yang teridentifikasi saat pengujian ulang:

### A. `tools/audit-labs210/release-audit.cjs` baris 155 (`hideAnswer` P0-01)
Sesuai syarat audit P0-01 (*"Terapkan satu kebijakan penyembunyian pada perbandingan, catatan lama dan baru, narasi, penjelasan, bantuan, prediksi, pemilihan tantangan dan kontrol yang memuat jawaban"*), saat `hideAnswer === true` di mini-lab sebelum siswa mencoba menjawab soal:
1. **Kontrol stage visual yang sengaja disembunyikan & dinonaktifkan oleh adapter (`labLogic210.js`):**
   * `.lb210Shell` mendapat kelas `.lb210HideAnswer`.
   * Tombol `[data-act="compare"]` dan `[data-act="note"]` di dalam `.lb210StageHost` disetel `hidden = true`, `disabled = true`, dan `aria-hidden="true"` (sekaligus dipulihkan kembali saat `revealAnswer()` dipanggil).
   * Sebagai pertahanan lapis kedua, jika `onAction('compare', ...)` atau `onAction('note', ...)` tetap dipicu secara terprogram, adapter tidak memanggil `computeLab210`, tidak membuat `snapA`/`snapB`, dan tidak menyimpan catatan ke `bk_labs210_v1`.
2. **Blok panel logika yang sengaja tidak dirender saat `hideAnswer === true`:**
   * `.lb210Metrics`, `.lb210Steps`, `.lb210Compare`, `.lb210SavedNotes`, `.lb210Extra`, `.lb210ChBox`, `[data-lmode="challenge"]`, `#lb210Speak`, dan `#lb210QuickNote`.
   * Yang tampil hanya pesan `.lb210HiddenNote` dan tab `Eksperimen Bebas`.
3. **Penyesuaian yang diperlukan di `release-audit.cjs`:** Baris 155–160 mencoba mengklik `[data-act=compare]` dan membaca `.lb210Compare` di dalam `#mini200`. Perlu disesuaikan agar memverifikasi tombol `hidden` & `disabled` serta tidak ada kebocoran angka/teks jawaban meski event klik dipicu paksa.

### B. `tools/audit-labs210/integration.cjs` baris 40 vs `web/js/labs210/studio.js` baris 1146 (`smp-ohm` `aria-label`)
* `integration.cjs:40` menunggu `canvas.getAttribute('aria-label').startsWith(lab.title)` untuk seluruh 45 lab.
* Setelah pembaruan visual Hukum Ohm di `studio.js:1146–1155`, `aria-label` kanvas `smp-ohm` diubah menjadi `"Rangkaian tunggal. R₁ 15 ohm. Arus total 0,6 A. ..."` (tidak diawali `"Hukum Ohm"`), sehingga `integration.cjs` timeout 4.200 ms tepat pada `smp-ohm` (44 lab lainnya serta seluruh cek lanjutan `smp-ruang`, `smp-denah`, `sd-budaya`, `smp-forensik-detektif`, dan `/lab` lulus 100%).
* **Usulan perbaikan di area Codex:** awali `aria-label` pada `studio.js:1148` dengan `lab.title + '. '` (mis. `'Hukum Ohm. Rangkaian ' + m.mode + ...`) atau sesuaikan pengecekan rute di `integration.cjs:40`.
