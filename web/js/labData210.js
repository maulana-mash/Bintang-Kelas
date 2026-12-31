// Mesin rumus, konversi, data materi terverifikasi, alias migrasi, dan 135 tantangan (45 Lab × 3)
// Bintang Kelas v2.1 — Laboratorium Koko. Tanpa import eksternal, aman di Node & bundle browser.
(() => {
  'use strict';

  const gcd210 = (a, b) => {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  };

  function simplifyFrac210(num, den) {
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return { n: 0, d: 1, exactDecimal: true };
    const sign = num * den < 0 ? -1 : 1;
    let a = Math.abs(num);
    let b = Math.abs(den);
    let scale = 1;
    while (
      scale < 1e6 &&
      (Math.abs(a * scale - Math.round(a * scale)) > 1e-9 || Math.abs(b * scale - Math.round(b * scale)) > 1e-9)
    ) {
      scale *= 10;
    }
    a = Math.round(a * scale);
    b = Math.round(b * scale);
    if (b === 0) return { n: 0, d: 1, exactDecimal: true };
    const g = gcd210(a, b);
    const n = sign * Math.round(a / g);
    const d = Math.round(b / g);
    let tmp = d;
    while (tmp % 2 === 0) tmp /= 2;
    while (tmp % 5 === 0) tmp /= 5;
    return { n, d, exactDecimal: tmp === 1 };
  }

  function fmtNum210(val, maxDec = 2, fixed = false) {
    if (!Number.isFinite(val)) return '0';
    const clean = Math.abs(val) < 1e-10 ? 0 : val;
    if (fixed) {
      return clean.toLocaleString('id-ID', { minimumFractionDigits: maxDec, maximumFractionDigits: maxDec });
    }
    return Number(clean.toFixed(maxDec)).toLocaleString('id-ID', { maximumFractionDigits: maxDec });
  }

  // Format angka rasional dengan penanda '=' bila eksak dan '≈' bila dibulatkan
  function fmtRational210(num, den, maxDec = 4) {
    const { n, d, exactDecimal } = simplifyFrac210(num, den);
    const val = n / d;
    if (Number.isInteger(val)) return { sign: '=', text: val.toLocaleString('id-ID'), val, n, d, exact: true };
    const rounded = Number(val.toFixed(maxDec));
    const isExact = exactDecimal && Math.abs(val - rounded) < 1e-12;
    return {
      sign: isExact ? '=' : '≈',
      text: rounded.toLocaleString('id-ID', { maximumFractionDigits: maxDec }),
      val,
      n,
      d,
      exact: isExact,
    };
  }

  // =========================================================================
  // 1. ALIAS & MIGRASI ID LAB LAMA -> 45 LAB KANONIKAL
  // =========================================================================
  const LAB_ALIASES_210 = {
    jam: 'sd-jam',
    magnet: 'sd-magnet',
    listrik: 'sd-listrik',
    pecahan: 'sd-pecahan',
    blok: 'sd-nilai',
    gerhana: 'sd-gerhana',
    'paud-campur-warna': 'paud-warna',
    'paud-bentuk-pola': 'paud-bentuk',
    'paud-timbang-benda': 'paud-timbang',
    'paud-jam-harian': 'paud-jam',
    'paud-coba-magnet': 'paud-magnet',
    'sd-jaring-jaring': 'sd-jaring',
    'sd-nilai-tempat': 'sd-nilai',
    'sd-rantai-makanan': 'sd-ekosistem',
    'sd-jatuh-bebas': 'sd-gravitasi',
    'smp-geometri': 'smp-ruang',
    'smp-skala-denah': 'smp-denah',
    'smp-detak-jantung': 'smp-jantung',
    'smp-energi-tubuh': 'smp-energi',
    'smp-tuas-gaya': 'smp-tuas',
    'smp-hukum-ohm': 'smp-ohm',
    'smp-detektif': 'smp-forensik-detektif',
  };

  const LAB_SPLITS_210 = {
    'sd-pecahan-dapur': {
      title: 'Pecahan dan Takaran Dapur',
      options: ['sd-pecahan', 'sd-takaran'],
      pick: (q) => (/liter|ml|resep|takaran|sendok|gelas ukur/i.test(q) ? 'sd-takaran' : /kue|pecahan|pembilang|penyebut|\d+\/\d+/i.test(q) ? 'sd-pecahan' : null),
    },
    'sd-bangun-ruang': {
      title: 'Nilai Tempat dan Jaring-Jaring Bangun Ruang',
      options: ['sd-nilai', 'sd-jaring'],
      pick: (q) => (/jaring|kubus|balok|lipat|rusuk|titik sudut/i.test(q) && !/nilai tempat/i.test(q) ? 'sd-jaring' : /nilai tempat|ratusan|puluhan|satuan|ribuan/i.test(q) ? 'sd-nilai' : null),
    },
    'sd-alam-ekosistem': {
      title: 'Gerhana, Gravitasi, dan Rantai Makanan',
      options: ['sd-gerhana', 'sd-gravitasi', 'sd-ekosistem'],
      pick: (q) => (/rantai|konsumen|produsen|ekosistem/i.test(q) ? 'sd-ekosistem' : /gravitasi|jatuh/i.test(q) ? 'sd-gravitasi' : /gerhana|bulan|matahari/i.test(q) ? 'sd-gerhana' : null),
    },
    'sd-gizi-indera': {
      title: 'Gizi, Pancaindra, dan Kebiasaan Sehat',
      options: ['sd-gizi', 'sd-indra', 'sd-sehat'],
      pick: (q) => (/cuci tangan|gosok gigi|kebersihan|sehat/i.test(q) ? 'sd-sehat' : /indera|indra|mata|telinga|hidung|lidah|kulit|tekstur/i.test(q) ? 'sd-indra' : /gizi|piring|makanan|lauk|sayur|buah/i.test(q) ? 'sd-gizi' : null),
    },
    'smp-geometri-skala': {
      title: 'Geometri 3D dan Studio Denah',
      options: ['smp-ruang', 'smp-denah'],
      pick: (q) => (/denah|skala|peta|ruang kelas/i.test(q) ? 'smp-denah' : /tabung|kerucut|bola|prisma|limas|kubus|balok|volume|luas permukaan/i.test(q) ? 'smp-ruang' : null),
    },
    'smp-jantung-kalori': {
      title: 'Detak Jantung dan Energi Tubuh',
      options: ['smp-jantung', 'smp-energi'],
      pick: (q) => (/kalori|kkal|energi|neraca/i.test(q) ? 'smp-energi' : /jantung|nadi|bpm|detak/i.test(q) ? 'smp-jantung' : null),
    },
    'smp-fisika-kuantitatif': {
      title: 'Tuas, Momen Gaya, dan Hukum Ohm',
      options: ['smp-tuas', 'smp-ohm'],
      pick: (q) => (/ohm|volt|arus|hambatan|seri|paralel|ampere/i.test(q) ? 'smp-ohm' : /tuas|pengungkit|momen|tumpu|lengan/i.test(q) ? 'smp-tuas' : null),
    },
  };

  function getCatalogLab210(id) {
    const labs = globalThis.KokoLab210?.labs || [];
    return labs.find((l) => l.id === id) || null;
  }

  function resolveLabAlias210(rawId, hintText = '') {
    const clean = String(rawId || '').trim().toLowerCase();
    if (!clean) return { canonical: null, ambiguous: null, migratedFrom: null };
    if (getCatalogLab210(clean)) return { canonical: clean, ambiguous: null, migratedFrom: null };
    if (Object.hasOwn(LAB_ALIASES_210, clean)) {
      return { canonical: LAB_ALIASES_210[clean], ambiguous: null, migratedFrom: clean };
    }
    if (Object.hasOwn(LAB_SPLITS_210, clean)) {
      const split = LAB_SPLITS_210[clean];
      const picked = hintText ? split.pick(hintText) : null;
      if (picked) return { canonical: picked, ambiguous: null, migratedFrom: clean };
      return { canonical: null, ambiguous: { legacyId: clean, title: split.title, options: split.options }, migratedFrom: clean };
    }
    return { canonical: null, ambiguous: null, migratedFrom: null };
  }

  // =========================================================================
  // 2. JAM DUA BAHASA 00–59 & DURASI LEWAT TENGAH MALAM
  // =========================================================================
  const ID_NUMS = [
    'nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan',
    'sepuluh', 'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas', 'enam belas',
    'tujuh belas', 'delapan belas', 'sembilan belas', 'dua puluh', 'dua puluh satu',
    'dua puluh dua', 'dua puluh tiga', 'dua puluh empat', 'dua puluh lima', 'dua puluh enam',
    'dua puluh tujuh', 'dua puluh delapan', 'dua puluh sembilan', 'tiga puluh',
  ];
  const EN_NUMS = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two',
    'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven',
    'twenty-eight', 'twenty-nine', 'thirty',
  ];

  const capFirst = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');

  function formatTime210(hour, minute, format = '24 jam') {
    const h24 = ((Math.round(Number(hour) || 0) % 24) + 24) % 24;
    const m = ((Math.round(Number(minute) || 0) % 60) + 60) % 60;
    const h12 = h24 % 12 || 12;
    const next12 = (h12 % 12) + 1;
    const pad = (v) => String(v).padStart(2, '0');
    const periodId = h24 < 4 ? 'dini hari' : h24 < 11 ? 'pagi' : h24 < 15 ? 'siang' : h24 < 18 ? 'sore' : 'malam';
    const digital24 = `${pad(h24)}.${pad(m)}`;
    const digital12 = `${pad(h12)}:${pad(m)} ${h24 < 12 ? 'AM' : 'PM'}`;

    let idNatural = '';
    if (m === 0) idNatural = `Pukul ${ID_NUMS[h12]} tepat`;
    else if (m === 15) idNatural = `Pukul ${ID_NUMS[h12]} lewat seperempat`;
    else if (m === 30) idNatural = `Setengah ${ID_NUMS[next12]}`;
    else if (m === 45) idNatural = `Pukul ${ID_NUMS[next12]} kurang seperempat`;
    else if (m < 30) idNatural = `Pukul ${ID_NUMS[h12]} lewat ${ID_NUMS[m]} menit`;
    else idNatural = `Pukul ${ID_NUMS[next12]} kurang ${ID_NUMS[60 - m]} menit`;

    const idFormal = m === 0 ? `Pukul ${h24} tepat (${periodId})` : `Pukul ${pad(h24)}.${pad(m)} (${periodId})`;

    let enNatural = '';
    if (m === 0) enNatural = `${capFirst(EN_NUMS[h12])} o’clock`;
    else if (m === 15) enNatural = `A quarter past ${EN_NUMS[h12]}`;
    else if (m === 30) enNatural = `Half past ${EN_NUMS[h12]}`;
    else if (m === 45) enNatural = `A quarter to ${EN_NUMS[next12]}`;
    else if (m < 30) {
      const unit = m === 1 ? 'minute' : 'minutes';
      enNatural = `${capFirst(EN_NUMS[m])} ${unit} past ${EN_NUMS[h12]}`;
    } else {
      const rem = 60 - m;
      const unit = rem === 1 ? 'minute' : 'minutes';
      enNatural = `${capFirst(EN_NUMS[rem])} ${unit} to ${EN_NUMS[next12]}`;
    }

    return {
      h24,
      h12,
      m,
      digital: format === '12 jam' ? digital12 : digital24,
      digital24,
      digital12,
      periodId,
      idNatural,
      idFormal,
      enNatural,
      hourAngle: (h12 % 12) * 30 + m * 0.5,
      minuteAngle: m * 6,
    };
  }

  function durationAcrossMidnight210(h1, m1, h2, m2) {
    const start = ((Math.round(h1) % 24) + 24) % 24 * 60 + (((Math.round(m1) % 60) + 60) % 60);
    const end = ((Math.round(h2) % 24) + 24) % 24 * 60 + (((Math.round(m2) % 60) + 60) % 60);
    const crossesMidnight = end < start;
    const totalMinutes = crossesMidnight ? 1440 - start + end : end - start;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const text =
      hours && minutes
        ? `${hours} jam ${minutes} menit`
        : hours
          ? `${hours} jam`
          : `${minutes} menit`;
    return { totalMinutes, hours, minutes, crossesMidnight, text };
  }

  // =========================================================================
  // 3. GEOMETRI 3D (15 BANGUN + 6 EKSPERIMEN LANJUTAN + π 3,14 / 22/7)
  // =========================================================================
  function getPi210(piMode) {
    const is227 = piMode === '22/7';
    return {
      mode: is227 ? '22/7' : '3,14',
      val: is227 ? 22 / 7 : 3.14,
      label: is227 ? '22/7' : '3,14',
    };
  }

  function regularPolyAreaAndPerim(n, circumR) {
    // Alas segi-n beraturan dengan jari-jari lingkaran luar R (cocok dengan space.js!)
    const side = 2 * circumR * Math.sin(Math.PI / n);
    const apothem = circumR * Math.cos(Math.PI / n);
    const perim = n * side;
    const area = 0.5 * perim * apothem;
    return { side, apothem, perim, area };
  }

  function computeSingleSolid210(shape, params, extra = {}) {
    const pi = getPi210(params.piMode);
    const r = Math.max(0.5, Number(params.radius) || 7);
    const h = Math.max(0.5, Number(params.height) || 20);
    const w = Math.max(0.5, Number(params.width) || 12);
    const d = Math.max(0.5, Number(params.depth) || 8);
    const inner = Math.min(r - 0.5, Math.max(0.5, Number(params.inner) || 3));
    const prismBaseMode = extra.prismBaseMode || params.prismBaseMode || 'beraturan';
    const triH = Math.max(1, Number(extra.triHeight ?? params.triHeight) || 6);

    let area = 0;
    let volume = 0;
    let baseArea = 0;
    let notes = [];
    let steps = [];
    let usesPi = false;
    let heightRef = h;

    if (shape === 'Tabung') {
      usesPi = true;
      baseArea = pi.val * r * r;
      area = 2 * pi.val * r * (r + h);
      volume = pi.val * r * r * h;
      steps = [
        `L = 2 × π × r × (r + t) ≈ 2 × ${pi.label} × ${fmtNum210(r)} × (${fmtNum210(r)} + ${fmtNum210(h)}) = ${fmtNum210(area, 2)} cm²`,
        `V = π × r² × t ≈ ${pi.label} × ${fmtNum210(r)}² × ${fmtNum210(h)} = ${fmtNum210(volume, 2)} cm³`,
      ];
      if (r % 7 === 0 && pi.mode === '3,14') {
        notes.push('Jari-jari kelipatan 7. Coba pilih π = 22/7 agar hasilnya bulat lebih mudah dihitung!');
      }
    } else if (shape === 'Kerucut') {
      usesPi = true;
      const s = Math.hypot(r, h);
      baseArea = pi.val * r * r;
      area = pi.val * r * (r + s);
      volume = (1 / 3) * pi.val * r * r * h;
      steps = [
        `Garis pelukis s = √(r² + t²) = √(${fmtNum210(r)}² + ${fmtNum210(h)}²) ≈ ${fmtNum210(s, 2)} cm`,
        `L = π × r × (r + s) ≈ ${fmtNum210(area, 2)} cm²`,
        `V = ⅓ × π × r² × t ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape === 'Bola') {
      usesPi = true;
      heightRef = 2 * r;
      baseArea = pi.val * r * r;
      area = 4 * pi.val * r * r;
      volume = (4 / 3) * pi.val * r * r * r;
      steps = [
        `L = 4 × π × r² ≈ 4 × ${pi.label} × ${fmtNum210(r)}² = ${fmtNum210(area, 2)} cm²`,
        `V = ⁴⁄₃ × π × r³ ≈ ⁴⁄₃ × ${pi.label} × ${fmtNum210(r)}³ ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
      notes.push('Bola menggunakan irisan lintang karena tidak memiliki jaring-jaring datar tanpa distorsi.');
    } else if (shape === 'Setengah bola') {
      usesPi = true;
      heightRef = r;
      baseArea = pi.val * r * r;
      const areaPejal = 3 * pi.val * r * r;
      const areaTanpaAlas = 2 * pi.val * r * r;
      area = areaPejal;
      volume = (2 / 3) * pi.val * r * r * r;
      steps = [
        `L permukaan pejal (dengan alas) = 3 × π × r² ≈ ${fmtNum210(areaPejal, 2)} cm²`,
        `L lengkung (tanpa alas) = 2 × π × r² ≈ ${fmtNum210(areaTanpaAlas, 2)} cm²`,
        `V = ⅔ × π × r³ ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape === 'Kubus') {
      // Kubus memakai field width sesuai catalog.js & space.js
      heightRef = w;
      baseArea = w * w;
      area = 6 * w * w;
      volume = w * w * w;
      const diagRuang = w * Math.sqrt(3);
      steps = [
        `Rusuk s = ${fmtNum210(w)} cm (6 sisi, 12 rusuk, 8 titik sudut)`,
        `L = 6 × s² = 6 × ${fmtNum210(w)}² = ${fmtNum210(area, 2)} cm²`,
        `V = s³ = ${fmtNum210(w)}³ = ${fmtNum210(volume, 2)} cm³ · Diagonal ruang ≈ ${fmtNum210(diagRuang, 2)} cm`,
      ];
    } else if (shape === 'Balok') {
      baseArea = w * d;
      area = 2 * (w * d + w * h + d * h);
      volume = w * d * h;
      steps = [
        `Ukuran p = ${fmtNum210(w)} cm, l = ${fmtNum210(d)} cm, t = ${fmtNum210(h)} cm`,
        `L = 2 × (p×l + p×t + l×t) = ${fmtNum210(area, 2)} cm²`,
        `V = p × l × t = ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape === 'Prisma 3' && prismBaseMode === 'siku-siku') {
      // Varian eksplisit prisma segitiga siku-siku (alas = r, tinggi segitiga = triH)
      const hyp = Math.hypot(r, triH);
      baseArea = (r * triH) / 2;
      const perim = r + triH + hyp;
      area = 2 * baseArea + perim * h;
      volume = baseArea * h;
      steps = [
        `Varian alas segitiga siku-siku: a = ${fmtNum210(r)} cm, t_segitiga = ${fmtNum210(triH)} cm, sisi miring ≈ ${fmtNum210(hyp, 2)} cm`,
        `L_alas = ½ × a × t_segitiga = ${fmtNum210(baseArea, 2)} cm²`,
        `L = 2 × L_alas + K_alas × t_prisma ≈ ${fmtNum210(area, 2)} cm² · V = L_alas × t_prisma = ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape.startsWith('Prisma ')) {
      const n = Number(shape.split(' ')[1]) || 3;
      const poly = regularPolyAreaAndPerim(n, r);
      baseArea = poly.area;
      area = 2 * baseArea + poly.perim * h;
      volume = baseArea * h;
      steps = [
        `Alas segi-${n} beraturan dengan jari-jari lingkaran luar R = ${fmtNum210(r)} cm (sisi a ≈ ${fmtNum210(poly.side, 2)} cm)`,
        `L_alas ≈ ${fmtNum210(baseArea, 2)} cm² · Keliling alas ≈ ${fmtNum210(poly.perim, 2)} cm`,
        `L = 2 × L_alas + K_alas × t ≈ ${fmtNum210(area, 2)} cm² · V = L_alas × t ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape.startsWith('Limas ')) {
      const n = Number(shape.split(' ')[1]) || 4;
      const poly = regularPolyAreaAndPerim(n, r);
      const slant = Math.hypot(h, poly.apothem);
      baseArea = poly.area;
      const lateral = 0.5 * poly.perim * slant;
      area = baseArea + lateral;
      volume = (1 / 3) * baseArea * h;
      steps = [
        `Alas segi-${n} beraturan (R = ${fmtNum210(r)} cm, sisi a ≈ ${fmtNum210(poly.side, 2)} cm, apotema ≈ ${fmtNum210(poly.apothem, 2)} cm)`,
        `Tinggi sisi tegak s_tegak = √(t² + apotema²) ≈ ${fmtNum210(slant, 2)} cm`,
        `L = L_alas + L_sisi tegak ≈ ${fmtNum210(area, 2)} cm² · V = ⅓ × L_alas × t ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape === 'Kerucut terpancung') {
      usesPi = true;
      const R = r;
      const r2 = inner;
      const s = Math.hypot(h, R - r2);
      baseArea = pi.val * R * R;
      area = pi.val * (R * R + r2 * r2 + (R + r2) * s);
      volume = (1 / 3) * pi.val * h * (R * R + R * r2 + r2 * r2);
      steps = [
        `R = ${fmtNum210(R)} cm, r₂ = ${fmtNum210(r2)} cm (r₂ < R), t = ${fmtNum210(h)} cm, s = √(t² + (R − r₂)²) ≈ ${fmtNum210(s, 2)} cm`,
        `L = π × (R² + r₂² + (R + r₂) × s) ≈ ${fmtNum210(area, 2)} cm²`,
        `V = ⅓ × π × t × (R² + R×r₂ + r₂²) ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    } else if (shape === 'Tabung berongga') {
      usesPi = true;
      const R = r;
      const r2 = inner;
      baseArea = pi.val * (R * R - r2 * r2);
      area = 2 * baseArea + 2 * pi.val * (R + r2) * h;
      volume = baseArea * h;
      steps = [
        `Radius luar R = ${fmtNum210(R)} cm, radius lubang r₂ = ${fmtNum210(r2)} cm (r₂ < R), t = ${fmtNum210(h)} cm`,
        `L_cincin = π × (R² − r₂²) ≈ ${fmtNum210(baseArea, 2)} cm²`,
        `L = 2 × L_cincin + 2 × π × (R + r₂) × t ≈ ${fmtNum210(area, 2)} cm² · V = L_cincin × t ≈ ${fmtNum210(volume, 2)} cm³`,
      ];
    }

    return { shape, area, volume, baseArea, heightRef, usesPi, pi, steps, notes };
  }

  // Hitung volume parsial berdasarkan % KETINGGIAN (fill dalam 0..100%)
  function partialVolumeAtHeightRatio210(shape, params, ratio, single) {
    const f = Math.max(0, Math.min(1, ratio));
    if (f <= 0) return 0;
    if (f >= 1) return single.volume;
    const pi = getPi210(params.piMode).val;
    const r = Math.max(0.5, Number(params.radius) || 7);
    const h = Math.max(0.5, Number(params.height) || 20);
    const inner = Math.min(r - 0.5, Math.max(0.5, Number(params.inner) || 3));
    if (shape === 'Kerucut') {
      // Dari alas menuju puncak: sisa kerucut atas punya rasio tinggi (1 - f)
      return single.volume * (1 - Math.pow(1 - f, 3));
    }
    if (shape.startsWith('Limas ')) {
      return single.volume * (1 - Math.pow(1 - f, 3));
    }
    if (shape === 'Kerucut terpancung') {
      const hFill = h * f;
      const rTop = r + (inner - r) * f;
      return (1 / 3) * pi * hFill * (r * r + r * rTop + rTop * rTop);
    }
    if (shape === 'Bola') {
      const y = 2 * r * f;
      return (pi * y * y * (3 * r - y)) / 3;
    }
    if (shape === 'Setengah bola') {
      const y = r * f;
      // Dari bidang datar (y=0) naik ke puncak (y=r): integral pi*(r^2 - u^2) du dari 0..y
      return pi * (r * r * y - (y * y * y) / 3);
    }
    // Prisma, Kubus, Balok, Tabung: luas penampang seragam -> linear terhadap tinggi
    return single.volume * f;
  }

  function crossSectionAreaAtRatio210(shape, params, ratio, single) {
    const f = Math.max(0.01, Math.min(0.99, ratio));
    const pi = getPi210(params.piMode).val;
    const r = Math.max(0.5, Number(params.radius) || 7);
    const inner = Math.min(r - 0.5, Math.max(0.5, Number(params.inner) || 3));
    if (shape === 'Kerucut' || shape.startsWith('Limas ')) return single.baseArea * Math.pow(1 - f, 2);
    if (shape === 'Kerucut terpancung') {
      const rk = r + (inner - r) * f;
      return pi * rk * rk;
    }
    if (shape === 'Bola') {
      const y = (2 * f - 1) * r;
      return pi * Math.max(0, r * r - y * y);
    }
    if (shape === 'Setengah bola') {
      const y = f * r;
      return pi * Math.max(0, r * r - y * y);
    }
    return single.baseArea;
  }

  function computeGeometry3D210(state, extra = {}) {
    const exp = state.experiment || 'Model';
    const shape = exp === 'Berlubang' ? 'Tabung berongga' : exp === 'Gabungan' ? 'Tabung' : state.shape || 'Tabung';
    const base = computeSingleSolid210(shape, state, extra);
    const pi = base.pi;
    const r = Math.max(0.5, Number(state.radius) || 7);
    const h = Math.max(0.5, Number(state.height) || 20);
    const metrics = [];
    const steps = [...base.steps];
    const notes = [...base.notes];

    if (exp === 'Gabungan') {
      // Sesuai kontrak Codex: Gabungan = Tabung (r, t) + Kerucut di atas dengan tinggi = r
      const coneH = r;
      const coneS = Math.hypot(r, coneH);
      const vTab = pi.val * r * r * h;
      const vKer = (1 / 3) * pi.val * r * r * coneH;
      const vTot = vTab + vKer;
      const lTot = pi.val * r * r + 2 * pi.val * r * h + pi.val * r * coneS;
      metrics.push(
        { label: 'Volume gabungan', value: `${fmtNum210(vTot, 2)} cm³` },
        { label: 'Luas permukaan luar', value: `${fmtNum210(lTot, 2)} cm²` },
        { label: 'Kapasitas', value: `${fmtNum210(vTot / 1000, 3)} L` },
      );
      steps.length = 0;
      steps.push(
        `Tabung (r = ${fmtNum210(r)} cm, t = ${fmtNum210(h)} cm): V₁ ≈ ${fmtNum210(vTab, 2)} cm³`,
        `Kerucut atap (r = ${fmtNum210(r)} cm, t_kerucut = r = ${fmtNum210(coneH)} cm, s ≈ ${fmtNum210(coneS, 2)} cm): V₂ ≈ ${fmtNum210(vKer, 2)} cm³`,
        `V_total = V₁ + V₂ ≈ ${fmtNum210(vTot, 2)} cm³ · L_luar = L_alas + L_selimut tabung + L_selimut kerucut ≈ ${fmtNum210(lTot, 2)} cm²`,
      );
    } else if (exp === 'Perbandingan') {
      const otherShape = state.other || 'Kerucut';
      const other = computeSingleSolid210(otherShape, state, extra);
      const ratio = other.volume > 0 ? base.volume / other.volume : 0;
      metrics.push(
        { label: `Volume ${shape}`, value: `${fmtNum210(base.volume, 2)} cm³` },
        { label: `Volume ${otherShape}`, value: `${fmtNum210(other.volume, 2)} cm³` },
        { label: 'Rasio volume', value: `${fmtNum210(ratio, 2)} ×` },
      );
      steps.push(
        `Pembanding ${otherShape}: V₂ ≈ ${fmtNum210(other.volume, 2)} cm³`,
        `Perbandingan asli V₁ ÷ V₂ ≈ ${fmtNum210(ratio, 2)} (dihitung dari dimensi sebenarnya, bukan skala bingkai).`,
      );
    } else if (exp === 'Pemotongan' || exp === 'Irisan') {
      const secPct = Math.max(1, Math.min(99, Number(state.section) || 50));
      const secRatio = secPct / 100;
      const cutArea = crossSectionAreaAtRatio210(shape, state, secRatio, base);
      const bottomVol = partialVolumeAtHeightRatio210(shape, state, secRatio, base);
      const topVol = Math.max(0, base.volume - bottomVol);
      metrics.push(
        { label: 'Tinggi irisan', value: `${fmtNum210(base.heightRef * secRatio, 2)} cm (${secPct}%)` },
        { label: 'Luas bidang irisan', value: `${fmtNum210(cutArea, 2)} cm²` },
        { label: 'Volume bawah / atas', value: `${fmtNum210(bottomVol, 2)} / ${fmtNum210(topVol, 2)} cm³` },
      );
      steps.push(
        `Irisan mendatar pada ${secPct}% ketinggian (${fmtNum210(base.heightRef * secRatio, 2)} cm): luas penampang ≈ ${fmtNum210(cutArea, 2)} cm².`,
        `Bagian bawah ≈ ${fmtNum210(bottomVol, 2)} cm³ (${fmtNum210((bottomVol / base.volume) * 100, 1)}%), bagian atas ≈ ${fmtNum210(topVol, 2)} cm³.`,
      );
    } else {
      const fillPct = Math.max(0, Math.min(100, Number(state.fill) || 0));
      const fillVol = partialVolumeAtHeightRatio210(shape, state, fillPct / 100, base);
      const exactTab227 = shape === 'Tabung' && pi.mode === '22/7' && r % 7 === 0;
      const exactTab314 = shape === 'Tabung' && pi.mode === '3,14';
      const areaFmt = exactTab227 ? fmtNum210(base.area, 0) : fmtNum210(base.area, 2, exactTab314);
      const volFmt = exactTab227 ? fmtNum210(base.volume, 0) : fmtNum210(base.volume, 2, exactTab314);
      metrics.push(
        { label: 'Luas permukaan', value: `${areaFmt} cm²` },
        { label: 'Volume penuh', value: `${volFmt} cm³` },
      );
      if (fillPct > 0 || exp === 'Kapasitas') {
        metrics.push(
          { label: `Isi (${fillPct}% tinggi)`, value: `${fmtNum210(fillVol, 2)} cm³ (${fmtNum210(fillVol, 2)} mL)` },
          { label: 'Dalam liter', value: `${fmtNum210(fillVol / 1000, 4)} L` },
        );
        steps.push(`Ketinggian cairan ${fillPct}% dari tinggi bangun menghasilkan isi ≈ ${fmtNum210(fillVol, 2)} mL = ${fmtNum210(fillVol / 1000, 4)} L.`);
      } else {
        metrics.push({ label: 'Kapasitas penuh', value: `${fmtNum210(base.volume / 1000, 4)} L` });
      }
    }

    return {
      mode: exp,
      shape,
      area: base.area,
      volume: base.volume,
      piMode: pi.mode,
      metrics,
      steps,
      notes,
    };
  }

  // =========================================================================
  // 4. STUDIO DENAH (SKALA PANJANG VS SKALA LUAS + VOLUME RUANG)
  // =========================================================================
  function computeDenah210(state, extra = {}) {
    const w = Math.max(1, Number(state.width) || 8); // meter
    const d = Math.max(1, Number(state.depth) || 5); // meter
    const scale = Math.max(1, Number(extra.customScale) || Number(state.scale) || 100);
    const wallH = Math.max(2, Math.min(6, Number(extra.wallHeight ?? state.wallHeight) || 3));
    const drawWcm = (w * 100) / scale;
    const drawDcm = (d * 100) / scale;
    const realPerim = 2 * (w + d);
    const realAreaM2 = w * d;
    const realAreaCm2 = realAreaM2 * 10000;
    const drawAreaCm2 = drawWcm * drawDcm;
    const roomVolM3 = realAreaM2 * wallH;
    const areaScaleFactor = scale * scale;

    return {
      drawWcm,
      drawDcm,
      realAreaM2,
      drawAreaCm2,
      scale,
      areaScaleFactor,
      metrics: [
        { label: 'Ukuran pada denah', value: `${fmtNum210(drawWcm, 2)} cm × ${fmtNum210(drawDcm, 2)} cm` },
        { label: 'Luas denah / asli', value: `${fmtNum210(drawAreaCm2, 2)} cm² → ${fmtNum210(realAreaM2, 2)} m²` },
        { label: 'Keliling / Volume ruang', value: `${fmtNum210(realPerim, 1)} m · ${fmtNum210(roomVolM3, 1)} m³ (t=${fmtNum210(wallH, 1)} m)` },
      ],
      steps: [
        `Skala panjang 1 : ${scale.toLocaleString('id-ID')} → panjang denah = (${w} × 100) ÷ ${scale} = ${fmtNum210(drawWcm, 2)} cm; lebar denah = (${d} × 100) ÷ ${scale} = ${fmtNum210(drawDcm, 2)} cm.`,
        `Skala luas = 1 : ${scale}² = 1 : ${areaScaleFactor.toLocaleString('id-ID')} (bukan 1 : ${scale}!).`,
        `Luas asli = ${fmtNum210(drawAreaCm2, 2)} cm² × ${areaScaleFactor.toLocaleString('id-ID')} = ${fmtNum210(realAreaCm2, 0)} cm² = ${fmtNum210(realAreaM2, 2)} m².`,
      ],
      notes: [`Perabot aktif: ${state.furniture || 'Meja'} · Pintu ${state.door ?? 80}% · Jendela ${state.window ?? 40}%.`],
    };
  }

  // =========================================================================
  // 5. BANGUN DATAR 2D (12 BENTUK)
  // =========================================================================
  function compute2D210(state) {
    const shape = state.shape || 'Segitiga';
    const w = Math.max(1, Number(state.width) || 10);
    const h = Math.max(1, Number(state.height) || 7);
    const x = Math.max(0, Math.min(w, Number(state.x) || 4));
    const pi = 3.14;
    let area = 0;
    let perim = 0;
    let extraInfo = '';
    let steps = [];

    if (shape === 'Segitiga') {
      const sLeft = Math.hypot(x, h);
      const sRight = Math.hypot(w - x, h);
      area = 0.5 * w * h;
      perim = w + sLeft + sRight;
      const aA = (Math.atan2(h, x) * 180) / Math.PI;
      const aB = (Math.atan2(h, w - x) * 180) / Math.PI;
      const aC = 180 - aA - aB;
      const maxAng = Math.max(aA, aB, aC);
      const kind = Math.abs(maxAng - 90) < 0.8 ? 'Segitiga siku-siku' : maxAng > 90 ? 'Segitiga tumpul' : 'Segitiga lancip';
      extraInfo = `${kind} · Sudut ≈ ${fmtNum210(aA, 1)}°, ${fmtNum210(aB, 1)}°, ${fmtNum210(aC, 1)}° (jumlah = 180°)`;
      steps = [
        `Luas segitiga = ½ × alas × tinggi = ½ × ${w} × ${h} = ${fmtNum210(area, 2)} satuan² (setengah luas persegi panjang ${w} × ${h}).`,
        `Keliling ≈ ${w} + ${fmtNum210(sLeft, 2)} + ${fmtNum210(sRight, 2)} = ${fmtNum210(perim, 2)} satuan.`,
      ];
    } else if (shape === 'Persegi') {
      area = w * w;
      perim = 4 * w;
      steps = [`L = s² = ${w}² = ${fmtNum210(area)} satuan²`, `K = 4 × s = 4 × ${w} = ${fmtNum210(perim)} satuan`];
    } else if (shape === 'Persegi panjang') {
      area = w * h;
      perim = 2 * (w + h);
      steps = [`L = p × l = ${w} × ${h} = ${fmtNum210(area)} satuan²`, `K = 2 × (p + l) = ${fmtNum210(perim)} satuan`];
    } else if (shape === 'Lingkaran') {
      const r = w / 2;
      area = pi * r * r;
      perim = pi * w;
      steps = [`Diameter d = ${w}, jari-jari r = ${fmtNum210(r, 2)}`, `L ≈ 3,14 × r² ≈ ${fmtNum210(area, 2)} satuan² · K ≈ 3,14 × d ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Setengah lingkaran') {
      const r = w / 2;
      area = 0.5 * pi * r * r;
      perim = 0.5 * pi * w + w;
      steps = [`L = ½ × π × r² ≈ ${fmtNum210(area, 2)} satuan²`, `K = ½ × π × d + d ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Jajar genjang') {
      const side = Math.hypot(h, 2);
      area = w * h;
      perim = 2 * (w + side);
      steps = [`L = alas × tinggi = ${w} × ${h} = ${fmtNum210(area)} satuan²`, `K ≈ 2 × (${w} + ${fmtNum210(side, 2)}) ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Trapesium') {
      const top = w * 0.64;
      const side = Math.hypot(h, (w - top) / 2);
      area = 0.5 * (w + top) * h;
      perim = w + top + 2 * side;
      steps = [`Sisi sejajar bawah = ${w}, atas ≈ ${fmtNum210(top, 2)}`, `L = ½ × (a + b) × t ≈ ${fmtNum210(area, 2)} satuan² · K ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Belah ketupat') {
      area = 0.5 * w * h;
      const side = Math.hypot(w / 2, h / 2);
      perim = 4 * side;
      steps = [`Diagonal d₁ = ${w}, d₂ = ${h}`, `L = ½ × d₁ × d₂ = ${fmtNum210(area, 2)} satuan² · K = 4 × s ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Layang-layang') {
      area = 0.5 * w * h;
      const s1 = Math.hypot(w / 2, h * 0.35);
      const s2 = Math.hypot(w / 2, h * 0.65);
      perim = 2 * (s1 + s2);
      steps = [`L = ½ × d₁ × d₂ = ½ × ${w} × ${h} = ${fmtNum210(area, 2)} satuan²`, `K = 2 × (s₁ + s₂) ≈ ${fmtNum210(perim, 2)} satuan`];
    } else if (shape === 'Segi lima' || shape === 'Segi enam') {
      const n = shape === 'Segi lima' ? 5 : 6;
      const poly = regularPolyAreaAndPerim(n, w / 2);
      area = poly.area;
      perim = poly.perim;
      steps = [`Segi-${n} beraturan (R = ${fmtNum210(w / 2, 2)}, sisi ≈ ${fmtNum210(poly.side, 2)})`, `L ≈ ${fmtNum210(area, 2)} satuan² · K ≈ ${fmtNum210(perim, 2)} satuan`];
    } else {
      // Bangun gabungan bentuk L (sesuai art.js)
      area = 0.75 * w * h;
      perim = 2 * (w + h);
      steps = [`Bangun gabungan L = persegi panjang penuh − ¼ sudut`, `L = ¾ × ${w} × ${h} = ${fmtNum210(area, 2)} satuan² · K = 2 × (${w} + ${h}) = ${fmtNum210(perim, 2)} satuan`];
    }

    return {
      area,
      perim,
      metrics: [
        { label: 'Luas', value: `${fmtNum210(area, 2)} satuan²` },
        { label: 'Keliling', value: `${fmtNum210(perim, 2)} satuan` },
      ],
      steps,
      notes: extraInfo ? [extraInfo] : [],
    };
  }

  // =========================================================================
  // 6. DATA VERIFIKASI NUSANTARA & FORENSIK DETEKTIF ACAK
  // =========================================================================
  const INDONESIA_REGIONS_210 = {
    Sumatra: {
      zona: 'WIB (UTC+7)',
      provinsi: '10 provinsi (Aceh, Sumatra Utara, Sumatra Barat, Riau, Kep. Riau, Jambi, Sumatra Selatan, Bangka Belitung, Bengkulu, Lampung)',
      alam: 'Pegunungan Bukit Barisan, Danau Toba, Sungai Musi, Gunung Kerinci',
      budaya: 'Tari Saman, Rumah Gadang, Kain Ulos, Pempek, Rendang',
    },
    Jawa: {
      zona: 'WIB (UTC+7)',
      provinsi: '6 provinsi (Banten, DKI Jakarta, Jawa Barat, Jawa Tengah, DI Yogyakarta, Jawa Timur)',
      alam: 'Gunung Semeru, Gunung Merapi, Sungai Bengawan Solo, Sungai Brantas',
      budaya: 'Batik, Angklung, Wayang Kulit, Gamelan, Rumah Joglo',
    },
    Kalimantan: {
      zona: 'WIB (Kalbar, Kalteng) & WITA (Kalsel, Kaltim, Kaltara)',
      provinsi: '5 provinsi (Kalimantan Barat, Tengah, Selatan, Timur, Utara)',
      alam: 'Sungai Kapuas, Sungai Mahakam, Hutan Hujan Tropis, Garis Khatulistiwa di Pontianak',
      budaya: 'Rumah Betang/Lamin, Tari Hudoq, Pasar Terapung, Kain Sasirangan',
    },
    Sulawesi: {
      zona: 'WITA (UTC+8)',
      provinsi: '6 provinsi (Sulawesi Utara, Gorontalo, Sulawesi Tengah, Barat, Selatan, Tenggara)',
      alam: 'Danau Poso, Taman Nasional Bunaken, Fauna peralihan (Anoa, Babirusa, Tarsius)',
      budaya: 'Rumah Tongkonan, Kapal Pinisi, Alat musik Kolintang, Tari Kipas Pakarena',
    },
    'Bali dan Nusa Tenggara': {
      zona: 'WITA (UTC+8)',
      provinsi: '3 provinsi (Bali, Nusa Tenggara Barat, Nusa Tenggara Timur)',
      alam: 'Gunung Rinjani, Gunung Agung, Pulau Komodo, Danau Kelimutu',
      budaya: 'Sistem irigasi Subak, Tari Kecak, Tenun Ikat, Alat musik Sasando',
    },
    Maluku: {
      zona: 'WIT (UTC+9)',
      provinsi: '2 provinsi (Maluku, Maluku Utara)',
      alam: 'Kepulauan rempah (cengkih & pala), Laut Banda, Gunung Gamalama',
      budaya: 'Tradisi konservasi Sasi, Tari Cakalele, Musik Tifa dan Totobuang, Papeda',
    },
    Papua: {
      zona: 'WIT (UTC+9)',
      provinsi: '6 provinsi (Papua, Papua Barat, Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya)',
      alam: 'Puncak Jaya, Sungai Mamberamo, Raja Ampat, Burung Cenderawasih',
      budaya: 'Rumah Honai, Tas Noken (warisan UNESCO), Ukiran Asmat, Papeda',
    },
  };

  const CULTURE_DATA_210 = {
    'Sulawesi Selatan': {
      rumah: 'Tongkonan',
      ciri: 'Atap melengkung dengan kedua ujung menjulang, ditopang tiang kayu.',
      tradisi: 'Masyarakat Toraja menghias Tongkonan dengan ukiran bermotif dan berwarna.',
    },
    'Kalimantan Tengah': {
      rumah: 'Rumah Betang',
      ciri: 'Rumah panggung yang panjang dengan banyak ruang untuk keluarga.',
      tradisi: 'Ruang bersama menjadi tempat keluarga berkumpul dan bermusyawarah.',
    },
    'Sumatera Barat': {
      rumah: 'Rumah Gadang',
      ciri: 'Atap melengkung runcing (gonjong) tahan hujan tropis, rumah panggung berukiran motif alam.',
      tradisi: 'Tari Piring, Randai, musik Talempong, kuliner Rendang.',
    },
    'Jawa Tengah': {
      rumah: 'Rumah Joglo',
      ciri: 'Atap limasan bertingkat ditopang empat tiang utama (soko guru) dengan pendopo terbuka untuk musyawarah.',
      tradisi: 'Gamelan, Wayang Kulit, Batik, Sekaten.',
    },
    Papua: {
      rumah: 'Rumah Honai',
      ciri: 'Berbentuk bulat beratap jerami tebal dan berpintu rendah untuk menjaga kehangatan di dataran tinggi.',
      tradisi: 'Anyaman Noken, Tari Perang/Yospan, alat musik Tifa, pangan sagu.',
    },
  };

  const FORENSIC_CASES_210 = [
    {
      id: 'case-alu',
      title: 'Kasus Kunci Brankas Sekolah',
      mass: 81,
      volume: 30,
      density: 2.7,
      material: 'Aluminium',
      ph: 3,
      acidKind: 'Asam',
      hour: 9,
      minute: 15,
      suspects: [
        { id: 'A', label: 'Berkas A · Besi (7,87 g/cm³), Asam (pH 3), Pukul 09.15' },
        { id: 'B', label: 'Berkas B · Aluminium (2,7 g/cm³), Asam (pH 3), Pukul 09.15' },
        { id: 'C', label: 'Berkas C · Aluminium (2,7 g/cm³), Basa (pH 10), Pukul 14.30' },
      ],
      answer: 'B',
    },
    {
      id: 'case-tembaga',
      title: 'Kasus Lencana Laboratorium',
      mass: 179,
      volume: 20,
      density: 8.95,
      material: 'Tembaga',
      ph: 10,
      acidKind: 'Basa',
      hour: 14,
      minute: 40,
      suspects: [
        { id: 'A', label: 'Berkas A · Tembaga (≈8,95 g/cm³), Basa (pH 10), Pukul 14.40' },
        { id: 'B', label: 'Berkas B · Kaca (2,5 g/cm³), Basa (pH 10), Pukul 14.40' },
        { id: 'C', label: 'Berkas C · Tembaga (≈8,95 g/cm³), Netral (pH 7), Pukul 08.10' },
      ],
      answer: 'A',
    },
    {
      id: 'case-besi',
      title: 'Kasus Bandul Ruang Musik',
      mass: 157,
      volume: 20,
      density: 7.85,
      material: 'Besi',
      ph: 7,
      acidKind: 'Netral',
      hour: 11,
      minute: 5,
      suspects: [
        { id: 'A', label: 'Berkas A · Aluminium (2,7 g/cm³), Netral (pH 7), Pukul 11.05' },
        { id: 'B', label: 'Berkas B · Besi (≈7,85 g/cm³), Asam (pH 4), Pukul 16.00' },
        { id: 'C', label: 'Berkas C · Besi (≈7,85 g/cm³), Netral (pH 7), Pukul 11.05' },
      ],
      answer: 'C',
    },
  ];

  // Satu sumber kebenaran perhitungan Hukum Ohm (dipakai panel hitung, diagram visual, maupun pemeriksa tantangan)
  function computeOhm210(state = {}, extra = {}) {
    const s = state || {};
    const e = extra || {};
    const V = Math.max(0, Number(s.voltage) || 0);
    const R1 = Math.max(1, Number(s.resistance) || 15);
    const rawMode = e.circuitMode ?? s.circuitMode;
    const mode = ['tunggal', 'seri', 'paralel'].includes(rawMode) ? rawMode : 'tunggal';
    const R2 = Math.max(1, Number(e.r2 ?? s.r2) || 10);
    let rNum = R1;
    let rDen = 1;
    if (mode === 'seri') {
      rNum = R1 + R2;
      rDen = 1;
    } else if (mode === 'paralel') {
      rNum = R1 * R2;
      rDen = R1 + R2;
    }
    const rRat = fmtRational210(rNum, rDen, 3);
    const iRat = fmtRational210(V * rDen, rNum, 4);
    const pRat = fmtRational210(V * V * rDen, rNum, 3);
    return {
      mode,
      V,
      R1,
      R2,
      rNum,
      rDen,
      Rtotal: rRat.val,
      I: iRat.val,
      P: pRat.val,
      rRat,
      iRat,
      pRat,
    };
  }

  // =========================================================================
  // 7. MESIN HITUNG TERPADU UNTUK SELURUH 45 LAB
  // =========================================================================
  function computeLab210(id, state = {}, extra = {}) {
    const s = state || {};
    switch (id) {
      case 'paud-warna': {
        const { r = 0, g = 0, b = 0 } = s;
        const name =
          r > 200 && g > 200 && b > 200
            ? 'Putih (cahaya merah + hijau + biru)'
            : r < 40 && g < 40 && b < 40
              ? 'Gelap (tidak ada cahaya)'
              : r > 180 && g > 180 && b < 90
                ? 'Kuning (cahaya merah + hijau)'
                : g > 180 && b > 180 && r < 90
                  ? 'Sian (cahaya hijau + biru)'
                  : r > 180 && b > 180 && g < 90
                    ? 'Magenta (cahaya merah + biru)'
                    : 'Campuran cahaya RGB';
        return {
          metrics: [
            { label: 'Hasil cahaya (aditif)', value: name },
            { label: 'Kode RGB', value: `R ${r} · G ${g} · B ${b}` },
          ],
          steps: ['Cahaya bersifat aditif: mencampur merah, hijau, dan biru terang menghasilkan cahaya putih (berbeda dari campuran cat).'],
          notes: ['Untuk campuran cat di palet, gunakan lab Campur Cat agar mekanismenya tidak tertukar.'],
        };
      }
      case 'paud-cat': {
        const pair = [s.a, s.b].sort().join('+');
        const map = {
          'Biru+Kuning': 'Hijau',
          'Kuning+Merah': 'Jingga (Oranye)',
          'Biru+Merah': 'Ungu',
          'Kuning+Kuning': 'Kuning',
          'Merah+Merah': 'Merah',
          'Biru+Biru': 'Biru',
        };
        const res = map[pair] || s.a;
        return {
          metrics: [
            { label: 'Warna campuran cat', value: s.mix === 0 ? s.a : s.mix === 100 ? s.b : res },
            { label: 'Perbandingan', value: `${100 - (s.mix || 0)}% ${s.a} + ${s.mix || 0}% ${s.b}` },
          ],
          steps: [`Campuran pigmen cat bersifat subtraktif: ${s.a} + ${s.b} menghasilkan ${res}.`],
          notes: ['Campuran cat berbeda dengan campuran cahaya RGB pada layar.'],
        };
      }
      case 'paud-bentuk': {
        const seqs = {
          AB: ['Lingkaran', 'Segitiga', 'Lingkaran', 'Segitiga'],
          AAB: ['Kotak', 'Kotak', 'Bintang', 'Kotak', 'Kotak', 'Bintang'],
          ABB: ['Bulat', 'Oval', 'Oval', 'Bulat', 'Oval', 'Oval'],
          ABC: ['Segitiga', 'Kotak', 'Bintang', 'Segitiga', 'Kotak', 'Bintang'],
        };
        const seq = seqs[s.pattern] || seqs.AB;
        const expected = seq[seq.length - 1];
        return {
          metrics: [
            { label: 'Pola aktif', value: s.pattern || 'AB' },
            { label: 'Keping dipilih', value: s.piece || 'Bintang' },
          ],
          steps: [`Amati bagian yang berulang pada pola ${s.pattern}.`, `Keping pengisi untuk melengkapi contoh pola ${s.pattern} adalah ${expected}.`],
          notes: ['Bentuk dapat diulang teratur untuk membuat pola indah.'],
        };
      }
      case 'paud-timbang': {
        const diff = (s.right || 0) - (s.left || 0);
        const status = diff === 0 ? 'Seimbang!' : diff > 0 ? 'Sisi kanan lebih berat' : 'Sisi kiri lebih berat';
        return {
          metrics: [
            { label: 'Keadaan timbangan', value: status },
            { label: 'Selisih', value: `${Math.abs(diff)} apel` },
          ],
          steps: [`Keranjang kiri = ${s.left} apel, kanan = ${s.right} apel.`, diff === 0 ? 'Kedua sisi sama banyak sehingga palang mendatar.' : 'Tambahkan apel di sisi yang lebih ringan atau kurangi sisi yang turun.'],
          notes: ['Model simulasi menganggap setiap apel memiliki massa yang sama.'],
        };
      }
      case 'paud-jam': {
        const h = Number(s.hour) || 0;
        const act =
          h < 5
            ? 'Tidur malam'
            : h <= 7
              ? 'Bangun pagi & sarapan'
              : h <= 11
                ? 'Belajar di sekolah'
                : h <= 14
                  ? 'Makan siang & istirahat'
                  : h <= 17
                    ? 'Bermain & belajar sore'
                    : h <= 20
                      ? 'Makan malam bersama keluarga'
                      : 'Bersiap tidur malam';
        const period = h < 6 || h >= 18 ? 'Malam' : h < 11 ? 'Pagi' : h < 15 ? 'Siang' : 'Sore';
        return {
          metrics: [
            { label: 'Waktu', value: `${String(h).padStart(2, '0')}.00 (${period})` },
            { label: 'Kegiatan Koko', value: act },
          ],
          steps: [`Pukul ${String(h).padStart(2, '0')}.00 termasuk waktu ${period.toLowerCase()}.`],
          notes: [],
        };
      }
      case 'paud-magnet': {
        const mag = s.item === 'Klip' || s.item === 'Paku';
        const pulled = mag && (s.distance ?? 60) <= 50;
        return {
          metrics: [
            { label: 'Sifat benda', value: mag ? 'Feromagnetik (tertarik magnet)' : 'Nonmagnetik (tidak menempel)' },
            { label: 'Hasil uji jarak', value: pulled ? 'Menempel pada magnet!' : mag ? 'Belum menempel — dekatkan jarak ≤ 50' : 'Tetap diam walau didekatkan' },
          ],
          steps: [`${s.item} terbuat dari bahan ${mag ? 'logam besi/baja' : 'bukan logam magnetis'}.`],
          notes: [],
        };
      }
      case 'paud-hitung': {
        const c = Math.max(1, Number(s.count) || 12);
        const g = Math.max(1, Number(s.groups) || 3);
        const each = Math.floor(c / g);
        const rem = c % g;
        return {
          metrics: [
            { label: 'Isi tiap keranjang', value: `${each} apel` },
            { label: 'Sisa pembagian', value: `${rem} apel` },
          ],
          steps: [
            `${c} ÷ ${g} = ${each}${rem ? ` sisa ${rem}` : ' (habis dibagi)'}.`,
            `Periksa balik: ${g} × ${each}${rem ? ` + ${rem}` : ''} = ${c}.`,
          ],
          notes: [],
        };
      }
      case 'paud-tanaman': {
        const d = Number(s.day) || 0;
        const w = Number(s.water) || 0;
        const l = Number(s.light) || 0;
        const healthy = w >= 4 && w <= 8 && l >= 4 && l <= 9;
        const stage =
          d === 0
            ? 'Biji'
            : d < 5
              ? 'Berkecambah'
              : d < 12
                ? 'Tunas muda'
                : d < 20
                  ? 'Tanaman muda'
                  : d < 26
                    ? 'Tanaman dewasa'
                    : 'Berbunga & berbuah';
        return {
          metrics: [
            { label: 'Tahap pertumbuhan', value: stage },
            { label: 'Kondisi tumbuh', value: healthy ? 'Subur (air & cahaya seimbang)' : w < 4 ? 'Kekurangan air' : l < 4 ? 'Kurang cahaya' : 'Air terlalu berlebih' },
          ],
          steps: [`Hari ke-${d} · Air ${w}/10 · Cahaya ${l}/10 → ${stage}.`],
          notes: ['Model konseptual: tanaman membutuhkan air, cahaya matahari, dan waktu.'],
        };
      }
      case 'sd-magnet': {
        const attract = s.poles === 'U–S';
        const dist = Number(s.distance) || 45;
        const strength = dist <= 25 ? 'Kuat' : dist <= 60 ? 'Sedang' : 'Lemah';
        return {
          metrics: [
            { label: 'Arah gaya magnet', value: attract ? 'Tarik-menarik (kutub berbeda)' : 'Tolak-menolak (kutub senama)' },
            { label: 'Kekuatan relatif', value: `${strength} (jarak ${dist})` },
          ],
          steps: ['Kutub berbeda (U–S) saling menarik; kutub senama (U–U atau S–S) saling menolak.', 'Semakin kecil jaraknya, semakin kuat gaya magnet (kualitatif).'],
          notes: [],
        };
      }
      case 'sd-jam': {
        const tm = formatTime210(s.hour, s.minute, s.format);
        const metrics = [
          { label: 'Bahasa Indonesia', value: tm.idNatural },
          { label: 'Bahasa Inggris', value: tm.enNatural },
          { label: 'Format 24 jam / 12 jam', value: `${tm.digital24} · ${tm.digital12}` },
        ];
        const steps = [
          `Jarum jam berada pada sudut ${fmtNum210(tm.hourAngle, 1)}°, jarum menit pada ${fmtNum210(tm.minuteAngle, 0)}° (6° per menit).`,
          `${tm.idFormal} — "${tm.enNatural}".`,
        ];
        if (extra.durationTarget) {
          const dur = durationAcrossMidnight210(s.hour, s.minute, extra.durationTarget.h, extra.durationTarget.m);
          metrics.push({ label: 'Durasi ke waktu tujuan', value: dur.text + (dur.crossesMidnight ? ' (lewat tengah malam)' : '') });
          steps.push(`Selisih waktu menuju ${String(extra.durationTarget.h).padStart(2, '0')}.${String(extra.durationTarget.m).padStart(2, '0')} = ${dur.text} (${dur.totalMinutes} menit).`);
        }
        return { metrics, steps, notes: [], timeInfo: tm };
      }
      case 'sd-listrik': {
        const closed = s.power === 'Tutup';
        const intact = s.bulb === 'Utuh';
        const parallel = s.wiring === 'Paralel';
        const lamp1 = closed && (parallel || intact);
        const lamp2 = closed && intact;
        return {
          metrics: [
            { label: 'Lampu 1', value: lamp1 ? 'Menyala' : 'Padam' },
            { label: 'Lampu 2', value: lamp2 ? 'Menyala' : intact ? 'Padam (sakelar buka)' : 'Padam (putus)' },
          ],
          steps: [
            parallel
              ? 'Pada rangkaian paralel, setiap lampu punya cabang arus sendiri. Jika lampu 2 putus, lampu 1 tetap menyala.'
              : 'Pada rangkaian seri, arus melewati satu jalur tunggal. Jika satu lampu putus atau sakelar dibuka, semua lampu padam.',
          ],
          notes: [],
        };
      }
      case 'sd-pecahan': {
        const d = Math.max(2, Number(s.parts) || 6);
        const n = Math.max(0, Math.min(d, Number(s.taken) || 0));
        const rat = fmtRational210(n, d, 4);
        const pct = fmtRational210(n * 100, d, 2);
        const simp = `${rat.n}/${rat.d}`;
        const eqv = `${n * 2}/${d * 2}`;
        return {
          metrics: [
            { label: 'Pecahan & bentuk sederhana', value: `${n}/${d} = ${simp} (senilai ${eqv})` },
            { label: 'Desimal & persen', value: `${rat.sign} ${rat.text} · ${pct.sign} ${pct.text}%` },
          ],
          steps: [
            `FPB(${n}, ${d}) = ${gcd210(n, d)} → bentuk paling sederhana ${simp}.`,
            `Desimal: ${n} ÷ ${d} ${rat.sign} ${rat.text}. Persen: (${n}/${d}) × 100% ${pct.sign} ${pct.text}%.`,
          ],
          notes: ['Simbol “=” dipakai hanya untuk desimal eksak; simbol “≈” dipakai bila dibulatkan.'],
          rat,
        };
      }
      case 'sd-takaran': {
        const vol = Math.max(0, Number(s.volume) || 0); // mL eksak
        const spoon = Math.max(5, Number(s.spoon) || 15);
        const litRat = fmtRational210(vol, 1000, 4);
        const spoonRat = fmtRational210(vol, spoon, 2);
        const cap = Math.max(100, Number(extra.capacityMl) || 1000);
        const fracOfCap = fmtRational210(vol, cap, 4);
        return {
          metrics: [
            { label: 'Volume dalam mL & liter', value: `${fmtNum210(vol, 2)} mL = ${litRat.text} L` },
            { label: `Setara sendok (${spoon} mL)`, value: `${spoonRat.sign} ${spoonRat.text} sendok` },
            { label: `Bagian dari wadah ${cap} mL`, value: `${fracOfCap.n}/${fracOfCap.d} (${fmtNum210((vol / cap) * 100, 2)}%)` },
          ],
          steps: [
            `1 liter = 1.000 mL → ${fmtNum210(vol, 2)} mL ÷ 1.000 = ${litRat.text} L (presisi penuh sebelum pembulatan).`,
            `Jumlah sendok = ${fmtNum210(vol, 2)} ÷ ${spoon} ${spoonRat.sign} ${spoonRat.text} sendok.`,
          ],
          notes: ['Contoh verifikasi audit: ⅛ × 100 mL = 12,5 mL = 0,0125 L.'],
        };
      }
      case 'sd-nilai': {
        const num = Math.max(0, Math.min(999, Math.round(Number(s.number) || 0)));
        const r = Math.floor(num / 100);
        const p = Math.floor((num % 100) / 10);
        const sa = num % 10;
        return {
          metrics: [
            { label: 'Nilai tempat', value: `${r} ratusan · ${p} puluhan · ${sa} satuan` },
            { label: 'Bentuk panjang', value: `${r * 100} + ${p * 10} + ${sa} = ${num}` },
          ],
          steps: [`10 satuan = 1 puluhan; 10 puluhan = 1 ratusan.`, `Angka ${num} tersusun dari ${r}×100 + ${p}×10 + ${sa}×1.`],
          notes: [],
        };
      }
      case 'sd-jaring': {
        const shape = s.shape || 'Kubus';
        const res = computeSingleSolid210(shape, s, extra);
        let struktur = '6 sisi · 12 rusuk · 8 titik sudut';
        if (shape === 'Kubus') struktur = '6 persegi sama besar · 12 rusuk · 8 titik sudut';
        else if (shape === 'Balok') struktur = '6 sisi (3 pasang persegi panjang) · 12 rusuk · 8 titik sudut';
        else if (shape.startsWith('Prisma ')) {
          const n = Number(shape.split(' ')[1]) || 3;
          struktur = `${n + 2} sisi (2 segi-${n} + ${n} persegi panjang) · ${3 * n} rusuk · ${2 * n} titik sudut`;
        } else if (shape.startsWith('Limas ')) {
          const n = Number(shape.split(' ')[1]) || 4;
          struktur = `${n + 1} sisi (1 segi-${n} + ${n} segitiga) · ${2 * n} rusuk · ${n + 1} titik sudut`;
        } else if (shape === 'Tabung') {
          struktur = '3 bidang (2 lingkaran + 1 persegi panjang selimut) · 2 rusuk lengkung · 0 titik sudut';
        } else if (shape === 'Kerucut') {
          struktur = '2 bidang (1 lingkaran + 1 juring selimut) · 1 rusuk lengkung · 1 titik puncak';
        }
        return {
          area: res.area,
          volume: res.volume,
          metrics: [
            { label: 'Luas jaring-jaring / permukaan', value: `${fmtNum210(res.area, 2)} cm²` },
            { label: 'Volume', value: `${fmtNum210(res.volume, 2)} cm³` },
            { label: 'Lipatan & struktur bangun', value: `${s.fold || 0}% terbuka (${struktur})` },
          ],
          steps: res.steps,
          notes: res.notes,
        };
      }
      case 'sd-gerhana': {
        const off = Math.abs(Number(s.offset) || 0);
        const status = off <= 5 ? 'Gerhana Total' : off <= 25 ? 'Gerhana Sebagian' : 'Tidak terjadi gerhana';
        const order = s.kind === 'Bulan' ? 'Matahari — Bumi — Bulan' : 'Matahari — Bulan — Bumi';
        return {
          metrics: [
            { label: 'Status gerhana', value: `${status} (${s.kind})` },
            { label: 'Susunan garis lurus', value: order },
          ],
          steps: [
            s.kind === 'Bulan'
              ? 'Gerhana Bulan terjadi saat Bumi berada di antara Matahari dan Bulan sehingga Bulan masuk bayangan umbra Bumi.'
              : 'Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi sehingga bayangan Bulan jatuh ke Bumi.',
          ],
          notes: ['Ilustrasi konseptual: ukuran dan jarak Matahari–Bumi–Bulan tidak berskala nyata.'],
        };
      }
      case 'sd-gravitasi': {
        const h = Math.max(1, Number(s.height) || 10);
        const tNow = Math.max(0, Number(s.time) || 0);
        const worlds = [
          { name: 'Bumi', g: 9.81 },
          { name: 'Bulan', g: 1.62 },
          { name: 'Mars', g: 3.71 },
        ].map((w) => {
          const tFall = Math.sqrt((2 * h) / w.g);
          const fallen = Math.min(h, 0.5 * w.g * tNow * tNow);
          const vNow = tNow >= tFall ? Math.sqrt(2 * w.g * h) : w.g * tNow;
          return { ...w, tFall, fallen, remaining: Math.max(0, h - fallen), vNow };
        });
        return {
          worlds,
          metrics: worlds.map((w) => ({
            label: `${w.name} (g = ${fmtNum210(w.g, 2)} m/s²)`,
            value: `t_jatuh ≈ ${fmtNum210(w.tFall, 2)} s (y = ${fmtNum210(w.remaining, 1)} m)`,
          })),
          steps: [
            `Rumus jatuh bebas tanpa hambatan udara: t = √(2h ÷ g) untuk h = ${h} m.`,
            `Bumi ≈ ${fmtNum210(worlds[0].tFall, 2)} s < Mars ≈ ${fmtNum210(worlds[2].tFall, 2)} s < Bulan ≈ ${fmtNum210(worlds[1].tFall, 2)} s.`,
          ],
          notes: ['Model vakum tanpa hambatan udara. Mengubah ketinggian otomatis membersihkan catatan pengukuran lama yang usang.'],
        };
      }
      case 'sd-ekosistem': {
        const levels = [
          { n: 1, role: 'Produsen (Padi)', energy: '100% energi cahaya → kimia', ket: 'Membuat makanan sendiri lewat fotosintesis.' },
          { n: 2, role: 'Konsumen I (Ulat / Herbivor)', energy: '≈ 10% energi tersimpan', ket: 'Memakan tumbuhan produsen.' },
          { n: 3, role: 'Konsumen II (Burung)', energy: '≈ 1% energi tersimpan', ket: 'Memangsa konsumen tingkat I.' },
          { n: 4, role: 'Konsumen III (Ular)', energy: '≈ 0,1% energi tersimpan', ket: 'Predator puncak pada rantai sawah ini.' },
        ];
        const cur = levels[Math.max(0, Math.min(3, (Number(s.step) || 1) - 1))];
        return {
          metrics: [
            { label: `Tingkat trofik ${cur.n}`, value: cur.role },
            { label: 'Aliran energi (aturan 10%)', value: cur.energy },
          ],
          steps: [cur.ket, 'Jika satu tingkat trofik hilang, populasi mangsa melonjak dan predator kekurangan makanan.'],
          notes: [],
        };
      }
      case 'sd-gizi': {
        const groups = [
          ['Makanan pokok (⅓ piring)', s.staple],
          ['Sayuran (⅓ piring)', s.veg],
          ['Lauk-pauk (⅙ piring)', s.protein],
          ['Buah-buahan (⅙ piring)', s.fruit],
        ];
        const filled = groups.filter(([, v]) => v && v !== 'Kosong');
        const missing = groups.filter(([, v]) => !v || v === 'Kosong').map(([l]) => l.split(' (')[0]);
        return {
          filledCount: filled.length,
          metrics: [
            { label: 'Kelengkapan Isi Piringku', value: `${filled.length}/4 kelompok (+ air putih)` },
            { label: 'Komposisi saat ini', value: filled.length ? filled.map(([, v]) => v).join(', ') : 'Piring masih kosong' },
          ],
          steps: [
            'Acuan Pedoman Gizi Seimbang & Isi Piringku Kemenkes RI: ⅓ makanan pokok, ⅓ sayuran, ⅙ lauk-pauk, ⅙ buah-buahan, ditambah air putih.',
            missing.length ? `Yuk lengkapi kelompok yang belum ada: ${missing.join(', ')}.` : 'Piringmu sudah beragam dan seimbang!',
          ],
          notes: ['Edukasi variasi pangan bergizi umum — bukan saran diet atau penilaian berat badan pribadi.'],
        };
      }
      case 'sd-indra': {
        const info = {
          Mata: { fungsi: 'Penglihatan — menangkap cahaya, warna, bentuk, dan jarak', contoh: 'Membaca buku dan melihat pelangi' },
          Telinga: { fungsi: 'Pendengaran & keseimbangan — menangkap getaran bunyi', contoh: 'Mendengar suara hujan dan musik' },
          Hidung: { fungsi: 'Penciuman — mengenali zat aroma di udara', contoh: 'Mencium aroma bunga dan masakan' },
          Lidah: { fungsi: 'Pengecap — mengenali rasa manis, asin, asam, pahit, umami', contoh: 'Mengecap manisnya mangga matang' },
          Kulit: { fungsi: 'Peraba — merasakan tekstur halus/kasar, panas, dingin, dan tekanan', contoh: 'Membedakan kapas lembut dan batu keras' },
        };
        const cur = info[s.sense] || info.Mata;
        return {
          metrics: [
            { label: `Organ: ${s.sense}`, value: cur.fungsi },
            { label: 'Contoh pengalaman', value: cur.contoh },
          ],
          steps: [`Indra ${s.sense} mengirim sinyal rangsang ke otak untuk diterjemahkan.`],
          notes: [],
        };
      }
      case 'sd-sehat': {
        const order = ['Basahi', 'Sabuni', 'Gosok', 'Bilas', 'Keringkan'];
        const idx = Math.max(0, order.indexOf(s.step));
        const desc = [
          'Basahi seluruh telapak dan punggung tangan dengan air mengalir.',
          'Tuangkan sabun secukupnya hingga merata.',
          'Gosok telapak, punggung tangan, sela jari, dan ujung kuku minimal 20 detik.',
          'Bilas bersih menggunakan air mengalir.',
          'Keringkan dengan handuk bersih atau tisu agar kuman tidak menempel kembali.',
        ];
        return {
          metrics: [
            { label: `Langkah ${idx + 1} dari 5`, value: s.step },
            { label: 'Panduan', value: desc[idx] },
          ],
          steps: [`Urutan benar: ${order.join(' → ')}.`],
          notes: [],
        };
      }
      case 'sd-wujud': {
        const info = {
          Padat: { susun: 'Sangat rapat & teratur, hanya bergetar di tempat', sifat: 'Bentuk dan volume tetap' },
          Cair: { susun: 'Agak renggang & dapat saling meluncur', sifat: 'Volume tetap, bentuk mengikuti wadah' },
          Gas: { susun: 'Sangat berjauhan & bergerak bebas cepat ke segala arah', sifat: 'Bentuk dan volume mengisi ruang' },
        };
        const cur = info[s.phase] || info.Padat;
        const massG = Number(extra.massG) || 200;
        const dT = Number(extra.deltaT) || 20;
        const qAir = (massG / 1000) * 4200 * dT;
        return {
          metrics: [
            { label: `Wujud ${s.phase}`, value: cur.sifat },
            { label: 'Susunan partikel', value: cur.susun },
            { label: 'Kalor air (model SMP)', value: `Q = m×c×ΔT = ${fmtNum210(qAir, 0)} J (${massG} g, ΔT=${dT}°C)` },
          ],
          steps: [
            'Menyerap kalor: Padat → Cair (mencair), Cair → Gas (menguap), Padat → Gas (menyublim).',
            'Melepas kalor: Gas → Cair (mengembun), Cair → Padat (membeku), Gas → Padat (deposisi/mengkristal).',
          ],
          notes: ['Simulasi gerak partikel bersifat konseptual.'],
        };
      }
      case 'sd-datar':
        return compute2D210(s);
      case 'sd-cerna': {
        const organs = {
          Mulut: { proses: 'Pencernaan mekanis (gigi) & kimiawi (enzim ptialin/amilase ubah amilum → maltosa).' },
          Kerongkongan: { proses: 'Gerak peristaltik mendorong bolus makanan menuju lambung.' },
          Lambung: { proses: 'Asam klorida (HCl) membunuh kuman; enzim pepsin memecah protein menjadi pepton.' },
          'Usus halus': { proses: 'Enzim pankreas (amilase, tripsin, lipase) & empedu mencerna tuntas lalu vili menyerap sari makanan.' },
          'Usus besar': { proses: 'Penyerapan kembali air dan garam mineral serta pembentukan feses dibantu bakteri baik.' },
          Rektum: { proses: 'Penyimpanan sementara sisa pencernaan sebelum dikeluarkan melalui anus.' },
        };
        const cur = organs[s.step] || organs.Mulut;
        return {
          metrics: [
            { label: 'Organ aktif', value: s.step },
            { label: 'Proses utama', value: cur.proses },
          ],
          steps: ['Urutan saluran pencernaan: Mulut → Kerongkongan → Lambung → Usus halus → Usus besar → Rektum → Anus.'],
          notes: ['Ilustrasi organ bersifat edukatif ramah anak.'],
        };
      }
      case 'sd-surya': {
        const pInfo = {
          Merkurius: { rev: '88 hari', rot: '58,6 hari', jenis: 'Planet dalam (berbatu), terdekat Matahari' },
          Venus: { rev: '225 hari', rot: '243 hari (retrograde)', jenis: 'Terpanas karena efek rumah kaca CO₂ tebal' },
          Bumi: { rev: '365,25 hari', rot: '23 jam 56 menit', jenis: 'Satu-satunya planet berair cair & kehidupan' },
          Mars: { rev: '687 hari', rot: '24 jam 37 menit', jenis: 'Planet Merah (oksida besi), dua satelit kecil' },
          Jupiter: { rev: '11,86 tahun', rot: '9,9 jam (tercepat)', jenis: 'Planet terbesar, raksasa gas' },
          Saturnus: { rev: '29,46 tahun', rot: '10,7 jam', jenis: 'Cincin es dan batuan paling mencolok' },
          Uranus: { rev: '84 tahun', rot: '17,2 jam', jenis: 'Raksasa es, sumbu rotasi sangat miring' },
          Neptunus: { rev: '164,8 tahun', rot: '16,1 jam', jenis: 'Planet terjauh ke-8, angin supersonik' },
        };
        const cur = pInfo[s.planet] || pInfo.Bumi;
        return {
          metrics: [
            { label: `Planet ${s.planet}`, value: cur.jenis },
            { label: 'Kala revolusi / rotasi', value: `${cur.rev} · ${cur.rot}` },
          ],
          steps: ['Empat planet dalam (berbatu): Merkurius, Venus, Bumi, Mars. Empat planet luar (gas/es): Jupiter, Saturnus, Uranus, Neptunus.'],
          notes: ['Visual 3D bersifat ilustratif: ukuran planet dan jarak orbit tidak menggunakan skala sebenarnya.'],
        };
      }
      case 'sd-napas': {
        const air = Number(s.air) || 0;
        const phase = air >= 65 ? 'Inspirasi (menarik napas)' : air <= 35 ? 'Ekspirasi (mengembuskan napas)' : 'Peralihan napas';
        return {
          metrics: [
            { label: 'Fase pernapasan', value: `${phase} (${air}%)` },
            { label: 'Diafragma & gas', value: s.zoom === 'Alveolus' ? 'Difusi: O₂ masuk kapiler darah, CO₂ keluar ke alveolus' : air >= 50 ? 'Diafragma berkontraksi mendatar, rongga dada membesar' : 'Diafragma relaksasi melengkung, udara didorong keluar' },
          ],
          steps: ['Alur udara: Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus.'],
          notes: ['Ilustrasi paru-paru dan alveolus bersifat konseptual.'],
        };
      }
      case 'sd-air': {
        const info = {
          Evaporasi: {
            nama: 'Evaporasi (Penguapan)',
            arti: 'Perubahan air cair di laut, sungai, atau danau menjadi uap air akibat energi panas Matahari.',
            contoh: 'Jemuran pakaian basah menjadi kering di bawah sinar Matahari dan genangan air cepat surut saat siang.',
            proses: 'Panas Matahari memanaskan permukaan laut sehingga molekul air menguap dan naik ke atmosfer.',
          },
          Transpirasi: {
            nama: 'Transpirasi (Penguapan Tumbuhan)',
            arti: 'Pelepasan uap air dari daun tumbuhan ke udara melalui pori-pori halus (stomata).',
            contoh: 'Embun tipis di dalam kantong plastik bening yang membungkus daun tanaman di bawah sinar Matahari.',
            proses: 'Akar menyerap air tanah lalu menyalurkannya ke daun; sebagian air menguap lewat stomata dan ikut membentuk awan.',
          },
          Kondensasi: {
            nama: 'Kondensasi (Pengembunan)',
            arti: 'Perubahan uap air menjadi titik-titik air cair saat suhu udara di ketinggian makin dingin.',
            contoh: 'Titik air di luar gelas berisi es dan embun pagi di permukaan daun.',
            proses: 'Uap air dari evaporasi dan transpirasi mendingin di langit tinggi lalu berkumpul membentuk awan atau kabut.',
          },
          Presipitasi: {
            nama: 'Presipitasi (Turunnya Hujan)',
            arti: 'Jatuhnya butiran air dari awan ke permukaan Bumi karena sudah terlalu berat ditahan udara.',
            contoh: 'Air hujan yang membasahi halaman, atau salju dan hujan es di wilayah bersuhu sangat dingin.',
            proses: 'Tetes-tetes air kecil di awan menyatu menjadi lebih besar hingga gaya gravitasi menariknya turun ke darat dan laut.',
          },
          Infiltrasi: {
            nama: 'Infiltrasi (Peresapan Tanah)',
            arti: 'Masuknya air hujan melalui pori-pori tanah dan sela akar pohon menuju lapisan air tanah (akuifer).',
            contoh: 'Air hujan meresap di kebun dan hutan sehingga sumur warga tetap memiliki cadangan air bersih saat kemarau.',
            proses: 'Akar pepohonan menjaga struktur tanah tetap gembur agar air meresap ke akuifer dan mengurangi risiko banjir.',
          },
          Limpasan: {
            nama: 'Limpasan Permukaan (Runoff)',
            arti: 'Aliran air di atas permukaan tanah dari tempat tinggi menuju sungai, danau, hingga laut.',
            contoh: 'Air hujan mengalir melalui selokan dan aliran sungai pegunungan yang bermuara ke laut.',
            proses: 'Sebagian air hujan yang tidak meresap ke tanah mengalir mengikuti kemiringan lereng menuju badan air.',
          },
          Akumulasi: {
            nama: 'Akumulasi / Koleksi',
            arti: 'Terkumpulnya kembali air di wadah alami seperti laut, danau, waduk, dan rawa.',
            contoh: 'Laut luas, danau pegunungan, dan waduk tempat menampung aliran air dari berbagai sungai.',
            proses: 'Dari wadah akumulasi inilah panas Matahari kembali menguapkan air sehingga siklus air berlangsung terus-menerus.',
          },
        };
        const cur = info[s.stage] || info.Evaporasi;
        return {
          metrics: [
            { label: 'Tahap & istilah ilmiah', value: cur.nama },
            { label: 'Arti istilah ilmiah', value: cur.arti },
            { label: 'Contoh sehari-hari', value: cur.contoh },
          ],
          steps: [
            cur.proses,
            'Urutan 7 tahap siklus air: Evaporasi & Transpirasi → Kondensasi → Presipitasi → Infiltrasi & Limpasan Permukaan → Akumulasi.',
          ],
          notes: ['Menjaga kelestarian hutan membantu transpirasi yang seimbang serta memperbesar infiltrasi air tanah untuk mencegah banjir.'],
        };
      }
      case 'sd-peta': {
        const reg = INDONESIA_REGIONS_210[s.region] || INDONESIA_REGIONS_210.Jawa;
        return {
          metrics: [
            { label: `Wilayah: ${s.region}`, value: reg.zona },
            { label: 'Cakupan provinsi', value: reg.provinsi },
          ],
          steps: [`Kenampakan alam utama: ${reg.alam}.`, `Keragaman budaya: ${reg.budaya}.`],
          notes: ['Garis pantai disederhanakan dari Natural Earth 1:50m (domain publik). Indonesia memiliki 38 provinsi dan 3 zona waktu (WIB, WITA, WIT).'],
        };
      }
      case 'sd-budaya': {
        const cur = CULTURE_DATA_210[s.region] || CULTURE_DATA_210['Sumatera Barat'];
        return {
          metrics: [
            { label: `${s.region} · ${cur.rumah}`, value: cur.ciri },
            { label: 'Tradisi & kesenian', value: cur.tradisi },
          ],
          steps: ['Setiap arsitektur tradisional Nusantara dirancang selaras dengan iklim, bahan lokal, dan nilai sosial daerahnya.'],
          notes: ['Menampilkan 3 contoh daerah Nusantara; materi lengkap tersedia di peta Nusantara.'],
        };
      }
      case 'sd-foto': {
        const light = Number(s.light) || 0;
        const water = Number(s.water) || 0;
        const rate = Math.round(Math.min(light, water) * 10);
        const limiting = !light && !water ? 'Tanpa cahaya dan air' : !light ? 'Tanpa cahaya' : !water ? 'Tanpa air' : light < water ? 'Cahaya' : water < light ? 'Air' : 'Cahaya dan air seimbang';
        return {
          metrics: [
            { label: 'Laju fotosintesis simulasi', value: `${rate}% (${rate === 0 ? 'Berhenti' : rate >= 80 ? 'Optimal' : rate >= 30 ? 'Sedang' : 'Sangat rendah'})` },
            { label: 'Faktor pembatas', value: limiting },
          ],
          steps: ['Akar menyerap air (H₂O). Air naik melalui batang menuju daun.', 'Karbon dioksida (CO₂) masuk melalui stomata. Dengan energi cahaya, tumbuhan membuat gula dan melepaskan oksigen (O₂).', '6CO₂ + 6H₂O + energi cahaya → C₆H₁₂O₆ + 6O₂'],
          notes: ['Skala 0–100% mengikuti faktor yang paling terbatas dalam simulasi ini. Gula bisa digunakan untuk tumbuh atau disimpan sebagai pati.'],
        };
      }
      case 'smp-asam-basa': {
        const ph = Number(s.ph) ?? 7;
        const drop = Number(s.drop) || 0;
        const kind = ph < 7 ? 'Asam' : ph > 7 ? 'Basa' : 'Netral';
        const litRed = ph > 7 ? 'Berubah biru' : 'Tetap merah';
        const litBlue = ph < 7 ? 'Berubah merah' : 'Tetap biru';
        return {
          metrics: [
            { label: 'Sifat larutan', value: drop > 0 ? `${kind} (pH ${fmtNum210(ph, 1)})` : 'Belum ditetesi indikator' },
            { label: 'Lakmus merah / biru', value: `${litRed} · ${litBlue}` },
          ],
          steps: ['pH < 7 = Asam (melepas H⁺), pH = 7 = Netral, pH > 7 = Basa (melepas OH⁻).', 'Teteskan indikator ≥ 1 tetes untuk membaca warna indikator universal.'],
          notes: ['Seluruh pengujian berlangsung secara virtual yang aman tanpa bahan kimia berbahaya.'],
        };
      }
      case 'smp-ruang':
        return computeGeometry3D210(s, extra);
      case 'smp-denah':
        return computeDenah210(s, extra);
      case 'smp-jantung': {
        const bpm = Math.round(Number(s.bpm) || 90);
        const act = bpm < 70 ? 'Istirahat / tidur' : bpm < 100 ? 'Duduk belajar / santai' : bpm < 135 ? 'Jalan cepat / bersepeda' : 'Lari / olahraga intens';
        const volPerMin = bpm * 70; // stroke volume ilustrasi 70 mL
        return {
          metrics: [
            { label: 'Simulasi aktivitas tokoh', value: `${act} (${bpm} denyut/menit)` },
            { label: 'Curah jantung ilustratif', value: `≈ ${volPerMin} mL/menit` },
          ],
          steps: [
            `Misalkan 70 mL darah dipompa setiap denyut. Dalam satu menit, 70 × ${bpm} = ${volPerMin} mL.`,
            'Peredaran kecil menuju paru-paru berawal di bilik kanan dan berakhir di serambi kiri.',
            'Peredaran besar menuju tubuh dan otak berawal di bilik kiri dan berakhir di serambi kanan.',
            'Saat beraktivitas, denyut bisa meningkat. Ketika beristirahat, denyut berangsur turun.',
          ],
          notes: ['Data tokoh rekaan untuk memahami fisiologi — bukan alat diagnosis atau nasihat medis pribadi.'],
        };
      }
      case 'smp-energi': {
        const inp = Math.max(0, Math.round(Number(s.input) || 0));
        const out = Math.max(0, Math.round(Number(s.output) || 0));
        const diff = inp - out;
        const magnitude = Math.abs(diff);
        const kj = Math.round(magnitude * 4184 / 1000);
        return {
          metrics: [
            { label: 'Besar selisih energi', value: `${magnitude} kkal` },
            { label: 'Status model neraca', value: diff === 0 ? 'Seimbang' : diff > 0 ? 'Energi masuk lebih besar' : 'Energi terpakai lebih besar' },
          ],
          steps: [
            `${Math.max(inp, out)} kkal − ${Math.min(inp, out)} kkal = ${magnitude} kkal.`,
            `Besar selisih energi ≈ ${kj} kJ. Perhitungan memakai 4184 joule per kkal, dibagi 1000 lalu dibulatkan ke kJ terdekat.`,
          ],
          notes: ['Ini simulasi tokoh rekaan untuk mempelajari neraca energi.'],
        };
      }
      case 'smp-tuas': {
        // Mengikuti space/art.js Codex: panjang batang 10 satuan.
        // Jenis I: tumpu di pivot (1..9), beban di 0 (Lb = pivot), kuasa di 10 (Lk = 10 - pivot)
        // Jenis II: tumpu di 0, beban di pivot (Lb = pivot), kuasa di 10 (Lk = 10)
        // Jenis III: tumpu di 0, kuasa di pivot (Lk = pivot), beban di 10 (Lb = 10)
        const kind = s.kind || 'I';
        const piv = Number(s.pivot) || 5;
        const W = Number(s.load) || 8;
        const F = Number(s.force) || 6;
        const Lb = kind === 'III' ? 10 : piv;
        const Lk = kind === 'I' ? 10 - piv : kind === 'II' ? 10 : piv;
        const mBeban = W * Lb;
        const mKuasa = F * Lk;
        const fNeededRat = fmtRational210(mBeban, Lk, 2);
        const kmRat = fmtRational210(Lk, Lb, 2);
        const balanced = Math.abs(mBeban - mKuasa) < 1e-9;
        const forceField = getCatalogLab210('smp-tuas')?.fields?.find((f) => f.key === 'force');
        const fMin = Number.isFinite(forceField?.min) ? forceField.min : 1;
        const fMax = Number.isFinite(forceField?.max) ? forceField.max : 20;
        const fStep = Number.isFinite(forceField?.step) && forceField.step > 0 ? forceField.step : 1;
        const inRange = fNeededRat.val >= fMin && fNeededRat.val <= fMax;
        // Gunakan aritmetika bilangan bulat eksak saat langkah 1 agar tidak ada galat floating-point
        const onControlStep =
          fStep === 1
            ? mBeban % Lk === 0
            : Number.isInteger((fNeededRat.val - fMin) / fStep);
        const achievable = inRange && onControlStep;
        const achievableReason = achievable
          ? 'ok'
          : fNeededRat.val < fMin
            ? 'below_min'
            : fNeededRat.val > fMax
              ? 'above_max'
              : 'non_integer_step';
        const fracLabel = fNeededRat.d === 1 ? `${fNeededRat.n} N` : `${fNeededRat.n}/${fNeededRat.d} (${fNeededRat.sign} ${fNeededRat.text}) N`;
        const lowFloor = Math.floor(fNeededRat.val);
        const highCeil = Math.ceil(fNeededRat.val);
        const notes = [];
        if (achievableReason === 'below_min') {
          notes.push(
            `Secara matematis butuh F = ${fracLabel}, lebih kecil dari batas minimum penggeser kuasa (${fMin} N). Perbesar beban atau geser posisi beban agar tuas dapat diseimbangkan dengan kontrol yang tersedia.`,
          );
        } else if (achievableReason === 'above_max') {
          notes.push(
            `Secara matematis butuh F = ${fracLabel}, melebihi batas maksimum penggeser kuasa (${fMax} N). Geser titik tumpu atau kurangi beban agar tuas dapat diseimbangkan dengan kontrol yang tersedia.`,
          );
        } else if (achievableReason === 'non_integer_step') {
          notes.push(
            `Secara matematis butuh F = ${fracLabel} (di antara ${lowFloor} N dan ${highCeil} N), sedangkan penggeser kuasa melangkah per ${fStep} N (${fMin}–${fMax} N). Ubah posisi tumpu atau besar beban agar gaya seimbang menjadi bilangan bulat yang dapat dipilih.`,
          );
        }
        return {
          Lb,
          Lk,
          mBeban,
          mKuasa,
          fNeeded: fNeededRat.val,
          fNeededNumerator: fNeededRat.n,
          fNeededDenominator: fNeededRat.d,
          inRange,
          onControlStep,
          achievableReason,
          balanced,
          achievable,
          metrics: [
            { label: `Tuas Jenis ${kind}`, value: balanced ? 'Seimbang!' : mBeban > mKuasa ? 'Sisi beban masih lebih berat' : 'Gaya kuasa terlalu besar' },
            { label: 'Momen beban / kuasa', value: `${mBeban} N·satuan vs ${mKuasa} N·satuan` },
            {
              label: 'KM & gaya seimbang',
              value: `KM ${kmRat.sign} ${kmRat.text} · Butuh F ${fNeededRat.sign} ${fNeededRat.text} N${achievable ? '' : ' (tidak tersedia di langkah penggeser)'}`,
            },
          ],
          steps: [
            `Lengan beban Lb = ${Lb} satuan, lengan kuasa Lk = ${Lk} satuan → KM = Lk ÷ Lb ${kmRat.sign} ${kmRat.text}.`,
            `Syarat setimbang: F × Lk = W × Lb → F = (${W} × ${Lb}) ÷ ${Lk} = ${fracLabel}.`,
          ],
          notes,
        };
      }
      case 'smp-ohm': {
        const res = computeOhm210(s, extra);
        return {
          mode: res.mode,
          I: res.I,
          Rtotal: res.Rtotal,
          P: res.P,
          metrics: [
            { label: 'Kuat arus (I = V ÷ R)', value: `I ${res.iRat.sign} ${res.iRat.text} A` },
            { label: 'Hambatan total & Daya', value: `R ${res.rRat.sign} ${res.rRat.text} Ω · P ${res.pRat.sign} ${res.pRat.text} W` },
          ],
          steps: [
            res.mode === 'seri'
              ? `Rangkaian seri: R_total = R₁ + R₂ = ${res.R1} + ${res.R2} = ${res.rRat.text} Ω.`
              : res.mode === 'paralel'
                ? `Rangkaian paralel: 1/R_total = 1/${res.R1} + 1/${res.R2} → R_total = (${res.R1}×${res.R2}) ÷ (${res.R1}+${res.R2}) ${res.rRat.sign} ${res.rRat.text} Ω.`
                : `Rangkaian tunggal: R = ${res.R1} Ω.`,
            `Hukum Ohm: I = V ÷ R_total = ${res.V} ÷ ${res.rRat.text} ${res.iRat.sign} ${res.iRat.text} A (tanpa pembulatan prematur).`,
          ],
          notes:
            res.mode === 'tunggal'
              ? ['Daya listrik dihitung dari P = V × I menggunakan nilai penuh sebelum dibulatkan.']
              : [
                  'Daya listrik dihitung dari P = V × I menggunakan nilai penuh sebelum dibulatkan.',
                  'Ketuk R₁ atau R₂ untuk mengamati arus dan tegangan pada resistor itu. Tantangan Hukum Ohm menggunakan rangkaian tunggal.',
                ],
        };
      }
      case 'smp-forensik-detektif': {
        const m = Math.max(1, Number(s.mass) || 84);
        const v = Math.max(1, Number(s.volume) || 42);
        const rho = fmtRational210(m, v, 2);
        const materials = [
          [2.5, 'Kaca'],
          [2.7, 'Aluminium'],
          [7.87, 'Besi'],
          [8.5, 'Kuningan'],
          [8.96, 'Tembaga'],
        ];
        const near = materials.find(([d]) => Math.abs(d - rho.val) <= 0.18);
        const ph = Number(s.ph) ?? 6;
        const tm = formatTime210(s.hour ?? 10, s.minute ?? 23, '24 jam');
        return {
          rho: rho.val,
          material: near ? near[1] : 'Belum cocok logam standar',
          metrics: [
            { label: 'Massa jenis (ρ = m ÷ V)', value: `${m} ÷ ${v} ${rho.sign} ${rho.text} g/cm³ (${near ? near[1] : 'uji ulang'})` },
            { label: 'pH noda & waktu', value: `pH ${ph} (${ph < 7 ? 'Asam' : ph > 7 ? 'Basa' : 'Netral'}) · ${tm.digital24}` },
          ],
          steps: [`Ukur setiap bukti pada papan kasus secara aktif: Massa, Volume, Noda pH, dan Waktu, lalu eliminasi berkas tersangka.`],
          notes: ['Tidak ada bukti yang tercatat otomatis saat membuka lab — setiap pengukuran harus diperiksa langsung.'],
        };
      }
      case 'smp-suhu': {
        const c = Number(s.temp) || 0;
        const fRat = fmtRational210(c * 9 + 160, 5, 2);
        const rRat = fmtRational210(c * 4, 5, 2);
        const kSchool = c + 273;
        const kExact = c + 273.15;
        return {
          c,
          f: fRat.val,
          re: rRat.val,
          kSchool,
          kExact,
          metrics: [
            { label: 'Celsius & Fahrenheit', value: `${fmtNum210(c, 1)} °C = ${fRat.text} °F` },
            { label: 'Réaumur', value: `${rRat.text} °Ré` },
            { label: 'Kelvin (sekolah / presisi)', value: `${fmtNum210(kSchool, 2)} K · ${fmtNum210(kExact, 2)} K` },
          ],
          steps: [
            `°F = (9/5 × ${fmtNum210(c, 1)}) + 32 = ${fRat.text} °F`,
            `°Ré = (4/5 × ${fmtNum210(c, 1)}) = ${rRat.text} °Ré`,
            `K = ${fmtNum210(c, 1)} + 273 = ${fmtNum210(kSchool, 2)} K (pendekatan sekolah) atau + 273,15 = ${fmtNum210(kExact, 2)} K (presisi SI).`,
          ],
          notes: [],
        };
      }
      case 'smp-aljabar': {
        const a = Math.max(1, Number(s.a) || 2);
        const b = Number(s.b) || 0;
        const rhs = Number(s.rhs) || 11;
        const x = Number(s.x) || 0;
        const lhs = a * x + b;
        const solRat = fmtRational210(rhs - b, a, 2);
        const mode = extra.ineqMode || '='; // '=' | '≤' | '≥' | 'neg'
        const ok =
          mode === '='
            ? lhs === rhs
            : mode === '≤'
              ? lhs <= rhs
              : mode === '≥'
                ? lhs >= rhs
                : lhs <= rhs;
        return {
          lhs,
          rhs,
          sol: solRat.val,
          balanced: lhs === rhs,
          metrics: [
            { label: `Ruas kiri (${a}x + ${b})`, value: `${a}(${x}) + ${b} = ${lhs}` },
            { label: `Status (${mode === 'neg' ? '−a·x' : mode})`, value: mode === '=' ? (lhs === rhs ? 'Seimbang! Solusi tepat.' : lhs < rhs ? 'Ruas kiri terlalu kecil' : 'Ruas kiri terlalu besar') : ok ? `Memenuhi ${lhs} ${mode === 'neg' ? '≤' : mode} ${rhs}` : `Belum memenuhi ${mode === 'neg' ? '≤' : mode} ${rhs}` },
            { label: 'Nilai x penyelesaian', value: `x ${solRat.sign} ${solRat.text}` },
          ],
          steps: [
            `Persamaan: ${a}x + ${b} = ${rhs}`,
            `Kurangi kedua ruas dengan ${b}: ${a}x = ${rhs - b}`,
            `Bagi kedua ruas dengan ${a}: x = ${rhs - b} ÷ ${a} ${solRat.sign} ${solRat.text}.`,
            ...(mode === 'neg' ? [`Catatan pertidaksamaan negatif: jika kedua ruas dikali/dibagi −${a}, tanda ≤ berbalik menjadi ≥!`] : []),
          ],
          notes: [],
        };
      }
      case 'smp-optik': {
        const mode = s.mode || 'Cermin datar';
        const angle = Number(s.angle) || 35;
        const f = Number(s.focus) || 80;
        const objDist = Number(extra.objectDist) || 120;
        let metrics = [];
        let steps = [];
        if (mode === 'Cermin datar') {
          metrics = [
            { label: 'Sudut datang = Sudut pantul', value: `${angle}° = ${angle}°` },
            { label: 'Sifat bayangan', value: 'Maya, tegak, sama besar, terbalik kiri–kanan' },
          ];
          steps = [`Hukum Pemantulan Snellius: θ_datang (${angle}°) = θ_pantul (${angle}°).`];
        } else if (mode === 'Lensa cembung' || mode === 'Lensa cekung') {
          const fSigned = mode === 'Lensa cembung' ? f : -f;
          const invSi = 1 / fSigned - 1 / objDist;
          const si = Math.abs(invSi) < 1e-6 ? Infinity : 1 / invSi;
          const mag = Number.isFinite(si) ? Math.abs(si / objDist) : Infinity;
          metrics = [
            { label: 'Jarak fokus (f)', value: `${fSigned > 0 ? '+' : ''}${fSigned} mm (s = ${objDist} mm)` },
            { label: 'Jarak bayangan (s′) & perbesaran', value: Number.isFinite(si) ? `≈ ${fmtNum210(si, 1)} mm (${si > 0 ? 'nyata' : 'maya'}) · M ≈ ${fmtNum210(mag, 2)}×` : 'Di tak hingga' },
          ];
          steps = [`Rumus lensa tipis: 1/f = 1/s + 1/s′ → 1/s′ = 1/(${fSigned}) − 1/${objDist}.`];
        } else {
          metrics = [
            { label: 'Dispersi prisma', value: 'Cahaya putih terurai menjadi 7 spektrum pelangi' },
            { label: 'Urutan spektrum', value: 'Merah · Jingga · Kuning · Hijau · Biru · Nila · Ungu' },
          ];
          steps = ['Cahaya ungu memiliki panjang gelombang lebih pendek sehingga dibiaskan lebih besar daripada merah.'];
        }
        return { metrics, steps, notes: ['Garis sinar optik bersifat model skematis.'] };
      }
      case 'smp-statistik': {
        const vals = ['a', 'b', 'c', 'd', 'e'].map((k) => Number(s[k]) || 0);
        const sorted = vals.slice().sort((x, y) => x - y);
        const sum = vals.reduce((p, q) => p + q, 0);
        const meanRat = fmtRational210(sum, vals.length, 2);
        const median = sorted[2];
        const range = sorted[4] - sorted[0];
        const freq = {};
        vals.forEach((v) => (freq[v] = (freq[v] || 0) + 1));
        const maxF = Math.max(...Object.values(freq));
        const modes = maxF > 1 ? Object.keys(freq).filter((k) => freq[k] === maxF).join(', ') : 'Tidak ada (semua muncul 1×)';
        return {
          mean: meanRat.val,
          median,
          range,
          sum,
          metrics: [
            { label: 'Rata-rata (Mean)', value: `${meanRat.sign} ${meanRat.text} (jumlah ${sum} ÷ 5)` },
            { label: 'Median & Jangkauan', value: `Median = ${median} · Jangkauan = ${range}` },
            { label: 'Modus', value: modes },
          ],
          steps: [`Data terurut: ${sorted.join(', ')}.`, `Mean = ${sum} ÷ 5 ${meanRat.sign} ${meanRat.text} · Median = data ke-3 (${median}) · Jangkauan = ${sorted[4]} − ${sorted[0]} = ${range}.`],
          notes: [],
        };
      }
      case 'smp-peluang': {
        const isCoin = s.kind === 'Koin';
        const sample = isCoin ? 2 : 6;
        const pRat = fmtRational210(1, sample, 4);
        const labelFace = isCoin ? (s.face === 1 ? 'Angka (1)' : 'Gambar (★)') : `Mata dadu ${s.face}`;
        return {
          metrics: [
            { label: 'Hasil saat ini', value: labelFace },
            { label: 'Peluang teoretis tiap sisi', value: `1/${sample} ${pRat.sign} ${pRat.text} (${fmtNum210((1 / sample) * 100, 1)}%)` },
          ],
          steps: [`Ruang sampel ${s.kind}: n(S) = ${sample}. Semakin banyak lemparan dilakukan, frekuensi relatif makin mendekati peluang teoretis 1/${sample}.`],
          notes: [],
        };
      }
      case 'smp-koordinat': {
        const x = Number(s.x) || 0;
        const y = Number(s.y) || 0;
        const mode = s.mode || 'Refleksi X';
        let tx = x;
        let ty = y;
        if (mode === 'Refleksi X') ty = -y;
        else if (mode === 'Refleksi Y') tx = -x;
        else if (mode === 'Rotasi 180°') {
          tx = -x;
          ty = -y;
        } else if (mode === 'Translasi kanan 1') {
          tx = x + 1;
        }
        const quad = x === 0 || y === 0 ? 'Pada sumbu' : x > 0 && y > 0 ? 'Kuadran I' : x < 0 && y > 0 ? 'Kuadran II' : x < 0 && y < 0 ? 'Kuadran III' : 'Kuadran IV';
        const dist = Math.hypot(x, y);
        return {
          tx,
          ty,
          quad,
          metrics: [
            { label: 'Titik asal P', value: `(${x}, ${y}) · ${quad}` },
            { label: `Bayangan P′ (${mode})`, value: `(${tx}, ${ty})` },
            { label: 'Jarak ke titik asal (0,0)', value: `√(${x}² + ${y}²) ≈ ${fmtNum210(dist, 2)}` },
          ],
          steps: [`Transformasi ${mode} memetakan (${x}, ${y}) → (${tx}, ${ty}).`],
          notes: [],
        };
      }
      case 'smp-bunyi': {
        const f = Math.max(100, Number(s.frequency) || 440);
        const amp = Number(s.amplitude) || 55;
        const speed = Number(extra.mediumSpeed) || 340; // m/s udara
        const T = 1 / f;
        const lambda = speed / f;
        return {
          metrics: [
            { label: 'Frekuensi & Periode (T = 1/f)', value: `${f} Hz · T ≈ ${fmtNum210(T * 1000, 2)} ms` },
            { label: `Panjang gelombang (v=${speed} m/s)`, value: `λ = v ÷ f ≈ ${fmtNum210(lambda, 2)} m` },
            { label: 'Karakter bunyi', value: `${f >= 600 ? 'Nada tinggi' : f <= 260 ? 'Nada rendah' : 'Nada sedang'} · ${amp >= 70 ? 'Kuat' : amp <= 25 ? 'Lemah' : 'Sedang'}` },
          ],
          steps: [`Semakin tinggi frekuensi, semakin tinggi nada. Semakin besar amplitudo, semakin kuat bunyi.`, `Rentang dengar manusia (audiosonik): 20 Hz – 20.000 Hz.`],
          notes: ['Suara eksperimen dibatasi pendek dan mengikuti pengaturan suara aplikasi.'],
        };
      }
      default:
        return { metrics: [], steps: [], notes: [] };
    }
  }

  // =========================================================================
  // 8. 135 TANTANGAN TERUKUR (45 LAB × 3 TUJUAN STABIL, PREDIKSI + AKSI NYATA)
  // =========================================================================
  const ch = (id, title, prompt, predQ, predOpts, predAns, hint, explain, check) => ({
    id,
    title,
    prompt,
    prediction: { question: predQ, options: predOpts, expected: predAns },
    hint,
    explain,
    check,
  });

  const LAB_CHALLENGES_210 = {
    // --- PAUD / TK (8 lab × 3 = 24 tantangan, 3 opsi A–C) ---
    'paud-warna': [
      ch('c1', 'Buat Cahaya Kuning', 'Atur Merah ≥ 220, Hijau ≥ 220, dan Biru ≤ 30 agar muncul cahaya kuning.', 'Campuran cahaya merah dan hijau menghasilkan warna apa?', ['Kuning', 'Jingga', 'Cokelat'], 'Kuning', 'Naikkan Merah dan Hijau, lalu turunkan Biru sampai mendekati 0.', 'Cahaya merah dan hijau yang bertumpuk membentuk cahaya kuning.', (s, e, m) => m.acted && s.r >= 220 && s.g >= 220 && s.b <= 30),
      ch('c2', 'Buat Cahaya Sian', 'Atur Hijau ≥ 220, Biru ≥ 220, dan Merah ≤ 30.', 'Cahaya hijau dan biru bergabung menjadi warna apa?', ['Jingga', 'Sian', 'Ungu'], 'Sian', 'Turunkan Merah ≤ 30, lalu naikkan Hijau dan Biru ≥ 220.', 'Hijau dan biru menghasilkan cahaya sian (biru muda terang).', (s, e, m) => m.acted && s.r <= 30 && s.g >= 220 && s.b >= 220),
      ch('c3', 'Nyalakan Cahaya Putih', 'Nyalakan ketiga berkas cahaya (Merah, Hijau, Biru masing-masing ≥ 230).', 'Apa warna tengah jika tiga cahaya penuh digabung?', ['Hitam', 'Abu-abu', 'Putih'], 'Putih', 'Geser ketiga penggeser Merah, Hijau, dan Biru sampai ≥ 230.', 'Tiga cahaya primer RGB penuh bergabung menjadi cahaya putih.', (s, e, m) => m.acted && s.r >= 230 && s.g >= 230 && s.b >= 230),
    ],
    'paud-cat': [
      ch('c1', 'Campur Cat Hijau Muda', 'Pilih cat Kuning dan Biru lalu atur campuran di antara 70% sampai 85% agar kuning lebih dominan.', 'Kuning dan biru dicampur di palet menghasilkan warna apa?', ['Hijau', 'Jingga', 'Cokelat'], 'Hijau', 'Pilih Kuning dan Biru, lalu geser campuran ke rentang 70%–85%.', 'Pigmen kuning dan biru menyerap cahaya sehingga tampak hijau muda saat porsi kuning dominan.', (s, e, m) => m.acted && new Set([s.a, s.b]).has('Kuning') && new Set([s.a, s.b]).has('Biru') && s.mix >= 70 && s.mix <= 85),
      ch('c2', 'Campur Cat Jingga', 'Pilih cat Merah dan Kuning lalu aduk merata (40%–60%).', 'Merah dan kuning pada palet menghasilkan warna apa?', ['Biru tua', 'Jingga', 'Hijau tua'], 'Jingga', 'Pilih cat Merah dan Kuning, lalu atur campuran sekitar 50%.', 'Cat merah dan kuning menghasilkan warna jingga (oranye).', (s, e, m) => m.acted && new Set([s.a, s.b]).has('Merah') && new Set([s.a, s.b]).has('Kuning') && s.mix >= 40 && s.mix <= 60),
      ch('c3', 'Campur Cat Ungu', 'Pilih cat Merah dan Biru lalu aduk merata (40%–60%).', 'Merah dan biru pada palet menghasilkan warna apa?', ['Kuning', 'Hijau', 'Ungu'], 'Ungu', 'Ganti pilihan cat menjadi Merah dan Biru, lalu atur campuran ke tengah.', 'Pigmen merah dan biru menghasilkan warna ungu.', (s, e, m) => m.acted && new Set([s.a, s.b]).has('Merah') && new Set([s.a, s.b]).has('Biru') && s.mix >= 40 && s.mix <= 60),
    ],
    'paud-bentuk': [
      ch('c1', 'Pola AAB dengan Bintang', 'Pilih pola AAB lalu pilih keping Bintang.', 'Pada pola A-A-B, keping mana yang muncul sekali setelah dua keping sama?', ['Keping B', 'Keping A', 'Keping C'], 'Keping B', 'Pilih pola AAB dan keping Bintang.', 'Pola AAB mengulang dua keping pertama lalu satu keping berbeda.', (s, e, m) => m.acted && s.pattern === 'AAB' && s.piece === 'Bintang'),
      ch('c2', 'Pola ABC dengan Segitiga', 'Pilih pola ABC dan keping Segitiga.', 'Berapa jenis bentuk berbeda dalam satu ulangan pola ABC?', ['1 jenis', '2 jenis', '3 jenis'], '3 jenis', 'Atur Pola ke ABC dan Keping ke Segitiga.', 'Pola ABC memiliki tiga bentuk berbeda yang terus berulang.', (s, e, m) => m.acted && s.pattern === 'ABC' && s.piece === 'Segitiga'),
      ch('c3', 'Pola ABB dengan Oval', 'Pilih pola ABB dan keping Oval.', 'Pada pola A-B-B, keping mana yang muncul dua kali berturut-turut?', ['Keping pertama (A)', 'Keping kedua (B)', 'Keping ketiga (C)'], 'Keping kedua (B)', 'Pilih Pola ABB dan Keping Oval.', 'Pola ABB mengulang satu keping pertama diikuti dua keping kedua.', (s, e, m) => m.acted && s.pattern === 'ABB' && s.piece === 'Oval'),
    ],
    'paud-timbang': [
      ch('c1', 'Seimbangkan 4 Apel', 'Buat kedua keranjang seimbang dengan masing-masing tepat 4 apel.', 'Agar timbangan mendatar, bagaimana isi keranjang kiri dan kanan?', ['Kiri lebih banyak', 'Sama banyak', 'Kanan lebih banyak'], 'Sama banyak', 'Atur Apel kiri = 4 dan Apel kanan = 4.', 'Berat yang sama di kedua sisi membuat timbangan seimbang.', (s, e, m) => m.acted && s.left === 4 && s.right === 4),
      ch('c2', 'Kiri Lebih Berat 2 Apel', 'Buat keranjang kiri memiliki 2 apel lebih banyak daripada kanan (minimal 3 di kiri).', 'Jika kiri lebih berat, sisi mana yang turun?', ['Sisi kanan turun', 'Tetap mendatar', 'Sisi kiri turun'], 'Sisi kiri turun', 'Contoh: atur Apel kiri = 5 dan Apel kanan = 3.', 'Sisi dengan jumlah apel lebih banyak lebih berat sehingga turun ke bawah.', (s, e, m) => m.acted && s.left >= 3 && s.left - s.right === 2),
      ch('c3', 'Seimbang Penuh 5–5', 'Penuhi kedua keranjang dengan 5 apel di kiri dan 5 apel di kanan.', 'Jika kedua sisi sama-sama ditambah sampai 5 apel, apa yang terjadi?', ['Tetap seimbang', 'Sisi kiri turun', 'Sisi kanan turun'], 'Tetap seimbang', 'Tambahkan apel hingga kiri = 5 dan kanan = 5.', 'Penambahan beban sama besar pada kedua sisi menjaga keseimbangan.', (s, e, m) => m.acted && s.left === 5 && s.right === 5),
    ],
    'paud-jam': [
      ch('c1', 'Waktunya Bangun Pagi', 'Atur jam ke pukul 06.00 pagi.', 'Pukul 06.00 biasanya waktu untuk kegiatan apa?', ['Tidur tengah malam', 'Bangun dan bersiap', 'Makan malam keluarga'], 'Bangun dan bersiap', 'Geser penggeser Pukul ke angka 6.', 'Pukul 06.00 pagi adalah waktu bangun dan bersiap memulai hari.', (s, e, m) => m.acted && s.hour === 6),
      ch('c2', 'Waktunya Makan Siang', 'Atur jam ke pukul 12.00 siang.', 'Pukul 12.00 termasuk bagian waktu apa?', ['Dini hari', 'Malam hari', 'Siang hari'], 'Siang hari', 'Geser penggeser Pukul ke angka 12.', 'Pukul 12.00 adalah tengah hari untuk makan siang.', (s, e, m) => m.acted && s.hour === 12),
      ch('c3', 'Waktunya Tidur Malam', 'Atur jam ke pukul 21.00 malam.', 'Saat pukul 21.00, langit di luar tampak bagaimana?', ['Gelap berbintang', 'Terang benderang', 'Cerah berawan'], 'Gelap berbintang', 'Geser penggeser Pukul ke angka 21.', 'Pukul 21.00 malam adalah waktu beristirahat agar tubuh segar esok hari.', (s, e, m) => m.acted && s.hour === 21),
    ],
    'paud-magnet': [
      ch('c1', 'Uji Paku Besi', 'Pilih benda Paku lalu dekatkan magnet sampai jarak ≤ 30 agar menempel.', 'Apakah paku besi dapat ditarik magnet?', ['Tidak tertarik', 'Ya, menempel', 'Saling menjauh'], 'Ya, menempel', 'Pilih Benda = Paku dan geser Jarak ≤ 30.', 'Paku terbuat dari besi yang tertarik kuat oleh magnet.', (s, e, m) => m.acted && s.item === 'Paku' && s.distance <= 30),
      ch('c2', 'Uji Kayu Dekat Magnet', 'Pilih benda Kayu lalu dekatkan sampai jarak ≤ 20 untuk membuktikan hasilnya.', 'Apakah potongan kayu akan menempel saat didekatkan ke magnet?', ['Langsung menempel', 'Tertarik pelan', 'Tidak menempel'], 'Tidak menempel', 'Pilih Benda = Kayu dan geser Jarak ≤ 20.', 'Kayu adalah bahan nonmagnetik sehingga tidak ditarik magnet.', (s, e, m) => m.acted && s.item === 'Kayu' && s.distance <= 20),
      ch('c3', 'Uji Klip Kertas', 'Pilih benda Klip dan dekatkan sampai jarak ≤ 25.', 'Klip kertas logam akan bagaimana saat didekatkan magnet?', ['Tertarik menempel', 'Bergerak menjauh', 'Diam di tempat'], 'Tertarik menempel', 'Pilih Benda = Klip lalu kecilkan Jarak ≤ 25.', 'Klip logam mengandung baja/besi yang mudah ditarik magnet.', (s, e, m) => m.acted && s.item === 'Klip' && s.distance <= 25),
    ],
    'paud-hitung': [
      ch('c1', 'Bagi 12 Apel ke 4 Keranjang', 'Atur 12 apel dan 4 keranjang agar tiap keranjang terisi sama rata.', 'Jika 12 apel dibagi ke 4 keranjang, berapa isi tiap keranjang?', ['2 apel', '3 apel', '4 apel'], '3 apel', 'Setel Apel = 12 dan Keranjang = 4.', '12 ÷ 4 = 3 apel tiap keranjang tanpa sisa.', (s, e, m) => m.acted && s.count === 12 && s.groups === 4),
      ch('c2', 'Bagi 15 Apel ke 5 Keranjang', 'Atur 15 apel dan 5 keranjang.', 'Berapa apel di tiap keranjang jika 15 dibagi 5?', ['2 apel', '3 apel', '5 apel'], '3 apel', 'Atur Apel = 15 dan Keranjang = 5.', '15 ÷ 5 = 3 apel tiap keranjang.', (s, e, m) => m.acted && s.count === 15 && s.groups === 5),
      ch('c3', 'Temukan Sisa Pembagian', 'Atur 14 apel dan 3 keranjang lalu amati sisa apelnya.', 'Jika 14 apel dibagi ke 3 keranjang, berapa sisanya?', ['Sisa 0 apel', 'Sisa 1 apel', 'Sisa 2 apel'], 'Sisa 2 apel', 'Atur Apel = 14 dan Keranjang = 3.', '3 × 4 = 12, sehingga 14 ÷ 3 = 4 sisa 2 apel.', (s, e, m) => m.acted && s.count === 14 && s.groups === 3),
    ],
    'paud-tanaman': [
      ch('c1', 'Tumbuhkan Tunas Muda', 'Atur Hari antara 6–10 dengan Air 5–8 dan Cahaya 5–8.', 'Apa yang dibutuhkan biji agar bisa berkecambah menjadi tunas?', ['Udara dingin dan gelap', 'Air dan cahaya cukup', 'Tanah kering dan batu'], 'Air dan cahaya cukup', 'Geser Hari ke 6–10, Air 5–8, Cahaya 5–8.', 'Air melunakkan kulit biji dan cahaya membantu pertumbuhan tunas.', (s, e, m) => m.acted && s.day >= 6 && s.day <= 10 && s.water >= 5 && s.water <= 8 && s.light >= 5 && s.light <= 8),
      ch('c2', 'Rawat Hingga Berbunga', 'Atur Hari ≥ 26 dengan Air 5–8 dan Cahaya 6–9.', 'Kapan tanaman mulai berbunga dalam simulasi ini?', ['Baru ditanam hari ke-0', 'Saat air bernilai nol', 'Sesudah cukup hari terawat'], 'Sesudah cukup hari terawat', 'Naikkan Hari ≥ 26 dan jaga Air 5–8, Cahaya 6–9.', 'Perawatan rutin dengan air dan cahaya seimbang membuat tanaman tumbuh dewasa hingga berbunga.', (s, e, m) => m.acted && s.day >= 26 && s.water >= 5 && s.water <= 8 && s.light >= 6 && s.light <= 9),
      ch('c3', 'Amati Efek Kurang Air', 'Atur Hari ≥ 15 tetapi kurangi Air ≤ 2 untuk mengamati perbedaannya.', 'Apa yang terjadi jika tanaman tidak disiram air?', ['Tumbuh layu dan terhambat', 'Makin cepat berbuah lebat', 'Tetap segar tidak berubah'], 'Tumbuh layu dan terhambat', 'Geser Hari ≥ 15 dan Air ≤ 2.', 'Air penting untuk mengangkut mineral dan menjaga kesegaran sel tanaman.', (s, e, m) => m.acted && s.day >= 15 && s.water <= 2),
    ],

    // --- SD AWAL KELAS 1–3 (6 lab × 3 = 18 tantangan, 3 opsi A–C) ---
    'sd-jam': [
      ch('c1', 'Tepat Sampai Menitnya', 'Atur jam ke pukul 07.17 (wajib format 24 jam).', 'Bagaimana cara membaca 07.17 dalam bahasa Inggris?', ['Seven minutes past seventeen', 'Seventeen minutes past seven', 'Seventeen minutes to seven'], 'Seventeen minutes past seven', 'Atur Jam = 7, Menit = 17, dan pastikan Format = 24 jam.', 'Menit 01–29 dibaca “... minutes past ...”; 07.17 = Seventeen minutes past seven.', (s, e, m) => m.acted && s.hour === 7 && s.minute === 17 && s.format === '24 jam'),
      ch('c2', 'Menit Kurang dari Jam Berikutnya', 'Atur jam ke pukul 10.43.', 'Pukul 10.43 sama dengan pukul sebelas kurang berapa menit?', ['Kurang 7 menit', 'Kurang 17 menit', 'Kurang 43 menit'], 'Kurang 17 menit', 'Gunakan penggeser, drag jarum merah, atau tombol −1/+1 ke 10:43.', '60 − 43 = 17 menit → Pukul sebelas kurang tujuh belas menit / Seventeen minutes to eleven.', (s, e, m) => m.acted && s.hour === 10 && s.minute === 43),
      ch('c3', 'Format 12 Jam Sore', 'Atur waktu ke pukul 15.45 lalu aktifkan format 12 jam.', 'Pukul 15.45 dalam format 12 jam ditulis sebagai apa?', ['03:45 AM', '03:45 PM', '05:45 PM'], '03:45 PM', 'Setel Jam = 15, Menit = 45, Format = 12 jam.', '15 − 12 = 3 sore → 03:45 PM (A quarter to four).', (s, e, m) => m.acted && s.hour === 15 && s.minute === 45 && s.format === '12 jam'),
    ],
    'sd-pecahan': [
      ch('c1', 'Buat Pecahan Senilai ½', 'Bagi kue menjadi 8 potongan lalu ambil bagian yang senilai dengan ½.', 'Berapa potongan dari 8 bagian yang senilai dengan ½?', ['2/8', '4/8', '6/8'], '4/8', 'Atur Jumlah potongan = 8 dan Diambil = 4.', '4/8 = 1/2 = 0,5 = 50%.', (s, e, m) => m.acted && s.parts === 8 && s.taken === 4),
      ch('c2', 'Buat Pecahan ¾', 'Atur kue agar menunjukkan pecahan yang tepat sama dengan ¾ (misal 3/4, 6/8, atau 9/12).', 'Berapa persen nilai dari pecahan ¾?', ['25%', '50%', '75%'], '75%', 'Contoh: atur Jumlah potongan = 4 dan Diambil = 3 (atau 6/8).', '¾ = 0,75 = 75%.', (s, e, m) => m.acted && s.taken * 4 === s.parts * 3),
      ch('c3', 'Pecahan Desimal Berulang ⅔', 'Atur pecahan agar senilai dengan ⅔ (misal 2/3, 4/6, 6/9, atau 8/12).', 'Manakah bentuk desimal yang paling tepat untuk pecahan ⅔?', ['Eksak 0,6000', 'Eksak 0,6500', 'Berulang ≈ 0,6667'], 'Berulang ≈ 0,6667', 'Atur misalnya Jumlah potongan = 3 dan Diambil = 2 (atau 4/6).', '2 ÷ 3 = 0,666... tidak berakhir sehingga ditulis dengan tanda ≈.', (s, e, m) => m.acted && s.taken * 3 === s.parts * 2),
    ],
    'sd-nilai': [
      ch('c1', 'Susun Bilangan 407', 'Atur bilangan hingga tepat 407 (4 ratusan, 0 puluhan, 7 satuan).', 'Angka 0 pada bilangan 407 menempati nilai tempat apa?', ['Satuan', 'Puluhan', 'Ratusan'], 'Puluhan', 'Geser atau ketuk papan hingga bilangan tepat 407.', '407 = 400 + 0 + 7 (angka 0 di tempat puluhan).', (s, e, m) => m.acted && s.number === 407),
      ch('c2', 'Susun Bilangan 650', 'Atur bilangan ke 650.', 'Berapa banyak keping puluhan pada bilangan 650?', ['0 puluhan', '5 puluhan', '6 puluhan'], '5 puluhan', 'Atur Bilangan = 650.', '650 terdiri atas 6 ratusan, 5 puluhan, dan 0 satuan.', (s, e, m) => m.acted && s.number === 650),
      ch('c3', 'Bilangan Terbesar 3 Angka', 'Susun bilangan 999.', 'Apa bilangan terbesar yang terdiri atas tiga angka?', ['900', '990', '999'], '999', 'Geser Bilangan hingga maksimum 999.', '999 = 900 + 90 + 9 adalah bilangan cacah tiga digit terbesar.', (s, e, m) => m.acted && s.number === 999),
    ],
    'sd-indra': [
      ch('c1', 'Indra Peraba Tekstur', 'Pilih indra yang membedakan kapas lembut dan batu keras (Kulit).', 'Bagian tubuh mana yang membantu mengenali tekstur lembut dan keras?', ['Telinga', 'Hidung', 'Kulit'], 'Kulit', 'Ketuk atau pilih Indra = Kulit.', 'Reseptor pada kulit mendeteksi tekstur, tekanan, panas, dan dingin.', (s, e, m) => m.acted && s.sense === 'Kulit'),
      ch('c2', 'Indra Pendengaran', 'Pilih indra yang menangkap suara hujan dan musik (Telinga).', 'Gelombang bunyi ditangkap oleh organ indra apa?', ['Telinga', 'Lidah', 'Mata'], 'Telinga', 'Pilih Indra = Telinga.', 'Daun telinga mengarahkan getaran bunyi ke gendang telinga dan koklea.', (s, e, m) => m.acted && s.sense === 'Telinga'),
      ch('c3', 'Indra Pengecap', 'Pilih indra untuk merasakan manis mangga dan asin garam (Lidah).', 'Kuncup pengecap rasa berada pada organ apa?', ['Hidung', 'Lidah', 'Kulit'], 'Lidah', 'Pilih Indra = Lidah.', 'Lidah mengecap lima rasa dasar: manis, asin, asam, pahit, dan umami.', (s, e, m) => m.acted && s.sense === 'Lidah'),
    ],
    'sd-sehat': [
      ch('c1', 'Tahap Menggosok Sabun', 'Pilih langkah Gosok pada simulasi cuci tangan.', 'Berapa lama anjuran menggosok tangan dengan sabun?', ['5 detik', '10 detik', '20 detik'], '20 detik', 'Pilih Langkah = Gosok.', 'Menggosok sela jari dan kuku dengan sabun minimal 20 detik membantu meluruhkan kuman.', (s, e, m) => m.acted && s.step === 'Gosok'),
      ch('c2', 'Tahap Membilas', 'Lanjutkan ke langkah Bilas.', 'Dengan apa sebaiknya tangan dibilas setelah disabuni?', ['Air genangan ember', 'Air bersih mengalir', 'Lap kain kering'], 'Air bersih mengalir', 'Pilih Langkah = Bilas.', 'Air mengalir membawa busa sabun dan kotoran turun dari tangan.', (s, e, m) => m.acted && s.step === 'Bilas'),
      ch('c3', 'Tahap Mengeringkan', 'Selesaikan sampai langkah Keringkan.', 'Mengapa tangan perlu dikeringkan sesudah dibilas?', ['Agar tangan terasa lebih dingin', 'Agar kuman baru sulit menempel', 'Agar busa sabun tetap tertinggal'], 'Agar kuman baru sulit menempel', 'Pilih Langkah = Keringkan.', 'Tangan kering mengurangi menempelnya kuman baru setelah 5 langkah cuci tangan.', (s, e, m) => m.acted && s.step === 'Keringkan'),
    ],
    'sd-budaya': [
      ch('c1', 'Amati Tongkonan Sulawesi Selatan', 'Pilih daerah Sulawesi Selatan.', 'Apa ciri khas atap Tongkonan dari masyarakat Toraja di Sulawesi Selatan?', ['Melengkung menjulang seperti perahu', 'Membulat tebal dari jerami gunung', 'Berbentuk limas datar tanpa ukiran'], 'Melengkung menjulang seperti perahu', 'Pilih Daerah = Sulawesi Selatan.', 'Tongkonan merupakan rumah panggung kayu dengan atap melengkung dan ukiran bermotif khas Toraja.', (s, e, m) => m.acted && s.region === 'Sulawesi Selatan'),
      ch('c2', 'Amati Rumah Joglo', 'Pilih daerah Jawa Tengah.', 'Apa nama rumah adat khas Jawa Tengah dan DIY?', ['Honai', 'Joglo', 'Tongkonan'], 'Joglo', 'Pilih Daerah = Jawa Tengah.', 'Rumah Joglo memiliki empat tiang utama saka guru dan pendopo luas.', (s, e, m) => m.acted && s.region === 'Jawa Tengah'),
      ch('c3', 'Amati Rumah Honai', 'Pilih daerah Papua.', 'Mengapa Rumah Honai di pegunungan Papua berbentuk bulat dengan atap jerami tebal?', ['Menahan angin pantai di pesisir', 'Menampung air hujan di atapnya', 'Menjaga kehangatan di udara dingin'], 'Menjaga kehangatan di udara dingin', 'Pilih Daerah = Papua.', 'Desain bulat tanpa banyak celah menahan suhu hangat di pegunungan dingin.', (s, e, m) => m.acted && s.region === 'Papua'),
    ],

    // --- SD ATAS KELAS 4–6 (16 lab × 3 = 48 tantangan, 4 opsi A–D) ---
    'sd-magnet': [
      ch('c1', 'Tarik-Menarik Kuat', 'Atur kutub berhadapan U–S dan dekatkan sampai jarak ≤ 20.', 'Apa yang terjadi saat kutub Utara didekatkan ke kutub Selatan?', ['Saling tolak-menolak', 'Saling tarik-menarik', 'Diam tanpa interaksi', 'Berputar menjauh terus'], 'Saling tarik-menarik', 'Pilih Kutub = U–S dan kecilkan Jarak ≤ 20.', 'Kutub magnet tidak senama (U–S) saling menarik makin kuat saat dekat.', (s, e, m) => m.acted && s.poles === 'U–S' && s.distance <= 20),
      ch('c2', 'Tolak-Menolak Kutub Utara', 'Ubah ke U–U dan dekatkan hingga jarak ≤ 25.', 'Bagaimana interaksi kutub Utara dengan kutub Utara?', ['Saling menempel erat', 'Diam di tempatnya', 'Saling tolak-menolak', 'Menarik benda plastik'], 'Saling tolak-menolak', 'Pilih Kutub = U–U dan geser Jarak ≤ 25.', 'Kutub senama (U–U) selalu saling menolak.', (s, e, m) => m.acted && s.poles === 'U–U' && s.distance <= 25),
      ch('c3', 'Tolak-Menolak Kutub Selatan', 'Ubah ke S–S dan uji pada jarak ≤ 30.', 'Bagaimana interaksi kutub Selatan saat bertemu kutub Selatan?', ['Saling tarik-menarik', 'Tidak timbul gaya', 'Menempel hanya sebentar', 'Saling tolak-menolak'], 'Saling tolak-menolak', 'Pilih Kutub = S–S dan atur Jarak ≤ 30.', 'Semua pasangan kutub senama (U–U maupun S–S) saling menolak.', (s, e, m) => m.acted && s.poles === 'S–S' && s.distance <= 30),
    ],
    'sd-listrik': [
      ch('c1', 'Uji Putus pada Seri', 'Pilih rangkaian Seri, Sakelar Tutup, lalu buat Lampu kedua Putus.', 'Pada rangkaian seri, jika satu lampu putus, bagaimana lampu lainnya?', ['Ikut padam juga', 'Tetap menyala terang', 'Menyala makin redup', 'Berkedip pelan terus'], 'Ikut padam juga', 'Atur Rangkaian = Seri, Sakelar = Tutup, Lampu kedua = Putus.', 'Rangkaian seri hanya memiliki satu lintasan arus sehingga putus di satu titik memutus seluruh arus.', (s, e, m) => m.acted && s.wiring === 'Seri' && s.power === 'Tutup' && s.bulb === 'Putus'),
      ch('c2', 'Uji Putus pada Paralel', 'Pilih rangkaian Paralel, Sakelar Tutup, dan Lampu kedua Putus.', 'Pada rangkaian paralel, jika lampu kedua putus, bagaimana lampu pertama?', ['Ikut padam seketika', 'Tetap menyala normal', 'Berkedip lalu mati', 'Menyala redup sekali'], 'Tetap menyala normal', 'Atur Rangkaian = Paralel, Sakelar = Tutup, Lampu kedua = Putus.', 'Cabang arus pada rangkaian paralel terpisah sehingga lampu pertama tetap mendapat arus.', (s, e, m) => m.acted && s.wiring === 'Paralel' && s.power === 'Tutup' && s.bulb === 'Putus'),
      ch('c3', 'Matikan Semua Lewat Sakelar', 'Buka sakelar pada rangkaian Paralel (lampu utuh) untuk membuktikan fungsi sakelar utama.', 'Jika sakelar utama dibuka, bagaimana keadaan lampu pada rangkaian?', ['Semua tetap menyala', 'Hanya satu menyala', 'Semua lampu padam', 'Lampu menyala redup'], 'Semua lampu padam', 'Atur Rangkaian = Paralel, Sakelar = Buka, Lampu kedua = Utuh.', 'Sakelar utama memutus arus dari sumber baterai menuju seluruh rangkaian.', (s, e, m) => m.acted && s.wiring === 'Paralel' && s.power === 'Buka' && s.bulb === 'Utuh'),
    ],
    'sd-takaran': [
      ch('c1', 'Tuang Setengah Liter', 'Tuang tepat 500 mL air ke gelas ukur.', '500 mL sama dengan berapa liter?', ['0,05 L', '0,5 L', '5 L', '50 L'], '0,5 L', 'Geser Isi (ml) hingga tepat 500.', '500 ÷ 1.000 = 0,5 liter.', (s, e, m) => m.acted && s.volume === 500),
      ch('c2', 'Ukur Seperempat Liter', 'Tuang tepat 250 mL dengan ukuran sendok 25 mL.', 'Berapa kali tuangan sendok 25 mL untuk mencapai 250 mL?', ['5 sendok', '10 sendok', '15 sendok', '25 sendok'], '10 sendok', 'Setel Isi (ml) = 250 dan Sendok (ml) = 25.', '250 mL = 0,25 L = 10 × 25 mL.', (s, e, m) => m.acted && s.volume === 250 && s.spoon === 25),
      ch('c3', 'Uji 0,75 Liter dengan Sendok 15 mL', 'Atur Isi = 750 mL dan Sendok = 15 mL.', '750 mL setara dengan berapa liter?', ['0,075 L', '0,75 L', '7,5 L', '75 L'], '0,75 L', 'Atur Isi (ml) = 750 dan Sendok (ml) = 15.', '750 mL = ¾ L = 0,75 L = 50 sendok makan (15 mL).', (s, e, m) => m.acted && s.volume === 750 && s.spoon === 15),
    ],
    'sd-jaring': [
      ch('c1', 'Buka Jaring Kubus Penuh', 'Pilih Kubus dengan panjang sisi 6 cm lalu buka lipatan sampai 100%.', 'Berapa jumlah sisi persegi pada jaring-jaring kubus?', ['4 sisi', '6 sisi', '8 sisi', '12 sisi'], '6 sisi', 'Pilih Bentuk = Kubus, Panjang = 6, Terbuka = 100%.', 'Kubus memiliki 6 sisi persegi kongruen; L = 6 × 6² = 216 cm².', (s, e, m) => m.acted && s.shape === 'Kubus' && s.width === 6 && s.fold === 100),
      ch('c2', 'Tutup Balok 10 × 6 × 4', 'Pilih Balok (panjang 10, lebar 6, tinggi 4) lalu tutup sempurna (Terbuka = 0%).', 'Berapa volume balok 10 × 6 × 4 cm?', ['120 cm³', '200 cm³', '240 cm³', '248 cm³'], '240 cm³', 'Pilih Balok, Panjang = 10, Lebar = 6, Tinggi = 4, Terbuka = 0%.', 'V = 10 × 6 × 4 = 240 cm³ dan L = 2 × (60 + 40 + 24) = 248 cm².', (s, e, m) => m.acted && s.shape === 'Balok' && s.width === 10 && s.depth === 6 && s.height === 4 && s.fold === 0),
      ch('c3', 'Buka Jaring Limas 4 atau Tabung', 'Pilih Limas 4 atau Tabung lalu buka lipatan hingga ≥ 80% untuk mengamati bentuk sisi penyusunnya.', 'Jaring-jaring tabung tersusun dari bidang datar apa saja?', ['1 lingkaran + 4 segitiga', '2 segitiga + 3 persegi panjang', '6 persegi sama besar', '2 lingkaran + 1 persegi panjang'], '2 lingkaran + 1 persegi panjang', 'Pilih Bentuk = Limas 4 atau Tabung, lalu geser Terbuka (%) sampai ≥ 80%.', 'Membuka jaring menunjukkan penyusun bangun ruang: Limas 4 terdiri dari 1 persegi + 4 segitiga, sedangkan Tabung terdiri dari 2 lingkaran + 1 persegi panjang.', (s, e, m) => m.acted && (s.shape === 'Limas 4' || s.shape === 'Tabung') && s.fold >= 80),
    ],
    'sd-gerhana': [
      ch('c1', 'Tidak Terjadi Gerhana', 'Pada peristiwa Matahari, geser Pergeseran menjauh (≥ 35 atau ≤ −35) hingga tidak terjadi gerhana.', 'Mengapa gerhana matahari tidak terjadi setiap bulan baru?', ['Orbit Bulan miring sehingga jarang segaris', 'Jarak Bumi selalu terlalu dekat Matahari', 'Bulan hanya terbit pada bulan tertentu', 'Cahaya Matahari terhalang planet Mars'], 'Orbit Bulan miring sehingga jarang segaris', 'Pilih Peristiwa = Matahari dan geser Pergeseran sampai ≥ 35 atau ≤ −35.', 'Ketika posisi Bulan melenceng jauh dari garis lurus, bayangannya tidak jatuh ke Bumi.', (s, e, m) => m.acted && s.kind === 'Matahari' && Math.abs(s.offset) >= 35),
      ch('c2', 'Gerhana Bulan Total', 'Pilih Peristiwa = Bulan dan sejajarkan Pergeseran antara −3 sampai +3.', 'Benda langit mana yang berada di tengah saat Gerhana Bulan?', ['Bulan', 'Bumi', 'Matahari', 'Venus'], 'Bumi', 'Pilih Bulan dan atur Pergeseran ke sekitar 0.', 'Bumi menghalangi sinar Matahari menuju Bulan sehingga Bulan masuk umbra Bumi.', (s, e, m) => m.acted && s.kind === 'Bulan' && Math.abs(s.offset) <= 3),
      ch('c3', 'Gerhana Sebagian', 'Atur Pergeseran antara 12 sampai 22 (atau −22 sampai −12) agar terjadi Gerhana Sebagian.', 'Kapan peristiwa gerhana parsial terjadi?', ['Saat sejajar sempurna pada sudut nol', 'Saat sangat jauh dari garis lurus', 'Saat bayangan menutup sebagian cakram', 'Saat Bulan berada di belakang Matahari'], 'Saat bayangan menutup sebagian cakram', 'Geser Pergeseran ke rentang 12–22.', 'Posisi sedikit bergeser dari garis lurus menghasilkan gerhana sebagian.', (s, e, m) => m.acted && Math.abs(s.offset) >= 12 && Math.abs(s.offset) <= 22),
    ],
    'sd-gravitasi': [
      ch('c1', 'Jatuh Bebas dari 20 m', 'Atur Ketinggian = 20 m lalu jalankan atau geser Waktu ≥ 2,0 detik.', 'Di tempat mana bola menyentuh tanah paling cepat?', ['Bulan', 'Mars', 'Venus', 'Bumi'], 'Bumi', 'Atur Ketinggian = 20 m, lalu tekan Mulai atau geser Waktu ≥ 2 s.', 'Dari 20 m, waktu jatuh di Bumi ≈ 2,02 s (g = 9,81 m/s²), Mars ≈ 3,28 s, Bulan ≈ 4,97 s.', (s, e, m) => m.acted && s.height === 20 && s.time >= 2),
      ch('c2', 'Amati Bulan Lebih Lambat', 'Atur Ketinggian = 10 m dan amati posisi bola pada Waktu antara 1,5–3,5 detik.', 'Mengapa bola di Bulan jatuh paling lambat?', ['Gravitasi Bulan jauh lebih kecil', 'Atmosfer Bulan terlalu padat', 'Massa bola menyusut di Bulan', 'Suhu permukaan Bulan lebih rendah'], 'Gravitasi Bulan jauh lebih kecil', 'Atur Ketinggian = 10 m dan Waktu antara 1,5–3,5 s.', 'Percepatan gravitasi Bulan (1,62 m/s²) sekitar ⅙ Bumi sehingga butuh waktu lebih lama.', (s, e, m) => m.acted && s.height === 10 && s.time >= 1.5 && s.time <= 3.5),
      ch('c3', 'Uji Ketinggian 45 m', 'Ubah Ketinggian ke 45 m lalu jalankan hingga Waktu ≥ 3,0 detik.', 'Jika ketinggian ditambah 4 kali, waktu jatuh menjadi berapa kali?', ['1 kali (tetap)', '2 kali lebih lama', '4 kali lebih lama', '8 kali lebih lama'], '2 kali lebih lama', 'Atur Ketinggian = 45 m dan Waktu ≥ 3 s.', 'Karena t = √(2h ÷ g), waktu jatuh sebanding dengan akar kuadrat ketinggian.', (s, e, m) => m.acted && s.height === 45 && s.time >= 3),
    ],
    'sd-ekosistem': [
      ch('c1', 'Amati Produsen', 'Atur Tingkat = 1 (Padi).', 'Mengapa tumbuhan hijau disebut produsen?', ['Memangsa hewan herbivor kecil', 'Menguraikan sisa makhluk hidup', 'Membuat makanan lewat fotosintesis', 'Menyerap energi dari konsumen'], 'Membuat makanan lewat fotosintesis', 'Geser Tingkat ke angka 1.', 'Produsen menangkap energi Matahari sebagai dasar rantai makanan.', (s, e, m) => m.acted && s.step === 1),
      ch('c2', 'Amati Konsumen I', 'Atur Tingkat = 2 (Ulat).', 'Hewan pemakan tumbuhan termasuk peran apa dalam rantai makanan?', ['Produsen primer', 'Konsumen tingkat I', 'Konsumen puncak', 'Pengurai tanah'], 'Konsumen tingkat I', 'Geser Tingkat ke angka 2.', 'Herbivor (konsumen tingkat I) memperoleh energi langsung dari tumbuhan produsen.', (s, e, m) => m.acted && s.step === 2),
      ch('c3', 'Amati Predator Puncak', 'Atur Tingkat = 4 (Ular).', 'Bagaimana energi yang tersedia saat naik ke tingkat trofik atas?', ['Selalu tetap sama besar', 'Makin meningkat dua kali', 'Berubah menjadi cahaya baru', 'Makin berkurang sekitar 10%'], 'Makin berkurang sekitar 10%', 'Geser Tingkat ke angka 4.', 'Sebagian besar energi dipakai bergerak dan panas di tiap tingkat (~10% diteruskan).', (s, e, m) => m.acted && s.step === 4),
    ],
    'sd-gizi': [
      ch('c1', 'Piring Sayur Hijau & Buah Tropis', 'Susun piring lengkap (tanpa Kosong) memakai sayur Bayam atau Kangkung dan buah Pepaya atau Pisang.', 'Menurut Isi Piringku Kemenkes, kelompok mana yang porsinya masing-masing ⅓ piring?', ['Makanan pokok dan sayuran', 'Lauk hewani dan buah', 'Sayuran dan buah manis', 'Makanan pokok dan lauk'], 'Makanan pokok dan sayuran', 'Pilih Sayur = Bayam/Kangkung, Buah = Pepaya/Pisang, serta isi Pokok dan Lauk (tanpa Kosong).', 'Piring seimbang memadukan pokok, sayur hijau kaya serat, lauk berprotein, dan buah tropis.', (s, e, m) => m.acted && [s.staple, s.veg, s.protein, s.fruit].every((v) => v && v !== 'Kosong') && ['Bayam', 'Kangkung'].includes(s.veg) && ['Pepaya', 'Pisang'].includes(s.fruit)),
      ch('c2', 'Menu Protein Nabati', 'Susun piring lengkap dengan lauk Tahu atau Tempe.', 'Tahu dan tempe merupakan sumber utama zat gizi apa?', ['Karbohidrat sederhana', 'Protein nabati', 'Vitamin D murni', 'Garam mineral'], 'Protein nabati', 'Pilih Lauk = Tahu atau Tempe, lalu lengkapi Pokok, Sayur, dan Buah.', 'Tahu dan tempe kaya protein nabati untuk membantu pertumbuhan sel.', (s, e, m) => m.acted && ['Tahu', 'Tempe'].includes(s.protein) && [s.staple, s.veg, s.fruit].every((v) => v && v !== 'Kosong')),
      ch('c3', 'Menu Pangan Lokal Nusantara', 'Susun piring lengkap memakai makanan pokok Jagung, Singkong, atau Sagu dan lauk Ikan.', 'Manakah pernyataan yang benar tentang makanan pokok seimbang?', ['Harus selalu berupa nasi putih', 'Boleh tanpa sumber karbohidrat', 'Bisa jagung, sagu, atau singkong', 'Hanya boleh diganti gula pasir'], 'Bisa jagung, sagu, atau singkong', 'Pilih Pokok = Jagung/Singkong/Sagu, Lauk = Ikan, serta isi Sayur dan Buah.', 'Indonesia kaya ragam sumber karbohidrat lokal yang sama bergizinya.', (s, e, m) => m.acted && ['Jagung', 'Singkong', 'Sagu'].includes(s.staple) && s.protein === 'Ikan' && s.veg !== 'Kosong' && s.fruit !== 'Kosong'),
    ],
    'sd-wujud': [
      ch('c1', 'Partikel Zat Padat', 'Pilih Wujud = Padat dengan Gerak partikel ≤ 3.', 'Bagaimana susunan partikel pada zat padat seperti es batu?', ['Agak renggang dan meluncur', 'Sangat berjauhan dan acak', 'Bebas memenuhi wadahnya', 'Rapat dan tersusun teratur'], 'Rapat dan tersusun teratur', 'Pilih Wujud = Padat dan geser Gerak partikel ≤ 3.', 'Pada zat padat, gaya tarik antarpartikel kuat sehingga bentuknya tetap.', (s, e, m) => m.acted && s.phase === 'Padat' && s.energy <= 3),
      ch('c2', 'Proses Mencair ke Zat Cair', 'Ubah Wujud menjadi Cair dengan Gerak partikel 4–7.', 'Perubahan wujud dari es atau mentega padat menjadi cair disebut apa?', ['Mencair', 'Membeku', 'Mengembun', 'Menyublim'], 'Mencair', 'Pilih Wujud = Cair dan atur Gerak partikel antara 4 dan 7.', 'Saat dipanaskan, partikel bergerak lebih lincah sehingga padatan mencair.', (s, e, m) => m.acted && s.phase === 'Cair' && s.energy >= 4 && s.energy <= 7),
      ch('c3', 'Penguapan ke Zat Gas', 'Ubah Wujud menjadi Gas dengan Gerak partikel ≥ 8.', 'Bagaimana gerakan partikel gas saat suhu naik?', ['Diam kaku di satu titik', 'Bergerak cepat menyebar bebas', 'Tersusun rapat dan berbaris', 'Melambat lalu berhenti total'], 'Bergerak cepat menyebar bebas', 'Pilih Wujud = Gas dan naikkan Gerak partikel ≥ 8.', 'Energi termal tinggi membuat partikel gas bergerak bebas mengisi wadah.', (s, e, m) => m.acted && s.phase === 'Gas' && s.energy >= 8),
    ],
    'sd-datar': [
      ch('c1', 'Luas Segitiga 40 Satuan²', 'Pilih Segitiga lalu atur Alas = 10 dan Tinggi = 8 (perhatikan luas tetap 40 walau puncak digeser!).', 'Jika alas 10 dan tinggi 8 tidak berubah, bagaimana luas segitiga saat puncak digeser mendatar?', ['Berkurang separuh menjadi 20', 'Bertambah menjadi 80 satuan²', 'Tetap sama yaitu 40 satuan²', 'Berubah mengikuti sisi miring'], 'Tetap sama yaitu 40 satuan²', 'Pilih Segitiga, atur Alas = 10 dan Tinggi = 8.', 'Luas segitiga hanya bergantung pada alas dan tinggi tegak lurusnya: ½ × 10 × 8 = 40.', (s, e, m) => m.acted && s.shape === 'Segitiga' && s.width === 10 && s.height === 8),
      ch('c2', 'Persegi Panjang Keliling 32', 'Pilih Persegi panjang lalu atur ukuran hingga keliling tepat 32 (misal 10×6 atau 12×4).', 'Rumus keliling persegi panjang adalah?', ['p × l', '4 × p', '½ × p × l', '2 × (p + l)'], '2 × (p + l)', 'Pilih Persegi panjang dengan jumlah Alas + Tinggi = 16.', '2 × (p + l) = 32 saat p + l = 16.', (s, e, m) => m.acted && s.shape === 'Persegi panjang' && 2 * (s.width + s.height) === 32),
      ch('c3', 'Eksplorasi Trapesium', 'Pilih Trapesium dengan Alas = 12 dan Tinggi = 6.', 'Rumus luas trapesium adalah?', ['½ × (a + b) × t', '2 × (a + b) × t', '(a + b) × t', '2 × π × r × t'], '½ × (a + b) × t', 'Pilih Bentuk = Trapesium, Alas = 12, Tinggi = 6.', 'Luas trapesium adalah setengah hasil kali jumlah sisi sejajar (a + b) dan tingginya (t).', (s, e, m) => m.acted && s.shape === 'Trapesium' && s.width === 12 && s.height === 6),
    ],
    'sd-cerna': [
      ch('c1', 'Gerak Peristaltik di Kerongkongan', 'Pilih bagian Kerongkongan.', 'Gerakan meremas dan mendorong makanan di kerongkongan menuju lambung disebut?', ['Difusi gas', 'Gerak peristaltik', 'Proses fotosintesis', 'Gerak refleks'], 'Gerak peristaltik', 'Pilih Bagian = Kerongkongan.', 'Otot polos kerongkongan mendorong makanan menuju lambung dengan gerak peristaltik.', (s, e, m) => m.acted && s.step === 'Kerongkongan'),
      ch('c2', 'Asam Lambung & Pepsin', 'Pilih bagian Lambung.', 'Apa fungsi asam klorida (HCl) di dalam lambung?', ['Menyerap oksigen dari udara', 'Memompa darah ke seluruh tubuh', 'Membunuh kuman dan aktifkan pepsin', 'Menyimpan air dan garam mineral'], 'Membunuh kuman dan aktifkan pepsin', 'Pilih Bagian = Lambung.', 'Lambung menghasilkan HCl dan enzim pepsin untuk mencerna protein.', (s, e, m) => m.acted && s.step === 'Lambung'),
      ch('c3', 'Penyerapan Sari Makanan', 'Pilih bagian Usus halus.', 'Di organ manakah sebagian besar sari makanan diserap ke darah?', ['Kerongkongan', 'Lambung', 'Rektum', 'Usus halus'], 'Usus halus', 'Pilih Bagian = Usus halus.', 'Jonjot usus (vili) di usus halus memperluas permukaan penyerapan nutrisi.', (s, e, m) => m.acted && s.step === 'Usus halus'),
    ],
    'sd-surya': [
      ch('c1', 'Amati Planet Bercincin', 'Pilih planet Saturnus dan jalankan orbit (Kecepatan ≥ 2).', 'Planet mana yang paling terkenal dengan sistem cincin es dan batuan lebar?', ['Saturnus', 'Mars', 'Merkurius', 'Venus'], 'Saturnus', 'Pilih Planet = Saturnus dan atur Kecepatan ≥ 2.', 'Saturnus adalah planet ke-6 dengan sistem cincin paling mencolok.', (s, e, m) => m.acted && s.planet === 'Saturnus' && s.speed >= 2),
      ch('c2', 'Amati Planet Terbesar', 'Pilih planet Jupiter.', 'Planet terbesar di tata surya kita adalah?', ['Bumi', 'Jupiter', 'Venus', 'Neptunus'], 'Jupiter', 'Pilih Planet = Jupiter.', 'Jupiter adalah raksasa gas terbesar dengan rotasi tercepat (~9,9 jam).', (s, e, m) => m.acted && s.planet === 'Jupiter'),
      ch('c3', 'Amati Planet Terjauh', 'Pilih planet Neptunus.', 'Planet urutan kedelapan yang terjauh dari Matahari adalah?', ['Uranus', 'Mars', 'Neptunus', 'Saturnus'], 'Neptunus', 'Pilih Planet = Neptunus.', 'Neptunus membutuhkan sekitar 164,8 tahun Bumi untuk sekali mengorbit Matahari.', (s, e, m) => m.acted && s.planet === 'Neptunus'),
    ],
    'sd-napas': [
      ch('c1', 'Simulasi Tarik Napas Penuh', 'Pada tampilan Paru-paru, tarik napas hingga ≥ 85%.', 'Saat menarik napas (inspirasi), bagaimana gerak diafragma?', ['Naik melengkung ke atas', 'Diam kaku tidak bergerak', 'Bergetar cepat ke samping', 'Turun mendatar ke bawah'], 'Turun mendatar ke bawah', 'Pilih Tampilan = Paru-paru dan geser Tarik napas ≥ 85%.', 'Diafragma mendatar membuat rongga dada membesar dan tekanan paru-paru turun sehingga udara masuk.', (s, e, m) => m.acted && s.zoom === 'Paru-paru' && s.air >= 85),
      ch('c2', 'Simulasi Embuskan Napas', 'Turunkan Tarik napas ≤ 20% pada tampilan Paru-paru.', 'Saat mengembuskan napas, udara keluar banyak membawa gas apa?', ['Karbon dioksida (CO₂)', 'Oksigen murni (O₂)', 'Gas helium (He)', 'Gas hidrogen (H₂)'], 'Karbon dioksida (CO₂)', 'Pilih Tampilan = Paru-paru dan turunkan Tarik napas ≤ 20%.', 'Diafragma melengkung ke atas mendorong udara kaya CO₂ keluar.', (s, e, m) => m.acted && s.zoom === 'Paru-paru' && s.air <= 20),
      ch('c3', 'Perbesar Alveolus', 'Ganti Tampilan ke Alveolus dengan Tarik napas ≥ 60%.', 'Proses penting apa yang berlangsung di alveolus?', ['Pencernaan lemak makanan', 'Pertukaran O₂ dan CO₂', 'Penyaringan cairan urine', 'Pembentukan sel darah'], 'Pertukaran O₂ dan CO₂', 'Ubah Tampilan = Alveolus dan atur Tarik napas ≥ 60%.', 'Dinding tipis alveolus memudahkan difusi oksigen ke kapiler darah.', (s, e, m) => m.acted && s.zoom === 'Alveolus' && s.air >= 60),
    ],
    'sd-air': [
      ch('c1', 'Tahap Kondensasi (Pengembunan)', 'Pilih tahap Kondensasi.', 'Kondensasi uap air di udara dingin membentuk apa?', ['Air tanah dalam', 'Batu kapur keras', 'Awan atau kabut', 'Aliran sungai hilir'], 'Awan atau kabut', 'Ketuk awan atau pilih Tahap = Kondensasi.', 'Pada tahap kondensasi, uap air yang mendingin di ketinggian berubah menjadi titik-titik air penyusun awan.', (s, e, m) => m.acted && s.stage === 'Kondensasi'),
      ch('c2', 'Tahap Presipitasi (Turunnya Hujan)', 'Pilih tahap Presipitasi.', 'Turunnya butiran air dari awan ke permukaan Bumi disebut apa?', ['Evaporasi', 'Transpirasi', 'Kondensasi', 'Presipitasi'], 'Presipitasi', 'Ketuk area hujan atau pilih Tahap = Presipitasi.', 'Presipitasi mengembalikan air dari awan ke darat dan laut dalam bentuk hujan atau salju.', (s, e, m) => m.acted && s.stage === 'Presipitasi'),
      ch('c3', 'Tahap Infiltrasi (Peresapan Tanah)', 'Pilih tahap Infiltrasi.', 'Apa manfaat pepohonan pada tahap peresapan air hujan?', ['Membantu air meresap ke akuifer', 'Mempercepat aliran banjir kota', 'Mengurangi terbentuknya awan hujan', 'Mengeraskan permukaan tanah kebun'], 'Membantu air meresap ke akuifer', 'Ketuk penampang tanah atau pilih Tahap = Infiltrasi.', 'Akar pohon menjaga pori tanah agar air hujan meresap ke akuifer sebagai cadangan air tanah.', (s, e, m) => m.acted && s.stage === 'Infiltrasi'),
    ],
    'sd-peta': [
      ch('c1', 'Jelajah Pulau Jawa (Zona WIB)', 'Pilih wilayah Jawa pada peta Nusantara.', 'Zona waktu apa yang berlaku di Pulau Jawa?', ['UTC+6', 'WIB (UTC+7)', 'WITA (UTC+8)', 'WIT (UTC+9)'], 'WIB (UTC+7)', 'Ketuk peta atau pilih Wilayah = Jawa.', 'Pulau Jawa dan Sumatra berada di Waktu Indonesia Barat (WIB).', (s, e, m) => m.acted && s.region === 'Jawa'),
      ch('c2', 'Jelajah Zona WITA', 'Pilih wilayah Sulawesi atau Bali dan Nusa Tenggara.', 'Jika di Surabaya (WIB) pukul 09.00, pukul berapa di Makassar (WITA)?', ['08.00 WITA', '09.00 WITA', '10.00 WITA', '11.00 WITA'], '10.00 WITA', 'Pilih Wilayah = Sulawesi atau Bali dan Nusa Tenggara.', 'WITA lebih cepat 1 jam dibanding WIB.', (s, e, m) => m.acted && (s.region === 'Sulawesi' || s.region === 'Bali dan Nusa Tenggara')),
      ch('c3', 'Jelajah Zona WIT', 'Pilih wilayah Maluku atau Papua.', 'Bagaimana selisih waktu antara WIT dan WIB?', ['WIT lebih lambat 2 jam', 'WIT lebih lambat 1 jam', 'WIT lebih cepat 1 jam', 'WIT lebih cepat 2 jam'], 'WIT lebih cepat 2 jam', 'Pilih Wilayah = Maluku atau Papua.', 'Maluku dan Papua berada di Waktu Indonesia Timur (UTC+9), 2 jam lebih cepat dari WIB.', (s, e, m) => m.acted && (s.region === 'Maluku' || s.region === 'Papua')),
    ],
    'sd-foto': [
      ch('c1', 'Fotosintesis Optimal', 'Atur Cahaya ≥ 8 dan Air ≥ 8 agar laju fotosintesis mencapai ≥ 80%.', 'Gas apa yang dilepaskan daun hijau saat fotosintesis berlangsung?', ['Oksigen (O₂)', 'Nitrogen (N₂)', 'Metana (CH₄)', 'Argon (Ar)'], 'Oksigen (O₂)', 'Naikkan Cahaya ≥ 8 dan Air ≥ 8.', 'Cahaya dan air cukup memaksimalkan produksi glukosa dan oksigen.', (s, e, m) => m.acted && s.light >= 8 && s.water >= 8),
      ch('c2', 'Uji Kekurangan Cahaya', 'Atur Air ≥ 7 tetapi turunkan Cahaya ≤ 2.', 'Bagaimana laju fotosintesis saat ruang gelap walau air banyak?', ['Tetap stabil 100%', 'Menurun sangat drastis', 'Berlipat dua kali', 'Naik perlahan terus'], 'Menurun sangat drastis', 'Setel Air ≥ 7 dan Cahaya ≤ 2.', 'Cahaya matahari merupakan faktor pembatas utama reaksi fotosintesis.', (s, e, m) => m.acted && s.water >= 7 && s.light <= 2),
      ch('c3', 'Uji Kekurangan Air', 'Atur Cahaya ≥ 8 tetapi turunkan Air ≤ 2.', 'Pembuluh tumbuhan mana yang mengangkut air dari akar ke daun?', ['Floem', 'Stomata', 'Xilem', 'Kloroplas'], 'Xilem', 'Setel Cahaya ≥ 8 dan Air ≤ 2.', 'Tanpa air dari xilem, fotosintesis terhambat meski cahaya terang.', (s, e, m) => m.acted && s.light >= 8 && s.water <= 2),
    ],

    // --- SMP KELAS 7–9 (15 lab × 3 = 45 tantangan, 4 opsi A–D) ---
    'smp-asam-basa': [
      ch('c1', 'Uji Larutan Asam Kuat', 'Atur pH ≤ 3 dengan minimal 2 tetes indikator.', 'Bagaimana perubahan warna kertas lakmus biru pada larutan asam?', ['Tetap biru cerah', 'Berubah menjadi hijau', 'Berubah menjadi kuning', 'Berubah menjadi merah'], 'Berubah menjadi merah', 'Geser pH ≤ 3 dan atur Tetes ≥ 2.', 'Larutan dengan pH < 7 bersifat asam dan memerahkan lakmus biru.', (s, e, m) => m.acted && s.ph <= 3 && s.drop >= 2),
      ch('c2', 'Temukan Titik Netral', 'Atur pH tepat 7 dengan minimal 2 tetes indikator.', 'Berapa nilai pH air murni yang netral?', ['pH 1', 'pH 4', 'pH 7', 'pH 14'], 'pH 7', 'Geser pH ke tepat 7 dan atur Tetes ≥ 2.', 'Larutan netral berada pada pH = 7 (tidak mengubah warna lakmus merah maupun biru).', (s, e, m) => m.acted && s.ph === 7 && s.drop >= 2),
      ch('c3', 'Uji Larutan Basa', 'Atur pH ≥ 10 dengan minimal 3 tetes indikator.', 'Bagaimana perubahan kertas lakmus merah pada larutan basa?', ['Berubah menjadi biru', 'Tetap berwarna merah', 'Berubah menjadi kuning', 'Berubah menjadi bening'], 'Berubah menjadi biru', 'Geser pH ≥ 10 dan Tetes ≥ 3.', 'Larutan basa memiliki pH > 7 dan membirukan kertas lakmus merah.', (s, e, m) => m.acted && s.ph >= 10 && s.drop >= 3),
    ],
    'smp-ruang': [
      ch('c1', 'Tabung r=7 t=20 dengan π = 22/7', 'Pilih Model Tabung dengan Jari-jari = 7, Tinggi = 20, dan Nilai π = 22/7.', 'Berapa volume tabung r = 7 cm, t = 20 cm jika memakai π = 22/7?', ['1.188 cm³', '1.540 cm³', '3.077,2 cm³', '3.080 cm³'], '3.080 cm³', 'Atur Bentuk = Tabung, Jari-jari = 7, Tinggi = 20, Nilai π = 22/7.', 'V = (22/7) × 7 × 7 × 20 = 3.080 cm³; L = 2 × (22/7) × 7 × 27 = 1.188 cm².', (s, e, m) => m.acted && s.experiment === 'Model' && s.shape === 'Tabung' && s.radius === 7 && s.height === 20 && s.piMode === '22/7'),
      ch('c2', 'Bandingkan Tabung & Kerucut', 'Pilih Percobaan = Perbandingan dengan Bentuk = Tabung dan Pembanding = Kerucut.', 'Dengan alas dan tinggi sama, volume tabung adalah berapa kali volume kerucut?', ['1,5 kali', '2 kali', '3 kali', '4 kali'], '3 kali', 'Pilih Percobaan = Perbandingan, Bentuk = Tabung, Bentuk pembanding = Kerucut.', 'Karena V_kerucut = ⅓ × πr²t, rasio volume tabung terhadap kerucut tepat 3 : 1.', (s, e, m) => m.acted && s.experiment === 'Perbandingan' && s.shape === 'Tabung' && s.other === 'Kerucut'),
      ch('c3', 'Simulasi Kapasitas Air 50%', 'Pilih Percobaan = Kapasitas pada Tabung lalu isi hingga 50% tinggi.', 'Jika tabung berisi 50% tinggi, berapa persen volume yang terisi?', ['12,5%', '25%', '50%', '75%'], '50%', 'Pilih Percobaan = Kapasitas, Bentuk = Tabung, dan Isi = 50%.', 'Karena luas penampang tabung seragam, 50% tinggi setara tepat 50% volume penuh.', (s, e, m) => m.acted && s.experiment === 'Kapasitas' && s.shape === 'Tabung' && s.fill === 50),
    ],
    'smp-denah': [
      ch('c1', 'Rancang Ruang Kelas 8 m × 6 m', 'Atur Panjang = 8 m, Lebar = 6 m, Skala 1 : 100 pada tampilan Denah.', 'Pada skala 1 : 100, ukuran 8 m × 6 m digambar berapa cm pada denah?', ['0,8 cm × 0,6 cm', '4 cm × 3 cm', '8 cm × 6 cm', '80 cm × 60 cm'], '8 cm × 6 cm', 'Pilih Tampilan = Denah, Panjang = 8, Lebar = 6, Skala = 100.', '800 cm ÷ 100 = 8 cm; 600 cm ÷ 100 = 6 cm. Luas asli = 48 m².', (s, e, m) => m.acted && s.view === 'Denah' && s.width === 8 && s.depth === 6 && s.scale === 100),
      ch('c2', 'Lihat Bangunan 3D dengan Tempat Tidur', 'Ubah Tampilan ke Bangunan dan pilih Perabot = Tempat tidur.', 'Jika skala panjang 1 : 200, berapa faktor skala luasnya?', ['1 : 200', '1 : 400', '1 : 4.000', '1 : 40.000'], '1 : 40.000', 'Pilih Tampilan = Bangunan dan Perabot = Tempat tidur.', 'Skala luas selalu kuadrat dari skala panjang: 200² = 40.000.', (s, e, m) => m.acted && s.view === 'Bangunan' && s.furniture === 'Tempat tidur'),
      ch('c3', 'Uji Skala 1 : 200 pada Ruang 10 × 6 m', 'Atur Panjang = 10 m, Lebar = 6 m, Skala = 200.', 'Panjang 10 m pada skala 1 : 200 digambar berapa cm?', ['2 cm', '5 cm', '10 cm', '20 cm'], '5 cm', 'Setel Panjang = 10, Lebar = 6, Skala = 200.', '1.000 cm ÷ 200 = 5 cm dan 600 cm ÷ 200 = 3 cm.', (s, e, m) => m.acted && s.width === 10 && s.depth === 6 && s.scale === 200),
    ],
    'smp-jantung': [
      ch('c1', 'Denyut Istirahat Tokoh', 'Atur Denyut per menit antara 60 sampai 70.', 'Kapan denyut nadi cenderung paling rendah?', ['Saat tidur atau istirahat', 'Saat berlari jarak jauh', 'Saat melompat berulang', 'Saat naik tangga cepat'], 'Saat tidur atau istirahat', 'Geser Denyut per menit ke rentang 60–70.', 'Saat istirahat kebutuhan oksigen otot rendah sehingga denyut lebih tenang.', (s, e, m) => m.acted && s.bpm >= 60 && s.bpm <= 70),
      ch('c2', 'Denyut Olahraga Intens', 'Atur Denyut per menit ≥ 145 untuk mengamati grafik cepat.', 'Mengapa detak jantung meningkat saat berlari?', ['Mengurangi aliran udara ke paru', 'Memasok lebih banyak O₂ ke otot', 'Menurunkan suhu darah di pembuluh', 'Memperlambat aliran glukosa otot'], 'Memasok lebih banyak O₂ ke otot', 'Geser Denyut per menit ≥ 145.', 'Peningkatan curah jantung memenuhi kebutuhan oksigen dan energi otot yang aktif.', (s, e, m) => m.acted && s.bpm >= 145),
      ch('c3', 'Fase Pemulihan Ringan', 'Atur Denyut per menit ke kisaran 100–115 saat mulai turun dari olahraga berat.', 'Apa tanda kebugaran pada grafik pemulihan setelah berolahraga?', ['Denyut naik terus saat duduk', 'Denyut tertahan di angka puncak', 'Denyut turun mendekati normal', 'Denyut melonjak setiap menit'], 'Denyut turun mendekati normal', 'Geser Denyut per menit ke rentang 100–115.', 'Tubuh memulihkan laju denyut bertahap menuju denyut istirahat saat aktivitas berat berhenti.', (s, e, m) => m.acted && s.bpm >= 100 && s.bpm <= 115),
    ],
    'smp-energi': [
      ch('c1', 'Neraca Energi Seimbang', 'Atur Energi masuk sama persis dengan Energi terpakai (minimal 200 kkal).', 'Berapa selisih energi jika energi masuk dan terpakai sama besar?', ['−100 kkal', '−50 kkal', '0 kkal', '+100 kkal'], '0 kkal', 'Samakan nilai Energi masuk dan Energi terpakai (≥ 200).', 'Masuk − Terpakai = 0 kkal menunjukkan neraca energi seimbang dalam model.', (s, e, m) => m.acted && s.input >= 200 && s.input === s.output),
      ch('c2', 'Surplus 100 kkal', 'Atur Energi masuk lebih besar tepat 100 kkal daripada Energi terpakai.', 'Jika masuk 350 kkal dan terpakai 250 kkal, berapa selisihnya?', ['−100 kkal', '0 kkal', '+100 kkal', '+250 kkal'], '+100 kkal', 'Contoh: atur Masuk = 350 kkal dan Terpakai = 250 kkal.', 'Selisih positif menunjukkan cadangan energi masuk melebihi yang terpakai.', (s, e, m) => m.acted && s.input - s.output === 100),
      ch('c3', 'Aktivitas Tinggi (−100 kkal)', 'Atur Energi terpakai lebih besar tepat 100 kkal dari Energi masuk.', 'Jika energi terpakai lebih besar dari masukan, bagaimana status selisihnya?', ['Positif (surplus cadangan)', 'Nol (tepat seimbang)', 'Konstan (tidak berubah)', 'Negatif (memakai cadangan)'], 'Negatif (memakai cadangan)', 'Contoh: atur Masuk = 200 kkal dan Terpakai = 300 kkal.', 'Tubuh menggunakan cadangan energi saat aktivitas melampaui asupan sesi tersebut.', (s, e, m) => m.acted && s.output - s.input === 100),
    ],
    'smp-tuas': [
      ch('c1', 'Seimbangkan Tuas Jenis I', 'Pilih Jenis I, geser Titik tumpu = 4, Beban = 12 N, lalu cari Kuasa yang menyeimbangkannya.', 'Jika Lb = 4, Lk = 6, dan Beban = 12 N, berapa gaya kuasa agar seimbang?', ['6 N', '8 N', '12 N', '18 N'], '8 N', 'Pilih Jenis = I, Titik tumpu = 4, Beban = 12, Kuasa = 8.', 'W × Lb = 12 × 4 = 48; F = 48 ÷ 6 = 8 N (KM = 6/4 = 1,5).', (s, e, m) => m.acted && s.kind === 'I' && s.pivot === 4 && s.load === 12 && s.force === 8),
      ch('c2', 'Keuntungan Tuas Jenis II', 'Pilih Jenis II, Beban = 10 N pada posisi 5 (Lb=5, Lk=10), lalu seimbangkan dengan Kuasa tepat.', 'Pada tuas jenis II, bagaimana perbandingan gaya kuasa terhadap beban?', ['Lebih kecil karena KM > 1', 'Lebih besar karena KM < 1', 'Selalu sama karena KM = 1', 'Selalu dua kali lipat beban'], 'Lebih kecil karena KM > 1', 'Pilih Jenis = II, Titik tumpu (posisi beban) = 5, Beban = 10, Kuasa = 5.', 'F = (10 × 5) ÷ 10 = 5 N (KM = 2). Contoh nyata: gerobak sorong.', (s, e, m) => m.acted && s.kind === 'II' && s.pivot === 5 && s.load === 10 && s.force === 5),
      ch('c3', 'Seimbangkan Tuas Jenis III', 'Pilih Jenis III, posisi Kuasa = 5, Beban = 6 N (Lb=10), lalu temukan Kuasa yang seimbang.', 'Pada tuas jenis III (seperti pinset), bagaimana gaya kuasa terhadap beban?', ['Gaya kuasa selalu bernilai nol', 'Gaya kuasa lebih kecil dari beban', 'Gaya kuasa lebih besar dari beban', 'Gaya kuasa selalu sama besar'], 'Gaya kuasa lebih besar dari beban', 'Pilih Jenis = III, posisi = 5, Beban = 6, Kuasa = 12.', 'F = (6 × 10) ÷ 5 = 12 N (KM < 1). Tuas jenis III memperbesar jangkauan gerak.', (s, e, m) => m.acted && s.kind === 'III' && s.pivot === 5 && s.load === 6 && s.force === 12),
    ],
    'smp-ohm': [
      ch('c1', 'Arus Tepat 2 Ampere', 'Pada mode Tunggal (R₁), atur Tegangan dan Hambatan hingga kuat arus tepat 2 A (misal 12 V dan 6 Ω, atau 24 V dan 12 Ω).', 'Jika V = 12 V dan R = 6 Ω pada rangkaian tunggal, berapa kuat arusnya?', ['0,5 A', '2 A', '6 A', '18 A'], '2 A', 'Pastikan mode Tunggal (R₁) aktif, lalu atur misalnya Tegangan = 12 V dan Hambatan = 6 Ω.', 'Hukum Ohm pada rangkaian tunggal: I = V ÷ R_total = 2 A.', (s, e, m) => {
        if (!m.acted) return false;
        const r = computeOhm210(s, e);
        return r.mode === 'tunggal' && r.V > 0 && Math.abs(r.I - 2) < 1e-6;
      }),
      ch('c2', 'Arus Tepat 0,5 Ampere', 'Pada mode Tunggal (R₁), atur Tegangan dan Hambatan agar arus tepat 0,5 A (misal 10 V dan 20 Ω).', 'Jika hambatan diperbesar dua kali pada tegangan tetap, arus menjadi?', ['Seperempat kali', 'Setengah kali', 'Tetap sama', 'Dua kali lipat'], 'Setengah kali', 'Pastikan mode Tunggal (R₁) aktif, lalu atur misalnya Tegangan = 10 V dan Hambatan = 20 Ω.', 'Arus berbanding terbalik dengan hambatan total: I = V ÷ R_total = 0,5 A.', (s, e, m) => {
        if (!m.acted) return false;
        const r = computeOhm210(s, e);
        return r.mode === 'tunggal' && r.V > 0 && Math.abs(r.I - 0.5) < 1e-6;
      }),
      ch('c3', 'Buktikan Presisi Tanpa Pembulatan Prematur', 'Pada mode Tunggal (R₁), atur Tegangan = 12 V dan Hambatan = 9 Ω lalu amati notasi ≈ pada hasil arus.', 'Berapa hasil 12 V ÷ 9 Ω pada rangkaian tunggal?', ['0,75 A', '1,25 A', '≈ 1,3333 A', '1,5 A'], '≈ 1,3333 A', 'Pastikan mode Tunggal (R₁) aktif, lalu atur Tegangan = 12 V dan Hambatan = 9 Ω.', '12/9 = 4/3 ≈ 1,3333 A; hasil penuh dijaga sebelum dibulatkan.', (s, e, m) => {
        if (!m.acted) return false;
        const r = computeOhm210(s, e);
        return r.mode === 'tunggal' && r.V === 12 && r.R1 === 9 && Math.abs(r.I - 4 / 3) < 1e-6;
      }),
    ],
    'smp-forensik-detektif': [
      ch('c1', 'Hitung Massa Jenis Aluminium', 'Ukur Massa = 81 g dan Volume = 30 mL pada bukti Massa & Volume.', 'Massa 81 g dengan volume 30 cm³ menghasilkan massa jenis berapa?', ['1,0 g/cm³', '2,7 g/cm³', '7,87 g/cm³', '8,96 g/cm³'], '2,7 g/cm³', 'Atur Massa = 81 g dan Volume = 30 mL.', 'ρ = m ÷ V = 81 ÷ 30 = 2,7 g/cm³, cocok dengan aluminium.', (s, e, m) => m.acted && s.mass === 81 && s.volume === 30),
      ch('c2', 'Periksa Noda Asam', 'Buka bukti Noda lalu atur pH = 3.', 'Noda dengan pH 3 tergolong sifat larutan apa?', ['Basa kuat', 'Netral', 'Asam', 'Basa lemah'], 'Asam', 'Pilih Bukti = Noda dan atur pH = 3.', 'pH < 7 menunjukkan sifat asam kuat/sedang.', (s, e, m) => m.acted && s.clue === 'Noda' && s.ph === 3),
      ch('c3', 'Pecahkan Kasus Acak Tanpa Bukti Otomatis', 'Periksa semua bukti pada papan investigasi di bawah lalu pilih berkas tersangka yang cocok!', 'Mengapa detektif harus memeriksa seluruh bukti sebelum menyimpulkan?', ['Supaya penyelidikan selesai cepat', 'Karena satu bukti selalu cukup', 'Agar kesimpulan cocok semua fakta', 'Untuk menghindari pengukuran ulang'], 'Agar kesimpulan cocok semua fakta', 'Periksa Massa, Volume, Noda, dan Waktu pada panel kasus, lalu klik berkas yang sesuai.', 'Eliminasi ilmiah memadukan massa jenis, pH, dan waktu kejadian secara konsisten.', (s, e, m) => m.acted && Boolean(e.forensicSolved)),
    ],
    'smp-suhu': [
      ch('c1', 'Konversi 25 °C ke Kelvin', 'Atur suhu ke 25 °C lalu bandingkan hasil Kelvin, Fahrenheit, dan Réaumur.', '25 °C setara dengan berapa derajat Fahrenheit?', ['57 °F', '68 °F', '77 °F', '86 °F'], '77 °F', 'Geser Suhu (°C) ke tepat 25.', '(9/5 × 25) + 32 = 77 °F; 4/5 × 25 = 20 °Ré; Kelvin = 298 K (298,15 K).', (s, e, m) => m.acted && s.temp === 25),
      ch('c2', 'Titik Didih Air 100 °C', 'Atur suhu ke 100 °C.', 'Pada 100 °C, skala Réaumur dan Fahrenheit menunjukkan berapa?', ['50 °Ré dan 100 °F', '80 °Ré dan 180 °F', '80 °Ré dan 212 °F', '100 °Ré dan 212 °F'], '80 °Ré dan 212 °F', 'Geser Suhu (°C) ke 100.', 'Titik didih air: 100 °C = 80 °Ré = 212 °F = 373,15 K.', (s, e, m) => m.acted && s.temp === 100),
      ch('c3', 'Titik Beku & Suhu Negatif −40 °C', 'Atur suhu ke −40 °C untuk melihat keunikan skala Celsius dan Fahrenheit.', 'Pada suhu berapa nilai °C dan °F menunjukkan angka yang sama persis?', ['−40°', '−32°', '−10°', '0°'], '−40°', 'Geser Suhu (°C) ke −40.', '(9/5 × −40) + 32 = −72 + 32 = −40 °F!', (s, e, m) => m.acted && s.temp === -40),
    ],
    'smp-aljabar': [
      ch('c1', 'Selesaikan 2x + 3 = 11', 'Atur a = 2, b = 3, Ruas kanan = 11, lalu temukan nilai x yang menyeimbangkan timbangan.', 'Berapa nilai x yang memenuhi 2x + 3 = 11?', ['x = 3', 'x = 4', 'x = 5', 'x = 7'], 'x = 4', 'Kurangi 3 → 2x = 8, bagi 2 → atur Nilai x = 4.', '2(4) + 3 = 8 + 3 = 11, kedua ruas tepat seimbang!', (s, e, m) => m.acted && s.a === 2 && s.b === 3 && s.rhs === 11 && s.x === 4),
      ch('c2', 'Selesaikan 3x + 5 = 20', 'Atur a = 3, b = 5, Ruas kanan = 20, lalu temukan nilai x.', 'Berapa nilai x untuk 3x + 5 = 20?', ['x = 4', 'x = 5', 'x = 6', 'x = 8'], 'x = 5', 'Atur Koefisien = 3, Konstanta = 5, Ruas kanan = 20, lalu geser x = 5.', '3x = 20 − 5 = 15 → x = 15 ÷ 3 = 5.', (s, e, m) => m.acted && s.a === 3 && s.b === 5 && s.rhs === 20 && s.x === 5),
      ch('c3', 'Persamaan Baru 4x + 2 = 26', 'Atur a = 4, b = 2, Ruas kanan = 26, lalu seimbangkan dengan x tepat.', 'Langkah pertama menyelesaikan 4x + 2 = 26 adalah?', ['Tambah 2 pada ruas kiri saja', 'Bagi 26 langsung dengan angka 2', 'Kurangi kedua ruas dengan 2', 'Kalikan kedua ruas dengan 4'], 'Kurangi kedua ruas dengan 2', 'Atur a = 4, b = 2, Ruas kanan = 26, lalu temukan x = 6.', '4x = 24 → x = 6.', (s, e, m) => m.acted && s.a === 4 && s.b === 2 && s.rhs === 26 && s.x === 6),
    ],
    'smp-optik': [
      ch('c1', 'Hukum Pemantulan 45°', 'Pilih Cermin datar lalu atur Sudut datang = 45°.', 'Jika sudut datang 45°, berapa sudut pantulnya?', ['22,5°', '45°', '60°', '90°'], '45°', 'Pilih Alat = Cermin datar dan Sudut datang = 45.', 'Sudut pantul selalu sama besar dengan sudut datang terhadap garis normal.', (s, e, m) => m.acted && s.mode === 'Cermin datar' && s.angle === 45),
      ch('c2', 'Lensa Cembung Fokus 60', 'Pilih Lensa cembung dengan Fokus = 60.', 'Lensa cembung bersifat bagaimana terhadap berkas sinar sejajar?', ['Menyebarkan sinar sejajar', 'Memantulkan balik sinar', 'Menyerap seluruh sinar', 'Mengumpulkan sinar fokus'], 'Mengumpulkan sinar fokus', 'Pilih Alat = Lensa cembung dan geser Fokus = 60.', 'Lensa cembung bersifat konvergen, mengumpulkan sinar di titik fokus positif.', (s, e, m) => m.acted && s.mode === 'Lensa cembung' && s.focus === 60),
      ch('c3', 'Dispersi Cahaya pada Prisma', 'Pilih alat Prisma dan atur Sudut datang antara 25°–45°.', 'Mengapa cahaya putih melewati prisma terurai menjadi pelangi?', ['Indeks bias tiap warna berbeda', 'Suhu kaca prisma berubah cepat', 'Cahaya memantul di permukaan luar', 'Ketebalan prisma menyerap warna'], 'Indeks bias tiap warna berbeda', 'Pilih Alat = Prisma dan Sudut datang 25–45.', 'Dispersi memisahkan cahaya polikromatik menjadi merah hingga ungu.', (s, e, m) => m.acted && s.mode === 'Prisma' && s.angle >= 25 && s.angle <= 45),
    ],
    'smp-statistik': [
      ch('c1', 'Buat Rata-Rata Tepat 12', 'Atur lima batang A–E sehingga jumlahnya 60 (rata-rata = 12), dengan minimal dua nilai berbeda.', 'Agar rata-rata 5 data bernilai 12, berapa jumlah seluruh datanya?', ['48', '50', '60', '72'], '60', 'Atur A+B+C+D+E = 60 (misal 8, 12, 12, 14, 14).', 'Mean = 60 ÷ 5 = 12.', (s, e, m) => m.acted && s.a + s.b + s.c + s.d + s.e === 60 && new Set([s.a, s.b, s.c, s.d, s.e]).size >= 2),
      ch('c2', 'Buat Jangkauan Tepat 12', 'Atur data A–E hingga selisih nilai terbesar dan terkecil (jangkauan) tepat 12.', 'Apa rumus jangkauan (range) suatu kumpulan data?', ['Jumlah data ÷ banyak data', 'Nilai terbesar − nilai terkecil', 'Nilai tengah data terurut', 'Frekuensi paling sering muncul'], 'Nilai terbesar − nilai terkecil', 'Pastikan max(A..E) − min(A..E) = 12 (misal min 4, max 16).', 'Jangkauan mengukur sebaran antara data terbesar dan terkecil.', (s, e, m) => { const vs = [s.a, s.b, s.c, s.d, s.e]; return m.acted && Math.max(...vs) - Math.min(...vs) === 12; }),
      ch('c3', 'Buat Modus Bernilai 14', 'Atur sedikitnya tiga batang bernilai 14 sehingga modusnya jelas 14.', 'Apa yang dimaksud dengan modus dalam statistika?', ['Nilai rata-rata seluruh data', 'Nilai tengah data terurut', 'Nilai paling sering muncul', 'Selisih data terbesar-terkecil'], 'Nilai paling sering muncul', 'Buat minimal 3 dari 5 batang bernilai tepat 14.', 'Modus adalah datum dengan frekuensi tertinggi.', (s, e, m) => m.acted && [s.a, s.b, s.c, s.d, s.e].filter((v) => v === 14).length >= 3),
    ],
    'smp-peluang': [
      ch('c1', 'Uji Dadu Mata 6', 'Pilih Dadu lalu atur/lempar hingga memperoleh mata dadu 6.', 'Berapa peluang teoretis muncul mata dadu 6 pada satu lemparan?', ['1/6', '1/3', '1/2', '5/6'], '1/6', 'Pilih Benda = Dadu dan Hasil = 6 (atau tekan Lempar).', 'Dadu bersisi 6 adil memiliki peluang 1/6 untuk setiap mata.', (s, e, m) => m.acted && s.kind === 'Dadu' && s.face === 6),
      ch('c2', 'Uji Koin Adil', 'Ganti Benda ke Koin lalu lakukan percobaan lempar.', 'Berapa peluang teoretis muncul Angka pada satu koin?', ['1/6', '1/4', '1/2', '3/4'], '1/2', 'Pilih Benda = Koin lalu tekan Lempar atau ubah Hasil.', 'Koin memiliki 2 sisi sama besar sehingga P(Angka) = ½ (50%).', (s, e, m) => m.acted && s.kind === 'Koin'),
      ch('c3', 'Simulasi 100 Lemparan', 'Jalankan tombol simulasi 100× atau 1.000× pada panel Peluang untuk membandingkan frekuensi relatif dengan peluang teoretis.', 'Bagaimana frekuensi relatif saat percobaan diperbanyak sampai 1.000×?', ['Makin menjauh dari teori', 'Berubah acak menuju nol', 'Selalu bernilai tepat satu', 'Makin dekat peluang teoretis'], 'Makin dekat peluang teoretis', 'Tekan tombol Lempar 100× atau 1.000× pada panel di bawah.', 'Hukum Bilangan Besar: frekuensi relatif konvergen menuju peluang teoretis.', (s, e, m) => m.acted && (e.totalTrials || 0) >= 100),
    ],
    'smp-koordinat': [
      ch('c1', 'Refleksi Sumbu X', 'Tempatkan titik P di (3, 4) dengan mode Refleksi X.', 'Bayangan titik (3, 4) dicerminkan terhadap sumbu X adalah?', ['(3, −4)', '(−3, 4)', '(−3, −4)', '(4, 3)'], '(3, −4)', 'Atur X = 3, Y = 4, Transformasi = Refleksi X.', 'Refleksi terhadap sumbu X mengubah tanda ordinat: (x, y) → (x, −y).', (s, e, m) => m.acted && s.x === 3 && s.y === 4 && s.mode === 'Refleksi X'),
      ch('c2', 'Refleksi Sumbu Y', 'Tempatkan titik P di (−5, 2) dengan mode Refleksi Y.', 'Bayangan (−5, 2) dicerminkan terhadap sumbu Y adalah?', ['(−5, −2)', '(5, 2)', '(5, −2)', '(2, −5)'], '(5, 2)', 'Atur X = −5, Y = 2, Transformasi = Refleksi Y.', 'Refleksi sumbu Y membalik tanda absis: (x, y) → (−x, y).', (s, e, m) => m.acted && s.x === -5 && s.y === 2 && s.mode === 'Refleksi Y'),
      ch('c3', 'Rotasi 180° terhadap (0,0)', 'Tempatkan titik di (4, −3) dengan mode Rotasi 180°.', 'Bayangan (4, −3) dirotasi 180° terhadap pusat (0,0) adalah?', ['(4, 3)', '(−4, −3)', '(−4, 3)', '(−3, 4)'], '(−4, 3)', 'Atur X = 4, Y = −3, Transformasi = Rotasi 180°.', 'Rotasi 180° memetakan (x, y) → (−x, −y).', (s, e, m) => m.acted && s.x === 4 && s.y === -3 && s.mode === 'Rotasi 180°'),
    ],
    'smp-bunyi': [
      ch('c1', 'Nada C5 (520 Hz) Volume Kuat', 'Atur Frekuensi = 520 Hz dan Amplitudo antara 70–90.', 'Besaran apa yang menentukan tinggi-rendahnya nada?', ['Amplitudo', 'Intensitas', 'Kecepatan', 'Frekuensi'], 'Frekuensi', 'Atur Frekuensi = 520 Hz dan Amplitudo 70–90.', 'Semakin besar frekuensi getaran (Hz), semakin tinggi nada yang terdengar.', (s, e, m) => m.acted && s.frequency === 520 && s.amplitude >= 70 && s.amplitude <= 90),
      ch('c2', 'Nada Tinggi 880 Hz (Satu Oktaf Naik)', 'Naikkan Frekuensi ke 880 Hz.', 'Jika frekuensi dinaikkan menjadi 2× semula, panjang gelombangnya di udara menjadi?', ['Seperempat kali', 'Setengah kali', 'Tetap sama', 'Dua kali lipat'], 'Setengah kali', 'Geser Frekuensi ke 880 Hz.', 'Karena λ = v ÷ f, menggandakan frekuensi memotong panjang gelombang menjadi separuh (½ λ).', (s, e, m) => m.acted && s.frequency === 880),
      ch('c3', 'Bunyi Pelan Nada Rendah', 'Atur Frekuensi ≤ 200 Hz dan Amplitudo ≤ 25.', 'Besaran apa yang memengaruhi kuat-lemahnya bunyi?', ['Amplitudo', 'Frekuensi', 'Periode', 'Panjang gelombang'], 'Amplitudo', 'Turunkan Frekuensi ≤ 200 Hz dan Amplitudo ≤ 25.', 'Amplitudo kecil menghasilkan simpangan gelombang rendah dan bunyi pelan.', (s, e, m) => m.acted && s.frequency <= 200 && s.amplitude <= 25),
    ],
  };

  globalThis.KokoLabData210 = {
    gcd210,
    simplifyFrac210,
    fmtNum210,
    fmtRational210,
    LAB_ALIASES_210,
    LAB_SPLITS_210,
    getCatalogLab210,
    resolveLabAlias210,
    formatTime210,
    durationAcrossMidnight210,
    computeSingleSolid210,
    computeGeometry3D210,
    computeDenah210,
    compute2D210,
    computeOhm210,
    computeLab210,
    INDONESIA_REGIONS_210,
    CULTURE_DATA_210,
    FORENSIC_CASES_210,
    LAB_CHALLENGES_210,
  };
})();
