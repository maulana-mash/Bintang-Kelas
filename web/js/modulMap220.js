// Pemetaan otomatis soal (#/kelas & Peta Galaksi) ke modulId#sectionId pada MODUL_DATA_220
// Mendukung modul yang dipecah per fokus topik (multi-modul per babRef) & bobot keyword presisi.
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
    .replace(/[^a-z0-9\s:-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRe220(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasPhrase220(haystack, needle) {
  if (!haystack || !needle) return false;
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRe220(needle)}(?=$|[^a-z0-9])`);
  return re.test(haystack);
}

function tokenize220(raw) {
  return normText220(raw)
    .split(/[\s:-]+/)
    .filter((w) => w.length >= 2);
}

function allModules220() {
  const raw =
    globalThis.KokoModulData220 ??
    globalThis.MODUL_DATA_220 ??
    (typeof MODUL_DATA_220 !== 'undefined' ? MODUL_DATA_220 : null);
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'object') {
    return Object.entries(raw)
      .filter(([, v]) => v && typeof v === 'object')
      .map(([k, v]) => (v.id ? v : { id: k, ...v }));
  }
  return [];
}

export function getModulById220(id) {
  if (!id) return null;
  if (globalThis.KokoModulById220 && globalThis.KokoModulById220[id]) {
    return globalThis.KokoModulById220[id];
  }
  return allModules220().find((m) => m.id === id) || null;
}

export function getModulsByBab220(mapel, index) {
  const idx = Number(index);
  if (!mapel || Number.isNaN(idx)) return [];
  return allModules220().filter(
    (m) => m.babRef && m.babRef.mapel === mapel && Number(m.babRef.index) === idx,
  );
}

export function getModulByBab220(mapel, index) {
  return getModulsByBab220(mapel, index)[0] || null;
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
  const qTokens = new Set(tokenize220(fullText).filter((t) => t.length >= 3));

  const hasCautionCue = /\b(kecuali|bukan|salah|tidak tepat|perbaiki|keliru|jangan|jebakan|hindari|bedakan|tidak baku)\b/.test(qText);
  const hasFormulaCue = /\b(berapa|hitung|rumus|hasil|nilai|skala|volume|luas|keliling|kecepatan|jarak|waktu|persen|desimal|pecahan|gradien|fpb|kpk|median|rata|peluang|kalor|suhu|ohm|hambatan|arus|percepatan|frekuensi|gelombang|proton|neutron|ubah|konversi|passive|verb|tense)\b/.test(qText);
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
        ...(sec.tabel?.headers || []),
        ...(sec.tabel?.rows || []).flat(),
        sec.contohAnalog ? `${sec.contohAnalog.tanya} ${sec.contohAnalog.hasil}` : '',
      ].join(' '),
    );
    for (const tok of qTokens) {
      if (hasPhrase220(secBlob, tok)) score += 2;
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

function scoreModulAgainstQuery220(m, { mapel, grade, qMain, qNorm, qFull, qTokens, ignoreMapelGrade = false }) {
  let score = 0;
  if (!ignoreMapelGrade) {
    if (mapel) {
      if (m.mapel === mapel) score += 48;
      else score -= 40;
    }
    if (grade >= 1 && grade <= 9 && Array.isArray(m.kelas)) {
      if (m.kelas.includes(grade)) score += 22;
      else {
        const minDist = Math.min(...m.kelas.map((k) => Math.abs(k - grade)));
        if (minDist === 1) score += 9;
        else if (minDist === 2) score += 3;
        else score -= 10;
      }
    }
  }

  // Bobot keyword spesifik: utamakan exact boundary match pada pertanyaan utama > hint > langkah
  let kwHits = 0;
  for (const kw of m.keywords || []) {
    const nk = normText220(kw);
    if (!nk) continue;
    const isMulti = nk.includes(' ');
    if (hasPhrase220(qMain, nk)) {
      score += isMulti ? 36 : 24;
      kwHits++;
    } else if (hasPhrase220(qNorm, nk)) {
      score += isMulti ? 26 : 17;
      kwHits++;
    } else if (hasPhrase220(qFull, nk)) {
      score += isMulti ? 15 : 9;
      kwHits++;
    } else if (isMulti) {
      const parts = nk.split(' ').filter((p) => p.length >= 4);
      let partMatch = 0;
      for (const p of parts) {
        if (qTokens.has(p)) partMatch++;
      }
      if (partMatch === parts.length && parts.length > 0) score += 16;
      else if (partMatch > 0) score += partMatch * 4;
    }
  }

  // Bonus kecocokan judul modul (membedakan pecahan topik seperti Skala vs Peluang, Fakta vs Infografis)
  const titleNorm = normText220(m.judul);
  const titleTokens = tokenize220(titleNorm).filter((t) => t.length >= 4);
  for (const t of titleTokens) {
    if (hasPhrase220(qMain, t)) score += 14;
    else if (qTokens.has(t)) score += 7;
  }

  // Sedikit bonus kepadatan bila beberapa keyword cocok bersamaan
  if (kwHits >= 2) score += kwHits * 5;
  return score;
}

export function resolveModulForQuestion220(ctx = {}) {
  const list = allModules220();
  if (!list.length) return null;

  const qMain = normText220(ctx.s?.tanya || '');
  const qNorm = normText220(`${ctx.s?.tanya || ''} ${ctx.s?.hint || ''}`);
  const qFull = normText220(
    `${ctx.s?.tanya || ''} ${ctx.s?.hint || ''} ${(ctx.s?.langkah || []).join(' ')} ${ctx.title || ''}`,
  );
  const qTokens = new Set(tokenize220(qFull));
  const mapel = inferMapelFromContext220(ctx);
  const grade = inferGradeFromContext220(ctx);

  // 1. Jalur prioritas #/kelas via babRef persis (bab-{mapel}-{i}#{j})
  // Bila bab dipecah jadi ≥ 2 modul fokus, pilih pecahan dengan skor keyword/judul tertinggi.
  const babRef = parseBabRefFromContext220(ctx);
  if (babRef) {
    const candidates = getModulsByBab220(babRef.mapel, babRef.index);
    if (candidates.length === 1) {
      const exact = candidates[0];
      const sectionId = pickSectionForQuestion220(exact, ctx.s);
      return {
        modul: exact,
        modulId: exact.id,
        sectionId,
        target: `${exact.id}#${sectionId}`,
        source: 'babRef',
      };
    }
    if (candidates.length > 1) {
      let bestCand = candidates[0];
      let bestScore = -Infinity;
      for (const c of candidates) {
        const sc = scoreModulAgainstQuery220(c, {
          mapel,
          grade,
          qMain,
          qNorm,
          qFull,
          qTokens,
          ignoreMapelGrade: true,
        });
        if (sc > bestScore) {
          bestScore = sc;
          bestCand = c;
        }
      }
      const sectionId = pickSectionForQuestion220(bestCand, ctx.s);
      return {
        modul: bestCand,
        modulId: bestCand.id,
        sectionId,
        target: `${bestCand.id}#${sectionId}`,
        source: 'babRef',
        score: bestScore,
      };
    }
  }

  // 2. Jalur Peta Galaksi (G-v19-...#{n}) & latihan lain: mapel + kelas + bobot keywords presisi
  let best = null;
  let bestScore = -Infinity;

  for (const m of list) {
    const score = scoreModulAgainstQuery220(m, { mapel, grade, qMain, qNorm, qFull, qTokens });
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
    getModulsByBab220,
    getModulByBab220,
    getModulsForClass220,
    getModulsForClassMapel220,
    pickSectionForQuestion220,
    resolveModulForQuestion220,
  };
}
