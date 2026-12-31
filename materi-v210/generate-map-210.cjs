// Generator & auditor metadata pemetaan soal -> 45 Lab (Bintang Kelas v2.1)
// Memindai seluruh bank soal aktual: bank19.js (4.250), MAPEL_MODUL + materi.js, examBank202.js (2.335),
// serta kasus-detektif-v117.json (250) tanpa mengubah data soal sumber.
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

require(path.join(ROOT, 'web/js/labs210/catalog.js'));
const catalogLabs = new Map(globalThis.KokoLab210.labs.map((l) => [l.id, l]));

const bank19 = JSON.parse(
  fs.readFileSync('web/js/bank19.js', 'utf8').match(/const bank19 = ([\s\S]+?);\s*$/)[1],
);
const examBank202 = Function(
  fs.readFileSync('web/js/examBank202.js', 'utf8').replace(/^export /gm, '') + '\nreturn EXAM_BANK_202;',
)();
const dSrc = fs.readFileSync('web/js/data.js', 'utf8').replace(/^export /gm, '');
const mSrc = fs.readFileSync('web/js/materi.js', 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '');
const { MAPEL_MODUL } = Function(
  'const img=()=>"";const esc=s=>String(s);const ico=()=>"";\n' +
    dSrc +
    '\n' +
    mSrc +
    '\nreturn { MAPEL_MODUL };',
)();
const detectiveCases = JSON.parse(fs.readFileSync('materi-v117/kasus-detektif-v117.json', 'utf8'));
const labPlan = JSON.parse(fs.readFileSync('materi-v117/rencana-lab-berjenjang-v117.json', 'utf8'));

