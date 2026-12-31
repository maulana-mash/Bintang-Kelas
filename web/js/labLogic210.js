// Integrasi & logika pembelajaran 45 Lab (Bintang Kelas v2.1 — Laboratorium Koko).
// Mengelola progres per profil, ledger bonus bintang konservatif (maks 45/profil), 9 lencana ilmuwan,
// tantangan bertahap (Tebak → Coba → Amati → Pahami → Tantangan), catatan, perbandingan, mini-lab, dan beranda.
(() => {
  'use strict';

  const LAB_STORE_KEY_210 = 'bk_labs210_v1';
  const MAX_LAB_BONUS_210 = 45;
  const activeCleanups210 = new Set();
  const homeCleanups210 = new Set();
  const lessonCleanups210 = new Set();

  const D = () => globalThis.KokoLabData210 || {};
  const API = () => globalThis.KokoLab210 || null;
  const hasVisual210 = () => Boolean(API()?.mount && API()?.gallery && Array.isArray(API()?.labs));

  function localDate210(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function activeProfileId210() {
    try {
      if (typeof getFamily === 'function') {
        const f = getFamily();
        if (f?.active) return String(f.active);
      }
    } catch {}
    return 'awal';
  }

  function emptyLabStore210() {
    return { done: {}, favorites: [], recent: null, notes: [], bonusLedger: {} };
  }

  function validLabIdSet210() {
    return new Set((API()?.labs || []).map((l) => l.id));
  }

  function isValidLabId210(id) {
    if (typeof id !== 'string' || !id) return false;
    const set = validLabIdSet210();
    return set.size ? set.has(id) : /^(paud|sd|smp)-[a-z0-9-]+$/.test(id);
  }

  function isValidChallengeId210(labId, chId) {
    if (!isValidLabId210(labId) || typeof chId !== 'string' || !chId) return false;
    const list = D().LAB_CHALLENGES_210?.[labId];
    if (Array.isArray(list) && list.length) return list.some((c) => c.id === chId);
    return /^c[1-3]$/.test(chId);
  }

  function normalizeLabStore210(raw) {
    const out = emptyLabStore210();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    const validIds = validLabIdSet210();
    if (raw.done && typeof raw.done === 'object' && !Array.isArray(raw.done)) {
      for (const [lid, arr] of Object.entries(raw.done)) {
        if ((validIds.size && !validIds.has(lid)) || !Array.isArray(arr)) continue;
        const clean = [...new Set(arr.filter((c) => isValidChallengeId210(lid, c)))];
        if (clean.length) out.done[lid] = clean;
      }
    }
    if (Array.isArray(raw.favorites)) {
      out.favorites = [...new Set(raw.favorites.filter((id) => typeof id === 'string' && (!validIds.size || validIds.has(id))))];
    }
    if (typeof raw.recent === 'string' && (!validIds.size || validIds.has(raw.recent))) {
      out.recent = raw.recent;
    }
    if (Array.isArray(raw.notes)) {
      out.notes = raw.notes
        .filter((n) => n && typeof n === 'object' && typeof n.labId === 'string' && (!validIds.size || validIds.has(n.labId)))
        .slice(0, 120)
        .map((n) => ({
          id: typeof n.id === 'string' ? n.id.slice(0, 48) : 'n-' + Date.now(),
          labId: n.labId,
          title: String(n.title || '').slice(0, 80),
          date: /^\d{4}-\d{2}-\d{2}$/.test(String(n.date || '')) ? n.date : localDate210(),
          params: String(n.params || '').slice(0, 220),
          result: String(n.result || '').slice(0, 260),
          conclusion: String(n.conclusion || '').slice(0, 260),
        }));
    }
    if (raw.bonusLedger && typeof raw.bonusLedger === 'object' && !Array.isArray(raw.bonusLedger)) {
      for (const [k, ts] of Object.entries(raw.bonusLedger)) {
        if (!/^[a-zA-Z0-9_-]{1,40}::[a-z0-9-]{3,40}$/.test(k) || !Number.isSafeInteger(ts) || ts <= 0) continue;
        const lid = k.slice(k.indexOf('::') + 2);
        if (validIds.size && !validIds.has(lid)) continue;
        out.bonusLedger[k] = ts;
      }
    }
    return out;
  }

  // Validasi ketat cadangan impor: tolak ID lab/alias tak dikenal, ID tantangan tak dikenal, atau struktur rusak.
  function validateLabStoreImport210(raw) {
    if (raw == null) return null;
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw Error('Data laboratorium cadangan tidak valid.');
    }
    if (raw.done !== undefined) {
      if (!raw.done || typeof raw.done !== 'object' || Array.isArray(raw.done)) {
        throw Error('Daftar tantangan laboratorium tidak valid.');
      }
      for (const [lid, arr] of Object.entries(raw.done)) {
        if (!isValidLabId210(lid) || !Array.isArray(arr) || arr.length > 20) {
          throw Error('ID laboratorium cadangan tidak dikenal.');
        }
        for (const cid of arr) {
          if (!isValidChallengeId210(lid, cid)) {
            throw Error('ID tantangan laboratorium cadangan tidak dikenal.');
          }
        }
      }
    }
    if (raw.favorites !== undefined) {
      if (!Array.isArray(raw.favorites) || raw.favorites.length > 60 || !raw.favorites.every((id) => isValidLabId210(id))) {
        throw Error('Daftar favorit laboratorium tidak valid.');
      }
    }
    if (raw.recent !== undefined && raw.recent !== null && !isValidLabId210(raw.recent)) {
      throw Error('Riwayat terakhir laboratorium tidak valid.');
    }
    if (raw.notes !== undefined) {
      if (!Array.isArray(raw.notes) || raw.notes.length > 200) {
        throw Error('Catatan laboratorium tidak valid.');
      }
      for (const n of raw.notes) {
        if (!n || typeof n !== 'object' || Array.isArray(n) || !isValidLabId210(n.labId)) {
          throw Error('Entri catatan laboratorium tidak valid.');
        }
      }
    }
    if (raw.bonusLedger !== undefined) {
      if (!raw.bonusLedger || typeof raw.bonusLedger !== 'object' || Array.isArray(raw.bonusLedger)) {
        throw Error('Buku bonus laboratorium tidak valid.');
      }
      const uniqueLabs = new Set();
      for (const [k, ts] of Object.entries(raw.bonusLedger)) {
        if (!/^[a-zA-Z0-9_-]{1,40}::[a-z0-9-]{3,40}$/.test(k) || !Number.isSafeInteger(ts) || ts <= 0) {
          throw Error('Entri buku bonus laboratorium tidak valid.');
        }
        const lid = k.slice(k.indexOf('::') + 2);
        if (!isValidLabId210(lid)) {
          throw Error('ID laboratorium pada buku bonus tidak dikenal.');
        }
        uniqueLabs.add(lid);
      }
      if (uniqueLabs.size > MAX_LAB_BONUS_210) {
        throw Error('Jumlah bonus laboratorium melebihi batas maksimum.');
      }
    }
    return normalizeLabStore210(raw);
  }

  function mergeLabStore210(ownRaw, incRaw, targetPid = activeProfileId210(), mergedBest = null) {
    const a = normalizeLabStore210(ownRaw);
    const b = incRaw == null ? emptyLabStore210() : validateLabStoreImport210(incRaw);
    const done = { ...a.done };
    for (const [lid, arr] of Object.entries(b.done)) {
      done[lid] = [...new Set([...(done[lid] || []), ...arr])];
    }
    const favorites = [...new Set([...a.favorites, ...b.favorites])];
    const recent = b.recent || a.recent || null;
    const noteMap = new Map();
    for (const n of [...a.notes, ...b.notes]) {
      const key = n.id || `${n.labId}|${n.date}|${n.params}`;
      if (!noteMap.has(key)) noteMap.set(key, n);
    }
    const pid = String(targetPid || activeProfileId210() || 'awal');
    const bonusLedger = {};
    // Pertahankan entri ledger lokal dan selaraskan entri dari cadangan ke ID profil tujuan impor
    const absorbLedger = (src) => {
      for (const [k, ts] of Object.entries(src || {})) {
        const lid = k.slice(k.indexOf('::') + 2);
        if (!isValidLabId210(lid)) continue;
        const dstKey = `${pid}::${lid}`;
        bonusLedger[dstKey] = bonusLedger[dstKey] ? Math.min(bonusLedger[dstKey], ts) : ts;
      }
    };
    absorbLedger(a.bonusLedger);
    absorbLedger(b.bonusLedger);
    // Pastikan setiap kunci G-lab210-* yang aktif pada best juga tercatat pada ledger profil tujuan
    if (mergedBest && typeof mergedBest === 'object') {
      const now = Date.now();
      for (const [bk, val] of Object.entries(mergedBest)) {
        if (!bk.startsWith('G-lab210-') || !(Number(val) > 0)) continue;
        const lid = bk.slice('G-lab210-'.length);
        if (!isValidLabId210(lid)) continue;
        const dstKey = `${pid}::${lid}`;
        if (!bonusLedger[dstKey]) bonusLedger[dstKey] = now;
      }
    }
    return {
      done,
      favorites,
      recent,
      notes: [...noteMap.values()].slice(0, 120),
      bonusLedger,
    };
  }

  function readLabStore210() {
    if (typeof read === 'function') return normalizeLabStore210(read(LAB_STORE_KEY_210, null));
    try {
      return normalizeLabStore210(JSON.parse(localStorage.getItem(LAB_STORE_KEY_210) || 'null'));
    } catch {
      return emptyLabStore210();
    }
  }

  function writeLabStore210(next) {
    const clean = normalizeLabStore210(next);
    if (typeof write === 'function') return write(LAB_STORE_KEY_210, clean);
    try {
      localStorage.setItem(LAB_STORE_KEY_210, JSON.stringify(clean));
      return true;
    } catch {
      return false;
    }
  }

  function labBonusCount210(store = readLabStore210(), pid = activeProfileId210()) {
    const prefix = pid + '::';
    const keys = new Set();
    for (const k of Object.keys(store.bonusLedger || {})) {
      if (k.startsWith(prefix)) keys.add(k.slice(prefix.length));
    }
    if (typeof wallet === 'function') {
      const best = wallet().best || {};
      for (const bk of Object.keys(best)) {
        if (bk.startsWith('G-lab210-') && best[bk] > 0) keys.add(bk.slice('G-lab210-'.length));
      }
    }
    return Math.min(MAX_LAB_BONUS_210, keys.size);
  }

  // Satu jalur pencatatan keberhasilan tantangan lab (termasuk mini-lab).
  // Bonus terbatas: maks 1 bintang per lab pada tantangan pertama yang valid sepanjang masa per profil (maks 45).
  function recordLabChallengeSuccess210(canonicalLabId, challengeId) {
    const lab = D().getCatalogLab210?.(canonicalLabId);
    const list = D().LAB_CHALLENGES_210?.[canonicalLabId] || [];
    if (!lab || !list.some((c) => c.id === challengeId)) {
      return { recorded: false, newlySolved: false, bonusGranted: false, dailyEarned: false };
    }
    // Baca ulang segar untuk mencegah hadiah ganda dari double-tap / tab ganda
    const store = readLabStore210();
    const pid = activeProfileId210();
    const prevList = store.done[canonicalLabId] || [];
    const newlySolved = !prevList.includes(challengeId);
    if (newlySolved) {
      store.done[canonicalLabId] = [...prevList, challengeId];
    }
    store.recent = canonicalLabId;

    const ledgerKey = `${pid}::${canonicalLabId}`;
    const scoreKey = `G-lab210-${canonicalLabId}`;
    const alreadyInLedger = Boolean(store.bonusLedger[ledgerKey]);
    const alreadyInWallet = typeof wallet === 'function' && (wallet().best?.[scoreKey] || 0) > 0;
    const alreadyInProg = typeof prog === 'function' && (prog()?.[scoreKey]?.stars || 0) > 0;
    const currentBonusTotal = labBonusCount210(store, pid);

    let dailyEarned = false;
    if (typeof recordDailyActivity === 'function') {
      const dRes = recordDailyActivity('lab-' + canonicalLabId);
      dailyEarned = Boolean(dRes?.newlyEarned);
    }

    let bonusGranted = false;
    if (!alreadyInLedger && !alreadyInWallet && !alreadyInProg && currentBonusTotal < MAX_LAB_BONUS_210) {
      store.bonusLedger[ledgerKey] = Date.now();
      writeLabStore210(store);
      if (typeof earn === 'function') {
        // benar=1, total=3 -> Math.round((1*3)/3) === 1 bintang tepat!
        const res = earn(scoreKey, `Lab · ${lab.title}`, `lab/${canonicalLabId}`, 1, 3);
        bonusGranted = Boolean(res && res.added > 0);
      } else {
        bonusGranted = true;
      }
    } else {
      if (!alreadyInLedger && (alreadyInWallet || alreadyInProg)) {
        store.bonusLedger[ledgerKey] = Date.now();
      }
      writeLabStore210(store);
    }
    return {
      recorded: true,
      newlySolved,
      bonusGranted,
      dailyEarned,
      doneCount: store.done[canonicalLabId].length,
      totalCount: list.length,
      bonusTotal: labBonusCount210(store, pid),
    };
  }

  // 9 Lencana Ilmuwan (terpisah dari bintang kostum, memakai SVG dari awards.js)
  const SCIENTIST_BADGE_SPECS_210 = [
    {
      id: 'scientist-1',
      title: 'Ilmuwan Pemula',
      req: 'Selesaikan tantangan lab pertama',
      test: (ctx) => ctx.totalChallenges >= 1,
    },
    {
      id: 'scientist-2',
      title: 'Peneliti Cilik',
      req: 'Selesaikan tantangan di ≥ 5 lab berbeda',
      test: (ctx) => ctx.solvedLabs.size >= 5,
    },
    {
      id: 'scientist-3',
      title: 'Ahli Matematika',
      req: 'Selesaikan ≥ 5 tantangan Matematika',
      test: (ctx) => ctx.byCat.Matematika >= 5,
    },
    {
      id: 'scientist-4',
      title: 'Sahabat Alam',
      req: 'Selesaikan tantangan lab lingkungan/alam',
      test: (ctx) => ['paud-tanaman', 'sd-ekosistem', 'sd-air', 'sd-foto'].some((id) => ctx.solvedLabs.has(id)),
    },
    {
      id: 'scientist-5',
      title: 'Penjelajah Antariksa',
      req: 'Selesaikan tantangan tata surya/gerhana/gravitasi',
      test: (ctx) => ['sd-gerhana', 'sd-surya', 'sd-gravitasi'].some((id) => ctx.solvedLabs.has(id)),
    },
    {
      id: 'scientist-6',
      title: 'Dokter Cilik',
      req: 'Selesaikan tantangan lab tubuh manusia',
      test: (ctx) => ctx.byCat.Tubuh >= 1,
    },
    {
      id: 'scientist-7',
      title: 'Arsitek Hebat',
      req: 'Selesaikan tantangan geometri atau studio denah',
      test: (ctx) => ['sd-jaring', 'sd-datar', 'smp-ruang', 'smp-denah'].some((id) => ctx.solvedLabs.has(id)),
    },
    {
      id: 'scientist-8',
      title: 'Detektif Andal',
      req: 'Selesaikan tantangan investigasi forensik',
      test: (ctx) => ctx.solvedLabs.has('smp-forensik-detektif'),
    },
    {
      id: 'scientist-9',
      title: 'Profesor Koko',
      req: 'Selesaikan tantangan di seluruh 6 kategori lab',
      test: (ctx) => ['Sains', 'Matematika', 'Seni', 'Alam', 'Tubuh', 'Nusantara'].every((c) => (ctx.byCat[c] || 0) >= 1),
    },
  ];

  function evaluateScientistBadges210(store = readLabStore210()) {
    const labs = API()?.labs || [];
    const labMap = new Map(labs.map((l) => [l.id, l]));
    const solvedLabs = new Set();
    const byCat = { Sains: 0, Matematika: 0, Seni: 0, Alam: 0, Tubuh: 0, Nusantara: 0 };
    let totalChallenges = 0;
    for (const [lid, arr] of Object.entries(store.done || {})) {
      if (!Array.isArray(arr) || !arr.length) continue;
      solvedLabs.add(lid);
      totalChallenges += arr.length;
      const cat = labMap.get(lid)?.category;
      if (cat && Object.hasOwn(byCat, cat)) byCat[cat] += arr.length;
    }
    const ctx = { solvedLabs, byCat, totalChallenges };
    const arts = API()?.badges || [];
    return SCIENTIST_BADGE_SPECS_210.map((spec) => {
      const art = arts.find((b) => b.id === spec.id);
      return {
        id: spec.id,
        title: art?.title || spec.title,
        svg: art?.svg || '',
        req: spec.req,
        unlocked: Boolean(spec.test(ctx)),
      };
    });
  }

  function addLabNote210(labId, state, computed, conclusion = '') {
    const lab = D().getCatalogLab210?.(labId);
    if (!lab) return null;
    const store = readLabStore210();
    const paramStr = lab.fields
      .filter((f) => state[f.key] !== undefined)
      .slice(0, 6)
      .map((f) => `${f.label}: ${state[f.key]}`)
      .join(' · ');
    const resStr = (computed?.metrics || [])
      .slice(0, 2)
      .map((m) => `${m.label}: ${m.value}`)
      .join(' · ');
    const entry = {
      id: 'ln-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      labId,
      title: lab.title,
      date: localDate210(),
      params: paramStr,
      result: resStr,
      conclusion: String(conclusion || computed?.steps?.[0] || '').trim().slice(0, 260),
    };
    store.notes = [entry, ...store.notes].slice(0, 120);
    store.recent = labId;
    writeLabStore210(store);
    return entry;
  }

  function deleteLabNote210(noteId) {
    const store = readLabStore210();
    store.notes = store.notes.filter((n) => n.id !== noteId);
    writeLabStore210(store);
  }

  function summarizeLabsForReport210() {
    const store = readLabStore210();
    const badges = evaluateScientistBadges210(store);
    const solvedLabsCount = Object.keys(store.done || {}).length;
    const solvedChallengesCount = Object.values(store.done || {}).reduce((a, b) => a + (b?.length || 0), 0);
    return {
      solvedLabsCount,
      totalLabs: (API()?.labs || []).length || 45,
      solvedChallengesCount,
      bonusStars: labBonusCount210(store),
      maxBonusStars: MAX_LAB_BONUS_210,
      scientistBadges: badges,
      scientistBadgeCount: badges.filter((b) => b.unlocked).length,
      notesCount: store.notes.length,
      recentNotes: store.notes.slice(0, 5),
    };
  }

  // =========================================================================
  // RESOLVER PEMETAAN SOAL -> LAB (prioritas: metadata -> kontekstual -> sembunyi)
  // =========================================================================
  function resolveQuestionLab210(q, grade, clue, qid = '') {
    if (!q || typeof q !== 'object') return null;
    const metaMap = globalThis.LAB_QUESTION_MAP_210 || {};
    if (qid && Object.hasOwn(metaMap, qid)) {
      const m = metaMap[qid];
      const lab = D().getCatalogLab210?.(m.id);
      if (lab) return { ...m, lab, judul: lab.title, source: 'metadata' };
    }
    const rawTanya = String(q.tanya || '');
    const t = rawTanya.toLowerCase().replaceAll("'", '’');
    if (clue?.labTerkait === 'smp-forensik-detektif') {
      const lab = D().getCatalogLab210?.('smp-forensik-detektif');
      if (lab) return { id: lab.id, mode: 'Massa', parameters: { clue: 'Massa' }, objective: 'analisis-bukti', hideAnswerUntilAttempt: true, lab, judul: lab.title, source: 'clue' };
    }
    // Cek kontekstual aman (bukan kata tunggal!)
    let hit = null;
    if (/\b(celcius|celsius|kelvin|fahrenheit|r[eé]aumur|termometer|skala suhu)\b/.test(t)) hit = { id: 'smp-suhu', parameters: {} };
    else if (/\b(pertidaksamaan|persamaan linear|plsv|ptlsv|spldv|variabel|koefisien)\b/.test(t) || /\d*x\s*[+\-−]\s*\d+\s*(?:=|≤|≥|<|>)/.test(t)) hit = { id: 'smp-aljabar', parameters: {} };
    else if (/\b(mencair|membeku|pembeku|menguap|mengembun|menyublim|perubahan wujud|wujud benda)\b/.test(t)) hit = { id: 'sd-wujud', parameters: {} };
    else if (/\b(panca\s*indera|pancaindra|tekstur|kapas lembut|batu keras|mengecap|kuncup pengecap)\b/.test(t) && !/\bmagnet\b/.test(t)) hit = { id: 'sd-indra', parameters: { sense: /lembut|keras|tekstur|kulit/.test(t) ? 'Kulit' : 'Mata' } };
    else if (/\b(dibagikan|membagi|sama rata|tiap kotak|tiap keranjang)\b/.test(t) && /\d/.test(t) && !/\b(pecahan|skala|volume|gizi|isi piringku)\b/.test(t)) hit = { id: 'paud-hitung', parameters: {} };
    else if (/\b(tabung|kerucut|bola|prisma|limas|kubus|balok)\b/.test(t) && /\b(volume|luas permukaan|selimut|rusuk|jaring)\b/.test(t)) hit = { id: 'smp-ruang', parameters: {} };
    else if (/\b(skala|denah)\b/.test(t) && !/\b(skala ph|skala suhu|skala magnitudo)\b/.test(t)) hit = { id: 'smp-denah', parameters: {} };
    else if (/\b(hukum ohm|hambatan|ohm|Ω|kuat arus)\b/.test(t)) hit = { id: 'smp-ohm', parameters: {} };
    else if (/\b(tuas|pengungkit|titik tumpu|lengan kuasa|lengan beban)\b/.test(t)) hit = { id: 'smp-tuas', parameters: {} };
    else if (/\b(rangkaian seri|rangkaian paralel|sakelar)\b/.test(t)) hit = { id: 'sd-listrik', parameters: {} };
    else if (/\b(magnet|kutub utara|kutub selatan)\b/.test(t)) hit = { id: grade === 0 ? 'paud-magnet' : 'sd-magnet', parameters: {} };
    else if (/\b(pukul|jarum jam|o['’]clock|quarter past|quarter to|half past)\b/.test(t) && !/\b(mencair|membeku|kecepatan)\b/.test(t)) hit = { id: grade === 0 ? 'paud-jam' : 'sd-jam', parameters: {} };
    else if (/\b(gerhana matahari|gerhana bulan)\b/.test(t)) hit = { id: 'sd-gerhana', parameters: {} };
    else if (/\b(gravitasi|jatuh bebas)\b/.test(t)) hit = { id: 'sd-gravitasi', parameters: {} };
    else if (/\b(rantai makanan|jaring-jaring makanan|ekosistem|produsen|konsumen)\b/.test(t)) hit = { id: 'sd-ekosistem', parameters: {} };
    else if (/\b(isi piringku|gizi seimbang)\b/.test(t)) hit = { id: 'sd-gizi', parameters: {} };
    else if (/\b(fotosintesis|klorofil)\b/.test(t)) hit = { id: 'sd-foto', parameters: {} };
    else if (/\b(siklus air|daur air|evaporasi|transpirasi|kondensasi|presipitasi|infiltrasi|limpasan|akumulasi air)\b/.test(t)) hit = { id: 'sd-air', parameters: {} };
    else if (/\b(pencernaan|lambung|usus halus|kerongkongan|enzim)\b/.test(t)) hit = { id: 'sd-cerna', parameters: {} };
    else if (/\b(pernapasan|paru-paru|diafragma|alveolus)\b/.test(t)) hit = { id: 'sd-napas', parameters: {} };
    else if (/\b(detak jantung|denyut nadi|bilik kiri)\b/.test(t)) hit = { id: 'smp-jantung', parameters: {} };
    else if (/\b(lakmus|skala ph|\bph\s*\d)\b/.test(t)) hit = { id: 'smp-asam-basa', parameters: {} };
    else if (/\b(cermin datar|lensa cembung|lensa cekung|pembiasan)\b/.test(t)) hit = { id: 'smp-optik', parameters: {} };
    else if (/\b(frekuensi|amplitudo|panjang gelombang|hertz)\b/.test(t)) hit = { id: 'smp-bunyi', parameters: {} };
    else if (/\b(rata-rata|median|modus|jangkauan)\b/.test(t)) hit = { id: 'smp-statistik', parameters: {} };
    else if (/\b(peluang|ruang sampel)\b/.test(t)) hit = { id: 'smp-peluang', parameters: {} };
    else if (/\b(koordinat|kartesius|translasi|refleksi|rotasi 180)\b/.test(t)) hit = { id: 'smp-koordinat', parameters: {} };

    if (!hit) return null;
    const lab = D().getCatalogLab210?.(hit.id);
    if (!lab) return null;
    return { ...hit, mode: hit.mode || 'default', objective: 'eksplorasi', hideAnswerUntilAttempt: true, lab, judul: lab.title, source: 'contextual' };
  }

  // =========================================================================
  // LIFECYCLE CLEANUP
  // =========================================================================
  function destroySet210(set) {
    for (const fn of [...set]) {
      try {
        fn();
      } catch {}
    }
    set.clear();
  }

  function destroyActiveLabs210() {
    destroySet210(activeCleanups210);
    destroySet210(homeCleanups210);
    destroySet210(lessonCleanups210);
  }

  function destroyLessonLabs210() {
    destroySet210(lessonCleanups210);
  }

  // =========================================================================
  // 1. GALERI 45 LAB (terpisah dari container lama yang diganti innerHTML)
  // =========================================================================
  function renderScientistBadgesHtml210(badges) {
    const unlocked = badges.filter((b) => b.unlocked).length;
    return `<section class="sheet lb210Badges" aria-label="Lencana Ilmuwan Koko">
      <div class="row"><h3>${ico('award', 20)} Lencana Ilmuwan Koko (${unlocked}/9)</h3><small class="lb210Sub">Koleksi pencapaian lab · terpisah dari bintang kostum</small></div>
      <div class="lb210BadgeGrid">${badges
        .map(
          (b) => `<div class="lb210Badge ${b.unlocked ? 'on' : ''}" title="${esc(b.req)}">
            <div class="lb210BadgeArt">${b.svg || ico('award', 34)}</div>
            <div><b>${esc(b.title)}</b><small>${esc(b.req)}</small></div>
          </div>`,
        )
        .join('')}</div>
    </section>`;
  }

  function renderNotebookHtml210(notes) {
    return `<section class="sheet lb210Notebook" id="lb210NotebookSec">
      <details class="guide">
        <summary>${ico('book-open-text', 19)} Buku Catatan Ilmuwan Koko (${notes.length} catatan) ${ico('chevron-down', 18)}</summary>
        ${
          notes.length
            ? `<div class="lb210NoteList">${notes
                .map(
                  (n) => `<article class="lb210NoteItem">
                    <div class="row"><strong>${esc(n.title)}</strong><small>${esc(n.date)}</small></div>
                    <p><b>Parameter:</b> ${esc(n.params || '—')}</p>
                    <p><b>Hasil:</b> ${esc(n.result || '—')}</p>
                    ${n.conclusion ? `<p><b>Kesimpulan:</b> ${esc(n.conclusion)}</p>` : ''}
                    <div class="lb210NoteAct"><a href="#/lab/${esc(n.labId)}" class="textBtn">Buka lab</a><button type="button" class="textBtn" data-del-note="${esc(n.id)}">Hapus</button></div>
                  </article>`,
                )
                .join('')}</div>`
            : '<p class="lb210Empty">Belum ada catatan percobaan. Tekan tombol <b>Catat</b> di dalam laboratorium untuk menyimpan hasil eksperimenmu!</p>'
        }
      </details>
    </section>`;
  }

  function mountLabGallery210() {
    if (!hasVisual210()) return false;
    destroyActiveLabs210();
    const store = readLabStore210();
    const badges = evaluateScientistBadges210(store);
    const levelInit = typeof selectedGrade === 'function' ? (selectedGrade() === 0 ? 'paud' : selectedGrade() < 7 ? 'sd' : 'smp') : 'all';

    page(
      'Laboratorium Koko',
      '',
      `<div id="labGallery210Host" class="lb210GalleryHost"></div>
      ${renderScientistBadgesHtml210(badges)}
      ${renderNotebookHtml210(store.notes)}
      ${typeof gallery19 === 'function' ? gallery19() : ''}
      <div class="coachPair">${typeof gameInvite === 'function' ? gameInvite() : ''}${typeof coachingCard === 'function' ? coachingCard() : ''}</div>`,
      back('', 'Beranda'),
      'labPage',
    );

    const progressMap = {};
    for (const lab of API().labs) {
      const doneArr = store.done[lab.id] || [];
      const total = (D().LAB_CHALLENGES_210?.[lab.id] || []).length || 3;
      if (doneArr.length) progressMap[lab.id] = { done: doneArr.length, total };
    }

    const host = $('#labGallery210Host');
    const gal = API().gallery(host, {
      asset: assetPath,
      level: levelInit,
      favorite: store.favorites,
      recent: store.recent || undefined,
      progress: progressMap,
      onOpen: (id) => {
        const st = readLabStore210();
        st.recent = id;
        writeLabStore210(st);
        location.hash = '#/lab/' + id;
      },
      onFavorite: (id, active) => {
        const st = readLabStore210();
        const set = new Set(st.favorites);
        if (active) set.add(id);
        else set.delete(id);
        st.favorites = [...set];
        writeLabStore210(st);
      },
    });
    activeCleanups210.add(() => gal.destroy());

    $$('[data-del-note]').forEach((btn) => {
      btn.onclick = () => {
        deleteLabNote210(btn.dataset.delNote);
        mountLabGallery210();
      };
    });
    return true;
  }

  // =========================================================================
  // 2. HALAMAN PEMILIH SINGKAT UNTUK ALIAS AMBIGU
  // =========================================================================
  function mountAmbiguousPicker210(ambiguous) {
    destroyActiveLabs210();
    const cards = ambiguous.options
      .map((id) => {
        const lab = D().getCatalogLab210?.(id);
        if (!lab) return '';
        return `<a href="#/lab/${esc(lab.id)}" class="sheet lb210PickCard"><b>${esc(lab.title)}</b><small>${esc(lab.category)} · ${esc(lab.description)}</small>${ico('arrow-right', 18)}</a>`;
      })
      .join('');
    page(
      ambiguous.title,
      'Materi ini sekarang memiliki laboratorium terpisah agar percobaan lebih lengkap. Pilih yang ingin kamu coba:',
      `<div class="lb210PickGrid">${cards}</div><div class="actions">${link('lab', 'Lihat semua 45 lab', 'flask-conical', 'soft')}</div>`,
      back('lab', 'Semua lab'),
      'narrow',
    );
  }

  // =========================================================================
  // 3. STUDIO EKSPERIMEN + LOGIKA SAUDARA (Bebas, Tantangan, Rumus, Banding, Catat)
  // =========================================================================
  function renderAdvancedControls210(labId, extra, state) {
    if (labId === 'sd-jam') {
      const th = extra.durationTarget?.h ?? 1;
      const tm = extra.durationTarget?.m ?? 15;
      return `<div class="lb210Extra">
        <h4>${ico('clock', 17)} Hitung durasi (termasuk lewat tengah malam)</h4>
        <div class="lb210ExtraRow">
          <label>Jam tujuan <input type="number" min="0" max="23" value="${th}" data-ex="durH"></label>
          <label>Menit tujuan <input type="number" min="0" max="59" value="${tm}" data-ex="durM"></label>
          <button type="button" class="btn soft" data-exbtn="durCalc">Hitung durasi</button>
        </div>
        <div class="lb210ChipRow">
          <small>Loncatan cepat:</small>
          <button type="button" class="lb210MiniBtn" data-stepmin="5">+5 mnt</button>
          <button type="button" class="lb210MiniBtn" data-stepmin="-5">−5 mnt</button>
          <button type="button" class="lb210MiniBtn" data-stepmin="15">+15 mnt</button>
        </div>
      </div>`;
    }
    if (labId === 'smp-ruang' && state.shape === 'Prisma 3') {
      return `<div class="lb210Extra">
        <h4>${ico('drafting-compass', 17)} Jenis alas Prisma Segitiga</h4>
        <div class="lb210ChipRow">
          <button type="button" class="lb210MiniBtn ${(extra.prismBaseMode || 'beraturan') === 'beraturan' ? 'on' : ''}" data-exset="prismBaseMode:beraturan">Segitiga beraturan (3D bawaan)</button>
          <button type="button" class="lb210MiniBtn ${extra.prismBaseMode === 'siku-siku' ? 'on' : ''}" data-exset="prismBaseMode:siku-siku">Varian segitiga siku-siku</button>
        </div>
        ${extra.prismBaseMode === 'siku-siku' ? `<label class="lb210Inline">Tinggi segitiga siku-siku (cm): <input type="number" min="1" max="30" value="${extra.triHeight || 6}" data-ex="triHeight"></label>` : ''}
      </div>`;
    }
    if (labId === 'smp-denah') {
      const scales = [10, 20, 50, 100, 200, 250, 500, 1000];
      const curScale = Number(extra.customScale) || Number(state.scale) || 100;
      return `<div class="lb210Extra">
        <h4>${ico('drafting-compass', 17)} Pengaturan Skala &amp; Dinding Arsitek</h4>
        <div class="lb210ChipRow">${scales.map((sc) => `<button type="button" class="lb210MiniBtn ${curScale === sc ? 'on' : ''}" data-denah-scale="${sc}">1:${sc}</button>`).join('')}</div>
        <label class="lb210Inline">Tinggi dinding 3D (m): <input type="number" min="2" max="6" step="0.5" value="${extra.wallHeight || 3}" data-ex="wallHeight"></label>
      </div>`;
    }
    if (labId === 'sd-takaran') {
      const caps = [100, 250, 500, 1000];
      const cap = Number(extra.capacityMl) || 1000;
      return `<div class="lb210Extra">
        <h4>${ico('flask-conical', 17)} Kapasitas wadah pembanding</h4>
        <div class="lb210ChipRow">${caps.map((c) => `<button type="button" class="lb210MiniBtn ${cap === c ? 'on' : ''}" data-exset="capacityMl:${c}">${c} mL</button>`).join('')}</div>
      </div>`;
    }
    if (labId === 'sd-gravitasi') {
      const list = extra.savedDrops || [];
      return `<div class="lb210Extra">
        <div class="row"><h4>${ico('globe', 17)} Perbandingan Jatuh Bebas (h = ${state.height} m)</h4><button type="button" class="lb210MiniBtn" data-exbtn="saveDrop">Simpan percobaan ini</button></div>
        <small>Mengubah ketinggian otomatis membersihkan hasil sementara agar dua ketinggian berbeda tidak tercampur.</small>
        ${list.length ? `<ul class="lb210MiniList">${list.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
      </div>`;
    }
    if (labId === 'smp-ohm') {
      // The interactive diagram already owns the topology selector and both resistance inputs.
      if (state.circuitMode) return '';
      const cm = extra.circuitMode || 'tunggal';
      return `<div class="lb210Extra">
        <h4>${ico('cpu', 17)} Mode Rangkaian Resistor</h4>
        <div class="lb210ChipRow">
          <button type="button" class="lb210MiniBtn ${cm === 'tunggal' ? 'on' : ''}" data-exset="circuitMode:tunggal">Tunggal (R₁)</button>
          <button type="button" class="lb210MiniBtn ${cm === 'seri' ? 'on' : ''}" data-exset="circuitMode:seri">Seri (R₁ + R₂)</button>
          <button type="button" class="lb210MiniBtn ${cm === 'paralel' ? 'on' : ''}" data-exset="circuitMode:paralel">Paralel (R₁ ∥ R₂)</button>
        </div>
        ${cm !== 'tunggal' ? `<label class="lb210Inline">Hambatan R₂ (Ω): <input type="number" min="1" max="100" value="${extra.r2 || 10}" data-ex="r2"></label>` : ''}
        <small class="lb210ModeNote">${
          cm === 'tunggal'
            ? 'Tantangan Hukum Ohm dinilai khusus pada rangkaian tunggal (R₁).'
            : 'Mode seri dan paralel dapat dipakai untuk eksperimen bebas. Pilih Tunggal (R₁) untuk mengerjakan Tantangan Hukum Ohm.'
        }</small>
      </div>`;
    }
    if (labId === 'smp-forensik-detektif') {
      const cases = D().FORENSIC_CASES_210 || [];
      const cur = cases[extra.caseIdx || 0] || cases[0];
      const checks = extra.forensicChecks || {};
      const count = ['Massa', 'Volume', 'Noda', 'Waktu'].filter((k) => checks[k]).length;
      return `<div class="lb210Extra">
        <div class="row"><h4>${ico('search', 17)} Papan Investigasi: ${esc(cur.title)}</h4><button type="button" class="lb210MiniBtn" data-exbtn="nextCase">Kasus acak lain</button></div>
        <p class="lb210CaseHint">Periksa bukti secara langsung di alat ukur (Massa ${cur.mass} g, Volume ${cur.volume} mL, Noda pH ${cur.ph}, Waktu ${String(cur.hour).padStart(2, '0')}.${String(cur.minute).padStart(2, '0')}), lalu tekan <b>Catat bukti aktif</b>. (${count}/4 bukti diperiksa — nol bukti otomatis)</p>
        <div class="lb210ChipRow">
          ${['Massa', 'Volume', 'Noda', 'Waktu'].map((k) => `<span class="lb210CheckPill ${checks[k] ? 'done' : ''}">${checks[k] ? '✓ ' : ''}${k}</span>`).join('')}
          <button type="button" class="btn soft" data-exbtn="recordClue">Catat bukti (${esc(state.clue)})</button>
        </div>
        <div class="lb210Suspects">
          ${cur.suspects
            .map(
              (su) => `<button type="button" class="lb210SuspectBtn" data-suspect="${esc(su.id)}" ${count < 4 ? 'disabled' : ''}>${esc(su.label)}</button>`,
            )
            .join('')}
        </div>
        ${extra.forensicMsg ? `<p class="lb210Msg" role="status">${esc(extra.forensicMsg)}</p>` : ''}
      </div>`;
    }
    if (labId === 'smp-peluang') {
      const counts = extra.trialCounts || {};
      const total = extra.totalTrials || 0;
      const sides = state.kind === 'Koin' ? [1, 2] : [1, 2, 3, 4, 5, 6];
      return `<div class="lb210Extra">
        <h4>${ico('sparkles', 17)} Percobaan Berulang (${total.toLocaleString('id-ID')} lemparan)</h4>
        <div class="lb210ChipRow">
          <button type="button" class="lb210MiniBtn" data-roll="1">Lempar 1×</button>
          <button type="button" class="lb210MiniBtn" data-roll="10">Lempar 10×</button>
          <button type="button" class="lb210MiniBtn" data-roll="100">Lempar 100×</button>
          <button type="button" class="lb210MiniBtn" data-roll="1000">Lempar 1.000×</button>
          <button type="button" class="lb210MiniBtn" data-roll="0">Reset hitung</button>
        </div>
        ${
          total > 0
            ? `<div class="lb210ProbGrid">${sides
                .map((f) => {
                  const c = counts[f] || 0;
                  const pct = ((c / total) * 100).toFixed(1).replace('.', ',');
                  const lbl = state.kind === 'Koin' ? (f === 1 ? 'Angka' : 'Gambar') : `Sisi ${f}`;
                  return `<span><b>${lbl}</b>: ${c} (${pct}%)</span>`;
                })
                .join('')}</div>`
            : '<small>Tekan salah satu tombol lempar untuk membandingkan frekuensi relatif dengan peluang teoretis.</small>'
        }
      </div>`;
    }
    if (labId === 'smp-aljabar') {
      const mode = extra.ineqMode || '=';
      return `<div class="lb210Extra">
        <h4>${ico('calculator', 17)} Mode Persamaan &amp; Pertidaksamaan</h4>
        <div class="lb210ChipRow">
          <button type="button" class="lb210MiniBtn ${mode === '=' ? 'on' : ''}" data-exset="ineqMode:=">Persamaan (=)</button>
          <button type="button" class="lb210MiniBtn ${mode === '≤' ? 'on' : ''}" data-exset="ineqMode:≤">Pertidaksamaan (≤)</button>
          <button type="button" class="lb210MiniBtn ${mode === '≥' ? 'on' : ''}" data-exset="ineqMode:≥">Pertidaksamaan (≥)</button>
          <button type="button" class="lb210MiniBtn ${mode === 'neg' ? 'on' : ''}" data-exset="ineqMode:neg">Pembagi Negatif (balik tanda)</button>
        </div>
      </div>`;
    }
    if (labId === 'smp-bunyi') {
      const spd = Number(extra.mediumSpeed) || 340;
      return `<div class="lb210Extra">
        <h4>${ico('waves', 17)} Medium Rambat Bunyi</h4>
        <div class="lb210ChipRow">
          <button type="button" class="lb210MiniBtn ${spd === 340 ? 'on' : ''}" data-exset="mediumSpeed:340">Udara (340 m/s)</button>
          <button type="button" class="lb210MiniBtn ${spd === 1500 ? 'on' : ''}" data-exset="mediumSpeed:1500">Air (1.500 m/s)</button>
          <button type="button" class="lb210MiniBtn ${spd === 5000 ? 'on' : ''}" data-exset="mediumSpeed:5000">Baja (5.000 m/s)</button>
        </div>
      </div>`;
    }
    if (labId === 'sd-wujud') {
      return `<div class="lb210Extra">
        <h4>${ico('flask-conical', 17)} Kalkulator Kalor Air (Materi Lanjutan SMP)</h4>
        <div class="lb210ExtraRow">
          <label>Massa air (g) <input type="number" min="50" max="2000" step="50" value="${extra.massG || 200}" data-ex="massG"></label>
          <label>Kenaikan suhu ΔT (°C) <input type="number" min="1" max="100" value="${extra.deltaT || 20}" data-ex="deltaT"></label>
        </div>
      </div>`;
    }
    return '';
  }

  function mountLabStudio210(container, canonicalId, opts = {}) {
    if (!hasVisual210()) return null;
    const lab = D().getCatalogLab210?.(canonicalId);
    if (!lab) return null;

    const cleanupBucket = opts.cleanupBucket || activeCleanups210;
    const challenges = D().LAB_CHALLENGES_210?.[canonicalId] || [];
    const soundEnabled = typeof settings === 'function' ? settings().sound !== false && !settings().focus : false;
    const quality = typeof settings === 'function' && settings().lite ? 'low' : 'high';
    let hideAnswer = Boolean(opts.hideAnswer);
    let mode = hideAnswer ? 'free' : opts.initialMode || 'free'; // 'free' | 'challenge'
    let chIdx = 0;
    let predicted = {}; // { [chId]: chosenOption }
    let acted = false; // Hanya true setelah pengguna benar-benar mengubah parameter / melakukan aksi eksperimen
    const touchedKeys = new Set();
    let snapA = null;
    let snapB = null;
    let lastNotice = '';
    const extra = {
      caseIdx: canonicalId === 'smp-forensik-detektif' ? Math.floor(Math.random() * (D().FORENSIC_CASES_210?.length || 1)) : 0,
      forensicChecks: {},
      forensicSolved: false,
      forensicMsg: '',
      savedDrops: [],
      trialCounts: {},
      totalTrials: 0,
      lastGravHeight: null,
    };

    // Pisahkan wadah visual (.lab210StageHost) dari wadah logika (.lab210LogicHost)
    container.innerHTML = `<div class="lb210Shell ${hideAnswer ? 'lb210HideAnswer' : ''}">
      <div class="lb210StageHost"></div>
      <div class="lb210LogicHost"></div>
    </div>`;
    const shellEl = $('.lb210Shell', container);
    const stageHost = $('.lb210StageHost', container);
    const logicHost = $('.lb210LogicHost', container);

    const syncHiddenStageControls = () => {
      if (!stageHost) return;
      if (shellEl) shellEl.classList.toggle('lb210HideAnswer', hideAnswer);
      stageHost.querySelectorAll('[data-act="compare"], [data-act="note"]').forEach((btn) => {
        btn.hidden = hideAnswer;
        btn.disabled = hideAnswer;
        if (hideAnswer) btn.setAttribute('aria-hidden', 'true');
        else btn.removeAttribute('aria-hidden');
      });
    };

    const view = API().mount(stageHost, canonicalId, {
      linkedControls: true,
      asset: assetPath,
      state: opts.initialState || {},
      muted: !soundEnabled || Boolean(opts.muted),
      hideAnswer,
      quality,
      onChange: (st, key) => {
        if (key && key !== 'reset' && key !== 'external') {
          acted = true;
          touchedKeys.add(key);
        }
        if (canonicalId === 'sd-gravitasi' && key === 'height' && extra.lastGravHeight !== st.height) {
          extra.lastGravHeight = st.height;
          extra.savedDrops = [];
        }
        if (key === 'reset') {
          acted = false;
          touchedKeys.clear();
          extra.forensicChecks = {};
          extra.forensicSolved = false;
          extra.forensicMsg = '';
        }
        renderLogic(st, key);
      },
      onAction: (actionName, st) => {
        if (actionName === 'run') {
          acted = true;
          touchedKeys.add('run');
        }
        if (actionName === 'reset') {
          acted = false;
          touchedKeys.clear();
          extra.forensicChecks = {};
          extra.forensicSolved = false;
          extra.forensicMsg = '';
        }
        if (canonicalId === 'smp-ohm' && st.circuitMode) {
          extra.circuitMode = st.circuitMode;
          extra.r2 = st.r2;
        }
        if (actionName === 'compare') {
          if (hideAnswer) {
            snapA = null;
            snapB = null;
            lastNotice = 'Perbandingan hasil disembunyikan sementara sampai kamu mencoba menjawab soal misi.';
            view.feedback(false, lastNotice);
            renderLogic(st, actionName);
            return;
          }
          const comp = D().computeLab210(canonicalId, st, extra);
          if (!snapA || (snapA && snapB)) {
            snapA = { state: { ...st }, metrics: comp.metrics.slice(0, 2) };
            snapB = null;
            lastNotice = 'Snapshot A disimpan. Ubah parameter lalu tekan Bandingkan lagi untuk Snapshot B.';
          } else {
            snapB = { state: { ...st }, metrics: comp.metrics.slice(0, 2) };
            lastNotice = 'Perbandingan Snapshot A dan Snapshot B siap diamati di bawah.';
          }
          view.feedback(true, lastNotice);
        }
        if (actionName === 'note') {
          if (hideAnswer) {
            lastNotice = 'Penyimpanan catatan hasil disembunyikan sementara sampai kamu mencoba menjawab soal misi.';
            view.feedback(false, lastNotice);
            renderLogic(st, actionName);
            return;
          }
          const comp = D().computeLab210(canonicalId, st, extra);
          const entry = addLabNote210(canonicalId, st, comp, '');
          if (entry) {
            lastNotice = `Tersimpan di Buku Catatan Ilmuwan (${entry.date}).`;
            view.feedback(true, lastNotice);
          }
        }
        renderLogic(st, actionName);
      },
    });
    syncHiddenStageControls();

    const initSnap = view.get();
    if (canonicalId === 'sd-gravitasi') extra.lastGravHeight = initSnap.height;

    const cleanup = () => {
      try {
        view.destroy();
      } catch {}
    };
    cleanupBucket.add(cleanup);

    function renderLogic(st, lastKey = '') {
      syncHiddenStageControls();
      // The visual state is the common source for adapter controls and saved snapshots.
      if (canonicalId === 'smp-ohm' && st.circuitMode) {
        extra.circuitMode = st.circuitMode;
        extra.r2 = st.r2;
      }
      if (canonicalId === 'smp-denah') {
        extra.customScale = st.scale;
        extra.wallHeight = st.wallHeight;
      }
      if (canonicalId === 'smp-ruang') {
        extra.prismBaseMode = st.prismBaseMode;
        extra.triHeight = st.triHeight;
      }
      if (hideAnswer) {
        mode = 'free';
        snapA = null;
        snapB = null;
      }
      const store = readLabStore210();
      const doneSet = new Set(store.done[canonicalId] || []);
      const computed = hideAnswer ? { metrics: [], steps: [], notes: [] } : D().computeLab210(canonicalId, st, extra);
      const curCh = challenges[chIdx] || null;
      let challengeFeedback = '';

      if (!hideAnswer && mode === 'challenge' && curCh) {
        const hasPred = Boolean(predicted[curCh.id]);
        if (acted && curCh.check(st, extra, { acted, lastKey, touchedKeys })) {
          const rec = recordLabChallengeSuccess210(canonicalId, curCh.id);
          doneSet.add(curCh.id);
          const bonusTxt = rec.bonusGranted ? ' (+1 bintang bonus lab pertama!)' : '';
          const dailyTxt = rec.dailyEarned ? ' · Eksplorasi Misi Harian tercentang!' : '';
          challengeFeedback = `<div class="lb210Banner ok"><b>${ico('circle-check', 18)} Tantangan berhasil!${esc(bonusTxt)}${esc(dailyTxt)}</b><p>${esc(curCh.explain)}</p></div>`;
          view.feedback(true, 'Tantangan berhasil! ' + curCh.title);
          if (rec.newlySolved && typeof burst === 'function') burst(logicHost);
        } else if (acted) {
          let customHint = curCh.hint;
          if (canonicalId === 'smp-ohm' && extra.circuitMode && extra.circuitMode !== 'tunggal') {
            const ohmCur = D().computeOhm210 ? D().computeOhm210(st, extra) : computed;
            const modeLbl = extra.circuitMode === 'seri' ? 'Seri' : 'Paralel';
            customHint = `Rangkaian ${modeLbl} menghasilkan arus ${ohmCur.iRat?.sign || '='} ${ohmCur.iRat?.text || ohmCur.I} A. Pilih Tunggal untuk mengerjakan tantangan ini.`;
          }
          challengeFeedback = `<div class="lb210Banner try"><b>${ico('lightbulb', 18)} Belum tepat — coba lagi!</b><p>${esc(customHint)}</p></div>`;
        } else if (hasPred) {
          const predOk = predicted[curCh.id] === curCh.prediction.expected;
          challengeFeedback = `<div class="lb210Banner info"><b>Prediksimu tercatat: ${esc(predicted[curCh.id])}</b><p>${predOk ? 'Tebakanmu sejalan dengan konsep ilmiah. Sekarang buktikan langsung pada alat percobaan di atas!' : 'Menarik! Sekarang lakukan percobaan nyata di atas untuk menguji prediksimu.'}</p></div>`;
        }
      }

      const compareHtml =
        hideAnswer
          ? ''
          : snapA && snapB
          ? `<div class="lb210Compare">
              <div class="row"><h4>${ico('sparkles', 17)} Perbandingan 2 Snapshot</h4><button type="button" class="textBtn" data-clear-cmp>Tutup</button></div>
              <div class="lb210CmpGrid">
                <div><b>Snapshot A</b><small>${esc(lab.fields.filter((f) => snapA.state[f.key] !== snapB.state[f.key]).map((f) => `${f.label}: ${snapA.state[f.key]}`).join(' · ') || 'Parameter sama')}</small><p>${esc(snapA.metrics.map((m) => `${m.label}: ${m.value}`).join(' · '))}</p></div>
                <div><b>Snapshot B</b><small>${esc(lab.fields.filter((f) => snapA.state[f.key] !== snapB.state[f.key]).map((f) => `${f.label}: ${snapB.state[f.key]}`).join(' · ') || 'Parameter sama')}</small><p>${esc(snapB.metrics.map((m) => `${m.label}: ${m.value}`).join(' · '))}</p></div>
              </div>
            </div>`
          : snapA
            ? `<p class="lb210SnapNote">Snapshot A tersimpan. Ubah parameter lalu tekan <b>Bandingkan</b> untuk melihat perbandingan.</p>`
            : '';

      const challengeHtml =
        !hideAnswer && mode === 'challenge' && curCh
          ? `<section class="lb210ChBox" aria-label="Tantangan Koko">
              <div class="lb210ChTabs">${challenges
                .map(
                  (c, idx) =>
                    `<button type="button" class="lb210ChTab ${idx === chIdx ? 'on' : ''} ${doneSet.has(c.id) ? 'done' : ''}" data-ch="${idx}">${doneSet.has(c.id) ? '✓ ' : ''}${idx + 1}. ${esc(c.title)}</button>`,
                )
                .join('')}</div>
              <div class="lb210ChBody">
                <p class="lb210ChPrompt"><strong>Tujuan:</strong> ${esc(curCh.prompt)}</p>
                <div class="lb210Pred">
                  <small><b>1. Tebak dulu (Prediksi):</b> ${esc(curCh.prediction.question)}</small>
                  <div class="lb210ChipRow">${curCh.prediction.options
                    .map(
                      (opt) =>
                        `<button type="button" class="lb210MiniBtn ${predicted[curCh.id] === opt ? 'on' : ''}" data-pred="${esc(opt)}">${esc(opt)}</button>`,
                    )
                    .join('')}</div>
                </div>
                <small class="lb210StepHint"><b>2. Coba &amp; Amati:</b> Ubah alat percobaan di atas sampai tujuan tercapai (mengulang tanpa hukuman).</small>
                ${challengeFeedback}
              </div>
            </section>`
          : '';

      const metricsHtml = hideAnswer
        ? `<div class="lb210HiddenNote">${ico('eye', 17)} Hasil hitungan, penjelasan, perbandingan, catatan, dan bantuan suara disembunyikan sementara sampai kamu mencoba menjawab soal misi. Kamu tetap bebas bereksperimen!</div>`
        : `<div class="lb210Metrics">${(computed.metrics || [])
            .map((m) => `<div class="lb210Metric"><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`)
            .join('')}</div>
           <details class="guide lb210Steps">
             <summary>${ico('lightbulb', 18)} Lihat Cara Menghitung &amp; Penjelasan ${ico('chevron-down', 18)}</summary>
             <ol>${(computed.steps || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
             ${(computed.notes || []).map((n) => `<p class="lb210NoteTxt">${esc(n)}</p>`).join('')}
           </details>`;

      const labNotes = hideAnswer ? [] : store.notes.filter((n) => n.labId === canonicalId).slice(0, 3);
      const extraHtml = hideAnswer ? '' : renderAdvancedControls210(canonicalId, extra, st);

      logicHost.innerHTML = `<div class="lb210Panel">
        <div class="lb210ModeBar">
          <div class="lb210ModeBtns" role="tablist" aria-label="Mode laboratorium">
            <button type="button" role="tab" aria-selected="${mode === 'free'}" class="${mode === 'free' ? 'on' : ''}" data-lmode="free">${ico('flask-conical', 16)} Eksperimen Bebas</button>
            ${
              hideAnswer
                ? ''
                : `<button type="button" role="tab" aria-selected="${mode === 'challenge'}" class="${mode === 'challenge' ? 'on' : ''}" data-lmode="challenge">${ico('trophy', 16)} Tantangan Koko (${doneSet.size}/${challenges.length})</button>`
            }
          </div>
          ${
            hideAnswer
              ? ''
              : `<div class="lb210UtilBtns">
                  ${!opts.muted && (window.KokoDevice || 'speechSynthesis' in window) ? `<button type="button" class="textBtn" id="lb210Speak">${ico('volume-2', 17)} Dengarkan Koko</button>` : ''}
                  <button type="button" class="textBtn" id="lb210QuickNote">${ico('file-text', 17)} Simpan kesimpulan</button>
                </div>`
          }
        </div>
        ${challengeHtml}
        ${metricsHtml}
        ${extraHtml}
        ${compareHtml}
        ${lastNotice ? `<p class="lb210Toast" role="status">${esc(lastNotice)}</p>` : ''}
        ${
          labNotes.length
            ? `<div class="lb210SavedNotes"><small><b>Catatan terakhir lab ini:</b></small>${labNotes
                .map((n) => `<p>${esc(n.date)} — ${esc(n.result)}${n.conclusion ? ` · “${esc(n.conclusion)}”` : ''}</p>`)
                .join('')}</div>`
            : ''
        }
      </div>`;

      // Bind mode tabs
      $$('[data-lmode]', logicHost).forEach((b) => {
        b.onclick = () => {
          if (hideAnswer) return;
          mode = b.dataset.lmode;
          acted = false;
          touchedKeys.clear();
          renderLogic(view.get(), 'mode');
        };
      });
      // Bind challenge selector & prediction
      $$('[data-ch]', logicHost).forEach((b) => {
        b.onclick = () => {
          if (hideAnswer) return;
          chIdx = Number(b.dataset.ch);
          acted = false;
          touchedKeys.clear();
          renderLogic(view.get(), 'ch');
        };
      });
      $$('[data-pred]', logicHost).forEach((b) => {
        b.onclick = () => {
          if (hideAnswer) return;
          if (curCh) predicted[curCh.id] = b.dataset.pred;
          renderLogic(view.get(), 'pred');
        };
      });
      // Bind clear compare
      const clr = $('[data-clear-cmp]', logicHost);
      if (clr) {
        clr.onclick = () => {
          snapA = null;
          snapB = null;
          lastNotice = '';
          renderLogic(view.get(), 'cmp');
        };
      }
      // Bind quick conclusion note
      const qn = $('#lb210QuickNote', logicHost);
      if (qn) {
        qn.onclick = () => {
          if (hideAnswer) return;
          const text = typeof prompt === 'function' ? prompt('Tulis kesimpulan singkat percobaanmu:', computed.steps?.[0] || '') : computed.steps?.[0] || '';
          if (text === null) return;
          const entry = addLabNote210(canonicalId, view.get(), computed, text);
          if (entry) {
            lastNotice = `Catatan disimpan (${entry.date}).`;
            renderLogic(view.get(), 'note');
          }
        };
      }
      // Bind narration
      const spk = $('#lb210Speak', logicHost);
      if (spk) {
        spk.onclick = () => {
          if (hideAnswer) return;
          const txt =
            canonicalId === 'sd-jam' && computed.timeInfo
              ? `${computed.timeInfo.idNatural}. In English: ${computed.timeInfo.enNatural}.`
              : `${lab.title}. ${(computed.metrics || []).map((m) => `${m.label}: ${m.value}`).join('. ')}.`;
          if (typeof narrate200 === 'function') narrate200(txt, null, 0.96, { role: 'question', pitch: 1.0 });
          else if (typeof speak === 'function') speak(txt);
        };
      }
      // Bind advanced controls
      $$('[data-exset]', logicHost).forEach((b) => {
        b.onclick = () => {
          const [k, v] = b.dataset.exset.split(':');
          if (k === 'prismBaseMode') view.set({ prismBaseMode: v });
          extra[k] = /^\d+(\.\d+)?$/.test(v) ? Number(v) : v;
          acted = true;
          renderLogic(view.get(), 'extra');
        };
      });
      $$('[data-ex]', logicHost).forEach((inp) => {
        inp.onchange = () => {
          const k = inp.dataset.ex;
          if (k === 'triHeight' || k === 'wallHeight') view.set({ [k]: Number(inp.value) });
          if (k === 'durH' || k === 'durM') {
            extra.durationTarget = {
              h: Number($('[data-ex="durH"]', logicHost)?.value || 0),
              m: Number($('[data-ex="durM"]', logicHost)?.value || 0),
            };
          } else {
            extra[k] = Number(inp.value);
          }
          acted = true;
          renderLogic(view.get(), 'extra');
        };
      });
      $$('[data-stepmin]', logicHost).forEach((b) => {
        b.onclick = () => {
          const cur = view.get();
          const delta = Number(b.dataset.stepmin) || 0;
          const total = ((cur.hour * 60 + cur.minute + delta) % 1440 + 1440) % 1440;
          acted = true;
          view.set({ hour: Math.floor(total / 60), minute: total % 60 });
          renderLogic(view.get(), 'minute');
        };
      });
      $$('[data-denah-scale]', logicHost).forEach((b) => {
        b.onclick = () => {
          const sc = Number(b.dataset.denahScale);
          extra.customScale = sc;
          acted = true;
          view.set({ scale: sc });
          renderLogic(view.get(), 'scale');
        };
      });
      const exBtn = $('[data-exbtn]', logicHost);
      $$('[data-exbtn]', logicHost).forEach((b) => {
        b.onclick = () => {
          const act = b.dataset.exbtn;
          if (act === 'durCalc') {
            extra.durationTarget = {
              h: Number($('[data-ex="durH"]', logicHost)?.value || 0),
              m: Number($('[data-ex="durM"]', logicHost)?.value || 0),
            };
            acted = true;
            renderLogic(view.get(), 'dur');
          } else if (act === 'saveDrop') {
            const cur = view.get();
            const c = D().computeLab210('sd-gravitasi', cur, extra);
            const row = `h=${cur.height} m → Bumi ${D().fmtNum210(c.worlds[0].tFall, 2)} s · Mars ${D().fmtNum210(c.worlds[2].tFall, 2)} s · Bulan ${D().fmtNum210(c.worlds[1].tFall, 2)} s`;
            extra.savedDrops = [row, ...(extra.savedDrops || [])].slice(0, 4);
            acted = true;
            renderLogic(cur, 'drop');
          } else if (act === 'nextCase') {
            const cases = D().FORENSIC_CASES_210 || [];
            extra.caseIdx = ((extra.caseIdx || 0) + 1) % cases.length;
            extra.forensicChecks = {};
            extra.forensicSolved = false;
            extra.forensicMsg = 'Kasus baru dimuat. Periksa semua 4 bukti secara langsung.';
            renderLogic(view.get(), 'case');
          } else if (act === 'recordClue') {
            const cur = view.get();
            const curCase = D().FORENSIC_CASES_210[extra.caseIdx || 0];
            let matched = false;
            if (cur.clue === 'Massa') matched = Math.abs(cur.mass - curCase.mass) <= 2;
            else if (cur.clue === 'Volume') matched = Math.abs(cur.volume - curCase.volume) <= 2;
            else if (cur.clue === 'Noda') matched = Math.abs(cur.ph - curCase.ph) <= 0.5;
            else if (cur.clue === 'Waktu') matched = cur.hour === curCase.hour && Math.abs(cur.minute - curCase.minute) <= 2;
            if (matched) {
              extra.forensicChecks[cur.clue] = true;
              view.feedback(true, 'Bukti ' + cur.clue + ' tercatat!');
              extra.forensicMsg = `Bukti ${cur.clue} sesuai dengan laporan TKP!`;
              acted = true;
            } else {
              extra.forensicMsg = `Nilai ${cur.clue} belum cocok dengan petunjuk TKP. Sesuaikan penggeser lalu catat lagi.`;
            }
            renderLogic(cur, 'clue');
          }
        };
      });
      $$('[data-suspect]', logicHost).forEach((b) => {
        b.onclick = () => {
          const curCase = D().FORENSIC_CASES_210[extra.caseIdx || 0];
          acted = true;
          if (b.dataset.suspect === curCase.answer) {
            extra.forensicSolved = true;
            extra.forensicMsg = `Tepat! Berkas ${curCase.answer} cocok dengan seluruh bukti (${curCase.material}, ${curCase.acidKind}, ${String(curCase.hour).padStart(2, '0')}.${String(curCase.minute).padStart(2, '0')}).`;
          } else {
            extra.forensicMsg = `Berkas ${b.dataset.suspect} dapat dieliminasi karena tidak cocok dengan semua bukti.`;
          }
          renderLogic(view.get(), 'suspect');
        };
      });
      $$('[data-roll]', logicHost).forEach((b) => {
        b.onclick = () => {
          const n = Number(b.dataset.roll);
          const cur = view.get();
          if (n === 0) {
            extra.trialCounts = {};
            extra.totalTrials = 0;
          } else {
            const sides = cur.kind === 'Koin' ? 2 : 6;
            let lastFace = 1;
            for (let k = 0; k < n; k++) {
              lastFace = 1 + Math.floor(Math.random() * sides);
              extra.trialCounts[lastFace] = (extra.trialCounts[lastFace] || 0) + 1;
            }
            extra.totalTrials = (extra.totalTrials || 0) + n;
            acted = true;
            view.set({ face: lastFace });
          }
          renderLogic(view.get(), 'roll');
        };
      });
    }

    renderLogic(initSnap, 'init');
    return {
      view,
      destroy: cleanup,
      revealAnswer() {
        hideAnswer = false;
        syncHiddenStageControls();
        renderLogic(view.get(), 'reveal');
      },
    };
  }

  // Sanitasi parameter awal mini-lab sebelum siswa mencoba menjawab soal (jalur angka, nama objek, dan waktu).
  function sanitizeHiddenState210(lab, rawParams = {}, questionText = '') {
    const safeState = { ...(rawParams || {}) };
    if (!lab) return safeState;
    const qLower = String(questionText || '').toLowerCase();

    // 1. Jalur angka: ganti nilai langsung dengan nilai analog aman agar tidak membocorkan jawaban
    if (lab.id === 'smp-aljabar' && safeState.x !== undefined) safeState.x = 0;
    if (lab.id === 'smp-suhu' && safeState.temp !== undefined) {
      safeState.temp = safeState.temp === 20 ? 15 : 20;
    }
    if (lab.id === 'smp-tuas') {
      const check = D().computeLab210?.('smp-tuas', { ...lab.defaults, ...safeState });
      if (check?.balanced) safeState.force = safeState.force === 1 ? 2 : 1;
    }
    if (lab.id === 'smp-ohm' && safeState.voltage !== undefined && safeState.resistance !== undefined) {
      safeState.resistance = safeState.resistance === 15 ? 10 : 15;
    }

    // 2. Jalur nama objek: jangan pra-pilih objek/organ/daerah/planet/tahap yang menjadi jawaban soal
    const objectKeyByLab = {
      'sd-indra': 'sense',
      'sd-budaya': 'region',
      'sd-peta': 'region',
      'sd-cerna': 'step',
      'sd-air': 'stage',
      'sd-surya': 'planet',
      'sd-wujud': 'phase',
      'sd-sehat': 'step',
      'paud-magnet': 'item',
    };
    const objKey = objectKeyByLab[lab.id];
    if (objKey) {
      const field = lab.fields?.find((f) => f.key === objKey);
      const opts = field?.options || [];
      if (opts.length) {
        const currentVal = safeState[objKey];
        // Pilih opsi netral pertama yang tidak sama dengan pra-pilihan jawaban dan tidak disebut sebagai target tunggal
        const neutral =
          opts.find((opt) => opt !== currentVal && !qLower.includes(String(opt).toLowerCase())) ||
          opts.find((opt) => opt !== currentVal) ||
          opts[0];
        safeState[objKey] = neutral;
      } else {
        delete safeState[objKey];
      }
    }

    // 3. Jalur waktu: gunakan jam analog netral yang tidak langsung mengunci ke jam target soal
    if (lab.id === 'sd-jam') {
      safeState.hour = safeState.hour === 9 && safeState.minute === 0 ? 3 : 9;
      safeState.minute = 0;
    } else if (lab.id === 'paud-jam') {
      safeState.hour = safeState.hour === 9 ? 3 : 9;
    }

    return safeState;
  }

  function mountLabPage210(rawId) {
    if (!hasVisual210()) return false;
    const resolved = D().resolveLabAlias210?.(rawId, '');
    if (resolved?.ambiguous) {
      mountAmbiguousPicker210(resolved.ambiguous);
      return true;
    }
    if (!resolved?.canonical) return false;
    destroyActiveLabs210();
    const lab = D().getCatalogLab210(resolved.canonical);
    const store = readLabStore210();
    store.recent = lab.id;
    writeLabStore210(store);
    const lvlNames = { paud: 'PAUD & TK', sd: 'SD Kelas 1–6', smp: 'SMP Kelas 7–9' };
    page(
      lab.title,
      `${lvlNames[lab.level] || lab.level} · ${lab.category} · ${lab.description}`,
      `<article class="sheet lab lb210PageWrap" id="lab-${esc(lab.id)}"></article>
      <div class="actions">${link('lab', 'Pilih percobaan lain', 'flask-conical', 'soft')}</div>`,
      back('lab', 'Semua lab'),
      'labSingle',
    );
    mountLabStudio210($(`#lab-${lab.id}`), lab.id, { hideAnswer: false });
    return true;
  }

  // =========================================================================
  // 4. MINI-LAB DI DALAM MISI / SOAL (tidak mengubah state/skor/timer/fokus soal!)
  // =========================================================================
  function openMiniLab210(matchInfo, questionText, opts = {}) {
    if (!hasVisual210()) return false;
    const canonicalId = matchInfo?.id || D().resolveLabAlias210?.(matchInfo?.labId || matchInfo, questionText)?.canonical;
    const lab = D().getCatalogLab210?.(canonicalId);
    if (!lab) return false;
    if (typeof stopVoice === 'function') stopVoice();

    const opener = document.activeElement;
    const d = document.createElement('dialog');
    d.id = 'mini200';
    d.className = 'lb210MiniDlg';
    d.setAttribute('aria-labelledby', 'miniTitle200');
    d.innerHTML = `<header><button class="btn primary" type="button" autofocus>${ico('chevron-left', 17)} Kembali ke Misi</button></header>
      <div class="miniIn200">
        <h2 id="miniTitle200">${esc(lab.title)}</h2>
        <p>${esc(questionText || '')}</p>
        <article class="lab lb210MiniStage"></article>
      </div>`;
    document.body.append(d);
    d.showModal();

    const hideAnswer = opts.attempted ? false : matchInfo?.hideAnswerUntilAttempt !== false;
    // Saat jawaban belum dicoba, sanitasi parameter awal (angka analog, objek netral, waktu netral)
    const safeState = hideAnswer
      ? sanitizeHiddenState210(lab, matchInfo?.parameters || {}, questionText)
      : { ...(matchInfo?.parameters || {}) };

    const miniBucket = new Set();
    const ctrl = mountLabStudio210($('.lb210MiniStage', d), lab.id, {
      initialState: safeState,
      hideAnswer,
      cleanupBucket: miniBucket,
    });
    const closeAll = () => {
      destroySet210(miniBucket);
      if (typeof stopVoice === 'function') stopVoice();
      d.remove();
      if (opener && opener.isConnected && typeof opener.focus === 'function') {
        try {
          opener.focus({ preventScroll: true });
        } catch {}
      }
    };
    $('header button', d).onclick = () => d.close();
    d.oncancel = () => {
      destroySet210(miniBucket);
    };
    d.onclose = closeAll;
    return ctrl || true;
  }

  // Tab "Coba lab" di halaman materi bab (learn.js lesson())
  function mountLabInLesson210(container, legacySlug, grade) {
    if (!hasVisual210()) return false;
    destroyLessonLabs210();
    const resolved = D().resolveLabAlias210?.(legacySlug, '');
    if (!resolved?.canonical) return false;
    const initState = resolved.canonical === 'sd-nilai' ? { number: grade === 2 ? 35 : 235 } : {};
    mountLabStudio210(container, resolved.canonical, {
      initialState: initState,
      hideAnswer: false,
      cleanupBucket: lessonCleanups210,
    });
    return true;
  }

  // =========================================================================
  // 5. KARTU AKTIVITAS BERANDA (KokoLab210.home + deskripsi dinamis)
  // =========================================================================
  function bindHomeActivities210() {
    destroySet210(homeCleanups210);
    if (typeof API()?.home !== 'function') return;
    const n = typeof selectedGrade === 'function' ? selectedGrade() : 3;
    const lookName = typeof wallet === 'function' ? wallet().active?.name || 'Astronot Koko' : 'Astronot Koko';
    const petName = typeof wallet === 'function' ? wallet().active?.pet || 'Piko' : 'Piko';
    const gLabel = typeof label === 'function' ? label(n) : 'Kelas ' + n;
    const infoByHref = {
      '#/kuis': ['Kuis Cepat', `Latihan 5 soal acak sesuai ${gLabel} dengan pembahasan langsung.`],
      '#/lab': ['Laboratorium Koko', `45 lab interaktif (8 PAUD/TK, 22 SD, 15 SMP) + Arena Permainan Koko.`],
      '#/ujian': ['Latihan Ujian', `STS, SAS, dan TKA (${gLabel}) mode sunyi tanpa suara soal.`],
      '#/irama': ['Ikuti Irama', `Latih ketukan musik Koko dengan tempo normal atau lambat.`],
      '#/audio-latih': ['Latihan Dunia', `Kostum aktif: ${lookName} ditemani ${petName} — 48 soal audio & peta.`],
    };
    $$('.homeBody .activities > a').forEach((card) => {
      const href = card.getAttribute('href');
      const spec = infoByHref[href];
      if (!spec) return;
      const wrap = document.createElement('div');
      wrap.className = 'lb210HomeWrap';
      card.before(wrap);
      wrap.append(card);
      const off = API().home(card, spec[0], spec[1]);
      homeCleanups210.add(() => {
        try {
          off();
        } catch {}
      });
    });
  }

  globalThis.KokoLabLogic210 = {
    LAB_STORE_KEY_210,
    MAX_LAB_BONUS_210,
    isValidLabId210,
    isValidChallengeId210,
    validateLabStoreImport210,
    sanitizeHiddenState210,
    readLabStore210,
    writeLabStore210,
    normalizeLabStore210,
    mergeLabStore210,
    labBonusCount210,
    recordLabChallengeSuccess210,
    evaluateScientistBadges210,
    addLabNote210,
    deleteLabNote210,
    summarizeLabsForReport210,
    resolveQuestionLab210,
    destroyActiveLabs210,
    destroyLessonLabs210,
    mountLabGallery210,
    mountLabPage210,
    mountLabStudio210,
    openMiniLab210,
    mountLabInLesson210,
    bindHomeActivities210,
  };
})();
