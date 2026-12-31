// Dashboard Orang Tua (v1.15.0) & Ekspor Rapor PDF A4 (PDF mandiri offline + Cetak sistem).
import { read, prog, profile, label, esc, assetPath } from './ui.js';
import { ico } from './icons.js';
import { wallet, looks } from './wallet.js';
import { evaluateBadges, relicState, dailyState } from './daily.js';
import { NEW_WORLDS } from './koko_data.js';

const APP_VERSION_REPORT = '2.0.0-rc1';

function safeSlug(text, fallback) {
  const cleaned = String(text || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned.slice(0, 40) || fallback;
}

function localIsoDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function buildReportFilename(rep) {
  const nama = safeSlug(rep?.profile?.nama, 'Anak');
  const kelas = safeSlug(rep?.profile?.kelasLabel, 'Kelas');
  const tanggal = rep?.generatedIso || localIsoDate();
  return `Rapor-Bintang-Kelas-${nama}-${kelas}-${tanggal}.pdf`;
}

export function buildParentReportData() {
  const p = profile();
  const kelas = Number.isInteger(p.kelas) ? p.kelas : 3;
  const scores = prog();
  const coach = read('bk_coach_v1', []);
  const w = wallet();
  const badges = evaluateBadges();
  const relics = relicState();
  const daily = dailyState();
  const finals = read('bk_finals_v1', {});

  const entries = Object.entries(scores).filter(([, r]) => r && Number(r.total) > 0);
  const entriesStars = entries.reduce((sum, [, r]) => sum + Math.max(0, Math.min(3, Math.trunc(Number(r.stars || 0)))), 0);
  // Bintang rapor tidak pernah berkurang akibat pembelian kostum.
  const reportStars = Math.max(entriesStars, w.lifetime || 0);

  const recordedQuestions = entries.reduce((sum, [, r]) => sum + Math.max(0, Math.trunc(Number(r.total || 0))), 0);
  const totalTries = coach.reduce((sum, r) => sum + (Number(r.tries) || 0), 0);
  const totalCorrect = coach.reduce((sum, r) => sum + (Number(r.correct) || 0), 0);
  const totalMistakes = coach.reduce((sum, r) => sum + (Number(r.mistakes) || 0), 0);
  const totalAnswered = recordedQuestions > 0 ? recordedQuestions : totalTries;
  const firstTryRate = totalTries > 0 ? Math.round((totalCorrect / totalTries) * 100) + '%' : 'Belum ada data';
  const assistedCount = coach.filter((r) => (Number(r.mistakes) || 0) > 0 && (Number(r.correct) || 0) > 0).length;

  const mastered = [];
  const needsWork = [];
  for (const r of coach) {
    const tries = Number(r.tries) || 0;
    const correct = Number(r.correct) || 0;
    const mistakes = Number(r.mistakes) || 0;
    const ratio = tries ? correct / tries : 0;
    if (tries >= 2 && ratio >= 0.8 && mistakes === 0) mastered.push(r.title);
    else if (mistakes > 0 || (tries > 0 && ratio < 0.6)) needsWork.push(r.title);
  }

  const subjectMap = {};
  for (const [k, r] of entries) {
    const lk = k.toLowerCase();
    const subj =
      lk.includes('matematika') || lk.includes('angka')
        ? 'Matematika'
        : /(?:^|[-_])(ipas|ipa|sains)(?:[-_]|$)/.test(lk)
          ? 'IPAS / Sains'
          : lk.includes('bahasa-indonesia') || lk.includes('kata')
            ? 'Bahasa Indonesia'
            : lk.includes('bahasa-inggris') || lk.includes('explorer')
              ? 'Bahasa Inggris'
              : lk.includes('pendidikan-pancasila') || lk.includes('harmoni')
                ? 'Pendidikan Pancasila'
                : 'Umum / Ujian';
    if (!subjectMap[subj]) subjectMap[subj] = { count: 0, stars: 0, benar: 0, total: 0 };
    subjectMap[subj].count++;
    subjectMap[subj].stars += Number(r.stars || 0);
    subjectMap[subj].benar += Number(r.benar || 0);
    subjectMap[subj].total += Number(r.total || 0);
  }

  const worldProgress = looks.map((l) => {
    const newW = NEW_WORLDS.find((x) => x.id === l.id);
    const relicsInWorld = newW ? newW.stops.filter((s) => !!relics[s.latihan]).length : null;
    const owned = Object.hasOwn(w.bought, l.id);
    let stopsDone = 0;
    if (typeof chapterState === 'function') {
      try {
        stopsDone = chapterState(l.id, kelas).count;
      } catch {
        stopsDone = 0;
      }
    } else {
      const stopIds = ['angka', 'kata', 'explorer', 'sains', 'harmoni'];
      stopsDone = stopIds.filter((s) => !!(w.best[`G-v19-${l.id}-${s}-${kelas}`])).length;
    }
    const medal = !!finals[`${l.id}-${kelas}`];
    return {
      id: l.id,
      name: l.world,
      costume: l.name,
      owned,
      stopsDone,
      medal,
      relics: relicsInWorld,
    };
  });

  const medalTotal = worldProgress.filter((x) => x.medal).length;
  const badgeTotal = badges.filter((b) => b.unlocked).length;
  const relicKeys = Object.keys(relics).filter((k) => k.startsWith('BK-JELAJAH-'));
  const relicTotal = relicKeys.length;
  const relicNames = NEW_WORLDS.flatMap((nw) =>
    nw.stops.filter((s) => !!relics[s.latihan]).map((s) => s.temuan || s.title),
  );

  const history = entries
    .sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0))
    .map(([key, r]) => ({
      key,
      title: r.title || key,
      benar: Number(r.benar || 0),
      total: Number(r.total || 0),
      stars: Number(r.stars || 0),
      ts: Number(r.ts || 0),
    }));

  const recommendations = needsWork.length
    ? [...new Set(needsWork)].slice(0, 3).map((t) => `Ulangi topik "${t}" bersama Koko dengan mode Santai.`)
    : entries.length === 0
      ? ['Mulai dari 1 tujuan pertama di Galaksi Ungu agar progres dan rekomendasi mulai tercatat.']
      : ['Lanjutkan petualangan ke dunia berikutnya untuk membuka misi akhir, medali, dan cerita Koko.'];

  const homeActivities = [
    'Hitung benda nyata di rumah (buah, alat tulis, atau langkah kaki) lalu hubungkan dengan soal Koko.',
    'Minta anak menceritakan kembali satu bab cerita atau misi belajar dalam 2–3 kalimat.',
    'Diskusikan contoh kerja sama atau berbagi giliran setelah menyelesaikan misi Harmoni.',
  ];

  const now = new Date();
  return {
    appName: 'Bintang Kelas',
    appSubtitle: 'Petualangan Belajar bersama Koko',
    appVersion: APP_VERSION_REPORT,
    title: 'Rapor Belajar Anak',
    generatedAt: now.toLocaleDateString('id-ID', { dateStyle: 'full' }),
    generatedIso: localIsoDate(now),
    profile: { nama: p.nama || 'Penjelajah', kelas, kelasLabel: label(kelas) },
    summary: {
      uniqueActivities: entries.length,
      totalAnswered,
      totalStars: reportStars,
      balance: w.balance,
      spent: w.spent,
      lifetime: w.lifetime,
      totalTries,
      totalCorrect,
      assistedCount,
      totalMistakes,
      firstTryRate,
    },
    mastered: [...new Set(mastered)],
    needsWork: [...new Set(needsWork)],
    subjects: subjectMap,
    worlds: worldProgress,
    worldCount: looks.length,
    findCount: totalFinds200(),
    medalTotal,
    badges,
    badgeTotal,
    dailyCount: Math.min(3, daily.done.length),
    relicTotal,
    relicNames,
    labSummary:
      typeof globalThis.KokoLabLogic210?.summarizeLabsForReport210 === 'function'
        ? globalThis.KokoLabLogic210.summarizeLabsForReport210()
        : null,
    history,
    recommendations,
    homeActivities,
  };
}

