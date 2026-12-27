import { MAPEL_MODUL } from './data.js';
import { img } from './ui.js';

// Data pertanyaan memakai kontrak opsi, kunci dan langkah milik aplikasi awal.
function soal(tanya, opsi, kunci, hint, answer, art = '', choiceArt = null) {
  return {
    tanya,
    opsi: opsi.map(String),
    kunci: String(kunci),
    hint,
    langkah: [hint, answer],
    art,
    choiceArt,
  };
}
const rowArt = (items) => `<div class="objects">${items}</div>`;
const apples = (n) =>
  `<button class="buah" type="button" aria-label="Tandai apel" aria-pressed="false"><svg class="apple" viewBox="0 0 50 54" aria-hidden="true"><path d="M25 20q4-10-2-16" fill="none" stroke="#865537" stroke-width="4" stroke-linecap="round"/><path d="M26 13Q29-1 42 3Q41 14 26 13" fill="#52a955"/><path d="M25 17C1 4-4 38 14 50Q19 53 25 50Q32 53 38 49C54 31 46 5 25 17" fill="#ef4951"/><path d="M10 29q0-7 7-7" stroke="white" opacity=".8" stroke-width="4" stroke-linecap="round"/></svg></button>`.repeat(
    n,
  );
const colors = { Merah: '#e63743', Biru: '#2473de', Kuning: '#ffcd16', Hijau: '#129865' };
const colorDot = (name) =>
  `<i class="dot" role="img" aria-label="${name}" style="background:${colors[name]}"></i>`;
const shapes = {
  Lingkaran: '<circle cx="30" cy="30" r="28"/>',
  Persegi: '<rect x="4" y="4" width="52" height="52" rx="2"/>',
  Segitiga: '<path d="M30 3L59 56H1Z"/>',
};
const shape = (name) => `<svg width="60" viewBox="0 0 60 60" fill="#7053d8">${shapes[name]}</svg>`;
function count(n, opts) {
  return soal(
    'Ada berapa apel?',
    opts,
    n,
    'Hitung dari kiri. Setiap apel mendapat satu angka.',
    `Ada ${n} apel. Kaitkan satu angka dengan satu apel.`,
    rowArt(apples(n)),
  );
}
const pattern = (a, b) =>
  soal(
    'Warna apa yang berikutnya?',
    [a, b, 'Hijau'],
    a,
    'Lihat dua warna pertama, lalu ulangi.',
    `Setelah ${b.toLowerCase()} muncul ${a.toLowerCase()} lagi.`,
    rowArt([a, b, a, b].map(colorDot).join('') + '?'),
    colorDot,
  );
const more = (a, b) =>
  soal(
    'Kelompok mana yang lebih banyak?',
    ['Kiri', 'Kanan'],
    a > b ? 'Kiri' : 'Kanan',
    'Hitung apel di kelompok kiri, lalu di kanan.',
    `Kiri berisi ${a} apel dan kanan ${b}. ${Math.max(a, b)} lebih banyak daripada ${Math.min(a, b)}.`,
    rowArt(`<span>${apples(a)}</span><span>${apples(b)}</span>`),
  );
const add = (a, b) =>
  soal(
    'Berapa jumlah semua bintang?',
    b === 1
      ? [a + b - 1, a + b, a + b + 1]
      : a === 3
        ? [a + b, a + b - 1, a + b + 1]
        : [a + b - 1, a + b + 1, a + b],
    a + b,
    'Gabungkan kedua kelompok bintang.',
    `${a} + ${b} = ${a + b}.`,
    rowArt(`<span>${img('bintang').repeat(a)}</span>+<span>${img('bintang').repeat(b)}</span>`),
  );
