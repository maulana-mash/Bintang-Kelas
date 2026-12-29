import { MAPEL_MODUL } from './data.js';
import { img } from './ui.js';

// Data pertanyaan memakai kontrak opsi, kunci, dan langkah milik aplikasi awal.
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
const miniShape = (name) => `<svg width="34" viewBox="0 0 60 60" fill="#7053d8">${shapes[name]}</svg>`;
const sizeBall = (r, color) =>
  `<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="${color}"/></svg>`;
const barArt = (w, color) =>
  `<svg width="110" height="28" viewBox="0 0 110 28" aria-hidden="true"><rect x="4" y="6" width="${w}" height="16" rx="8" fill="${color}"/></svg>`;
const clockMini = (hour) => {
  const rad = ((hour % 12) * 30 - 90) * (Math.PI / 180);
  const hx = (32 + 13 * Math.cos(rad)).toFixed(1);
  const hy = (32 + 13 * Math.sin(rad)).toFixed(1);
  return `<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Jam pukul ${hour}"><circle cx="32" cy="32" r="28" fill="#fffaf0" stroke="#4f3fb8" stroke-width="4"/><line x1="32" y1="32" x2="32" y2="11" stroke="#2459a8" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="32" x2="${hx}" y2="${hy}" stroke="#e63743" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="3.5" fill="#1c1850"/></svg>`;
};
const subtractArt = (total, cut) =>
  rowArt(
    `<span>${img('bintang').repeat(total - cut)}</span><span style="opacity:.32;text-decoration:line-through">${img('bintang').repeat(cut)}</span>`,
  );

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
const shapePattern = (a, b, c) =>
  soal(
    'Bentuk apa yang berikutnya?',
    [a, b, c],
    a,
    'Amati urutan dua bentuk pertama, lalu ulangi polanya.',
    `Setelah ${b.toLowerCase()} muncul ${a.toLowerCase()} lagi.`,
    rowArt([a, b, a, b].map(miniShape).join('') + '?'),
    miniShape,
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
    // Indeks 0..2 dipertahankan kontrak opsinya untuk pengujian otomatis qa.cjs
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
    // Indeks 3: Besar–Kecil & Panjang–Pendek
    [
      soal(
        'Bola mana yang lebih besar?',
        ['Kiri', 'Kanan'],
        'Kiri',
        'Bandingkan ukuran lingkaran di kiri dan di kanan.',
        'Bola di sebelah kiri berukuran lebih besar.',
        rowArt(`<span>${sizeBall(26, '#e63743')}</span><span>${sizeBall(13, '#2473de')}</span>`),
      ),
      soal(
        'Pita mana yang lebih panjang?',
        ['Atas', 'Bawah'],
        'Bawah',
        'Lihat ujung kanan kedua pita.',
        'Pita di bagian bawah memanjang lebih jauh ke kanan.',
        rowArt(`<div style="display:grid;gap:6px">${barArt(46, '#ffcd16')}${barArt(98, '#129865')}</div>`),
      ),
      soal(
        'Bola mana yang lebih kecil?',
        ['Kiri', 'Kanan'],
        'Kanan',
        'Cari bola yang ukurannya paling mungil.',
        'Bola di sebelah kanan lebih kecil daripada bola kiri.',
        rowArt(`<span>${sizeBall(24, '#7053d8')}</span><span>${sizeBall(12, '#ff8f32')}</span>`),
      ),
    ],
    // Indeks 4: Bagian Tubuh & Fungsinya
    [
      soal(
        'Bagian tubuh untuk melihat warna pelangi adalah ....',
        ['Kaki', 'Mata', 'Telinga'],
        'Mata',
        'Kita menatap gambar dengan mata.',
        'Mata membantu kita melihat bentuk dan warna.',
      ),
      soal(
        'Bagian tubuh untuk mendengar suara musik adalah ....',
        ['Hidung', 'Mata', 'Telinga'],
        'Telinga',
        'Bunyi masuk melalui kedua sisi kepala kita.',
        'Telinga membantu kita mendengar suara.',
      ),
      soal(
        'Bagian tubuh untuk memegang pensil dan melambai adalah ....',
        ['Hidung', 'Tangan', 'Telinga'],
        'Tangan',
        'Kita menulis dan mengambil benda dengan jari-jari tangan.',
        'Tangan dipakai untuk memegang dan merapikan benda.',
      ),
    ],
    // Indeks 5: Suara & Tempat Hidup Hewan
    [
      soal(
        'Hewan apakah yang berbunyi "meong"?',
        ['Bebek', 'Kucing', 'Sapi'],
        'Kucing',
        'Hewan ini berbulu lembut dan suka bermain bola benang.',
        'Kucing berbunyi meong.',
      ),
      soal(
        'Di manakah ikan hidup dan berenang?',
        ['Di air', 'Di awan', 'Di atas pohon'],
        'Di air',
        'Ikan bernapas memakai insang di dalam air.',
        'Ikan hidup di air seperti sungai, kolam, dan laut.',
      ),
      soal(
        'Hewan apakah yang memiliki sayap untuk terbang di udara?',
        ['Burung', 'Ikan', 'Kura-kura'],
        'Burung',
        'Hewan ini sering bertengger di dahan pohon.',
        'Burung terbang di udara dengan sayapnya.',
      ),
    ],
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
        n === 10 ? [7, 8, 9] : n === 7 ? [4, 5, 6] : [1, 2, 3],
        n - 2,
        'Saat mundur, kurangi satu setiap langkah.',
        `${n}, ${n - 1}, lalu ${n - 2}.`,
        rowArt(`${n} · ${n - 1} · ?`),
      ),
    ),
    [pattern('Biru', 'Merah'), pattern('Kuning', 'Biru'), pattern('Merah', 'Kuning')],
    // Indeks 3: Hitung Benda 6–10
    [
      count(6, [5, 6, 7]),
      count(8, [7, 8, 9]),
      count(9, [8, 9, 10]),
    ],
    // Indeks 4: Pola Bentuk Sederhana
    [
      shapePattern('Lingkaran', 'Persegi', 'Segitiga'),
      shapePattern('Segitiga', 'Lingkaran', 'Persegi'),
      shapePattern('Persegi', 'Segitiga', 'Lingkaran'),
    ],
    // Indeks 5: Kebiasaan Baik Harian
    [
      soal(
        'Sebelum makan siang, sebaiknya kita ....',
        ['mencuci tangan dengan sabun', 'langsung tidur di lantai', 'melempar sendok ke meja'],
        'mencuci tangan dengan sabun',
        'Tangan yang bersih melindungi perut dari kuman.',
        'Mencuci tangan pakai sabun menjaga tubuh tetap sehat.',
      ),
      soal(
        'Setelah selesai bermain balok, apa yang sebaiknya dilakukan?',
        ['Membiarkan berserakan', 'Merapikan kembali ke kotak', 'Menyembunyikan di bawah meja'],
        'Merapikan kembali ke kotak',
        'Mainan yang rapi mudah ditemukan lagi besok.',
        'Merapikan mainan melatih sikap mandiri dan rapi.',
      ),
      soal(
        'Banyak teman ingin bermain perosotan. Cara yang tertib adalah ....',
        ['mengantre sesuai urutan', 'mendorong teman di depan', 'menyerobot dari samping'],
        'mengantre sesuai urutan',
        'Semua anak akan mendapat giliran jika tertib.',
        'Mengantre membuat bermain bersama menjadi aman dan menyenangkan.',
      ),
    ],
  ],
  bunga: [
    words.map(([a, b, w]) =>
      soal(
        `Lengkapi kata “${w}”.`,
        ['KU', 'LA', 'PI'],
        b,
        'Ucapkan kata itu perlahan dalam dua suku kata.',
        `${a} dan ${b} menjadi ${w.toUpperCase()}.`,
        rowArt(a + ' + …'),
      ),
    ),
    [add(2, 1), add(3, 2), add(4, 4)],
    [more(1, 3), more(4, 2), more(3, 4)],
    // Indeks 3: Pengurangan Sederhana 1–10
    [
      soal(
        'Ada 5 bintang, lalu 2 bintang dicoret. Berapa bintang yang tersisa?',
        ['2', '3', '4'],
        '3',
        'Hitung bintang yang masih terang di sebelah kiri.',
        '5 − 2 = 3 bintang.',
        subtractArt(5, 2),
      ),
      soal(
        'Ada 7 bintang, lalu 3 bintang dicoret. Berapa bintang yang tersisa?',
        ['3', '4', '5'],
        '4',
        'Kurangi 7 dengan 3 langkah mundur.',
        '7 − 3 = 4 bintang.',
        subtractArt(7, 3),
      ),
      soal(
        'Ada 9 bintang, lalu 4 bintang dicoret. Berapa bintang yang tersisa?',
        ['4', '5', '6'],
        '5',
        'Hitung sisa bintang setelah 4 diambil.',
        '9 − 4 = 5 bintang.',
        subtractArt(9, 4),
      ),
    ],
    // Indeks 4: Mengenal Jam & Waktu
    [
      soal(
        'Jarum pendek menunjuk angka 3 dan jarum panjang di 12. Pukul berapakah ini?',
        ['Pukul 2', 'Pukul 3', 'Pukul 6'],
        'Pukul 3',
        'Lihat angka yang ditunjuk jarum merah pendek.',
        'Jarum pendek di 3 dan jarum panjang di 12 menunjukkan pukul 3 tepat.',
        rowArt(clockMini(3)),
      ),
      soal(
        'Jarum pendek menunjuk angka 7 dan jarum panjang di 12. Pukul berapakah ini?',
        ['Pukul 5', 'Pukul 7', 'Pukul 9'],
        'Pukul 7',
        'Amati arah jarum merah pendek pada jam.',
        'Jam tersebut menunjukkan pukul 7 tepat.',
        rowArt(clockMini(7)),
      ),
      soal(
        'Saat Matahari terbit dan kita bersiap berangkat ke sekolah, waktu itu disebut ....',
        ['malam hari', 'pagi hari', 'tengah malam'],
        'pagi hari',
        'Matahari baru muncul di timur pada awal hari.',
        'Kita berangkat sekolah pada pagi hari.',
      ),
    ],
    // Indeks 5: Membaca Kata Bermakna
    [
      soal(
        'Gabungkan suku kata "MA" dan "TA". Kata apakah yang terbentuk?',
        ['MATA', 'PATA', 'TAMA'],
        'MATA',
        'Baca suku kata pertama (MA), lalu sambungkan dengan TA.',
        'MA + TA membentuk kata MATA.',
        rowArt('MA + TA'),
      ),
      soal(
        'Kata manakah yang menunjukkan nama buah?',
        ['Apel', 'Kursi', 'Sepatu'],
        'Apel',
        'Cari benda yang bisa dimakan dan tumbuh di pohon.',
        'Apel adalah nama buah yang sehat.',
      ),
      soal(
        'Bacalah kalimat pendek ini: "Siti minum susu." Apa yang diminum Siti?',
        ['Bola', 'Buku', 'Susu'],
        'Susu',
        'Perhatikan kata tepat setelah kata "minum".',
        'Siti meminum susu.',
      ),
    ],
  ],
};

