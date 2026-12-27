import { img } from './ui.js';
import { missionQuiz, pair } from './expeditions.js';

// Ringkasan ditulis untuk anak. Rujukan dan batas ilustrasi dicatat di NUSANTARA.md.
export const houses = {
  angka: {
    name: 'Rumah Gadang',
    short: 'Gadang',
    region: 'Sumatera Barat',
    people: 'Minangkabau',
    story:
      'Perhatikan atap yang melengkung dan meruncing. Bagian itu disebut gonjong. Jumlah gonjong bisa berbeda pada tiap Rumah Gadang.',
    fact: 'Di halaman Rumah Gadang, kita bisa menemukan rangkiang, bangunan kecil untuk menyimpan padi. Coba bayangkan berapa banyak padi yang bisa disimpan di sana.',
    clue: 'Cari rumah dengan deretan ujung atap runcing seperti tanduk.',
    check:
      'Ujung atap Rumah Gadang yang runcing disebut ...|Gonjong|Tangga|Pintu|Gonjong adalah bagian atap yang melengkung dan meruncing.',
  },
  kata: {
    name: 'Tongkonan',
    short: 'Tongkonan',
    region: 'Sulawesi Selatan',
    people: 'Toraja',
    story:
      'Lihat kedua ujung atap Tongkonan yang menjulang. Lengkungnya mirip perahu. Di bawahnya, tiang-tiang kayu menopang lantai rumah.',
    fact: 'Dinding Tongkonan dapat dihiasi ukiran merah, kuning dan hitam. Coba ceritakan satu bagian rumah ini kepada teman tanpa menyebut namanya.',
    clue: 'Pilih rumah panggung dengan satu atap besar melengkung seperti perahu.',
    check:
      'Lengkung atap Tongkonan mirip ...|Perahu|Bola|Meja|Perhatikan dua ujung atap yang terangkat seperti haluan dan buritan perahu.',
  },
  explorer: {
    name: 'Honai',
    short: 'Honai',
    region: 'Pegunungan Papua',
    people: 'Dani',
    story:
      'Honai memiliki dinding kayu yang melingkar dan atap jerami yang tebal. Bentuk rumah ini membantu penghuninya tetap hangat saat udara di luar dingin.',
    fact: 'Kita bisa mengenalkan Honai dalam bahasa Inggris. “The house is round” artinya “Rumah itu bulat”. Coba tunjuk atapnya sambil berkata “roof”.',
    clue: 'Temukan rumah bulat dengan atap jerami tebal.',
    check:
      'Apa bahan atap Honai yang dibahas Koko?|Jerami|Kaca|Batu bata|Atap jerami yang tebal membantu menjaga kehangatan di dalam rumah.',
  },
  sains: {
    name: 'Joglo',
    short: 'Joglo',
    region: 'Jawa',
    people: 'Jawa',
    story:
      'Bagian tengah atap Joglo lebih tinggi daripada tepinya. Empat tiang utama di tengah bangunan disebut saka guru. Tiang itu membantu menyangga atap.',
    fact: 'Selain saka guru, ada tiang lain di sisi bangunan. Amati pendopo Joglo pada gambar. Udara bisa mengalir melalui sisi-sisinya yang terbuka.',
    clue: 'Cari pendopo dengan sisi terbuka dan atap genteng yang meninggi di tengah.',
    check:
      'Berapa jumlah tiang utama yang disebut saka guru?|Empat|Dua|Satu|Ada empat saka guru di bagian tengah. Tiang di tepi bangunan punya peran lain.',
  },
  harmoni: {
    name: 'Rumah Betang',
    short: 'Betang',
    region: 'Kalimantan Tengah',
    people: 'Dayak',
    story:
      'Rumah Betang berbentuk panjang dan berdiri di atas tiang. Beberapa keluarga bisa tinggal bersama di dalamnya. Mereka bekerja sama dan saling menghargai.',
    fact: 'Saat ada urusan bersama, penghuni dapat bermusyawarah. Bayangkan kamu dan temanmu merawat ruang bersama. Bagaimana agar semua orang mendapat giliran?',
    clue: 'Mana rumah panggung memanjang dengan sederet jendela dan tangga?',
    check:
      'Siapa yang bisa tinggal bersama di Rumah Betang?|Beberapa keluarga|Hanya satu orang|Hanya pengunjung|Beberapa keluarga dapat tinggal berdampingan di Rumah Betang.',
  },
};