const words = [
  ['BU', 'KU', 'buku'],
  ['BO', 'LA', 'bola'],
  ['SA', 'PI', 'sapi'],
];
export const preschool = {
  tunas: [
    [count(2, [1, 2, 3]), count(4, [2, 3, 4]), count(5, [5, 4, 3])],
    ['Biru', 'Merah', 'Kuning'].map((c) =>
      soal(
        `Mana warna ${c.toLowerCase()}?`,
        ['Merah', 'Biru', 'Kuning'],
        c,
        {
          Biru: 'Bayangkan langit yang cerah.',
          Merah: 'Ingat warna stroberi yang matang.',
          Kuning: 'Lihat warna kulit pisang matang.',
        }[c],
        `Ini warna ${c.toLowerCase()}.`,
        '',
        colorDot,
      ),
    ),
    Object.keys(shapes).map((c) =>
      soal(
        `Mana bentuk ${c.toLowerCase()}?`,
        ['Persegi', 'Segitiga', 'Lingkaran'],
        c,
        {
          Lingkaran: 'Carilah bentuk seperti roda.',
          Persegi: 'Keempat sisinya sama panjang.',
          Segitiga: 'Hitung tiga sudutnya.',
        }[c],
        `Bentuk ini adalah ${c.toLowerCase()}.`,
        '',
        shape,
      ),
    ),
  ],
  daun: [
    [
      ['A', ['M', 'A', 'S']],
      ['I', ['I', 'B', 'D']],
      ['U', ['T', 'P', 'U']],
      ['E', ['H', 'E', 'K']],
      ['O', ['O', 'S', 'B']],
    ].map(([k, o]) =>
      soal(
        'Mana huruf vokal?',
        o,
        k,
        'Huruf vokal adalah A, I, U, E, dan O.',
        k + ' termasuk huruf vokal.',
      ),
    ),
    [10, 7, 3].map((n) =>
      soal(
        'Lanjutkan hitungan mundur.',
        n === 10 ? [8, 9, 7] : n === 7 ? [4, 5, 6] : [2, 3, 1],
        n - 2,
        'Saat mundur, kurangi satu setiap langkah.',
        `${n}, ${n - 1}, lalu ${n - 2}.`,
        rowArt(`${n} · ${n - 1} · ?`),
      ),
    ),
    [pattern('Biru', 'Merah'), pattern('Kuning', 'Biru'), pattern('Merah', 'Kuning')],
  ],
  bunga: [
    words.map(([a, b, w]) =>
      soal(
        `Lengkapi kata “${w}”.`,
        ['LA', 'PI', 'KU'],
        b,
        'Ucapkan kata itu perlahan dalam dua suku kata.',
        `${a} dan ${b} menjadi ${w.toUpperCase()}.`,
        rowArt(a + ' + …'),
      ),
    ),
    [add(2, 1), add(3, 2), add(4, 4)],
    [more(1, 3), more(4, 2), more(3, 4)],
  ],
};