// Satu topik utama per kelas (masing-masing 4 soal berjenjang L1–L3 sesuai standar @guru).
// Kontrak: tetap 4 soal agar earn() dengan salah 1 soal menghasilkan 2 bintang (galaxy.cjs).
const topics = [
  [
    'Berhitung sampai 10',
    'Angka menunjukkan banyaknya benda. Hitung satu kali untuk setiap benda secara urut.',
    'Mulai menghitung dari kiri agar tidak ada benda yang terlewat.',
    [
      count(3, [2, 3, 5]),
      add(2, 2),
      soal(
        'Ada 6 apel di piring. Sebanyak 2 apel dimakan. Berapa apel yang tersisa?',
        ['3', '4', '8'],
        '4',
        'Kurangi jumlah awal dengan apel yang dimakan.',
        '6 − 2 = 4 apel.',
      ),
      soal(
        'Koko memetik 4 jeruk pagi ini dan 5 jeruk sore ini. Berapa jumlah seluruh jeruk Koko?',
        ['8', '9', '10'],
        '9',
        'Gabungkan jeruk pagi dan sore.',
        '4 + 5 = 9 jeruk.',
      ),
    ],
  ],
  [
    'Puluhan dan satuan',
    'Sepuluh satuan dapat dikelompokkan menjadi satu puluhan.',
    'Pada bilangan dua angka, angka di kiri menunjukkan puluhan dan angka di kanan menunjukkan satuan.',
    [
      soal(
        'Berapa banyak puluhan dalam bilangan 42?',
        ['2', '4', '40'],
        '4',
        'Pisahkan 42 menjadi 40 dan 2.',
        '40 sama dengan 4 puluhan.',
      ),
      soal(
        'Hasil dari 27 + 10 adalah ....',
        ['17', '37', '47'],
        '37',
        'Tambahkan satu puluhan pada angka 2.',
        '2 puluhan menjadi 3 puluhan, satuannya tetap 7 sehingga menjadi 37.',
      ),
      soal(
        'Bilangan yang terdiri atas 5 puluhan dan 6 satuan adalah ....',
        ['56', '65', '506'],
        '56',
        'Tulis puluhan di kiri dan satuan di kanan.',
        '50 + 6 = 56.',
      ),
      soal(
        'Di kelas ada 34 buku cerita. Guru menambah 12 buku lagi. Berapa jumlah buku cerita sekarang?',
        ['44', '46', '56'],
        '46',
        'Jumlahkan satuan dengan satuan (4 + 2), lalu puluhan dengan puluhan (3 + 1).',
        '34 + 12 = 46 buku.',
      ),
    ],
  ],
  [
    'Perkalian sebagai penjumlahan',
    'Perkalian mewakili beberapa kelompok dengan jumlah isi yang sama.',
    'Bayangkan atau gambar setiap kelompok untuk mengecek totalnya.',
    [
      soal(
        'Tiga kotak masing-masing berisi 4 pensil. Berapakah jumlah seluruh pensil?',
        ['7', '12', '16'],
        '12',
        'Ada tiga kelompok berisi empat pensil.',
        '4 + 4 + 4 = 3 × 4 = 12 pensil.',
      ),
      soal(
        'Bentuk perkalian yang tepat untuk 6 + 6 + 6 + 6 adalah ....',
        ['4 × 6', '6 + 4', '6 × 6'],
        '4 × 6',
        'Hitung berapa kali angka 6 dijumlahkan.',
        'Ada 4 kelompok berisi 6, sehingga ditulis 4 × 6.',
      ),
      soal(
        'Sebuah rak memiliki 4 tingkat. Setiap tingkat memuat 8 buku. Berapakah total buku di rak tersebut?',
        ['24', '28', '32'],
        '32',
        'Kalikan banyak tingkat dengan isi tiap tingkat.',
        '4 × 8 = 32 buku.',
      ),
    ],
  ],
  [
    'Keliling dan luas',
    'Keliling mengukur panjang tepi terluar bangun, sedangkan luas mengukur daerah di dalamnya.',
    'Keliling memakai satuan panjang (cm), sedangkan luas memakai satuan persegi (cm²).',
    [
      soal(
        'Keliling persegi dengan panjang sisi 6 cm adalah ....',
        ['12 cm', '24 cm', '36 cm'],
        '24 cm',
        'Persegi memiliki empat sisi yang sama panjang.',
        'Keliling = 4 × 6 = 24 cm.',
      ),
      soal(
        'Persegi panjang berukuran 8 cm × 3 cm memiliki luas ....',
        ['11 cm²', '22 cm²', '24 cm²'],
        '24 cm²',
        'Kalikan panjang dengan lebar.',
        'Luas = 8 × 3 = 24 cm².',
      ),
      soal(
        'Luas sebuah persegi adalah 49 cm². Panjang sisi persegi tersebut adalah ....',
        ['7 cm', '12 cm', '14 cm'],
        '7 cm',
        'Cari bilangan yang jika dikalikan dirinya sendiri menghasilkan 49.',
        '7 × 7 = 49, jadi panjang sisinya 7 cm.',
      ),
      soal(
        'Lapangan kecil berbentuk persegi panjang berukuran 9 m × 5 m. Berapa meter panjang garis keliling lapangan itu?',
        ['14 m', '28 m', '45 m'],
        '28 m',
        'Jumlahkan keempat sisi: 2 × (panjang + lebar).',
        '2 × (9 + 5) = 2 × 14 = 28 m.',
      ),
    ],
  ],
  [
    'Pecahan senilai',
    'Pecahan berbeda dapat menyatakan bagian yang sama besar dari satu keseluruhan.',
    'Kalikan atau bagi pembilang dan penyebut dengan bilangan sama selain nol.',
    [
      soal(
        'Pecahan yang senilai dengan 1/2 adalah ....',
        ['1/4', '2/4', '2/3'],
        '2/4',
        'Kalikan pembilang dan penyebut dengan 2.',
        '1 × 2 = 2 dan 2 × 2 = 4, sehingga senilai dengan 2/4.',
      ),
      soal(
        'Bentuk paling sederhana dari 6/8 adalah ....',
        ['2/4', '3/4', '3/8'],
        '3/4',
        'Bagi pembilang dan penyebut dengan FPB-nya, yaitu 2.',
        '6 ÷ 2 = 3 dan 8 ÷ 2 = 4, hasilnya 3/4.',
      ),
      soal(
        'Pecahan 3/5 sama dengan berapa persen?',
        ['35%', '50%', '60%'],
        '60%',
        'Ubah penyebut 5 menjadi 100 dengan mengalikan 20.',
        '3/5 = 60/100 = 60%.',
      ),
      soal(
        'Rani memakan 2/6 potong piza dan Edo memakan 1/3 potong piza berukuran sama. Pernyataan yang benar adalah ....',
        ['Bagian Edo lebih banyak', 'Bagian Rani lebih banyak', 'Keduanya memakan bagian sama besar'],
        'Keduanya memakan bagian sama besar',
        'Sederhanakan pecahan 2/6 dengan membagi 2.',
        '2/6 = 1/3, sehingga keduanya memakan bagian sama besar.',
      ),
    ],
  ],
  [
    'Rata-rata dan median',
    'Rata-rata adalah jumlah nilai dibagi banyak data. Median adalah nilai tengah dari data yang sudah diurutkan.',
    'Selalu urutkan data dari terkecil ke terbesar sebelum menentukan median.',
    [
      soal(
        'Rata-rata dari bilangan 6, 8, dan 10 adalah ....',
        ['7', '8', '9'],
        '8',
        'Jumlahkan ketiganya lalu bagi dengan 3.',
        '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.',
      ),
      soal(
        'Median dari data 7, 3, 10, 5, dan 4 adalah ....',
        ['5', '7', '10'],
        '5',
        'Urutkan dahulu dari yang terkecil ke terbesar.',
        'Urutan: 3, 4, 5, 7, 10. Nilai tengahnya adalah 5.',
      ),
      soal(
        'Rata-rata dari 4 nilai ulangan adalah 9. Berapakah jumlah keempat nilai tersebut?',
        ['13', '27', '36'],
        '36',
        'Balikkan operasi pembagian rata-rata menjadi perkalian.',
        'Jumlah nilai = 4 × 9 = 36.',
      ),
      soal(
        'Data tinggi kecambah (cm) dalam 4 hari adalah 4, 6, 8, dan 10. Berapakah median data tersebut?',
        ['6', '7', '8'],
        '7',
        'Karena banyak data genap (4), ambil rata-rata dua nilai tengah.',
        'Nilai tengahnya 6 dan 8, sehingga median = (6 + 8) ÷ 2 = 7.',
      ),
    ],
  ],
  [
    'Persamaan linear satu variabel',
    'Persamaan tetap setara apabila kedua ruas dikenai operasi hitung yang sama.',
    'Untuk mencari nilai x, lakukan operasi kebalikan secara seimbang di kedua ruas.',
    [
      soal(
        'Jika 2x + 3 = 15, berapakah nilai x?',
        ['6', '9', '12'],
        '6',
        'Kurangi 3 pada kedua ruas terlebih dahulu.',
        '2x = 12, sehingga x = 6.',
      ),
      soal(
        'Diketahui 5x − 7 = 18. Nilai x yang memenuhi adalah ....',
        ['2', '5', '11'],
        '5',
        'Tambahkan 7 pada kedua ruas.',
        '5x = 25, sehingga x = 5.',
      ),
      soal(
        'Tiga buku berharga sama dan satu pena Rp2.000 dibeli seharga Rp17.000. Berapakah harga satu buku?',
        ['Rp5.000', 'Rp6.000', 'Rp15.000'],
        'Rp5.000',
        'Kurangi total harga dengan harga pena terlebih dahulu.',
        'Rp17.000 − Rp2.000 = Rp15.000, lalu dibagi 3 menjadi Rp5.000.',
      ),
      soal(
        'Jika 3(x − 2) = 12, berapakah nilai x?',
        ['4', '6', '8'],
        '6',
        'Bagi kedua ruas dengan 3 terlebih dahulu.',
        'x − 2 = 4, sehingga x = 6.',
      ),
    ],
  ],
  [
    'Teorema Pythagoras',
    'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya.',
    'Sisi miring (hipotenusa) selalu merupakan sisi terpanjang di depan sudut 90°.',
    [
      soal(
        'Sisi siku-siku sebuah segitiga panjangnya 3 cm dan 4 cm. Berapa cm panjang sisi miringnya?',
        ['5 cm', '7 cm', '12 cm'],
        '5 cm',
        'Hitung akar kuadrat dari 3² + 4².',
        '√(9 + 16) = √25 = 5 cm.',
      ),
      soal(
        'Sisi miring segitiga siku-siku 13 cm dan salah satu sisi siku-sikunya 5 cm. Panjang sisi lainnya adalah ....',
        ['8 cm', '12 cm', '18 cm'],
        '12 cm',
        'Kurangkan kuadrat sisi diketahui dari kuadrat sisi miring.',
        '13² − 5² = 169 − 25 = 144, akarnya 12 cm.',
      ),
      soal(
        'Manakah tiga panjang sisi yang membentuk segitiga siku-siku?',
        ['4, 5, 6', '5, 6, 8', '6, 8, 10'],
        '6, 8, 10',
        'Uji apakah jumlah kuadrat dua sisi pendek sama dengan kuadrat sisi terpanjang.',
        '6² + 8² = 36 + 64 = 100 = 10².',
      ),
      soal(
        'Kapal berlayar 8 km ke timur, lalu berbelok 6 km ke utara. Berapa km jarak terpendek kapal dari titik awal?',
        ['10 km', '12 km', '14 km'],
        '10 km',
        'Lintasan timur dan utara saling tegak lurus membentuk segitiga siku-siku.',
        '√(8² + 6²) = √(64 + 36) = √100 = 10 km.',
      ),
    ],
  ],
  [
    'Persamaan kuadrat',
    'Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0 dengan a tidak sama dengan nol.',
    'Jika hasil kali dua faktor sama dengan nol, sekurang-kurangnya satu faktor bernilai nol.',
    [
      soal(
        'Akar-akar persamaan kuadrat x² − 9 = 0 adalah ....',
        ['−9 dan 9', '−3 dan 3', '3 dan 9'],
        '−3 dan 3',
        'Faktorkan selisih dua kuadrat: (x − 3)(x + 3) = 0.',
        'Diperoleh x = −3 dan x = 3.',
      ),
      soal(
        'Faktorisasi yang tepat untuk x² + 5x + 6 adalah ....',
        ['(x + 1)(x + 6)', '(x + 2)(x + 3)', '(x − 2)(x − 3)'],
        '(x + 2)(x + 3)',
        'Cari dua bilangan dengan jumlah 5 dan hasil kali 6.',
        'Bilangan tersebut adalah 2 dan 3, sehingga (x + 2)(x + 3).',
      ),
      soal(
        'Jika (x − 4)(x + 1) = 0, maka nilai x yang memenuhi adalah ....',
        ['−4 atau 1', '4 atau −1', '4 atau 1'],
        '4 atau −1',
        'Samakan setiap faktor dengan nol.',
        'x − 4 = 0 → x = 4, atau x + 1 = 0 → x = −1.',
      ),
      soal(
        'Sebuah taman persegi panjang memiliki panjang (x + 2) m dan lebar x m dengan luas 15 m². Berapakah nilai x?',
        ['2', '3', '5'],
        '3',
        'Bentuk persamaan x(x + 2) = 15 → x² + 2x − 15 = 0.',
        '(x + 5)(x − 3) = 0; karena panjang positif maka x = 3.',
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
        : [isi, 'Contoh soal: ' + items[0].tanya + ' ' + items[0].langkah.join(' ')],
    tips,
    soal: items,
    kelas: i + 1,
    lab: [2, 5].includes(i + 1) ? (i === 1 ? 'blok' : 'pecahan') : null,
  }),
);
export const specific = (n) => MAPEL_MODUL.matematika.bab[mainIndex + n - 1];
export const labFor = (key, i, bab) => {
  if (bab?.lab) return bab.lab;
  if (bab?.kelas) return bab.lab;
  if (key === 'matematika' && i < 2) return bab.lab;
  if (key === 'ipas' && i === 0) return 'gerhana';
  return null;
};

// Aktivitas pembuka Fase A (Kelas 1–2) yang diperkaya jadi 5 soal per mapel.
const starter = {
  'bahasa-indonesia': [
    'Bunyi Awal, Suku Kata & Kalimat Sederhana',
    'Gabungkan bunyi huruf menjadi suku kata, lalu rangkai menjadi kata dan kalimat yang bermakna.',
    [
      soal('Huruf awal kata “bola” adalah ....', ['A', 'B', 'L'], 'B', 'Ucapkan bo-la dengan jelas.', 'Bunyi pertama adalah huruf B.'),
      soal(
        'Gabungkan suku kata SA dan PI menjadi kata utuh.',
        ['PISA', 'SAPA', 'SAPI'],
        'SAPI',
        'Baca suku kata SA terlebih dahulu.',
        'SA dan PI membentuk kata SAPI.',
      ),
      soal(
        'Kata manakah yang diawali huruf M?',
        ['Apel', 'Bola', 'Mata'],
        'Mata',
        'Amati huruf paling kiri tiap kata.',
        'Kata Mata diawali huruf M.',
      ),
      soal(
        'Saat meminta bantuan teman mengambilkan pensil, kata santun yang kita ucapkan adalah ....',
        ['Halo', 'Maaf', 'Tolong'],
        'Tolong',
        'Gunakan kata ajaib untuk meminta bantuan dengan sopan.',
        'Kita mengucapkan tolong ketika meminta bantuan.',
      ),
      soal(
        'Bacalah kalimat berikut: "Beni menyiram bunga di taman." Di manakah Beni menyiram bunga?',
        ['Di dapur', 'Di kelas', 'Di taman'],
        'Di taman',
        'Cari keterangan tempat pada akhir kalimat.',
        'Beni menyiram bunga di taman.',
      ),
    ],
  ],
  'bahasa-inggris': [
    'Greetings, Colors, Numbers & Family',
    'Good morning berarti selamat pagi. Red berarti merah, blue berarti biru. Mother berarti ibu dan father berarti ayah.',
    [
      soal(
        'Apa arti kata “blue”?',
        ['Biru', 'Hijau', 'Merah'],
        'Biru',
        'Bayangkan warna langit cerah di siang hari.',
        'Blue berarti biru.',
      ),
      soal(
        'Apa bahasa Inggris untuk angka dua?',
        ['One', 'Three', 'Two'],
        'Two',
        'Hitung berurutan: one, two, three.',
        'Two berarti dua.',
      ),
      soal(
        'Apa warna apel ini dalam bahasa Inggris?',
        ['Blue', 'Green', 'Red'],
        'Red',
        'Amati warna buah apel pada gambar.',
        'Red berarti merah.',
        rowArt(apples(1)),
      ),
      soal(
        'Sapaan "Good morning" diucapkan pada waktu ....',
        ['malam hari', 'pagi hari', 'sore hari'],
        'pagi hari',
        'Morning berarti pagi.',
        'Good morning berarti selamat pagi.',
      ),
      soal(
        'Apa arti kata “mother” dalam bahasa Indonesia?',
        ['Ayah', 'Ibu', 'Kakak'],
        'Ibu',
        'Mother adalah orang tua perempuan.',
        'Mother berarti ibu.',
      ),
    ],
  ],
  'pendidikan-pancasila': [
    'Berteman, Aturan & Sikap Santun',
    'Kita saling menolong, mendengarkan teman, mematuhi aturan bermain, dan memakai kata santun setiap hari.',
    [
      soal(
        'Temanmu terjatuh saat berlari di halaman. Apa tindakan yang baik?',
        ['Mengejek', 'Menertawakan', 'Menolong'],
        'Menolong',
        'Bayangkan jika kamu yang terjatuh.',
        'Tawarkan bantuan dan panggil guru bila diperlukan.',
      ),
      soal(
        'Saat teman sedang bercerita di depan kelas, sikap kita adalah ....',
        ['berteriak', 'memotong', 'mendengarkan'],
        'mendengarkan',
        'Beri teman kesempatan berbicara sampai selesai.',
        'Mendengarkan adalah cara menghargai teman.',
      ),
      soal(
        'Kamu tidak sengaja menjatuhkan kotak pensil teman. Kata yang segera kamu ucapkan adalah ....',
        ['Maaf', 'Permisi', 'Selamat'],
        'Maaf',
        'Ucapkan kata santun saat berbuat salah tanpa sengaja.',
        'Mengucapkan maaf dan membantu merapikannya menjaga kerukunan.',
      ),
      soal(
        'Agar rumah tetap nyaman ditinggali bersama keluarga, sepatu sepulang sekolah sebaiknya ....',
        ['dilempar di ruang tamu', 'disimpan di rak sepatu', 'ditinggal di halaman'],
        'disimpan di rak sepatu',
        'Ikuti aturan kerapian di rumah.',
        'Menyimpan sepatu di rak menjaga rumah tetap rapi.',
      ),
      soal(
        'Setelah diberi hadiah buku oleh paman, kita mengucapkan ....',
        ['Maaf', 'Terima kasih', 'Tolong'],
        'Terima kasih',
        'Tunjukkan rasa syukur saat menerima kebaikan.',
        'Mengucapkan terima kasih menunjukkan sikap santun.',
      ),
    ],
  ],
};
Object.entries(starter).forEach(([key, [judul, isi, items]]) =>
  MAPEL_MODUL[key].bab.push({ judul, ringkas: [isi], tips: items[0].hint, soal: items, pemula: true }),
);

export const practiceExamples = {
  'matematika-2': [
    'Ubah 63 menjadi puluhan dan satuan agar 8 satuan bisa dikurangkan.',
    '5 puluhan + 13 satuan',
    '6 puluhan + 13 satuan',
    'Satu puluhan ditukar dengan 10 satuan sehingga nilainya tetap 63.',
  ],
  'matematika-3': [
    'Jika banyak pekerja bertambah dengan kecepatan sama, waktu pengerjaan akan ....',
    'Berkurang',
    'Bertambah',
    'Beban pekerjaan dibagi kepada lebih banyak pekerja (berbalik nilai).',
  ],
  'matematika-4': [
    'Dua lonceng berbunyi setiap 4 menit dan 6 menit. Untuk mencari kapan berbunyi bersamaan lagi, kita mencari ....',
    'KPK dari 4 dan 6',
    'FPB dari 4 dan 6',
    'Kejadian bertemu bersamaan lagi selalu memakai KPK.',
  ],
  'matematika-6': [
    'Pagar akan dipasang mengelilingi tepi taman persegi panjang. Ukuran yang dicari adalah ....',
    'Keliling taman',
    'Luas taman',
    'Pagar mengikuti panjang garis tepi (keliling), bukan daerah bagian dalam.',
  ],
  'matematika-7': [
    'Satu liter air setara dengan berapa sentimeter kubik (cm³)?',
    '1.000 cm³',
    '100 cm³',
    'Satu liter = 1 dm³ = 1.000 cm³.',
  ],
  'matematika-8': [
    'Manakah bilangan yang nilainya lebih besar pada garis bilangan: −3 atau −8?',
    '−3',
    '−8',
    'Semakin ke kanan pada garis bilangan, nilainya semakin besar.',
  ],
  'matematika-9': [
    'Pada segitiga siku-siku dengan sisi 3 cm, 4 cm, dan 5 cm, sisi miringnya adalah ....',
    '5 cm',
    '3 cm',
    'Sisi miring (hipotenusa) selalu merupakan sisi terpanjang.',
  ],
  'matematika-10': [
    'Jika satu nilai ulangan jauh lebih tinggi dari lainnya, ukuran yang paling stabil adalah ....',
    'Median',
    'Rata-rata',
    'Median hanya melihat nilai tengah urutan data sehingga tahan terhadap nilai ekstrem.',
  ],
  'ipas-1': [
    'Setelah makanan dikunyah di mulut, saluran berikutnya menuju lambung adalah ....',
    'Kerongkongan',
    'Usus halus',
    'Urutan saluran pencernaan: mulut → kerongkongan → lambung → usus halus → usus besar.',
  ],
  'ipas-3': [
    'Gas apakah yang dihasilkan tumbuhan hijau saat berfotosintesis di siang hari?',
    'Oksigen',
    'Karbon dioksida',
    'Tumbuhan menyerap karbon dioksida dan melepaskan oksigen.',
  ],
  'ipas-4': [
    'Titik-titik air di bagian luar gelas berisi es batu terjadi karena peristiwa ....',
    'Mengembun',
    'Mencair',
    'Uap air di udara sekitar gelas mendingin lalu berubah menjadi butiran air.',
  ],
  'ipas-5': [
    'Pada rantai makanan padi → tikus → ular, jika ular berkurang maka populasi tikus akan ....',
    'Meningkat',
    'Langsung punah',
    'Pemangsa tikus berkurang sehingga tikus berkembang biak lebih banyak.',
  ],
  'ipas-7': [
    'Tahap terbentuknya awan dari uap air yang mendingin disebut ....',
    'Kondensasi',
    'Evaporasi',
    'Evaporasi adalah penguapan, sedangkan kondensasi adalah pengembunan membentuk awan.',
  ],
  'bahasa-indonesia-0': [
    '“Kucingku suka bermain. Ia mengejar bola dan melompat.” Pilih ide pokok paragraf tersebut.',
    'Kucingku suka bermain.',
    'Kucingku mengejar bola.',
    'Mengejar bola dan melompat adalah gagasan pendukung yang menjelaskan kalimat utama.',
  ],
  'bahasa-indonesia-1': [
    'Pilih penulisan nama kota dan kata depan yang tepat sesuai EYD Edisi V.',
    'Rani pergi ke Semarang.',
    'Rani pergi kesemarang.',
    'Kata depan "ke" ditulis terpisah dan nama kota diawali huruf kapital.',
  ],
  'bahasa-indonesia-2': [
    'Kata dasar "sapu" bila diberi awalan meN- menjadi ....',
    'menyapu',
    'mensapu',
    'Huruf s luluh menjadi meny- sesuai kaidah peluluhan K-T-S-P.',
  ],
  'bahasa-indonesia-3': [
    'Manakah yang termasuk kalimat perintah pada teks prosedur?',
    'Aduk adonan hingga rata.',
    'Ibu sedang mengaduk adonan.',
    'Kalimat perintah memakai kata kerja dasar/imperatif di awal.',
  ],
  'bahasa-indonesia-4': [
    'Kalimat "Angin sore berbisik di dedaunan" memakai majas ....',
    'Personifikasi',
    'Hiperbola',
    'Benda tak hidup (angin) diberi sifat manusia (berbisik).',
  ],
  'bahasa-indonesia-5': [
    'Manakah pernyataan yang tergolong fakta?',
    'Air mendidih pada suhu 100°C di tekanan normal.',
    'Minuman hangat adalah minuman paling nikmat.',
    'Fakta dapat dibuktikan melalui pengukuran, sedangkan "paling nikmat" adalah opini.',
  ],
  'bahasa-inggris-0': [
    'Choose the right verb: "He ____ a book every day."',
    'reads',
    'read',
    'With he/she/it in Present Simple, add -s to the verb.',
  ],
  'bahasa-inggris-2': [
    'Choose the right starter for plural objects: "____ two cats on the sofa."',
    'There are',
    'There is',
    'Use "There are" for two or more objects.',
  ],
  'bahasa-inggris-3': [
    'Choose the right past verb: "Yesterday, Koko ____ to the park."',
    'went',
    'go',
    '"Yesterday" shows Past Simple; the past form of go is went.',
  ],
  'bahasa-inggris-4': [
    'A sign says "DO NOT LITTER." What should you do with your wrapper?',
    'Put it in the trash bin',
    'Drop it on the grass',
    '"Do not litter" means keep the place clean and throw trash into the bin.',
  ],
  'pendidikan-pancasila-0': [
    'Dua teman berbeda pendapat saat diskusi kelompok. Sikap yang tepat adalah ....',
    'Mengajak bermusyawarah',
    'Memaksakan pendapat sendiri',
    'Musyawarah memberi kesempatan semua pihak didengar untuk mencapai mufakat.',
  ],
  'pendidikan-pancasila-1': [
    'Boleh meminjam buku perpustakaan merupakan ....',
    'Hak siswa',
    'Kewajiban siswa',
    'Meminjam adalah hak, sedangkan mengembalikan tepat waktu adalah kewajiban.',
  ],
  'pendidikan-pancasila-2': [
    'Semboyan Bhinneka Tunggal Ika mengajarkan kita untuk ....',
    'Menghargai perbedaan budaya sebagai satu bangsa',
    'Memilih teman yang satu daerah saja',
    'Keberagaman suku, bahasa, dan adat adalah kekayaan persatuan Indonesia.',
  ],
  'pendidikan-pancasila-3': [
    'Usulanmu tidak terpilih dalam musyawarah kelas. Sikap terbaik adalah ....',
    'Tetap melaksanakan keputusan bersama',
    'Menolak ikut kegiatan kelas',
    'Hasil musyawarah mufakat dilaksanakan dengan tanggung jawab bersama.',
  ],
};

// Bab pemula Matematika Kelas 1-2 (ditambahkan sesudah topics agar mainIndex dan indeks lama 0..19 tidak bergeser).
MAPEL_MODUL.matematika.bab.push({
  judul: 'Penjumlahan & Pengurangan Konkret 1?20',
  pemula: true,
  minKelas: 1,
  maxKelas: 2,
  lab: 'blok',
  ringkas: [
    'Penjumlahan menggabungkan dua kelompok benda menjadi satu jumlah lebih banyak.',
    'Pengurangan mengambil sebagian benda dari kelompok awal untuk melihat sisanya.',
  ],
  tips: 'Hitung maju untuk penjumlahan dan hitung mundur untuk pengurangan memakai jari atau gambar benda.',
  soal: [
    add(2, 3),
    add(3, 1),
    add(1, 2),
    soal(
      'Di piring ada 9 stroberi. Sebanyak 4 stroberi dimakan adik. Berapa stroberi yang tersisa?',
      ['4', '5', '6'],
      '5',
      'Hitung mundur 4 langkah dari 9.',
      '9 ? 4 = 5 stroberi.',
    ),
    soal(
      'Rani mempunyai 7 pensil warna, lalu ibu memberinya 5 pensil lagi. Berapa jumlah pensil Rani sekarang?',
      ['11', '12', '13'],
      '12',
      'Mulai dari 7, lalu hitung maju 5 langkah.',
      '7 + 5 = 12 pensil.',
    ),
  ],
});

// Draf materi SMP Kelas 7-8 (dari 12-draf-SMP.json Codex). Ditandai draf: true untuk peninjauan guru.
const smpDraftMeta = [
  [
    7,
    'bahasa-indonesia',
    'bahasa-indonesia',
    'Draf ? Tujuan Teks & Fakta Terverifikasi',
    [
      'Paragraf pengumuman atau informasi sering memuat tujuan kegiatan setelah kata hubung seperti ?agar? atau ?supaya?.',
      'Informasi faktual dapat diperiksa langsung menggunakan bukti seperti daftar hadir, sedangkan opini berupa penilaian pribadi.',
    ],
    'Pisahkan kalimat yang dapat dihitung atau dibuktikan dengan data dari kalimat yang berisi pendapat pribadi.',
  ],
  [
    7,
    'bahasa-inggris',
    'bahasa-inggris',
    'Draf ? Schedule, Frequency & Telling Time',
    [
      'Kata keterangan frekuensi seperti once (sekali), twice (dua kali), dan every day menyatakan seberapa sering kegiatan berlangsung.',
      'Untuk menghitung sisa waktu, ubah frasa seperti half past three (15.30) ke angka jam lalu kurangkan dari waktu tutup.',
    ],
    'Perhatikan kata kunci waktu seperti twice a week, half past, dan angka jam sebelum menghitung selisihnya.',
  ],
  [
    7,
    'ipa',
    'ipas',
    'Draf ? Pengukuran, Rata-rata & Variabel Eksperimen',
    [
      'Pengukuran berulang membantu mengurangi kesalahan acak; nilai rata-rata diperoleh dari jumlah hasil ukur dibagi banyaknya pengukuran.',
      'Dalam percobaan ilmiah, variabel bebas adalah faktor yang sengaja dibedakan, sedangkan variabel kontrol dijaga tetap sama.',
    ],
    'Periksa faktor mana yang dibuat sama dan faktor mana yang sengaja dibuat berbeda di antara dua wadah percobaan.',
  ],
  [
    8,
    'bahasa-indonesia',
    'bahasa-indonesia',
    'Draf ? Menilai Klaim & Rentang Pengamatan',
    [
      'Klaim yang menggunakan kata mutlak seperti ?semua? memerlukan data menyeluruh agar dapat dinilai kebenarannya secara objektif.',
      'Memperpanjang rentang waktu pengamatan membantu membandingkan pola antarhari sehingga simpulan lebih kuat.',
    ],
    'Saat menemukan kata ?semua? atau ?selalu?, tanyakan apakah data mencakup seluruh anggota yang dimaksud.',
  ],
  [
    8,
    'bahasa-inggris',
    'bahasa-inggris',
    'Draf ? Past Event Markers & Conditional If',
    [
      'Penanda waktu seperti yesterday, last week, atau ago menandakan peristiwa sudah terjadi di masa lampau (Past Simple).',
      'Kalimat pengandaian tipe pertama memakai pola ?If + kondisi sekarang, will + tindakan? untuk menyatakan syarat.',
    ],
    'Cari kata penunjuk waktu lampau atau klausa setelah kata ?if? untuk memahami syarat terjadinya kegiatan.',
  ],
  [
    8,
    'ipa',
    'ipas',
    'Draf ? Kelajuan Rata-rata & Energi Listrik',
    [
      'Kelajuan rata-rata benda yang bergerak lurus dihitung dengan membagi jarak tempuh dengan selang waktunya (v = s / t).',
      'Energi listrik (Wh) yang dipakai peralatan merupakan hasil kali daya listrik (W) dengan lama pemakaian dalam jam (h).',
    ],
    'Samakan satuan terlebih dahulu: meter per detik (m/s) untuk kelajuan dan watt-jam (Wh) untuk energi listrik.',
  ],
];

if (typeof CODEX_SMP_DRAFT !== 'undefined') {
  for (const [kelas, rawMapel, targetKey, judul, ringkas, tips] of smpDraftMeta) {
    const items = CODEX_SMP_DRAFT.filter((q) => q.kelas === kelas && q.mapel === rawMapel).map((q) => ({
      id: q.id,
      tanya: q.tanya,
      opsi: q.opsi.slice(),
      kunci: q.kunci,
      hint: q.hint,
      langkah: q.langkah.slice(),
    }));
    if (items.length && MAPEL_MODUL[targetKey]) {
      MAPEL_MODUL[targetKey].bab.push({
        judul,
        minKelas: kelas,
        maxKelas: kelas,
        draf: true,
        ringkas,
        tips,
        soal: items,
      });
    }
  }
}
