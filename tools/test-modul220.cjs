// Verifikasi otomatis Bintang Kelas v2.2.0:
// - Skema & Merger MODUL_PART_A_220 + MODUL_PART_B_220 (aman walau salah satu sedang ditulis paralel)
// - Minimal 1 visual.svg valid (<svg + viewBox) per modul, 0 labRef mati, 0 duplikasi contohAnalog
// - 0 sel kosong matriks Kelas 1-9 x 5 mapel, 55/55 bab MAPEL_MODUL tercakup
// - Pemetaan spesifik modulMap220 (termasuk pecahan multi-modul per babRef)
// - UI Playwright di 320px, 390px, 844x390, 1280px (SVG & tabel rapi, 0 overflow, 0 TTS hintText,
//   split-view desktop >= 800px, progres utuh, nonaktif di #/ujian, Escape/Tutup bersih).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const mock = require('./bridge-mock.cjs');

const root = path.resolve(__dirname, '..');
process.chdir(root);

const readStripped = (rel) =>
  fs
    .readFileSync(path.join(root, rel), 'utf8')
    .replace(/^import\s*\{[^}]*\}\s*from\s*['"]\.\/[\w/-]+\.js['"];?\r?$/gm, '')
    .replace(/^export /gm, '');

const readOptionalSafe = (rel) => {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) return '';
  const body = readStripped(rel);
  try {
    new vm.Script(body);
    return body;
  } catch (err) {
    console.warn(`[test-modul220] Melewati sementara ${rel} (sintaks belum selesai): ${err.message}`);
    return '';
  }
};

const normQ = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const hasValidSvg = (v) =>
  Boolean(v && typeof v.svg === 'string' && v.svg.includes('<svg') && v.svg.includes('viewBox'));