// ============================================================================
// Generator PDF 1.4 A4 Mandiri (Offline, Tanpa Ketergantungan Server / Library)
// Digunakan oleh jalur Simpan PDF Web, iOS, dan pengujian otomatis.
// ============================================================================
function pdfAscii(text) {
  return String(text ?? '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/\u2022/g, '-')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2260/g, '!=')
    .replace(/\u00D7/g, 'x')
    .replace(/\u2605/g, '*')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pdfEscape(str) {
  return pdfAscii(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapPdfLines(text, maxChars) {
  const clean = pdfAscii(text);
  if (!clean) return ['-'];
  const words = clean.split(' ');
  const lines = [];
  let cur = '';
  const limit = Math.max(8, Math.floor(maxChars));
  for (const w of words) {
    if (w.length > limit) {
      if (cur) {
        lines.push(cur);
        cur = '';
      }
      for (let i = 0; i < w.length; i += limit) {
        lines.push(w.slice(i, i + limit));
      }
      continue;
    }
    const next = cur ? cur + ' ' + w : w;
    if (next.length <= limit) cur = next;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : ['-'];
}

export function buildStandalonePdfBytes(rep) {
  const W = 595;
  const H = 842;
  const MX = 36;
  const MT = 42;
  const MB = 46;
  const CW = W - MX * 2;
  const pages = [];
  let cmds = [];
  let y = H - MT; // PDF origin is bottom-left; y decreases downward

  const pushRect = (x, topY, w, h, fillRgb, strokeRgb) => {
    const bottomY = topY - h;
    if (fillRgb) cmds.push(`${fillRgb} rg ${x.toFixed(1)} ${bottomY.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
    if (strokeRgb)
      cmds.push(
        `0.7 w ${strokeRgb} RG ${x.toFixed(1)} ${bottomY.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re S`,
      );
  };
  const pushLine = (x1, y1, x2, y2, rgb = '0.78 0.82 0.90', lw = 0.7) => {
    cmds.push(`${lw} w ${rgb} RG ${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S`);
  };
  const pushText = (x, baselineY, txt, font = 'F1', size = 9.5, rgb = '0.10 0.13 0.22') => {
    cmds.push(`BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(1)} ${baselineY.toFixed(1)} Tm (${pdfEscape(txt)}) Tj ET`);
  };

  const startPage = () => {
    if (cmds.length) pages.push(cmds);
    cmds = [];
    // White page background
    pushRect(0, H, W, H, '1 1 1', null);
    y = H - MT;
    if (pages.length > 0) {
      pushText(
        MX,
        y,
        `Bintang Kelas | Rapor Belajar: ${rep.profile.nama} (${rep.profile.kelasLabel})`,
        'F1',
        8.2,
        '0.35 0.40 0.52',
      );
      y -= 8;
      pushLine(MX, y, W - MX, y);
      y -= 14;
    }
  };

  const ensureSpace = (needed) => {
    if (y - needed < MB) startPage();
  };

  const drawSection = (title) => {
    ensureSpace(34);
    y -= 6;
    pushText(MX, y, title, 'F2', 11.2, '0.09 0.11 0.27');
    y -= 5;
    pushLine(MX, y, W - MX, y, '0.23 0.31 0.85', 1.1);
    y -= 12;
  };

  const drawParagraph = (labelTxt, bodyTxt) => {
    const full = labelTxt ? `${labelTxt} ${bodyTxt}` : bodyTxt;
    const lines = wrapPdfLines(full, 95);
    const lh = 13;
    for (const ln of lines) {
      ensureSpace(lh + 2);
      pushText(MX, y, ln, 'F1', 9.2, '0.12 0.15 0.23');
      y -= lh;
    }
    y -= 2;
  };

  const drawTable = (headers, ratios, rows) => {
    const colX = [];
    const colW = [];
    let cx = MX;
    for (let i = 0; i < headers.length; i++) {
      colX.push(cx);
      const w = CW * ratios[i];
      colW.push(w);
      cx += w;
    }
    const drawHead = () => {
      ensureSpace(24);
      pushRect(MX, y + 4, CW, 19, '0.93 0.95 0.99', '0.78 0.82 0.90');
      for (let i = 0; i < headers.length; i++) {
        pushText(colX[i] + 5, y - 9, headers[i], 'F2', 8.8, '0.09 0.11 0.27');
      }
      y -= 19;
    };
    drawHead();
    if (!rows.length) {
      ensureSpace(20);
      pushRect(MX, y + 4, CW, 18, null, '0.82 0.85 0.91');
      pushText(MX + 6, y - 9, 'Belum ada data tercatat.', 'F1', 8.6, '0.35 0.40 0.52');
      y -= 22;
      return;
    }
    for (let r = 0; r < rows.length; r++) {
      const cells = headers.map((_, c) => {
        const chars = Math.max(8, Math.floor((colW[c] - 10) / 4.9));
        return wrapPdfLines(rows[r][c] ?? '-', chars);
      });
      const maxLines = Math.max(...cells.map((cl) => cl.length));
      const rowH = maxLines * 11.5 + 7;
      if (y - rowH < MB) {
        startPage();
        drawHead();
      }
      if (r % 2 === 1) pushRect(MX, y + 4, CW, rowH, '0.97 0.98 1', null);
      pushLine(MX, y + 4 - rowH, W - MX, y + 4 - rowH, '0.85 0.88 0.93', 0.5);
      for (let c = 0; c < headers.length; c++) {
        for (let li = 0; li < cells[c].length; li++) {
          pushText(colX[c] + 5, y - 7 - li * 11.5, cells[c][li], 'F1', 8.6, '0.12 0.15 0.23');
        }
      }
      y -= rowH;
    }
    y -= 6;
  };

  startPage();

  // Header Banner
  const idLines = wrapPdfLines(`Nama Anak: ${rep.profile.nama}  |  Jenjang: ${rep.profile.kelasLabel}`, 84);
  const bannerH = 54 + idLines.length * 13;
  pushRect(MX, y + 8, CW, bannerH, '0.95 0.96 1', '0.75 0.80 0.92');
  pushText(MX + 12, y - 6, `BINTANG KELAS | ${rep.appSubtitle} (v${rep.appVersion})`, 'F1', 8.8, '0.24 0.30 0.46');
  pushText(MX + 12, y - 24, rep.title, 'F2', 16, '0.09 0.11 0.27');
  idLines.forEach((ln, idx) => {
    pushText(MX + 12, y - 40 - idx * 13, ln, 'F2', 9.6, '0.11 0.14 0.28');
  });
  pushText(MX + 12, y + 8 - bannerH + 8, `Tanggal pembuatan: ${rep.generatedAt}`, 'F1', 8.3, '0.35 0.40 0.52');
  y -= bannerH + 8;

  // KPI Grid (3x3)
  const kpis = [
    [String(rep.summary.uniqueActivities), 'Latihan diselesaikan'],
    [rep.summary.totalAnswered > 0 ? String(rep.summary.totalAnswered) : '0 (belum ada)', 'Soal dijawab'],
    [String(rep.summary.totalStars), 'Bintang rapor'],
    [String(rep.summary.balance), 'Saldo kostum'],
    [String(rep.summary.firstTryRate), 'Tepat percobaan 1'],
    [String(rep.summary.assistedCount), 'Berhasil dibantu'],
    [`${rep.medalTotal}/${looks.length}`, 'Medali misi akhir'],
    [`${rep.badgeTotal}/9`, 'Lencana pencapaian'],
    [`${rep.relicTotal}/${totalFinds200()}`, 'Benda temuan'],
  ];
  const gap = 8;
  const cardW = (CW - gap * 2) / 3;
  const cardH = 36;
  for (let row = 0; row < 3; row++) {
    ensureSpace(cardH + 8);
    for (let col = 0; col < 3; col++) {
      const item = kpis[row * 3 + col];
      const cx = MX + col * (cardW + gap);
      pushRect(cx, y + 4, cardW, cardH, '0.98 0.99 1', '0.80 0.84 0.92');
      pushText(cx + 8, y - 12, item[0], 'F2', 12.5, '0.09 0.11 0.27');
      pushText(cx + 8, y - 25, item[1], 'F1', 8.0, '0.32 0.38 0.50');
    }
    y -= cardH + 6;
  }
  drawParagraph(
    'Catatan bintang:',
    `Bintang rapor (${rep.summary.totalStars}) terpisah dari Saldo kostum (${rep.summary.balance}, terpakai ${rep.summary.spent}). Pembelian kostum tidak mengurangi bintang rapor.`,
  );

  // Subjects
  drawSection('Progres per Mata Pelajaran');
  const subjRows = Object.entries(rep.subjects).map(([name, s]) => [
    name,
    String(s.count),
    `${s.benar}/${s.total}`,
    `${s.stars} bintang`,
  ]);
  drawTable(['Mata Pelajaran', 'Latihan', 'Skor', 'Bintang'], [0.46, 0.16, 0.19, 0.19], subjRows);

  // Mastery
  drawSection('Penguasaan Materi');
  drawParagraph('Sudah dikuasai:', rep.mastered.length ? rep.mastered.join(', ') : 'Belum ada data');
  drawParagraph('Perlu latihan tambahan:', rep.needsWork.length ? rep.needsWork.join(', ') : 'Belum ada data');

  // 13 Worlds & Medals
  drawSection(`Progres ${looks.length} Dunia & Medali Misi Akhir (${rep.medalTotal}/${looks.length})`);
  const worldRows = rep.worlds.map((w) => [
    w.name,
    w.costume,
    `${w.stopsDone}/5`,
    w.medal ? 'Diraih' : 'Belum',
    w.relics !== null ? `${w.relics}/5` : '-',
  ]);
  drawTable(['Dunia', 'Kostum', 'Tujuan', 'Medali', 'Temuan'], [0.28, 0.24, 0.14, 0.17, 0.17], worldRows);

  // Badges
  drawSection(`Lencana Pencapaian (${rep.badgeTotal}/9)`);
  const badgeRows = rep.badges.map((b) => [b.nama, b.syarat, b.unlocked ? 'Tercapai' : 'Belum']);
  drawTable(['Lencana', 'Keterangan', 'Status'], [0.30, 0.52, 0.18], badgeRows);

  // Relics summary
  drawSection(`Benda Temuan (${rep.relicTotal}/${totalFinds200()})`);
  drawParagraph(
    'Koleksi ditemukan:',
    rep.relicNames.length ? rep.relicNames.join(', ') : 'Belum ada benda temuan yang tercatat.',
  );

  // Laboratorium Koko summary
  if (rep.labSummary) {
    drawSection(`Laboratorium Koko (${rep.labSummary.solvedLabsCount}/${rep.labSummary.totalLabs} lab)`);
    drawParagraph(
      'Ringkasan eksperimen:',
      `Tantangan tuntas: ${rep.labSummary.solvedChallengesCount} | Lencana ilmuwan: ${rep.labSummary.scientistBadgeCount}/9 | Bonus bintang lab: ${rep.labSummary.bonusStars}/${rep.labSummary.maxBonusStars} | Catatan eksperimen: ${rep.labSummary.notesCount}.`,
    );
  }

  // History
  drawSection(`Riwayat Belajar (${rep.history.length} catatan)`);
  const histRows = rep.history.map((h, idx) => [
    String(idx + 1),
    h.title,
    `${h.benar}/${h.total}`,
    `${h.stars} bintang`,
  ]);
  drawTable(['No', 'Aktivitas / Tujuan', 'Skor', 'Bintang'], [0.08, 0.58, 0.16, 0.18], histRows);

  // Recommendations
  drawSection('Rekomendasi Belajar Berikutnya');
  rep.recommendations.forEach((r, idx) => drawParagraph(`${idx + 1}.`, r));
  if (rep.homeActivities.length) {
    drawParagraph('Aktivitas pendampingan di rumah:', '');
    rep.homeActivities.forEach((a) => drawParagraph('-', a));
  }

  pages.push(cmds);
  const totalPages = pages.length;

  // Stamp footer + page number on every page
  for (let i = 0; i < totalPages; i++) {
    const pCmds = pages[i];
    const fy = 22;
    pCmds.push(`0.7 w 0.78 0.82 0.90 RG ${MX} ${fy + 10} m ${W - MX} ${fy + 10} l S`);
    pCmds.push(
      `BT /F1 8 Tf 0.35 0.40 0.52 rg 1 0 0 1 ${MX} ${fy} Tm (${pdfEscape(
        'Bintang Kelas | Laporan lokal offline (tanpa PIN, tanpa data anak lain)',
      )}) Tj ET`,
    );
    const pgLabel = `Halaman ${i + 1} dari ${totalPages}`;
    pCmds.push(`BT /F1 8 Tf 0.35 0.40 0.52 rg 1 0 0 1 ${W - MX - 76} ${fy} Tm (${pdfEscape(pgLabel)}) Tj ET`);
  }

  // Assemble PDF 1.4 objects
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };
  const catalogId = addObj(''); // 1
  const pagesId = addObj(''); // 2
  const font1Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'); // 3
  const font2Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'); // 4
  const pageIds = [];
  for (const pCmds of pages) {
    const stream = pCmds.join('\n');
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  }
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;

  let out = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    out += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  out += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xff;
  return bytes;
}

function uint8ToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

// ============================================================================
// Renderer HTML Rapor Bersama (Preview Modal + Wadah Cetak #parentReportPrintRoot)
// ============================================================================
export function renderReportDocumentHtml(rep) {
  const subjRows = Object.entries(rep.subjects)
    .map(
      ([name, s]) =>
        `<tr><td>${esc(name)}</td><td>${s.count}</td><td>${s.benar}/${s.total}</td><td>${s.stars} bintang</td></tr>`,
    )
    .join('');

  const worldRows = rep.worlds
    .map(
      (w) =>
        `<tr><td><b>${esc(w.name)}</b></td><td>${esc(w.costume)}</td><td>${w.stopsDone}/5</td><td>${w.medal ? 'Diraih' : 'Belum'}</td><td>${w.relics !== null ? `${w.relics}/5` : '-'}</td></tr>`,
    )
    .join('');

  const badgeChips = rep.badges
    .map(
      (b) =>
        `<div class="dashBadge ${b.unlocked ? 'on' : ''}"><b>${esc(b.nama)}</b><small>${esc(b.syarat)} · ${b.unlocked ? 'Tercapai' : 'Belum'}</small></div>`,
    )
    .join('');

  const histRows = rep.history.length
    ? rep.history
        .map(
          (h, idx) =>
            `<tr><td>${idx + 1}</td><td>${esc(h.title)}</td><td>${h.benar}/${h.total}</td><td>${h.stars} bintang</td></tr>`,
        )
        .join('')
    : '<tr><td colspan="4">Belum ada riwayat latihan tercatat.</td></tr>';

  const kokoSrc = assetPath('koko-face.webp');

  return `<article class="reportDoc">
    <header class="reportDocHeader">
      <div class="reportBrand">
        <img src="${kokoSrc}" alt="Maskot Koko Bintang Kelas" width="44" height="44" />
        <div>
          <span class="reportAppTag">${esc(rep.appName)} · ${esc(rep.appSubtitle)} (v${esc(rep.appVersion)})</span>
          <h1>${esc(rep.title)}</h1>
        </div>
      </div>
      <div class="reportMeta">
        <div><span>Nama Anak</span><b>${esc(rep.profile.nama)}</b></div>
        <div><span>Jenjang</span><b>${esc(rep.profile.kelasLabel)}</b></div>
        <div><span>Tanggal Pembuatan</span><b>${esc(rep.generatedAt)}</b></div>
      </div>
    </header>

    <section class="dashKpis" aria-label="Ringkasan pencapaian">
      <div><b>${rep.summary.uniqueActivities}</b><span>Latihan diselesaikan</span></div>
      <div><b>${rep.summary.totalAnswered > 0 ? rep.summary.totalAnswered : '0'}</b><span>Soal dijawab</span></div>
      <div><b>${rep.summary.totalStars}</b><span>Bintang rapor</span></div>
      <div><b>${rep.summary.balance}</b><span>Saldo kostum</span></div>
      <div><b>${esc(rep.summary.firstTryRate)}</b><span>Tepat percobaan 1</span></div>
      <div><b>${rep.summary.assistedCount}</b><span>Berhasil dibantu</span></div>
      <div><b>${rep.medalTotal}/${looks.length}</b><span>Medali misi akhir</span></div>
      <div><b>${rep.badgeTotal}/9</b><span>Lencana pencapaian</span></div>
      <div><b>${rep.relicTotal}/${totalFinds200()}</b><span>Benda temuan</span></div>
    </section>
    <p class="reportStarNote">Bintang rapor (${rep.summary.totalStars}) tidak berkurang saat membeli kostum. Saldo kostum saat ini: ${rep.summary.balance} bintang (terpakai ${rep.summary.spent}).</p>

    <h3>Progres per Mata Pelajaran</h3>
    <table>
      <thead><tr><th>Mata Pelajaran</th><th>Latihan</th><th>Skor</th><th>Bintang</th></tr></thead>
      <tbody>${subjRows || '<tr><td colspan="4">Belum ada data tercatat.</td></tr>'}</tbody>
    </table>

    <h3>Penguasaan Materi</h3>
    <p><b>Sudah dikuasai:</b> ${rep.mastered.length ? esc(rep.mastered.join(', ')) : 'Belum ada data'}</p>
    <p><b>Perlu latihan tambahan:</b> ${rep.needsWork.length ? esc(rep.needsWork.join(', ')) : 'Belum ada data'}</p>

    <h3>Progres ${looks.length} Dunia &amp; Medali Misi Akhir (${rep.medalTotal}/${looks.length})</h3>
    <table>
      <thead><tr><th>Dunia</th><th>Kostum</th><th>Tujuan</th><th>Medali</th><th>Temuan</th></tr></thead>
      <tbody>${worldRows}</tbody>
    </table>

    <h3>Lencana Pencapaian (${rep.badgeTotal}/9)</h3>
    <div class="dashBadges">${badgeChips}</div>

    <h3>Benda Temuan (${rep.relicTotal}/${totalFinds200()})</h3>
    <p>${rep.relicNames.length ? esc(rep.relicNames.join(', ')) : 'Belum ada benda temuan yang tercatat.'}</p>

    ${
      rep.labSummary
        ? `<h3>Laboratorium Koko (${rep.labSummary.solvedLabsCount}/${rep.labSummary.totalLabs} lab)</h3>
    <p>Tantangan lab tuntas: <b>${rep.labSummary.solvedChallengesCount}</b> · Lencana ilmuwan: <b>${rep.labSummary.scientistBadgeCount}/9</b> · Bonus bintang lab: <b>${rep.labSummary.bonusStars}/${rep.labSummary.maxBonusStars}</b> · Catatan eksperimen: <b>${rep.labSummary.notesCount}</b>.</p>`
        : ''
    }

    <h3>Riwayat Belajar (${rep.history.length} catatan)</h3>
    <table>
      <thead><tr><th>No</th><th>Aktivitas / Tujuan</th><th>Skor</th><th>Bintang</th></tr></thead>
      <tbody>${histRows}</tbody>
    </table>

    <h3>Rekomendasi Belajar Berikutnya</h3>
    <ul>${rep.recommendations.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    <ul>${rep.homeActivities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>

    <footer class="dashFootNote">
      <span>Laporan lokal offline untuk ${esc(rep.profile.nama)}. PIN orang tua dan profil anak lain tidak disertakan. Tidak dikirim ke server.</span>
      <span class="reportPageHint">Dokumen A4 · Bintang Kelas v${esc(rep.appVersion)}</span>
    </footer>
  </article>`;
}

function mountPrintRoot(rep) {
  let root = document.getElementById('parentReportPrintRoot');
  if (!root) {
    root = document.createElement('section');
    root.id = 'parentReportPrintRoot';
    root.className = 'parentReportPrintRoot';
    root.setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);
  }
  root.innerHTML = `<div class="reportA4">${renderReportDocumentHtml(rep)}</div>`;
  document.body.classList.add('printingParentReport');
  return root;
}

function unmountPrintRoot() {
  document.body.classList.remove('printingParentReport');
  const root = document.getElementById('parentReportPrintRoot');
  if (root) root.remove();
}

async function waitForPrintReadiness() {
  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready.catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
  }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

function classifyBridgeError(err) {
  const code = String(err?.code || '').toUpperCase();
  const msg = String(err?.message || err || '');
  if (code === 'CANCEL' || /batal/i.test(msg)) return 'cancelled';
  if (code === 'UNAVAILABLE' || /belum tersedia|tidak tersedia|printspooler|activitynotfound/i.test(msg))
    return 'unavailable';
  return 'failed';
}

export function openParentDashboard() {
  const rep = buildParentReportData();
  const dlg = document.createElement('dialog');
  dlg.className = 'parentDashDialog';
  dlg.setAttribute('aria-labelledby', 'parentDashTitle');

  dlg.innerHTML = `<div class="reportA4" id="parentReportSheet">
    <div class="dashHead noPrint">
      <div>
        <h2 id="parentDashTitle">Dashboard Orang Tua · Rapor A4</h2>
        <p>${esc(rep.profile.nama)} · ${esc(rep.profile.kelasLabel)} · ${esc(rep.generatedAt)}</p>
      </div>
      <div class="dashActions">
        <button type="button" class="btn primary" id="savePdfBtn">${ico('download', 18)} Simpan PDF</button>
        <button type="button" class="btn soft" id="printReportBtn">${ico('printer', 18)} Cetak</button>
        <button type="button" class="round" id="closeDash" aria-label="Tutup">${ico('x')}</button>
      </div>
    </div>
    <div id="reportStatusBanner" class="dashStatus noPrint" role="status" aria-live="polite" data-state="idle" hidden></div>
    ${renderReportDocumentHtml(rep)}
  </div>`;

  document.body.append(dlg);
  const saveBtn = dlg.querySelector('#savePdfBtn');
  const printBtn = dlg.querySelector('#printReportBtn');
  const closeBtn = dlg.querySelector('#closeDash');
  const statusBanner = dlg.querySelector('#reportStatusBanner');

  let exportState = 'idle';
  let busy = false;
  let lastAction = null;

  const setBusy = (nextBusy) => {
    busy = nextBusy;
    saveBtn.disabled = nextBusy;
    printBtn.disabled = nextBusy;
    saveBtn.setAttribute('aria-busy', String(nextBusy && lastAction === 'save'));
    printBtn.setAttribute('aria-busy', String(nextBusy && lastAction === 'print'));
  };

  const setStatus = (state, message, options = {}) => {
    exportState = state;
    dlg.dataset.exportState = state;
    statusBanner.dataset.state = state;
    if (!message) {
      statusBanner.hidden = true;
      statusBanner.innerHTML = '';
      return;
    }
    statusBanner.hidden = false;
    const actions = [];
    if (options.offerSavePdf) {
      actions.push(`<button type="button" class="btn primary small" id="bannerSavePdfBtn">Simpan PDF</button>`);
    }
    if (options.retryAction) {
      actions.push(`<button type="button" class="btn soft small" id="bannerRetryBtn">Coba lagi</button>`);
    }
    statusBanner.innerHTML = `<span class="dashStatusMsg">${esc(message)}</span>${
      actions.length ? `<span class="dashStatusActions">${actions.join('')}</span>` : ''
    }`;
    const bSave = statusBanner.querySelector('#bannerSavePdfBtn');
    if (bSave) bSave.onclick = () => runSavePdf();
    const bRetry = statusBanner.querySelector('#bannerRetryBtn');
    if (bRetry) bRetry.onclick = () => (options.retryAction === 'print' ? runPrint() : runSavePdf());
  };

  async function runSavePdf() {
    if (busy) return;
    lastAction = 'save';
    setBusy(true);
    setStatus('generating', 'Sedang menyiapkan rapor...');
    const filename = buildReportFilename(rep);

    try {
      if (window.KokoDevice?.savePdf) {
        const isIos = window.KokoDevice.platform === 'ios';
        const pdfBase64 = isIos ? uint8ToBase64(buildStandalonePdfBytes(rep)) : undefined;
        setStatus('awaiting_destination', 'Pilih lokasi penyimpanan PDF.');
        const res = await window.KokoDevice.savePdf(rep, filename, pdfBase64);
        if (res && res.status && res.status !== 'saved') {
          setStatus('failed', 'Rapor belum berhasil disimpan. Silakan coba lagi.', { retryAction: 'save' });
          return;
        }
        setStatus('saved', 'Rapor berhasil disimpan.');
        return;
      }

      // Jalur web / browser desktop: hasilkan PDF A4 mandiri dan unduh langsung
      setStatus('saving', 'Menyusun berkas PDF A4...');
      const bytes = buildStandalonePdfBytes(rep);
      if (!bytes || bytes.length < 500) {
        throw new Error('Hasil PDF tidak valid.');
      }
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setStatus('saved', `Rapor berhasil disimpan (${filename}).`);
    } catch (err) {
      const kind = classifyBridgeError(err);
      if (kind === 'cancelled') {
        setStatus('cancelled', 'Penyimpanan dibatalkan.');
      } else if (kind === 'unavailable') {
        setStatus(
          'unavailable',
          'Pemilih penyimpanan belum tersedia di perangkat ini. Anda tetap bisa mencoba tombol Cetak atau ekspor dari browser.',
          { retryAction: 'save' },
        );
      } else {
        setStatus('failed', 'Rapor belum berhasil disimpan. Silakan coba lagi.', { retryAction: 'save' });
      }
    } finally {
      setBusy(false);
    }
  }

  async function runPrint() {
    if (busy) return;
    lastAction = 'print';
    setBusy(true);
    setStatus('generating', 'Sedang menyiapkan tampilan cetak A4...');
    const title = buildReportFilename(rep).replace(/\.pdf$/i, '');

    try {
      mountPrintRoot(rep);
      await waitForPrintReadiness();

      if (window.KokoDevice?.print) {
        const res = await window.KokoDevice.print(title);
        if (res && res.status && res.status !== 'print_dialog_opened') {
          throw Object.assign(new Error('Layanan cetak belum tersedia di perangkat ini.'), { code: 'UNAVAILABLE' });
        }
        setStatus('print_dialog_opened', 'Dialog cetak sistem dibuka. Lanjutkan pencetakan dari layar sistem.');
        return;
      }

      const cleanup = () => {
        window.removeEventListener('afterprint', cleanup);
        unmountPrintRoot();
      };
      window.addEventListener('afterprint', cleanup);
      setStatus('print_dialog_opened', 'Dialog cetak dibuka.');
      window.print();
    } catch (err) {
      unmountPrintRoot();
      const kind = classifyBridgeError(err);
      if (kind === 'cancelled') {
        setStatus('cancelled', 'Pencetakan dibatalkan.');
      } else if (kind === 'unavailable') {
        setStatus(
          'unavailable',
          'Layanan cetak belum tersedia di perangkat ini. Gunakan Simpan PDF untuk menyimpan dokumen secara mandiri.',
          { offerSavePdf: true },
        );
      } else {
        setStatus('failed', 'Pencetakan belum berhasil dimulai. Silakan coba lagi atau gunakan Simpan PDF.', {
          offerSavePdf: true,
          retryAction: 'print',
        });
      }
    } finally {
      setBusy(false);
    }
  }

  saveBtn.onclick = () => runSavePdf();
  printBtn.onclick = () => runPrint();
  closeBtn.onclick = () => dlg.close();
  dlg.onclose = () => {
    unmountPrintRoot();
    dlg.remove();
  };
  dlg.dataset.exportState = exportState;
  dlg.showModal();
}