// Satu topik utama per kelas. Bab bersama tetap dapat dibuka lewat alamat lama.
const topics = [
  [
    'Berhitung sampai 10',
    'Angka menunjukkan banyaknya benda. Hitung satu kali untuk setiap benda.',
    'Mulai dari kiri agar tidak ada benda yang terlewat.',
    [
      count(3, [3, 5, 2]),
      add(2, 2),
      soal(
        'Ada 6 apel. Dua dimakan. Berapa yang tersisa?',
        [2, 4, 8],
        4,
        'Kurangi jumlah awal dengan yang dimakan.',
        '6 − 2 = 4 apel.',
        rowArt(apples(6)),
      ),
    ],
  ],
  [
    'Puluhan dan satuan',
    'Sepuluh satuan dapat dikelompokkan menjadi satu puluhan.',
    'Pada bilangan dua angka, angka di kiri menunjukkan puluhan.',
    [
      soal(
        'Berapa puluhan dalam 42?',
        [2, 4, 42],
        4,
        'Pisahkan 42 menjadi 40 dan 2.',
        '40 sama dengan 4 puluhan.',
      ),
      soal('3 puluhan dan 5 satuan menjadi …', [8, 53, 35], 35, 'Tiga puluhan berarti 30.', '30 + 5 = 35.'),
      soal(
        '27 + 10 = …',
        [37, 28, 17],
        37,
        'Tambah satu puluhan.',
        '2 puluhan menjadi 3 puluhan. Satuannya tetap 7.',
      ),
    ],
  ],
  [
    'Perkalian sebagai penjumlahan',
    'Perkalian mewakili beberapa kelompok dengan isi sama.',
    'Gambar tiap kelompok untuk mengecek jumlahnya.',
    [
      soal(
        '3 kotak masing-masing berisi 4 pensil. Ada berapa pensil?',
        [7, 12, 16],
        12,
        'Ada tiga kelompok berisi empat.',
        '4 + 4 + 4 = 12.',
      ),
      soal(
        '6 + 6 + 6 + 6 sama dengan …',
        ['4 × 6', '6 + 4', '3 × 6'],
        '4 × 6',
        'Hitung banyaknya angka 6.',
        'Ada 4 kelompok berisi 6, jumlahnya 24.',
      ),
      soal('7 × 8 = …', [54, 63, 56], 56, 'Pecah 7 menjadi 5 dan 2.', '40 + 16 = 56.'),
    ],
  ],
  [
    'Keliling dan luas',
    'Keliling mengukur panjang tepi. Luas mengukur bagian dalam bangun.',
    'Keliling memakai satuan panjang. Luas memakai satuan persegi.',
    [
      soal(
        'Keliling persegi dengan sisi 6 cm adalah …',
        ['24 cm', '36 cm', '12 cm'],
        '24 cm',
        'Persegi memiliki empat sisi sama panjang.',
        '4 × 6 = 24 cm.',
      ),
      soal(
        'Persegi panjang 8 cm × 3 cm memiliki luas …',
        ['11 cm²', '22 cm²', '24 cm²'],
        '24 cm²',
        'Kalikan panjang dengan lebar.',
        '8 × 3 = 24 cm².',
      ),
      soal(
        'Luas persegi 49 cm². Panjang sisinya …',
        ['6 cm', '7 cm', '8 cm'],
        '7 cm',
        'Cari bilangan yang jika dikali dirinya menjadi 49.',
        '7 × 7 = 49.',
      ),
    ],
  ],
  [
    'Pecahan senilai',
    'Pecahan berbeda dapat menyatakan bagian yang sama besar.',
    'Kalikan atau bagi pembilang dan penyebut dengan bilangan yang sama selain nol.',
    [
      soal(
        'Pecahan yang senilai dengan 1/2 adalah …',
        ['1/4', '2/4', '3/4'],
        '2/4',
        'Kalikan kedua bilangan dengan dua.',
        '1 × 2 = 2 dan 2 × 2 = 4.',
      ),
      soal(
        'Bentuk paling sederhana dari 6/8 adalah …',
        ['3/4', '2/4', '6/4'],
        '3/4',
        'Bagi 6 dan 8 dengan dua.',
        '6 ÷ 2 = 3 dan 8 ÷ 2 = 4.',
      ),
      soal(
        '3/5 sama dengan berapa persen?',
        ['30%', '50%', '60%'],
        '60%',
        'Ubah penyebutnya menjadi 100.',
        '3/5 = 60/100 = 60%.',
      ),
    ],
  ],
  [
    'Rata-rata dan median',
    'Rata-rata adalah jumlah nilai dibagi banyak data. Median berada di tengah data yang sudah diurutkan.',
    'Periksa apakah yang dicari nilai rata-rata atau nilai tengah.',
    [
      soal('Rata-rata 6, 8, dan 10 adalah …', [8, 9, 24], 8, 'Jumlahkan ketiga nilai.', '24 ÷ 3 = 8.'),
      soal(
        'Median dari 7, 3, 10, 5, 4 adalah …',
        [7, 5, 4],
        5,
        'Urutkan dari yang terkecil.',
        '3, 4, 5, 7, 10. Nilai tengahnya 5.',
      ),
      soal(
        'Rata-rata 4 nilai adalah 9. Berapa jumlahnya?',
        [13, 45, 36],
        36,
        'Balikkan operasi pembagian.',
        'Jumlah nilai = 4 × 9 = 36.',
      ),
    ],
  ],
  [
    'Persamaan linear satu variabel',
    'Persamaan tetap setara jika kedua ruas mendapat operasi yang sama.',
    'Untuk mencari x, lakukan operasi kebalikan di kedua ruas.',
    [
      soal(
        'Jika 2x + 3 = 15, berapa x?',
        [9, 6, 12],
        6,
        'Kurangi 3 pada kedua ruas.',
        '2x = 12, sehingga x = 6.',
      ),
      soal(
        '5x − 7 = 18. Nilai x adalah …',
        [5, 11, 25],
        5,
        'Tambah 7 pada kedua ruas.',
        '5x = 25, jadi x = 5.',
      ),
      soal(
        'Tiga buku seharga sama dan satu pena Rp2.000 berharga Rp17.000. Berapa harga satu buku?',
        ['Rp4.000', 'Rp6.000', 'Rp5.000'],
        'Rp5.000',
        'Sisihkan harga pena.',
        'Rp15.000 dibagi 3 sama dengan Rp5.000.',
      ),
    ],
  ],
  [
    'Teorema Pythagoras',
    'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya.',
    'Sisi miring berada di depan sudut siku-siku.',
    [
      soal(
        'Sisi siku-siku panjangnya 3 dan 4 cm. Berapa cm sisi miringnya?',
        [5, 7, 25],
        5,
        'Hitung 3² + 4².',
        'Akar dari 9 + 16 adalah 5.',
      ),
      soal(
        'Sisi miring 13 cm, satu sisi siku-siku 5 cm. Panjang sisi lainnya …',
        ['8 cm', '12 cm', '14 cm'],
        '12 cm',
        'Kurangkan kuadrat sisi yang diketahui dari kuadrat sisi miring.',
        '169 − 25 = 144. Akarnya 12.',
      ),
      soal(
        'Manakah tiga panjang sisi segitiga siku-siku?',
        ['4, 5, 6', '3, 4, 6', '6, 8, 10'],
        '6, 8, 10',
        'Uji kuadrat sisi terpanjang.',
        '6² + 8² = 36 + 64 = 100 = 10².',
      ),
    ],
  ],
  [
    'Persamaan kuadrat',
    'Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0, dengan a tidak nol.',
    'Jika hasil kali dua faktor nol, setidaknya satu faktor bernilai nol.',
    [
      soal(
        'Akar-akar x² − 9 = 0 adalah …',
        ['3 saja', '−3 dan 3', '−9 dan 9'],
        '−3 dan 3',
        'Cari dua bilangan yang kuadratnya 9.',
        '(x − 3)(x + 3) = 0.',
      ),
      soal(
        'Faktorisasi x² + 5x + 6 adalah …',
        ['(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x + 1)(x + 6)'],
        '(x + 2)(x + 3)',
        'Cari dua bilangan dengan jumlah 5 dan hasil kali 6.',
        'Bilangan itu 2 dan 3.',
      ),
      soal(
        'Jika (x − 4)(x + 1) = 0, maka x = …',
        ['−4 atau 1', '4 atau 1', '4 atau −1'],
        '4 atau −1',
        'Samakan setiap faktor dengan nol.',
        'x − 4 = 0 atau x + 1 = 0.',
      ),
    ],
  ],
];
export const mainIndex = MAPEL_MODUL.matematika.bab.length;
topics.forEach(([judul, isi, tips, items], i) =>
  MAPEL_MODUL.matematika.bab.push({
    judul,
    ringkas:
      i === 0
        ? [isi, 'Misalnya, satu apel ditambah dua apel menjadi tiga apel.']
        : [isi, 'Contoh soal. ' + items[0].tanya + ' ' + items[0].langkah.join(' ')],
    tips,
    soal: items,
    kelas: i + 1,
    lab: [2, 5].includes(i + 1) ? (i === 1 ? 'blok' : 'pecahan') : null,
  }),
);
export const specific = (n) => MAPEL_MODUL.matematika.bab[mainIndex + n - 1];
export const labFor = (key, i, bab) => {
  if (bab.kelas) return bab.lab;
  if (key === 'matematika' && i < 2) return bab.lab;
  if (key === 'ipas' && i === 0) return 'gerhana';
  return null;
};