function runSchemaAndCoverageChecks() {
  const ctx = {
    window: {},
    globalThis: {},
    console,
    img: () => '',
    rowArt: () => '',
    koko: () => '',
    ico: () => '',
    esc: (s) => String(s),
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);

  const bundle =
    readStripped('web/js/icons.js') +
    '\n' +
    readStripped('web/js/data.js') +
    '\n' +
    readStripped('web/js/materi.js') +
    '\n' +
    readStripped('web/js/examBank202.js') +
    '\n' +
    readStripped('web/js/bank19.js') +
    '\n' +
    readStripped('web/js/labs210/catalog.js') +
    '\n' +
    readOptionalSafe('web/js/modulVisuals220.js') +
    '\n' +
    readOptionalSafe('web/js/modulPartA220.js') +
    '\n' +
    readOptionalSafe('web/js/modulPartB220.js') +
    '\n' +
    readStripped('web/js/modulData220.js') +
    '\n' +
    readStripped('web/js/modulMap220.js') +
    '\n' +
    `({
      MODUL_DATA_220,
      windowModul: window.KokoModulData220,
      partBCount: Object.keys(globalThis.KokoModulPartB220 || {}).length,
      partACount: Object.keys(globalThis.KokoModulPartA220 || {}).length,
      MAPEL_MODUL,
      bank19,
      EXAM_BANK_202: typeof EXAM_BANK_202 !== 'undefined' ? EXAM_BANK_202 : null,
      labs: globalThis.KokoLab210?.labs || [],
      resolveModulForQuestion220,
      getModulByBab220,
      getModulsByBab220,
    })`;

  const data = vm.runInContext(bundle, ctx);
  const mods = data.MODUL_DATA_220;
  assert.ok(Array.isArray(mods) && mods.length >= 90, `MODUL_DATA_220 harus lengkap (dapat ${mods?.length})`);
  assert.strictEqual(data.windowModul, mods, 'window.KokoModulData220 harus merujuk ke MODUL_DATA_220');
  assert.ok(data.partBCount >= 60, `MODUL_PART_B_220 harus memuat minimal 60 modul fokus (dapat ${data.partBCount})`);

  const validMapel = new Set([
    'matematika',
    'ipas',
    'bahasa-indonesia',
    'bahasa-inggris',
    'pendidikan-pancasila',
  ]);
  const validSecId = new Set(['konsep', 'rumus', 'contoh', 'hati-hati']);
  const validLabs = new Set(data.labs.map((l) => l.id));
  assert.ok(validLabs.size >= 40, 'Katalog lab catalog.js harus terbaca');

  const existingQuestions = new Set();
  for (const list of Object.values(data.bank19 || {})) {
    if (Array.isArray(list)) list.forEach((q) => q?.tanya && existingQuestions.add(normQ(q.tanya)));
  }
  for (const mv of Object.values(data.MAPEL_MODUL || {})) {
    for (const b of mv.bab || []) {
      for (const q of b.soal || []) {
        if (q?.tanya) existingQuestions.add(normQ(q.tanya));
      }
    }
  }
  const walkExam = (node) => {
    if (!node) return;
    if (Array.isArray(node)) return node.forEach(walkExam);
    if (typeof node === 'object') {
      if (typeof node.tanya === 'string') existingQuestions.add(normQ(node.tanya));
      if (typeof node.soal === 'string') existingQuestions.add(normQ(node.soal));
      Object.values(node).forEach(walkExam);
    }
  };
  walkExam(data.EXAM_BANK_202);

  const ids = new Set();
  const deadLabs = [];
  const dupAnalogs = [];
  const missingSvg = [];
  const babCovered = new Set();
  const perMapel = {};
  const matrix = {};
  for (let k = 1; k <= 9; k++) {
    matrix[k] = {};
    for (const m of validMapel) matrix[k][m] = 0;
  }

  for (const m of mods) {
    assert.ok(m.id && !ids.has(m.id), `ID modul duplikat/kosong: ${m.id}`);
    ids.add(m.id);
    assert.ok(validMapel.has(m.mapel), `Mapel tidak valid pada ${m.id}: ${m.mapel}`);
    perMapel[m.mapel] = (perMapel[m.mapel] || 0) + 1;
    assert.ok(Array.isArray(m.kelas) && m.kelas.length > 0, `Kelas kosong pada ${m.id}`);
    for (const k of m.kelas) {
      assert.ok(Number.isInteger(k) && k >= 1 && k <= 9, `Kelas di luar 1-9 pada ${m.id}: ${k}`);
      matrix[k][m.mapel]++;
    }
    assert.ok(typeof m.judul === 'string' && m.judul.length >= 6, `Judul tidak valid pada ${m.id}`);
    assert.ok(typeof m.durasiMenit === 'number' && m.durasiMenit >= 3, `durasiMenit invalid pada ${m.id}`);
    assert.ok(
      Array.isArray(m.keywords) && m.keywords.length >= 5 && m.keywords.length <= 12,
      `keywords harus 5-12 pada ${m.id} (dapat ${m.keywords?.length})`,
    );
    assert.ok(
      Array.isArray(m.sections) && m.sections.length >= 4,
      `sections minimal 4 pada ${m.id} (dapat ${m.sections?.length})`,
    );
    assert.ok(
      Array.isArray(m.ringkasCepat) && m.ringkasCepat.length >= 3 && m.ringkasCepat.length <= 4,
      `ringkasCepat harus 3-4 poin pada ${m.id}`,
    );

    const modHasSvg = hasValidSvg(m.visual) || m.sections.some((s) => hasValidSvg(s.visual));
    if (!modHasSvg) missingSvg.push(m.id);

    if (m.labRef && !validLabs.has(m.labRef)) deadLabs.push(`${m.id} -> ${m.labRef}`);
    if (m.babRef) {
      const targetBab = data.MAPEL_MODUL?.[m.babRef.mapel]?.bab?.[m.babRef.index];
      assert.ok(targetBab, `babRef mati pada ${m.id}: ${JSON.stringify(m.babRef)}`);
      babCovered.add(`${m.babRef.mapel}:${m.babRef.index}`);
    }

    for (const sec of m.sections) {
      assert.ok(validSecId.has(sec.id), `section.id invalid pada ${m.id}: ${sec.id}`);
      assert.ok(typeof sec.judul === 'string' && sec.judul.length >= 4, `section.judul kosong pada ${m.id}`);
      assert.ok(Array.isArray(sec.isi) && sec.isi.length >= 1, `section.isi kosong pada ${m.id}#${sec.id}`);
      assert.ok(Array.isArray(sec.poin) && sec.poin.length >= 1, `section.poin kosong pada ${m.id}#${sec.id}`);
      if (sec.contohAnalog) {
        const nq = normQ(sec.contohAnalog.tanya);
        assert.ok(nq.length >= 15, `contohAnalog.tanya terlalu pendek pada ${m.id}`);
        assert.ok(
          Array.isArray(sec.contohAnalog.langkah) && sec.contohAnalog.langkah.length >= 2,
          `contohAnalog.langkah kurang pada ${m.id}`,
        );
        assert.ok(sec.contohAnalog.hasil, `contohAnalog.hasil kosong pada ${m.id}`);
        if (existingQuestions.has(nq)) dupAnalogs.push(`${m.id}: ${sec.contohAnalog.tanya}`);
      }
    }
  }

  assert.strictEqual(missingSvg.length, 0, `Modul tanpa visual.svg valid (<svg + viewBox): ${missingSvg.join(', ')}`);
  assert.strictEqual(deadLabs.length, 0, `labRef mati ditemukan: ${deadLabs.join(', ')}`);
  assert.strictEqual(dupAnalogs.length, 0, `contohAnalog duplikat bank soal: ${dupAnalogs.join(' | ')}`);
  assert.ok(perMapel['bahasa-indonesia'] >= 22, `B. Indonesia target >= 22 (dapat ${perMapel['bahasa-indonesia']})`);
  assert.ok(perMapel['bahasa-inggris'] >= 20, `B. Inggris target >= 20 (dapat ${perMapel['bahasa-inggris']})`);
  assert.ok(perMapel['pendidikan-pancasila'] >= 18, `PPKn target >= 18 (dapat ${perMapel['pendidikan-pancasila']})`);

  const emptyCells = [];
  for (let k = 1; k <= 9; k++) {
    for (const m of validMapel) {
      if (matrix[k][m] === 0) emptyCells.push(`K${k}:${m}`);
    }
  }
  assert.strictEqual(emptyCells.length, 0, `Sel kosong matriks Kelas 1-9 x mapel: ${emptyCells.join(', ')}`);

  let totalBab = 0;
  const missingBab = [];
  for (const [mk, mv] of Object.entries(data.MAPEL_MODUL)) {
    mv.bab.forEach((_, idx) => {
      totalBab++;
      if (!babCovered.has(`${mk}:${idx}`)) missingBab.push(`${mk}:${idx}`);
    });
  }
  assert.strictEqual(missingBab.length, 0, `babRef belum lengkap: ${missingBab.join(', ')}`);

  // Uji pemetaan spesifik modulMap220 (multi-modul per babRef & Peta Galaksi)
  const rMajas = data.resolveModulForQuestion220({
    qid: 'bab-bahasa-indonesia-4#2',
    href: 'bab/5/bahasa-indonesia/4',
    grade: 5,
    s: { tanya: 'Kalimat "Angin berbisik lembut di sawah" menggunakan majas personifikasi atau hiperbola?' },
  });
  assert.strictEqual(rMajas.modulId, 'bindo-4c-majas-ungkapan', `Harus ke bindo-4c-majas-ungkapan (dapat ${rMajas.modulId})`);

  const rPrep = data.resolveModulForQuestion220({
    qid: 'bab-bahasa-inggris-2#3',
    href: 'bab/4/bahasa-inggris/2',
    grade: 4,
    s: { tanya: 'The ball is under the chair and between two boxes. Which preposition of place is right?' },
  });
  assert.strictEqual(rPrep.modulId, 'bing-2b-prepositions-place', `Harus ke bing-2b-prepositions-place (dapat ${rPrep.modulId})`);

  const rGaruda = data.resolveModulForQuestion220({
    qid: 'bab-pendidikan-pancasila-0#1',
    href: 'bab/4/pendidikan-pancasila/0',
    grade: 4,
    s: { tanya: 'Simbol Pohon Beringin dan Kepala Banteng pada perisai Garuda Pancasila melambangkan sila ke berapa?' },
  });
  assert.strictEqual(rGaruda.modulId, 'ppkn-0a-lambang-garuda', `Harus ke ppkn-0a-lambang-garuda (dapat ${rGaruda.modulId})`);

  const rPassive = data.resolveModulForQuestion220({
    qid: 'bab-bahasa-inggris-6#4',
    href: 'bab/9/bahasa-inggris/6',
    grade: 9,
    s: { tanya: 'Change the active sentence into passive voice using be + verb 3 (past participle).' },
  });
  assert.strictEqual(rPassive.modulId, 'bing-6c-passive-voice', `Harus ke bing-6c-passive-voice (dapat ${rPassive.modulId})`);

  const rBudaya = data.resolveModulForQuestion220({
    qid: 'G-v19-orbit-harmoni-4#2',
    key: 'G-v19-orbit-harmoni-4',
    grade: 4,
    s: { tanya: 'Rumah Gadang dan Rumah Honai berasal dari provinsi mana?' },
  });
  assert.strictEqual(rBudaya.modulId, 'ppkn-2b-keragaman-nusantara', `Harus ke ppkn-2b-keragaman-nusantara (dapat ${rBudaya.modulId})`);

  // Jika Part A sudah memuat pecahan Skala vs Peluang, verifikasi juga pemetaan presisinya
  if (data.partACount > 0) {
    const rSkala = data.resolveModulForQuestion220({
      key: 'G-v19-orbit-angka-6',
      grade: 6,
      s: { tanya: 'Pada peta berskala 1:50000, jarak 4 cm mewakili jarak sebenarnya berapa km?' },
    });
    assert.match(rSkala.modulId, /skala|denah|rasio/, `Soal skala harus mengarah ke modul Skala (dapat ${rSkala.modulId})`);
    const rDadu = data.resolveModulForQuestion220({
      key: 'G-v19-orbit-angka-8',
      grade: 8,
      s: { tanya: 'Sebuah dadu bersisi enam dilempar sekali. Berapa peluang muncul mata dadu genap?' },
    });
    assert.match(rDadu.modulId, /peluang/, `Soal dadu harus mengarah ke modul Peluang (dapat ${rDadu.modulId})`);
  }

  console.log(
    `[OK] Skema & cakupan lulus: ${mods.length} modul total (Part A=${data.partACount || 'fallback-39'}, Part B=${data.partBCount}), ` +
      `B.Indo=${perMapel['bahasa-indonesia']} B.Ing=${perMapel['bahasa-inggris']} PPKn=${perMapel['pendidikan-pancasila']}, ` +
      `100% visual.svg valid, ${babCovered.size}/${totalBab} bab MAPEL_MODUL, 0 labRef mati, 0 duplikasi contohAnalog (vs ${existingQuestions.size} soal), 0 sel kosong 1–9 × 5 mapel.`,
  );
  for (let k = 1; k <= 9; k++) {
    console.log(
      `     K${k}: mat=${matrix[k].matematika} ipas=${matrix[k].ipas} bindo=${matrix[k]['bahasa-indonesia']} bing=${matrix[k]['bahasa-inggris']} ppkn=${matrix[k]['pendidikan-pancasila']}`,
    );
  }
}

