// Pemetaan otomatis soal (#/kelas & Peta Galaksi) ke modulId#sectionId pada MODUL_DATA_220
// Tidak mengubah web/js/bank19.js maupun struktur soal lama.

const STOP_MAPEL_220 = {
  angka: 'matematika',
  sains: 'ipas',
  kata: 'bahasa-indonesia',
  explorer: 'bahasa-inggris',
  harmoni: 'pendidikan-pancasila',
};

const MAPEL_ORDER_220 = [
  'matematika',
  'ipas',
  'bahasa-indonesia',
  'bahasa-inggris',
  'pendidikan-pancasila',
];

const MAPEL_LABEL_220 = {
  matematika: 'Matematika',
  ipas: 'IPAS / IPA',
  'bahasa-indonesia': 'Bahasa Indonesia',
  'bahasa-inggris': 'Bahasa Inggris',
  'pendidikan-pancasila': 'Pendidikan Pancasila',
};

function normText220(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize220(raw) {
  return normText220(raw)
    .split(' ')
    .filter((w) => w.length >= 3);
}

function allModules220() {
  return Array.isArray(globalThis.MODUL_DATA_220)
    ? globalThis.MODUL_DATA_220
    : typeof MODUL_DATA_220 !== 'undefined' && Array.isArray(MODUL_DATA_220)
      ? MODUL_DATA_220
      : [];
}

export function getModulById220(id) {
  if (!id) return null;
  return allModules220().find((m) => m.id === id) || null;
}

export function getModulByBab220(mapel, index) {
  const idx = Number(index);
  if (!mapel || Number.isNaN(idx)) return null;
  return (
    allModules220().find((m) => m.babRef && m.babRef.mapel === mapel && Number(m.babRef.index) === idx) ||
    null
  );
}

export function getModulsForClass220(grade) {
  const g = Number(grade);
  if (!(g >= 1 && g <= 9)) return [];
  return allModules220().filter((m) => Array.isArray(m.kelas) && m.kelas.includes(g));
}

export function getModulsForClassMapel220(grade, mapel) {
  const g = Number(grade);
  return allModules220().filter(
    (m) => m.mapel === mapel && Array.isArray(m.kelas) && m.kelas.includes(g),
  );
}

function inferMapelFromContext220({ qid, key, href, mapel }) {
  if (mapel && MAPEL_LABEL_220[mapel]) return mapel;
  const src = `${qid || ''} ${key || ''} ${href || ''}`.toLowerCase();
  for (const m of MAPEL_ORDER_220) {
    if (src.includes(m)) return m;
  }
  for (const [stop, m] of Object.entries(STOP_MAPEL_220)) {
    if (new RegExp(`(?:^|[-_/])${stop}(?:$|[-_/#])`).test(src)) return m;
  }
  return '';
}

function inferGradeFromContext220({ qid, key, href, grade }) {
  const gNum = Number(grade);
  if (gNum >= 1 && gNum <= 9) return gNum;
  const fromHref = String(href || '').match(/^bab\/(\d+)\//);
  if (fromHref) return Number(fromHref[1]);
  const fromKey = String(key || qid || '').match(/-(\d+)(?:#\d+)?$/);
  if (fromKey) {
    const v = Number(fromKey[1]);
    if (v >= 1 && v <= 9) return v;
  }
  const fromK = String(key || '').match(/^K(\d+)-/);
  if (fromK) return Number(fromK[1]);
  return 0;
}

function parseBabRefFromContext220({ qid, key, href }) {
  const qm = String(qid || '').match(/^bab-([a-z-]+)-(\d+)(?:#\d+)?$/);
  if (qm) return { mapel: qm[1], index: Number(qm[2]) };
  const hm = String(href || '').match(/^bab\/\d+\/([a-z-]+)\/(\d+)$/);
  if (hm) return { mapel: hm[1], index: Number(hm[2]) };
  const km = String(key || '').match(/^K\d+-([a-z-]+)-(\d+)$/);
  if (km) return { mapel: km[1], index: Number(km[2]) };
  return null;
}

export function pickSectionForQuestion220(modul, s) {
  if (!modul || !Array.isArray(modul.sections) || !modul.sections.length) return 'konsep';
  const qText = normText220(`${s?.tanya || ''} ${s?.hint || ''}`);
  const fullText = normText220(`${s?.tanya || ''} ${s?.hint || ''} ${(s?.langkah || []).join(' ')}`);
  const qTokens = new Set(tokenize220(fullText));

  const hasCautionCue = /\b(kecuali|bukan|salah|tidak tepat|perbaiki|keliru|jangan|jebakan|hindari|bedakan)\b/.test(qText);
  const hasFormulaCue = /\b(berapa|hitung|rumus|hasil|nilai|skala|volume|luas|keliling|kecepatan|jarak|waktu|persen|desimal|pecahan|gradien|fpb|kpk|median|rata|peluang|kalor|suhu|ohm|hambatan|arus|percepatan|frekuensi|gelombang|proton|neutron|ubah|konversi)\b/.test(qText);
  const hasExampleCue = /\b(susun|urutkan|lengkapi|contoh|langkah|situasi|jika|bagaimana|pilih)\b/.test(qText);

  let bestId = modul.sections[0].id;
  let bestScore = -1;

  for (const sec of modul.sections) {
    let score = 0;
    const secBlob = normText220(
      [
        sec.judul,
        ...(sec.isi || []),
        ...(sec.poin || []),
        ...(sec.rumus || []).map((r) => `${r.label} ${r.teks}`),
        sec.contohAnalog ? `${sec.contohAnalog.tanya} ${sec.contohAnalog.hasil}` : '',
      ].join(' '),
    );
    for (const tok of qTokens) {
      if (secBlob.includes(tok)) score += 2;
    }
    if (sec.id === 'hati-hati' && hasCautionCue) score += 9;
    if (sec.id === 'rumus' && hasFormulaCue) score += 7;
    if (sec.id === 'contoh' && hasExampleCue) score += 5;
    if (sec.id === 'konsep') score += 3;
    if (score > bestScore) {
      bestScore = score;
      bestId = sec.id;
    }
  }
  return bestId;
}

export function resolveModulForQuestion220(ctx = {}) {
  const list = allModules220();
  if (!list.length) return null;

  // 1. Jalur prioritas #/kelas via babRef persis (bab-{mapel}-{i}#{j})
  const babRef = parseBabRefFromContext220(ctx);
  if (babRef) {
    const exact = getModulByBab220(babRef.mapel, babRef.index);
    if (exact) {
      const sectionId = pickSectionForQuestion220(exact, ctx.s);
      return {
        modul: exact,
        modulId: exact.id,
        sectionId,
        target: `${exact.id}#${sectionId}`,
        source: 'babRef',
      };
    }
  }

  // 2. Jalur Peta Galaksi (G-v19-...#{n}) & latihan lain: mapel + kelas + bobot keywords
  const mapel = inferMapelFromContext220(ctx);
  const grade = inferGradeFromContext220(ctx);
  const qNorm = normText220(`${ctx.s?.tanya || ''} ${ctx.s?.hint || ''}`);
  const qFull = normText220(
    `${ctx.s?.tanya || ''} ${ctx.s?.hint || ''} ${(ctx.s?.langkah || []).join(' ')} ${ctx.title || ''}`,
  );
  const qTokens = new Set(tokenize220(qFull));

  let best = null;
  let bestScore = -Infinity;

  for (const m of list) {
    let score = 0;
    if (mapel) {
      if (m.mapel === mapel) score += 45;
      else score -= 35;
    }
    if (grade >= 1 && grade <= 9 && Array.isArray(m.kelas)) {
      if (m.kelas.includes(grade)) score += 24;
      else {
        const minDist = Math.min(...m.kelas.map((k) => Math.abs(k - grade)));
        if (minDist === 1) score += 10;
        else if (minDist === 2) score += 4;
        else score -= 8;
      }
    }

    // Bobot kata kunci modul terhadap pertanyaan & hint
    for (const kw of m.keywords || []) {
      const nk = normText220(kw);
      if (!nk) continue;
      if (qNorm.includes(nk)) {
        score += nk.includes(' ') ? 22 : 15;
      } else if (qFull.includes(nk)) {
        score += nk.includes(' ') ? 14 : 9;
      } else {
        const kwParts = nk.split(' ').filter((p) => p.length >= 4);
        for (const p of kwParts) {
          if (qTokens.has(p)) score += 4;
        }
      }
    }

    // Bonus kecocokan judul modul
    for (const t of tokenize220(m.judul)) {
      if (t.length >= 4 && qTokens.has(t)) score += 5;
    }

    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }

  if (!best) best = list[0];
  const sectionId = pickSectionForQuestion220(best, ctx.s);
  return {
    modul: best,
    modulId: best.id,
    sectionId,
    target: `${best.id}#${sectionId}`,
    source: 'keyword',
    score: bestScore,
  };
}

if (typeof window !== 'undefined') {
  window.KokoModulMap220 = {
    MAPEL_ORDER_220,
    MAPEL_LABEL_220,
    getModulById220,
    getModulByBab220,
    getModulsForClass220,
    getModulsForClassMapel220,
    pickSectionForQuestion220,
    resolveModulForQuestion220,
  };
}