// Legacy matcher (persis seperti web/js/labs200.js v2.0.2) untuk laporan sebelum/sesudah
function legacyMatch(s, grade, clue) {
  const text = (' ' + [s.tanya, s.hint, ...(s.langkah || [])].join(' ').toLowerCase() + ' ').replaceAll("'", '’');
  const rules = labPlan.eksperimenKontekstualMisi.pemetaanOtomatis;
  const rule = clue?.labTerkait
    ? rules.find((r) => r.labId === clue.labTerkait)
    : rules.find((r) =>
        r.kataKunci.some((k) => new RegExp('(?:^|[^a-z])' + k.trim() + '(?=[^a-z]|$)', 'i').test(text)),
      );
  let id = clue?.labTerkait || rule?.labId;
  if (
    !clue?.labTerkait &&
    grade > 0 &&
    grade < 7 &&
    /nilai tempat|\b(?:ratusan|ribuan|puluhan)\b.*\bsatuan\b|\b(?:angka|bilangan)\b.*\b(?:puluhan|ratusan|ribuan)\b/.test(
      String(s.tanya || '').toLowerCase(),
    )
  )
    id = 'sd-bangun-ruang';
  if (!id) {
    if (/merah|warna|biru/.test(text) && !grade) id = 'paud-warna';
    else if (/timbang|lebih berat|lebih ringan/.test(text) && !grade) id = 'paud-timbang';
    else if (/tuas|gaya kuasa|hambatan/.test(text) && grade >= 7) id = 'smp-fisika-kuantitatif';
  }
  if (!id) return null;
  if (grade >= 7 && rule?.smpUpgrade) id = rule.smpUpgrade;
  if (grade === 0 && !id.startsWith('paud-')) {
    id =
      rule?.paudFallback ||
      { 'sd-bangun-ruang': 'paud-bentuk', 'sd-listrik': 'paud-warna', 'sd-pecahan-dapur': 'paud-timbang' }[id];
  }
  if (grade > 0 && grade < 7 && id.startsWith('smp-') && !clue?.labTerkait) return null;
  return id || null;
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const numFrom = (str, re, def, min, max) => {
  const m = str.match(re);
  if (!m) return def;
  const val = Number(String(m[1]).replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(val) ? clamp(val, min, max) : def;
};
const floatFrom = (str, re, def, min, max) => {
  const m = str.match(re);
  if (!m) return def;
  const val = Number(String(m[1]).replace(',', '.'));
  return Number.isFinite(val) ? clamp(val, min, max) : def;
};

// Konteks subjek yang diizinkan untuk eksperimen lab (cegah bahasa/PPKn memicu lab fisika/matematika yang salah)
function isLanguageOrCivicsContext(subject, tanya) {
  if (subject === 'harmoni' || subject === 'pendidikan-pancasila') {
    // Hanya izinkan peta/budaya Indonesia bila jelas membahas peta/pulau/rumah adat/tradisi
    if (/\b(rumah adat|joglo|honai|rumah gadang|suku|tarian|alat musik|peta indonesia|zona waktu|wib|wita|wit)\b/i.test(tanya))
      return false;
    return true;
  }
  if (subject === 'kata' || subject === 'bahasa-indonesia') {
    if (/\b(jam|pukul|waktu|seperempat|setengah)\b/i.test(tanya) && /\d{1,2}[:.]\d{2}/.test(tanya)) return false;
    return true;
  }
  if (subject === 'explorer' || subject === 'bahasa-inggris') {
    if (/\b(o['’]clock|quarter past|quarter to|half past|what time|minutes? (?:past|to))\b/i.test(tanya)) return false;
    return true;
  }
  return false;
}

function classifyQuestion(q, grade, subject, clue) {
  const rawTanya = String(q.tanya || '');
  const tanya = rawTanya.toLowerCase().replaceAll("'", '’');
  const full = [rawTanya, q.hint || '', ...(q.langkah || [])]
    .join(' ')
    .toLowerCase()
    .replaceAll("'", '’');

  // 0. Kasus detektif eksplisit tetap diarahkan secara akurat
  if (clue?.labTerkait === 'smp-forensik-detektif' || (/\b(tersangka|alibi|brankas|noda cair|sidik jari|kasus detektif)\b/.test(tanya) && grade >= 7)) {
    const mode = /\b(ph|noda|asam|basa|indikator)\b/.test(tanya)
      ? 'Noda'
      : /\b(bayangan|pukul|jam|alibi|waktu)\b/.test(tanya)
        ? 'Waktu'
        : /\b(volume|ml|cm³)\b/.test(tanya)
          ? 'Volume'
          : 'Massa';
    return {
      id: 'smp-forensik-detektif',
      mode,
      parameters: { clue: mode },
      objective: 'analisis-bukti',
      hideAnswerUntilAttempt: true,
    };
  }

  // Filter awal: soal murni tata bahasa / ejaan / sinonim / bacaan non-eksperimen / PPKn
  if (
    /\b(kalimat efektif|kata baku|eyd|sinonim|antonim|majas|pantun|gurindam|syair|paragraf|ide pokok|imbuhan|konjungsi|sila ke|pancasila|uud|bpupki|ppki|norma hukum|norma kesopanan|musyawarah|passive voice|past tense|present continuous|tag question|conditional|reported speech)\b/.test(
      tanya,
    )
  ) {
    return { status: 'irrelevant' };
  }

  if (isLanguageOrCivicsContext(subject, tanya)) {
    return { status: 'irrelevant' };
  }

  // =========================================================================
  // ATURAN PRIORITAS TINGGI (mencegah semua contoh salah arah pada Audit-Lab!)
  // =========================================================================

  // 1. SUHU & TERMOMETER (Celsius <-> Kelvin/Fahrenheit/Reaumur) — sebelum skala/denah!
  if (/\b(celcius|celsius|kelvin|fahrenheit|r[eé]aumur|termometer|skala suhu|°c|°f|°r)\b/.test(tanya)) {
    const temp = floatFrom(tanya, /(-?\d+(?:[.,]\d+)?)\s*°?\s*c\b/i, 25, -50, 150);
    return {
      id: 'smp-suhu',
      mode: 'konversi',
      parameters: { temp },
      objective: 'konversi-suhu',
      hideAnswerUntilAttempt: true,
    };
  }

  // 2. ALJABAR / PERSAMAAN / PERTIDAKSAMAAN (termasuk "tabung selam" dalam soal pertidaksamaan!) — sebelum geometri 3D!
  if (
    /\b(pertidaksamaan|persamaan linear|plsv|ptlsv|spldv|koefisien|variabel|konstanta|aljabar|suku sejenis|diskriminan|persamaan kuadrat)\b/.test(
      tanya,
    ) ||
    /(?:\d*x\s*[+\-−]\s*\d+\s*(?:=|≤|≥|<|>)|\b(?:minimal|maksimal|paling sedikit|paling banyak)\b.*\b(?:tabung|kotak|paket|botol|kursi)\b)/.test(
      tanya,
    )
  ) {
    if (grade >= 6 || /\b(pertidaksamaan|persamaan|variabel|koefisien|aljabar)\b/.test(tanya)) {
      const mEq = tanya.match(/(\d)?x\s*([+\-−])\s*(\d+)\s*=\s*(\d+)/);
      const params = mEq
        ? {
            a: clamp(Number(mEq[1] || 1), 1, 5),
            b: clamp(Number(mEq[3]), 0, 9),
            rhs: clamp(Number(mEq[4]), 1, 30),
            x: 1,
          }
        : { a: 2, b: 3, rhs: 11, x: 1 };
      return {
        id: 'smp-aljabar',
        mode: /pertidaksamaan|≤|≥|<|>|minimal|maksimal/.test(tanya) ? 'pertidaksamaan' : 'persamaan',
        parameters: params,
        objective: 'selesaikan-x',
        hideAnswerUntilAttempt: true,
      };
    }
  }

  // 3. PERUBAHAN WUJUD & PARTIKEL (mentega mencair, air membeku/pembeku kulkas, menguap, mengembun, menyublim) — sebelum Lab Jam!
  if (
    /\b(mencair|membeku|pembeku|menguap|mengembun|menyublim|mengkristal|deposisi|perubahan wujud|wujud benda|zat padat|zat cair|zat gas|partikel zat|kalor laten|kalor jenis)\b/.test(
      tanya,
    ) ||
    /\b(mentega|es batu|air minum)\b.*\b(cair|es|uap|beku)\b/.test(tanya)
  ) {
    const phase = /\b(menguap|gas|uap|menyublim)\b/.test(tanya)
      ? 'Gas'
      : /\b(membeku|pembeku|padat|es batu|menjadi es)\b/.test(tanya)
        ? 'Padat'
        : 'Cair';
    return {
      id: 'sd-wujud',
      mode: phase.toLowerCase(),
      parameters: { phase, energy: phase === 'Gas' ? 9 : phase === 'Cair' ? 5 : 2 },
      objective: 'amati-wujud',
      hideAnswerUntilAttempt: true,
    };
  }

  // 4. PANCAINDRA & TEKSTUR (kapas lembut, batu keras, suara, aroma, rasa, penglihatan) — sebelum Magnet!
  if (
    /\b(panca\s*indera|pancaindra|indra penglihat|indra pendengar|indra pencium|indra pengecap|indra peraba|tekstur|halus|kasar|lembut|keras|mengecap|aroma|gendang telinga|retina|pupil|kuncup pengecap)\b/.test(
      tanya,
    ) &&
    !/\b(magnet|kutub|besi|kompas)\b/.test(tanya)
  ) {
    const sense = /\b(mata|warna|cahaya|retina|pupil|melihat)\b/.test(tanya)
      ? 'Mata'
      : /\b(telinga|suara|bunyi|mendengar|gendang)\b/.test(tanya)
        ? 'Telinga'
        : /\b(hidung|aroma|bau|mencium)\b/.test(tanya)
          ? 'Hidung'
          : /\b(lidah|rasa|manis|asin|asam|pahit|mengecap)\b/.test(tanya)
            ? 'Lidah'
            : 'Kulit';
    return {
      id: 'sd-indra',
      mode: sense.toLowerCase(),
      parameters: { sense },
      objective: 'fungsi-indra',
      hideAnswerUntilAttempt: true,
    };
  }

  // 5. OPERASI HITUNG MEMBAGI / MENGELOMPOKKAN BENDA (termasuk membagi tablet vitamin ke kotak!) — sebelum Lab Gizi!
  if (
    /\b(dibagikan|membagi|sama banyak|sama rata|tiap kotak|tiap keranjang|tiap piring|tiap kantong|tiap baris|tiap tumpuk|kelompok|kelereng|apel|jeruk|permen|tablet|kue)\b/.test(
      tanya,
    ) &&
    /\b(\d+)\b/.test(tanya) &&
    !/\b(pecahan|persen|%|skala|denah|volume|luas|keliling|gizi|isi piringku|protein|karbohidrat|nutrisi|kalori)\b/.test(
      tanya,
    )
  ) {
    const nums = [...tanya.matchAll(/\b(\d+)\b/g)].map((m) => Number(m[1]));
    const count = nums.length >= 1 ? clamp(nums[0], 2, 20) : 12;
    const groups = nums.length >= 2 ? clamp(nums[1], 1, 5) : 3;
    return {
      id: 'paud-hitung',
      mode: grade === 0 ? 'hitung' : 'bagi',
      parameters: { count, groups },
      objective: 'operasi-hitung',
      hideAnswerUntilAttempt: true,
    };
  }

  // =========================================================================
  // PEMETAAN KONTEKSTUAL LENGKAP UNTUK 45 LAB
  // =========================================================================

  // 6. KOORDINAT & TRANSFORMASI
  if (/\b(koordinat|kartesius|kuadran|translasi|refleksi|pencerminan|rotasi 90|rotasi 180|dilatasi|bayangan titik)\b/.test(tanya)) {
    const pt = tanya.match(/\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/);
    const mode = /sumbu-?y/.test(tanya)
      ? 'Refleksi Y'
      : /rotasi/.test(tanya)
        ? 'Rotasi 180°'
        : /translasi/.test(tanya)
          ? 'Translasi kanan 1'
          : 'Refleksi X';
    return {
      id: 'smp-koordinat',
      mode,
      parameters: { x: pt ? clamp(Number(pt[1]), -8, 8) : 4, y: pt ? clamp(Number(pt[2]), -5, 5) : 3, mode },
      objective: 'transformasi-titik',
      hideAnswerUntilAttempt: true,
    };
  }

  // 7. STATISTIKA & DIAGRAM
  if (/\b(rata-rata|mean|median|modus|jangkauan|diagram batang|diagram lingkaran|tabel frekuensi|kuartil)\b/.test(tanya)) {
    return {
      id: 'smp-statistik',
      mode: 'diagram',
      parameters: { a: 6, b: 12, c: 8, d: 15, e: 9 },
      objective: 'analisis-data',
      hideAnswerUntilAttempt: true,
    };
  }

  // 8. PELUANG (wajib konteks probabilitas/lempar, hindari soal bentuk koin PAUD!)
  if (/\b(peluang|ruang sampel|frekuensi harapan)\b/.test(tanya) || (/\b(dadu|uang logam|koin)\b/.test(tanya) && /\b(dilempar|lempar|muncul|kemungkinan|acak)\b/.test(tanya))) {
    const isCoin = /\b(koin|uang logam)\b/.test(tanya);
    return {
      id: 'smp-peluang',
      mode: isCoin ? 'Koin' : 'Dadu',
      parameters: { kind: isCoin ? 'Koin' : 'Dadu', face: 1 },
      objective: 'peluang-eksperimen',
      hideAnswerUntilAttempt: true,
    };
  }

  // 9. OPTIK (Cahaya, Cermin, Lensa, Prisma, Pembiasan — jangan tertipu nama tempat seperti "Halte Pelangi")
  if (/\b(cermin datar|cermin cekung|cermin cembung|lensa cembung|lensa cekung|pembiasan|pemantulan cahaya|sudut datang|sudut pantul|prisma kaca|dispersi|spektrum pelangi|warna pelangi|terbentuknya pelangi|miopia|hipermetropi|dioptri)\b/.test(tanya)) {
    const mode = /lensa cembung|hipermetropi/.test(tanya)
      ? 'Lensa cembung'
      : /lensa cekung|miopia/.test(tanya)
        ? 'Lensa cekung'
        : /prisma|pelangi|dispersi/.test(tanya)
          ? 'Prisma'
          : 'Cermin datar';
    return {
      id: 'smp-optik',
      mode,
      parameters: { mode, angle: 35, focus: 80 },
      objective: 'jalur-sinar',
      hideAnswerUntilAttempt: true,
    };
  }

  // 10. BUNYI & GELOMBANG
  if (/\b(frekuensi|amplitudo|panjang gelombang|cepat rambat|gelombang bunyi|gelombang transversal|longitudinal|resonansi|gema|gaung|audiosonik|ultrasonik|infrasonik|hertz|hz)\b/.test(tanya)) {
    const freq = numFrom(tanya, /(\d+)\s*hz\b/i, 440, 100, 1000);
    return {
      id: 'smp-bunyi',
      mode: 'gelombang',
      parameters: { frequency: freq, amplitude: 55 },
      objective: 'karakter-gelombang',
      hideAnswerUntilAttempt: true,
    };
  }

  // 11. ASAM, BASA, & pH
  if (/\b(asam|basa|skala ph|\bph\s*\d|lakmus|indikator universal|netralisasi)\b/.test(tanya) && !/\b(hujan asam|asam lambung|asam lemak|asam amino)\b/.test(tanya)) {
    const ph = floatFrom(tanya, /\bph\s*=?\s*(\d+(?:[.,]\d+)?)/i, 4, 0, 14);
    return {
      id: 'smp-asam-basa',
      mode: 'uji-ph',
      parameters: { ph, drop: 3 },
      objective: 'identifikasi-ph',
      hideAnswerUntilAttempt: true,
    };
  }

  // 12. TUAS & PESAWAT SEDERHANA
  if (/\b(tuas|pengungkit|titik tumpu|lengan kuasa|lengan beban|keuntungan mekanis|momen gaya)\b/.test(tanya)) {
    const kind = /jenis\s*(?:ii|2|kedua)/.test(tanya) ? 'II' : /jenis\s*(?:iii|3|ketiga)/.test(tanya) ? 'III' : 'I';
    return {
      id: 'smp-tuas',
      mode: kind,
      parameters: { kind, pivot: 5, load: 8, force: 6 },
      objective: 'seimbangkan-tuas',
      hideAnswerUntilAttempt: true,
    };
  }

  // 13. HUKUM OHM vs RANGKAIAN LISTRIK SERI/PARALEL
  if (/\b(hukum ohm|hambatan|ohm|Ω|amperemeter|voltmeter|kuat arus|beda potensial|daya listrik|kwh)\b/.test(tanya)) {
    const v = numFrom(tanya, /(\d+)\s*v(?:olt)?\b/i, 12, 1, 24);
    const r = numFrom(tanya, /(\d+)\s*(?:ohm|ω)\b/i, 15, 1, 100);
    return {
      id: 'smp-ohm',
      mode: /paralel/.test(tanya) ? 'paralel' : /seri/.test(tanya) ? 'seri' : 'ohm',
      parameters: { voltage: v, resistance: r },
      objective: 'hitung-arus',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(rangkaian seri|rangkaian paralel|sakelar|lampu padam|konduktor listrik|isolator listrik)\b/.test(tanya)) {
    const wiring = /paralel/.test(tanya) ? 'Paralel' : 'Seri';
    return {
      id: 'sd-listrik',
      mode: wiring.toLowerCase(),
      parameters: { wiring, power: 'Tutup', bulb: 'Utuh' },
      objective: 'uji-rangkaian',
      hideAnswerUntilAttempt: true,
    };
  }

  // 14. SKALA & DENAH
  if (/\b(skala|denah|peta berskala|jarak pada peta|jarak sebenarnya)\b/.test(tanya) && !/\b(skala ph|skala suhu|skala magnitudo|skala richter)\b/.test(tanya)) {
    const scale = numFrom(tanya, /1\s*:\s*(\d[\d.]*)/, 100, 10, 500);
    return {
      id: 'smp-denah',
      mode: 'Denah',
      parameters: { view: 'Denah', width: 8, depth: 5, scale: Math.round(scale / 10) * 10 || 100, x: 60, y: 50 },
      objective: 'skala-denah',
      hideAnswerUntilAttempt: true,
    };
  }

  // 15. GEOMETRI 3D & JARING-JARING
  if (/\b(jaring-jaring|jaring jaring)\b/.test(tanya) && /\b(kubus|balok)\b/.test(tanya)) {
    const shape = /balok/.test(tanya) ? 'Balok' : 'Kubus';
    return {
      id: 'sd-jaring',
      mode: shape,
      parameters: { shape, width: 8, depth: 5, height: 6, fold: 40 },
      objective: 'jaring-bangun',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(tabung|kerucut|bola|setengah bola|prisma|limas|kubus|balok)\b/.test(tanya) && /\b(volume|luas permukaan|selimut|rusuk|titik sudut|sisi|diagonal|jari-jari|diameter|jaring)\b/.test(tanya)) {
    const shape = /tabung berongga/.test(tanya)
      ? 'Tabung berongga'
      : /kerucut terpancung/.test(tanya)
        ? 'Kerucut terpancung'
        : /setengah bola/.test(tanya)
          ? 'Setengah bola'
          : /\bbola\b/.test(tanya)
            ? 'Bola'
            : /kerucut/.test(tanya)
              ? 'Kerucut'
              : /tabung/.test(tanya)
                ? 'Tabung'
                : /prisma segi\s*enam|prisma segienam/.test(tanya)
                  ? 'Prisma 6'
                  : /prisma segi\s*lima|prisma segilima/.test(tanya)
                    ? 'Prisma 5'
                    : /prisma/.test(tanya)
                      ? 'Prisma 3'
                      : /limas segi\s*enam/.test(tanya)
                        ? 'Limas 6'
                        : /limas segi\s*lima/.test(tanya)
                          ? 'Limas 5'
                          : /limas segi\s*empat|limas segiempat|limas persegi/.test(tanya)
                            ? 'Limas 4'
                            : /limas/.test(tanya)
                              ? 'Limas 3'
                              : /balok/.test(tanya)
                                ? 'Balok'
                                : 'Kubus';
    const r = numFrom(tanya, /(?:jari-jari|r)\s*(?:=|adalah|sebesar)?\s*(\d+)/i, 7, 1, 20);
    const h = numFrom(tanya, /(?:tinggi|t)\s*(?:=|adalah|sebesar)?\s*(\d+)/i, 12, 1, 30);
    const piMode = /3,14/.test(tanya) ? '3,14' : /22\/7/.test(tanya) || r % 7 === 0 ? '22/7' : '3,14';
    if (grade > 0 && grade <= 5 && (shape === 'Kubus' || shape === 'Balok') && /jaring|rusuk|titik sudut/.test(tanya)) {
      return {
        id: 'sd-jaring',
        mode: shape,
        parameters: { shape, width: 8, depth: 5, height: 6, fold: 30 },
        objective: 'struktur-bangun',
        hideAnswerUntilAttempt: true,
      };
    }
    return {
      id: 'smp-ruang',
      mode: shape,
      parameters: { shape, radius: r, height: h, width: Math.min(20, r), depth: 6, piMode, fold: 0, fill: 0 },
      objective: /volume/.test(tanya) ? 'volume' : 'luas-permukaan',
      hideAnswerUntilAttempt: true,
    };
  }

  // 16. BANGUN DATAR & SUDUT
  if (/\b(segitiga|persegi panjang|persegi|lingkaran|setengah lingkaran|jajar genjang|trapesium|belah ketupat|layang-layang|segi lima|pentagon|segi enam|heksagon)\b/.test(tanya) && /\b(luas|keliling|sudut|sisi|diagonal|simetri|jari-jari|diameter|juring|busur)\b/.test(tanya)) {
    if (grade === 0) {
      return {
        id: 'paud-bentuk',
        mode: 'AB',
        parameters: { pattern: 'AB', piece: 'Segitiga' },
        objective: 'kenal-bentuk',
        hideAnswerUntilAttempt: true,
      };
    }
    const shape = /setengah lingkaran/.test(tanya)
      ? 'Setengah lingkaran'
      : /lingkaran/.test(tanya)
        ? 'Lingkaran'
        : /persegi panjang/.test(tanya)
          ? 'Persegi panjang'
          : /trapesium/.test(tanya)
            ? 'Trapesium'
            : /jajar genjang/.test(tanya)
              ? 'Jajar genjang'
              : /belah ketupat/.test(tanya)
                ? 'Belah ketupat'
                : /layang-layang/.test(tanya)
                  ? 'Layang-layang'
                  : /segi enam|heksagon/.test(tanya)
                    ? 'Segi enam'
                    : /segi lima|pentagon/.test(tanya)
                      ? 'Segi lima'
                      : /persegi/.test(tanya)
                        ? 'Persegi'
                        : 'Segitiga';
    return {
      id: 'sd-datar',
      mode: shape,
      parameters: { shape, width: 10, height: 7, x: 4 },
      objective: /luas/.test(tanya) ? 'luas-datar' : 'keliling-datar',
      hideAnswerUntilAttempt: true,
    };
  }

  // 17. JAM & WAKTU (hanya bila benar-benar membaca/menghitung jam, bukan "beberapa menit mencair")
  if (
    (/\b(pukul|jarum jam|jarum pendek|jarum panjang|jam dinding|o['’]clock|quarter past|quarter to|half past|what time|minutes? (?:past|to))\b/.test(tanya) ||
      (/\b(durasi|lama waktu|dimulai|berakhir)\b/.test(tanya) && /\d{1,2}[:.]\d{2}/.test(tanya))) &&
    !/\b(mencair|membeku|kecepatan|km\/jam|debit|liter\/menit)\b/.test(tanya)
  ) {
    const tm = tanya.match(/\b(\d{1,2})[:.](\d{2})\b/);
    const hr = tm ? clamp(Number(tm[1]), 0, 23) : 8;
    const mn = tm ? clamp(Number(tm[2]), 0, 59) : 0;
    if (grade === 0) {
      return { id: 'paud-jam', mode: 'harian', parameters: { hour: hr }, objective: 'waktu-harian', hideAnswerUntilAttempt: true };
    }
    return {
      id: 'sd-jam',
      mode: /o['’]clock|past|to|english|inggris/.test(tanya) ? 'dwibahasa' : 'baca-jam',
      parameters: { hour: hr, minute: mn, format: hr > 12 ? '24 jam' : '12 jam' },
      objective: 'baca-waktu',
      hideAnswerUntilAttempt: true,
    };
  }

  // 18. TAKARAN DAPUR (liter/mL) vs PECAHAN KUE
  if (/\b(ml|mililiter|liter|gelas ukur|sendok takar|takar|kapasitas wadah)\b/.test(tanya) && !/\b(bensin|solar|debit|pompa|keran|akuarium)\b/.test(tanya)) {
    const vol = numFrom(tanya, /(\d+)\s*ml\b/i, 250, 0, 1000);
    return {
      id: 'sd-takaran',
      mode: 'takaran',
      parameters: { volume: Math.round(vol / 5) * 5, spoon: 15 },
      objective: 'ukur-volume',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(pecahan|pembilang|penyebut|senilai)\b/.test(tanya) || /\b[1-9]\/(?:[2-9]|1[0-2])\b/.test(tanya)) {
    const fm = tanya.match(/\b([1-9])\/(1[0-2]|[2-9])\b/);
    const parts = fm ? clamp(Number(fm[2]), 2, 12) : 4;
    const taken = fm ? clamp(Number(fm[1]), 0, parts) : 1;
    return {
      id: 'sd-pecahan',
      mode: 'pecahan',
      parameters: { parts, taken },
      objective: 'banding-pecahan',
      hideAnswerUntilAttempt: true,
    };
  }

  // 19. NILAI TEMPAT
  if (/\b(nilai tempat|ratusan|puluhan|satuan|ribuan|bentuk panjang)\b/.test(tanya) && /\d/.test(tanya)) {
    const n = numFrom(tanya, /\b(\d{2,3})\b/, 234, 0, 999);
    return {
      id: 'sd-nilai',
      mode: 'nilai-tempat',
      parameters: { number: n },
      objective: 'susun-bilangan',
      hideAnswerUntilAttempt: true,
    };
  }

  // 20. MAGNET
  if (/\b(magnet|kutub utara|kutub selatan|elektromagnet|feromagnetik|gaya lorentz|medan magnet|tarik-menarik|tolak-menolak)\b/.test(tanya)) {
    if (grade === 0) {
      return {
        id: 'paud-magnet',
        mode: 'uji',
        parameters: { item: 'Paku', distance: 55 },
        objective: 'benda-magnet',
        hideAnswerUntilAttempt: true,
      };
    }
    const poles = /utara.*utara|senama|tolak/.test(tanya) ? 'U–U' : /selatan.*selatan/.test(tanya) ? 'S–S' : 'U–S';
    return {
      id: 'sd-magnet',
      mode: 'kutub',
      parameters: { poles, distance: 45 },
      objective: 'interaksi-kutub',
      hideAnswerUntilAttempt: true,
    };
  }

  // 21. GERHANA & TATA SURYA
  if (/\b(gerhana matahari|gerhana bulan|umbra|penumbra)\b/.test(tanya)) {
    const kind = /gerhana bulan/.test(tanya) ? 'Bulan' : 'Matahari';
    return {
      id: 'sd-gerhana',
      mode: kind,
      parameters: { kind, offset: 0 },
      objective: 'posisi-gerhana',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(tata surya|planet|merkurius|venus|mars|jupiter|saturnus|uranus|neptunus|rotasi bumi|revolusi bumi|orbit|asteroid|komet)\b/.test(tanya)) {
    const planet = ['Merkurius', 'Venus', 'Bumi', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus'].find((p) =>
      tanya.includes(p.toLowerCase()),
    ) || 'Bumi';
    return {
      id: 'sd-surya',
      mode: planet,
      parameters: { planet, speed: 2 },
      objective: 'amati-orbit',
      hideAnswerUntilAttempt: true,
    };
  }

  // 22. GRAVITASI / JATUH BEBAS
  if (/\b(gravitasi|jatuh bebas|gaya berat|energi potensial gravitasi)\b/.test(tanya)) {
    const height = numFrom(tanya, /(\d+)\s*m\b/i, 10, 1, 50);
    return {
      id: 'sd-gravitasi',
      mode: 'bandingkan',
      parameters: { height, time: 0 },
      objective: 'banding-gravitasi',
      hideAnswerUntilAttempt: true,
    };
  }

  // 23. EKOSISTEM & RANTAI MAKANAN
  if (/\b(rantai makanan|jaring-jaring makanan|ekosistem|produsen|konsumen|dekomposer|herbivor|karnivor|omnivor|simbiosis|piramida makanan)\b/.test(tanya)) {
    return {
      id: 'sd-ekosistem',
      mode: 'rantai',
      parameters: { step: 2 },
      objective: 'alur-energi',
      hideAnswerUntilAttempt: true,
    };
  }

  // 24. FOTOSINTESIS & PERTUMBUHAN TANAMAN
  if (/\b(fotosintesis|klorofil|stomata|xilem|floem|glukosa)\b/.test(tanya)) {
    return {
      id: 'sd-foto',
      mode: 'fotosintesis',
      parameters: { light: 8, water: 7 },
      objective: 'proses-fotosintesis',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(berkecambah|pertumbuhan tanaman|tunas|biji menjadi tanaman|menyiram tanaman|akar.*batang)\b/.test(tanya)) {
    return {
      id: 'paud-tanaman',
      mode: 'kebun',
      parameters: { day: 12, water: 6, light: 7 },
      objective: 'rawat-tanaman',
      hideAnswerUntilAttempt: true,
    };
  }

  // 25. SIKLUS AIR
  if (/\b(siklus air|daur air|evaporasi|transpirasi|kondensasi|presipitasi|infiltrasi|limpasan|akumulasi air|hujan.*awan|air tanah)\b/.test(tanya)) {
    const stage = /evaporasi|penguapan/.test(tanya)
      ? 'Evaporasi'
      : /transpirasi|stomata/.test(tanya)
        ? 'Transpirasi'
        : /kondensasi|pengembunan|awan/.test(tanya)
          ? 'Kondensasi'
          : /presipitasi|hujan/.test(tanya)
            ? 'Presipitasi'
            : /infiltrasi|meresap|resap|air tanah/.test(tanya)
              ? 'Infiltrasi'
              : /akumulasi|koleksi/.test(tanya)
                ? 'Akumulasi'
                : 'Limpasan';
    return {
      id: 'sd-air',
      mode: stage,
      parameters: { stage },
      objective: 'tahap-siklus-air',
      hideAnswerUntilAttempt: true,
    };
  }

  // 26. SISTEM PENCERNAAN
  if (/\b(pencernaan|kerongkongan|lambung|usus halus|usus besar|enzim|ptialin|amilase|pepsin|lipase|empedu|asam klorida)\b/.test(tanya)) {
    const step = /mulut|ptialin|amilase/.test(tanya)
      ? 'Mulut'
      : /kerongkongan|esofagus/.test(tanya)
        ? 'Kerongkongan'
        : /lambung|pepsin|hcl|asam klorida/.test(tanya)
          ? 'Lambung'
          : /usus halus|vili|lipase/.test(tanya)
            ? 'Usus halus'
            : /usus besar|feses/.test(tanya)
              ? 'Usus besar'
              : 'Lambung';
    return {
      id: 'sd-cerna',
      mode: step,
      parameters: { step },
      objective: 'jalur-pencernaan',
      hideAnswerUntilAttempt: true,
    };
  }

  // 27. SISTEM PERNAPASAN
  if (/\b(pernapasan|paru-paru|diafragma|alveolus|trakea|bronkus|bronkiolus|inspirasi|ekspirasi|kapasitas vital|asma)\b/.test(tanya)) {
    const zoom = /alveolus|difusi|pertukaran/.test(tanya) ? 'Alveolus' : 'Paru-paru';
    return {
      id: 'sd-napas',
      mode: zoom,
      parameters: { air: 60, zoom },
      objective: 'mekanisme-napas',
      hideAnswerUntilAttempt: true,
    };
  }

  // 28. DETAK JANTUNG & PEREDARAN DARAH / ENERGI TUBUH
  if (/\b(detak jantung|denyut nadi|jantung.*darah|bilik kiri|bilik kanan|serambi|peredaran darah|arteri|vena|hemoglobin)\b/.test(tanya)) {
    return {
      id: 'smp-jantung',
      mode: 'nadi',
      parameters: { bpm: 90 },
      objective: 'amati-detak',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(kkal|kalori|neraca energi|energi makanan)\b/.test(tanya)) {
    return {
      id: 'smp-energi',
      mode: 'neraca',
      parameters: { input: 250, output: 180 },
      objective: 'banding-energi',
      hideAnswerUntilAttempt: true,
    };
  }

  // 29. GIZI (ISI PIRINGKU) & KEBIASAAN SEHAT
  if (/\b(isi piringku|gizi seimbang|makanan pokok|protein|karbohidrat|vitamin|kalsium|zat besi|anemia)\b/.test(tanya) && !/\b(membagi|kotak|keranjang)\b/.test(tanya)) {
    return {
      id: 'sd-gizi',
      mode: 'piring',
      parameters: { staple: 'Nasi', veg: 'Bayam', protein: 'Telur', fruit: 'Jeruk' },
      objective: 'susun-gizi',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(cuci tangan|mencuci tangan|gosok gigi|menyikat gigi|kebersihan diri)\b/.test(tanya)) {
    return {
      id: 'sd-sehat',
      mode: 'cuci-tangan',
      parameters: { step: 'Sabuni' },
      objective: 'urutan-sehat',
      hideAnswerUntilAttempt: true,
    };
  }

  // 30. PETA INDONESIA & BUDAYA NUSANTARA
  if (/\b(wib|wita|wit|zona waktu|khatulistiwa|garis wallace|garis weber|fauna asiatis|fauna australis|negara maritim|negara kepulauan|pulau sumatra|pulau jawa|pulau kalimantan|pulau sulawesi|pulau papua)\b/.test(tanya)) {
    const region = /sumatra|sumatera/.test(tanya)
      ? 'Sumatra'
      : /kalimantan/.test(tanya)
        ? 'Kalimantan'
        : /sulawesi|makassar/.test(tanya)
          ? 'Sulawesi'
          : /bali|nusa tenggara|komodo/.test(tanya)
            ? 'Bali dan Nusa Tenggara'
            : /maluku|ambon/.test(tanya)
              ? 'Maluku'
              : /papua|jayapura|wit\b/.test(tanya)
                ? 'Papua'
                : 'Jawa';
    return {
      id: 'sd-peta',
      mode: region,
      parameters: { region },
      objective: 'jelajah-wilayah',
      hideAnswerUntilAttempt: true,
    };
  }
  if (/\b(rumah gadang|joglo|honai|rumah adat|suku minangkabau|suku asmat|tari saman|tari kecak|angklung|sasando)\b/.test(tanya)) {
    const region = /gadang|minang|padang|sumatra barat/.test(tanya)
      ? 'Sumatera Barat'
      : /honai|papua|asmat|dani/.test(tanya)
        ? 'Papua'
        : 'Jawa Tengah';
    return {
      id: 'sd-budaya',
      mode: region,
      parameters: { region },
      objective: 'kenal-budaya',
      hideAnswerUntilAttempt: true,
    };
  }

  // 31. PAUD khusus: warna/cat, pola, timbangan
  if (grade === 0 && /\b(warna|merah|biru|kuning|hijau|ungu|jingga)\b/.test(tanya)) {
    if (/\b(cat|palet|kuas|campur.*kuning)\b/.test(tanya)) {
      return { id: 'paud-cat', mode: 'campur', parameters: { a: 'Kuning', b: 'Biru', mix: 50 }, objective: 'campur-cat', hideAnswerUntilAttempt: true };
    }
    return { id: 'paud-warna', mode: 'rgb', parameters: { r: 240, g: 185, b: 65 }, objective: 'campur-cahaya', hideAnswerUntilAttempt: true };
  }
  if (/\b(lebih berat|lebih ringan|timbangan|seimbang)\b/.test(tanya) && grade <= 2) {
    return { id: 'paud-timbang', mode: 'timbang', parameters: { left: 2, right: 3 }, objective: 'banding-berat', hideAnswerUntilAttempt: true };
  }
  if (/\b(pola|berulang|manik|urutan bentuk|berbentuk bundar|berbentuk segitiga|berbentuk kotak|berbentuk lingkaran)\b/.test(tanya) && grade <= 2) {
    return { id: 'paud-bentuk', mode: 'AB', parameters: { pattern: 'AB', piece: /bundar|lingkaran/.test(tanya) ? 'Bulat' : /segitiga/.test(tanya) ? 'Segitiga' : 'Bintang' }, objective: 'lanjut-pola', hideAnswerUntilAttempt: true };
  }

  // Sisanya: tidak cukup jelas atau tidak memerlukan eksperimen visual -> sembunyikan tombol
  return { status: 'ambiguous' };
}

// Kumpulkan seluruh soal dari 4 sumber
const allQuestions = [];

// 1. bank19.js (850 keys × 5 = 4.250)
for (const [bKey, arr] of Object.entries(bank19)) {
  const parts = bKey.split('-'); // G-v19-{world}-{stop}-{grade}
  const stop = parts[3];
  const grade = Number(parts[4]);
  arr.forEach((q, idx) => {
    const qid = `${bKey}#${idx + 1}`;
    const clue = detectiveCases[qid] || null;
    allQuestions.push({ qid, source: 'bank19', grade, subject: stop, q, clue });
  });
}

// 2. MAPEL_MODUL (data.js + materi.js)
for (const [mapelKey, mod] of Object.entries(MAPEL_MODUL)) {
  mod.bab.forEach((b, j) => {
    const grade = b.kelas || b.minKelas || (b.pemula ? 1 : 4);
    (b.soal || []).forEach((q, idx) => {
      const qid = `bab-${mapelKey}-${j}#${idx + 1}`;
      allQuestions.push({ qid, source: 'modul', grade, subject: mapelKey, q, clue: null });
    });
  });
}

// 3. examBank202.js (86 packs = 2.335)
for (const [packId, pack] of Object.entries(examBank202)) {
  pack.soal.forEach((q, idx) => {
    const qid = `exam-${packId}#${idx + 1}`;
    allQuestions.push({ qid, source: 'exam202', grade: pack.kelas, subject: pack.mapel, q, clue: null });
  });
}

const mapOut = {};
const stats = {
  totalScanned: allQuestions.length,
  bySource: {},
  mapped: 0,
  irrelevant: 0,
  ambiguous: 0,
  legacyMapped: 0,
  byLab: {},
  fixedMisroutes: [],
  keyAuditSamples: [],
};

const sampleMatchers = [
  { label: 'Celsius ke Kelvin', re: /cel[cs]ius.*kelvin|kelvin.*cel[cs]ius|\d+\s*°c.*kelvin/i },
  { label: 'Tabung selam pertidaksamaan', re: /tabung selam|pertidaksamaan.*tabung/i },
  { label: 'Mentega mencair', re: /mentega.*mencair|mencair.*mentega/i },
  { label: 'Air membeku', re: /air.*membeku|membeku.*jam/i },
  { label: 'Membagi tablet', re: /tablet|membagi.*kotak/i },
  { label: 'Tekstur kapas/batu', re: /kapas.*lembut|kapas.*keras|batu keras/i },
];

for (const item of allQuestions) {
  stats.bySource[item.source] = (stats.bySource[item.source] || 0) + 1;
  const oldId = legacyMatch(item.q, item.grade, item.clue);
  if (oldId) stats.legacyMapped++;

  const res = classifyQuestion(item.q, item.grade, item.subject, item.clue);
  let newId = null;
  if (res && res.id) {
    if (!catalogLabs.has(res.id)) throw Error('ID lab tidak ada di catalog.js: ' + res.id);
    newId = res.id;
    mapOut[item.qid] = res;
    stats.mapped++;
    stats.byLab[newId] = (stats.byLab[newId] || 0) + 1;
  } else if (res?.status === 'irrelevant') {
    stats.irrelevant++;
  } else {
    stats.ambiguous++;
  }

  // Catat sampel perbaikan salah arah
  const txt = String(item.q.tanya || '');
  for (const sm of sampleMatchers) {
    if (sm.re.test(txt) && stats.keyAuditSamples.filter((x) => x.label === sm.label).length < 3) {
      stats.keyAuditSamples.push({
        label: sm.label,
        qid: item.qid,
        grade: item.grade,
        tanya: txt.slice(0, 110),
        sebelum: oldId || '(tidak terpetakan)',
        sesudah: newId || '(disembunyikan)',
      });
    }
  }
  if (oldId && oldId !== newId && stats.fixedMisroutes.length < 40) {
    // Prioritaskan contoh yang benar-benar berubah arah lab (bukan sekadar split ID)
    const isMajorChange =
      (oldId === 'smp-geometri-skala' && newId !== 'smp-ruang' && newId !== 'smp-denah') ||
      (oldId === 'sd-jam' && newId !== 'sd-jam') ||
      (oldId === 'paud-jam' && newId !== 'paud-jam') ||
      (oldId === 'sd-gizi-indera' && !['sd-gizi', 'sd-indra', 'sd-sehat'].includes(newId)) ||
      (oldId === 'paud-magnet' && newId !== 'paud-magnet');
    if (isMajorChange) {
      stats.fixedMisroutes.push({
        qid: item.qid,
        grade: item.grade,
        tanya: txt.slice(0, 100),
        sebelum: oldId,
        sesudah: newId || '(disembunyikan)',
      });
    }
  }
}

fs.mkdirSync(path.join(ROOT, 'materi-v210'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'materi-v210', 'lab-question-map-210.json'),
  JSON.stringify(mapOut),
  'utf8',
);
fs.writeFileSync(
  path.join(ROOT, 'materi-v210', 'audit-pemetaan-soal-210.json'),
  JSON.stringify(stats, null, 2),
  'utf8',
);

console.log('Total soal diaudit:', stats.totalScanned, stats.bySource);
console.log('Terpetakan baru:', stats.mapped, '| Tidak relevan:', stats.irrelevant, '| Ambigu/disembunyikan:', stats.ambiguous, '| Legacy lama:', stats.legacyMapped);
console.log('Jumlah lab tercakup oleh metadata:', Object.keys(stats.byLab).length);
console.log('\nSampel kasus audit utama:');
console.table(stats.keyAuditSamples);
console.log('\nContoh perbaikan salah arah signifikan (' + stats.fixedMisroutes.length + ' sampel):');
console.table(stats.fixedMisroutes.slice(0, 12));