// Aktivitas pembuka yang lebih sederhana untuk pembaca awal.
const starter = {
  'bahasa-indonesia': [
    'Bunyi awal dan kata',
    'Gabungkan bunyi huruf menjadi suku kata. Gabungkan suku kata menjadi kata.',
    [
      soal('Huruf awal “bola” adalah …', ['A', 'B', 'L'], 'B', 'Ucapkan bo-la.', 'Bunyi pertama adalah B.'),
      soal(
        'Gabungkan SA dan PI.',
        ['SAPI', 'PISA', 'SAPA'],
        'SAPI',
        'Baca SA lebih dulu.',
        'SA dan PI membentuk kata SAPI.',
      ),
      soal(
        'Kata mana yang diawali huruf M?',
        ['Bola', 'Apel', 'Mata'],
        'Mata',
        'Lihat huruf paling kiri.',
        'Mata dimulai dengan M.',
      ),
    ],
  ],
  'bahasa-inggris': [
    'Warna dan angka',
    'Red berarti merah, blue berarti biru. One, two, three berarti satu, dua, tiga.',
    [
      soal(
        'Apa arti “blue”?',
        ['Biru', 'Merah', 'Hijau'],
        'Biru',
        'Bayangkan langit cerah.',
        'Blue berarti biru.',
      ),
      soal(
        'Apa bahasa Inggris untuk dua?',
        ['One', 'Three', 'Two'],
        'Two',
        'Hitung one, two, three.',
        'Two berarti dua.',
      ),
      soal(
        'Apa warna apel ini dalam bahasa Inggris?',
        ['Blue', 'Red', 'Green'],
        'Red',
        'Apel ini merah.',
        'Red berarti merah.',
        rowArt(apples(1)),
      ),
    ],
  ],
  'pendidikan-pancasila': [
    'Berteman di sekolah',
    'Kita bisa membantu teman dan menghargai perbedaan. Beri setiap orang kesempatan berbicara.',
    [
      soal(
        'Teman terjatuh. Apa yang bisa kamu lakukan?',
        ['Menertawakan', 'Menolong', 'Mengejek'],
        'Menolong',
        'Bayangkan jika kamu jatuh.',
        'Tawarkan bantuan dan panggil guru bila perlu.',
      ),
      soal(
        'Saat teman bercerita, aku …',
        ['Mendengarkan', 'Memotong', 'Berteriak'],
        'Mendengarkan',
        'Beri teman waktu untuk bicara.',
        'Mendengarkan adalah cara menghargai teman.',
      ),
    ],
  ],
};
Object.entries(starter).forEach(([key, [judul, isi, items]]) =>
  MAPEL_MODUL[key].bab.push({ judul, ringkas: [isi], tips: items[0].hint, soal: items, pemula: true }),
);
export const practiceExamples = {
  'matematika-2': [
    'Ubah 63 menjadi puluhan dan satuan agar 8 satuan bisa diambil.',
    '5 puluhan + 13 satuan',
    '6 puluhan + 13 satuan',
    'Satu puluhan ditukar dengan 10 satuan. Nilainya tetap 63.',
  ],
  'matematika-3': [
    'Jika pekerja bertambah dengan kecepatan yang sama, waktu untuk pekerjaan yang sama akan …',
    'Berkurang',
    'Bertambah',
    'Beban kerja dibagi ke lebih banyak orang.',
  ],
  'ipas-1': [
    'Makanan sudah dikunyah di mulut. Ke mana selanjutnya?',
    'Kerongkongan',
    'Usus halus',
    'Dari kerongkongan makanan menuju lambung, lalu usus halus dan usus besar.',
  ],
  'ipas-2': [
    'Dekatkan kutub utara dengan selatan. Apa yang terjadi?',
    'Saling menarik',
    'Saling menolak',
    'Kutub yang berbeda saling menarik.',
  ],
  'bahasa-indonesia-0': [
    '“Kucingku suka bermain. Ia mengejar bola dan melompat.” Pilih gagasan utama.',
    'Kucingku suka bermain.',
    'Kucingku mengejar bola.',
    'Mengejar bola dan melompat adalah contoh bermain.',
  ],
  'bahasa-indonesia-1': [
    'Pilih penulisan nama kota yang tepat.',
    'Rani ke Semarang.',
    'Rani ke semarang.',
    'Nama kota dimulai dengan huruf kapital.',
  ],
  'bahasa-inggris-0': [
    'He … a book every day.',
    'reads',
    'read',
    'Untuk he, kata kerja read mendapat akhiran s.',
  ],
  'bahasa-inggris-1': [
    'Pilih jam yang cocok dengan “quarter past six”.',
    '06:15',
    '06:45',
    'Quarter past berarti lewat 15 menit.',
  ],
  'pendidikan-pancasila-0': [
    'Dua teman berbeda pendapat. Apa yang kamu lakukan?',
    'Mengajak berdiskusi',
    'Memaksakan pendapat',
    'Musyawarah memberi kesempatan semua orang untuk didengar.',
  ],
  'pendidikan-pancasila-1': [
    'Boleh meminjam buku perpustakaan merupakan …',
    'Hak',
    'Kewajiban',
    'Mengembalikan buku sesuai waktunya adalah kewajiban.',
  ],
};