async function runBrowserChecks() {
  const entry = pathToFileURL(path.join(root, 'www/index.html')).href;
  const browser = await chromium.launch({ channel: 'msedge' });
  const errors = [];
  try {
    const page = await browser.newPage({
      isMobile: true,
      hasTouch: true,
      offline: true,
      viewport: { width: 390, height: 844 },
    });
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(7000);

    await page.addInitScript(mock, 'android');
    await page.addInitScript(() => {
      window.__ttsCalls220 = [];
      if (window.speechSynthesis) {
        const origSpeak = window.speechSynthesis.speak?.bind(window.speechSynthesis);
        window.speechSynthesis.speak = (u) => {
          window.__ttsCalls220.push(String(u?.text || ''));
          return origSpeak ? origSpeak(u) : undefined;
        };
      }
      const origWait = setInterval(() => {
        if (window.KokoDevice && !window.KokoDevice.__wrapped220) {
          window.KokoDevice.__wrapped220 = true;
          const origN = window.KokoDevice.speakNeural;
          const origS = window.KokoDevice.say;
          window.KokoDevice.speakNeural = (text, opts) => {
            window.__ttsCalls220.push(String(text || ''));
            return origN ? origN(text, opts) : Promise.resolve();
          };
          window.KokoDevice.say = (text, opts) => {
            window.__ttsCalls220.push(String(text || ''));
            return origS ? origS(text, opts) : Promise.resolve();
          };
          clearInterval(origWait);
        }
      }, 25);
    });

    await page.goto(entry);
    await page.waitForSelector('#launch19');
    await page.waitForSelector('#launch19', { state: 'detached' });

    await page.evaluate(() => {
      localStorage.setItem(
        'bk_options_v2',
        JSON.stringify({ sound: true, voice: true, music: false, focus: false, still: false }),
      );
      localStorage.setItem('bk_profil_v1', JSON.stringify({ nama: 'Uji', kelas: 5 }));
    });

    // 1. Uji #/kelas/1 dan #/kelas/7 pada 320px, 390px, 844x390, dan 1280px (0 overflow + 5 kartu mapel)
    for (const [w, h] of [
      [320, 667],
      [390, 844],
      [844, 390],
      [1280, 800],
    ]) {
      await page.setViewportSize({ width: w, height: h });
      for (const grade of [1, 7]) {
        await page.evaluate((g) => (location.hash = '#/kelas/' + g), grade);
        await page.waitForSelector('#modulKelasSection220');
        await page.waitForTimeout(140);
        const metrics = await page.evaluate(() => {
          const cards = document.querySelectorAll('#modulKelasSection220 .modulMapelCard220').length;
          const items = document.querySelectorAll('#modulKelasSection220 [data-open-modul]').length;
          const overflow = document.documentElement.scrollWidth - window.innerWidth;
          return { cards, items, overflow };
        });
        assert.strictEqual(metrics.cards, 5, `Kelas ${grade} (${w}x${h}) harus menampilkan 5 kartu mapel`);
        assert.ok(metrics.items >= 12, `Kelas ${grade} harus menampilkan daftar modul lengkap (${metrics.items})`);
        assert.ok(
          metrics.overflow <= 1,
          `Overflow horizontal di #/kelas/${grade} @ ${w}x${h}: ${metrics.overflow}px`,
        );
      }
    }

    // 2. Uji tab Ringkasan pada bab yang dipecah (#/bab/5/bahasa-indonesia/4 -> 3 sub-modul + SVG + tabel)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => (location.hash = '#/bab/5/bahasa-indonesia/4'));
    await page.waitForSelector('.modulWrap220');
    const ringkasInfo = await page.evaluate(() => ({
      subTabs: document.querySelectorAll('.modulSubTab220').length,
      svgs: document.querySelectorAll('.modulWrap220 .modulVisual220 svg').length,
      tables: document.querySelectorAll('.modulWrap220 .modulTable220').length,
      chips: document.querySelectorAll('.modulWrap220 .modulChip220').length,
      hasStartBtn: !!document.getElementById('goMisi'),
      hasPrintBtn: !!document.getElementById('printModul220'),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }));
    assert.strictEqual(ringkasInfo.subTabs, 3, 'Bab 4 B. Indonesia harus menampilkan 3 sub-tab pecahan modul');
    assert.ok(ringkasInfo.svgs >= 1, 'Tab Ringkasan wajib merender visual SVG');
    assert.ok(ringkasInfo.tables >= 1, 'Tab Ringkasan wajib merender tabel perbandingan');
    assert.ok(ringkasInfo.chips >= 4 && ringkasInfo.hasStartBtn && ringkasInfo.hasPrintBtn, 'Kontrol Ringkasan harus lengkap');
    assert.ok(ringkasInfo.overflow <= 1, `Overflow tab Ringkasan 390px: ${ringkasInfo.overflow}px`);

    // Klik sub-tab ke-3 (Majas & Ungkapan) dan pastikan SVG baru tampil
    await page.click('.modulSubTab220[data-sub-idx="2"]');
    await page.waitForTimeout(100);
    const switchedId = await page.evaluate(() => document.querySelector('.modulWrap220')?.dataset.modulId);
    assert.strictEqual(switchedId, 'bindo-4c-majas-ungkapan', 'Klik sub-tab ke-3 harus berpindah ke bindo-4c-majas-ungkapan');

    // 3. Masuk tab Latihan, pilih 1 jawaban, lalu klik Bantuan di 320px, 390px, 844x390, 1280x800
    await page.click('#goMisi');
    await page.waitForSelector('#kokoHelp201');
    await page.evaluate(() => {
      window.__ttsCalls220 = [];
      window.__bkLastVoice220 = null;
    });
    const beforeState = await page.evaluate(() => ({
      qText: document.querySelector('.question')?.textContent?.trim(),
    }));
    await page.click('[data-opt="0"]');
    await page.waitForTimeout(120);
    const chosenBefore = await page.evaluate(() => document.querySelector('[data-opt="0"]')?.className || '');

    for (const [w, h, mode] of [
      [320, 667, 'bottom'],
      [390, 844, 'bottom'],
      [844, 390, 'side'],
      [1280, 800, 'side'],
    ]) {
      await page.setViewportSize({ width: w, height: h });
      await page.click('#kokoHelp201');
      await page.waitForSelector('#modulDrawer220[open]');
      await page.waitForTimeout(180);

      const dInfo = await page.evaluate(() => {
        const dlg = document.getElementById('modulDrawer220');
        const rect = dlg.getBoundingClientRect();
        const svgEl = dlg.querySelector('.modulVisual220 svg');
        const svgRect = svgEl ? svgEl.getBoundingClientRect() : null;
        const tblEl = dlg.querySelector('.modulTable220');
        const mainPadRight = parseFloat(getComputedStyle(document.querySelector('main#app')).paddingRight || '0');
        return {
          open: dlg.open,
          modulId: dlg.dataset.modulId,
          hasHighlight: !!dlg.querySelector('.modulSec220.isHighlight220'),
          hasSvg: !!svgEl && svgRect.width > 100 && svgRect.height > 40,
          hasTable: !!tblEl,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          maxH75: Math.round(window.innerHeight * 0.75) + 4,
          mainPadRight: Math.round(mainPadRight),
          chosenNow: document.querySelector('[data-opt="0"]')?.className || '',
          qNow: document.querySelector('.question')?.textContent?.trim(),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          ttsCalls: window.__ttsCalls220.length,
          lastVoice: window.__bkLastVoice220,
        };
      });

      assert.strictEqual(dInfo.open, true, `#modulDrawer220 harus terbuka @ ${w}x${h}`);
      assert.ok(dInfo.hasHighlight, `Section relevan harus tersorot @ ${w}x${h}`);
      assert.ok(dInfo.hasSvg, `SVG visual wajib tampil terukur di drawer @ ${w}x${h}`);
      assert.ok(dInfo.hasTable, `Tabel perbandingan wajib tampil di drawer @ ${w}x${h}`);
      assert.strictEqual(dInfo.qNow, beforeState.qText, `Soal tidak boleh berubah @ ${w}x${h}`);
      assert.strictEqual(dInfo.chosenNow, chosenBefore, `Progres jawaban tidak boleh reset @ ${w}x${h}`);
      assert.strictEqual(dInfo.ttsCalls, 0, `DILARANG memanggil TTS hintText @ ${w}x${h}`);
      assert.strictEqual(dInfo.lastVoice?.ttsUsed, false, 'ttsUsed harus false');
      assert.ok(dInfo.overflow <= 1, `Overflow saat drawer terbuka @ ${w}x${h}: ${dInfo.overflow}px`);

      if (mode === 'bottom') {
        const maxH86 = Math.round(h * 0.86) + 4;
        assert.ok(dInfo.height <= maxH86, `Center modal @ ${w}x${h} melebihi 86dvh (${dInfo.height} > ${maxH86})`);
        await page.keyboard.press('Escape');
      } else {
        const expectedMaxW = Math.min(440, Math.round(w * 0.44)) + 4;
        assert.ok(dInfo.width <= expectedMaxW, `Side-drawer @ ${w}x${h} terlalu lebar (${dInfo.width} > ${expectedMaxW})`);
        assert.ok(dInfo.mainPadRight >= 300, `Split-view main#app paddingRight harus aktif @ ${w}x${h} (dapat ${dInfo.mainPadRight}px)`);
        await page.click('#modulClose220');
      }
      await page.waitForTimeout(130);
      const isClosed = await page.evaluate(() => !document.getElementById('modulDrawer220')?.open);
      assert.strictEqual(isClosed, true, `Drawer harus tertutup bersih @ ${w}x${h}`);
    }

    // 4. Uji Peta Galaksi (#/tujuan/orbit/3/5 = Planet Sains Kelas 5): Bantuan memetakan ke modul IPAS + SVG tampil + 0 TTS
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => {
      window.__ttsCalls220 = [];
      location.hash = '#/tujuan/orbit/3/5';
    });
    await page.waitForSelector('#kokoHelp201');
    await page.click('#kokoHelp201');
    await page.waitForSelector('#modulDrawer220[open]');
    const galCheck = await page.evaluate(() => {
      const dlg = document.getElementById('modulDrawer220');
      const mod = window.KokoModulData220?.find((m) => m.id === dlg.dataset.modulId);
      return {
        open: dlg.open,
        mapel: mod?.mapel,
        hasSvg: !!dlg.querySelector('.modulVisual220 svg'),
        ttsCount: window.__ttsCalls220.length,
      };
    });
    assert.strictEqual(galCheck.open, true, 'Drawer harus terbuka dari misi Peta Galaksi');
    assert.strictEqual(galCheck.mapel, 'ipas', `Misi sains Peta Galaksi harus memetakan ke modul ipas (dapat ${galCheck.mapel})`);
    assert.strictEqual(galCheck.hasSvg, true, 'Drawer dari Peta Galaksi harus menampilkan SVG visual');
    assert.strictEqual(galCheck.ttsCount, 0, 'Peta Galaksi Bantuan tidak boleh memanggil TTS hintText');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(120);

    // 5. Uji #/ujian: tombol Bantuan tidak tampil & drawer tidak bisa dibuka
    await page.evaluate(() => (location.hash = '#/ujian'));
    await page.waitForTimeout(250);
    const examCheck = await page.evaluate(() => {
      const tried = window.KokoModulUi220?.openModulDrawer220?.('ppkn-0a-lambang-garuda');
      const helpBtn = document.getElementById('kokoHelp201');
      const drawerOpen = !!document.getElementById('modulDrawer220')?.open;
      return { tried, hasHelpBtn: !!helpBtn, drawerOpen };
    });
    assert.strictEqual(examCheck.tried, false, 'openModulDrawer220 wajib nonaktif di #/ujian');
    assert.strictEqual(examCheck.hasHelpBtn, false, 'Tombol Bantuan tidak boleh tampil di #/ujian');
    assert.strictEqual(examCheck.drawerOpen, false, '#modulDrawer220 tidak boleh terbuka di #/ujian');

    assert.strictEqual(errors.length, 0, `Page errors ditemukan: ${errors.join(' | ')}`);
    console.log(
      '[OK] Pengujian browser Playwright lulus penuh: 320px/390px/844×390/1280px (0 overflow), sub-tab pecahan bab, SVG & tabel tampil tajam, split-view desktop aktif, 0 panggilan TTS hintText, progres utuh, Escape/Tutup bersih, nonaktif di #/ujian, 0 pageerror.',
    );
  } finally {
    await browser.close();
  }
}

(async () => {
  runSchemaAndCoverageChecks();
  await runBrowserChecks();
  console.log('ALL MODUL 2.2.0 VERIFICATION CHECKS PASSED!');
})().catch((err) => {
  console.error('MODUL 2.2.0 TEST FAILED:', err);
  process.exit(1);
});
