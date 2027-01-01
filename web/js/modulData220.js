// Bintang Kelas v2.2.0 — Merger Otomatis MODUL_PART_A_220 + MODUL_PART_B_220
// Menggabungkan Bagian A (Matematika & IPAS dari u/1) dan Bagian B (B. Indonesia, B. Inggris, PPKn).
// Dilengkapi fallback aman jika modulPartA220.js belum tersedia saat build paralel.

function normalizeModulMap220(raw) {
  const out = {};
  if (!raw) return out;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (item && typeof item === 'object' && item.id) out[item.id] = item;
    }
    return out;
  }
  if (typeof raw === 'object') {
    for (const [k, item] of Object.entries(raw)) {
      if (item && typeof item === 'object') {
        const id = item.id || k;
        out[id] = item.id ? item : { id, ...item };
      }
    }
  }
  return out;
}

function fallbackSvgForModul220(mod) {
  const v = typeof globalThis !== 'undefined' ? globalThis.KokoModulVisuals220 : null;
  const escXml = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  if (v) {
    const id = String(mod.id || '');
    if (/skala|denah/.test(id) && v.vis220ScaleMap) return v.vis220ScaleMap();
    if (/rasio|peluang/.test(id) && v.vis220ProbTree) return v.vis220ProbTree();
    if (/pecahan|desimal|persen/.test(id) && v.vis220PercentGrid) return v.vis220PercentGrid();
    if (/nilai-tempat|bilangan/.test(id) && v.vis220PlaceValue) {
      return v.vis220PlaceValue('Nilai Tempat Bilangan', [
        { label: 'Ribuan', val: '2', sub: '2.000' },
        { label: 'Ratusan', val: '4', sub: '400' },
        { label: 'Puluhan', val: '6', sub: '60' },
        { label: 'Satuan', val: '8', sub: '8' },
      ]);
    }
    if (/fpb|kpk/.test(id) && v.vis220FactorTree) return v.vis220FactorTree();
    if (/pola/.test(id) && v.vis220NumberPattern) {
      return v.vis220NumberPattern('Pola Bilangan Beraturan', ['4', '7', '10', '13', '16'], '+3');
    }
    if (/satuan|waktu|kecepatan/.test(id) && v.vis220TriangleFormula) {
      return v.vis220TriangleFormula('Segitiga Jarak – Kecepatan – Waktu', 'J', 'K', 'W', ['J = K × W', 'K = J ÷ W', 'W = J ÷ K']);
    }
    if (/sudut/.test(id) && v.vis220Angles) return v.vis220Angles();
    if (/bangun-datar|keliling|luas/.test(id) && v.vis220Shapes2D) return v.vis220Shapes2D();
    if (/bangun-ruang|volume/.test(id) && v.vis220Solids3D) return v.vis220Solids3D();
    if (/bulat/.test(id) && v.vis220NumberLine) return v.vis220NumberLine();
    if (/aljabar|plsv|persamaan/.test(id) && v.vis220BalanceScale) return v.vis220BalanceScale();
    if (/koordinat|gradien|fungsi/.test(id) && v.vis220CoordGrid) return v.vis220CoordGrid();
    if (/pythagoras/.test(id) && v.vis220Pythagoras) return v.vis220Pythagoras();
    if (/kesebangunan|kongruen/.test(id) && v.vis220SimilarTriangles) return v.vis220SimilarTriangles();
    if (/jam/.test(id) && v.vis220Clock) return v.vis220Clock();
    if (/kali|tambah/.test(id) && v.vis220Counters) return v.vis220Counters();
    if (/bagi/.test(id) && v.vis220LongDivision) return v.vis220LongDivision();
    if (/tata-surya|planet/.test(id) && v.vis220SolarSystem) return v.vis220SolarSystem();
    if (/gerhana|bumi/.test(id) && v.vis220Eclipse) return v.vis220Eclipse();
    if (/gizi|cerna|napas|tubuh|peredaran/.test(id) && v.vis220PlateGizi) return v.vis220PlateGizi();
    if (/gaya|magnet|gerak/.test(id) && v.vis220ForceMagnet) return v.vis220ForceMagnet();
    if (/tumbuhan|fotosintesis/.test(id) && v.vis220PlantPhoto) return v.vis220PlantPhoto();
    if (/wujud|zat|kalor/.test(id) && v.vis220PhaseTriangle) return v.vis220PhaseTriangle();
    if (/ekosistem|rantai/.test(id) && v.vis220FoodChain) return v.vis220FoodChain();
    if (/cahaya|bunyi|gelombang/.test(id) && v.vis220WaveOptics) return v.vis220WaveOptics();
    if (/listrik|energi/.test(id) && v.vis220Circuit) return v.vis220Circuit();
    if (/siklus-air|cuaca|iklim/.test(id) && v.vis220WaterCycle) return v.vis220WaterCycle();
    if (/peta|ips|sejarah|indonesia/.test(id) && v.vis220IndoMap) return v.vis220IndoMap();
    if (/asam|basa|atom|reaksi/.test(id) && v.vis220PhScale) return v.vis220PhScale();
    if (/pesawat|tuas/.test(id) && v.vis220Lever) return v.vis220Lever();
    if (/sel|organ|bioteknologi/.test(id) && v.vis220CellCompare) return v.vis220CellCompare();
    if (/pewarisan|genetika/.test(id) && v.vis220PunnettAtom) return v.vis220PunnettAtom();
    if (/data|statistika/.test(id) && v.vis220BarLineChart) {
      return v.vis220BarLineChart('Ringkasan Grafik Data', [
        { label: 'Sen', val: 12 },
        { label: 'Sel', val: 18 },
        { label: 'Rab', val: 15 },
        { label: 'Kam', val: 21 },
      ]);
    }
  }
  const pts = (mod.ringkasCepat || []).slice(0, 3);
  const cards = pts
    .map(
      (pt, idx) =>
        `<rect x="20" y="${52 + idx * 46}" width="600" height="38" rx="10" fill="${idx % 2 === 0 ? '#ece8ff' : '#e6f7f1'}" stroke="#cfc6f7" stroke-width="1.5"/>` +
        `<text x="34" y="${75 + idx * 46}" font-size="12.5" font-weight="800" fill="#241e54">${idx + 1}. ${escXml(pt.slice(0, 74))}</text>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 198" role="presentation" style="font-family:Nunito,Fredoka,system-ui,sans-serif"><rect width="640" height="198" rx="14" fill="#fbfaff"/><text x="320" y="30" text-anchor="middle" font-size="15.5" font-weight="900" fill="#241e54">${escXml(mod.judul)}</text>${cards}</svg>`;
}

const POSTER_HERO_PRESETS_220 = {
  cuciTangan: {
    img: 'modul-cuci-tangan.webp',
    badge: 'Poster 6 Langkah Koko',
    title: 'Cuci Tangan Pakai Sabun yang Benar',
    cols: 3,
    alt: 'Poster komik 6 langkah cuci tangan pakai sabun bersama Koko',
    caption: 'Lakukan 6 langkah selama ±20 detik sebelum makan, setelah bermain, dan selesai dari kamar mandi.',
    panels: [
      { title: 'Basahi Tangan', desc: 'Basahi kedua tangan dengan air bersih mengalir.' },
      { title: 'Ambil Sabun', desc: 'Tuangkan sabun secukupnya ke telapak tangan.' },
      { title: 'Gosok Telapak', desc: 'Gosok kedua telapak dan punggung tangan merata.' },
      { title: 'Sela & Ibu Jari', desc: 'Gosok sela-sela jari, ibu jari, dan ujung kuku.' },
      { title: 'Bilas Air Mengalir', desc: 'Bilas seluruh busa sabun sampai benar-benar bersih.' },
      { title: 'Keringkan Handuk', desc: 'Keringkan tangan memakai handuk atau tisu bersih.' },
    ],
  },
  limaS: {
    img: 'modul-5s-salim.webp',
    badge: 'Poster Budaya 5S',
    title: 'Kebiasaan Santun: Senyum, Sapa, Salam, Sopan, Santun',
    cols: 3,
    alt: 'Poster komik 6 adegan budaya 5S dan salim bersama Koko',
    caption: 'Membiasakan 5S membuat rumah, kelas, dan lingkungan sekitar terasa hangat serta saling menghormati.',
    panels: [
      { title: 'Salim ke Orang Tua', desc: 'Cium tangan ayah dan ibu saat pamit maupun pulang.' },
      { title: 'Sapa Guru', desc: 'Ucapkan salam ramah saat bertemu guru di sekolah.' },
      { title: 'Salam ke Teman', desc: 'Tersenyum dan menyapa teman dengan hangat.' },
      { title: 'Antre Tertib', desc: 'Menunggu giliran dengan sabar tanpa mendorong.' },
      { title: 'Bicara Sopan', desc: 'Gunakan nada lembut dan kata santun kepada semua.' },
      { title: 'Berterima Kasih', desc: 'Ucapkan terima kasih setiap selesai dibantu.' },
    ],
  },
  aturanSekolah: {
    img: 'modul-aturan-sekolah.webp',
    badge: 'Poster Disiplin',
    title: 'Empat Kebiasaan Tertib di Rumah & Sekolah',
    cols: 2,
    alt: 'Poster komik 4 aturan tertib belajar di rumah dan sekolah bersama Koko',
    caption: 'Disiplin kecil setiap hari membuat kegiatan belajar berjalan nyaman dan adil bagi semua.',
    panels: [
      { title: 'Rapikan Buku & Kamar', desc: 'Tata meja belajar dan perlengkapan sebelum pergi.' },
      { title: 'Buang Sampah di Tempatnya', desc: 'Masukkan sampah ke tong agar ruang tetap bersih.' },
      { title: 'Antre Masuk Kelas', desc: 'Berbaris rapi saat masuk kelas atau kegiatan bersama.' },
      { title: 'Angkat Tangan Bertanya', desc: 'Tunggu dipersilakan guru sebelum berbicara.' },
    ],
  },
  gotongRoyong: {
    img: 'modul-gotong-royong.webp',
    badge: 'Poster Kerja Sama',
    title: 'Gotong Royong & Hidup Rukun Bersama',
    cols: 2,
    alt: 'Poster komik 4 adegan gotong royong dan saling membantu bersama Koko',
    caption: 'Berat sama dipikul, ringan sama dijinjing — kerja sama mempercepat kebaikan bersama.',
    panels: [
      { title: 'Piket Kelas Bersama', desc: 'Membagi tugas menyapu dan merapikan kelas secara adil.' },
      { title: 'Berbagi Pensil Warna', desc: 'Meminjamkan alat tulis dengan tulus kepada teman.' },
      { title: 'Menolong Teman Jatuh', desc: 'Segera membantu teman yang sedang kesulitan.' },
      { title: 'Menanam Pohon Bersama', desc: 'Kerja bakti merawat lingkungan hijau bersama warga.' },
    ],
  },
  upacaraBendera: {
    img: 'modul-upacara-bendera.webp',
    layout: 'poster',
    badge: 'Cinta Tanah Air',
    title: 'Khidmat Menghormat Sang Merah Putih',
    alt: 'Ilustrasi Koko dan tiga teman berdiri tegak memberi hormat kepada Bendera Merah Putih saat upacara',
    caption: 'Berdiri tegak, hormat khidmat, dan menyanyikan Indonesia Raya menumbuhkan semangat persatuan bangsa.',
  },
  rambuAman: {
    img: 'modul-rambu-aman.webp',
    badge: 'Poster Keselamatan Jalan',
    title: 'Empat Langkah Aman di Jalan & Mematuhi Rambu',
    cols: 2,
    alt: 'Poster komik 4 langkah keselamatan lalu lintas dan rambu jalan bersama Koko',
    caption: 'Membaca rambu dan petunjuk arah dengan teliti menjaga keselamatan diri sendiri serta orang lain.',
    panels: [
      { title: 'Tunggu Lampu Merah', desc: 'Berhenti sabar di belakang garis saat lampu merah menyala.' },
      { title: 'Menyeberang Hijau Didampingi', desc: 'Seberangi zebra cross saat aman bersama pendamping.' },
      { title: 'Tengok Kanan–Kiri', desc: 'Pastikan jalan benar-benar lengang sebelum melangkah.' },
      { title: 'Pakai Helm Bersepeda', desc: 'Lindungi kepala saat bersepeda atau dibonceng motor.' },
    ],
  },
  greetingsEn: {
    img: 'modul-greetings-en.webp',
    badge: 'English Time Poster',
    title: 'Greetings Around the Clock',
    cols: 3,
    alt: 'Poster komik 3 salam bahasa Inggris sesuai waktu pagi, siang, dan malam bersama Koko',
    caption: 'Gunakan Good Evening untuk menyapa saat bertemu malam hari, dan Good Night saat pamit tidur.',
    panels: [
      { title: 'Good Morning! (Pagi)', desc: 'Sapaan hangat saat pagi hingga pukul 12.00 siang.' },
      { title: 'Good Afternoon! (Siang/Sore)', desc: 'Sapaan mulai pukul 12.00 siang hingga sore hari.' },
      { title: 'Good Night! (Malam)', desc: 'Ucapan pamit menjelang istirahat dan tidur malam.' },
    ],
  },
  rawatIndra: {
    img: 'modul-rawat-indra.webp',
    badge: 'Poster Rawat Tubuh',
    title: 'Empat Kebiasaan Merawat Pancaindra & Tubuh',
    cols: 2,
    alt: 'Poster komik 4 kebiasaan sehat merawat mata, telinga, gigi, dan istirahat bersama Koko',
    caption: 'Catatan edukatif umum: kebiasaan harian sederhana membantu menjaga kesehatan indra dan kebugaran tubuh.',
    panels: [
      { title: 'Baca Cahaya Terang', desc: 'Jaga jarak baca dan penerangan agar mata tetap nyaman.' },
      { title: 'Volume Musik Aman', desc: 'Dengarkan suara dengan volume sedang untuk melindungi telinga.' },
      { title: 'Sikat Gigi Rutin', desc: 'Sikat gigi pagi dan malam menjaga kebersihan mulut serta lidah.' },
      { title: 'Tidur Cukup', desc: 'Istirahat teratur membantu tubuh dan indra kembali segar.' },
    ],
  },
  sampah3r: {
    img: 'modul-sampah-3r.webp',
    badge: 'Poster Pilah Sampah & 3R',
    title: 'Pilah Sampah & Terapkan 3R di Sekitar Kita',
    cols: 3,
    alt: 'Poster komik 3 langkah pilah sampah organik, daur ulang, dan reuse bersama Koko',
    caption: 'Kurangi sampah sejak awal (Reduce), pakai ulang (Reuse), dan pilah untuk daur ulang (Recycle).',
    panels: [
      { title: 'Organik → Tong Hijau', desc: 'Sisa buah, sayur, dan daun kering untuk pupuk kompos.' },
      { title: 'Daur Ulang → Tong Kuning', desc: 'Botol plastik, kertas, dan kaleng bersih siap diolah ulang.' },
      { title: 'Reuse → Pot Botol Bekas', desc: 'Memakai ulang wadah layak pakai menjadi pot atau tempat pensil.' },
    ],
  },
  daurHidup: {
    img: 'modul-daur-hidup.webp',
    badge: 'Poster Daur Hidup',
    title: 'Empat Tahap Metamorfosis Sempurna Kupu-Kupu',
    cols: 2,
    alt: 'Poster komik 4 tahap daur hidup kupu-kupu dari telur, ulat, kepompong, hingga kupu-kupu',
    caption: 'Metamorfosis sempurna melewati tahap kepompong (pupa) sebelum berubah menjadi hewan dewasa.',
    panels: [
      { title: 'Telur', desc: 'Tahap awal daur hidup yang menempel aman di permukaan daun.' },
      { title: 'Ulat / Larva', desc: 'Aktif makan daun muda untuk bertumbuh besar dengan cepat.' },
      { title: 'Kepompong / Pupa', desc: 'Masa istirahat dan perubahan bentuk di dalam bungkus pelindung.' },
      { title: 'Kupu-Kupu / Imago', desc: 'Kupu-kupu dewasa bersayap indah yang membantu penyerbukan bunga.' },
    ],
  },
  antiBullying: {
    img: 'modul-anti-bullying.webp',
    badge: 'Poster Sahabat Rukun',
    title: 'Saling Menghargai & Tolak Perundungan',
    cols: 2,
    alt: 'Poster komik 4 sikap ramah anti-perundungan dan persahabatan bersama Koko',
    caption: 'Setiap teman itu istimewa — saling mendukung membuat sekolah aman dan ceria bagi semua.',
    panels: [
      { title: 'Hibur Teman Sedih', desc: 'Dengarkan dan tenangkan teman yang sedang murung.' },
      { title: 'Ajak Teman Baru', desc: 'Rangkul semua teman bermain tanpa pilih-pilih.' },
      { title: 'Minta Maaf & Salaman', desc: 'Berani mengakui kekeliruan dan segera berdamai.' },
      { title: 'Tos Berteman', desc: 'Rayakan persahabatan yang rukun, aman, dan saling menghargai.' },
    ],
  },
  budayaNusantara: {
    img: 'modul-budaya-nusantara.webp',
    badge: 'Poster Budaya Nusantara',
    title: 'Empat Rumah Adat Khas Kepulauan Indonesia',
    cols: 2,
    alt: 'Poster komik 4 rumah adat Nusantara: Honai, Rumah Gadang, Tongkonan, dan Joglo bersama Koko',
    caption: 'Bentuk atap rumah adat dirancang cerdas mengikuti iklim, alam, dan kearifan lokal daerahnya.',
    panels: [
      { title: 'Honai (Papua)', desc: 'Rumah bundar beratap jerami hangat khas pegunungan Papua.' },
      { title: 'Rumah Gadang (Sumbar)', desc: 'Beratap gonjong melengkung runcing khas Minangkabau.' },
      { title: 'Tongkonan (Toraja)', desc: 'Beratap lengkung menyerupai perahu khas Sulawesi Selatan.' },
      { title: 'Joglo (Jawa)', desc: 'Beratap limasan bertingkat anggun khas Jawa Tengah & DIY.' },
    ],
  },
  sainsEkosistem: {
    img: 'modul-sains-ekosistem.webp',
    layout: 'poster',
    badge: 'Diorama Sains Koko',
    title: 'Menjelajahi Ekosistem, Tumbuhan & Tata Surya',
    alt: 'Diorama sains menampilkan ekosistem sawah, bunga matahari berakar, dan susunan tata surya',
    caption: 'Cahaya matahari menggerakkan fotosintesis tumbuhan dan menjaga keseimbangan ekosistem.',
  },
  rantaiMakanan: {
    img: 'modul-rantai-makanan.webp',
    layout: 'poster',
    badge: 'Rantai Makanan Sawah · Koko Rimba',
    title: 'Aliran Energi: Padi → Belalang → Katak → Ular → Pengurai',
    alt: 'Ilustrasi rantai makanan sawah bersama Koko Rimba: padi, belalang, katak, ular sawah, dan jamur pengurai',
    caption: 'Setiap panah menunjukkan perpindahan energi saat satu makhluk hidup dimakan oleh tingkat berikutnya.',
  },
  simbiosis: {
    img: 'modul-simbiosis.webp',
    badge: 'Tiga Contoh Simbiosis di Alam',
    title: 'Mutualisme, Komensalisme & Parasitisme',
    cols: 3,
    alt: 'Tiga panel simbiosis: lebah dan bunga kembang sepatu, anggrek di pohon mangga sehat, dan benalu pada ranting layu',
    caption: 'Amati kedua pihak dalam setiap pasangan untuk membedakan siapa yang untung, netral, atau dirugikan.',
    panels: [
      { title: 'Mutualisme (+ / +)', desc: 'Lebah mendapat nektar, bunga terbantu penyerbukan.' },
      { title: 'Komensalisme (+ / 0)', desc: 'Anggrek menumpang cahaya; pohon mangga tetap sehat.' },
      { title: 'Parasitisme (+ / −)', desc: 'Benalu mengisap sari makanan hingga ranting inang layu.' },
    ],
  },
};

const DIRECT_HERO_BY_MODUL_ID_220 = {
  // Garuda Pancasila Terpadu (UU No. 24 Tahun 2009)
  'g1-ppkn-1-lambang-garuda': {
    garudaAnnotated: true,
    img: 'garuda-pancasila.webp',
    title: 'Garuda Pancasila — Lambang Negara RI',
  },
  'ppkn-0a-lambang-garuda': {
    garudaAnnotated: true,
    img: 'garuda-pancasila.webp',
    title: 'Infografis Terpadu Perisai & Bulu Garuda Pancasila',
  },
  'ppkn-4a-sejarah-pancasila': {
    garudaAnnotated: true,
    img: 'garuda-pancasila.webp',
    title: 'Garuda Pancasila — Warisan Konstitusi 17 Agustus 1945',
  },
  // 13 Poster Komik 3D Chibi Koko Baru
  'g1-ipas-1a-cuci-tangan': POSTER_HERO_PRESETS_220.cuciTangan,
  'g1-ppkn-1-aturan-rumah': POSTER_HERO_PRESETS_220.limaS,
  'g1-bindo-1-sapaan-santun': POSTER_HERO_PRESETS_220.limaS,
  'ppkn-1b-jenis-norma': POSTER_HERO_PRESETS_220.limaS,
  'g1-ppkn-2-aturan-sekolah': POSTER_HERO_PRESETS_220.aturanSekolah,
  'ppkn-1a-hak-kewajiban': POSTER_HERO_PRESETS_220.aturanSekolah,
  'g1-ppkn-2-rukun-kerjasama': POSTER_HERO_PRESETS_220.gotongRoyong,
  'ppkn-3a-musyawarah-mufakat': POSTER_HERO_PRESETS_220.gotongRoyong,
  'ppkn-0b-penerapan-sila': POSTER_HERO_PRESETS_220.upacaraBendera,
  'ppkn-5b-bela-negara-nkri': POSTER_HERO_PRESETS_220.upacaraBendera,
  'g1-ppkn-smp-sumpah-pemuda': POSTER_HERO_PRESETS_220.upacaraBendera,
  'bing-4a-notices-messages': POSTER_HERO_PRESETS_220.rambuAman,
  'g1-bindo-2-denah-petunjuk': POSTER_HERO_PRESETS_220.rambuAman,
  'bing-4b-giving-directions': POSTER_HERO_PRESETS_220.rambuAman,
  'g1-bing-1-greetings': POSTER_HERO_PRESETS_220.greetingsEn,
  'bing-0a-daily-activities': POSTER_HERO_PRESETS_220.greetingsEn,
  'g1-ipas-12-tubuh-indra': POSTER_HERO_PRESETS_220.rawatIndra,
  'ipas-6b-bunyi-pendengaran': POSTER_HERO_PRESETS_220.rawatIndra,
  'g1-ipas-smp-cahaya-optik': POSTER_HERO_PRESETS_220.rawatIndra,
  'ppkn-3b-gotong-royong-lingkungan': POSTER_HERO_PRESETS_220.sampah3r,
  'ipas-5b-pelestarian-alam': POSTER_HERO_PRESETS_220.sampah3r,
  'g1-ipas-12-makhluk-lingkungan': POSTER_HERO_PRESETS_220.daurHidup,
  'ipas-3c-perkembangbiakan-tumbuhan': POSTER_HERO_PRESETS_220.daurHidup,
  'g1-ppkn-1-aku-istimewa': POSTER_HERO_PRESETS_220.antiBullying,
  'ppkn-2a-bhinneka-toleransi': POSTER_HERO_PRESETS_220.antiBullying,
  'g1-ppkn-smp-harmoni-global': POSTER_HERO_PRESETS_220.antiBullying,
  'ppkn-2b-keragaman-nusantara': POSTER_HERO_PRESETS_220.budayaNusantara,
  'ipas-7b-geografis-indonesia': POSTER_HERO_PRESETS_220.budayaNusantara,
  'ipas-5a-ekosistem': POSTER_HERO_PRESETS_220.sainsEkosistem,
  'ipas-5a-rantai-makanan': POSTER_HERO_PRESETS_220.rantaiMakanan,
  'ipas-5a-simbiosis': POSTER_HERO_PRESETS_220.simbiosis,
  'ipas-3a-bagian-tumbuhan': POSTER_HERO_PRESETS_220.sainsEkosistem,
  'ipas-3b-fotosintesis': POSTER_HERO_PRESETS_220.sainsEkosistem,
  // 110 Poster Dunia Nyata (Data Tambahan Offline di APK / langsung tampil di Web)
  'mat-12-berhitung-10': { img: 'modul-mat-berhitung-10.webp', layout: 'poster', badge: 'Berhitung Sehari-hari', title: 'Menghitung Buah di Pasar', caption: 'Berhitung membantu kita menghitung jumlah buah, mainan, dan benda di sekitar dengan tepat.', alt: 'Menghitung Buah di Pasar' },
  'mat-21-konkret-1-20': { img: 'modul-mat-konkret-1-20.webp', layout: 'poster', badge: 'Tambah & Kurang', title: 'Berbagi Kue di Dapur', caption: 'Penjumlahan dan pengurangan memudahkan kita menambah stok jajanan atau membaginya ke teman.', alt: 'Berbagi Kue di Dapur' },
  'mat-11a-bangun-datar-dasar': { img: 'modul-mat-bangun-datar-dasar.webp', layout: 'poster', badge: 'Geometri Sekitar Kita', title: 'Ubin Taman Warna-Warni', caption: 'Mengenal lingkaran, segitiga, dan segiempat membantu kita merancang ubin, rambu, dan bangunan di sekitar.', alt: 'Ubin Taman Warna-Warni' },
  'mat-11b-pola-gambar-bilangan': { img: 'modul-mat-pola-gambar-bilangan.webp', layout: 'poster', badge: 'Pola & Irama Visual', title: 'Merangkai Pola Batik & Manik', caption: 'Mengenali pola membuat kita mudah memprediksi urutan motif kain, hiasan, dan langkah kegiatan.', alt: 'Merangkai Pola Batik & Manik' },
  'mat-11c-membaca-jam-dasar': { img: 'modul-mat-membaca-jam-dasar.webp', layout: 'poster', badge: 'Mengatur Waktu Harian', title: 'Jadwal Kegiatan Harian', caption: 'Membaca jam analog membantu kita disiplin bangun pagi, berangkat sekolah, belajar, dan bermain tepat waktu.', alt: 'Jadwal Kegiatan Harian' },
  'mat-13-puluhan-satuan': { img: 'modul-mat-puluhan-satuan.webp', layout: 'poster', badge: 'Kelompok Puluhan', title: 'Mengikat Pensil & Bambu', caption: 'Mengelompokkan benda per sepuluh membuat kita jauh lebih cepat menghitung jumlah barang yang banyak.', alt: 'Mengikat Pensil & Bambu' },
  'mat-0-nilai-tempat': { img: 'modul-mat-nilai-tempat.webp', layout: 'poster', badge: 'Nilai Tempat Uang', title: 'Menata Tabungan Sekolah', caption: 'Memahami nilai tempat membantu kita menghitung uang tabungan, harga belanja, dan jumlah penduduk dengan akurat.', alt: 'Menata Tabungan Sekolah' },
  'mat-14-perkalian-penjumlahan': { img: 'modul-mat-perkalian-penjumlahan.webp', layout: 'poster', badge: 'Kelompok Sama Banyak', title: 'Menata Kue & Rak Telur', caption: 'Perkalian membantu kita menghitung total kue, telur, atau kursi yang tersusun dalam baris sama banyak dengan cepat.', alt: 'Menata Kue & Rak Telur' },
  'mat-2-hitung-bersusun': { img: 'modul-mat-hitung-bersusun.webp', layout: 'poster', badge: 'Logistik & Kemasan', title: 'Mengemas Panen Jeruk', caption: 'Hitung bersusun dan pembagian porogapit berguna untuk menghitung stok besar dan membaginya rata ke banyak peti.', alt: 'Mengemas Panen Jeruk' },
  'mat-1a-pecahan-biasa': { img: 'modul-mat-pecahan-biasa.webp', layout: 'poster', badge: 'Berbagi Sama Rata', title: 'Memotong Martabak & Pizza', caption: 'Pecahan membantu kita membagi makanan, waktu, dan bahan masakan secara adil sesuai bagian masing-masing.', alt: 'Memotong Martabak & Pizza' },
  'mat-1b-desimal-nilai-tempat': { img: 'modul-mat-desimal-nilai-tempat.webp', layout: 'poster', badge: 'Takaran Super Teliti', title: 'Menakar Sirup & Cairan', caption: 'Bilangan desimal dipakai saat kita butuh ketelitian tinggi seperti menakar obat, mengukur suhu, dan mencatat waktu lari.', alt: 'Menakar Sirup & Cairan' },
  'mat-1c-persen-konversi': { img: 'modul-mat-persen-konversi.webp', layout: 'poster', badge: 'Bagian dari Keseluruhan', title: 'Membandingkan Isi & Diskon', caption: 'Persen memudahkan kita membaca potongan harga belanja, kapasitas baterai, dan progres target belajar.', alt: 'Membandingkan Isi & Diskon' },
  'mat-16-pecahan-senilai': { img: 'modul-mat-pecahan-senilai.webp', layout: 'poster', badge: 'Bagian Sama Besar', title: 'Dua Potongan Cokelat Sama', caption: 'Pecahan senilai membantu kita melihat bahwa potongan berbeda ukuran bisa menghasilkan porsi total yang sama besar.', alt: 'Dua Potongan Cokelat Sama' },
  'mat-4a-fpb-kpk': { img: 'modul-mat-fpb-kpk.webp', layout: 'poster', badge: 'Paket Adil & Jadwal', title: 'Bingkisan Sama & Kereta Bertemu', caption: 'FPB membantu membagi bingkisan sama rata tanpa sisa, sedangkan KPK memprediksi kapan dua jadwal bertemu bersamaan.', alt: 'Bingkisan Sama & Kereta Bertemu' },
  'mat-4b-pola-barisan': { img: 'modul-mat-pola-barisan.webp', layout: 'poster', badge: 'Susunan Bertingkat', title: 'Kursi Stadion & Tangga Taman', caption: 'Barisan bilangan dipakai arsitek untuk menghitung jumlah kursi stadion bertingkat dan pertumbuhan tanaman tiap minggu.', alt: 'Kursi Stadion & Tangga Taman' },
  'mat-5a-satuan-panjang-berat-waktu': { img: 'modul-mat-satuan-panjang-berat-waktu.webp', layout: 'poster', badge: 'Alat Ukur Harian', title: 'Menimbang, Mengukur & Durasi', caption: 'Menguasai satuan panjang, berat, volume, dan waktu membuat kita tepat saat memasak, menjahit, dan mengirim paket.', alt: 'Menimbang, Mengukur & Durasi' },
  'mat-5b-kecepatan-jarak-waktu': { img: 'modul-mat-kecepatan-jarak-waktu.webp', layout: 'poster', badge: 'Gerak & Aliran Air', title: 'Laju Perahu & Debit Selang', caption: 'Rumus kecepatan membantu memperkirakan lama perjalanan, sedangkan debit menentukan berapa cepat tangki air penuh.', alt: 'Laju Perahu & Debit Selang' },
  'mat-6a-jenis-besar-sudut': { img: 'modul-mat-jenis-besar-sudut.webp', layout: 'poster', badge: 'Sudut di Bangunan', title: 'Kemiringan Atap & Pintu', caption: 'Mengukur sudut penting agar atap rumah tahan hujan, pintu terbuka leluasa, dan rangka jembatan berdiri kokoh.', alt: 'Kemiringan Atap & Pintu' },
  'mat-6b-keliling-luas-bangun': { img: 'modul-mat-keliling-luas-bangun.webp', layout: 'poster', badge: 'Pagar & Taman Indah', title: 'Memagari Kolam & Kebun Bunga', caption: 'Keliling dipakai menghitung panjang pagar taman, sedangkan luas menentukan jumlah rumput atau keramik yang dibutuhkan.', alt: 'Memagari Kolam & Kebun Bunga' },
  'mat-15-keliling-luas': { img: 'modul-mat-keliling-luas.webp', layout: 'poster', badge: 'Lapangan & Karpet Rumput', title: 'Memasang Rumput Lapangan Mini', caption: 'Menghitung keliling dan luas persegi panjang membantu menentukan kebutuhan cat garis dan rumput lapangan olahraga.', alt: 'Memasang Rumput Lapangan Mini' },
  'mat-7-bangun-ruang-volume': { img: 'modul-mat-bangun-ruang-volume.webp', layout: 'poster', badge: 'Kemasan & Daya Tampung', title: 'Buka Kardus & Isi Akuarium', caption: 'Jaring-jaring dan volume berguna saat merancang dus kemasan barang serta menghitung daya tampung bak air atau akuarium.', alt: 'Buka Kardus & Isi Akuarium' },
  'mat-7b-tabung-kerucut-bola': { img: 'modul-mat-tabung-kerucut-bola.webp', layout: 'poster', badge: 'Bangun Sisi Lengkung', title: 'Botol Minum, Tumpeng & Bola', caption: 'Volume tabung, kerucut, dan bola dipakai untuk merancang botol minuman, cetakan tumpeng, hingga tangki penyimpanan.', alt: 'Botol Minum, Tumpeng & Bola' },
  'mat-3a-rasio-perbandingan': { img: 'modul-mat-rasio-perbandingan.webp', layout: 'poster', badge: 'Takaran & Kerja Tim', title: 'Resep Jus & Proyek Bersama', caption: 'Perbandingan senilai menjaga rasa resep tetap pas saat porsi ditambah, sedangkan berbalik nilai menghitung waktu kerja tim.', alt: 'Resep Jus & Proyek Bersama' },
  'mat-3b-skala-denah': { img: 'modul-mat-skala-denah.webp', layout: 'poster', badge: 'Peta & Maket Mini', title: 'Maket Sekolah & Peta Wilayah', caption: 'Skala memungkinkan peta kecil dan maket miniatur menggambarkan ukuran gedung serta jarak jalan raya sebenarnya secara tepat.', alt: 'Maket Sekolah & Peta Wilayah' },
  'mat-3c-statistika-data': { img: 'modul-mat-statistika-data.webp', layout: 'poster', badge: 'Membaca Data Survei', title: 'Survei Buah Favorit Kelas', caption: 'Statistika dan diagram membantu sekolah dan peneliti merangkum hasil survei agar keputusan mudah diambil.', alt: 'Survei Buah Favorit Kelas' },
  'mat-3d-peluang-ruang-sampel': { img: 'modul-mat-peluang-ruang-sampel.webp', layout: 'poster', badge: 'Memprediksi Kemungkinan', title: 'Roda Warna & Kombinasi Baju', caption: 'Peluang digunakan dalam prakiraan cuaca, permainan papan yang adil, hingga memperkirakan risiko kejadian.', alt: 'Roda Warna & Kombinasi Baju' },
  'mat-17-ratarata-median': { img: 'modul-mat-ratarata-median.webp', layout: 'poster', badge: 'Nilai Tengah & Rata', title: 'Meratakan Tumpukan Buku', caption: 'Rata-rata menunjukkan gambaran umum nilai kelas, sedangkan median menemukan posisi tepat di tengah tanpa terpengaruh nilai ekstrem.', alt: 'Meratakan Tumpukan Buku' },
  'mat-14b-pembagian-dasar': { img: 'modul-mat-pembagian-dasar.webp', layout: 'poster', badge: 'Bagi Rata Tanpa Ribut', title: 'Membagi Pisang Goreng Merata', caption: 'Pembagian memastikan setiap teman mendapat jumlah makanan, kartu, atau giliran bermain yang adil dan sama rata.', alt: 'Membagi Pisang Goreng Merata' },
  'mat-18-plsv': { img: 'modul-mat-plsv.webp', layout: 'poster', badge: 'Mencari Nilai Misteri', title: 'Timbangan Kotak Rahasia', caption: 'Persamaan linear membantu kita menemukan harga satuan atau berat benda misterius dari keseimbangan informasi yang diketahui.', alt: 'Timbangan Kotak Rahasia' },
  'mat-19-pythagoras': { img: 'modul-mat-pythagoras.webp', layout: 'poster', badge: 'Segitiga Siku Kokoh', title: 'Tangga Kayu & Siku Bangunan', caption: 'Teorema Pythagoras membantu tukang bangunan memastikan sudut dinding siku-siku dan menghitung panjang tangga yang aman.', alt: 'Tangga Kayu & Siku Bangunan' },
  'mat-20-persamaan-kuadrat': { img: 'modul-mat-persamaan-kuadrat.webp', layout: 'poster', badge: 'Lintasan Melengkung', title: 'Lemparan Bola ke Ring', caption: 'Persamaan kuadrat membantu memprediksi titik jatuh bola, lintasan air mancur, hingga ukuran luas taman paling efisien.', alt: 'Lemparan Bola ke Ring' },
  'mat-8a-bilangan-bulat': { img: 'modul-mat-bilangan-bulat.webp', layout: 'poster', badge: 'Atas & Bawah Nol', title: 'Puncak Gunung & Dasar Laut', caption: 'Bilangan negatif dan positif dipakai untuk mengukur suhu ruang pendingin, ketinggian gunung, serta kedalaman laut.', alt: 'Puncak Gunung & Dasar Laut' },
  'mat-8b-bentuk-aljabar': { img: 'modul-mat-bentuk-aljabar.webp', layout: 'poster', badge: 'Mengelompokkan Paket', title: 'Menyortir Kotak & Paket', caption: 'Aljabar menyederhanakan perhitungan belanja grosir dan bahan proyek dengan mengelompokkan jenis barang yang sejenis.', alt: 'Menyortir Kotak & Paket' },
  'mat-9a-fungsi-linear-gradien': { img: 'modul-mat-fungsi-linear-gradien.webp', layout: 'poster', badge: 'Kemiringan & Laju Tetap', title: 'Jalur Ramah Kursi Roda', caption: 'Gradien garis lurus dipakai merancang kemiringan jalan tanjakan yang aman serta menghitung tarif tetap jarak tempuh.', alt: 'Jalur Ramah Kursi Roda' },
  'mat-9b-spldv': { img: 'modul-mat-spldv.webp', layout: 'poster', badge: 'Memecahkan Harga Paket', title: 'Tebak Harga Paket Kantin', caption: 'SPLDV membantu kita memecahkan harga dua menu berbeda sekaligus dari dua struk paket makanan yang dibeli.', alt: 'Tebak Harga Paket Kantin' },
  'mat-9c-pythagoras-jarak': { img: 'modul-mat-pythagoras-jarak.webp', layout: 'poster', badge: 'Jalur Terpendek Peta', title: 'Rute Pintas Kompas & Taman', caption: 'Aplikasi Pythagoras dipakai navigasi GPS, pelayaran, dan penjelajah alam untuk menghitung jarak lurus terpendek antartitik.', alt: 'Rute Pintas Kompas & Taman' },
  'mat-10a-persamaan-kuadrat-diskriminan': { img: 'modul-mat-persamaan-kuadrat-diskriminan.webp', layout: 'poster', badge: 'Lengkungan Jembatan', title: 'Kabel Jembatan & Air Mancur', caption: 'Grafik parabola dan diskriminan membantu insinyur merancang lengkungan jembatan kokoh serta mengatur tinggi semburan air mancur.', alt: 'Kabel Jembatan & Air Mancur' },
  'mat-10b-kesebangunan-kongruen': { img: 'modul-mat-kesebangunan-kongruen.webp', layout: 'poster', badge: 'Ukur Tinggi Tanpa Panjat', title: 'Bayangan Pohon & Layangan Kembar', caption: 'Kesebangunan memungkinkan kita mengukur tinggi pohon atau menara hanya lewat bayangan matahari tanpa harus memanjatnya.', alt: 'Bayangan Pohon & Layangan Kembar' },
  'mat-10c-statistika-lanjutan': { img: 'modul-mat-statistika-lanjutan.webp', layout: 'poster', badge: 'Sebaran & Kuartil Data', title: 'Mengelompokkan Tinggi Tanaman', caption: 'Kuartil dan jangkauan membantu peneliti melihat sebaran data paling rendah, tengah, dan tertinggi agar evaluasi lebih adil.', alt: 'Mengelompokkan Tinggi Tanaman' },
  'mat-22-transformasi-koordinat': { img: 'modul-mat-transformasi-koordinat.webp', layout: 'poster', badge: 'Simetri & Desain Grafis', title: 'Menggeser & Mencerminkan Motif', caption: 'Transformasi geometri dipakai desainer game, animasi, dan pengrajin batik untuk menggeser, mencerminkan, memutar, serta memperbesar motif.', alt: 'Menggeser & Mencerminkan Motif' },
  'ipas-0b-fase-bulan-gerhana': { img: 'modul-ipas-0b-fase-bulan-gerhana.webp', layout: 'poster', badge: 'IPAS • K4,5,6', title: 'Fase Bulan, Pasang Surut & Gerhana Matahari–Bulan', caption: 'Koko mengamati diorama orrery fase bulan, gerhana, dan pengaruh gravitasi bulan terhadap pasang surut air laut di observatorium pantai.', alt: 'Fase Bulan, Pasang Surut & Gerhana Matahari–Bulan' },
  'ipas-1b-sistem-pencernaan': { img: 'modul-ipas-1b-sistem-pencernaan.webp', layout: 'poster', badge: 'IPAS • K4,5,6', title: 'Sistem Pencernaan Manusia: Organ, Mekanis & Kimiawi', caption: 'Koko menjelaskan perjalanan makanan secara mekanis dan kimiawi melalui model anatomi transparan saluran pencernaan manusia.', alt: 'Sistem Pencernaan Manusia: Organ, Mekanis & Kimiawi' },
  'ipas-1c-sistem-pernapasan': { img: 'modul-ipas-1c-sistem-pernapasan.webp', layout: 'poster', badge: 'IPAS • K4,5,6', title: 'Sistem Pernapasan Manusia, Alveolus & Diafragma', caption: 'Koko memperagakan kerja paru-paru, percabangan bronkus, gelembung alveolus, dan gerak diafragma menggunakan model bell-jar dan anatomi 3D.', alt: 'Sistem Pernapasan Manusia, Alveolus & Diafragma' },
  'ipas-2a-gaya-gerak': { img: 'modul-ipas-2a-gaya-gerak.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Gaya & Pengaruhnya terhadap Gerak Benda', caption: 'Koko mempraktikkan pengaruh gaya dorong, tarik, gesek, dan ubah bentuk pada benda di halaman sekolah yang cerah.', alt: 'Gaya & Pengaruhnya terhadap Gerak Benda' },
  'ipas-2b-energi-perubahan': { img: 'modul-ipas-2b-energi-perubahan.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Bentuk Energi, Perubahan Energi & Energi Alternatif', caption: 'Koko mengeksplorasi energi surya, angin, dan air yang berubah menjadi energi listrik dan gerak di taman ekologi mini.', alt: 'Bentuk Energi, Perubahan Energi & Energi Alternatif' },
  'ipas-2c-sifat-magnet': { img: 'modul-ipas-2c-sifat-magnet.webp', layout: 'poster', badge: 'IPAS • K4,5,6', title: 'Sifat, Kutub, Medan & Cara Membuat Magnet', caption: 'Koko bereksperimen dengan magnet ladam, magnet batang, pola serbuk besi medan magnet, dan elektromagnet paku lilitan kawat.', alt: 'Sifat, Kutub, Medan & Cara Membuat Magnet' },
  'ipas-4-wujud-zat': { img: 'modul-ipas-4-wujud-zat.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Wujud Zat (Padat, Cair, Gas) & Enam Perubahan Wujud', caption: 'Koko mengamati perubahan wujud padat, cair, dan gas melalui es batu, air mendidih, uap kondensasi, dan sublimasi kapur barus.', alt: 'Wujud Zat (Padat, Cair, Gas) & Enam Perubahan Wujud' },
  'ipas-0a-tata-surya-planet': { img: 'modul-ipas-0a-tata-surya-planet.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Tata Surya, Susunan 8 Planet & Gerak Bumi', caption: 'Koko mengagumi susunan delapan planet mengelilingi Matahari beserta gerak rotasi dan revolusi Bumi di galeri planetarium.', alt: 'Tata Surya, Susunan 8 Planet & Gerak Bumi' },
  'ipas-1a-makanan-bergizi': { img: 'modul-ipas-1a-makanan-bergizi.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Makanan Bergizi Seimbang & Panduan Isi Piringku', caption: 'Koko menyajikan piring makan bergizi seimbang khas Indonesia berisi nasi, lauk protein, sayur warna-warni, buah segar, dan air putih.', alt: 'Makanan Bergizi Seimbang & Panduan Isi Piringku' },
  'ipas-6a-cahaya-sifat': { img: 'modul-ipas-6a-cahaya-sifat.webp', layout: 'poster', badge: 'IPAS • K4,5,6', title: 'Cahaya & Lima Sifat Cahaya dalam Kehidupan', caption: 'Koko menguji perambatan lurus, pemantulan cermin, pembiasan pensil dalam air, serta penguraian pelangi melalui prisma kaca.', alt: 'Cahaya & Lima Sifat Cahaya dalam Kehidupan' },
  'ipas-6c-listrik-sederhana': { img: 'modul-ipas-6c-listrik-sederhana.webp', layout: 'poster', badge: 'IPAS • K5,6', title: 'Listrik Sederhana: Rangkaian Seri, Paralel & Konduktor–Isolator', caption: 'Koko merakit papan rangkaian seri dan paralel dengan baterai, sakelar, lampu pijar mini, serta menguji benda konduktor dan isolator.', alt: 'Listrik Sederhana: Rangkaian Seri, Paralel & Konduktor–Isolator' },
  'ipas-7a-siklus-air-cuaca': { img: 'modul-ipas-7a-siklus-air-cuaca.webp', layout: 'poster', badge: 'IPAS • K3,4,5,6', title: 'Siklus Air (7 Tahap Ilmiah), Cuaca & Resapan Tanah', caption: 'Koko mengamati diorama penampang alam siklus air lengkap dari penguapan laut, transpirasi hutan, hujan pegunungan, hingga resapan air tanah.', alt: 'Siklus Air (7 Tahap Ilmiah), Cuaca & Resapan Tanah' },
  'ipas-8a-asam-basa-ph': { img: 'modul-ipas-8a-asam-basa-ph.webp', layout: 'poster', badge: 'IPA • K7,8,9', title: 'Asam, Basa, Garam, Kertas Lakmus & Skala pH', caption: 'Koko menguji larutan alami dengan kertas lakmus dan indikator warna kubis ungu yang membentuk gradasi spektrum asam hingga basa.', alt: 'Asam, Basa, Garam, Kertas Lakmus & Skala pH' },
  'ipas-8b-massa-jenis': { img: 'modul-ipas-8b-massa-jenis.webp', layout: 'poster', badge: 'IPA • K7,8', title: 'Massa Jenis & Peristiwa Terapung, Melayang, Tenggelam', caption: 'Koko mengamati fenomena terapung, melayang, dan tenggelam pada tabung air berlapis serta perbandingan blok kayu dan logam di neraca.', alt: 'Massa Jenis & Peristiwa Terapung, Melayang, Tenggelam' },
  'ipas-8c-suhu-kalor': { img: 'modul-ipas-8c-suhu-kalor.webp', layout: 'poster', badge: 'IPA • K7,8', title: 'Suhu, Konversi Termometer, Pemuaian & Perpindahan Kalor', caption: 'Koko mendemonstrasikan perpindahan kalor secara konduksi, konveksi, dan radiasi serta eksperimen pemuaian logam di laboratorium IPA.', alt: 'Suhu, Konversi Termometer, Pemuaian & Perpindahan Kalor' },
  'ipas-9a-usaha-pesawat-tuas': { img: 'modul-ipas-9a-usaha-pesawat-tuas.webp', layout: 'poster', badge: 'IPA • K8,9', title: 'Usaha, Daya & Pesawat Sederhana (Tuas, Katrol, Bidang Miring)', caption: 'Koko mengoperasikan miniatur tuas pengungkit, sistem katrol ganda, dan bidang miring untuk mengangkat beban di bengkel mekanika.', alt: 'Usaha, Daya & Pesawat Sederhana (Tuas, Katrol, Bidang Miring)' },
  'ipas-9b-listrik-hukum-ohm': { img: 'modul-ipas-9b-listrik-hukum-ohm.webp', layout: 'poster', badge: 'IPA • K8,9', title: 'Listrik Dinamis, Hukum Ohm, Hambatan & Energi Listrik', caption: 'Koko mengatur penggeser reostat hambatan pada papan rangkaian listrik dinamis dengan jarum pengukur analog dan bola lampu terang.', alt: 'Listrik Dinamis, Hukum Ohm, Hambatan & Energi Listrik' },
  'ipas-10a-sel-jaringan': { img: 'modul-ipas-10a-sel-jaringan.webp', layout: 'poster', badge: 'IPA • K7,8', title: 'Struktur Sel Hewan, Sel Tumbuhan, Organel & Hierarki Jaringan', caption: 'Koko membandingkan model 3D sel tumbuhan berkloroplas hijau dan sel hewan beserta organelnya di samping mikroskop cahaya.', alt: 'Struktur Sel Hewan, Sel Tumbuhan, Organel & Hierarki Jaringan' },
  'ipas-10b-sistem-organ-manusia': { img: 'modul-ipas-10b-sistem-organ-manusia.webp', layout: 'poster', badge: 'IPA • K8,9', title: 'Sistem Organ Tubuh Manusia: Ekskresi, Gerak & Koordinasi', caption: 'Koko mengamati keterpaduan sistem rangka-otot, sistem saraf otak, dan organ ginjal ekskresi pada model anatomi transparan.', alt: 'Sistem Organ Tubuh Manusia: Ekskresi, Gerak & Koordinasi' },
  'ipas-10c-bioteknologi': { img: 'modul-ipas-10c-bioteknologi.webp', layout: 'poster', badge: 'IPA • K9', title: 'Bioteknologi Konvensional (Fermentasi) & Bioteknologi Modern', caption: 'Koko membandingkan produk fermentasi tradisional seperti tempe, yogurt, dan roti dengan kultur jaringan tanaman modern di laboratorium.', alt: 'Bioteknologi Konvensional (Fermentasi) & Bioteknologi Modern' },
  'g1-ipas-smp-gerak-newton': { img: 'modul-g1-ipas-smp-gerak-newton.webp', layout: 'poster', badge: 'IPA • K7,8,9', title: 'Gerak Lurus (GLB, GLBB), Percepatan & Tiga Hukum Newton', caption: 'Koko mengamati lintasan mobil mini berkecepatan tetap, lereng percepatan, dan roket balon aksi-reaksi pada arena eksperimen Hukum Newton.', alt: 'Gerak Lurus (GLB, GLBB), Percepatan & Tiga Hukum Newton' },
  'g1-ipas-smp-getaran-gelombang': { img: 'modul-g1-ipas-smp-getaran-gelombang.webp', layout: 'poster', badge: 'IPA • K8,9', title: 'Getaran, Gelombang Transversal–Longitudinal & Cepat Rambat', caption: 'Koko menggetarkan pegas slinky, tali gelombang transversal, garpu tala, dan tangki riak air di ruang eksperimen fisika.', alt: 'Getaran, Gelombang Transversal–Longitudinal & Cepat Rambat' },
  'g1-ipas-smp-peredaran-darah': { img: 'modul-g1-ipas-smp-peredaran-darah.webp', layout: 'poster', badge: 'IPA • K8,9', title: 'Sistem Peredaran Darah Ganda & Jantung Manusia', caption: 'Koko memperlihatkan alur peredaran darah kecil dan besar melalui model jantung empat ruang dengan pembuluh darah merah dan biru.', alt: 'Sistem Peredaran Darah Ganda & Jantung Manusia' },
  'g1-ipas-smp-pewarisan-mendel': { img: 'modul-g1-ipas-smp-pewarisan-mendel.webp', layout: 'poster', badge: 'IPA • K9', title: 'Pewarisan Sifat Mendel, DNA & Persilangan Punnett', caption: 'Koko mengamati persilangan kacang ercis berbunga ungu dan putih, polong biji bulat-keriput, serta untai DNA di kebun kaca.', alt: 'Pewarisan Sifat Mendel, DNA & Persilangan Punnett' },
  'g1-ipas-smp-atom-ion-molekul': { img: 'modul-g1-ipas-smp-atom-ion-molekul.webp', layout: 'poster', badge: 'IPA • K9', title: 'Atom, Partikel Subatom (p⁺, n⁰, e⁻), Ion & Molekul', caption: 'Koko merakit model atom berinti proton-neutron dengan elektron mengorbit serta struktur molekul air dan kristal garam dapur.', alt: 'Atom, Partikel Subatom (p⁺, n⁰, e⁻), Ion & Molekul' },
  'g1-ipas-smp-energi-tubuh': { img: 'modul-g1-ipas-smp-energi-tubuh.webp', layout: 'poster', badge: 'IPA • K7,8,9', title: 'Keseimbangan Energi Tubuh, Kalori & Metabolisme Dasar', caption: 'Koko memvisualisasikan keseimbangan antara asupan energi makanan sehat dan energi gerak olahraga pada timbangan raksasa di taman.', alt: 'Keseimbangan Energi Tubuh, Kalori & Metabolisme Dasar' },
  'ppkn-4b-uud-konstitusi': { img: 'modul-ppkn-4b-uud-konstitusi.webp', layout: 'poster', badge: 'PPKn • K7,8,9', title: 'UUD NRI Tahun 1945, Makna Pembukaan & Konstitusi', caption: 'Koko berdiri penuh hormat di depan pilar bangunan klasik bergaya Nusantara bersama buku konstitusi berhias lambang negara dan bendera Merah Putih.', alt: 'UUD NRI Tahun 1945, Makna Pembukaan & Konstitusi' },
  'ppkn-5a-demokrasi-pemilu': { img: 'modul-ppkn-5a-demokrasi-pemilu.webp', layout: 'poster', badge: 'PPKn • K7,8,9', title: 'Demokrasi Pancasila dan Asas Pemilu LUBER JURDIL', caption: 'Koko bersama warga beragam suku Indonesia menyalurkan suara secara langsung, bebas, dan rahasia di bilik serta kotak suara pemilu.', alt: 'Demokrasi Pancasila dan Asas Pemilu LUBER JURDIL' },
  'g1-ppkn-smp-tata-urutan': { img: 'modul-g1-ppkn-smp-tata-urutan.webp', layout: 'poster', badge: 'PPKn • K7,8,9', title: 'Tata Urutan Peraturan Perundang-undangan (UU No. 12 Tahun 2011)', caption: 'Koko menyusun piramida tujuh tingkat berjenjang dari emas hingga kayu di perpustakaan hukum untuk menggambarkan hierarki peraturan perundang-undangan.', alt: 'Tata Urutan Peraturan Perundang-undangan (UU No. 12 Tahun 2011)' },
  'g1-ppkn-smp-kedaulatan-nkri': { img: 'modul-g1-ppkn-smp-kedaulatan-nkri.webp', layout: 'poster', badge: 'PPKn • K8,9', title: 'Kedaulatan Rakyat, Lembaga Negara dan Otonomi Daerah', caption: 'Koko mengamati peta relief kepulauan Nusantara yang menghubungkan gedung lembaga negara di pusat dengan bangunan daerah di seluruh Indonesia.', alt: 'Kedaulatan Rakyat, Lembaga Negara dan Otonomi Daerah' },
  'g1-bindo-1-huruf-suku': { img: 'modul-bindo-huruf-suku.webp', layout: 'poster', badge: 'Dasar Membaca', title: 'Menyusun Balok Bunyi', caption: 'Mengenal huruf vokal, konsonan, dan suku kata membantu anak cepat lancar membaca buku cerita.', alt: 'Menyusun Balok Bunyi' },
  'g1-bindo-1-baca-kata': { img: 'modul-bindo-baca-kata.webp', layout: 'poster', badge: 'Baca Sehari-hari', title: 'Membaca Buku di Taman', caption: 'Lancar membaca kalimat pendek memudahkan kita memahami petunjuk, rambu taman, dan buku cerita sehari-hari.', alt: 'Membaca Buku di Taman' },
  'g1-bindo-1-cerita-gambar': { img: 'modul-bindo-cerita-gambar.webp', layout: 'poster', badge: 'Alur Cerita Visual', title: 'Mengurutkan Kartu Cerita', caption: 'Memahami cerita bergambar melatih anak mengikuti urutan kejadian dari awal sampai akhir dengan runtut.', alt: 'Mengurutkan Kartu Cerita' },
  'g1-bindo-2-tanda-baca': { img: 'modul-bindo-tanda-baca.webp', layout: 'poster', badge: 'Ekspresi & Intonasi', title: 'Nada Bicara & Ekspresi', caption: 'Tanda baca dan kapital membantu pembaca menangkap jeda, rasa penasaran, dan seruan gembira secara tepat.', alt: 'Nada Bicara & Ekspresi' },
  'g1-bindo-2-kalimat-spo': { img: 'modul-bindo-kalimat-spo.webp', layout: 'poster', badge: 'Susunan Kalimat Jelas', title: 'Merakit Gerbong Cerita', caption: 'Pola S–P–O–K membuat cerita atau pesan kita mudah dipahami siapa pelakunya, aksinya, objeknya, dan tempatnya.', alt: 'Merakit Gerbong Cerita' },
  'g1-bindo-2-puisi-cerita': { img: 'modul-bindo-puisi-cerita.webp', layout: 'poster', badge: 'Mendongeng Ekspresif', title: 'Pentas Fabel di Taman', caption: 'Intonasi yang tepat saat membaca fabel dan puisi membuat pendengar terhibur serta menangkap pesan moralnya.', alt: 'Pentas Fabel di Taman' },
  'bindo-0a-ide-pokok': { img: 'modul-bindo-ide-pokok.webp', layout: 'poster', badge: 'Inti Bacaan', title: 'Menemukan Batang Utama', caption: 'Menemukan ide pokok mempercepat kita menangkap inti berita, buku pelajaran, dan pengumuman panjang.', alt: 'Menemukan Batang Utama' },
  'bindo-0b-simpulan-paragraf': { img: 'modul-bindo-simpulan-paragraf.webp', layout: 'poster', badge: 'Merangkum Informasi', title: 'Menyaring Intisari Bacaan', caption: 'Kemampuan menyimpulkan membantu kita merangkum hasil diskusi, bacaan panjang, dan laporan secara ringkas.', alt: 'Menyaring Intisari Bacaan' },
  'bindo-1a-kalimat-efektif': { img: 'modul-bindo-kalimat-efektif.webp', layout: 'poster', badge: 'Ringkas & Jelas', title: 'Merapikan Susunan Pesan', caption: 'Kalimat efektif membuat pesan presentasi, tugas sekolah, dan komunikasi harian langsung dipahami tanpa bertele-tele.', alt: 'Merapikan Susunan Pesan' },
  'bindo-1b-kata-baku': { img: 'modul-bindo-kata-baku.webp', layout: 'poster', badge: 'Bahasa Resmi Tepat', title: 'Memilih Bahasa Resmi', caption: 'Memakai kata baku membuat laporan sekolah, pidato, dan surat resmi terlihat rapi serta profesional.', alt: 'Memilih Bahasa Resmi' },
  'bindo-1c-eyd-v': { img: 'modul-bindo-eyd-v.webp', layout: 'poster', badge: 'Tata Tulis Rapi', title: 'Menyunting Naskah Rapi', caption: 'Mematuhi kaidah EYD Edisi V mencegah salah tafsir saat menulis pengumuman, artikel, dan laporan resmi.', alt: 'Menyunting Naskah Rapi' },
  'bindo-2a-sinonim-antonim': { img: 'modul-bindo-sinonim-antonim.webp', layout: 'poster', badge: 'Kaya Kosakata', title: 'Pasangan Serupa & Lawan', caption: 'Menguasai sinonim dan antonim memperkaya kosakata sehingga tulisan lebih hidup dan tidak monoton.', alt: 'Pasangan Serupa & Lawan' },
  'bindo-2b-imbuhan': { img: 'modul-bindo-imbuhan.webp', layout: 'poster', badge: 'Merakit Makna Kata', title: 'Merakit Modul Kata Dasar', caption: 'Memahami imbuhan membantu kita membentuk kata kerja dan kata benda baru secara akurat saat menulis.', alt: 'Merakit Modul Kata Dasar' },
  'bindo-3a-teks-prosedur': { img: 'modul-bindo-teks-prosedur.webp', layout: 'poster', badge: 'Langkah Terurut', title: 'Memasak Ikuti Langkah', caption: 'Teks prosedur memandu kita memasak resep, merakit mainan, dan menjalankan eksperimen secara aman dan berhasil.', alt: 'Memasak Ikuti Langkah' },
  'bindo-3b-formulir-surat': { img: 'modul-bindo-formulir-surat.webp', layout: 'poster', badge: 'Surat & Administrasi', title: 'Mengirim Surat & Pesan', caption: 'Terampil mengisi formulir dan menulis surat berguna saat mendaftar lomba, mengirim kabar, dan menulis pesan resmi.', alt: 'Mengirim Surat & Pesan' },
  'bindo-4a-unsur-cerita': { img: 'modul-bindo-unsur-cerita.webp', layout: 'poster', badge: 'Panggung Cerita', title: 'Diorama Tokoh & Latar', caption: 'Mengenali unsur intrinsik membuat kita menikmati novel, film, dan cerita rakyat sambil memetik nilai hidupnya.', alt: 'Diorama Tokoh & Latar' },
  'bindo-4b-puisi-rima': { img: 'modul-bindo-puisi-rima.webp', layout: 'poster', badge: 'Irama & Diksi', title: 'Merangkai Irama Alam', caption: 'Memahami rima dan diksi melatih kepekaan rasa bahasa untuk menulis puisi, lirik lagu, dan ucapan berkesan.', alt: 'Merangkai Irama Alam' },
  'bindo-4c-majas-ungkapan': { img: 'modul-bindo-majas-ungkapan.webp', layout: 'poster', badge: 'Bahasa Imajinatif', title: 'Nyiur Menari di Mentari', caption: 'Majas dan ungkapan memperindah cerita, iklan, dan pidato sehingga bayangan pembaca menjadi jauh lebih hidup.', alt: 'Nyiur Menari di Mentari' },
  'bindo-5a-fakta-opini': { img: 'modul-bindo-fakta-opini.webp', layout: 'poster', badge: 'Cek Fakta Kritis', title: 'Mengukur Bukti vs Pendapat', caption: 'Membedakan fakta dan opini melindungi kita dari hoaks serta membantu mengambil keputusan berdasarkan bukti nyata.', alt: 'Mengukur Bukti vs Pendapat' },
  'bindo-5b-infografis-literasi': { img: 'modul-bindo-infografis-literasi.webp', layout: 'poster', badge: 'Literasi Visual', title: 'Membaca Papan Informasi', caption: 'Literasi infografis memudahkan kita membaca poster kesehatan, jadwal transportasi, dan data lingkungan secara kritis.', alt: 'Membaca Papan Informasi' },
  'g1-bing-1-colors-numbers': { img: 'modul-bing-colors-numbers.webp', layout: 'poster', badge: 'Warna & Angka', title: 'Menghitung Balon Warna-Warni', caption: 'Mengenal warna dan angka dalam bahasa Inggris membantu kita menyebut mainan, buah, dan benda sekitar.', alt: 'Menghitung Balon Warna-Warni' },
  'g1-bing-1-family-things': { img: 'modul-bing-family-things.webp', layout: 'poster', badge: 'Keluarga & Rumah', title: 'Mengenal Benda di Rumah', caption: 'Kosakata keluarga dan benda rumah membantu kita memperkenalkan anggota keluarga serta barang sehari-hari.', alt: 'Mengenal Benda di Rumah' },
  'bing-0b-present-simple': { img: 'modul-bing-present-simple.webp', layout: 'poster', badge: 'Rutinitas Harian', title: 'Kebiasaan Pagi Koko', caption: 'Simple Present Tense dipakai untuk menceritakan jadwal harian, hobi, dan kebiasaan rutin setiap hari.', alt: 'Kebiasaan Pagi Koko' },
  'bing-1a-numbers-days-time': { img: 'modul-bing-numbers-days-time.webp', layout: 'poster', badge: 'Hari & Waktu', title: 'Mengatur Jadwal Mingguan', caption: 'Menyebut angka, hari, dan jam dalam bahasa Inggris membantu kita membuat janji dan membaca jadwal internasional.', alt: 'Mengatur Jadwal Mingguan' },
  'bing-1b-food-drinks-likes': { img: 'modul-bing-food-drinks-likes.webp', layout: 'poster', badge: 'Makanan & Selera', title: 'Memesan Menu Favorit', caption: 'Menguasai kosakata makanan dan ungkapan suka memudahkan kita memesan hidangan dan berbagi selera makan.', alt: 'Memesan Menu Favorit' },
  'bing-2a-classroom-animals': { img: 'modul-bing-classroom-animals.webp', layout: 'poster', badge: 'Kelas & Hewan', title: 'Mengamati Kelas & Satwa', caption: 'Pola There is dan There are membantu kita menjelaskan keberadaan benda di kelas maupun hewan di taman.', alt: 'Mengamati Kelas & Satwa' },
  'bing-2b-prepositions-place': { img: 'modul-bing-prepositions-place.webp', layout: 'poster', badge: 'Posisi Benda', title: 'Mencari Benda di Kamar', caption: 'Preposisi tempat memudahkan kita memberi petunjuk letak barang di atas, di dalam, atau di samping benda lain.', alt: 'Mencari Benda di Kamar' },
  'bing-3a-past-simple': { img: 'modul-bing-past-simple.webp', layout: 'poster', badge: 'Cerita Kemarin', title: 'Mengenang Liburan Pantai', caption: 'Simple Past Tense digunakan untuk menceritakan pengalaman liburan dan peristiwa seru yang sudah terjadi kemarin.', alt: 'Mengenang Liburan Pantai' },
  'bing-3b-future-plans': { img: 'modul-bing-future-plans.webp', layout: 'poster', badge: 'Rencana Esok', title: 'Menyiapkan Perjalanan Kemah', caption: 'Ungkapan will dan be going to membantu kita menyampaikan rencana liburan, cita-cita, dan agenda besok.', alt: 'Menyiapkan Perjalanan Kemah' },
  'bing-4c-polite-dialogues': { img: 'modul-bing-polite-dialogues.webp', layout: 'poster', badge: 'Sopan Santun', title: 'Berbicara Ramah & Santun', caption: 'Dialog sopan membantu kita meminta bantuan, menawarkan pertolongan, dan meminta izin dengan ramah di mana saja.', alt: 'Berbicara Ramah & Santun' },
  'bing-5a-descriptive-text': { img: 'modul-bing-descriptive-text.webp', layout: 'poster', badge: 'Menggambarkan Objek', title: 'Mendeskripsikan Candi & Satwa', caption: 'Teks deskriptif melatih kita menggambarkan tempat wisata, hewan, atau benda secara detail dan memikat pembaca.', alt: 'Mendeskripsikan Candi & Satwa' },
  'bing-5b-recount-text': { img: 'modul-bing-recount-text.webp', layout: 'poster', badge: 'Kisah Pengalaman', title: 'Jurnal Kunjungan Museum', caption: 'Teks recount membantu kita menuliskan kembali kronologi wisata sekolah atau pengalaman pribadi secara runtut.', alt: 'Jurnal Kunjungan Museum' },
  'bing-5c-procedure-text': { img: 'modul-bing-procedure-text.webp', layout: 'poster', badge: 'Panduan Langkah', title: 'Membuat Jus Buah Segar', caption: 'Procedure text memudahkan kita memahami resep masakan, petunjuk alat elektronik, dan langkah eksperimen berbahasa Inggris.', alt: 'Membuat Jus Buah Segar' },
  'bing-6a-narrative-text': { img: 'modul-bing-narrative-text.webp', layout: 'poster', badge: 'Dongeng & Fabel', title: 'Panggung Cerita Nusantara', caption: 'Memahami narrative text membuat kita menikmati dongeng dunia sekaligus menangkap konflik, solusi, dan amanatnya.', alt: 'Panggung Cerita Nusantara' },
  'bing-6b-report-text': { img: 'modul-bing-report-text.webp', layout: 'poster', badge: 'Fakta Ilmiah', title: 'Mengamati Kehidupan Terumbu', caption: 'Report text berguna untuk menyajikan informasi faktual tentang hewan, tumbuhan, dan fenomena alam seperti ensiklopedia.', alt: 'Mengamati Kehidupan Terumbu' },
  'bing-6c-passive-voice': { img: 'modul-bing-passive-voice.webp', layout: 'poster', badge: 'Fokus pada Proses', title: 'Proses Pembuatan Cokelat', caption: 'Passive voice dipakai dalam laporan sains, berita, dan proses produksi pabrik saat hasil lebih utama daripada pelaku.', alt: 'Proses Pembuatan Cokelat' },
  'g1-bing-smp-tenses': { img: 'modul-bing-smp-tenses.webp', layout: 'poster', badge: 'Lintas Waktu', title: 'Garis Waktu Tumbuh Pohon', caption: 'Menguasai tiga tenses utama membantu kita menceritakan masa lalu, keadaan sekarang, dan rencana masa depan tanpa keliru.', alt: 'Garis Waktu Tumbuh Pohon' },
  'g1-bing-smp-comparison': { img: 'modul-bing-smp-comparison.webp', layout: 'poster', badge: 'Perbandingan Ukuran', title: 'Membandingkan Tinggi Menara', caption: 'Degrees of comparison membantu kita membandingkan ukuran, harga, kecepatan, dan kualitas barang secara tepat.', alt: 'Membandingkan Tinggi Menara' },
  'g1-bing-smp-functional': { img: 'modul-bing-smp-functional.webp', layout: 'poster', badge: 'Pesan & Kartu', title: 'Kartu Ucapan & Undangan', caption: 'Teks fungsional pendek berguna untuk membuat kartu ucapan ulang tahun, undangan acara, dan pengumuman sekolah.', alt: 'Kartu Ucapan & Undangan' },
  'g1-bing-smp-conjunction': { img: 'modul-bing-smp-conjunction.webp', layout: 'poster', badge: 'Sebab & Akibat', title: 'Awan Hujan & Payung Siaga', caption: 'Kata hubung dan kalimat pengandaian membantu kita menjelaskan alasan, akibat, serta antisipasi kondisi cuaca sehari-hari.', alt: 'Awan Hujan & Payung Siaga' },
};

function makeBannerHero220(img, badge, title, caption, tone = 'violet') {
  return {
    layout: 'banner',
    img,
    badge,
    title,
    caption,
    tone,
    alt: title + ' — ' + badge,
  };
}

function resolveTier1BannerHero220(mod) {
  const id = String(mod.id || '');
  const mapel = String(mod.mapel || '');

  if (mapel === 'matematika') {
    if (/bangun-datar|keliling|luas|sudut|bangun-ruang|tabung|skala|pythagoras|kesebangunan|transformasi/.test(id)) {
      return makeBannerHero220(
        'koko-arsitek.webp',
        'Koko Arsitek · Geometri',
        'Rancang & Ukur Bangun dengan Presisi',
        'Bayangkan bentuk, ukuran, dan garis bantu sebelum memasukkan angka ke rumus.',
        'sky',
      );
    }
    if (/pecahan|desimal|persen|rasio/.test(id)) {
      return makeBannerHero220(
        'koko-koki.webp',
        'Koko Koki · Takaran & Bagian',
        'Pahami Bagian, Persen, dan Perbandingan',
        'Seperti membagi resep kue, pastikan penyebut atau satuan sudah setara dulu.',
        'amber',
      );
    }
    if (/statistika|peluang|ratarata|fpb|kpk|pola/.test(id)) {
      return makeBannerHero220(
        'koko-detektif.webp',
        'Koko Detektif · Pola & Data',
        'Lacak Pola Bilangan dan Peluang Secara Runtut',
        'Urutkan data atau daftar kemungkinannya dulu supaya tidak ada yang terlewat.',
        'violet',
      );
    }
    if (/aljabar|plsv|spldv|fungsi|kuadrat|bulat|kecepatan/.test(id)) {
      return makeBannerHero220(
        'koko-robotika.webp',
        'Koko Robotika · Logika & Rumus',
        'Pecahkan Variabel Langkah demi Langkah',
        'Jaga keseimbangan ruas kiri dan kanan, lalu cek ulang jawaban ke soal awal.',
        'violet',
      );
    }
    if (/berhitung|konkret|jam-dasar|puluhan/.test(id)) {
      return makeBannerHero220(
        'lab210-play.webp',
        'Taman Bermain Angka Koko',
        'Belajar Berhitung dari Benda di Sekitar Kita',
        'Kelompokkan benda per sepuluh atau per kelompok sama agar mudah dihitung.',
        'emerald',
      );
    }
    return makeBannerHero220(
      'laboratorium-angka.webp',
      'Laboratorium Angka Koko',
      'Latih Hitungan Rapi dari Konsep Dasarnya',
      'Tulis langkah bersusun atau satuan dengan lurus agar hasil selalu akurat.',
      'sky',
    );
  }

  if (mapel === 'ipas') {
    if (/energi-tubuh|keseimbangan-energi/.test(id)) {
      return makeBannerHero220(
        'koko-dokter-lelah.webp',
        'Koko Dokter · Energi Tubuh',
        'Seimbangkan Asupan Kalori & Aktivitas Harian',
        'Catatan edukatif umum: kenali kebutuhan energi tubuh agar tetap bugar saat belajar dan bermain.',
        'rose',
      );
    }
    if (/gizi|makanan-bergizi/.test(id)) {
      return makeBannerHero220(
        'lab210-food.webp',
        'Meja Gizi Seimbang Koko',
        'Kenali Isi Piringku & Zat Gizi Utama',
        'Padukan makanan pokok, lauk-pauk, sayuran, buah, dan air putih secara seimbang.',
        'amber',
      );
    }
    if (/pencernaan|pernapasan|peredaran-darah/.test(id)) {
      return makeBannerHero220(
        'lab210-body.webp',
        'Eksplorasi Tubuh Manusia',
        'Ikuti Alur Kerja Organ di Dalam Tubuh',
        'Amati urutan tiap organ beserta fungsinya secara runtut dari awal hingga akhir.',
        'rose',
      );
    }
    if (/sistem-organ|sel-jaringan/.test(id)) {
      return makeBannerHero220(
        'koko-dokter.webp',
        'Koko Dokter · Biologi',
        'Pahami Struktur Sel & Kerja Sama Sistem Organ',
        'Dari sel mungil sampai jaringan dan organ, semuanya bekerja kompak menjaga tubuh.',
        'emerald',
      );
    }
    if (/tata-surya|gerhana|cahaya-sifat/.test(id)) {
      return makeBannerHero220(
        'koko-surya.webp',
        'Koko Penjelajah Surya',
        'Amati Planet, Gerhana, dan Jalur Cahaya',
        'Perhatikan posisi Matahari, Bumi, dan Bulan untuk menebak fenomena langit.',
        'amber',
      );
    }
    if (/siklus-air/.test(id)) {
      return makeBannerHero220(
        'koko-laut.webp',
        'Koko Penjelajah Laut & Cuaca',
        'Ikuti Perjalanan Air dari Laut ke Awan dan Tanah',
        'Air bumi terus berputar lewat penguapan, pengembunan, hujan, dan resapan tanah.',
        'sky',
      );
    }
    if (/wujud-zat|suhu-kalor|massa-jenis/.test(id)) {
      return makeBannerHero220(
        'koko-es.webp',
        'Koko Kutub · Zat & Kalor',
        'Bedakan Padat, Cair, Gas, dan Perpindahan Panas',
        'Perhatikan apakah benda menyerap kalor atau melepas kalor saat berubah wujud.',
        'sky',
      );
    }
    if (/bioteknologi|pewarisan-mendel/.test(id)) {
      return makeBannerHero220(
        'koko-pertanian.webp',
        'Koko Pertanian & Bioteknologi',
        'Sains Hayati untuk Pangan & Pewarisan Sifat',
        'Pelajari peran mikroorganisme baik serta pola persilangan sifat keturunan.',
        'emerald',
      );
    }
    if (/gaya|energi-perubahan|magnet|listrik|pesawat|newton|gelombang|atom/.test(id)) {
      return makeBannerHero220(
        'koko-robotika.webp',
        'Koko Robotika · Fisika & Energi',
        'Eksperimen Gaya, Listrik, dan Gelombang',
        'Cek arah gaya, jenis rangkaian, serta satuan besaran sebelum menghitung.',
        'violet',
      );
    }
    return makeBannerHero220(
      'laboratorium-sains.webp',
      'Laboratorium Sains Koko',
      'Amati Gejala Alam Secara Ilmiah & Kritis',
      'Hubungkan sebab dan akibat dari percobaan nyata di lingkungan sekitar kita.',
      'emerald',
    );
  }

  if (mapel === 'bahasa-indonesia') {
    if (/teks-prosedur/.test(id)) {
      return makeBannerHero220(
        'koko-koki.webp',
        'Koko Koki · Langkah Urut',
        'Susun Petunjuk Langkah dari Awal Sampai Selesai',
        'Gunakan kalimat perintah jelas, konjungsi urutan, dan takaran yang pasti.',
        'amber',
      );
    }
    if (/ide-pokok|simpulan|fakta-opini|infografis/.test(id)) {
      return makeBannerHero220(
        'koko-detektif.webp',
        'Koko Detektif Literasi',
        'Saring Inti Bacaan, Fakta, dan Data Visual',
        'Cari kalimat paling umum untuk ide pokok, dan cek angka serta sumber pada grafik.',
        'violet',
      );
    }
    if (/huruf-suku|baca-kata|cerita-gambar/.test(id)) {
      return makeBannerHero220(
        'lab210-play.webp',
        'Pojok Baca Ceria Koko',
        'Rangkai Bunyi, Suku Kata, dan Cerita Bergambar',
        'Baca dengan suara sedang dan amati petunjuk gambar dari awal hingga akhir.',
        'emerald',
      );
    }
    if (/puisi|majas|unsur-cerita/.test(id)) {
      return makeBannerHero220(
        'koko-batik.webp',
        'Koko Sastra Nusantara',
        'Nikmati Keindahan Cerita, Rima Puisi, dan Majas',
        'Perhatikan tokoh, latar, bunyi akhir baris, dan makna kias di dalam karya.',
        'rose',
      );
    }
    if (/formulir-surat/.test(id)) {
      return makeBannerHero220(
        'rumah-koko.webp',
        'Meja Tulis Rumah Koko',
        'Menulis Formulir, Surat Pribadi, dan Memo Rapi',
        'Isi setiap kolom dengan data jujur, ejaan kapital benar, dan bagian surat lengkap.',
        'sky',
      );
    }
    return makeBannerHero220(
      'laboratorium-kata.webp',
      'Laboratorium Kata Koko',
      'Tulis Bahasa Indonesia Efektif Sesuai EYD V',
      'Cek ejaan baku KBBI, pemisahan kata depan "di", serta pola S–P–O–K.',
      'violet',
    );
  }

  if (mapel === 'bahasa-inggris') {
    if (/food-drinks|procedure-text/.test(id)) {
      return makeBannerHero220(
        'koko-koki.webp',
        'Chef Koko · Kitchen English',
        'Vocabulary for Food, Drinks & Recipes',
        'Gunakan some/any secara tepat dan Verb 1 polos pada setiap langkah resep.',
        'amber',
      );
    }
    if (/family-things|prepositions-place/.test(id)) {
      return makeBannerHero220(
        'rumah-koko.webp',
        'Koko’s Cozy Home',
        'Talk About Family, Home & Object Positions',
        'Amati posisi benda di ruangan (in, on, under, next to, behind, between).',
        'emerald',
      );
    }
    if (/classroom-animals/.test(id)) {
      return makeBannerHero220(
        'koko-rimba.webp',
        'Koko Explorer · Animals & Class',
        'Count Objects & Animals with There Is / There Are',
        'Gunakan There is untuk 1 benda/hewan dan There are untuk 2 atau lebih.',
        'emerald',
      );
    }
    if (/colors-numbers/.test(id)) {
      return makeBannerHero220(
        'lab210-play.webp',
        'Koko Fun Colors & Numbers',
        'Count 1–10 and Name Bright Colors',
        'Ingat urutan bahasa Inggris: Number → Color → Object(s) seperti "three yellow balls".',
        'amber',
      );
    }
    if (/past-simple|recount|narrative/.test(id)) {
      return makeBannerHero220(
        'koko-prasejarah.webp',
        'Koko Time Traveler · Past Stories',
        'Retell Past Events & Tales with Verb 2',
        'Cek kata penanda lampau (yesterday, last week, once upon a time) dan bentuk V2.',
        'rose',
      );
    }
    if (/numbers-days-time|future-plans|tenses/.test(id)) {
      return makeBannerHero220(
        'koko-surya.webp',
        'Koko Clock & Timeline',
        'Master Time, Schedule & English Tenses',
        'Temukan time signal terlebih dahulu untuk menentukan pola verb yang tepat.',
        'sky',
      );
    }
    if (/descriptive|report/.test(id)) {
      return makeBannerHero220(
        'koko-detektif.webp',
        'Koko Field Notes · Reading',
        'Describe Objects & Scientific Facts Clearly',
        'Bedakan Descriptive (1 objek khusus) dengan Report (fakta umum satu kategori).',
        'violet',
      );
    }
    if (/passive-voice|conjunction|comparison/.test(id)) {
      return makeBannerHero220(
        'koko-robotika.webp',
        'Koko Grammar Lab',
        'Build Accurate Sentences & Comparisons',
        'Periksa pasangan subjek, kata bantu (be/will), dan bentuk kata kerja (V1/V3).',
        'violet',
      );
    }
    return makeBannerHero220(
      'laboratorium-kata.webp',
      'Koko English Corner',
      'Speak & Read English with Confidence',
      'Perhatikan konteks dialog, penerima–pengirim pesan, dan ungkapan sopan.',
      'sky',
    );
  }

  // Pendidikan Pancasila (modul yang belum memakai Garuda Terpadu / poster komik)
  if (/uud-konstitusi|tata-urutan/.test(id)) {
    return makeBannerHero220(
      'koko-batik.webp',
      'Koko Nusantara · Konstitusi RI',
      'Pahami UUD NRI 1945 & Tata Urutan Hukum',
      'Setiap peraturan di bawah UUD NRI Tahun 1945 harus selaras dan melindungi rakyat.',
      'amber',
    );
  }
  if (/kedaulatan-nkri/.test(id)) {
    return makeBannerHero220(
      'koko-nusantara.webp',
      'Koko Penjelajah NKRI',
      'Kedaulatan Rakyat, Lembaga Negara & Otonomi Daerah',
      'Lembaga negara bekerja sejajar di bawah UUD 1945 dalam bingkai keutuhan NKRI.',
      'emerald',
    );
  }
  return makeBannerHero220(
    'laboratorium-harmoni.webp',
    'Laboratorium Harmoni Koko',
    'Wujudkan Demokrasi, Toleransi & Nilai Pancasila',
    'Terapkan asas LUBER JURDIL, musyawarah, dan sikap santun di sekolah maupun masyarakat.',
    'violet',
  );
}

function hydrateVisuals220(mapObj) {
  for (const mod of Object.values(mapObj)) {
    const hasSvg = (vis) => vis && typeof vis.svg === 'string' && vis.svg.includes('<svg') && vis.svg.includes('viewBox');
    const alreadyHas = hasSvg(mod.visual) || (mod.sections || []).some((s) => hasSvg(s.visual));
    if (!alreadyHas) {
      mod.visual = {
        svg: fallbackSvgForModul220(mod),
        caption: 'Ringkasan visual konsep utama ' + mod.judul + '.',
        alt: 'Diagram visual konsep ' + mod.judul,
      };
    }
    const existingHero = mod.visual && mod.visual.hero;
    if (!existingHero) {
      const hero = DIRECT_HERO_BY_MODUL_ID_220[mod.id] || resolveTier1BannerHero220(mod);
      if (hero) {
        mod.visual = {
          ...mod.visual,
          hero,
        };
      }
    }
  }
  return mapObj;
}

const FALLBACK_PART_A_220 = {
  "g1-ipas-12-tubuh-indra": {
    "id": "g1-ipas-12-tubuh-indra",
    "mapel": "ipas",
    "kelas": [
      1,
      2
    ],
    "judul": "Mengenal Anggota Tubuh, Pancaindra, dan Hidup Bersih",
    "durasiMenit": 6,
    "labRef": "sd-indra",
    "keywords": [
      "pancaindra",
      "mata",
      "telinga",
      "hidung",
      "lidah",
      "kulit",
      "cuci tangan",
      "merawat tubuh"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Lima Indra dan Kebiasaan Bersih",
        "isi": [
          "Manusia memiliki lima indra utama (pancaindra) yang membantu mengenali dunia di sekitar kita setiap hari.",
          "Catatan edukatif umum: penjelasan kebersihan dan perawatan tubuh di modul ini bersifat pengetahuan dasar pendidikan dan bukan saran medis atau diet pribadi."
        ],
        "poin": [
          "Mata untuk melihat warna, bentuk, dan cahaya.",
          "Telinga untuk mendengar berbagai bunyi dan suara.",
          "Hidung untuk mencium bau dan jalan masuk udara pernapasan.",
          "Lidah untuk mengecap rasa manis, asin, asam, dan pahit; kulit untuk meraba panas, dingin, halus, dan kasar."
        ]
      },
      {
        "id": "rumus",
        "judul": "Cara Sederhana Merawat Tubuh Setiap Hari",
        "isi": [
          "Lakukan kebiasaan bersih secara teratur agar tubuh tetap nyaman saat belajar dan bermain."
        ],
        "poin": [
          "Cuci tangan dengan sabun dan air mengalir sebelum makan dan setelah bermain.",
          "Sikat gigi setelah sarapan dan sebelum tidur malam.",
          "Membaca di tempat terang dengan jarak pandang nyaman (sekitar 30 cm)."
        ],
        "rumus": [
          {
            "label": "Urutan cuci tangan",
            "teks": "Basahi → Sabuni → Gosok sela jari → Bilas → Keringkan"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengidentifikasi Fungsi Indra",
        "isi": [
          "Tentukan indra yang paling berperan dalam pengalaman sehari-hari berikut."
        ],
        "poin": [
          "Bedakan antara rasa makanan (lidah) dan aroma masakan (hidung)."
        ],
        "contohAnalog": {
          "tanya": "Ketika menyentuh permukaan batu kali yang halus dan kulit salak yang kasar, indra apakah yang bekerja?",
          "langkah": [
            "Perhatikan jenis rangsangan yang dirasakan: tekstur halus dan kasar melalui sentuhan.",
            "Cocokkan dengan fungsi lima indra: indra peraba adalah kulit.",
            "Pastikan bukan mata, karena merasakan tekstur dilakukan lewat sentuhan langsung."
          ],
          "hasil": "Indra peraba, yaitu kulit."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Kebiasaan yang Perlu Dihindari",
        "isi": [
          "Lindungi pancaindra dari kebiasaan yang dapat mengganggu fungsinya."
        ],
        "poin": [
          "Jangan membaca sambil tiduran atau di ruangan gelap.",
          "Hindari mendengarkan suara terlalu keras dan jangan memasukkan benda kecil ke hidung atau telinga.",
          "Jika mengalami keluhan kesehatan pada mata, telinga, atau kulit, sampaikan kepada orang tua agar diperiksa tenaga medis."
        ]
      }
    ],
    "ringkasCepat": [
      "Pancaindra terdiri atas mata (melihat), telinga (mendengar), hidung (membau), lidah (mengecap), dan kulit (meraba).",
      "Mencuci tangan pakai sabun dan menyikat gigi menjaga kebersihan tubuh sehari-hari.",
      "Materi ini bersifat edukatif umum dan bukan pengganti pemeriksaan tenaga medis."
    ]
  },
  "g1-ipas-12-makhluk-lingkungan": {
    "id": "g1-ipas-12-makhluk-lingkungan",
    "mapel": "ipas",
    "kelas": [
      1,
      2
    ],
    "judul": "Mengenal Hewan, Tumbuhan, dan Merawat Lingkungan",
    "durasiMenit": 6,
    "labRef": "paud-tanaman",
    "keywords": [
      "hewan",
      "tumbuhan",
      "makhluk hidup",
      "benda mati",
      "merawat tanaman",
      "lingkungan bersih"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Makhluk Hidup dan Benda Tak Hidup",
        "isi": [
          "Di sekitar rumah ada makhluk hidup (manusia, hewan, tumbuhan) dan benda tak hidup (batu, kursi, botol, air).",
          "Makhluk hidup dapat tumbuh makin besar, membutuhkan makanan atau air, bernapas, dan berkembang biak."
        ],
        "poin": [
          "Hewan bergerak dengan cara berbeda: ikan berenang dengan sirip, burung terbang dengan sayap, kucing berjalan dengan kaki.",
          "Tumbuhan memerlukan air, udara, dan cahaya matahari agar tumbuh segar.",
          "Lingkungan yang bersih membuat makhluk hidup tetap sehat dan nyaman."
        ]
      },
      {
        "id": "rumus",
        "judul": "Ciri Utama Pembeda Makhluk Hidup",
        "isi": [
          "Gunakan daftar cek singkat untuk membedakan makhluk hidup dan benda tak hidup."
        ],
        "poin": [
          "Apakah bisa tumbuh bertambah besar? (Ya → makhluk hidup).",
          "Apakah memerlukan air dan nutrisi? (Ya → makhluk hidup).",
          "Benda mainan yang bergerak memakai baterai tetap termasuk benda tak hidup karena tidak tumbuh dan tidak bernapas."
        ],
        "rumus": [
          {
            "label": "Kebutuhan tanaman",
            "teks": "Air + Cahaya Matahari + Tanah/Nutrisi + Udara → Tumbuh Subur"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengelompokkan Benda di Halaman",
        "isi": [
          "Coba bedakan mana yang makhluk hidup dan mana yang bukan dari empat benda di taman."
        ],
        "poin": [
          "Periksa ciri tumbuh dan kebutuhan makan, bukan hanya bisa bergerak."
        ],
        "contohAnalog": {
          "tanya": "Di halaman rumah ada kupu-kupu, pot tanah liat, tanaman cabai, dan sepeda. Mana saja yang termasuk makhluk hidup?",
          "langkah": [
            "Periksa kupu-kupu: bernapas, makan nektar, dan tumbuh dari ulat → makhluk hidup.",
            "Periksa tanaman cabai: menyerap air, tumbuh tinggi, dan berbuah → makhluk hidup.",
            "Periksa pot tanah liat dan sepeda: tidak bernapas dan tidak tumbuh → benda tak hidup."
          ],
          "hasil": "Kupu-kupu dan tanaman cabai adalah makhluk hidup."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Cara Bijak Menjaga Lingkungan",
        "isi": [
          "Menyayangi alam dimulai dari tindakan sederhana di sekitar kita."
        ],
        "poin": [
          "Siram tanaman secukupnya, jangan sampai pot tergenang berlebihan.",
          "Buang sampah pada tempatnya dan jangan merusak sarang burung atau memetik bunga sembarangan."
        ]
      }
    ],
    "ringkasCepat": [
      "Makhluk hidup (manusia, hewan, tumbuhan) bernapas, tumbuh, dan membutuhkan makanan/air.",
      "Mainan berbaterai bukan makhluk hidup karena tidak tumbuh dan tidak bernapas.",
      "Merawat tanaman dan membuang sampah pada tempatnya menjaga lingkungan tetap lestari."
    ]
  },
  "g1-ipas-smp-gerak-newton": {
    "id": "g1-ipas-smp-gerak-newton",
    "mapel": "ipas",
    "kelas": [
      7,
      8,
      9
    ],
    "judul": "Gerak Lurus, Kelajuan, Percepatan, dan Hukum Newton",
    "durasiMenit": 8,
    "labRef": "sd-gravitasi",
    "keywords": [
      "gerak lurus",
      "glb",
      "glbb",
      "kelajuan",
      "kecepatan",
      "percepatan",
      "hukum newton",
      "resultan gaya"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Besaran Gerak dan Tiga Hukum Newton",
        "isi": [
          "Benda dikatakan bergerak apabila posisinya berubah terhadap suatu titik acuan. Jarak adalah panjang lintasan total (skalar), sedangkan perpindahan adalah perubahan posisi awal ke akhir beserta arahnya (vektor).",
          "Hukum Newton menjelaskan hubungan antara gaya yang bekerja pada benda dan perubahan gerak benda tersebut."
        ],
        "poin": [
          "Hukum I Newton (Kelembaman): bila resultan gaya ΣF = 0, benda diam tetap diam dan benda bergerak lurus beraturan tetap bergerak dengan kecepatan konstan.",
          "Hukum II Newton: percepatan sebanding dengan resultan gaya dan berbanding terbalik dengan massa (a = ΣF ÷ m).",
          "Hukum III Newton (Aksi–Reaksi): gaya aksi sama besar dan berlawanan arah dengan gaya reaksi (F_aksi = −F_reaksi)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Kelajuan, Percepatan, dan Gaya",
        "isi": [
          "Pastikan semua satuan sudah dalam SI (meter, sekon, kilogram, newton) sebelum menghitung."
        ],
        "poin": [
          "Kelajuan rata-rata: v = s ÷ t (m/s).",
          "Percepatan: a = (v_t − v_0) ÷ t (m/s²).",
          "Hukum II Newton: ΣF = m × a (N)."
        ],
        "rumus": [
          {
            "label": "Kelajuan & Percepatan",
            "teks": "v = s ÷ t  ·  a = (v_t − v_0) ÷ t"
          },
          {
            "label": "Hukum II Newton",
            "teks": "ΣF = m × a  (1 N = 1 kg·m/s²)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Percepatan dari Resultan Gaya",
        "isi": [
          "Hitung percepatan troli yang didorong dua gaya berlawanan arah."
        ],
        "poin": [
          "Kurangkan gaya yang berlawanan arah untuk mencari resultan gaya ΣF terlebih dahulu."
        ],
        "contohAnalog": {
          "tanya": "Sebuah peti bermassa 5 kg didorong ke kanan dengan gaya 24 N, sementara gaya gesek lantai menahan ke kiri sebesar 9 N. Berapakah percepatan peti?",
          "langkah": [
            "Hitung resultan gaya mendatar: ΣF = 24 N − 9 N = 15 N ke kanan.",
            "Gunakan Hukum II Newton: a = ΣF ÷ m.",
            "Substitusi nilai: a = 15 ÷ 5 = 3 m/s²."
          ],
          "hasil": "Percepatan peti adalah 3 m/s² ke arah kanan."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Perbedaan Massa dan Berat",
        "isi": [
          "Massa dan berat adalah dua besaran yang berbeda dalam fisika."
        ],
        "poin": [
          "Massa (m, satuan kg) selalu tetap di mana pun benda berada.",
          "Berat (w = m × g, satuan N) adalah gaya gravitasi yang nilainya berubah tergantung percepatan gravitasi tempat benda berada.",
          "Gaya aksi dan reaksi bekerja pada DUA benda yang berbeda, sehingga tidak saling meniadakan pada satu benda."
        ]
      }
    ],
    "ringkasCepat": [
      "Jarak adalah total lintasan (skalar); perpindahan adalah garis lurus awal→akhir (vektor).",
      "Hukum I Newton: ΣF = 0 (lembam); Hukum II: ΣF = m × a; Hukum III: F_aksi = −F_reaksi.",
      "Konversikan km/jam ke m/s dengan membagi 3,6 sebelum menggunakan rumus SI."
    ]
  },
  "g1-ipas-smp-getaran-optik": {
    "id": "g1-ipas-smp-getaran-optik",
    "mapel": "ipas",
    "kelas": [
      8,
      9
    ],
    "judul": "Getaran, Gelombang, Bunyi, dan Pembentukan Bayangan Optik",
    "durasiMenit": 8,
    "labRef": "smp-optik",
    "keywords": [
      "getaran",
      "frekuensi",
      "periode",
      "gelombang",
      "cepat rambat",
      "cermin cekung",
      "lensa cembung",
      "fokus"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Getaran, Gelombang, dan Sifat Bayangan Cermin/Lensa",
        "isi": [
          "Getaran adalah gerak bolak-balik secara periodik di sekitar titik seimbang, sedangkan gelombang adalah getaran yang merambat membawa energi.",
          "Pada optik geometri, cermin memantulkan cahaya sedangkan lensa membiaskan cahaya untuk membentuk bayangan nyata (bisa ditangkap layar, terbalik) atau maya (tegak)."
        ],
        "poin": [
          "Frekuensi (f) = jumlah getaran tiap sekon (Hz); Periode (T) = waktu 1 getaran (s).",
          "Gelombang transversal: arah getar tegak lurus arah rambat (tali, cahaya); longitudinal: sejajar arah rambat (bunyi).",
          "Cermin cekung dan lensa cembung bersifat mengumpulkan cahaya (konvergen, f bertanda positif)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Gelombang dan Persamaan Cermin/Lensa",
        "isi": [
          "Gunakan satuan yang seragam (cm dengan cm, atau meter dengan meter)."
        ],
        "poin": [
          "Hubungan frekuensi dan periode: f = n ÷ t, T = t ÷ n, f = 1 ÷ T.",
          "Cepat rambat gelombang: v = λ × f = λ ÷ T.",
          "Persamaan optik: 1/f = 1/s + 1/s’ dengan perbesaran M = |s’ ÷ s|."
        ],
        "rumus": [
          {
            "label": "Gelombang",
            "teks": "v = λ × f   ·   f = 1 ÷ T"
          },
          {
            "label": "Cermin/Lensa",
            "teks": "1/f = 1/s + 1/s’   ·   M = |s’ ÷ s|"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Cepat Rambat Gelombang",
        "isi": [
          "Cari cepat rambat gelombang permukaan kolam dari panjang gelombang dan frekuensinya."
        ],
        "poin": [
          "Pastikan panjang gelombang λ dinyatakan dalam meter bila hasil diminta dalam m/s."
        ],
        "contohAnalog": {
          "tanya": "Sebuah gelombang tali memiliki panjang gelombang 0,4 m dan bergetar dengan frekuensi 15 Hz. Berapakah cepat rambat gelombang tersebut?",
          "langkah": [
            "Catat data: λ = 0,4 m dan f = 15 Hz.",
            "Gunakan rumus v = λ × f.",
            "Hitung: v = 0,4 × 15 = 6 m/s."
          ],
          "hasil": "Cepat rambat gelombang adalah 6 m/s."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Tanda Fokus dan Jumlah Gelombang",
        "isi": [
          "Dua detail ini paling sering memicu kesalahan hitung di soal IPA SMP."
        ],
        "poin": [
          "Satu gelombang transversal terdiri atas 1 bukit + 1 lembah (bukan hanya 1 bukit!).",
          "Fokus cermin cembung dan lensa cekung bernilai NEGATIF (−f).",
          "Jika jarak bayangan s’ bernilai negatif, artinya bayangan bersifat maya dan tegak."
        ]
      }
    ],
    "ringkasCepat": [
      "Frekuensi f = n ÷ t (Hz), periode T = 1 ÷ f (s), dan cepat rambat v = λ × f.",
      "Satu gelombang transversal = 1 bukit + 1 lembah.",
      "Gunakan 1/f = 1/s + 1/s’ dengan tanda f positif (konvergen) dan f negatif (divergen)."
    ]
  },
  "g1-ipas-smp-peredaran-energi": {
    "id": "g1-ipas-smp-peredaran-energi",
    "mapel": "ipas",
    "kelas": [
      8,
      9
    ],
    "judul": "Sistem Peredaran Darah, Denyut Jantung, dan Keseimbangan Energi Tubuh",
    "durasiMenit": 8,
    "labRef": "smp-jantung",
    "keywords": [
      "peredaran darah",
      "jantung",
      "arteri",
      "vena",
      "serambi",
      "bilik",
      "energi tubuh",
      "kalori",
      "metabolisme"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Peredaran Darah Ganda dan Aliran Energi Biologis",
        "isi": [
          "Sistem peredaran darah manusia bersifat tertutup (mengalir dalam pembuluh) dan ganda (melewati jantung dua kali dalam satu siklus lengkap: peredaran kecil ke paru-paru dan peredaran besar ke seluruh tubuh).",
          "Catatan edukatif umum: penjelasan mengenai denyut jantung dan keseimbangan energi tubuh pada modul ini adalah materi pelajaran IPA umum, bukan panduan medis, diagnosis, atau program diet pribadi."
        ],
        "poin": [
          "Jantung memiliki 4 ruang: serambi kanan, bilik kanan, serambi kiri, dan bilik kiri.",
          "Arteri (nadi) membawa darah keluar dari jantung; vena (balik) membawa darah kembali ke jantung; kapiler tempat pertukaran zat.",
          "Energi kimia dari makanan (diukur dalam kilokalori / kkal atau joule) diubah sel tubuh menjadi energi gerak, panas, dan fungsi organ."
        ]
      },
      {
        "id": "rumus",
        "judul": "Alur Peredaran Darah Kecil dan Besar",
        "isi": [
          "Bedakan rute ke paru-paru (kecil) dan rute ke seluruh tubuh (besar)."
        ],
        "poin": [
          "Peredaran darah kecil: Bilik kanan → arteri pulmonalis → paru-paru (ambil O₂, lepas CO₂) → vena pulmonalis → Serambi kiri.",
          "Peredaran darah besar: Bilik kiri → aorta → seluruh tubuh (antar O₂, ambil CO₂) → vena kava → Serambi kanan.",
          "1 kkal ≈ 4,184 kilojoule (kJ)."
        ],
        "rumus": [
          {
            "label": "Kecil (Paru)",
            "teks": "Bilik Kanan → Paru-paru → Serambi Kiri"
          },
          {
            "label": "Besar (Tubuh)",
            "teks": "Bilik Kiri → Seluruh Tubuh → Serambi Kanan"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menelusuri Aliran Darah Kaya Oksigen",
        "isi": [
          "Ikuti perjalanan darah yang baru menerima oksigen dari paru-paru."
        ],
        "poin": [
          "Ingat sisi kiri jantung menerima dan memompa darah kaya oksigen (O₂)."
        ],
        "contohAnalog": {
          "tanya": "Setelah terjadi pertukaran gas di alveolus paru-paru, darah kaya oksigen masuk pertama kali ke ruang jantung bagian mana?",
          "langkah": [
            "Kenali asal darah: baru pulang dari paru-paru melalui vena pulmonalis.",
            "Ingat fungsi serambi (atrium): menerima darah masuk ke jantung.",
            "Sisi jantung yang menerima darah kaya O₂ dari paru-paru adalah Serambi Kiri."
          ],
          "hasil": "Serambi kiri (atrium kiri), lalu diteruskan ke bilik kiri untuk dipompa ke seluruh tubuh."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Pengecualian Pembuluh Paru & Catatan Kesehatan",
        "isi": [
          "Jangan menyamaratakan semua arteri kaya oksigen!"
        ],
        "poin": [
          "Arteri pulmonalis adalah satu-satunya arteri yang membawa darah kaya CO₂ (dari bilik kanan ke paru-paru).",
          "Vena pulmonalis adalah satu-satunya vena yang membawa darah kaya O₂ (dari paru-paru ke serambi kiri).",
          "Untuk keluhan denyut jantung atau pengaturan gizi pribadi, selalu konsultasikan dengan dokter atau ahli gizi."
        ]
      }
    ],
    "ringkasCepat": [
      "Bilik kanan memompa darah ke paru-paru (kecil); bilik kiri memompa darah ke seluruh tubuh (besar).",
      "Arteri membawa darah keluar dari jantung; vena membawa darah masuk ke jantung.",
      "Materi ini bersifat edukatif umum dan bukan saran medis atau diet pribadi."
    ]
  },
  "g1-ipas-smp-pewarisan-atom": {
    "id": "g1-ipas-smp-pewarisan-atom",
    "mapel": "ipas",
    "kelas": [
      9
    ],
    "judul": "Pewarisan Sifat Mendel, Atom, Ion, dan Molekul Sederhana",
    "durasiMenit": 8,
    "labRef": "smp-asam-basa",
    "keywords": [
      "pewarisan sifat",
      "mendel",
      "genotipe",
      "fenotipe",
      "dominan",
      "resesif",
      "atom",
      "proton",
      "elektron",
      "ion"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Genetika Dasar dan Partikel Penyusun Materi",
        "isi": [
          "Sifat makhluk hidup diwariskan dari induk ke keturunan melalui gen di dalam kromosom. Sifat yang tampak disebut fenotipe, sedangkan susunan genetiknya disebut genotipe.",
          "Semua zat tersusun atas partikel terkecil bernama atom, yang terdiri atas inti bermuatan positif (proton), netral (neutron), serta elektron bermuatan negatif yang mengelilingi inti."
        ],
        "poin": [
          "Alel dominan ditulis huruf kapital (misalnya B), sedangkan alel resesif ditulis huruf kecil (b).",
          "Persilangan monohibrid dominasi penuh Bb × Bb menghasilkan rasio fenotipe 3 : 1 dan rasio genotipe 1 : 2 : 1.",
          "Atom netral memiliki jumlah proton = jumlah elektron; jika melepas/menerima elektron terbentuk ion (kation + atau anion −)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Notasi Atom dan Diagram Punnett",
        "isi": [
          "Gunakan nomor atom (Z) dan nomor massa (A) untuk menghitung jumlah partikel atom netral."
        ],
        "poin": [
          "Jumlah proton (p) = Z (nomor atom).",
          "Jumlah elektron (e) pada atom netral = Z.",
          "Jumlah neutron (n) = A − Z (nomor massa dikurangi nomor atom)."
        ],
        "rumus": [
          {
            "label": "Atom netral",
            "teks": "p = Z  ·  e = Z  ·  n = A − Z"
          },
          {
            "label": "Monohibrid F₂",
            "teks": "Bb × Bb → Genotipe 1 BB : 2 Bb : 1 bb (Fenotipe 3 : 1)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Partikel Subatom",
        "isi": [
          "Hitung jumlah proton, elektron, dan neutron dari unsur netral berdasarkan nomor atom dan massanya."
        ],
        "poin": [
          "Nomor massa (A) selalu ≥ nomor atom (Z)."
        ],
        "contohAnalog": {
          "tanya": "Atom netral Natrium (Na) memiliki nomor atom Z = 11 dan nomor massa A = 23. Berapakah jumlah neutronnya?",
          "langkah": [
            "Catat data: Z = 11 (jumlah proton = 11 dan elektron = 11).",
            "Gunakan rumus neutron: n = A − Z.",
            "Hitung: n = 23 − 11 = 12."
          ],
          "hasil": "Atom Natrium netral memiliki 12 neutron (11 proton dan 11 elektron)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Molekul Unsur, Molekul Senyawa, dan Ion",
        "isi": [
          "Perhatikan jenis atom penyusun rumus kimianya."
        ],
        "poin": [
          "Molekul unsur tersusun dari atom sejenis (O₂, H₂, N₂); molekul senyawa tersusun dari atom berbeda (H₂O, CO₂).",
          "Pada persilangan intermediet (dominasi tak penuh), keturunan heterozigot (Mm) menampilkan warna campuran (rasio fenotipe 1 : 2 : 1, bukan 3 : 1)."
        ]
      }
    ],
    "ringkasCepat": [
      "Fenotipe adalah sifat tampak; genotipe adalah kode alel (BB, Bb, bb).",
      "Persilangan monohibrid dominasi penuh Bb × Bb → fenotipe 3 : 1, genotipe 1 : 2 : 1.",
      "Pada atom netral: proton = elektron = Z, sedangkan neutron = A − Z."
    ]
  },
  "mat-0-nilai-tempat": {
    "id": "mat-0-nilai-tempat",
    "mapel": "matematika",
    "kelas": [
      2,
      3,
      4
    ],
    "judul": "Bilangan Cacah & Nilai Tempat",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "matematika",
      "index": 0
    },
    "labRef": "sd-nilai",
    "keywords": [
      "bilangan cacah",
      "nilai tempat",
      "ribuan",
      "ratusan",
      "puluhan",
      "satuan",
      "membandingkan bilangan",
      "mengurutkan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Nilai Angka Berdasarkan Posisinya",
        "isi": [
          "Bilangan cacah dimulai dari 0, 1, 2, 3, dan seterusnya. Nilai setiap angka dalam sebuah bilangan ditentukan oleh tempatnya dari kanan ke kiri: satuan, puluhan, ratusan, ribuan, hingga puluh ribuan.",
          "Angka yang sama dapat bernilai berbeda jika berpindah posisi, misalnya angka 6 pada 604 bernilai 600, sedangkan pada 406 bernilai 6."
        ],
        "poin": [
          "1 puluhan = 10 satuan; 1 ratusan = 10 puluhan = 100 satuan.",
          "1 ribuan = 10 ratusan = 1.000 satuan.",
          "Saat membandingkan dua bilangan, bandingkan dulu jumlah digitnya, lalu mulai dari nilai tempat paling kiri."
        ]
      },
      {
        "id": "rumus",
        "judul": "Bentuk Panjang dan Tanda Pembanding",
        "isi": [
          "Uraikan bilangan ke bentuk panjang agar mudah membaca nilai setiap digit."
        ],
        "poin": [
          "Bentuk panjang: 3.482 = 3.000 + 400 + 80 + 2.",
          "Tanda \">\" berarti lebih dari, \"<\" berarti kurang dari, dan \"=\" berarti sama dengan."
        ],
        "rumus": [
          {
            "label": "Bentuk panjang",
            "teks": "abcd = a × 1.000 + b × 100 + c × 10 + d × 1"
          },
          {
            "label": "Pembanding",
            "teks": "a > b (lebih besar) · a < b (lebih kecil) · a = b (sama)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menentukan Nilai Tempat dan Selisih Nilai Angka",
        "isi": [
          "Perhatikan nilai dua angka berbeda pada bilangan empat angka berikut."
        ],
        "poin": [
          "Tandai posisi dari kanan: satuan, puluhan, ratusan, ribuan."
        ],
        "contohAnalog": {
          "tanya": "Pada bilangan 5.738, berapakah selisih nilai angka 7 dan nilai angka 3?",
          "langkah": [
            "Tentukan posisi angka 7: berada di tempat ratusan → nilainya 700.",
            "Tentukan posisi angka 3: berada di tempat puluhan → nilainya 30.",
            "Hitung selisihnya: 700 − 30 = 670."
          ],
          "hasil": "Selisih nilai angka 7 dan 3 pada 5.738 adalah 670."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Nilai Tempat dan Nilai Angka",
        "isi": [
          "Soal sering menanyakan salah satu dari dua istilah yang mirip ini."
        ],
        "poin": [
          "Nilai tempat dijawab dengan nama posisi (ratusan, puluhan, ribuan).",
          "Nilai angka dijawab dengan besaran bilangannya (700, 30, 5.000).",
          "Jangan lupa menuliskan tanda titik pemisah ribuan pada bilangan ≥ 1.000 sesuai EYD V (misalnya 4.250)."
        ]
      }
    ],
    "ringkasCepat": [
      "Urutan nilai tempat dari kanan: satuan, puluhan, ratusan, ribuan, puluh ribuan.",
      "Nilai tempat adalah nama posisinya; nilai angka adalah besar nilainya.",
      "Bandingkan bilangan mulai dari jumlah angka lalu dari digit paling kiri."
    ]
  },
  "mat-1-pecahan-desimal-persen": {
    "id": "mat-1-pecahan-desimal-persen",
    "mapel": "matematika",
    "kelas": [
      4,
      5,
      6
    ],
    "judul": "Pecahan, Desimal & Persen",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 1
    },
    "labRef": "sd-pecahan",
    "keywords": [
      "pecahan",
      "pembilang",
      "penyebut",
      "pecahan senilai",
      "desimal",
      "persen",
      "menyederhanakan pecahan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Tiga Wajah untuk Satu Bagian yang Sama",
        "isi": [
          "Pecahan biasa (a/b), desimal (0,25), dan persen (25%) adalah tiga cara menuliskan bagian dari satu keseluruhan yang sama besar.",
          "Pembilang (atas) menyatakan bagian yang diambil, sedangkan penyebut (bawah, b ≠ 0) menyatakan jumlah seluruh potongan sama besar."
        ],
        "poin": [
          "Persen (%) artinya per seratus: 40% = 40/100 = 2/5 = 0,4.",
          "Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan sama (≠ 0).",
          "Operasi tambah/kurang pecahan mensyaratkan penyebut sama terlebih dahulu."
        ]
      },
      {
        "id": "rumus",
        "judul": "Konversi Cepat Pecahan ↔ Desimal ↔ Persen",
        "isi": [
          "Ubah penyebut menjadi 10, 100, atau 1.000 agar konversi ke desimal dan persen sangat cepat."
        ],
        "poin": [
          "1/2 = 0,5 = 50% · 1/4 = 0,25 = 25% · 3/4 = 0,75 = 75%.",
          "1/5 = 0,2 = 20% · 1/8 = 0,125 = 12,5%.",
          "Penjumlahan beda penyebut: a/b + c/d = (a × d + c × b) ÷ (b × d)."
        ],
        "rumus": [
          {
            "label": "Ke persen",
            "teks": "(a ÷ b) × 100%  atau ubah penyebut jadi 100"
          },
          {
            "label": "Pembagian pecahan",
            "teks": "(a/b) ÷ (c/d) = (a/b) × (d/c)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengubah Pecahan ke Persen dan Desimal",
        "isi": [
          "Ubah pecahan penyebut 20 menjadi persen dan desimal tanpa pembagian panjang."
        ],
        "poin": [
          "Cari faktor pengali agar penyebut 20 menjadi 100 (yaitu × 5)."
        ],
        "contohAnalog": {
          "tanya": "Nyatakan pecahan 7/20 dalam bentuk persen dan bilangan desimal.",
          "langkah": [
            "Kalikan pembilang dan penyebut dengan 5 agar penyebut menjadi 100: (7 × 5)/(20 × 5) = 35/100.",
            "Karena penyebut sudah 100, bentuk persennya langsung 35%.",
            "Bentuk desimal dari 35/100 adalah 0,35 (dua angka di belakang koma)."
          ],
          "hasil": "7/20 = 35% = 0,35."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Kesalahan yang Sering Muncul",
        "isi": [
          "Jangan menjumlahkan penyebut secara langsung saat menambah pecahan!"
        ],
        "poin": [
          "Salah: 1/3 + 1/3 = 2/6 → Benar: 1/3 + 1/3 = 2/3.",
          "Saat membandingkan desimal, sejajarkan koma: 0,6 (= 0,60) lebih besar daripada 0,58.",
          "Saat membagi pecahan, hanya pecahan PEMBAGI (sebelah kanan) yang dibalik."
        ]
      }
    ],
    "ringkasCepat": [
      "Pecahan, desimal, dan persen menyatakan bagian yang sama dari satu utuh.",
      "Samakan penyebut sebelum menjumlahkan atau mengurangkan pecahan.",
      "Ubah penyebut ke 100 untuk mendapatkan persen dan desimal dengan cepat."
    ]
  },
  "mat-2-hitung-bersusun": {
    "id": "mat-2-hitung-bersusun",
    "mapel": "matematika",
    "kelas": [
      3,
      4,
      5
    ],
    "judul": "Operasi Hitung Bersusun & Porogapit",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 2
    },
    "labRef": "sd-nilai",
    "keywords": [
      "bersusun",
      "porogapit",
      "penjumlahan menyimpan",
      "pengurangan meminjam",
      "perkalian bersusun",
      "pembagian bersusun",
      "operasi campuran"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Keteraturan Kolom dan Urutan Operasi",
        "isi": [
          "Operasi hitung bersusun menyelaraskan satuan dengan satuan, puluhan dengan puluhan, dan ratusan dengan ratusan agar proses menyimpan atau meminjam tetap akurat.",
          "Pembagian bersusun (porogapit) bekerja dari nilai tempat paling kiri (terbesar) ke kanan, berbeda dengan tambah, kurang, dan kali yang dimulai dari kanan."
        ],
        "poin": [
          "Tambah & kurang bersusun: mulai dari kolom satuan (kanan ke kiri).",
          "Perkalian bersusun: kalikan tiap digit pengali, lalu geser satu kolom ke kiri untuk hasil puluhan.",
          "Operasi campuran: kerjakan tanda kurung dahulu, lalu × dan ÷ (kiri ke kanan), terakhir + dan − (kiri ke kanan)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Empat Langkah Berulang Porogapit",
        "isi": [
          "Ulangi siklus Bagi → Kali → Kurang → Turunkan sampai semua digit habis dibagi."
        ],
        "poin": [
          "1. Bagi angka kiri dengan pembagi → tulis hasil di atas.",
          "2. Kalikan hasil tersebut dengan pembagi → tulis di bawah.",
          "3. Kurangkan untuk mencari sisa (sisa wajib < pembagi).",
          "4. Turunkan digit berikutnya, ulangi hingga selesai."
        ],
        "rumus": [
          {
            "label": "Cek hasil bagi",
            "teks": "(Hasil Bagi × Pembagi) + Sisa = Bilangan yang Dibagi"
          },
          {
            "label": "Prioritas hitung",
            "teks": "( ) → × / ÷ (kiri ke kanan) → + / − (kiri ke kanan)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Pembagian Porogapit",
        "isi": [
          "Hitung 468 ÷ 4 menggunakan empat langkah porogapit dan periksa hasilnya."
        ],
        "poin": [
          "Kerjakan satu digit demi satu digit dari ratusan ke satuan."
        ],
        "contohAnalog": {
          "tanya": "Berapakah hasil dari 468 ÷ 4 menggunakan cara porogapit?",
          "langkah": [
            "Bagi ratusan: 4 ÷ 4 = 1 (tulis 1), sisa 0.",
            "Turunkan puluhan (6): 6 ÷ 4 = 1 (tulis 1), 1 × 4 = 4, sisa 6 − 4 = 2.",
            "Turunkan satuan (8) di samping sisa 2 menjadi 28: 28 ÷ 4 = 7 (tulis 7), 7 × 4 = 28, sisa 0.",
            "Cek balik: 117 × 4 = 468 (cocok)."
          ],
          "hasil": "468 ÷ 4 = 117."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jebakan Angka Nol dan Prioritas Operasi",
        "isi": [
          "Dua hal ini sering menyebabkan hasil meleset pada hitungan bersusun."
        ],
        "poin": [
          "Pada porogapit seperti 618 ÷ 6, setelah menurunkan 1 yang lebih kecil dari 6, WAJIB tulis angka 0 di atas sebelum menurunkan 8 (hasil 103, bukan 13).",
          "Pada 12 + 8 × 3, kerjakan 8 × 3 = 24 terlebih dahulu, lalu 12 + 24 = 36 (bukan 20 × 3 = 60)."
        ]
      }
    ],
    "ringkasCepat": [
      "Tambah, kurang, dan kali bersusun dimulai dari kanan (satuan); porogapit dimulai dari kiri.",
      "Ingat urutan operasi campuran: tanda kurung, lalu ×/÷, terakhir +/−.",
      "Selalu periksa hasil pembagian dengan mengalikan balik: hasil × pembagi + sisa."
    ]
  },
  "mat-3-rasio-skala-peluang": {
    "id": "mat-3-rasio-skala-peluang",
    "mapel": "matematika",
    "kelas": [
      5,
      6,
      7,
      8,
      9
    ],
    "judul": "Rasio, Skala, Data & Peluang",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 3
    },
    "labRef": "smp-statistik",
    "keywords": [
      "rasio",
      "perbandingan",
      "skala peta",
      "rata-rata",
      "mean",
      "median",
      "modus",
      "peluang"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Membandingkan Besaran, Mengolah Data, dan Mengukur Peluang",
        "isi": [
          "Rasio membandingkan dua besaran dalam bentuk paling sederhana (a : b). Skala peta adalah rasio khusus antara jarak pada gambar dan jarak sebenarnya dalam satuan sama (cm).",
          "Statistika merangkum kumpulan data lewat rata-rata (mean), nilai tengah (median), dan nilai paling sering muncul (modus), sedangkan peluang mengukur besarnya kemungkinan suatu kejadian terjadi (0 ≤ P(A) ≤ 1)."
        ],
        "poin": [
          "Skala 1 : 50.000 berarti 1 cm pada peta mewakili 50.000 cm (= 500 m = 0,5 km) sebenarnya.",
          "Median wajib dicari SETELAH data diurutkan dari terkecil ke terbesar.",
          "Peluang 0 berarti mustahil; peluang 1 berarti pasti terjadi."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Inti Skala, Statistika, dan Peluang",
        "isi": [
          "Samakan satuan terlebih dahulu pada soal skala (1 km = 100.000 cm)."
        ],
        "poin": [
          "Skala = Jarak Peta ÷ Jarak Sebenarnya.",
          "Mean = Jumlah seluruh data ÷ Banyak data.",
          "Peluang empirik/teoretik: P(A) = n(A) ÷ n(S)."
        ],
        "rumus": [
          {
            "label": "Skala",
            "teks": "JP = Skala × JS   ·   JS = JP ÷ Skala"
          },
          {
            "label": "Mean & Peluang",
            "teks": "Mean = Σx ÷ n   ·   P(A) = n(A) ÷ n(S)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Jarak Sebenarnya dari Skala Peta",
        "isi": [
          "Hitung jarak antar dua stasiun kereta berdasarkan skala peta."
        ],
        "poin": [
          "Konversikan sentimeter ke kilometer dengan membagi 100.000."
        ],
        "contohAnalog": {
          "tanya": "Pada peta berskala 1 : 250.000, jarak Stasiun A ke Stasiun B adalah 6 cm. Berapa km jarak sebenarnya?",
          "langkah": [
            "Hitung jarak sebenarnya dalam cm: JS = 6 × 250.000 = 1.500.000 cm.",
            "Ubah cm ke km (bagi 100.000): 1.500.000 ÷ 100.000 = 15 km.",
            "Periksa kewajaran: 1 cm = 2,5 km, jadi 6 cm = 6 × 2,5 = 15 km."
          ],
          "hasil": "Jarak sebenarnya antara kedua stasiun adalah 15 km."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Kesalahan Umum pada Skala dan Median",
        "isi": [
          "Cek dua langkah wajib ini sebelum mengunci jawaban."
        ],
        "poin": [
          "Jangan lupa mengurutkan data sebelum mencari median! Jika jumlah data genap, median = rata-rata dua data tengah.",
          "Nilai peluang tidak pernah lebih dari 1 dan tidak pernah negatif (0 ≤ P(A) ≤ 1)."
        ]
      }
    ],
    "ringkasCepat": [
      "Skala membandingkan jarak peta dan jarak sebenarnya dalam satuan sama (1 km = 100.000 cm).",
      "Mean = jumlah data ÷ banyak data; median = nilai tengah setelah diurutkan; modus = paling sering muncul.",
      "Peluang P(A) = n(A) ÷ n(S) selalu bernilai antara 0 dan 1."
    ]
  },
  "mat-4-fpb-kpk-pola": {
    "id": "mat-4-fpb-kpk-pola",
    "mapel": "matematika",
    "kelas": [
      4,
      5,
      6
    ],
    "judul": "FPB, KPK & Pola Bilangan",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 4
    },
    "keywords": [
      "fpb",
      "kpk",
      "faktorisasi prima",
      "bilangan prima",
      "pohon faktor",
      "pola bilangan",
      "kelipatan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Membedakan Soal Cerita FPB dan KPK",
        "isi": [
          "Faktor Persekutuan Terbesar (FPB) digunakan saat kita ingin membagi beberapa kumpulan barang ke dalam paket terbanyak dengan isi sama banyak di tiap paket.",
          "Kelipatan Persekutuan Terkecil (KPK) digunakan saat dua atau lebih peristiwa berulang secara berkala dan ditanyakan kapan keduanya bertemu bersamaan lagi."
        ],
        "poin": [
          "Bilangan prima: bilangan > 1 yang hanya habis dibagi 1 dan dirinya sendiri (2, 3, 5, 7, 11, 13, 17, 19, ...).",
          "Kata kunci FPB: \"dibagi sama banyak\", \"sebanyak-banyaknya\", \"paket sama rata\".",
          "Kata kunci KPK: \"bersama-sama lagi\", \"menyala serentak\", \"bertemu kembali\"."
        ]
      },
      {
        "id": "rumus",
        "judul": "Aturan Faktorisasi Prima untuk FPB & KPK",
        "isi": [
          "Ubah setiap bilangan menjadi perkalian faktor prima dengan pohon faktor atau tabel sengkedan."
        ],
        "poin": [
          "FPB: ambil HANYA faktor prima yang SAMA dengan pangkat TERKECIL.",
          "KPK: ambil SEMUA faktor prima; jika ada yang sama pilih pangkat TERBESAR.",
          "Pola bilangan: periksa selisih antarsuku (+d), rasio (×r), atau pola selisih bertingkat."
        ],
        "rumus": [
          {
            "label": "FPB",
            "teks": "Faktor prima SAMA × pangkat TERKECIL"
          },
          {
            "label": "KPK",
            "teks": "SEMUA faktor prima × pangkat TERBESAR"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menentukan KPK pada Jadwal Latihan",
        "isi": [
          "Gunakan faktorisasi prima untuk mencari hari bertemu kembali."
        ],
        "poin": [
          "Tambahkan KPK hari ke tanggal awal pertemuan."
        ],
        "contohAnalog": {
          "tanya": "Lampu taman A berkedip setiap 8 detik dan lampu B berkedip setiap 12 detik. Jika pukul 19.00.00 berkedip bersamaan, setelah berapa detik keduanya berkedip bersama lagi?",
          "langkah": [
            "Buat faktorisasi prima: 8 = 2³ dan 12 = 2² × 3.",
            "Karena menanyakan \"bersama lagi\", cari KPK dari 8 dan 12.",
            "Ambil semua faktor prima dengan pangkat terbesar: KPK = 2³ × 3 = 8 × 3 = 24."
          ],
          "hasil": "Kedua lampu berkedip bersamaan lagi setiap 24 detik (pukul 19.00.24)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Angka 1 Bukan Bilangan Prima!",
        "isi": [
          "Banyak siswa keliru memasukkan angka 1 ke daftar bilangan prima."
        ],
        "poin": [
          "Bilangan prima terkecil adalah 2 (satu-satunya bilangan prima genap), bukan 1.",
          "Pada soal paket FPB, cek pertanyaan akhirnya: apakah ditanya jumlah paket (FPB-nya) atau isi per paket (jumlah barang ÷ FPB)."
        ]
      }
    ],
    "ringkasCepat": [
      "FPB untuk membagi sama rata sebanyak-banyaknya; KPK untuk jadwal bertemu bersama lagi.",
      "FPB = faktor sama pangkat terkecil; KPK = semua faktor pangkat terbesar.",
      "Bilangan prima terkecil adalah 2 (angka 1 bukan prima)."
    ]
  },
  "mat-5-pengukuran-kecepatan": {
    "id": "mat-5-pengukuran-kecepatan",
    "mapel": "matematika",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Pengukuran Waktu, Panjang, Berat & Kecepatan",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 5
    },
    "labRef": "sd-jam",
    "keywords": [
      "satuan panjang",
      "satuan berat",
      "waktu",
      "durasi",
      "kecepatan",
      "jarak",
      "debit",
      "konversi satuan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Tangga Satuan dan Hubungan Jarak–Kecepatan–Waktu",
        "isi": [
          "Konversi satuan panjang (km–hm–dam–m–dm–cm–mm) dan berat (kg–hg–dag–g–dg–cg–mg) mengikuti tangga kelipatan 10: turun 1 tangga dikali 10, naik 1 tangga dibagi 10.",
          "Kecepatan menyatakan seberapa jauh benda menempuh jarak dalam setiap satuan waktu tertentu (misalnya km/jam atau m/detik)."
        ],
        "poin": [
          "Waktu: 1 jam = 60 menit; 1 menit = 60 detik; 1 jam = 3.600 detik.",
          "Berat khusus: 1 ton = 1.000 kg; 1 kuintal = 100 kg; 1 kg = 10 ons (hg) = 1.000 gram.",
          "Segitiga JKW membantu mengingat hubungan Jarak (J), Kecepatan (K), dan Waktu (W)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Segitiga JKW dan Durasi Waktu",
        "isi": [
          "Samakan satuan waktu dan jarak sebelum memasukkan angka ke rumus."
        ],
        "poin": [
          "Jarak (J) = Kecepatan (K) × Waktu (W).",
          "Kecepatan (K) = Jarak (J) ÷ Waktu (W).",
          "Waktu (W) = Jarak (J) ÷ Kecepatan (K)."
        ],
        "rumus": [
          {
            "label": "JKW",
            "teks": "J = K × W   ·   K = J ÷ W   ·   W = J ÷ K"
          },
          {
            "label": "Durasi",
            "teks": "Lama kegiatan = Waktu Selesai − Waktu Mulai (pinjam 1 jam = 60 menit)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Waktu Tempuh Perjalanan",
        "isi": [
          "Hitung pukul berapa bus tiba berdasarkan jarak dan kecepatan rata-rata."
        ],
        "poin": [
          "Ubah pecahan jam menjadi menit dengan mengalikan 60."
        ],
        "contohAnalog": {
          "tanya": "Sebuah mobil menempuh jarak 150 km dengan kecepatan rata-rata 60 km/jam. Jika berangkat pukul 08.15, pukul berapa mobil tiba?",
          "langkah": [
            "Hitung waktu tempuh: W = J ÷ K = 150 ÷ 60 = 2,5 jam.",
            "Ubah 2,5 jam ke jam dan menit: 2 jam + (0,5 × 60 menit) = 2 jam 30 menit.",
            "Tambahkan ke waktu berangkat: 08.15 + 2 jam 30 menit = 10.45."
          ],
          "hasil": "Mobil tiba pada pukul 10.45."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Hati-Hati Mengurangkan Menit dan Desimal Jam",
        "isi": [
          "Waktu memakai basis 60, bukan basis 100!"
        ],
        "poin": [
          "1,5 jam adalah 1 jam 30 menit (bukan 1 jam 50 menit!).",
          "Saat mengurangkan 10.10 − 08.40, pinjam 1 jam menjadi 60 menit → 09.70 − 08.40 = 1 jam 30 menit."
        ]
      }
    ],
    "ringkasCepat": [
      "Tangga panjang & berat: turun 1 tingkat × 10, naik 1 tingkat ÷ 10.",
      "Segitiga JKW: J = K × W, K = J ÷ W, W = J ÷ K.",
      "1 jam = 60 menit (basis 60), sehingga 0,5 jam = 30 menit dan 0,25 jam = 15 menit."
    ]
  },
  "mat-6-bangun-datar-sudut": {
    "id": "mat-6-bangun-datar-sudut",
    "mapel": "matematika",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Bangun Datar, Sudut, Keliling & Luas",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 6
    },
    "labRef": "sd-datar",
    "keywords": [
      "bangun datar",
      "sudut",
      "siku-siku",
      "lancip",
      "tumpul",
      "keliling",
      "luas",
      "segitiga",
      "lingkaran",
      "trapesium"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Jenis Sudut serta Perbedaan Keliling dan Luas",
        "isi": [
          "Sudut dibentuk oleh dua sinar garis yang bertemu di satu titik sudut dan diukur dalam derajat (°).",
          "Keliling adalah panjang total seluruh sisi terluar (satuan cm, m), sedangkan luas adalah besarnya daerah di dalam bangun datar (satuan cm², m²)."
        ],
        "poin": [
          "Sudut lancip: 0° < θ < 90° · Sudut siku-siku: tepat 90° · Sudut tumpul: 90° < θ < 180° · Sudut lurus: 180°.",
          "Jumlah ketiga sudut dalam segitiga selalu 180°, dan jumlah keempat sudut segiempat selalu 360°.",
          "Pada bangun gabungan, keliling hanya menjumlahkan sisi TEPI LUAR (garis sambungan dalam tidak ikut dihitung)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Kumpulan Rumus Luas Bangun Datar Utama",
        "isi": [
          "Pastikan alas dan tinggi selalu saling tegak lurus (membentuk sudut 90°)."
        ],
        "poin": [
          "Persegi: K = 4 × s · L = s × s.",
          "Persegi panjang: K = 2 × (p + l) · L = p × l.",
          "Segitiga: L = 1/2 × a × t · Jajar genjang: L = a × t.",
          "Trapesium: L = 1/2 × (a + b) × t · Lingkaran: K = π × d = 2 × π × r · L = π × r²."
        ],
        "rumus": [
          {
            "label": "Segitiga & Trapesium",
            "teks": "L_Δ = 1/2 × a × t   ·   L_trap = 1/2 × (a + b) × t"
          },
          {
            "label": "Lingkaran",
            "teks": "K = 2 × π × r   ·   L = π × r²  (π = 22/7 atau 3,14)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Luas Trapesium",
        "isi": [
          "Hitung luas kebun berbentuk trapesium dari dua sisi sejajar dan tingginya."
        ],
        "poin": [
          "Jumlahkan dua sisi sejajar terlebih dahulu sebelum dikalikan tinggi lalu dibagi 2."
        ],
        "contohAnalog": {
          "tanya": "Sebuah taman berbentuk trapesium memiliki dua sisi sejajar sepanjang 14 m dan 10 m serta tinggi 7 m. Berapa luas taman tersebut?",
          "langkah": [
            "Catat data: sisi sejajar a = 14 m, b = 10 m, tinggi t = 7 m.",
            "Gunakan rumus L = 1/2 × (a + b) × t.",
            "Hitung: L = 1/2 × (14 + 10) × 7 = 1/2 × 24 × 7 = 12 × 7 = 84 m²."
          ],
          "hasil": "Luas taman berbentuk trapesium adalah 84 m²."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Tiga Jebakan Klasik Bangun Datar",
        "isi": [
          "Cek detail gambar sebelum mulai mengalikan angka."
        ],
        "poin": [
          "Pada lingkaran, periksa apakah yang diketahui jari-jari (r) atau diameter (d = 2 × r).",
          "Pada segitiga dan jajar genjang, sisi miring BUKAN tinggi; tinggi harus tegak lurus alas.",
          "Pada keliling bangun gabungan, jangan menjumlahkan sisi dalam yang menempel."
        ]
      }
    ],
    "ringkasCepat": [
      "Sudut: lancip (< 90°), siku-siku (90°), tumpul (90°–180°), lurus (180°).",
      "Keliling mengukur sisi luar (cm/m); luas mengukur bidang dalam (cm²/m²).",
      "Alas dan tinggi selalu saling tegak lurus; pada lingkaran cek r vs d."
    ]
  },
  "mat-7-bangun-ruang-volume": {
    "id": "mat-7-bangun-ruang-volume",
    "mapel": "matematika",
    "kelas": [
      5,
      6,
      7,
      8,
      9
    ],
    "judul": "Bangun Ruang & Volume",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 7
    },
    "labRef": "sd-jaring",
    "keywords": [
      "bangun ruang",
      "volume",
      "luas permukaan",
      "kubus",
      "balok",
      "prisma",
      "limas",
      "tabung",
      "jaring-jaring",
      "liter"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Unsur Bangun Ruang, Jaring-Jaring, dan Volume",
        "isi": [
          "Bangun ruang memiliki tiga dimensi (panjang, lebar, tinggi) sehingga memiliki isi atau volume (satuan cm³, dm³, m³, liter) serta luas permukaan (total luas seluruh sisi luarnya).",
          "Jika bangun ruang dibuka sepanjang rusuk-rusuknya hingga mendatar, terbentuklah jaring-jaring bangun ruang."
        ],
        "poin": [
          "Kelompok prisma (alas dan tutup kongruen & sejajar: kubus, balok, prisma, tabung): V = Luas Alas × tinggi.",
          "Kelompok limas (puncak runcing: limas, kerucut): V = 1/3 × Luas Alas × tinggi.",
          "Hubungan satuan isi penting: 1 liter = 1 dm³ = 1.000 cm³ = 1.000 ml."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Volume dan Luas Permukaan Utama",
        "isi": [
          "Pola umum \"Luas Alas × tinggi\" memudahkan mengingat hampir semua rumus volume."
        ],
        "poin": [
          "Kubus: V = s³ · LP = 6 × s².",
          "Balok: V = p × l × t · LP = 2 × (p×l + p×t + l×t).",
          "Tabung: V = π × r² × t · Kerucut: V = 1/3 × π × r² × t · Bola: V = 4/3 × π × r³."
        ],
        "rumus": [
          {
            "label": "Prisma & Tabung",
            "teks": "V = L_alas × t   ·   V_tabung = π × r² × t"
          },
          {
            "label": "Limas & Kerucut",
            "teks": "V = 1/3 × L_alas × t   ·   1 dm³ = 1 liter = 1.000 cm³"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Volume Tabung dalam Liter",
        "isi": [
          "Hitung kapasitas drum silinder menggunakan π = 22/7 karena jari-jari kelipatan 7."
        ],
        "poin": [
          "Ubah cm³ ke liter dengan membagi 1.000."
        ],
        "contohAnalog": {
          "tanya": "Sebuah wadah tabung berjari-jari 14 cm dan tinggi 25 cm diisi air penuh. Berapa liter volume air di dalamnya?",
          "langkah": [
            "Karena r = 14 cm (kelipatan 7), gunakan π = 22/7.",
            "Hitung volume dalam cm³: V = (22/7) × 14 × 14 × 25 = 22 × 2 × 14 × 25 = 15.400 cm³.",
            "Konversikan ke liter (÷ 1.000): 15.400 ÷ 1.000 = 15,4 liter."
          ],
          "hasil": "Volume air di dalam wadah tabung adalah 15,4 liter."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Perhatikan Konversi Kubik dan Tutup Wadah",
        "isi": [
          "Satuan kubik (³) meloncat 1.000 per tangga, bukan 10!"
        ],
        "poin": [
          "1 m³ = 1.000 dm³ = 1.000.000 cm³.",
          "Jika soal menanyakan luas permukaan bak/kaleng TANPA TUTUP, jangan hitung sisi tutupnya (LP tabung tanpa tutup = π × r² + 2 × π × r × t)."
        ]
      }
    ],
    "ringkasCepat": [
      "Prisma/tabung: V = Luas Alas × t; Limas/kerucut: V = 1/3 × Luas Alas × t.",
      "Ingat konversi isi: 1 liter = 1 dm³ = 1.000 cm³.",
      "Pilih π = 22/7 saat r kelipatan 7, dan π = 3,14 untuk nilai lainnya."
    ]
  },
  "mat-8-bilangan-bulat-aljabar": {
    "id": "mat-8-bilangan-bulat-aljabar",
    "mapel": "matematika",
    "kelas": [
      7,
      8,
      9
    ],
    "judul": "Bilangan Bulat & Operasi Aljabar",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "matematika",
      "index": 8
    },
    "labRef": "smp-aljabar",
    "keywords": [
      "bilangan bulat",
      "negatif",
      "aljabar",
      "variabel",
      "koefisien",
      "suku sejenis",
      "distributif",
      "menyederhanakan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Bilangan Negatif dan Unsur Bentuk Aljabar",
        "isi": [
          "Pada garis bilangan, semakin ke kanan nilai bilangan bulat makin besar, dan semakin ke kiri makin kecil (misalnya −12 < −4).",
          "Bentuk aljabar menggunakan huruf (variabel) untuk mewakili bilangan yang belum diketahui. Hanya suku-suku sejenis (variabel dan pangkat sama persis) yang boleh dijumlahkan atau dikurangkan."
        ],
        "poin": [
          "Pada 5x − 3y + 7: variabel adalah x dan y; koefisien x adalah 5; koefisien y adalah −3; konstanta adalah 7.",
          "Mengurangi bilangan negatif sama dengan menambah lawannya: a − (−b) = a + b.",
          "Perkalian/pembagian dua bilangan bertanda SAMA hasilnya positif (+); bertanda BEDA hasilnya negatif (−)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Aturan Tanda dan Sifat Distributif Aljabar",
        "isi": [
          "Kalikan faktor di luar kurung ke SETIAP suku di dalam kurung beserta tandanya."
        ],
        "poin": [
          "(+) × (+) = (+) · (−) × (−) = (+) · (+) × (−) = (−).",
          "Sifat distributif: a(b + c) = ab + ac dan −a(b − c) = −ab + ac.",
          "Penggabungan suku sejenis: px + qx = (p + q)x."
        ],
        "rumus": [
          {
            "label": "Distributif",
            "teks": "a(b + c) = ab + ac   ·   a − (−b) = a + b"
          },
          {
            "label": "Suku sejenis",
            "teks": "4x² + 3x − x² + 5x = 3x² + 8x"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menyederhanakan Ekspresi Aljabar Bertanda Kurung",
        "isi": [
          "Buka tanda kurung dengan hati-hati pada tanda minus di depan kurung kedua."
        ],
        "poin": [
          "Tanda minus di depan kurung membalik tanda semua suku di dalam kurung tersebut."
        ],
        "contohAnalog": {
          "tanya": "Sederhanakan bentuk aljabar: 3(2p − 4) − 2(p − 5).",
          "langkah": [
            "Jabarkan kurung pertama: 3 × 2p + 3 × (−4) = 6p − 12.",
            "Jabarkan kurung kedua (perhatikan tanda −2): (−2) × p + (−2) × (−5) = −2p + 10.",
            "Gabungkan suku sejenis: (6p − 2p) + (−12 + 10) = 4p − 2."
          ],
          "hasil": "Bentuk paling sederhananya adalah 4p − 2."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Kesalahan Paling Sering di Aljabar SMP",
        "isi": [
          "Jangan pernah menggabungkan suku yang pangkat variabelnya berbeda!"
        ],
        "poin": [
          "3x + 2x² TIDAK bisa menjadi 5x³ karena x dan x² bukan suku sejenis.",
          "Pada −(a − b), hasil yang benar adalah −a + b (bukan −a − b)."
        ]
      }
    ],
    "ringkasCepat": [
      "Perkalian/pembagian tanda sama → positif; tanda berbeda → negatif.",
      "Hanya suku sejenis (variabel dan pangkat sama) yang dapat dijumlahkan/dikurangkan.",
      "Berhati-hatilah saat membuka tanda kurung yang didahului tanda negatif (−)."
    ]
  },
  "mat-9-spldv-linear-pythagoras": {
    "id": "mat-9-spldv-linear-pythagoras",
    "mapel": "matematika",
    "kelas": [
      8,
      9
    ],
    "judul": "SPLDV, Fungsi Linear & Pythagoras",
    "durasiMenit": 9,
    "babRef": {
      "mapel": "matematika",
      "index": 9
    },
    "labRef": "smp-koordinat",
    "keywords": [
      "spldv",
      "eliminasi",
      "substitusi",
      "fungsi linear",
      "gradien",
      "kemiringan",
      "pythagoras",
      "segitiga siku-siku"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Persamaan Garis, SPLDV, dan Segitiga Siku-Siku",
        "isi": [
          "Fungsi linear f(x) = mx + c membentuk garis lurus dengan gradien (kemiringan) m dan titik potong sumbu-y di (0, c).",
          "Sistem Persamaan Linear Dua Variabel (SPLDV) mencari pasangan (x, y) yang memenuhi dua persamaan sekaligus dengan metode eliminasi, substitusi, atau gabungan. Teorema Pythagoras menghubungkan tiga sisi segitiga siku-siku."
        ],
        "poin": [
          "Gradien garis melalui (x₁, y₁) dan (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).",
          "Dua garis sejajar memiliki m₁ = m₂; dua garis tegak lurus memiliki m₁ × m₂ = −1.",
          "Pada segitiga siku-siku dengan sisi miring (hipotenusa) c terpanjang: a² + b² = c²."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Gradien, SPLDV, dan Tripel Pythagoras",
        "isi": [
          "Hafalkan tripel Pythagoras dasar untuk mempercepat hitungan geometri."
        ],
        "poin": [
          "Tripel dasar: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) beserta kelipatannya.",
          "Persamaan garis bergradien m lewat (x₁, y₁): y − y₁ = m(x − x₁).",
          "SPLDV: samakan koefisien satu variabel → eliminasi (tambah/kurang) → substitusi balik."
        ],
        "rumus": [
          {
            "label": "Gradien",
            "teks": "m = (y₂ − y₁) ÷ (x₂ − x₁)   ·   y = mx + c"
          },
          {
            "label": "Pythagoras",
            "teks": "c² = a² + b²   ·   a² = c² − b²"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menyelesaikan SPLDV Metode Gabungan",
        "isi": [
          "Selesaikan sistem dua persamaan linear berikut untuk menemukan nilai x dan y."
        ],
        "poin": [
          "Pilih variabel dengan koefisien paling sederhana untuk dieliminasi lebih dahulu."
        ],
        "contohAnalog": {
          "tanya": "Tentukan nilai x dan y yang memenuhi: 2x + y = 13 dan x − y = 2.",
          "langkah": [
            "Karena koefisien y sudah berlawanan (+1 dan −1), jumlahkan kedua persamaan: (2x + x) + (y − y) = 13 + 2 → 3x = 15.",
            "Selesaikan x: x = 15 ÷ 3 = 5.",
            "Substitusi x = 5 ke persamaan kedua: 5 − y = 2 → y = 3.",
            "Cek ke persamaan pertama: 2(5) + 3 = 13 (benar)."
          ],
          "hasil": "Penyelesaiannya adalah x = 5 dan y = 3."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Tentukan Sisi Miring Sebelum Menghitung Pythagoras",
        "isi": [
          "Kesalahan tersering adalah selalu menjumlahkan kuadrat kedua angka yang diketahui."
        ],
        "poin": [
          "Sisi miring (c) selalu menghadap sudut 90° dan merupakan sisi TERPANJANG.",
          "Jika sisi miring sudah diketahui dan kita mencari sisi tegak, gunakan PENGURANGAN: a = √(c² − b²)."
        ]
      }
    ],
    "ringkasCepat": [
      "Pada y = mx + c, m adalah gradien dan c adalah titik potong sumbu-y.",
      "SPLDV paling cepat diselesaikan dengan eliminasi satu variabel lalu substitusi balik.",
      "Pythagoras: c² = a² + b² (c adalah sisi miring terpanjang di depan sudut 90°)."
    ]
  },
  "mat-10-kuadrat-kesebangunan-tka": {
    "id": "mat-10-kuadrat-kesebangunan-tka",
    "mapel": "matematika",
    "kelas": [
      9
    ],
    "judul": "Persamaan Kuadrat, Kesebangunan & Statistika TKA",
    "durasiMenit": 9,
    "babRef": {
      "mapel": "matematika",
      "index": 10
    },
    "labRef": "smp-statistik",
    "keywords": [
      "persamaan kuadrat",
      "pemfaktoran",
      "diskriminan",
      "rumus abc",
      "kesebangunan",
      "kongruen",
      "statistika",
      "kuartil"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Akar Persamaan Kuadrat, Bangun Sebangun, dan Analisis Data",
        "isi": [
          "Persamaan kuadrat ax² + bx + c = 0 (a ≠ 0) dapat diselesaikan dengan pemfaktoran, melengkapkan kuadrat, atau rumus kuadrat (ABC). Nilai diskriminan D = b² − 4ac menentukan banyaknya akar real.",
          "Dua bangun dikatakan sebangun jika sudut-sudut bersesuaian sama besar dan perbandingan sisi-sisi bersesuaian senilai; jika bentuk dan ukurannya sama persis disebut kongruen."
        ],
        "poin": [
          "D > 0: dua akar real berbeda · D = 0: satu akar real kembar · D < 0: tidak punya akar real.",
          "Hubungan akar x₁ dan x₂: x₁ + x₂ = −b/a dan x₁ × x₂ = c/a.",
          "Pada kesebangunan, susun perbandingan sisi bersesuaian dari bangun kecil ke bangun besar secara konsisten."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Kuadrat (ABC), Diskriminan, dan Proporsi Sebangun",
        "isi": [
          "Gunakan pemfaktoran jika c mudah dipecah; gunakan rumus ABC jika angka tidak bulat."
        ],
        "poin": [
          "Rumus ABC: x₁,₂ = (−b ± √(b² − 4ac)) ÷ (2a).",
          "Kesebangunan segitiga sejajar alas: a / (a + b) = c / d.",
          "Jangkauan data = x_maks − x_min; rata-rata gabungan = (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂)."
        ],
        "rumus": [
          {
            "label": "Diskriminan & ABC",
            "teks": "D = b² − 4ac   ·   x = (−b ± √D) ÷ (2a)"
          },
          {
            "label": "Kesebangunan",
            "teks": "sisi₁ / sisi₁’ = sisi₂ / sisi₂’ = k (faktor skala)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Kesebangunan pada Pengukuran Tinggi Pohon",
        "isi": [
          "Gunakan bayangan benda pada waktu yang sama karena membentuk dua segitiga siku-siku sebangun."
        ],
        "poin": [
          "Pastikan satuan tinggi dan panjang bayangan semuanya sama (meter atau cm)."
        ],
        "contohAnalog": {
          "tanya": "Sebuah tongkat setinggi 1,5 m menghasilkan bayangan 2 m. Pada saat yang sama, bayangan tiang bendera panjangnya 10 m. Berapa tinggi tiang bendera?",
          "langkah": [
            "Susun perbandingan seletak: (Tinggi tiang) / (Tinggi tongkat) = (Bayangan tiang) / (Bayangan tongkat).",
            "Masukkan nilai: t / 1,5 = 10 / 2.",
            "Sederhanakan ruas kanan: t / 1,5 = 5 → t = 5 × 1,5 = 7,5 m."
          ],
          "hasil": "Tinggi tiang bendera adalah 7,5 m."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jebakan Tanda dan Sisi Bersesuaian",
        "isi": [
          "Periksa dua hal ini pada soal kelas 9."
        ],
        "poin": [
          "Pada pemfaktoran (x − 4)(x + 2) = 0, akarnya adalah x = 4 atau x = −2 (tandanya berlawanan dari angka dalam kurung!).",
          "Pada kesebangunan segitiga bertumpuk, panjang sisi segitiga besar adalah jumlah potongan atas + bawah (a + b), bukan hanya potongan bawah (b)."
        ]
      }
    ],
    "ringkasCepat": [
      "Gunakan D = b² − 4ac untuk mengecek jenis akar dan x₁ + x₂ = −b/a, x₁·x₂ = c/a.",
      "Bangun sebangun memiliki sudut bersesuaian sama dan perbandingan sisi bersesuaian tetap.",
      "Pada rata-rata gabungan, kalikan tiap rata-rata dengan banyaknya data kelompoknya terlebih dahulu."
    ]
  },
  "mat-11-bangun-pola-waktu-dasar": {
    "id": "mat-11-bangun-pola-waktu-dasar",
    "mapel": "matematika",
    "kelas": [
      1,
      2
    ],
    "judul": "Bangun Datar, Pola & Waktu Dasar",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 11
    },
    "labRef": "paud-bentuk",
    "keywords": [
      "lingkaran",
      "segitiga",
      "segiempat",
      "pola gambar",
      "jam analog",
      "jarum pendek",
      "jarum panjang",
      "nama hari"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Mengenali Bentuk, Pola Berulang, dan Membaca Jam",
        "isi": [
          "Benda di sekitar kita meniru bentuk bangun datar dasar: jam dinding bundar berbentuk lingkaran, potongan rambu berbentuk segitiga, dan buku tulis berbentuk segiempat.",
          "Pola adalah susunan bentuk, warna, atau bilangan yang berulang secara teratur sehingga kita dapat menebak urutan berikutnya."
        ],
        "poin": [
          "Lingkaran: 1 sisi lengkung, 0 sudut · Segitiga: 3 sisi, 3 sudut · Segiempat: 4 sisi, 4 sudut.",
          "Jam analog: jarum pendek menunjuk jam, jarum panjang menunjuk menit (di angka 12 = tepat, di angka 6 = setengah / lewat 30 menit).",
          "Urutan 7 hari: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu."
        ]
      },
      {
        "id": "rumus",
        "judul": "Trik Cepat Membaca Pola dan Jam Tepat",
        "isi": [
          "Lingkari satu kelompok pola terkecil yang berulang terus-menerus."
        ],
        "poin": [
          "Pola AB: A–B–A–B–... (setelah B pasti A).",
          "Pola ABC: A–B–C–A–B–C–... (berulang setiap 3 keping).",
          "Jarum panjang di angka 12 + jarum pendek di angka n → pukul n tepat (n.00)."
        ],
        "rumus": [
          {
            "label": "Membaca jam",
            "teks": "Jarum panjang di 12 → :00 (tepat) · Jarum panjang di 6 → :30 (setengah)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Melanjutkan Pola Bentuk",
        "isi": [
          "Temukan keping berikutnya dari deretan manik-manik warna berikut."
        ],
        "poin": [
          "Tandai batas kelompok berulang setiap 3 warna."
        ],
        "contohAnalog": {
          "tanya": "Perhatikan pola: Bulat − Kotak − Segitiga − Bulat − Kotak − Segitiga − Bulat − .... Bentuk apakah selanjutnya?",
          "langkah": [
            "Kelompokkan bagian yang berulang: [Bulat, Kotak, Segitiga].",
            "Lihat bentuk terakhir yang tertulis: \"Bulat\" (urutan ke-1 dalam kelompok baru).",
            "Urutan ke-2 setelah Bulat adalah \"Kotak\"."
          ],
          "hasil": "Bentuk selanjutnya adalah Kotak."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Tertukar Jarum Pendek dan Jarum Panjang",
        "isi": [
          "Ukuran jarum jam menentukan apakah kita membaca jam atau menit."
        ],
        "poin": [
          "Jarum PENDEK selalu menunjukkan JAM.",
          "Jarum PANJANG menunjukkan MENIT.",
          "Persegi dan persegi panjang sama-sama segiempat, bedanya keempat sisi persegi sama panjang."
        ]
      }
    ],
    "ringkasCepat": [
      "Segitiga bersisi 3, segiempat bersisi 4, dan lingkaran bersisi lengkung tanpa sudut.",
      "Temukan unit pola berulang untuk menebak keping berikutnya dengan tepat.",
      "Jarum pendek menunjuk jam, sedangkan jarum panjang di angka 12 berarti pukul tepat."
    ]
  },
  "mat-12-berhitung-10": {
    "id": "mat-12-berhitung-10",
    "mapel": "matematika",
    "kelas": [
      1
    ],
    "judul": "Berhitung sampai 10",
    "durasiMenit": 5,
    "babRef": {
      "mapel": "matematika",
      "index": 12
    },
    "labRef": "paud-hitung",
    "keywords": [
      "berhitung",
      "bilangan 1 sampai 10",
      "lebih banyak",
      "lebih sedikit",
      "pasangan bilangan",
      "menghitung benda"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Menghitung Benda Satu per Satu Secara Urut",
        "isi": [
          "Setiap angka 1 sampai 10 mewakili banyaknya benda yang nyata. Saat menghitung, tunjuk setiap benda tepat satu kali agar tidak ada yang terlewat atau terhitung dua kali.",
          "Kita juga dapat menguraikan angka 10 menjadi pasangan bilangan (sahabat 10), misalnya 6 dan 4 atau 7 dan 3."
        ],
        "poin": [
          "Urutan maju: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.",
          "Urutan mundur: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0.",
          "Angka terakhir yang disebut saat menunjuk benda terakhir adalah jumlah seluruh benda tersebut."
        ]
      },
      {
        "id": "rumus",
        "judul": "Sahabat 10 (Pasangan Penjumlahan = 10)",
        "isi": [
          "Mengingat pasangan bilangan yang berjumlah 10 mempercepat semua hitungan kelas 1 dan 2."
        ],
        "poin": [
          "1 + 9 = 10 · 2 + 8 = 10 · 3 + 7 = 10 · 4 + 6 = 10 · 5 + 5 = 10."
        ],
        "rumus": [
          {
            "label": "Menggabung",
            "teks": "Kelompok A + Kelompok B = Jumlah Seluruh Benda"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menggabungkan Dua Kelompok Benda",
        "isi": [
          "Hitung jumlah seluruh kelereng dengan cara hitung lanjut dari angka terbesar."
        ],
        "poin": [
          "Simpan angka yang lebih besar di kepala, lalu hitung maju menggunakan jari."
        ],
        "contohAnalog": {
          "tanya": "Di dalam toples ada 6 kelereng hijau, lalu dimasukkan lagi 3 kelereng putih. Berapa jumlah kelereng sekarang?",
          "langkah": [
            "Mulai dari angka yang lebih besar, yaitu 6.",
            "Hitung maju 3 langkah: 7, 8, 9.",
            "Angka terakhir yang disebut adalah 9."
          ],
          "hasil": "Jumlah kelereng seluruhnya adalah 9 butir."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Agar Hitungan Tidak Melompat",
        "isi": [
          "Beri tanda titik kecil atau geser benda yang sudah dihitung ke sisi lain."
        ],
        "poin": [
          "Jangan mulai menghitung dari 0 saat membilang benda pertama; benda pertama adalah 1.",
          "Angka 0 berarti tidak ada benda sama sekali (kosong)."
        ]
      }
    ],
    "ringkasCepat": [
      "Tunjuk setiap benda tepat satu kali secara urut mulai dari 1.",
      "Hafalkan sahabat 10: (1,9), (2,8), (3,7), (4,6), dan (5,5).",
      "Hitung lanjut dari bilangan terbesar membuat penjumlahan jauh lebih cepat."
    ]
  },
  "mat-13-puluhan-satuan": {
    "id": "mat-13-puluhan-satuan",
    "mapel": "matematika",
    "kelas": [
      2
    ],
    "judul": "Puluhan dan Satuan",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 13
    },
    "labRef": "sd-nilai",
    "keywords": [
      "puluhan",
      "satuan",
      "mengelompokkan sepuluh",
      "bilangan dua angka",
      "bentuk panjang"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Mengikat Sepuluh Satuan Menjadi Satu Puluhan",
        "isi": [
          "Setiap kumpulan 10 benda dapat diikat menjadi 1 puluhan. Bilangan dua angka tersusun dari angka puluhan di kiri dan angka satuan di kanan.",
          "Dengan mengelompokkan per 10, kita tidak perlu menghitung puluhan benda satu per satu dari awal."
        ],
        "poin": [
          "10 satuan = 1 puluhan (10).",
          "Pada bilangan 57: angka 5 adalah puluhan (50) dan angka 7 adalah satuan (7).",
          "Jika satuan mencapai 10 atau lebih, tukar 10 satuan menjadi 1 puluhan baru."
        ]
      },
      {
        "id": "rumus",
        "judul": "Mengurai dan Menyusun Puluhan–Satuan",
        "isi": [
          "Pisahkan bilangan menjadi bagian puluhan dan satuan agar mudah dijumlahkan."
        ],
        "poin": [
          "Bilangan = (puluhan × 10) + satuan.",
          "Contoh: 6 puluhan + 8 satuan = 60 + 8 = 68."
        ],
        "rumus": [
          {
            "label": "Struktur 2 angka",
            "teks": "ab = a puluhan + b satuan = (a × 10) + b"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menentukan Puluhan dan Satuan",
        "isi": [
          "Kelompokkan pensil warna dalam ikatan isi 10 batang."
        ],
        "poin": [
          "Digit kiri menyatakan banyak ikatan penuh isi 10."
        ],
        "contohAnalog": {
          "tanya": "Ada 74 batang lidi yang diikat setiap 10 batang. Berapa ikat puluhan penuh dan berapa batang lidi sisanya?",
          "langkah": [
            "Uraikan 74 menjadi 70 + 4.",
            "70 lidi membentuk 7 ikat puluhan (7 × 10).",
            "Sisa 4 lidi berada di tempat satuan."
          ],
          "hasil": "Terbentuk 7 puluhan (7 ikat penuh) dan 4 satuan (4 lidi sisa)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Tertukar Posisi Kiri dan Kanan",
        "isi": [
          "Bilangan 38 berbeda jauh dengan 83 meskipun angkanya sama."
        ],
        "poin": [
          "38 = 3 puluhan + 8 satuan, sedangkan 83 = 8 puluhan + 3 satuan.",
          "Jika tidak ada sisa satuan, tetap tulis angka 0 di kanan (misalnya 5 puluhan = 50, bukan 5)."
        ]
      }
    ],
    "ringkasCepat": [
      "10 satuan = 1 puluhan.",
      "Pada bilangan dua angka, digit kiri adalah puluhan dan digit kanan adalah satuan.",
      "Selalu tulis 0 di tempat satuan jika bilangannya puluhan pas (seperti 40, 70)."
    ]
  },
  "mat-14-perkalian-penjumlahan": {
    "id": "mat-14-perkalian-penjumlahan",
    "mapel": "matematika",
    "kelas": [
      3
    ],
    "judul": "Perkalian sebagai Penjumlahan Berulang",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 14
    },
    "labRef": "paud-hitung",
    "keywords": [
      "perkalian",
      "penjumlahan berulang",
      "kelompok sama",
      "komutatif",
      "tabel perkalian"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Makna Perkalian dari Kelompok Sama Banyak",
        "isi": [
          "Perkalian adalah cara singkat menuliskan penjumlahan berulang dari bilangan yang sama besar.",
          "Bentuk a × b berarti ada a kelompok yang masing-masing berisi b benda (b + b + ... sebanyak a kali)."
        ],
        "poin": [
          "Sifat pertukaran (komutatif): hasil a × b sama dengan b × a (misalnya 4 × 6 = 6 × 4 = 24).",
          "Setiap bilangan dikali 1 hasilnya tetap bilangan itu sendiri (a × 1 = a).",
          "Setiap bilangan dikali 0 hasilnya selalu 0 (a × 0 = 0)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Mengubah Penjumlahan Berulang ke Perkalian",
        "isi": [
          "Hitung dulu ADA BERAPA kelompok, lalu kalikan dengan ISI tiap kelompok."
        ],
        "poin": [
          "7 + 7 + 7 + 7 = 4 × 7 = 28 (ada 4 kali bilangan 7).",
          "Pecah perkalian besar menjadi bagian mudah: 6 × 7 = (5 × 7) + (1 × 7) = 35 + 7 = 42."
        ],
        "rumus": [
          {
            "label": "Arti a × b",
            "teks": "a × b = b + b + ... + b  (sebanyak a suku)"
          },
          {
            "label": "Sifat khusus",
            "teks": "a × 1 = a   ·   a × 0 = 0   ·   a × b = b × a"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Soal Cerita Perkalian",
        "isi": [
          "Tentukan banyak kelompok dan isi setiap kelompok dari cerita berikut."
        ],
        "poin": [
          "Tulis kalimat perkalian lalu hitung dengan penjumlahan berulang atau tabel."
        ],
        "contohAnalog": {
          "tanya": "Di rak perpustakaan ada 5 keranjang buku. Setiap keranjang berisi 6 buku dongeng. Berapa jumlah seluruh buku dongeng?",
          "langkah": [
            "Kenali banyak kelompok: 5 keranjang.",
            "Kenali isi tiap kelompok: 6 buku.",
            "Tulis perkaliannya: 5 × 6 = 6 + 6 + 6 + 6 + 6 = 30."
          ],
          "hasil": "Jumlah seluruh buku dongeng adalah 30 buku."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Perkalian dengan Penjumlahan Biasa",
        "isi": [
          "Banyak siswa terburu-buru menjumlahkan 5 + 6 = 11 saat soal meminta 5 kelompok berisi 6."
        ],
        "poin": [
          "Kata \"masing-masing\", \"setiap kotak berisi\", atau \"tiap baris ada\" adalah petunjuk kuat operasi perkalian.",
          "Hasil 8 × 0 adalah 0 (bukan 8!)."
        ]
      }
    ],
    "ringkasCepat": [
      "Perkalian a × b berarti menjumlahkan bilangan b sebanyak a kali.",
      "Hasil perkalian bersifat komutatif (a × b = b × a), dikali 1 tetap, dikali 0 menjadi 0.",
      "Kata \"masing-masing\" atau \"setiap wadah berisi\" biasanya mengarah ke perkalian."
    ]
  },
  "mat-15-keliling-luas": {
    "id": "mat-15-keliling-luas",
    "mapel": "matematika",
    "kelas": [
      4
    ],
    "judul": "Keliling dan Luas Bangun Persegi & Persegi Panjang",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 15
    },
    "labRef": "sd-datar",
    "keywords": [
      "keliling persegi",
      "luas persegi",
      "keliling persegi panjang",
      "luas persegi panjang",
      "sisi",
      "petak satuan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Pagar di Tepi (Keliling) vs Ubin di Dalam (Luas)",
        "isi": [
          "Bayangkan sebuah kebun: panjang pagar yang mengelilingi tepinya adalah KELILING, sedangkan banyaknya ubin persegi yang menutupi seluruh tanah di dalamnya adalah LUAS.",
          "Memahami analogi pagar dan ubin membuatmu tidak pernah tertukar antara rumus keliling dan luas."
        ],
        "poin": [
          "Persegi punya 4 sisi sama panjang (s).",
          "Persegi panjang punya 2 sisi panjang (p) dan 2 sisi lebar (l).",
          "Satuan keliling: cm atau m; satuan luas memakai pangkat dua: cm² atau m²."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Maju dan Rumus Balik Mencari Sisi",
        "isi": [
          "Gunakan rumus balik saat keliling atau luas sudah diketahui dan kita mencari panjang sisi."
        ],
        "poin": [
          "Persegi: K = 4 × s → s = K ÷ 4; L = s × s → s = √L.",
          "Persegi panjang: K = 2 × (p + l) → p + l = K ÷ 2; L = p × l → l = L ÷ p."
        ],
        "rumus": [
          {
            "label": "Persegi",
            "teks": "K = 4 × s   ·   L = s × s"
          },
          {
            "label": "Persegi panjang",
            "teks": "K = 2 × (p + l)   ·   L = p × l"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mencari Lebar dari Keliling Persegi Panjang",
        "isi": [
          "Hitung lebar lapangan mini jika keliling dan panjangnya sudah diketahui."
        ],
        "poin": [
          "Bagi dua keliling terlebih dahulu untuk mendapatkan jumlah (p + l)."
        ],
        "contohAnalog": {
          "tanya": "Keliling sebuah papan tulis persegi panjang adalah 46 dm. Jika panjangnya 15 dm, berapakah lebarnya?",
          "langkah": [
            "Gunakan hubungan setengah keliling: p + l = K ÷ 2 = 46 ÷ 2 = 23 dm.",
            "Kurangkan dengan panjang: l = 23 − 15 = 8 dm.",
            "Cek ulang: 2 × (15 + 8) = 2 × 23 = 46 dm (cocok)."
          ],
          "hasil": "Lebar papan tulis tersebut adalah 8 dm."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Kesalahan yang Sering Terjadi",
        "isi": [
          "Jangan lupa angka 2 pada keliling persegi panjang!"
        ],
        "poin": [
          "K = p + l hanyalah SETENGAH keliling; keliling penuh harus dikalikan 2.",
          "Pastikan panjang dan lebar memakai satuan sama (jika satu dalam m dan satu dalam cm, samakan dulu)."
        ]
      }
    ],
    "ringkasCepat": [
      "Keliling = panjang tepi luar (cm/m); Luas = isi bidang dalam (cm²/m²).",
      "Persegi: K = 4 × s, L = s × s; Persegi panjang: K = 2 × (p + l), L = p × l.",
      "Untuk mencari lebar dari keliling persegi panjang, bagi keliling dengan 2 lalu kurangi panjang."
    ]
  },
  "mat-16-pecahan-senilai": {
    "id": "mat-16-pecahan-senilai",
    "mapel": "matematika",
    "kelas": [
      5
    ],
    "judul": "Pecahan Senilai dan Penyederhanaan",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 16
    },
    "labRef": "sd-pecahan",
    "keywords": [
      "pecahan senilai",
      "menyederhanakan",
      "pembilang",
      "penyebut",
      "fpb pecahan",
      "kali silang"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Bagian Sama Besar dengan Nama Pecahan Berbeda",
        "isi": [
          "Dua pecahan disebut senilai apabila menunjukkan bagian yang sama besar dari satu benda utuh, misalnya 2/3 sama besar dengan 4/6 dan 6/9.",
          "Menyederhanakan pecahan berarti mencari pecahan senilai dengan angka pembilang dan penyebut sekecil mungkin."
        ],
        "poin": [
          "Kalikan pembilang dan penyebut dengan bilangan sama (> 1) untuk memperluas pecahan senilai.",
          "Bagi pembilang dan penyebut dengan FPB keduanya untuk mendapatkan bentuk paling sederhana.",
          "Uji cepat senilai: a/b = c/d jika dan hanya jika a × d = b × c (perkalian silang sama)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Aturan Pecahan Senilai & Uji Silang",
        "isi": [
          "Pengali atau pembagi pada pembilang dan penyebut WAJIB bilangan yang sama dan tidak nol."
        ],
        "poin": [
          "a/b = (a × k) / (b × k) untuk k ≠ 0.",
          "a/b = (a ÷ k) / (b ÷ k) untuk k faktor persekutuan a dan b."
        ],
        "rumus": [
          {
            "label": "Senilai",
            "teks": "a/b = (a × k)/(b × k)   ·   Uji: a × d = b × c"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menyederhanakan Pecahan ke Bentuk Paling Sederhana",
        "isi": [
          "Sederhanakan pecahan 18/24 hingga pembilang dan penyebut tidak punya faktor sama lagi selain 1."
        ],
        "poin": [
          "Cari FPB dari pembilang dan penyebutnya."
        ],
        "contohAnalog": {
          "tanya": "Tentukan bentuk paling sederhana dari pecahan 18/24.",
          "langkah": [
            "Cari FPB dari 18 dan 24: faktor persekutuan terbesarnya adalah 6.",
            "Bagi pembilang dan penyebut dengan 6: (18 ÷ 6) / (24 ÷ 6) = 3/4.",
            "Cek: FPB dari 3 dan 4 adalah 1, berarti sudah paling sederhana."
          ],
          "hasil": "Bentuk paling sederhana dari 18/24 adalah 3/4."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Tidak Boleh Menambah/Mengurang Pembilang dan Penyebut!",
        "isi": [
          "Pecahan senilai HANYA berlaku untuk perkalian dan pembagian, BUKAN penjumlahan."
        ],
        "poin": [
          "2/3 ≠ (2+2)/(3+2) = 4/5! Penambahan angka yang sama mengubah nilai pecahan.",
          "Pastikan hasil penyederhanaan sudah benar-benar tidak bisa dibagi lagi (misalnya 6/8 masih bisa dibagi 2 menjadi 3/4)."
        ]
      }
    ],
    "ringkasCepat": [
      "Pecahan senilai dibuat dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan sama (≠ 0).",
      "Bentuk paling sederhana diperoleh dengan membagi pembilang dan penyebut oleh FPB-nya.",
      "Gunakan perkalian silang (a × d = b × c) untuk mengecek apakah dua pecahan senilai."
    ]
  },
  "mat-17-ratarata-median": {
    "id": "mat-17-ratarata-median",
    "mapel": "matematika",
    "kelas": [
      6
    ],
    "judul": "Rata-Rata (Mean) dan Median Data",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 17
    },
    "labRef": "smp-statistik",
    "keywords": [
      "rata-rata",
      "mean",
      "median",
      "nilai tengah",
      "urutkan data",
      "data genap",
      "data ganjil"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Ukuran Pemusatan Data untuk Memahami Sekumpulan Nilai",
        "isi": [
          "Rata-rata (mean) meratakan seluruh nilai data sehingga tiap data seolah-olah bernilai sama besar.",
          "Median adalah nilai yang berada tepat di tengah setelah seluruh data diurutkan dari terkecil hingga terbesar."
        ],
        "poin": [
          "Mean sangat dipengaruhi oleh satu nilai yang terlalu besar atau terlalu kecil (pencilan).",
          "Median lebih stabil karena hanya melihat posisi tengah setelah data diurutkan.",
          "Untuk jumlah data ganjil (n), median adalah data ke-(n + 1) ÷ 2; untuk n genap, median = rata-rata data ke-(n/2) dan ke-(n/2 + 1)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Mean, Jumlah Data, dan Median",
        "isi": [
          "Ingat juga rumus balik mencari jumlah nilai ketika mean sudah diketahui."
        ],
        "poin": [
          "Mean = Jumlah seluruh nilai ÷ Banyak data.",
          "Jumlah seluruh nilai = Mean × Banyak data."
        ],
        "rumus": [
          {
            "label": "Mean",
            "teks": "x̄ = (x₁ + x₂ + ... + xₙ) ÷ n"
          },
          {
            "label": "Median genap",
            "teks": "Me = (data tengah ke-1 + data tengah ke-2) ÷ 2"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mencari Median pada Data Genap Acak",
        "isi": [
          "Urutkan dahulu data hasil lemparan sebelum mengambil dua nilai tengahnya."
        ],
        "poin": [
          "Tulis ulang semua angka termasuk yang muncul berulang."
        ],
        "contohAnalog": {
          "tanya": "Tentukan median dari data nilai ulangan berikut: 7, 9, 6, 8, 9, 7.",
          "langkah": [
            "Urutkan data dari terkecil ke terbesar: 6, 7, 7, 8, 9, 9.",
            "Hitung banyaknya data: n = 6 (genap), jadi ambil data ke-3 dan ke-4, yaitu 7 dan 8.",
            "Hitung rata-rata keduanya: (7 + 8) ÷ 2 = 15 ÷ 2 = 7,5."
          ],
          "hasil": "Median data tersebut adalah 7,5."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Langsung Ambil Angka Tengah Sebelum Diurutkan",
        "isi": [
          "Mengambil angka tengah dari data yang masih acak adalah kesalahan paling umum pada soal median."
        ],
        "poin": [
          "Selalu hitung ulang jumlah angka sebelum dan sesudah mengurutkan agar tidak ada data yang tertinggal.",
          "Jika data disajikan dalam tabel frekuensi, kalikan setiap nilai dengan frekuensinya saat menghitung jumlah nilai."
        ]
      }
    ],
    "ringkasCepat": [
      "Mean = jumlah semua nilai ÷ banyaknya data.",
      "Median selalu dicari SETELAH data diurutkan dari terkecil ke terbesar.",
      "Jika banyak data genap, median adalah rata-rata dari dua nilai tengah."
    ]
  },
  "mat-18-plsv": {
    "id": "mat-18-plsv",
    "mapel": "matematika",
    "kelas": [
      7
    ],
    "judul": "Persamaan Linear Satu Variabel (PLSV)",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "matematika",
      "index": 18
    },
    "labRef": "smp-aljabar",
    "keywords": [
      "plsv",
      "persamaan linear",
      "satu variabel",
      "kedua ruas",
      "ekuivalen",
      "penyelesaian x",
      "timbangan persamaan"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Menjaga Keseimbangan Kedua Ruas Persamaan",
        "isi": [
          "Persamaan Linear Satu Variabel (PLSV) memiliki satu variabel berpangkat 1 dan tanda sama dengan (=), misalnya ax + b = c.",
          "Bayangkan PLSV seperti timbangan setimbang: operasi apa pun yang dilakukan pada ruas kiri WAJIB dilakukan sama persis pada ruas kanan agar keseimbangan tetap terjaga."
        ],
        "poin": [
          "Tujuan utama adalah menyisakan variabel x seorang diri di satu ruas (x = ...).",
          "Tambah/kurang kedua ruas dengan konstanta lawan untuk mengelompokkan angka di satu sisi.",
          "Bagi kedua ruas dengan koefisien variabel (≠ 0) pada langkah terakhir."
        ]
      },
      {
        "id": "rumus",
        "judul": "Langkah Sistematis Menyelesaikan ax + b = c",
        "isi": [
          "Kerjakan pemisahan konstanta lebih dahulu sebelum membagi koefisien x."
        ],
        "poin": [
          "Langkah 1: Kurangi b di kedua ruas → ax = c − b.",
          "Langkah 2: Bagi kedua ruas dengan a → x = (c − b) ÷ a.",
          "Langkah 3: Substitusi balik nilai x ke persamaan awal untuk memastikan ruas kiri = ruas kanan."
        ],
        "rumus": [
          {
            "label": "Bentuk baku",
            "teks": "ax + b = c  →  ax = c − b  →  x = (c − b) ÷ a  (a ≠ 0)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menyelesaikan PLSV dengan Variabel di Kedua Ruas",
        "isi": [
          "Kumpulkan suku bervariabel di ruas kiri dan konstanta di ruas kanan."
        ],
        "poin": [
          "Selalu uji jawaban akhir ke persamaan semula."
        ],
        "contohAnalog": {
          "tanya": "Tentukan nilai m yang memenuhi persamaan 5m − 7 = 2m + 14.",
          "langkah": [
            "Kurangi 2m pada kedua ruas: (5m − 2m) − 7 = 14 → 3m − 7 = 14.",
            "Tambahkan 7 pada kedua ruas: 3m = 14 + 7 → 3m = 21.",
            "Bagi kedua ruas dengan 3: m = 21 ÷ 3 = 7.",
            "Uji balik: kiri = 5(7) − 7 = 28; kanan = 2(7) + 14 = 28 (cocok)."
          ],
          "hasil": "Penyelesaian persamaan adalah m = 7."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Perubahan Tanda Saat Memindahkan Suku",
        "isi": [
          "Saat konstanta atau suku berpindah ruas, operasinya berubah menjadi lawannya (+ ↔ −, × ↔ ÷)."
        ],
        "poin": [
          "Pada −4x = 20, bagi kedua ruas dengan −4 sehingga x = −5 (jangan hilangkan tanda negatifnya!).",
          "Pada pertidaksamaan linear (PtLSV), membagi atau mengalikan dengan bilangan NEGATIF akan MEMBALIK tanda ketidaksamaan (≥ menjadi ≤)."
        ]
      }
    ],
    "ringkasCepat": [
      "PLSV tetap setara selama kedua ruas dikenai operasi hitung yang sama.",
      "Kelompokkan suku bervariabel di satu ruas dan konstanta di ruas lain, lalu bagi dengan koefisiennya.",
      "Selalu substitusi balik jawaban akhir ke persamaan awal untuk memastikan kebenarannya."
    ]
  },
  "mat-19-pythagoras": {
    "id": "mat-19-pythagoras",
    "mapel": "matematika",
    "kelas": [
      8
    ],
    "judul": "Teorema Pythagoras",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "matematika",
      "index": 19
    },
    "labRef": "smp-koordinat",
    "keywords": [
      "teorema pythagoras",
      "hipotenusa",
      "sisi miring",
      "segitiga siku-siku",
      "tripel pythagoras",
      "jarak dua titik"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Hubungan Kuadrat Tiga Sisi Segitiga Siku-Siku",
        "isi": [
          "Pada setiap segitiga siku-siku, luas persegi pada sisi miring (hipotenusa) sama dengan jumlah luas persegi pada kedua sisi penyikunya.",
          "Teorema Pythagoras juga digunakan untuk mengecek jenis segitiga (lancip, siku-siku, tumpul) serta menghitung jarak antara dua titik pada bidang Kartesius."
        ],
        "poin": [
          "Sisi miring c selalu terletak tepat di hadapan sudut 90° dan merupakan sisi terpanjang.",
          "Jika c² = a² + b² → segitiga siku-siku; c² < a² + b² → lancip; c² > a² + b² → tumpul.",
          "Segitiga siku-siku istimewa: sudut 45°–45°–90° bersisi 1 : 1 : √2; sudut 30°–60°–90° bersisi 1 : √3 : 2."
        ]
      },
      {
        "id": "rumus",
        "judul": "Tiga Bentuk Rumus Pythagoras & Jarak Titik",
        "isi": [
          "Pilih bentuk tambah untuk mencari sisi miring, dan bentuk kurang untuk mencari sisi penyiku."
        ],
        "poin": [
          "Mencari sisi miring: c = √(a² + b²).",
          "Mencari sisi penyiku: a = √(c² − b²) atau b = √(c² − a²).",
          "Jarak titik (x₁, y₁) ke (x₂, y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²)."
        ],
        "rumus": [
          {
            "label": "Pythagoras",
            "teks": "c = √(a² + b²)   ·   a = √(c² − b²)"
          },
          {
            "label": "Tripel inti",
            "teks": "(3,4,5) · (5,12,13) · (7,24,25) · (8,15,17)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mencari Tinggi Tangga pada Dinding",
        "isi": [
          "Hitung tinggi ujung tangga yang bersandar miring pada dinding tegak lurus lantai."
        ],
        "poin": [
          "Panjang tangga adalah sisi miring (c), bukan sisi tegak!"
        ],
        "contohAnalog": {
          "tanya": "Sebuah tangga sepanjang 13 m disandarkan pada tembok tegak. Jarak kaki tangga ke pangkal tembok adalah 5 m. Berapa tinggi ujung tangga dari lantai?",
          "langkah": [
            "Identifikasi sisi segitiga siku-siku: sisi miring c = 13 m, alas a = 5 m, tinggi b = ?.",
            "Gunakan bentuk pengurangan: b = √(c² − a²) = √(13² − 5²).",
            "Hitung: b = √(169 − 25) = √144 = 12 m."
          ],
          "hasil": "Tinggi ujung tangga dari lantai adalah 12 m."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Lupa Menarik Akar di Langkah Akhir",
        "isi": [
          "Banyak siswa berhenti di c² = 144 tanpa menarik akarnya menjadi 12."
        ],
        "poin": [
          "Periksa kembali apakah jawaban akhir sudah diakarkan dan masuk akal (sisi tegak harus < sisi miring).",
          "√(a² + b²) ≠ a + b! Hitung kuadrat masing-masing dulu baru dijumlahkan dan diakarkan."
        ]
      }
    ],
    "ringkasCepat": [
      "Pythagoras hanya berlaku pada segitiga siku-siku dengan c sebagai sisi miring terpanjang.",
      "Cari sisi miring pakai penjumlahan kuadrat; cari sisi penyiku pakai pengurangan kuadrat.",
      "Hafalkan tripel (3,4,5), (5,12,13), (8,15,17), (7,24,25) untuk berhitung cepat."
    ]
  },
  "mat-20-persamaan-kuadrat": {
    "id": "mat-20-persamaan-kuadrat",
    "mapel": "matematika",
    "kelas": [
      9
    ],
    "judul": "Persamaan Kuadrat",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "matematika",
      "index": 20
    },
    "labRef": "smp-aljabar",
    "keywords": [
      "persamaan kuadrat",
      "akar-akar",
      "pemfaktoran",
      "selisih kuadrat",
      "rumus kuadrat",
      "diskriminan",
      "parabola"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Bentuk Umum dan Cara Mencari Akar Persamaan Kuadrat",
        "isi": [
          "Persamaan kuadrat berbentuk ax² + bx + c = 0 dengan a ≠ 0. Nilai x yang membuat ruas kiri sama dengan 0 disebut akar-akar persamaan kuadrat.",
          "Jika bentuknya sederhana seperti x² + bx + c = 0, cari dua bilangan p dan q sedemikian hingga p + q = b dan p × q = c."
        ],
        "poin": [
          "Bentuk selisih kuadrat: x² − k² = (x − k)(x + k) = 0 → x = k atau x = −k.",
          "Bentuk tanpa konstanta (c = 0): ax² + bx = x(ax + b) = 0 → x = 0 atau x = −b/a.",
          "Jika sulit difaktorkan langsung, rumus kuadrat x = (−b ± √(b² − 4ac)) ÷ (2a) selalu bekerja."
        ]
      },
      {
        "id": "rumus",
        "judul": "Tiga Pola Pemfaktoran Cepat",
        "isi": [
          "Kenali polanya agar tidak membuang waktu menghitung rumus panjang."
        ],
        "poin": [
          "x² + (p + q)x + (p × q) = (x + p)(x + q).",
          "x² − k² = (x − k)(x + k).",
          "Menyusun persamaan kuadrat baru dari akar x₁ dan x₂: x² − (x₁ + x₂)x + (x₁ × x₂) = 0."
        ],
        "rumus": [
          {
            "label": "Pemfaktoran a=1",
            "teks": "x² + bx + c = (x + p)(x + q), dengan p + q = b dan p × q = c"
          },
          {
            "label": "Susun PK baru",
            "teks": "x² − (x₁ + x₂)x + (x₁ × x₂) = 0"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Pemfaktoran Persamaan Kuadrat",
        "isi": [
          "Cari akar-akar x² − 5x + 6 = 0 dengan menentukan dua bilangan p dan q."
        ],
        "poin": [
          "Karena c positif (+6) dan b negatif (−5), kedua bilangan p dan q sama-sama negatif."
        ],
        "contohAnalog": {
          "tanya": "Tentukan akar-akar persamaan kuadrat x² − 7x + 12 = 0.",
          "langkah": [
            "Cari dua bilangan yang hasil kalinya +12 dan jumlahnya −7: yaitu −3 dan −4.",
            "Tulis bentuk faktornya: (x − 3)(x − 4) = 0.",
            "Samakan tiap faktor dengan nol: x − 3 = 0 → x = 3, atau x − 4 = 0 → x = 4."
          ],
          "hasil": "Akar-akar persamaan kuadratnya adalah x₁ = 3 dan x₂ = 4."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Hilangkan Akar x = 0!",
        "isi": [
          "Pada persamaan seperti x² − 6x = 0, jangan membagi kedua ruas dengan x!"
        ],
        "poin": [
          "Membagi kedua ruas dengan x akan menghilangkan solusi x = 0; faktorkan menjadi x(x − 6) = 0 sehingga didapat x = 0 atau x = 6.",
          "Pastikan ruas kanan sudah menjadi 0 sebelum menentukan nilai a, b, dan c."
        ]
      }
    ],
    "ringkasCepat": [
      "Nolkan ruas kanan terlebih dahulu menjadi ax² + bx + c = 0 sebelum memfaktorkan.",
      "Untuk a = 1, cari p dan q dengan p + q = b dan p × q = c.",
      "Jangan membagi persamaan dengan variabel x agar akar x = 0 tidak hilang."
    ]
  },
  "mat-21-konkret-1-20": {
    "id": "mat-21-konkret-1-20",
    "mapel": "matematika",
    "kelas": [
      1,
      2
    ],
    "judul": "Penjumlahan & Pengurangan Konkret 1–20",
    "durasiMenit": 6,
    "babRef": {
      "mapel": "matematika",
      "index": 21
    },
    "labRef": "paud-hitung",
    "keywords": [
      "penjumlahan 1 sampai 20",
      "pengurangan 1 sampai 20",
      "melengkapi sepuluh",
      "hitung maju",
      "hitung mundur",
      "sisa benda"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Menambah dan Mengurangi Benda Sampai 20",
        "isi": [
          "Penjumlahan menggabungkan dua kelompok benda menjadi jumlah yang lebih banyak, sedangkan pengurangan mengambil sebagian benda dari kelompok awal untuk mengetahui sisanya.",
          "Untuk penjumlahan melewati angka 10 (seperti 8 + 5), strategi \"lengkapi menjadi 10\" membuat hitungan jauh lebih mudah di kepala."
        ],
        "poin": [
          "Hitung maju untuk penjumlahan; hitung mundur untuk pengurangan.",
          "Lengkapi 10: 8 + 5 = (8 + 2) + 3 = 10 + 3 = 13.",
          "Hubungan kebalikan: jika 9 + 6 = 15, maka 15 − 6 = 9 dan 15 − 9 = 6."
        ]
      },
      {
        "id": "rumus",
        "judul": "Strategi Lengkapi 10 dan Kurangi ke 10",
        "isi": [
          "Pecah angka kedua agar menyentuh angka 10 lebih dahulu."
        ],
        "poin": [
          "Tambah lewat 10: a + b → ambil bagian b agar a jadi 10, lalu tambah sisanya.",
          "Kurang lewat 10: 14 − 6 → kurangi 4 dulu jadi 10, lalu kurangi 2 sisanya → 8."
        ],
        "rumus": [
          {
            "label": "Lengkapi 10",
            "teks": "8 + 5 = (8 + 2) + 3 = 10 + 3 = 13"
          },
          {
            "label": "Turun ke 10",
            "teks": "14 − 6 = (14 − 4) − 2 = 10 − 2 = 8"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Pengurangan Lewat 10",
        "isi": [
          "Gunakan strategi turun ke 10 untuk menghitung sisa kue di piring."
        ],
        "poin": [
          "Pecah angka pengurang agar langkah pertama menghasilkan tepat 10."
        ],
        "contohAnalog": {
          "tanya": "Ibu menata 15 potong kue bolu, lalu 7 potong dimakan bersama keluarga. Berapa potong kue yang tersisa?",
          "langkah": [
            "Tuliskan operasi pengurangannya: 15 − 7.",
            "Pecah 7 menjadi 5 dan 2 agar 15 turun ke 10 lebih dahulu: 15 − 5 = 10.",
            "Kurangkan sisanya: 10 − 2 = 8."
          ],
          "hasil": "Sisa kue bolu adalah 8 potong."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Cek Kata Kunci Tambah vs Kurang",
        "isi": [
          "Baca soal cerita sampai tuntas agar tidak salah memilih tanda + atau −."
        ],
        "poin": [
          "Kata \"diberi lagi\", \"datang lagi\", atau \"seluruhnya\" → penjumlahan (+).",
          "Kata \"diberikan\", \"dimakan\", \"pecah\", atau \"sisa\" → pengurangan (−)."
        ]
      }
    ],
    "ringkasCepat": [
      "Gunakan strategi \"lengkapi 10\" untuk penjumlahan dan \"turun ke 10\" untuk pengurangan sampai 20.",
      "Penjumlahan dan pengurangan saling berkebalikan sehingga bisa dipakai mengecek jawaban.",
      "Perhatikan kata kunci \"seluruhnya\" (+) dan \"sisa\" (−) pada soal cerita."
    ]
  },
  "ipas-0-tata-surya-gerhana": {
    "id": "ipas-0-tata-surya-gerhana",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Bumi, Bulan, Tata Surya & Gerhana",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 0
    },
    "labRef": "sd-gerhana",
    "keywords": [
      "rotasi bumi",
      "revolusi bumi",
      "tata surya",
      "planet",
      "gerhana matahari",
      "gerhana bulan",
      "umbra",
      "penumbra"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Gerak Bumi, Susunan Planet, dan Terjadinya Gerhana",
        "isi": [
          "Bumi berputar pada porosnya (rotasi, ≈ 24 jam) sehingga terjadi siang dan malam, perbedaan zona waktu, serta gerak semu harian Matahari. Bumi juga mengelilingi Matahari (revolusi, ≈ 365¼ hari) yang memicu pergantian musim.",
          "Tata surya terdiri atas Matahari dan 8 planet berurutan dari terdekat: Merkurius, Venus, Bumi, Mars (planet dalam berbatu), lalu Jupiter, Saturnus, Uranus, Neptunus (planet luar raksasa gas/es)."
        ],
        "poin": [
          "Gerhana Matahari: posisi Matahari → Bulan → Bumi segaris (bayangan Bulan jatuh ke Bumi pada siang hari).",
          "Gerhana Bulan: posisi Matahari → Bumi → Bulan segaris (Bulan masuk bayangan Bumi pada malam bulan purnama).",
          "Umbra adalah bayangan inti gelap (gerhana total); penumbra adalah bayangan kabur (gerhana sebagian)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Pola Posisi Gerhana dan Pengelompokan Planet",
        "isi": [
          "Ingat benda yang berada di TENGAH untuk membedakan kedua jenis gerhana."
        ],
        "poin": [
          "Bulan di tengah → Gerhana Matahari (M–B–Bu).",
          "Bumi di tengah → Gerhana Bulan (M–Bu–B).",
          "Sabuk asteroid memisahkan planet dalam (Merkurius–Mars) dan planet luar (Jupiter–Neptunus)."
        ],
        "rumus": [
          {
            "label": "Gerhana Matahari",
            "teks": "Matahari — Bulan — Bumi  (fase Bulan Baru)"
          },
          {
            "label": "Gerhana Bulan",
            "teks": "Matahari — Bumi — Bulan  (fase Bulan Purnama)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Membedakan Akibat Rotasi dan Revolusi Bumi",
        "isi": [
          "Kelompokkan gejala alam berikut berdasarkan jenis gerak Bumi penyebabnya."
        ],
        "poin": [
          "Peristiwa harian (siang/malam, WIB–WITA–WIT) = rotasi; peristiwa tahunan (musim, rasi bintang berbeda) = revolusi."
        ],
        "contohAnalog": {
          "tanya": "Ketika di Surabaya (WIB) menunjukkan pukul 07.00, di Jayapura (WIT) sudah pukul 09.00. Peristiwa ini merupakan akibat dari gerakan apa?",
          "langkah": [
            "Amati jenis gejalanya: perbedaan waktu antardaerah di permukaan Bumi dalam siklus 24 jam.",
            "Ingat Bumi berotasi 360° dalam 24 jam (= 15° bujur setiap 1 jam) dari barat ke timur.",
            "Karena wilayah timur lebih dulu menghadap Matahari, perbedaan waktu WIB–WITA–WIT disebabkan oleh rotasi Bumi."
          ],
          "hasil": "Perbedaan waktu antardaerah disebabkan oleh rotasi Bumi pada porosnya."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Keselamatan Mengamati Gerhana & Fakta Planet",
        "isi": [
          "Jangan pernah menatap Gerhana Matahari secara langsung tanpa kacamata gerhana bersertifikat!"
        ],
        "poin": [
          "Planet terpanas di tata surya adalah Venus (karena efek rumah kaca atmosfer CO₂ tebal), bukan Merkurius.",
          "Bulan tidak memancarkan cahaya sendiri, melainkan memantulkan cahaya Matahari."
        ]
      }
    ],
    "ringkasCepat": [
      "Rotasi Bumi menyebabkan siang–malam dan zona waktu; revolusi Bumi menyebabkan pergantian musim.",
      "Gerhana Matahari: Bulan di tengah; Gerhana Bulan: Bumi di tengah.",
      "Urutan 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus."
    ]
  },
  "ipas-1-gizi-cerna-napas": {
    "id": "ipas-1-gizi-cerna-napas",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Makanan Bergizi, Pencernaan & Pernapasan",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "ipas",
      "index": 1
    },
    "labRef": "sd-cerna",
    "keywords": [
      "pencernaan",
      "mulut",
      "lambung",
      "usus halus",
      "usus besar",
      "pernapasan",
      "alveolus",
      "diafragma",
      "gizi seimbang"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Saluran Pencernaan, Pernapasan, dan Zat Gizi Dasar",
        "isi": [
          "Makanan diolah secara mekanis (dikunyah/diremas) dan kimiawi (dibantu enzim) agar sari makanan dapat diserap tubuh. Sementara itu, sistem pernapasan mengambil oksigen (O₂) dan mengeluarkan karbon dioksida (CO₂).",
          "Catatan edukatif umum: penjelasan gizi dan organ tubuh pada modul ini adalah pengetahuan dasar IPA untuk pelajar, bukan saran medis atau aturan diet pribadi."
        ],
        "poin": [
          "Urutan pencernaan: mulut → kerongkongan (gerak peristaltik) → lambung (asam lambung & enzim) → usus halus (penyerapan sari makanan) → usus besar (penyerapan air) → anus.",
          "Urutan pernapasan: hidung → faring → laring → trakea → bronkus → bronkiolus → alveolus (pertukaran O₂ dan CO₂).",
          "Zat gizi pokok: karbohidrat (sumber energi), protein (pembangun jaringan), lemak (cadangan energi), vitamin & mineral (pengatur), serta air."
        ]
      },
      {
        "id": "rumus",
        "judul": "Alur Pencernaan dan Pernapasan",
        "isi": [
          "Hafalkan urutan organ serta peran utama tiap titik kuncinya."
        ],
        "poin": [
          "Usus halus = penyerapan sari makanan; usus besar = penyerapan air & pembusukan sisa oleh bakteri baik.",
          "Pernapasan dada digerakkan otot antartulang rusuk; pernapasan perut digerakkan otot diafragma."
        ],
        "rumus": [
          {
            "label": "Pencernaan",
            "teks": "Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Anus"
          },
          {
            "label": "Pernapasan",
            "teks": "Hidung → Trakea → Bronkus → Bronkiolus → Alveolus (O₂ ↔ CO₂)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menentukan Fungsi Organ Pencernaan",
        "isi": [
          "Identifikasi organ yang berperan besar dalam penyerapan air dari sisa makanan."
        ],
        "poin": [
          "Bedakan tugas usus halus (sari makanan) dan usus besar (air)."
        ],
        "contohAnalog": {
          "tanya": "Setelah sari-sari makanan diserap, sisa makanan masuk ke organ yang menyerap kembali air sebelum dibuang. Organ apakah itu?",
          "langkah": [
            "Ingat alur pencernaan setelah usus halus: sisa makanan menuju usus besar.",
            "Di usus besar, air diserap kembali dan sisa makanan dipadatkan menjadi feses.",
            "Pastikan bukan lambung (mencerna dengan asam/enzim) dan bukan usus halus (menyerap sari makanan)."
          ],
          "hasil": "Usus besar."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Catatan Penting Organ & Kesehatan Umum",
        "isi": [
          "Jangan tertukar antara kerongkongan dan tenggorokan!"
        ],
        "poin": [
          "Kerongkongan (esofagus) = saluran MAKANAN menuju lambung; tenggorokan (trakea) = saluran UDARA menuju paru-paru.",
          "Untuk kebutuhan gizi khusus atau keluhan pencernaan/pernapasan, periksakan langsung ke tenaga kesehatan profesional."
        ]
      }
    ],
    "ringkasCepat": [
      "Pencernaan: mulut → kerongkongan → lambung → usus halus (serap sari) → usus besar (serap air) → anus.",
      "Pernapasan: hidung → trakea → bronkus → alveolus tempat pertukaran O₂ dan CO₂.",
      "Materi ini bersifat pengetahuan IPA umum dan bukan saran medis atau diet pribadi."
    ]
  },
  "ipas-2-gaya-energi-magnet": {
    "id": "ipas-2-gaya-energi-magnet",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Gaya, Gerak, Energi & Magnet",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 2
    },
    "labRef": "sd-magnet",
    "keywords": [
      "gaya gesek",
      "gaya gravitasi",
      "gaya pegas",
      "perubahan energi",
      "magnet",
      "kutub utara",
      "kutub selatan",
      "feromagnetik"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Pengaruh Gaya, Bentuk Energi, dan Sifat Magnet",
        "isi": [
          "Gaya berupa tarikan atau dorongan dapat mengubah kecepatan benda (diam jadi bergerak atau melambat), mengubah arah gerak, dan mengubah bentuk benda.",
          "Energi tidak dapat diciptakan atau dimusnahkan, melainkan berubah bentuk (misalnya listrik → panas pada setrika, atau listrik → gerak pada kipas angin). Magnet memiliki dua kutub (Utara dan Selatan) yang menarik benda feromagnetik seperti besi, baja, dan nikel."
        ],
        "poin": [
          "Gaya gesek selalu berlawanan dengan arah gerak benda: permukaan kasar memperbesar gesekan (sol sepatu agar tidak licin), permukaan halus memperkecil gesekan (pelumas rantai).",
          "Kutub magnet senama (U–U atau S–S) tolak-menolak; kutub tidak senama (U–S) tarik-menarik.",
          "Cara membuat magnet sederhana: digosok searah, induksi (didekatkan), dan elektromagnet (dialiri arus listrik searah)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Pola Interaksi Kutub & Transformasi Energi",
        "isi": [
          "Cek masukan energi dan hasil kerja utama alat untuk menentukan perubahan energinya."
        ],
        "poin": [
          "U ↔ S = tarik-menarik; U ↔ U atau S ↔ S = tolak-menolak.",
          "Panel surya: cahaya → listrik; blender: listrik → gerak; lampu LED: listrik → cahaya."
        ],
        "rumus": [
          {
            "label": "Kutub magnet",
            "teks": "Senama (U–U / S–S) → Tolak   ·   Berlawanan (U–S) → Tarik"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengidentifikasi Perubahan Energi Alat Rumah Tangga",
        "isi": [
          "Amati sumber daya dan fungsi utama alat listrik sehari-hari."
        ],
        "poin": [
          "Tentukan energi yang masuk dahulu, lalu energi utama yang dimanfaatkan."
        ],
        "contohAnalog": {
          "tanya": "Perubahan bentuk energi apa yang terjadi ketika penanak nasi listrik (rice cooker) sedang dinyalakan untuk memasak?",
          "langkah": [
            "Kenali energi masukan: alat dicolokkan ke stopkontak → energi listrik.",
            "Kenali energi luaran utama yang digunakan untuk memasak beras → energi panas (kalor).",
            "Tuliskan arah perubahannya: energi listrik → energi panas."
          ],
          "hasil": "Energi listrik berubah menjadi energi panas (kalor)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bahan Magnetik vs Nonmagnetik",
        "isi": [
          "Tidak semua logam dapat ditarik oleh magnet biasa!"
        ],
        "poin": [
          "Aluminium, tembaga, emas, dan perak adalah logam, tetapi TIDAK ditarik kuat oleh magnet (nonferomagnetik).",
          "Sifat kemagnetan dapat hilang bila magnet dipanaskan kuat, dipukul berulang kali, atau dialiri arus bolak-balik."
        ]
      }
    ],
    "ringkasCepat": [
      "Gaya mengubah gerak, arah, atau bentuk benda; gaya gesek selalu melawan arah gerak.",
      "Kutub magnet berbeda (U–S) tarik-menarik; kutub senama (U–U / S–S) tolak-menolak.",
      "Energi berubah bentuk dari satu jenis ke jenis lain tanpa hilang."
    ]
  },
  "ipas-3-tumbuhan-fotosintesis": {
    "id": "ipas-3-tumbuhan-fotosintesis",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Bagian Tumbuhan, Fotosintesis & Perkembangbiakan",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 3
    },
    "labRef": "sd-foto",
    "keywords": [
      "akar",
      "batang",
      "daun",
      "fotosintesis",
      "klorofil",
      "penyerbukan",
      "generatif",
      "vegetatif",
      "cangkok"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Organ Tumbuhan, Dapur Fotosintesis, dan Cara Berkembang Biak",
        "isi": [
          "Tumbuhan memiliki organ khusus: akar menyerap air dan mineral serta menopang tubuh, batang menyalurkan zat (xilem untuk air, floem untuk hasil fotosintesis), dan daun mengolah makanan lewat fotosintesis berkat zat hijau daun (klorofil).",
          "Tumbuhan berkembang biak secara generatif (kawin, lewat penyerbukan serbuk sari ke kepala putik menghasilkan biji) dan vegetatif (tak kawin, alami seperti tunas/umbi/rizoma atau buatan seperti cangkok/setek)."
        ],
        "poin": [
          "Bahan fotosintesis: air (H₂O) + karbon dioksida (CO₂) + cahaya matahari + klorofil.",
          "Hasil fotosintesis: glukosa (karbohidrat/makanan) + oksigen (O₂).",
          "Vegetatif alami: pisang (tunas), jahe (rizoma/akar tinggal), kentang (umbi batang), stroberi (geragih/stolon)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Persamaan Reaksi Fotosintesis",
        "isi": [
          "Ingat sisi kiri panah adalah BAHAN masuk, sisi kanan panah adalah HASIL keluar."
        ],
        "poin": [
          "CO₂ masuk lewat mulut daun (stomata); H₂O diserap akar.",
          "O₂ dilepaskan ke udara; glukosa diedarkan ke seluruh bagian tumbuhan atau disimpan sebagai cadangan makanan."
        ],
        "rumus": [
          {
            "label": "Fotosintesis",
            "teks": "Air (H₂O) + CO₂ —[Cahaya & Klorofil]→ Glukosa + Oksigen (O₂)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengidentifikasi Cara Perkembangbiakan Vegetatif",
        "isi": [
          "Tentukan cara berkembang biak tumbuhan bumbu dapur berdasarkan bagian yang ditanam."
        ],
        "poin": [
          "Amati apakah menggunakan biji (generatif) atau bagian batang/akar/tunas (vegetatif)."
        ],
        "contohAnalog": {
          "tanya": "Kunir (kunyit) dan lengkuas berkembang biak menggunakan batang yang tumbuh mendatar di dalam tanah. Disebut apakah cara vegetatif alami tersebut?",
          "langkah": [
            "Kenali ciri organ yang dimaksud: batang beruas-ruas yang tumbuh menjalar di bawah permukaan tanah.",
            "Cocokkan dengan jenis vegetatif alami: akar tinggal atau rizoma.",
            "Bandingkan dengan geragih/stolon (menjalar DI ATAS tanah seperti stroberi)."
          ],
          "hasil": "Akar tinggal (rizoma)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Xilem dan Floem serta Stomata",
        "isi": [
          "Dua pembuluh angkut di batang memiliki arah aliran berlawanan."
        ],
        "poin": [
          "Xilem mengangkut AIR dan mineral dari akar naik ke daun.",
          "Floem mengangkut HASIL FOTOSINTESIS dari daun ke seluruh bagian tumbuhan.",
          "Cangkok hanya berhasil pada tumbuhan dikotil yang memiliki kambium (mangga, jambu), tidak pada monokotil seperti kelapa atau jagung."
        ]
      }
    ],
    "ringkasCepat": [
      "Fotosintesis: H₂O + CO₂ + cahaya + klorofil → glukosa + O₂.",
      "Xilem menyalurkan air dari akar ke daun; floem menyalurkan hasil fotosintesis ke seluruh tubuh.",
      "Generatif lewat biji/penyerbukan; vegetatif lewat tunas, umbi, rizoma, stolon, cangkok, atau setek."
    ]
  },
  "ipas-4-wujud-zat": {
    "id": "ipas-4-wujud-zat",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Wujud Zat & Perubahannya",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 4
    },
    "labRef": "sd-wujud",
    "keywords": [
      "padat",
      "cair",
      "gas",
      "mencair",
      "membeku",
      "menguap",
      "mengembun",
      "menyublim",
      "mengkristal"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Sifat Tiga Wujud Zat dan Enam Perubahan Wujud",
        "isi": [
          "Zat padat memiliki bentuk dan volume tetap karena partikelnya tersusun rapat. Zat cair memiliki volume tetap tetapi bentuknya mengikuti wadah. Zat gas mengisi seluruh ruangan sehingga bentuk dan volumenya berubah.",
          "Perubahan wujud terjadi karena zat menerima panas (kalor) atau melepaskan panas ke lingkungan."
        ],
        "poin": [
          "Menerima kalor (dipanaskan): mencair (padat → cair), menguap (cair → gas), menyublim (padat → gas).",
          "Melepaskan kalor (didinginkan): membeku (cair → padat), mengembun (gas → cair), mengkristal/deposisi (gas → padat)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Segitiga Perubahan Wujud Zat",
        "isi": [
          "Kelompokkan keenam proses menjadi dua kelompok: butuh panas vs lepas panas."
        ],
        "poin": [
          "Butuh panas (+kalor): padat → cair (mencair), cair → gas (menguap), padat → gas (menyublim).",
          "Lepas panas (−kalor): cair → padat (membeku), gas → cair (mengembun), gas → padat (mengkristal)."
        ],
        "rumus": [
          {
            "label": "Serap kalor",
            "teks": "Mencair (P→C) · Menguap (C→G) · Menyublim (P→G)"
          },
          {
            "label": "Lepas kalor",
            "teks": "Membeku (C→P) · Mengembun (G→C) · Mengkristal (G→P)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menentukan Perubahan Wujud dalam Keseharian",
        "isi": [
          "Analisis tetesan air di bagian luar gelas berisi es sirup."
        ],
        "poin": [
          "Tentukan wujud awal dan wujud akhir zat sebelum memilih nama perubahannya."
        ],
        "contohAnalog": {
          "tanya": "Pada pagi hari yang dingin, daun-daun di kebun tertutup butiran air padahal semalam tidak hujan. Perubahan wujud apakah yang terjadi?",
          "langkah": [
            "Tentukan zat awalnya: uap air (gas) yang melayang di udara malam.",
            "Karena suhu pagi dingin, uap air melepaskan panas dan berubah menjadi titik-titik air (cair).",
            "Perubahan gas → cair disebut mengembun (kondensasi)."
          ],
          "hasil": "Mengembun (uap air berwujud gas berubah menjadi cair karena melepas kalor)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Tertukar Menyublim dan Mengkristal",
        "isi": [
          "Keduanya sama-sama melompati wujud cair, tetapi arahnya berlawanan."
        ],
        "poin": [
          "Kapur barus di lemari lama-lama mengecil dan berbau harum → padat menjadi gas (menyublim).",
          "Uap belerang atau uap air sangat dingin langsung menjadi bunga es/salju → gas menjadi padat (mengkristal/deposisi)."
        ]
      }
    ],
    "ringkasCepat": [
      "Padat (bentuk & volume tetap), cair (volume tetap, bentuk ikut wadah), gas (bentuk & volume berubah).",
      "Menerima panas: mencair, menguap, menyublim.",
      "Melepaskan panas: membeku, mengembun, mengkristal."
    ]
  },
  "ipas-5-ekosistem-rantai": {
    "id": "ipas-5-ekosistem-rantai",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Ekosistem, Rantai Makanan & Pelestarian Alam",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 5
    },
    "labRef": "sd-ekosistem",
    "keywords": [
      "ekosistem",
      "rantai makanan",
      "produsen",
      "konsumen",
      "pengurai",
      "simbiosis",
      "mutualisme",
      "parasitisme",
      "komensalisme"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Aliran Energi di Ekosistem dan Hubungan Simbiosis",
        "isi": [
          "Ekosistem adalah hubungan timbal balik antara komponen biotik (makhluk hidup) dan abiotik (cahaya, air, tanah, suhu). Rantai makanan menggambarkan urutan makan dan dimakan untuk menyalurkan energi.",
          "Simbiosis adalah hubungan erat antara dua spesies berbeda yang hidup berdampingan di suatu habitat."
        ],
        "poin": [
          "Produsen: tumbuhan hijau/alga yang membuat makanan sendiri lewat fotosintesis.",
          "Konsumen I (herbivora/omnivora) memakan produsen; Konsumen II & III memakan hewan lain; Pengurai (bakteri & jamur) menguraikan sisa makhluk hidup menjadi unsur hara.",
          "Simbiosis mutualisme (keduanya untung), komensalisme (satu untung, satu netral), parasitisme (satu untung, satu dirugikan)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Arah Panah Rantai Makanan",
        "isi": [
          "Anak panah (→) berarti \"dimakan oleh\" sekaligus menunjukkan arah aliran energi."
        ],
        "poin": [
          "Produsen → Konsumen I → Konsumen II → Konsumen III → Pengurai.",
          "Jika salah satu populasi menurun drastis, populasi mangsanya naik dan populasi pemangsanya ikut turun."
        ],
        "rumus": [
          {
            "label": "Aliran energi",
            "teks": "Matahari → Produsen → Konsumen I → Konsumen II → Pengurai"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Memprediksi Dampak Perubahan Populasi",
        "isi": [
          "Analisis keseimbangan rantai makanan di kebun jagung berikut."
        ],
        "poin": [
          "Tentukan siapa pemangsa dan siapa mangsa dari hewan yang berkurang."
        ],
        "contohAnalog": {
          "tanya": "Pada rantai makanan: Jagung → Belalang → Katak → Ular. Apa dampak jangka pendek jika populasi katak berkurang drastis?",
          "langkah": [
            "Lihat posisi katak: katak memakan belalang dan dimakan ular.",
            "Jika katak berkurang drastis, pemangsa belalang berkurang sehingga populasi belalang MENINGKAT.",
            "Sebaliknya, sumber makanan ular berkurang sehingga populasi ular MENURUN."
          ],
          "hasil": "Populasi belalang meningkat (tanaman jagung terancam) dan populasi ular menurun."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Komensalisme dan Parasitisme pada Tumbuhan Menempel",
        "isi": [
          "Tidak semua tumbuhan yang menempel di pohon adalah parasit!"
        ],
        "poin": [
          "Anggrek dan paku tanduk rusa hanya menumpang tempat di batang pohon tanpa mengambil nutrisi inangnya → KOMENSALISME.",
          "Benalu dan tali putri menyerap air serta sari makanan dari pohon inangnya hingga merugikan → PARASITISME."
        ]
      }
    ],
    "ringkasCepat": [
      "Rantai makanan selalu diawali produsen (tumbuhan/alga) dan diakhiri pengurai (bakteri/jamur).",
      "Mutualisme (+/+), komensalisme (+/0), parasitisme (+/−).",
      "Menjaga keseimbangan populasi dan reboisasi mencegah kerusakan ekosistem."
    ]
  },
  "ipas-6-cahaya-bunyi-listrik": {
    "id": "ipas-6-cahaya-bunyi-listrik",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Cahaya, Bunyi & Listrik Sederhana",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 6
    },
    "labRef": "sd-listrik",
    "keywords": [
      "sifat cahaya",
      "pembiasan",
      "pemantulan",
      "bunyi",
      "gaung",
      "gema",
      "rangkaian seri",
      "rangkaian paralel",
      "konduktor",
      "isolator"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Sifat Cahaya, Perambatan Bunyi, dan Rangkaian Listrik",
        "isi": [
          "Cahaya merambat lurus, menembus benda bening, dapat dipantulkan, dibiaskan (dibelokkan saat berpindah medium seperti udara ke air), dan diuraikan menjadi warna pelangi. Bunyi berasal dari benda bergetar dan hanya merambat melalui medium (padat, cair, gas; tidak di ruang hampa).",
          "Arus listrik hanya mengalir pada rangkaian tertutup. Bahan yang mudah menghantarkan listrik disebut konduktor (tembaga, besi), sedangkan penghambat disebut isolator (plastik, karet, kayu kering)."
        ],
        "poin": [
          "Rangkaian seri: disusun berurutan satu jalur; jika satu lampu putus, semua lampu padam.",
          "Rangkaian paralel: disusun bercabang; jika satu lampu putus, lampu di cabang lain tetap menyala (dipakai pada instalasi rumah).",
          "Gema: bunyi pantul terdengar lengkap setelah bunyi asli selesai (jarak jauh); gaung: sebagian menumpuk dengan bunyi asli (ruang sempit)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Perbandingan Cepat Seri vs Paralel",
        "isi": [
          "Amati apakah arus listrik hanya punya satu jalan atau lebih dari satu cabang."
        ],
        "poin": [
          "Seri: 1 jalur · hemat kabel · nyala lampu lebih redup bila beban ditambah · 1 putus → semua mati.",
          "Paralel: ≥ 2 cabang · nyala lampu sama terang · tiap cabang bisa dimatikan sendiri."
        ],
        "rumus": [
          {
            "label": "Medium bunyi",
            "teks": "Cepat rambat bunyi: Zat Padat > Zat Cair > Gas (Hampa = 0)"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Mengidentifikasi Rangkaian Lampu",
        "isi": [
          "Tentukan jenis rangkaian yang dipakai untuk lampu ruang tamu dan kamar tidur di rumah."
        ],
        "poin": [
          "Cek apakah mematikan satu lampu membuat lampu ruang lain ikut padam."
        ],
        "contohAnalog": {
          "tanya": "Di sebuah ruang belajar terdapat lampu meja dan lampu langit-langit. Saat lampu meja dimatikan, lampu langit-langit tetap menyala terang. Rangkaian apakah yang digunakan?",
          "langkah": [
            "Amati perilaku saat satu cabang diputus (dimatikan): lampu lain tetap menyala.",
            "Ingat: pada rangkaian seri, memutus satu titik membuat seluruh rangkaian padam.",
            "Karena setiap lampu bekerja mandiri pada cabangnya sendiri, rangkaian tersebut adalah rangkaian paralel."
          ],
          "hasil": "Rangkaian paralel."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Peredam Bunyi dan Pemantul Bunyi",
        "isi": [
          "Permukaan keras memantulkan bunyi, sedangkan permukaan lunak menyerap bunyi."
        ],
        "poin": [
          "Studio musik dan bioskop melapisi dinding dengan busa, karpet, atau kain tebal untuk mencegah gaung.",
          "Jangan menyentuh stopkontak atau sakelar listrik dengan tangan basah karena air keran menghantarkan listrik."
        ]
      }
    ],
    "ringkasCepat": [
      "Cahaya merambat lurus, dapat dipantulkan, dibiaskan, menembus benda bening, dan diuraikan.",
      "Bunyi memerlukan medium (tidak merambat di ruang hampa); paling cepat melalui zat padat.",
      "Rangkaian seri 1 jalur (1 putus semua padam); rangkaian paralel bercabang (tetap menyala mandiri)."
    ]
  },
  "ipas-7-siklus-air-geografis": {
    "id": "ipas-7-siklus-air-geografis",
    "mapel": "ipas",
    "kelas": [
      3,
      4,
      5,
      6
    ],
    "judul": "Siklus Air, Cuaca & Keragaman Geografis Indonesia",
    "durasiMenit": 7,
    "babRef": {
      "mapel": "ipas",
      "index": 7
    },
    "labRef": "sd-air",
    "keywords": [
      "siklus air",
      "evaporasi",
      "transpirasi",
      "kondensasi",
      "presipitasi",
      "infiltrasi",
      "geografis indonesia",
      "maritim",
      "agraris"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Tujuh Tahap Siklus Air dan Letak Geografis Nusantara",
        "isi": [
          "Air di Bumi terus berputar tanpa habis melalui siklus hidrologi: evaporasi (penguapan dari laut/sungai), transpirasi (penguapan dari tumbuhan), kondensasi (pembentukan awan), presipitasi (hujan/salju), infiltrasi (peresapan ke tanah), limpasan (aliran permukaan), dan akumulasi (terkumpul kembali di laut/danau).",
          "Secara geografis, Indonesia berada di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik), menjadikannya negara kepulauan maritim dan agraris beriklim tropis."
        ],
        "poin": [
          "Iklim tropis Indonesia memiliki dua musim utama: musim hujan (angin muson barat) dan musim kemarau (angin muson timur).",
          "Indonesia terbagi tiga zona waktu: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9).",
          "Permukaan tanah berumput dan hutan membantu infiltrasi air hujan menjadi cadangan air tanah."
        ]
      },
      {
        "id": "rumus",
        "judul": "Urutan Siklus Air dan Zona Waktu Indonesia",
        "isi": [
          "Pahami peran panas matahari sebagai penggerak utama penguapan air."
        ],
        "poin": [
          "Evaporasi & Transpirasi → Kondensasi (awan) → Presipitasi (hujan) → Infiltrasi / Limpasan → Akumulasi.",
          "WITA = WIB + 1 jam · WIT = WIB + 2 jam."
        ],
        "rumus": [
          {
            "label": "Siklus Air",
            "teks": "Evaporasi/Transpirasi → Kondensasi → Presipitasi → Infiltrasi & Limpasan → Akumulasi"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Dampak Betonisasi Terhadap Infiltrasi",
        "isi": [
          "Hubungkan permukaan tanah dengan tahap peresapan siklus air."
        ],
        "poin": [
          "Infiltrasi membutuhkan pori-pori tanah terbuka agar air hujan bisa meresap."
        ],
        "contohAnalog": {
          "tanya": "Jika seluruh halaman dan jalan di sebuah permukiman ditutup beton tanpa lubang resapan, tahap siklus air manakah yang langsung terhambat?",
          "langkah": [
            "Amati kondisi permukaan: beton bersifat kedap air sehingga air hujan tidak dapat masuk ke dalam tanah.",
            "Cocokkan dengan nama tahap siklus air: proses meresapnya air hujan ke pori tanah disebut infiltrasi.",
            "Akibatnya, infiltrasi terhambat dan aliran permukaan (limpasan) membesar sehingga berisiko memicu genangan/banjir."
          ],
          "hasil": "Tahap infiltrasi (peresapan air ke tanah) terhambat."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Evaporasi dan Transpirasi",
        "isi": [
          "Keduanya sama-sama menghasilkan uap air, tetapi sumbernya berbeda."
        ],
        "poin": [
          "Evaporasi = penguapan air dari permukaan perairan (laut, danau, sungai).",
          "Transpirasi = penguapan air dari permukaan daun tumbuhan melalui stomata.",
          "Letak ASTRONOMIS memakai garis lintang & bujur (6°LU–11°LS, 95°BT–141°BT); letak GEOGRAFIS memakai benua & samudra."
        ]
      }
    ],
    "ringkasCepat": [
      "Siklus air berputar melalui evaporasi, transpirasi, kondensasi, presipitasi, infiltrasi, limpasan, dan akumulasi.",
      "Indonesia terletak di antara Benua Asia–Australia dan Samudra Hindia–Pasifik (negara maritim & agraris).",
      "Menjaga ruang terbuka hijau dan biopori memperlancar infiltrasi air tanah."
    ]
  },
  "ipas-8-asam-basa-massa-jenis-kalor": {
    "id": "ipas-8-asam-basa-massa-jenis-kalor",
    "mapel": "ipas",
    "kelas": [
      7,
      8,
      9
    ],
    "judul": "Zat, Asam-Basa, Massa Jenis & Suhu Kalor",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "ipas",
      "index": 8
    },
    "labRef": "smp-asam-basa",
    "keywords": [
      "massa jenis",
      "asam",
      "basa",
      "ph",
      "lakmus",
      "suhu",
      "celcius",
      "fahrenheit",
      "kelvin",
      "kalor"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Massa Jenis, Skala pH Asam–Basa, dan Kalor",
        "isi": [
          "Massa jenis (ρ) adalah ciri khas suatu zat yang membandingkan massa terhadap volumenya (ρ = m ÷ V). Benda dengan massa jenis lebih kecil daripada zat cair akan terapung, sedangkan yang lebih besar akan tenggelam.",
          "Sifat keasaman larutan diukur dengan skala pH 0–14: asam (pH < 7, memerahkan lakmus biru), netral (pH = 7), dan basa (pH > 7, membirukan lakmus merah). Kalor (Q) berpindah dari benda bersuhu tinggi ke rendah lewat konduksi, konveksi, atau radiasi."
        ],
        "poin": [
          "Perubahan fisika tidak menghasilkan zat baru (es mencair); perubahan kimia menghasilkan zat baru (besi berkarat, kertas terbakar).",
          "Perbandingan skala suhu: C : R : (F − 32) = 5 : 4 : 9, dan K = C + 273.",
          "Kalor untuk menaikkan suhu: Q = m × c × ΔT; kalor untuk mengubah wujud (suhu tetap): Q = m × L."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Massa Jenis, Konversi Suhu, dan Kalor",
        "isi": [
          "Jaga keseragaman satuan (gram & cm³ → g/cm³; atau kg & m³ → kg/m³, dengan 1 g/cm³ = 1.000 kg/m³)."
        ],
        "poin": [
          "Massa jenis: ρ = m ÷ V · m = ρ × V · V = m ÷ ρ.",
          "Suhu: F = (9/5 × C) + 32 · R = (4/5) × C · K = C + 273.",
          "Kalor: Q = m × c × ΔT (satuan Joule)."
        ],
        "rumus": [
          {
            "label": "Massa jenis",
            "teks": "ρ = m ÷ V  (1 g/cm³ = 1.000 kg/m³)"
          },
          {
            "label": "Kalor & Suhu",
            "teks": "Q = m × c × ΔT   ·   K = °C + 273   ·   °F = (9/5 × °C) + 32"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Kalor Pemanasan Air",
        "isi": [
          "Hitung energi panas yang dibutuhkan untuk menghangatkan air dari suhu ruang."
        ],
        "poin": [
          "Hitung perubahan suhu ΔT = T_akhir − T_awal terlebih dahulu."
        ],
        "contohAnalog": {
          "tanya": "Berapa joule kalor yang diperlukan untuk memanaskan 0,5 kg air (c = 4.200 J/kg°C) dari suhu 25°C menjadi 65°C?",
          "langkah": [
            "Hitung selisih suhu: ΔT = 65°C − 25°C = 40°C.",
            "Gunakan rumus Q = m × c × ΔT.",
            "Hitung: Q = 0,5 × 4.200 × 40 = 2.100 × 40 = 84.000 J (= 84 kJ)."
          ],
          "hasil": "Kalor yang diperlukan adalah 84.000 joule (84 kJ)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Ingat Aturan Lakmus dan Tanda ±32 pada Fahrenheit",
        "isi": [
          "Saat mengubah °F ke °C, KURANGI 32 dulu sebelum mengalikan 5/9."
        ],
        "poin": [
          "C = 5/9 × (F − 32) — tanda kurung wajib didahulukan!",
          "Asam memerahkan lakmus biru (tetap merah pada lakmus merah); basa membirukan lakmus merah (tetap biru pada lakmus biru)."
        ]
      }
    ],
    "ringkasCepat": [
      "Massa jenis ρ = m ÷ V; pH < 7 asam (lakmus merah), pH = 7 netral, pH > 7 basa (lakmus biru).",
      "Perbandingan suhu C : R : (F−32) = 5 : 4 : 9 dan K = C + 273.",
      "Kalor menaikkan suhu Q = m × c × ΔT; kalor ubah wujud Q = m × L."
    ]
  },
  "ipas-9-usaha-tuas-ohm": {
    "id": "ipas-9-usaha-tuas-ohm",
    "mapel": "ipas",
    "kelas": [
      7,
      8,
      9
    ],
    "judul": "Gaya, Usaha, Pesawat Sederhana & Hukum Ohm",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "ipas",
      "index": 9
    },
    "labRef": "smp-ohm",
    "keywords": [
      "usaha",
      "daya",
      "pesawat sederhana",
      "tuas",
      "pengungkit",
      "katrol",
      "bidang miring",
      "hukum ohm",
      "hambatan",
      "arus listrik"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Usaha Mekanik, Keuntungan Mekanis, dan Hukum Ohm",
        "isi": [
          "Dalam fisika, usaha (W) terjadi apabila gaya (F) berhasil memindahkan benda sejauh s searah gaya. Jika benda tidak berpindah (s = 0), usaha mekaniknya nol.",
          "Pesawat sederhana (tuas, bidang miring, katrol) mempermudah pekerjaan dengan memperbesar keuntungan mekanis (KM). Pada listrik dinamis, Hukum Ohm menyatakan kuat arus (I) sebanding dengan tegangan (V) dan berbanding terbalik dengan hambatan (R)."
        ],
        "poin": [
          "Tuas setimbang: gaya kuasa × lengan kuasa = gaya beban × lengan beban (F × Lk = w × Lb).",
          "Hambatan seri dijumlahkan langsung: R_s = R₁ + R₂.",
          "Hambatan paralel memakai kebalikan: 1/R_p = 1/R₁ + 1/R₂."
        ]
      },
      {
        "id": "rumus",
        "judul": "Rumus Usaha, Tuas, dan Hukum Ohm",
        "isi": [
          "Cek satuan: gaya (N), jarak (m), usaha (J), tegangan (V), arus (A), hambatan (Ω)."
        ],
        "poin": [
          "Usaha & Daya: W = F × s (Joule); P = W ÷ t (Watt).",
          "Tuas: F × Lk = w × Lb; KM = w ÷ F = Lk ÷ Lb.",
          "Hukum Ohm: V = I × R · I = V ÷ R · R = V ÷ I."
        ],
        "rumus": [
          {
            "label": "Usaha & Tuas",
            "teks": "W = F × s   ·   F × Lk = w × Lb   ·   KM = Lk ÷ Lb"
          },
          {
            "label": "Hukum Ohm",
            "teks": "V = I × R   ·   R_seri = R₁ + R₂   ·   1/R_par = 1/R₁ + 1/R₂"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Menghitung Kuat Arus pada Rangkaian Hambatan Seri",
        "isi": [
          "Hitung arus listrik yang mengalir melewati dua resistor seri yang dihubungkan ke baterai."
        ],
        "poin": [
          "Cari hambatan pengganti total (R_total) terlebih dahulu sebelum memakai I = V ÷ R."
        ],
        "contohAnalog": {
          "tanya": "Dua hambatan R₁ = 4 Ω dan R₂ = 8 Ω dirangkai seri lalu dihubungkan ke sumber tegangan 24 V. Berapa kuat arus yang mengalir?",
          "langkah": [
            "Hitung hambatan pengganti seri: R_total = R₁ + R₂ = 4 + 8 = 12 Ω.",
            "Gunakan Hukum Ohm: I = V ÷ R_total.",
            "Hitung: I = 24 ÷ 12 = 2 A."
          ],
          "hasil": "Kuat arus listrik yang mengalir adalah 2 ampere (2 A)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Jangan Lupa Membalik Hasil 1/R_p!",
        "isi": [
          "Pada rangkaian hambatan paralel, banyak siswa lupa membalik pecahan terakhir."
        ],
        "poin": [
          "Jika 1/R_p = 1/6 + 1/3 = 3/6 = 1/2, maka R_p = 2 Ω (bukan 1/2 Ω!).",
          "Pada tuas, lengan beban (Lb) diukur dari beban ke titik tumpu, dan lengan kuasa (Lk) dari kuasa ke titik tumpu."
        ]
      }
    ],
    "ringkasCepat": [
      "Usaha W = F × s (bila tidak berpindah, W = 0); Daya P = W ÷ t.",
      "Tuas setimbang: F × Lk = w × Lb dengan KM = Lk ÷ Lb.",
      "Hukum Ohm: V = I × R; seri dijumlahkan langsung, paralel pakai 1/R_p = 1/R₁ + 1/R₂."
    ]
  },
  "ipas-10-sel-organ-bioteknologi": {
    "id": "ipas-10-sel-organ-bioteknologi",
    "mapel": "ipas",
    "kelas": [
      7,
      8,
      9
    ],
    "judul": "Sel, Sistem Organ, Ekosistem & Bioteknologi",
    "durasiMenit": 8,
    "babRef": {
      "mapel": "ipas",
      "index": 10
    },
    "labRef": "smp-jantung",
    "keywords": [
      "sel hewan",
      "sel tumbuhan",
      "kloroplas",
      "mitokondria",
      "sistem organ",
      "ekskresi",
      "bioteknologi",
      "fermentasi"
    ],
    "sections": [
      {
        "id": "konsep",
        "judul": "Struktur Sel, Hierarki Organisme, dan Bioteknologi",
        "isi": [
          "Sel adalah unit struktural dan fungsional terkecil makhluk hidup. Urutan organisasi kehidupan: sel → jaringan → organ → sistem organ → organisme.",
          "Bioteknologi memanfaatkan makhluk hidup (terutama mikroorganisme seperti jamur dan bakteri) untuk menghasilkan produk bermanfaat bagi manusia, terbagi menjadi bioteknologi konvensional (fermentasi) dan modern (rekayasa genetika).",
          "Catatan edukatif umum: pembahasan organ tubuh manusia di modul ini merupakan pengetahuan biologi sekolah dan bukan diagnosis medis pribadi."
        ],
        "poin": [
          "Sel tumbuhan memiliki dinding sel (kaku), kloroplas (fotosintesis), dan vakuola besar yang tidak dimiliki sel hewan.",
          "Mitokondria berfungsi menghasilkan energi (respirasi sel); inti sel (nukleus) mengatur seluruh aktivitas sel.",
          "Organ ekskresi manusia: ginjal (urine), paru-paru (CO₂ & uap air), kulit (keringat), dan hati (empedu)."
        ]
      },
      {
        "id": "rumus",
        "judul": "Pasangan Mikroorganisme & Produk Bioteknologi Konvensional",
        "isi": [
          "Hafalkan pasangan mikroba utama yang paling sering muncul di IPA SMP."
        ],
        "poin": [
          "Tempe: jamur Rhizopus oryzae (kedelai).",
          "Tapai & roti: ragi Saccharomyces cerevisiae (fermentasi karbohidrat → alkohol/CO₂).",
          "Yoghurt: bakteri Lactobacillus bulgaricus; Kecap: jamur Aspergillus wentii."
        ],
        "rumus": [
          {
            "label": "Tingkat kehidupan",
            "teks": "Sel → Jaringan → Organ → Sistem Organ → Organisme"
          }
        ]
      },
      {
        "id": "contoh",
        "judul": "Contoh Membedakan Sel Tumbuhan dan Sel Hewan di Mikroskop",
        "isi": [
          "Identifikasi jenis preparat sel berdasarkan organel yang terlihat."
        ],
        "poin": [
          "Cari tiga ciri khas sel tumbuhan: dinding sel, plastida/kloroplas, dan vakuola besar."
        ],
        "contohAnalog": {
          "tanya": "Saat mengamati preparat di bawah mikroskop, terlihat sel berbentuk segi enam teratur dengan lapisan luar tebal kaku dan butiran hijau di dalamnya. Preparat apakah itu?",
          "langkah": [
            "Kenali ciri bentuk tetap & lapisan kaku: menunjukkan keberadaan dinding sel.",
            "Kenali butiran hijau: menunjukkan kloroplas berisi klorofil.",
            "Karena dinding sel dan kloroplas hanya dimiliki sel tumbuhan, preparat tersebut adalah jaringan tumbuhan."
          ],
          "hasil": "Sel tumbuhan (misalnya daun tumbuhan hijau)."
        }
      },
      {
        "id": "hati-hati",
        "judul": "Bedakan Bioteknologi Konvensional dan Modern",
        "isi": [
          "Keduanya sama-sama memakai makhluk hidup, tetapi tekniknya berbeda."
        ],
        "poin": [
          "Konvensional: fermentasi langsung dengan alat sederhana, tidak mengubah susunan DNA (tempe, tapai, kecap, yoghurt).",
          "Modern: melibatkan rekayasa genetika/DNA rekombinan atau kultur jaringan (insulin rekombinan, tanaman transgenik)."
        ]
      }
    ],
    "ringkasCepat": [
      "Sel tumbuhan punya dinding sel, kloroplas, dan vakuola besar; sel hewan tidak.",
      "Organisasi kehidupan: sel → jaringan → organ → sistem organ → organisme.",
      "Bioteknologi konvensional berbasis fermentasi (tempe, tapai, yoghurt); modern berbasis rekayasa genetika."
    ]
  }
};

const RAW_PART_A_220 =
  typeof MODUL_PART_A_220 !== 'undefined'
    ? MODUL_PART_A_220
    : typeof globalThis !== 'undefined' && globalThis.KokoModulPartA220
      ? globalThis.KokoModulPartA220
      : null;

const RAW_PART_B_220 =
  typeof MODUL_PART_B_220 !== 'undefined'
    ? MODUL_PART_B_220
    : typeof globalThis !== 'undefined' && globalThis.KokoModulPartB220
      ? globalThis.KokoModulPartB220
      : null;

const PART_A_MAP_220 = normalizeModulMap220(RAW_PART_A_220);
const PART_B_MAP_220 = normalizeModulMap220(RAW_PART_B_220);

const HAS_COMPLETE_PART_A_220 =
  Object.values(PART_A_MAP_220).some((m) => m.mapel === 'matematika') &&
  Object.values(PART_A_MAP_220).some((m) => m.mapel === 'ipas');

const EFFECTIVE_PART_A_220 = HAS_COMPLETE_PART_A_220
  ? PART_A_MAP_220
  : { ...FALLBACK_PART_A_220, ...PART_A_MAP_220 };

export const MODUL_MAP_220 = hydrateVisuals220({
  ...EFFECTIVE_PART_A_220,
  ...PART_B_MAP_220,
});

export const MODUL_DATA_220 = Object.values(MODUL_MAP_220);

if (typeof globalThis !== 'undefined') {
  globalThis.KokoModulById220 = MODUL_MAP_220;
  globalThis.KokoModulData220 = MODUL_DATA_220;
}
if (typeof window !== 'undefined') {
  window.KokoModulById220 = MODUL_MAP_220;
  window.KokoModulData220 = MODUL_DATA_220;
}
