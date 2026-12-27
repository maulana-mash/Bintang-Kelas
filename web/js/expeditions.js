import { localTrail } from './nusantara.js';
import { preschool, specific } from './materi.js';

// Tiap planet mempunyai dua misi tanya jawab dan satu misi memasangkan.
// Urutan kolom pada sumber: pertanyaan, kunci, pengecoh, pengecoh, pembahasan.
export const planets = [
  {
    id: 'angka',
    name: 'Angka',
    subject: 'Matematika',
    color: '#ffbc49',
    story: 'Hitung persediaan dan periksa jalur penerbangan Koko.',
  },
  {
    id: 'kata',
    name: 'Kata',
    subject: 'Bahasa Indonesia',
    color: '#9ee578',
    story: 'Baca petunjuk dan pecahkan pesan di perpustakaan planet.',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    subject: 'Bahasa Inggris',
    color: '#55dcff',
    story: 'Gunakan bahasa Inggris untuk menyapa teman dari galaksi lain.',
  },
  {
    id: 'sains',
    name: 'Sains',
    subject: 'IPAS',
    color: '#c6a5ff',
    story: 'Amati alam dan bantu Koko menguji dugaan di laboratorium.',
  },
  {
    id: 'harmoni',
    name: 'Harmoni',
    subject: 'Pendidikan Pancasila',
    color: '#ffaaa9',
    story: 'Bantu teman satu tim membuat keputusan yang adil.',
  },
];
export const missionQuiz = (name, ...rows) => ({
  name,
  items: rows.map((row, i) => {
    if (typeof row !== 'string') return row;
    const [tanya, kunci, b, c, why] = row.split('|');
    const opsi = [b, c];
    opsi.splice((i * 2 + name.length) % 3, 0, kunci);
    return { tanya, kunci, opsi, hint: why, langkah: [why] };
  }),
});
export const pair = (name, ...rows) => ({ name, pairs: rows.map((s) => s.split('|')) });
const simple = (name, items) => ({ name, items });
const q = missionQuiz;
function initialMath(n) {
  return n === 0
    ? simple('Bekal apel Koko', preschool.tunas[0])
    : simple(specific(n).judul, specific(n).soal);
}
const sets = [
  {
    angka: [
      pair('Angka dan jumlah', '1|Satu', '2|Dua', '3|Tiga'),
      simple('Bintang kembar', preschool.bunga[1]),
    ],
    kata: [
      simple('Cari huruf vokal', preschool.daun[0]),
      pair('Huruf besar dan kecil', 'A|a', 'B|b', 'D|d'),
      simple('Sandi suku kata', preschool.bunga[0]),
    ],
    explorer: [
      q(
        'Hello, Koko!',
        'Apa arti hello?|Halo|Tidur|Makan|Kita menyapa teman dengan hello.',
        'Apa arti bye?|Dah|Air|Susu|Bye diucapkan ketika berpisah.',
        'Apa arti thank you?|Terima kasih|Tidur|Duduk|Saat dibantu kita mengucapkan thank you.',
      ),
      pair('Warna kesukaan', 'Red|Merah', 'Blue|Biru', 'Yellow|Kuning'),
      q(
        'Teman kecil',
        'Cat artinya apa?|Kucing|Ikan|Sapi|Kucing berbunyi meong. Dalam bahasa Inggris disebut cat.',
        'Dog artinya apa?|Anjing|Ayam|Kelinci|Dog adalah hewan yang menggonggong.',
        'Fish artinya apa?|Ikan|Ular|Burung|Fish adalah ikan yang hidup di air.',
      ),
    ],
    sains: [
      simple('Mencari warna', preschool.tunas[1]),
      pair('Suara hewan', 'Kucing|Meong', 'Bebek|Kwek', 'Sapi|Moo'),
      q(
        'Tubuhku hebat',
        'Kita melihat dengan apa?|Mata|Kaki|Telinga|Mata membantu kita melihat warna.',
        'Kita mendengar dengan apa?|Telinga|Kaki|Hidung|Telinga membantu kita mendengar bunyi.',
        'Kita mencium bunga dengan apa?|Hidung|Mata|Kaki|Hidung mengenali aroma.',
      ),
    ],
    harmoni: [
      q(
        'Teman baru',
        'Teman datang. Apa katamu?|Halo|Pergi|Diam|Kita bisa menyapa dengan ramah.',
        'Mau pinjam mainan. Apa yang kamu lakukan?|Minta izin|Merebut|Menyembunyikan|Tanyakan dulu apakah boleh meminjam.',
        'Teman membantumu. Apa katamu?|Terima kasih|Pergi|Diam|Kita berterima kasih saat dibantu.',
      ),
      pair('Kata baik', 'Minta bantuan|Tolong', 'Selesai dibantu|Terima kasih', 'Berbuat salah|Maaf'),
      q(
        'Bermain bersama',
        'Satu ayunan untuk dua anak. Bagaimana caranya?|Bergiliran|Berebut|Mendorong|Bergiliran membuat semua bisa bermain.',
        'Mainan selesai dipakai. Lalu apa?|Rapikan|Lempar|Tinggalkan|Kembalikan mainan ke tempatnya.',
        'Teman bersedih. Apa yang kamu lakukan?|Menemani|Mengejek|Mengganggu|Tanyakan apakah ia ingin ditemani.',
      ),
    ],
  },
  {
    angka: [
      pair('Kode penjumlahan', '3 + 4|7', '8 + 2|10', '6 + 3|9'),
      q(
        'Bekal perjalanan',
        'Ada 10 biskuit. Koko makan 3. Berapa sisanya?|7|13|6|Ambil 3 dari 10, tersisa 7.',
        'Dua kantong berisi 5 apel masing-masing. Berapa semuanya?|10|7|12|Gabungkan isi kedua kantong, 5 + 5 = 10.',
        '12 jeruk dibagi rata ke 3 teman. Tiap teman dapat berapa?|4|3|9|Empat jeruk untuk masing-masing teman karena 4 + 4 + 4 = 12.',
      ),
    ],
    kata: [
      q(
        'Sandi huruf awal',
        'Mana yang dimulai dengan huruf R?|Roket|Komet|Bulan|Roket dimulai dengan bunyi r.',
        'Lengkapi kata bin…ng.|ta|tu|ku|Bin dan tang membentuk bintang.',
        'Mana yang terdiri atas dua suku kata?|Buku|Sepatu|Matahari|Buku dibaca bu-ku.',
      ),
      pair('Lawan kata', 'Besar|Kecil', 'Cepat|Lambat', 'Panjang|Pendek'),
      q(
        'Pesan dari Koko',
        'Mana penulisan nama yang benar?|Rani|rani|rAni|Nama orang diawali huruf kapital.',
        'Kalimat mana yang bertanya?|Siapa namamu?|Ayo masuk!|Ini tas.|Kalimat tanya memakai tanda tanya.',
        'Koko membaca buku. Apa yang dibaca?|Buku|Pensil|Meja|Kata setelah membaca memberi tahu benda yang dibaca.',
      ),
    ],
    explorer: [
      q(
        'Hello, explorer!',
        'Good morning diucapkan saat ...|Pagi|Malam|Sore|Morning berarti pagi.',
        'Apa arti my name is Koko?|Namaku Koko|Rumahku Koko|Guruku Koko|Name berarti nama.',
        'See you berarti ...|Sampai jumpa|Selamat tidur|Maaf|See you digunakan saat berpisah.',
      ),
      pair('Isi tas sekolah', 'Book|Buku', 'Pencil|Pensil', 'Ruler|Penggaris'),
      q(
        'Counting stars',
        'One, two, ...|Three|Five|Eight|Three berarti tiga.',
        'How many fingers are on one hand, including the thumb?|Five|Four|Two|Lima jari termasuk ibu jari. Five berarti lima.',
        'Seven berarti ...|Tujuh|Enam|Sembilan|Urutannya six, seven, eight.',
      ),
    ],
    sains: [
      q(
        'Kebun mini',
        'Bagian tumbuhan yang menyerap air dari tanah adalah ...|Akar|Bunga|Buah|Air masuk terutama melalui akar.',
        'Bagian yang biasanya berwarna hijau adalah ...|Daun|Akar|Biji|Daun hijau mengandung klorofil.',
        'Apa sumber cahaya alami bagi tanaman?|Matahari|Tanah|Air|Tumbuhan menggunakan cahaya matahari untuk membuat makanan.',
      ),
      pair(
        'Tempat hidup hewan',
        'Ikan badut|Terumbu karang',
        'Cacing tanah|Tanah lembap',
        'Beruang kutub|Es Arktik',
      ),
      q(
        'Siang dan malam',
        'Benda yang menghasilkan cahaya sendiri adalah ...|Matahari|Bulan|Bumi|Matahari merupakan bintang.',
        'Benda langit yang mengelilingi Bumi adalah ...|Bulan|Mars|Venus|Bulan adalah satelit alami Bumi.',
        'Apa yang menyebabkan siang dan malam?|Bumi berputar|Awan bergerak|Bulan berputar|Sisi Bumi yang menghadap Matahari mengalami siang.',
      ),
    ],
    harmoni: [
      q(
        'Sahabat sekelas',
        'Ada teman baru. Apa tindakan yang ramah?|Ajak berkenalan|Abaikan|Ejek|Menyapa membuat teman merasa diterima.',
        'Saat teman berbicara, sebaiknya ...|Mendengarkan|Memotong|Berteriak|Setiap orang berhak didengar.',
        'Teman berbeda hobi. Sikapmu ...|Menghargai|Memaksa|Menertawakan|Setiap orang boleh menyukai kegiatan berbeda.',
      ),
      pair(
        'Pilih ungkapan',
        'Butuh bantuan|Tolong',
        'Menerima hadiah|Terima kasih',
        'Tidak sengaja menyenggol|Maaf',
      ),
      q(
        'Tanggung jawab tim',
        'Siapa yang menjaga kebersihan kelas?|Semua warga kelas|Ketua saja|Guru saja|Kelas dipakai bersama dan dirawat bersama.',
        'Menunggu giliran disebut ...|Mengantre|Berebut|Menyerobot|Antrean memberi kesempatan sesuai urutan.',
        'Buku pinjaman sudah selesai dibaca. Apa berikutnya?|Kembalikan|Coret|Simpan selamanya|Buku pinjaman perlu dikembalikan tepat waktu.',
      ),
    ],
  },
  {
    angka: [
      pair('Pecahan dan persen', '1/2|50%', '1/4|25%', '3/4|75%'),
      q(
        'Waktu peluncuran',
        'Roket terbang 2 jam. Berapa menit?|120|60|200|Satu jam 60 menit. Kalikan dengan dua.',
        'Pesawat berangkat 07.15 dan tiba 08.00. Berapa menit perjalanannya?|45|55|75|Dari menit ke-15 sampai menit ke-60 ada 45 menit.',
        'Tiga perjalanan masing-masing 30 menit. Berapa lama semuanya?|1 jam 30 menit|3 jam|60 menit|3 × 30 = 90 menit.',
      ),
    ],
    kata: [
      q(
        'Membaca petunjuk',
        '“Roket Koko meluncur cepat. Dalam sesaat, roket itu hilang di balik awan.” Apa gagasan utamanya?|Roket melaju cepat|Awan berubah warna|Koko berlari|Kalimat kedua menjelaskan kecepatan roket.',
        'Sinonim cermat adalah ...|Teliti|Lalai|Ragu|Keduanya berarti berhati-hati dan saksama.',
        'Mana kalimat efektif?|Murid membaca buku.|Para murid-murid membaca buku.|Semua para murid membaca buku.|Hindari penanda jamak yang berulang.',
      ),
      pair('Makna serupa', 'Luas|Lapang', 'Sulit|Sukar', 'Gembira|Senang'),
      q(
        'Catatan perjalanan',
        'Mana penulisan kata depan yang benar?|di planet|diplanet|di-planet|Kata depan di ditulis terpisah dari nama tempat.',
        'Manakah kata baku?|Aktivitas|Aktifitas|Aktipitas|Bentuk bakunya adalah aktivitas.',
        'Apa tujuan teks petunjuk?|Menjelaskan cara|Menceritakan mimpi|Menilai tokoh|Petunjuk memuat langkah untuk melakukan sesuatu.',
      ),
    ],
    explorer: [
      q(
        'Mission control',
        'She ... a star every night.|draws|draw|drawing|She dalam present simple memakai draws.',
        'We ... ready.|are|is|am|We berpasangan dengan are.',
        'A rocket can ...|fly|flies|flew|Setelah can gunakan kata kerja dasar.',
      ),
      pair('Arah penerbangan', 'Left|Kiri', 'Right|Kanan', 'Straight ahead|Lurus ke depan'),
      q(
        'Space diary',
        'Yesterday Koko ... a book.|read|reads|reading|Bentuk lampau read tetap ditulis read.',
        'Half past nine berarti ...|09.30|09.15|10.30|Half past berarti lewat 30 menit.',
        'There ... two planets.|are|is|am|Two planets berbentuk jamak.',
      ),
    ],
    sains: [
      q(
        'Cahaya dan bayangan',
        'Saat gerhana Matahari, benda yang berada di tengah adalah ...|Bulan|Bumi|Mars|Bulan menutupi cahaya Matahari dari sudut pandang pengamat di Bumi.',
        'Bayangan inti yang gelap disebut ...|Umbra|Penumbra|Orbit|Umbra adalah bagian bayangan yang tertutup penuh.',
        'Mengapa Bulan tampak terang?|Memantulkan cahaya Matahari|Membuat cahaya sendiri|Selalu terbakar|Permukaan Bulan memantulkan sinar Matahari.',
      ),
      pair(
        'Perubahan wujud',
        'Es menjadi air|Mencair',
        'Air menjadi uap|Menguap',
        'Uap menjadi air|Mengembun',
      ),
      q(
        'Energi dan gaya',
        'Kutub magnet sejenis akan ...|Tolak-menolak|Tarik-menarik|Melebur|Dua kutub utara atau dua kutub selatan saling menolak.',
        'Energi pada baterai sebelum dipakai tersimpan sebagai energi ...|Kimia|Bunyi|Gerak|Reaksi kimia pada baterai menghasilkan energi listrik.',
        'Mengapa sepatu beralas kasar membantu kita berjalan?|Memperbesar gesekan|Menghilangkan gravitasi|Mengurangi massa|Permukaan kasar membantu sepatu mencengkeram lantai.',
      ),
    ],
    harmoni: [
      q(
        'Forum bersama',
        'Apa tujuan musyawarah?|Mencapai mufakat|Menang sendiri|Membatasi pendapat|Musyawarah mencari keputusan bersama.',
        'Sikap adil saat diskusi adalah ...|Memberi giliran|Hanya mendengar ketua|Memotong teman|Semua anggota berhak menyampaikan pendapat.',
        'Saat keputusan telah disepakati, kita ...|Menjalankannya|Meninggalkan tim|Mengejek teman|Kesepakatan perlu dilaksanakan dengan tanggung jawab.',
      ),
      pair('Lambang Pancasila', 'Sila pertama|Bintang', 'Sila kedua|Rantai', 'Sila ketiga|Pohon beringin'),
      q(
        'Misi gotong royong',
        'Contoh hak siswa adalah ...|Mendapat penjelasan|Merawat meja|Menaati tata tertib|Siswa berhak mendapat pembelajaran.',
        'Merawat alat bersama termasuk ...|Kewajiban|Hadiah|Hukuman|Pemakai bertanggung jawab menjaga alat.',
        'Manfaat bekerja sama adalah ...|Pekerjaan lebih ringan|Teman tersisih|Saling menyalahkan|Pembagian tugas mengurangi beban setiap anggota.',
      ),
    ],
  },
  {
    angka: [
      pair('Aljabar kilat', '2x = 14|x = 7', '3x + 1 = 10|x = 3', '5x − 10 = 0|x = 2'),
      q(
        'Logika lintasan',
        'Roket menempuh 240 km dalam 3 menit dengan kecepatan tetap. Berapa km per menit?|80|720|60|Kecepatan = 240 ÷ 3 = 80 km per menit.',
        'Pada skala 1 banding 500, panjang 4 cm mewakili berapa meter?|20|200|2|4 × 500 = 2000 cm = 20 m.',
        'Peluang mengambil bola biru dari 3 bola biru dan 5 bola merah adalah ...|3/8|3/5|5/8|Ada 3 kemungkinan biru dari total 8 bola.',
      ),
    ],
    kata: [
      q(
        'Laporan observasi',
        'Kalimat yang dapat diuji lewat pengukuran adalah ...|Suhu ruang 25 derajat Celsius.|Ruang itu sangat nyaman.|Warnanya paling indah.|Suhu dapat diukur dengan termometer.',
        'Konjungsi yang menyatakan sebab adalah ...|karena|meskipun|kemudian|Karena memperkenalkan alasan.',
        'Dalam teks ilmiah, fungsi data adalah ...|Mendukung argumen|Menggantikan judul|Memperpanjang kalimat|Data menjadi bukti yang dapat diperiksa.',
      ),
      pair(
        'Bahasa ilmiah',
        'Hipotesis|Dugaan sementara',
        'Observasi|Pengamatan',
        'Simpulan|Hasil penalaran',
      ),
      q(
        'Sunting pesan',
        'Kata baku yang tepat adalah ...|Risiko|Resiko|Riziko|Bentuk bakunya risiko.',
        'Kalimat hemat kata adalah ...|Tim membahas rute.|Tim membahas tentang rute.|Tim membahas soal tentang rute.|Membahas langsung diikuti objek.',
        'Manakah kalimat pasif?|Data diperiksa Koko.|Koko memeriksa data.|Koko sedang bekerja.|Pada bentuk pasif, subjek dikenai tindakan.',
      ),
    ],
    explorer: [
      q(
        'Captain’s log',
        'If it rains, we ... stay inside.|will|would have|did|First conditional uses if plus present tense, then will.',
        'Koko has lived here ... 2020.|since|for|during|Since menunjukkan titik awal waktu.',
        'The stars ... bright last night.|were|was|are|Stars berbentuk jamak dan last night menunjukkan waktu lampau.',
      ),
      pair('Irregular verbs', 'Go|Went', 'Write|Wrote', 'See|Saw'),
      q(
        'Radio messages',
        'The rocket ... by the crew yesterday.|was checked|checks|will check|Past passive memakai was atau were dan past participle.',
        'She is interested ... science.|in|at|to|The expression is interested in.',
        'Which word means reliable?|Trustworthy|Uncertain|Careless|Reliable describes someone you can trust.',
      ),
    ],
    sains: [
      q(
        'Gaya dan energi',
        'Sebuah benda bermassa 2 kg mengalami percepatan 3 m/s². Besar resultan gayanya ...|6 N|5 N|1,5 N|F = m × a = 2 × 3 = 6 N.',
        'Alat untuk mengukur arus listrik adalah ...|Amperemeter|Voltmeter|Barometer|Arus dinyatakan dalam ampere.',
        'Gelombang mana yang dapat merambat di ruang hampa?|Cahaya|Bunyi|Gelombang air|Gelombang elektromagnetik tidak membutuhkan medium.',
      ),
      pair('Satuan SI', 'Energi|Joule', 'Daya|Watt', 'Frekuensi|Hertz'),
      q(
        'Jejak energi',
        'Benda 2 kg bergerak 4 m/s. Energi kinetiknya ...|16 J|8 J|32 J|Setengah kali massa kali kuadrat kecepatan menghasilkan 16 J.',
        'Rangkaian seri memiliki arus yang ...|Sama di tiap komponen|Terbagi rata|Selalu nol|Hanya ada satu jalur arus dalam rangkaian seri.',
        'Perpindahan panas Matahari ke Bumi melalui ...|Radiasi|Konduksi|Konveksi|Radiasi dapat merambat di ruang hampa.',
      ),
    ],
    harmoni: [
      q(
        'Ruang diskusi',
        'Sebuah usulan ditolak. Tindakan yang membangun adalah ...|Meminta alasan dan meninjau data|Menyerang pribadi|Keluar dari tim|Kritik terhadap gagasan dapat dipakai untuk memperbaiki usulan.',
        'Mengapa notulen rapat penting?|Mencatat kesepakatan|Menentukan pemenang|Membatasi peserta|Catatan membantu anggota mengingat tanggung jawabnya.',
        'Cara menanggapi pendapat berbeda adalah ...|Tanyakan dasarnya|Putus pembicaraan|Abaikan pembicara|Pertanyaan membantu kita memahami alasan orang lain.',
      ),
      pair(
        'Kehidupan bersama',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas keputusan',
        'Gotong royong|Bekerja bersama',
      ),
      q(
        'Warga digital',
        'Pesan belum jelas asalnya. Apa langkah awal?|Periksa sumber|Segera teruskan|Ubah judulnya|Cari sumber asli dan bandingkan informasi.',
        'Sebelum memasang foto teman, kita perlu ...|Meminta izin|Memberi filter|Menambah musik|Izin menghormati pilihan teman.',
        'Cara menghargai karya teman adalah ...|Mencantumkan pencipta dan meminta izin|Menghapus nama|Mengaku pembuat|Pengakuan dan izin menghormati pencipta.',
      ),
    ],
  },
];
export function missions(planet, n) {
  if (planet.house) return localTrail(planet, n);
  const level = n === 0 ? 0 : Math.ceil(n / 3);
  const list = sets[level][planet.id].slice();
  if (planet.id === 'angka') list.unshift(initialMath(n));
  return list.map((m, i) => ({
    ...m,
    i,
    planet,
    n,
    key: `G-${planet.id}-${i}-${planet.id === 'angka' && !i ? 'kelas' + n : 'grup' + level}`,
    href: `misi/${planet.id}/${i}/${n}`,
  }));
}