// Misi pertama mengenalkan gambar, wilayah dan ciri khas. Materi ini sama di setiap jenjang.
function recognizeHouse(p) {
  const h = p.house,
    ids = Object.keys(houses),
    i = ids.indexOf(p.id);
  const others = [houses[ids[(i + 1) % 5]], houses[ids[(i + 3) % 5]]];
  const entry = missionQuiz(
    'Kenali ' + h.name,
    [h.clue, h.name, ...others.map((a) => a.name), h.story].join('|'),
    [
      'Di wilayah mana kita mengenal ' + h.name + ' dalam cerita Koko?',
      h.region,
      ...others.map((a) => a.region),
      h.name + ' yang Koko kunjungi berasal dari ' + h.region + '.',
    ].join('|'),
    h.check,
  );
  entry.items[0].choiceArt = (name) =>
    img('nusantara-' + ids.find((id) => houses[id].name === name), 'houseOption');
  return entry;
}

const localLessons = {
  angka: [
    [
      pair('Pasangkan jumlah', 'Satu|1', 'Dua|2', 'Tiga|3'),
      missionQuiz(
        'Hitung bersama Koko',
        'Ada satu tamu. Datang satu lagi. Ada berapa tamu?|2|1|3|Satu ditambah satu menjadi dua.',
        'Koko membawa tiga bunga ke Rumah Gadang. Satu diberikan ke teman. Sisa berapa?|2|3|1|Dari tiga bunga, ambil satu. Tersisa dua.',
        'Ada dua gambar Rumah Gadang dan satu gambar Joglo. Berapa gambar semuanya?|3|1|2|Dua ditambah satu menjadi tiga.',
      ),
    ],
    [
      pair('Kode anak tangga', '2 + 1|3', '4 + 2|6', '5 − 1|4'),
      missionQuiz(
        'Pola gonjong',
        'Koko menggambar dua Rumah Gadang. Setiap gambar punya empat gonjong. Berapa gonjong seluruhnya?|8|6|4|Jumlahkan empat dan empat.',
        'Di halaman ada 9 ikat padi. Tiga dibawa ke rangkiang. Berapa yang masih di halaman?|6|12|5|Di halaman tersisa 9 − 3 = 6 ikat.',
        'Pola hiasan Koko adalah merah, kuning, merah, kuning. Apa warna berikutnya?|Merah|Kuning|Hijau|Pola dua warna dimulai lagi dari merah.',
      ),
    ],
    [
      pair('Bagian dari hiasan', '1 dari 2|50%', '1 dari 4|25%', '3 dari 4|75%'),
      missionQuiz(
        'Denah Rumah Gadang',
        'Koko menggambar lantai persegi panjang berukuran 12 cm dan 5 cm. Berapa luas gambar?|60 cm²|34 cm²|17 cm²|Luas persegi panjang adalah panjang kali lebar. Hasilnya 12 × 5 = 60 cm².',
        'Berapa keliling gambar berukuran 12 cm dan 5 cm itu?|34 cm|60 cm|17 cm|Jumlahkan keempat sisi. 12 + 5 + 12 + 5 = 34 cm.',
        'Dari 24 motif yang digambar, seperempatnya merah. Berapa motif merah?|6|4|8|Seperempat dari 24 adalah 24 dibagi 4, yaitu 6.',
      ),
    ],
    [
      pair(
        'Skala 1 banding 100',
        '1 cm di denah|1 m asli',
        '5 cm di denah|5 m asli',
        '12 cm di denah|12 m asli',
      ),
      missionQuiz(
        'Arsitek cilik Minang',
        'Panjang denah 9 cm dengan skala 1 banding 200. Berapa panjang sebenarnya?|18 m|1,8 m|180 m|9 × 200 = 1.800 cm. Setiap 100 cm sama dengan 1 m.',
        'Model rumah memiliki panjang 8 cm dan lebar 5 cm. Jika kedua ukuran dilipatgandakan, luas menjadi ...|4 kali|2 kali|8 kali|Panjang dan lebar sama-sama dikali dua. Luas dikali 2 × 2.',
        'Tiga gambar rumah memiliki 2, 4 dan 6 gonjong. Berapa rata-ratanya?|4|6|3|Jumlahnya 12. Bagi dengan banyaknya gambar, yaitu 3.',
      ),
    ],
  ],
  kata: [
    [
      pair('Huruf awal', 'Atap|A', 'Rumah|R', 'Tiang|T'),
      missionQuiz(
        'Bunyi di Tongkonan',
        'Kata Toraja mulai dengan huruf apa?|T|J|R|Dengarkan bunyi pertama To-ra-ja.',
        'Lengkapi a…ap agar menjadi atap.|t|b|m|Huruf t melengkapi a-t-a-p.',
        'Mana yang berbunyi sama di akhir dengan kata kayu?|Layu|Meja|Padi|Kayu dan layu sama-sama berakhir dengan bunyi ayu.',
      ),
    ],
    [
      pair('Merangkai kata', 'To + raja|Toraja', 'Ru + mah|Rumah', 'U + kiran|Ukiran'),
      missionQuiz(
        'Cerita di bawah atap',
        '“Nina melihat ukiran di dinding Tongkonan.” Siapa yang melihat ukiran?|Nina|Koko|Ibu|Nama orang yang melakukan kegiatan adalah Nina.',
        'Kata yang menggambarkan bentuk atap Tongkonan adalah ...|Melengkung|Berlari|Bernyanyi|Melengkung menjelaskan bentuk atap.',
        'Pilih kalimat tanya yang tepat.|Di mana Tongkonan berada?|Apa warna ukiran.|Atap itu tinggi!|Kalimat tanya diakhiri tanda tanya.',
      ),
    ],
    [
      pair('Ragam kata', 'Mengukir|Kata kerja', 'Tiang|Kata benda', 'Tinggi|Kata sifat'),
      missionQuiz(
        'Menulis deskripsi',
        '“Atap Tongkonan bagaikan perahu.” Kata yang menunjukkan perbandingan adalah ...|Bagaikan|Atap|Tongkonan|Bagaikan menghubungkan dua hal yang dibandingkan.',
        'Kalimat mana yang berisi pendapat?|Ukirannya paling indah.|Atapnya melengkung.|Rumah itu bertiang.|Paling indah merupakan penilaian pribadi.',
        'Pilih penulisan yang tepat.|di Sulawesi Selatan|di sulawesi selatan|diSulawesi Selatan|Kata depan di ditulis terpisah. Nama wilayah diawali huruf kapital.',
      ),
    ],
    [
      pair(
        'Struktur deskripsi',
        'Identifikasi|Mengenalkan objek',
        'Deskripsi bagian|Merinci ciri',
        'Kesan pribadi|Menilai objek',
      ),
      missionQuiz(
        'Catatan pengamat',
        '“Atap Tongkonan melengkung seperti perahu.” Majas yang dipakai ialah ...|Perumpamaan|Personifikasi|Hiperbola|Kata seperti menunjukkan perbandingan secara langsung.',
        'Manakah pernyataan paling objektif untuk laporan pengamatan?|Ada ukiran pada dinding.|Ukirannya sungguh memesona.|Atap ini yang terbaik.|Keberadaan ukiran dapat diperiksa lewat pengamatan.',
        '“Tiang menyangga lantai. ... bagian bawahnya terbuka.” Penghubung yang menandai informasi tambahan adalah ...|Selain itu,|Namun,|Sebaliknya,|Kedua kalimat memberi informasi yang saling melengkapi.',
      ),
    ],
  ],
  explorer: [
    [
      pair('Kata pertamaku', 'House|Rumah', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'Hello, Honai!',
        'Apa arti house?|Rumah|Daun|Buku|House berarti rumah.',
        'Koko menunjuk pintu. Apa bahasa Inggrisnya?|Door|Sky|Star|Door berarti pintu.',
        'Mana kata bahasa Inggris untuk bulat?|Round|Red|Big|Round berarti bulat. Bentuk Honai bulat.',
      ),
    ],
    [
      pair('Bagian Honai', 'Wall|Dinding', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'My round house',
        '“The house is round.” Apa bentuk rumah itu?|Bulat|Persegi|Segitiga|Round berarti bulat.',
        '“The door is small.” Kata small berarti ...|Kecil|Besar|Tinggi|Small dan big berlawanan arti.',
        'Apa bahasa Inggris untuk kayu?|Wood|Water|Wind|Wood berarti kayu, bahan dinding Honai.',
      ),
    ],
    [
      pair('Kamus kecil Papua', 'Straw|Jerami', 'Wood|Kayu', 'Warm|Hangat'),
      missionQuiz(
        'Describe a Honai',
        '“A Honai ... a round shape.” Pilih kata yang tepat.|has|have|having|A Honai adalah subjek tunggal sehingga memakai has.',
        '“The roof is made of straw.” Apa bahan atap ini?|Jerami|Batu|Besi|Made of menyatakan bahan. Straw berarti jerami.',
        'Mana kalimat tanya yang tepat?|Is the house warm?|Are the house warm?|Is warm the house?|Untuk pertanyaan ini, letakkan is sebelum the house dan warm setelahnya.',
      ),
    ],
    [
      pair(
        'Travel journal',
        'Highlands|Dataran tinggi',
        'Shelter|Tempat berlindung',
        'Thick roof|Atap tebal',
      ),
      missionQuiz(
        'A guide to Honai',
        '“People build the walls with wood.” Choose the passive form.|The walls are built with wood.|The walls is built with wood.|The walls are build with wood.|Walls is plural. Use are and the past participle built.',
        '“It is cold outside, ... the inside feels warm.” Choose a contrast.|but|because|so|But connects two contrasting ideas.',
        '“The thick roof helps keep the house warm.” What is the purpose of the roof in this sentence?|To retain heat|To let rain in|To cool the room|To retain heat means to keep warmth inside.',
      ),
    ],
  ],
  sains: [
    [
      pair('Di pendopo', 'Mata|Melihat', 'Telinga|Mendengar', 'Kulit|Meraba'),
      missionQuiz(
        'Teduh di Joglo',
        'Bagian yang ada di atas kepala saat kita berteduh adalah ...|Atap|Lantai|Rumput|Atap berada di atas kita.',
        'Kita berdiri di atas bagian apa di pendopo?|Lantai|Atap|Awan|Lantai ada di bawah kaki.',
        'Apa yang bisa kita rasakan saat angin bertiup?|Hembusan udara|Warna merah|Cahaya biru|Kulit kita dapat merasakan gerakan udara.',
      ),
    ],
    [
      pair('Bagian dan fungsi', 'Atap|Menaungi', 'Tiang|Menopang', 'Lantai|Tempat berpijak'),
      missionQuiz(
        'Mengamati pendopo',
        'Apa yang membuat bagian bawah atap terasa teduh?|Sinar matahari terhalang|Lantai berbunyi|Tiang bertambah tinggi|Atap menghalangi cahaya langsung dari Matahari.',
        'Kertas tipis di pendopo bergerak saat tertiup angin. Apa penyebabnya?|Udara bergerak|Warna kertas|Bentuk lantai|Aliran udara mendorong kertas.',
        'Bahan mana yang cocok untuk model tiang kecil yang kokoh?|Stik kayu|Kapas lepas|Air|Stik kayu lebih kaku dan dapat menahan beban kecil.',
      ),
    ],
    [
      pair(
        'Pengamatan di Joglo',
        'Cahaya terhalang|Bayangan',
        'Udara mengalir|Angin',
        'Tarikan Bumi|Gravitasi',
      ),
      missionQuiz(
        'Atap dan lingkungan',
        'Bagian samping pendopo yang terbuka membantu ...|Udara mengalir|Menghentikan semua angin|Menghasilkan listrik|Udara dapat bergerak melewati bukaan.',
        'Mengapa air hujan dapat mengalir dari bagian atas atap miring ke tepi?|Tarikan gravitasi|Tarikan magnet|Pantulan cahaya|Gravitasi menarik air ke tempat lebih rendah.',
        'Untuk membandingkan suhu di tempat teduh dan di bawah matahari, gunakan ...|Termometer|Kompas|Penggaris|Termometer digunakan untuk mengukur suhu.',
      ),
    ],
    [
      pair('Besaran dan satuan', 'Gaya|Newton', 'Tekanan|Pascal', 'Luas|Meter persegi'),
      missionQuiz(
        'Beban pada model Joglo',
        'Empat tiang model memikul beban 80 N secara merata. Berapa gaya pada tiap tiang?|20 N|40 N|320 N|Bagi 80 N dengan empat penyangga.',
        'Kaki satu tiang model mendapat gaya 20 N. Luas alas 0,01 m². Berapa tekanannya?|2.000 Pa|200 Pa|0,2 Pa|Tekanan sama dengan gaya dibagi luas. 20 dibagi 0,01 menghasilkan 2.000 Pa.',
        'Jika gaya tetap dan luas alas menjadi dua kali semula, tekanannya ...|Menjadi setengah|Menjadi dua kali|Tetap|Tekanan berbanding terbalik dengan luas untuk gaya yang sama.',
      ),
    ],
  ],
  harmoni: [
    [
      pair('Kata ramah', 'Dibantu|Terima kasih', 'Bersalah|Maaf', 'Minta bantuan|Tolong'),
      missionQuiz(
        'Bertamu ke Betang',
        'Sebelum masuk ke rumah orang lain, kita ...|Minta izin|Berteriak|Berlari masuk|Meminta izin menunjukkan sikap sopan.',
        'Teman ingin memakai mainan yang sama. Apa yang bisa kita lakukan?|Bergiliran|Berebut|Menyembunyikan|Bergiliran memberi kesempatan kepada semua.',
        'Kita selesai bermain. Apa yang dilakukan bersama?|Merapikan mainan|Membuang mainan|Meninggalkan semua|Merapikan bersama membuat ruang nyaman.',
      ),
    ],
    [
      pair('Hidup rukun', 'Berbeda ide|Berdiskusi', 'Lantai kotor|Menyapu', 'Teman bicara|Mendengarkan'),
      missionQuiz(
        'Berbagi ruang',
        'Dua keluarga ingin memakai ruang bersama pada waktu yang sama. Apa langkah pertama?|Bicarakan jadwal|Kunci ruang itu|Usir keluarga lain|Bicarakan kebutuhan masing-masing sebelum memutuskan.',
        'Bagaimana membuat pekerjaan membersihkan rumah lebih ringan?|Bekerja bersama|Menyuruh satu orang|Menambah sampah|Gotong royong membuat pekerjaan lebih ringan.',
        'Teman membawa makanan yang belum kamu kenal. Apa sikapmu?|Bertanya dengan sopan|Mengejek namanya|Membuangnya|Rasa ingin tahu dapat disampaikan sambil menghormati teman.',
      ),
    ],
    [
      pair(
        'Nilai kebersamaan',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas usulan',
        'Gotong royong|Bekerja bersama',
      ),
      missionQuiz(
        'Musyawarah di Betang',
        'Sebelum membagi tugas di ruang bersama, sebaiknya ...|Dengarkan kebutuhan semua|Pilih teman sendiri|Tentukan sepihak|Masukan semua pihak membantu membuat kesepakatan adil.',
        'Temanmu tidak dapat hadir saat jadwal bersih-bersih. Usulan yang adil adalah ...|Sepakati tukar giliran|Hapus namanya|Abaikan tugasnya|Tukar giliran tetap memberi tanggung jawab yang setara.',
        'Kelompok memilih usul temanmu. Apa yang bisa kamu lakukan?|Membantu melaksanakannya|Merusak rencana|Mengejek teman|Menghormati kesepakatan menjaga kerukunan.',
      ),
    ],
    [
      pair(
        'Rapat penghuni',
        'Partisipasi|Ikut menyampaikan ide',
        'Mufakat|Kesepakatan bersama',
        'Evaluasi|Meninjau hasil',
      ),
      missionQuiz(
        'Keputusan yang adil',
        'Rapat selalu diadakan ketika sebagian warga bekerja. Perbaikan yang paling inklusif adalah ...|Cari waktu bersama dan tampung usulan tertulis|Tutup usulan mereka|Tetap gunakan waktu yang sama|Saluran masukan tambahan membantu warga yang tidak hadir tetap terwakili.',
        'Dua pihak berbeda pendapat tentang jam tenang. Apa yang perlu dilakukan sebelum mencari jalan tengah?|Identifikasi kebutuhan setiap pihak|Pilih pendapat terkeras|Hentikan semua diskusi|Memahami kepentingan kedua pihak membantu menemukan kompromi.',
        'Bagaimana menilai keberhasilan aturan ruang bersama?|Tinjau keluhan dan pengalaman penghuni|Hanya hitung jumlah aturan|Tanyakan kepada satu pengurus saja|Penilaian perlu melihat dampak aturan bagi penggunanya.',
      ),
    ],
  ],
};
export function localTrail(planet, n) {
  const group = n === 0 ? 0 : Math.ceil(n / 3);
  return [recognizeHouse(planet), ...localLessons[planet.id][group]].map((m, i) => ({
    ...m,
    planet,
    i,
    n,
    key: `N-${planet.id}-${i}-${i === 0 ? 'kenal' : 'grup' + group}`,
    href: `jelajah/${planet.id}/${i}/${n}`,
  }));
}
