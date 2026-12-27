import { localTrail } from './nusantara.js';
import { preschool, specific } from './materi.js';

// Tiap planet mempunyai dua misi tanya jawab (4 soal berjenjang) dan satu misi memasangkan.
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
        'Apa arti good morning?|Selamat pagi|Selamat tidur|Sampai nanti|Morning berarti pagi hari.',
      ),
      pair('Warna kesukaan', 'Red|Merah', 'Blue|Biru', 'Yellow|Kuning'),
      q(
        'Teman kecil',
        'Apa arti kata cat?|Kucing|Ikan|Sapi|Kucing berbunyi meong. Dalam bahasa Inggris disebut cat.',
        'Apa arti kata dog?|Anjing|Ayam|Kelinci|Dog adalah hewan yang menggonggong.',
        'Apa arti kata fish?|Ikan|Ular|Burung|Fish adalah ikan yang hidup di air.',
        'Apa arti kata bird?|Burung|Gajah|Katak|Bird adalah burung yang memiliki sayap.',
      ),
    ],
    sains: [
      simple('Mencari warna', preschool.tunas[1]),
      pair('Suara hewan', 'Kucing|Meong', 'Bebek|Kwek', 'Sapi|Moo'),
      q(
        'Tubuhku hebat',
        'Kita melihat warna dengan apa?|Mata|Kaki|Telinga|Mata membantu kita melihat warna dan bentuk.',
        'Kita mendengar bunyi dengan apa?|Telinga|Kaki|Hidung|Telinga membantu kita mendengar bunyi.',
        'Kita mencium harum bunga dengan apa?|Hidung|Mata|Kaki|Hidung mengenali aroma.',
        'Kita melangkah dan berlari dengan apa?|Kaki|Telinga|Rambut|Kaki membantu kita berjalan dan berlari.',
      ),
    ],
    harmoni: [
      q(
        'Teman baru',
        'Teman baru datang. Apa katamu?|Halo|Pergi|Diam|Kita menyapa teman baru dengan ramah.',
        'Ingin meminjam mainan teman. Apa yang kamu lakukan?|Minta izin|Merebut|Menyembunyikan|Tanyakan dulu apakah boleh meminjam.',
        'Teman membantumu merapikan buku. Apa katamu?|Terima kasih|Pergi|Diam|Kita berterima kasih saat dibantu.',
        'Kamu tidak sengaja menyenggol teman. Apa katamu?|Maaf|Diam saja|Tertawa|Mengucapkan maaf menjaga kerukunan.',
      ),
      pair('Kata baik', 'Minta bantuan|Tolong', 'Selesai dibantu|Terima kasih', 'Berbuat salah|Maaf'),
      q(
        'Bermain bersama',
        'Satu ayunan untuk dua anak. Bagaimana caranya?|Bergiliran|Berebut|Mendorong|Bergiliran membuat semua anak bisa bermain.',
        'Mainan selesai dipakai. Apa yang sebaiknya dilakukan?|Rapikan|Lempar|Tinggalkan|Kembalikan mainan ke tempat semula.',
        'Teman tampak bersedih. Apa yang bisa kamu lakukan?|Menemani|Mengejek|Mengganggu|Tanyakan dengan ramah apakah ia ingin ditemani.',
        'Sebelum makan bersama, sebaiknya kita ....|Cuci tangan|Lari-larian|Berteriak|Mencuci tangan menjaga kebersihan dan kesehatan.',
      ),
    ],
  },
  {
    angka: [
      pair('Kode penjumlahan', '3 + 4|7', '8 + 2|10', '6 + 3|9'),
      q(
        'Bekal perjalanan',
        'Ada 10 biskuit di kotak. Koko memakan 3 biskuit. Berapa sisanya?|7|6|13|Ambil 3 dari 10, tersisa 7 biskuit.',
        'Dua kantong masing-masing berisi 5 apel. Berapa jumlah semuanya?|10|7|12|Gabungkan isi kedua kantong: 5 + 5 = 10.',
        'Sebanyak 12 jeruk dibagi rata kepada 3 teman. Berapa jeruk yang diterima tiap teman?|4|3|9|Empat jeruk untuk setiap teman karena 4 + 4 + 4 = 12.',
        'Koko berjalan 6 langkah maju lalu 2 langkah lagi. Berapa jumlah langkah Koko?|8|4|12|Tambahkan langkah pertama dan kedua: 6 + 2 = 8.',
      ),
    ],
    kata: [
      q(
        'Sandi huruf awal',
        'Kata manakah yang diawali huruf R?|Roket|Komet|Bulan|Roket diawali bunyi dan huruf R.',
        'Lengkapi kata bin...ng agar bermakna benda langit.|ta|tu|ku|Bin dan tang membentuk kata bintang.',
        'Kata manakah yang terdiri atas dua suku kata?|Buku|Sepatu|Matahari|Buku dipenggal menjadi bu-ku.',
        'Kata manakah yang menunjukkan nama tempat?|Sekolah|Menulis|Merah|Sekolah adalah kata benda penunjuk tempat.',
      ),
      pair('Lawan kata', 'Besar|Kecil', 'Cepat|Lambat', 'Panjang|Pendek'),
      q(
        'Pesan dari Koko',
        'Manakah penulisan nama orang yang benar?|Rani|rani|rAni|Nama orang selalu diawali huruf kapital.',
        'Manakah yang termasuk kalimat tanya?|Siapa namamu?|Ayo masuk!|Ini tas baru.|Kalimat tanya diakhiri tanda tanya.',
        'Koko membaca buku cerita. Benda apakah yang dibaca Koko?|Buku cerita|Pensil warna|Meja kayu|Kata setelah membaca memberi tahu objek yang dibaca.',
        'Tanda baca untuk mengakhiri kalimat berita "Ibu menanam melati" adalah ....|Titik (.)|Tanda tanya (?)|Koma (,)|Kalimat berita diakhiri tanda titik.',
      ),
    ],
    explorer: [
      q(
        'Hello, explorer!',
        'Good morning diucapkan pada waktu ....|Pagi|Sore|Malam|Morning berarti pagi.',
        'Apa arti "My name is Koko"?|Namaku Koko|Rumahku Koko|Guruku Koko|Name berarti nama.',
        'Ungkapan "See you" berarti ....|Sampai jumpa|Selamat tidur|Maaf|See you digunakan saat berpisah.',
        'Jika teman berkata "Thank you", balasan yang santun adalah ....|You are welcome|Good night|Stand up|You are welcome berarti sama-sama.',
      ),
      pair('Isi tas sekolah', 'Book|Buku', 'Pencil|Pensil', 'Ruler|Penggaris'),
      q(
        'Counting stars',
        'Lanjutkan urutan angka: one, two, ....|Three|Five|Eight|Urutannya one, two, three.',
        'How many fingers are on one hand, including the thumb?|Five|Four|Two|Satu tangan memiliki lima jari (five).',
        'Kata "seven" berarti angka ....|Tujuh|Enam|Sembilan|Urutan angka: six (6), seven (7), eight (8).',
        'Ada 3 apel merah dan 4 apel hijau. Berapa jumlah semuanya dalam bahasa Inggris?|Seven|Six|Eight|3 + 4 = 7, dalam bahasa Inggris disebut seven.',
      ),
    ],
    sains: [
      q(
        'Kebun mini',
        'Bagian tumbuhan yang menyerap air dari tanah adalah ....|Akar|Bunga|Buah|Air dan mineral diserap terutama melalui akar.',
        'Bagian tumbuhan yang umumnya berwarna hijau karena klorofil adalah ....|Daun|Akar|Biji|Daun hijau mengandung klorofil untuk fotosintesis.',
        'Apa sumber cahaya alami bagi tanaman di halaman?|Matahari|Tanah|Air|Tumbuhan memakai cahaya Matahari untuk membuat makanan.',
        'Mengapa tanaman di pot perlu disiram secara teratur?|Mendapat air untuk tumbuh|Agar pot berubah warna|Supaya tidak tertiup angin|Air membantu mengangkut zat hara dan fotosintesis.',
      ),
      pair(
        'Tempat hidup hewan',
        'Ikan badut|Terumbu karang',
        'Cacing tanah|Tanah lembap',
        'Beruang kutub|Es Arktik',
      ),
      q(
        'Siang dan malam',
        'Benda langit yang memancarkan cahaya sendiri adalah ....|Matahari|Bulan|Bumi|Matahari adalah bintang yang memancarkan cahayanya sendiri.',
        'Satelit alami yang mengelilingi Bumi adalah ....|Bulan|Mars|Venus|Bulan mengorbit mengelilingi Bumi.',
        'Apa yang menyebabkan pergantian siang dan malam?|Bumi berputar pada porosnya|Awan bergerak cepat|Bulan berhenti berputar|Sisi Bumi yang menghadap Matahari mengalami siang.',
        'Ke arah manakah Matahari tampak terbit setiap pagi?|Timur|Barat|Utara|Karena Bumi berotasi dari barat ke timur, Matahari terbit di timur.',
      ),
    ],
    harmoni: [
      q(
        'Sahabat sekelas',
        'Ada siswa baru di kelasmu. Tindakan yang ramah adalah ....|Mengajak berkenalan|Mengabaikan|Mengejek|Menyapa membuat teman baru merasa diterima.',
        'Saat teman sedang berbicara, sikap yang sopan adalah ....|Mendengarkan|Memotong|Berteriak|Setiap orang berhak didengar sampai selesai.',
        'Temanmu menyukai hobi yang berbeda darimu. Sikapmu adalah ....|Menghargai|Memaksa|Menertawakan|Setiap orang bebas memiliki kegemaran yang berbeda.',
        'Kamu melihat teman kesulitan membawa tumpukan buku. Tindakanmu adalah ....|Menawarkan bantuan|Pura-pura tidak melihat|Menertawakan|Saling menolong mempererat persahabatan.',
      ),
      pair(
        'Pilih ungkapan',
        'Butuh bantuan|Tolong',
        'Menerima hadiah|Terima kasih',
        'Tidak sengaja menyenggol|Maaf',
      ),
      q(
        'Tanggung jawab tim',
        'Siapa yang bertanggung jawab menjaga kebersihan kelas?|Semua warga kelas|Ketua kelas saja|Guru saja|Kelas dipakai bersama dan dirawat bersama.',
        'Menunggu giliran secara tertib disebut ....|Mengantre|Berebut|Menyerobot|Mengantre memberi kesempatan adil sesuai urutan.',
        'Buku pinjaman perpustakaan sudah selesai dibaca. Langkah berikutnya adalah ....|Mengembalikan tepat waktu|Mencoret halaman|Menyimpan selamanya|Buku pinjaman harus dikembalikan agar teman lain dapat membacanya.',
        'Saat bekerja kelompok, tugas sebaiknya ....|Dibagi secara adil|Dikerjakan satu anak saja|Ditunda sampai lupa|Pembagian tugas adil membuat semua anggota ikut belajar.',
      ),
    ],
  },
  {
    angka: [
      pair('Pecahan dan persen', '1/2|50%', '1/4|25%', '3/4|75%'),
      q(
        'Waktu peluncuran',
        'Roket terbang selama 2 jam. Berapa menit lama penerbangan itu?|120 menit|60 menit|200 menit|Satu jam sama dengan 60 menit, jadi 2 × 60 = 120 menit.',
        'Pesawat berangkat pukul 07.15 dan tiba pukul 08.00. Berapa menit perjalanannya?|45 menit|55 menit|75 menit|Dari menit ke-15 sampai menit ke-60 ada 45 menit.',
        'Tiga misi masing-masing berlangsung 30 menit. Berapa lama seluruhnya?|1 jam 30 menit|1 jam|3 jam|3 × 30 = 90 menit = 1 jam 30 menit.',
        'Lampu mercusuar A berkedip tiap 3 detik dan B tiap 4 detik. Jika berkedip bersama sekarang, berapa detik lagi keduanya berkedip bersama?|12 detik|7 detik|24 detik|KPK dari 3 dan 4 adalah 12 detik.',
      ),
    ],
    kata: [
      q(
        'Membaca petunjuk',
        '“Roket Koko meluncur cepat. Dalam sesaat, roket itu hilang di balik awan.” Ide pokok paragraf tersebut adalah ....|Roket melaju cepat|Awan berubah warna|Koko berlari di taman|Kalimat kedua menjelaskan betapa cepatnya roket meluncur.',
        'Sinonim kata "cermat" adalah ....|Teliti|Lalai|Ragu|Cermat dan teliti sama-sama berarti berhati-hati dan saksama.',
        'Manakah kalimat yang paling efektif?|Murid membaca buku.|Para murid-murid membaca buku.|Semua para murid membaca buku.|Hindari pengulangan penanda jamak.',
        'Kalimat "Pohon kelapa melambai tertiup angin pantai" menggunakan majas ....|Personifikasi|Hiperbola|Simile|Pohon diberi perilaku manusia ("melambai").',
      ),
      pair('Makna serupa', 'Luas|Lapang', 'Sulit|Sukar', 'Gembira|Senang'),
      q(
        'Catatan perjalanan',
        'Manakah penulisan kata depan tempat yang benar sesuai EYD V?|di planet|diplanet|di-planet|Kata depan "di" ditulis terpisah dari nama tempat.',
        'Manakah bentuk kata baku sesuai KBBI?|Aktivitas|Aktifitas|Aktipitas|Bentuk baku dalam KBBI adalah aktivitas.',
        'Tujuan utama teks prosedur atau petunjuk adalah ....|Menjelaskan langkah melakukan sesuatu|Menceritakan mimpi semalam|Menilai watak tokoh|Teks petunjuk memandu urutan langkah kerja.',
        'Manakah kalimat yang memuat fakta terukur?|Suhu air mendidih 100 derajat Celsius.|Air hangat adalah yang paling enak.|Semua orang harus suka teh hangat.|Suhu 100°C dapat dibuktikan dengan termometer.',
      ),
    ],
    explorer: [
      q(
        'Mission control',
        'Complete: "She ____ a star every night."|draws|draw|drawing|Subject "she" in Present Simple takes -s (draws).',
        'Complete: "We ____ ready for launch."|are|is|am|"We" pairs with "are".',
        'Complete: "A rocket can ____ very high."|fly|flies|flew|After "can", use the base verb "fly".',
        'Complete: "____ your brother like astronomy?"|Does|Do|Are|"Your brother" is singular (he), so use "Does".',
      ),
      pair('Arah penerbangan', 'Left|Kiri', 'Right|Kanan', 'Straight ahead|Lurus ke depan'),
      q(
        'Space diary',
        'Complete: "Yesterday, Koko ____ an interesting book."|read|reads|reading|The past form of "read" is also spelled "read".',
        'What time is "half past nine"?|09:30|09:15|10:30|Half past nine means 30 minutes after 9.',
        'Complete: "There ____ two planets in the picture."|are|is|am|"Two planets" is plural, so use "are".',
        'Notice: "KEEP THE LAB CLEAN." What does it tell students to do?|Throw trash in the bin|Leave food on the desk|Turn off the computer|Keep clean means maintain tidiness and throw trash properly.',
      ),
    ],
    sains: [
      q(
        'Cahaya dan bayangan',
        'Saat Gerhana Matahari, benda langit yang berada di tengah adalah ....|Bulan|Bumi|Mars|Bulan menutupi cahaya Matahari menuju Bumi.',
        'Bayangan inti yang sangat gelap saat gerhana disebut ....|Umbra|Penumbra|Orbit|Umbra adalah bagian bayangan yang tertutup cahaya penuh.',
        'Mengapa Bulan tampak bercahaya terang pada malam hari?|Memantulkan cahaya Matahari|Menghasilkan cahaya sendiri|Selalu terbakar di angkasa|Permukaan Bulan memantulkan sinar Matahari ke Bumi.',
        'Pensil di dalam gelas berisi air tampak bengkok karena cahaya dapat ....|Dibiaskan|Diserap habis|Dibekukan|Cahaya berbelok saat melintasi udara ke air (pembiasan).',
      ),
      pair(
        'Perubahan wujud',
        'Es menjadi air|Mencair',
        'Air menjadi uap|Menguap',
        'Uap menjadi air|Mengembun',
      ),
      q(
        'Energi dan gaya',
        'Kutub magnet yang sejenis jika didekatkan akan ....|Tolak-menolak|Tarik-menarik|Melebur|Dua kutub utara atau dua kutub selatan saling menolak.',
        'Energi pada baterai sebelum digunakan tersimpan sebagai energi ....|Kimia|Bunyi|Gerak|Reaksi kimia di dalam baterai menghasilkan energi listrik.',
        'Mengapa sepatu beralas beralur kasar membantu kita tidak tergelincir?|Memperbesar gaya gesek|Menghilangkan gravitasi|Mengurangi massa tubuh|Permukaan kasar memperbesar gesekan dengan lantai.',
        'Pada rangkaian listrik paralel, jika satu lampu dilepas maka lampu lainnya ....|Tetap menyala|Ikut padam|Meledak|Setiap cabang paralel memiliki jalur arus sendiri.',
      ),
    ],
    harmoni: [
      q(
        'Forum bersama',
        'Tujuan utama musyawarah adalah ....|Mencapai mufakat|Menang sendiri|Membatasi pendapat|Musyawarah mencari keputusan bersama yang adil.',
        'Sikap adil saat memimpin diskusi adalah ....|Memberi giliran bicara|Hanya mendengar teman dekat|Memotong pendapat teman|Semua anggota berhak menyampaikan gagasannya.',
        'Saat keputusan musyawarah telah disepakati, kita wajib ....|Melaksanakannya dengan tanggung jawab|Meninggalkan tim|Mengejek usulan teman|Kesepakatan bersama dijalankan dengan lapang dada.',
        'Semboyan Bhinneka Tunggal Ika mengajarkan kita untuk ....|Menghargai keragaman Nusantara|Menolak budaya daerah lain|Memilih teman sedaerah saja|Perbedaan budaya justru memperkaya persatuan bangsa.',
      ),
      pair('Lambang Pancasila', 'Sila pertama|Bintang', 'Sila kedua|Rantai', 'Sila ketiga|Pohon beringin'),
      q(
        'Misi gotong royong',
        'Contoh hak siswa di sekolah adalah ....|Mendapat penjelasan materi|Merawat meja kelas|Menaati tata tertib|Siswa berhak memperoleh pembelajaran dari guru.',
        'Merawat alat praktikum bersama termasuk ....|Kewajiban|Hadiah|Hukuman|Pengguna bertanggung jawab menjaga fasilitas bersama.',
        'Manfaat bekerja sama saat kerja bakti adalah ....|Pekerjaan terasa lebih ringan|Teman menjadi tersisih|Muncul rasa saling menyalahkan|Pembagian tugas mengurangi beban tiap anggota.',
        'Melihat keran air di sekolah masih mengalir tanpa dipakai, tindakanmu adalah ....|Segera menutup keran|Membiarkan mengalir|Pergi tanpa peduli|Menghemat air adalah wujud peduli lingkungan.',
      ),
    ],
  },
  {
    angka: [
      pair('Aljabar kilat', '2x = 14|x = 7', '3x + 1 = 10|x = 3', '5x − 10 = 0|x = 2'),
      q(
        'Logika lintasan',
        'Roket menempuh 240 km dalam 3 menit dengan kecepatan tetap. Berapa km per menit kecepatannya?|80|60|720|Kecepatan = 240 ÷ 3 = 80 km per menit.',
        'Pada skala 1 : 500, panjang 4 cm pada gambar mewakili berapa meter sebenarnya?|20 m|2 m|200 m|4 × 500 = 2.000 cm = 20 m.',
        'Peluang mengambil bola biru dari 3 bola biru dan 5 bola merah adalah ....|3/8|3/5|5/8|Ada 3 bola biru dari total 8 bola.',
        'Rata-rata 4 nilai adalah 80. Jika masuk 1 nilai baru yaitu 90, berapa rata-rata kelima nilai itu?|82|84|85|Total baru = (4 × 80) + 90 = 410; rata-rata = 410 ÷ 5 = 82.',
      ),
    ],
    kata: [
      q(
        'Laporan observasi',
        'Kalimat yang dapat diuji kebenarannya melalui pengukuran adalah ....|Suhu ruang 25 derajat Celsius.|Ruang itu terasa sangat nyaman.|Warnanya paling indah di sekolah.|Suhu dapat diukur secara objektif dengan termometer.',
        'Konjungsi yang menyatakan hubungan sebab adalah ....|karena|meskipun|kemudian|Kata "karena" memperkenalkan alasan atau sebab.',
        'Dalam laporan ilmiah, fungsi utama data hasil pengamatan adalah ....|Mendukung simpulan secara objektif|Menggantikan judul laporan|Memperpanjang paragraf|Data menjadi bukti yang dapat diperiksa ulang.',
        'Manakah pasangan kata baku yang keduanya benar sesuai KBBI?|Analisis dan praktik|Analisa dan praktek|Analisis dan praktek|Bentuk baku KBBI adalah analisis dan praktik.',
      ),
      pair(
        'Bahasa ilmiah',
        'Hipotesis|Dugaan sementara',
        'Observasi|Pengamatan',
        'Simpulan|Hasil penalaran',
      ),
      q(
        'Sunting pesan',
        'Bentuk kata baku yang tepat sesuai KBBI adalah ....|Risiko|Resiko|Riziko|Bentuk baku yang benar adalah risiko.',
        'Manakah kalimat yang paling hemat dan efektif?|Tim membahas rute penerbangan.|Tim membahas tentang rute penerbangan.|Tim membahas soal tentang rute penerbangan.|Kata kerja "membahas" langsung diikuti objek tanpa "tentang".',
        'Manakah yang merupakan kalimat pasif?|Data diperiksa oleh Koko.|Koko memeriksa data.|Koko sedang bekerja di lab.|Pada kalimat pasif, subjek dikenai tindakan (berawalan di-).',
        'Manakah penulisan yang sesuai EYD Edisi V?|di antara kita|diantara kita|di-antara kita|Kata depan "di" yang menunjukkan posisi ditulis terpisah.',
      ),
    ],
    explorer: [
      q(
        'Captain’s log',
        'Complete: "If it rains tomorrow, we ____ stay inside."|will|did|would have|First conditional uses "if + present simple, will + base verb".',
        'Complete: "Koko has lived in this station ____ 2020."|since|for|during|"Since" marks the starting point of time.',
        'Complete: "The stars ____ very bright last night."|were|was|are|"Stars" is plural and "last night" is past tense.',
        'Complete: "Neither too fast ____ too slow is safe for landing."|nor|or|and|"Neither" always pairs with "nor".',
      ),
      pair('Irregular verbs', 'Go|Went', 'Write|Wrote', 'See|Saw'),
      q(
        'Radio messages',
        'Complete: "The rocket ____ by the crew yesterday."|was checked|checks|will check|Past passive uses "was/were + past participle".',
        'Complete: "She is very interested ____ space science."|in|at|to|The correct collocation is "interested in".',
        'Which word means the same as "reliable"?|Trustworthy|Uncertain|Careless|Reliable describes someone or something you can trust.',
        'Message: "Launch delayed by 45 minutes from 09:30." What is the new launch time?|10:15|10:05|10:45|09:30 + 45 minutes = 10:15.',
      ),
    ],
    sains: [
      q(
        'Gaya dan energi',
        'Sebuah benda bermassa 2 kg mengalami percepatan 3 m/s². Besar resultan gayanya adalah ....|6 N|1,5 N|5 N|Gunakan Hukum II Newton: F = m × a = 2 × 3 = 6 N.',
        'Alat untuk mengukur kuat arus listrik adalah ....|Amperemeter|Voltmeter|Barometer|Kuat arus listrik berunit ampere dan diukur dengan amperemeter.',
        'Gelombang manakah yang dapat merambat di ruang hampa?|Cahaya|Bunyi|Gelombang air|Cahaya adalah gelombang elektromagnetik yang tidak memerlukan medium.',
        'Jika kutub Utara magnet didekatkan ke kutub Selatan magnet lain, keduanya akan ....|Tarik-menarik|Tolak-menolak|Kehilangan sifat magnet|Kutub magnet tak senama saling tarik-menarik.',
      ),
      pair('Satuan SI', 'Energi|Joule', 'Daya|Watt', 'Frekuensi|Hertz'),
      q(
        'Jejak energi',
        'Benda bermassa 2 kg bergerak dengan kelajuan 4 m/s. Energi kinetiknya adalah ....|16 J|8 J|32 J|Ek = 1/2 × m × v² = 1/2 × 2 × 16 = 16 J.',
        'Pada rangkaian listrik seri, kuat arus yang mengalir di tiap komponen adalah ....|Sama besar|Terbagi berbeda|Selalu nol|Rangkaian seri hanya memiliki satu jalur aliran arus.',
        'Perpindahan kalor dari Matahari ke Bumi menembus ruang hampa terjadi secara ....|Radiasi|Konduksi|Konveksi|Radiasi tidak membutuhkan medium perantara.',
        'Pada ekosistem sawah, penurunan drastis populasi ular dalam jangka pendek menyebabkan populasi tikus ....|Meningkat|Tetap sama|Menghilang seketika|Berkurangnya pemangsa membuat jumlah mangsa meningkat.',
      ),
    ],
    harmoni: [
      q(
        'Ruang diskusi',
        'Sebuah usulan ditolak dalam rapat. Tindakan yang membangun adalah ....|Meminta alasan dan meninjau data|Menyerang pribadi teman|Keluar dari tim|Kritik berbasis data membantu memperbaiki gagasan bersama.',
        'Mengapa notulen rapat penting dibuat?|Mencatat kesepakatan dan tugas|Menentukan siapa pemenang|Membatasi jumlah peserta|Notulen membantu seluruh anggota mengingat keputusan bersama.',
        'Cara santun menanggapi pendapat yang berbeda adalah ....|Menanyakan dasar alasannya|Memutus pembicaraan|Mengabaikan pembicara|Bertanya membantu kita memahami sudut pandang orang lain.',
        'Apabila mufakat belum tercapai setelah diskusi panjang, langkah demokratis berikutnya adalah ....|Pemungutan suara secara adil|Memaksakan kehendak ketua|Membatalkan seluruh kegiatan|Voting jujur menjadi alternatif demokratis setelah musyawarah.',
      ),
      pair(
        'Kehidupan bersama',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas keputusan',
        'Gotong royong|Bekerja bersama',
      ),
      q(
        'Warga digital',
        'Kamu menerima pesan berantai tanpa sumber jelas. Langkah awal paling bijak adalah ....|Memeriksa ke sumber resmi|Segera meneruskan ke grup|Mengubah judulnya|Verifikasi ke sumber tepercaya mencegah penyebaran hoaks.',
        'Sebelum mengunggah foto teman di ruang publik digital, kita perlu ....|Meminta izin terlebih dahulu|Menambah filter warna|Menambah musik latar|Meminta izin menghormati hak privasi teman.',
        'Cara menghargai karya digital atau tulisan milik teman adalah ....|Mencantumkan nama pembuat dan meminta izin|Menghapus nama pembuatnya|Mengakui sebagai karya sendiri|Mencantumkan kredit menghormati hak cipta.',
        'Ketika terjadi perbedaan pendapat di kolom komentar daring, etika warga digital adalah ....|Menyampaikan tanggapan santun tanpa menghina|Memakai kata kasar agar menang|Menyebarkan data pribadi lawan bicara|Etika digital mengutamakan kesantunan dan penghormatan privasi.',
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
