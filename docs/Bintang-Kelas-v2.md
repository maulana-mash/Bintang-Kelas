# Bintang Kelas 2.0.0-rc1 untuk Android

**4.250 soal · UJI INTERNAL (menunggu peninjauan pedagogis guru)**

Versi 16 untuk `id.bintangkelas.koko`, minimum Android 7.0 (API 24). Satu APK berisi pustaka ARM64 dan x86_64. Android 32-bit belum didukung oleh paket ini. Isi aplikasi tersedia secara lokal, termasuk enam lagu Nusantara. Salinan iOS berisi aset web yang sama. Pembaca neural yang dijelaskan di bawah khusus Android.

## Perjalanan belajar

- Setiap anak mempunyai profil sendiri. Profil terakhir dibuka saat mulai. Orang tua dapat memilih untuk selalu menanyakan profil. Instalasi pertama tetap meminta pembuatan profil.
- Tersedia 17 dunia, 85 tujuan dan 10 jenjang. Setiap target pada tiap jenjang memiliki lima soal. Kartu Detektif terhubung melalui kunci soal dan nomor urut. Periksa [lembar guru](../materi-v117/Lembar-Peninjauan-Guru-v2.md) sebelum menyatakan materi siap untuk kelas.
- Empat dunia tambahan menggunakan ilustrasi 2,5D transparan dengan siluet berbeda. Di layar HP hingga 540 piksel, tombol teman pada peta ekspedisi memutar dua tanggapan bergantian. Ikon, peta dan koleksi mengikuti kostum, termasuk pilihan Batik. Android menerapkan pergantian ikon saat aplikasi masuk latar belakang.
- Koko memakai gambar berlapis dengan animasi napas, kedip, lambaian dan reaksi. Pendamping menggunakan satu potret WebP per karakter dengan gerak napas dan lompatan. Perangkat dengan pengurangan gerak mendapat tampilan tenang.
- Ketuk Koko di peta untuk mendengar delapan variasi sapaan. Buka cerita melalui tombol buku dan gunakan Rumah Koko untuk melihat Buku Ekspedisi serta Papan Kenangan. Setiap dunia memiliki tujuh bagian cerita, dari pembuka hingga penutup.

| Dunia | Teman | Tujuan yang mudah dikenali | Misi akhir |
|---|---|---|---|
| Klinik Bintang | Dugi | Kios gizi, jantung, taman, mikroskop dan klinik | Cocokkan bantuan untuk tiga pasien lalu ikuti irama |
| Kota Menara | Kubi | Jembatan, menara balok, taman, meja gambar dan rumah surya | Susun jembatan dan seimbangkan panel |
| Dapur Nusantara | Cici | Gerobak, cobek, toples, oven dan tumpeng | Rakit tiga hidangan dengan takaran yang sesuai |
| Kota Misteri | Lupi | Buku jejak, surat, pemindai, jam dan brankas | Periksa bukti untuk membuka brankas piala |

Lab terbagi menjadi 5 untuk PAUD/TK, 7 untuk SD dan 5 untuk SMP. Pilihan awal mengikuti profil. Anak dapat berpindah jenjang. **Uji di Lab** memakai petunjuk kasus dan aturan pencocokan materi. Pencocokan berdasarkan kata kunci serta pola angka belum menjamin semua soal mempunyai parameter yang sesuai. Tombol **Kembali ke Misi** menutup eksperimen tanpa memulai ulang kuis. Layar Nilai Tempat mengenali bilangan Indonesia seperti 2.450 dan 250.480.

## Audio dan batas versi uji

- 511 klip AAC-LC mono 24 kHz. Tiga sapaan awal, delapan sapaan peta dan satu reaksi dibuat lewat Gemini TTS. Permintaan selanjutnya mendapat HTTP 429 setelah batas kuota harian dilaporkan layanan. Tidak ada kunci API di aplikasi.
- 499 klip lokal berawalan `piper-` meliputi 425 soal PAUD/TK, 34 dialog pendamping, 34 bagian awal dan akhir cerita serta enam reaksi. Klip tersebut menggunakan satu suara dasar Indonesia dengan variasi laju dan nada. Masing-masing pendamping masih menunggu suara Gemini tersendiri.
- Pembacaan 3.825 soal SD–SMP dan teks dinamis memakai Sherpa-ONNX dengan model Piper Indonesia di Android. Mesin menyiapkan kamus di penyimpanan internal saat dibutuhkan. Web memakai pembaca peramban jika tersedia. iOS memakai pembaca perangkat. Pembatasan putar otomatis bisa menunda suara pertama di peramban.
- Kontrol musik, suara dan efek dipisah. Mode fokus mematikan suara. Musik merendah saat narasi berlangsung. Pemeriksaan dekode dan kecocokan klip dengan teks di antarmuka belum mencakup penilaian manusia atas semua lafal, ekspresi atau keseimbangan musik.
- Lihat [asal dan lisensi komponen](../android/app/src/main/assets/tts-id/NOTICE.txt). [Kartu model Indonesia](https://huggingface.co/rhasspy/piper-voices/blob/main/id/id_ID/news_tts/medium/MODEL_CARD) mencantumkan lisensi CC BY-NC-SA 4.0 untuk data pelatihan. Periksa syarat penggunaan model, data, pustaka dan audio hasil sintesis sebelum distribusi publik atau komersial.

## Pemeliharaan aset

Gunakan Node 24, FFmpeg, FFprobe, Python, JDK 21, SDK Android dan Edge dengan dependensi npm di proyek. `.env` lokal di akar proyek diabaikan Git. Generator membaca `GEMINI_API_KEY` dari berkas tersebut dan menggunakan `GEMINI_TTS_MODEL` bila tersedia. Hindari menampilkan atau meneruskan isi berkas ke log.

```powershell
node tools/gen-voice-gemini.cjs --check
node --use-system-ca tools/gen-voice-gemini.cjs --resume
python tools/audit-voice200.py
```

Gunakan perintah kedua setelah kuota tersedia. Perintah ini mengirim teks materi ke [Gemini TTS](https://ai.google.dev/gemini-api/docs/speech-generation) dan dapat memakai kuota berbayar sesuai akun. Generator memeriksa cache Gemini, melewati klip yang sudah valid, lalu mengarsipkan salinan Piper di luar aplikasi setelah penggantinya berhasil didekode. `--one` membatasi satu permintaan utama. Konversi berjalan melalui pipa ke FFmpeg dengan folder kerja sementara `.tmp-tts`. Aplikasi Android sendiri tidak memanggil layanan ini.

Lembar ilustrasi sumber ada di `tools/artwork/`. Gunakan `node tools/atlas200.cjs` untuk mengekspor ulang WebP dan kepala Koko dari gambar sumber. `tools/rig200.cjs` menyusun lapisan Koko. `tools/koko-icons.cjs` mengolah ikon aplikasi. Aset siap pakai sudah tersimpan di proyek.

## Uji ulang

```powershell
node tools/cek-soal117.cjs
node tools/soal19.cjs --full
npm run build
npx cap sync android
npx cap copy ios
npm run verify
node tools/test116-labs.cjs
node tools/test200-v2.cjs
node tools/test115-pdf.cjs
npm test
npm run test:phone
Push-Location android
.\gradlew.bat assembleRelease
Pop-Location
node tools/test115-assets.cjs
```

Gradle menghasilkan APK release yang masih memerlukan penandatanganan dengan sertifikat pembaruan yang sesuai. Simpan kunci di luar repositori. Gunakan `KOKO_APK` untuk mengaudit berkas tertentu setelah penandatanganan. Verifikasi sidik sertifikat, ukuran, kelengkapan isi, SHA-256 dan hasil `adb install -r` sebelum membagikan build untuk uji. Hindari menghapus aplikasi bila pembaruan ditolak agar data keluarga tetap aman.
