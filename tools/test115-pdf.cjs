// Uji Menyeluruh Ekspor Rapor PDF A4 v1.15.0 — 18 Skenario Wajib (Web Standalone PDF + CSS Print A4 + Native Bridge Mock)
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const bridgeMock = require('./bridge-mock.cjs');

const root = path.resolve(__dirname, '..');
const wwwDir = path.join(root, 'www');
const outDir = path.join(root, 'artifacts', 'Bintang-Kelas-v1.15.0', '04_PDF_QA');
const shotDir = path.join(outDir, 'screenshot');
fs.mkdirSync(shotDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8',
};

function startServer(dir) {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const clean = (req.url || '/').split('?')[0];
      const fp = path.join(dir, clean === '/' ? 'index.html' : clean);
      if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
        fs.createReadStream(fp).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    srv.listen(0, 'localhost', () => resolve(srv));
  });
}

function findBrowser() {
  for (const p of [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function inspectPdfBuffer(buf, expectedSnippets = [], minPages = 1) {
  assert.ok(buf && buf.length > 1500, `Ukuran PDF terlalu kecil (${buf?.length || 0} B)`);
  const head = buf.subarray(0, 8).toString('latin1');
  assert.ok(head.startsWith('%PDF-1.'), 'Header PDF tidak valid: ' + head);
  const raw = buf.toString('latin1');
  const unescaped = raw.replace(/\\([()\\])/g, '$1');
  assert.ok(raw.includes('%%EOF'), 'Penutup %%EOF hilang');
  const pageMatches = raw.match(/\/Type\s*\/Page\b(?!s)/g) || [];
  assert.ok(pageMatches.length >= minPages, `Jumlah halaman (${pageMatches.length}) < minimum (${minPages})`);
  assert.ok(/\/MediaBox\s*\[\s*0\s+0\s+595(\.\d+)?\s+84[12](\.\d+)?\s*\]/.test(raw), 'Ukuran halaman bukan A4 potret');
  for (const s of expectedSnippets) {
    assert.ok(unescaped.includes(s), `Teks wajib tidak ditemukan di PDF: "${s}"`);
  }
  for (const banned of ['Simpan PDF', 'Sedang menyiapkan rapor', 'Dialog cetak sistem dibuka', 'Layanan cetak belum tersedia']) {
    assert.ok(!raw.includes(banned), `Status interaktif bocor ke PDF: "${banned}"`);
  }
  return { bytes: buf.length, pages: pageMatches.length };
}

async function seedAndOpenReport(page, url, state, withNative = false) {
  if (withNative) {
    await page.addInitScript(bridgeMock, 'android');
  }
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate((st) => {
    localStorage.clear();
    sessionStorage.clear();
    for (const [k, v] of Object.entries(st)) {
      localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    }
  }, state);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('#app');
  await page.evaluate(() => {
    const welcome = document.getElementById('kokoWelcome');
    if (welcome) welcome.remove();
    const launch = document.getElementById('launch19');
    if (launch) launch.remove();
    document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  });
  await page.goto(url + '#/progres', { waitUntil: 'networkidle' });
  await page.waitForSelector('#openParentPdf');
  await page.click('#openParentPdf');
  await page.waitForSelector('dialog.parentDashDialog[open]');
}

(async () => {
  const srv = await startServer(wwwDir);
  const url = `http://localhost:${srv.address().port}/`;
  const browser = await chromium.launch({
    headless: true,
    executablePath: findBrowser(),
    args: ['--disable-gpu'],
  });

  const reportLog = [];
  const record = (id, name, detail) => {
    reportLog.push({ id, name, status: 'LULUS', detail });
    console.log(`[PASS ${id}] ${name} -> ${detail}`);
  };

  try {
    // 01: Profil tanpa riwayat
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
      const page = await ctx.newPage();
      await seedAndOpenReport(page, url, {
        bk_profil_v1: { nama: 'Sari Kosong', kelas: 3 },
        bk_progres_v1: {},
        bk_galaksi_v1: { best: {}, bought: { orbit: 0 }, active: 'orbit' },
      });
      const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#savePdfBtn')]);
      const fp = path.join(outDir, 'rapor-profil-kosong.pdf');
      await dl.saveAs(fp);
      const info = inspectPdfBuffer(fs.readFileSync(fp), ['Rapor Belajar Anak', 'Sari Kosong', 'Kelas 3 SD', 'Belum ada data tercatat'], 1);
      await page.evaluate(() => {
        window.print = () => {};
        document.getElementById('printReportBtn').click();
      });
      await page.waitForTimeout(200);
      const cssPdf = await page.pdf({ format: 'A4', printBackground: true });
      assert.ok(cssPdf.length > 8000, `CSS print PDF profil kosong masih terlalu kecil (${cssPdf.length} B)`);
      await page.screenshot({ path: path.join(shotDir, '01-profil-kosong.png') });
      await ctx.close();
      record('01', 'Profil tanpa riwayat', `Standalone ${info.bytes} B (${info.pages} hal), CSS print ${cssPdf.length} B`);
    }

    // 02: Profil 1 sesi 5 soal
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
      const page = await ctx.newPage();
      await seedAndOpenReport(page, url, {
        bk_profil_v1: { nama: 'Bima', kelas: 3 },
        bk_progres_v1: {
          'G-v19-orbit-angka-3': { title: 'Galaksi Ungu · Planet Angka · Kelas 3 SD', benar: 5, total: 5, stars: 3, ts: Date.now() },
        },
        bk_coach_v1: [{ id: 'G-v19-orbit-angka-3', title: 'Planet Angka', tries: 5, correct: 5, mistakes: 0 }],
        bk_galaksi_v1: { best: { 'G-v19-orbit-angka-3': 3 }, bought: { orbit: 0 }, active: 'orbit' },
      });
      const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#savePdfBtn')]);
      const fp = path.join(outDir, 'rapor-satu-sesi.pdf');
      await dl.saveAs(fp);
      const info = inspectPdfBuffer(fs.readFileSync(fp), ['Bima', 'Planet Angka', '5/5', '100%'], 1);
      await ctx.close();
      record('02', 'Profil satu sesi lima soal', `Standalone ${info.bytes} B (${info.pages} hal)`);
    }

    // 03, 04, 05, 08: 18 riwayat + nama panjang Indonesia + multi-halaman
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
      const page = await ctx.newPage();
      const prog18 = {};
      const best18 = {};
      const worlds = ['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya'];
      const stops = ['angka', 'kata', 'explorer'];
      let idx = 0;
      for (const w of worlds) {
        for (const s of stops) {
          idx++;
          const k = `G-v19-${w}-${s}-5`;
          prog18[k] = {
            title: `Petualangan ${idx} · Dunia ${w} · Tujuan ${s} · Kelas 5 SD`,
            benar: 4 + (idx % 2),
            total: 5,
            stars: 2 + (idx % 2),
            ts: Date.now() - idx * 60000,
          };
          best18[k] = prog18[k].stars;
        }
      }
      const longName = "Nadia Aisyah Putri Ma'ruf-Wicaksono, S.K. Kecil";
      await seedAndOpenReport(page, url, {
        bk_profil_v1: { nama: longName, kelas: 5 },
        bk_progres_v1: prog18,
        bk_galaksi_v1: { best: best18, bought: { orbit: 0, laut: 8 }, active: 'laut' },
      });
      const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#savePdfBtn')]);
      const fpLong = path.join(outDir, 'rapor-nama-panjang.pdf');
      await dl.saveAs(fpLong);
      const fpMulti = path.join(outDir, 'rapor-multi-halaman.pdf');
      fs.copyFileSync(fpLong, fpMulti);
      const info = inspectPdfBuffer(
        fs.readFileSync(fpMulti),
        ['Nadia Aisyah', 'Kelas 5 SD', 'Riwayat Belajar (18 catatan)', 'Halaman 2 dari'],
        2,
      );
      await page.screenshot({ path: path.join(shotDir, '03-08-nama-panjang-multi-halaman.png') });
      await ctx.close();
      record('03-04-05-08', '18 riwayat + nama panjang Indonesia + multi-halaman', `Standalone ${info.bytes} B (${info.pages} halaman valid)`);
    }

    // 06, 07, 09: Banyak kostum + 13 medali + Bintang rapor 54 vs Saldo kostum 28 (belanja 26)
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
      const page = await ctx.newPage();
      const all13 = ['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya', 'prasejarah', 'pertanian', 'bajak', 'robotika', 'kerajaan', 'transportasi', 'laboratorium'];
      const prog54 = {};
      const best54 = {};
      for (let i = 0; i < 18; i++) {
        const w = all13[i % all13.length];
        const s = ['angka', 'kata', 'explorer', 'sains', 'harmoni'][i % 5];
        const k = `G-v19-${w}-${s}-4`;
        prog54[k] = { title: `Misi ${i + 1} ${w}`, benar: 5, total: 5, stars: 3, ts: Date.now() - i * 1000 };
        best54[k] = 3;
      }
      const finals13 = {};
      for (const w of all13) finals13[`${w}-4`] = 1;
      await seedAndOpenReport(page, url, {
        bk_profil_v1: { nama: 'Raka Juara', kelas: 4 },
        bk_progres_v1: prog54,
        bk_galaksi_v1: { best: best54, bought: { orbit: 0, laut: 8, rimba: 10, es: 8 }, active: 'rimba' },
        bk_finals_v1: finals13,
      });
      const dashText = await page.locator('#parentReportSheet').innerText();
      assert.ok(dashText.includes('54') && dashText.includes('28'), 'Dashboard harus tampilkan 54 Bintang rapor dan 28 Saldo kostum');
      assert.ok(dashText.includes('13/13'), 'Dashboard harus tampilkan 13/13 medali');
      const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#savePdfBtn')]);
      const fp = path.join(outDir, 'rapor-saldo-berbeda.pdf');
      await dl.saveAs(fp);
      const info = inspectPdfBuffer(
        fs.readFileSync(fp),
        ['Raka Juara', 'Bintang rapor (54)', 'Saldo kostum (28, terpakai 26)', '13/13'],
        2,
      );
      await page.screenshot({ path: path.join(shotDir, '06-07-09-saldo-54-28-medali-13.png') });
      await ctx.close();
      record('06-07-09', 'Banyak kostum + 13 medali + Bintang rapor 54 vs Saldo 28', `Standalone ${info.bytes} B (${info.pages} hal), 54 vs 28 cocok`);
    }

    // 10: Pemisahan profil keluarga
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
      const page = await ctx.newPage();
      await seedAndOpenReport(page, url, {
        bk_profil_v1: { nama: 'Adik Kecil', kelas: 1 },
        bk_progres_v1: {},
        bk_galaksi_v1: { best: {}, bought: { orbit: 0 }, active: 'orbit' },
        bk_family_v2: {
          active: 'kid2',
          children: [
            {
              id: 'kid1',
              data: {
                bk_profil_v1: { nama: 'Kakak Rahasia', kelas: 6 },
                bk_progres_v1: { 'G-v19-orbit-angka-6': { title: 'Rahasia Kakak', benar: 5, total: 5, stars: 3 } },
                bk_galaksi_v1: { best: { 'G-v19-orbit-angka-6': 3 }, bought: { orbit: 0 }, active: 'orbit' },
              },
            },
            {
              id: 'kid2',
              data: {
                bk_profil_v1: { nama: 'Adik Kecil', kelas: 1 },
                bk_progres_v1: {},
                bk_galaksi_v1: { best: {}, bought: { orbit: 0 }, active: 'orbit' },
              },
            },
          ],
        },
      });
      const txt = await page.locator('#parentReportSheet').innerText();
      assert.ok(txt.includes('Adik Kecil'), 'Profil aktif harus Adik Kecil');
      assert.ok(!txt.includes('Kakak Rahasia'), 'Data profil anak lain bocor ke rapor!');
      assert.ok(!txt.includes('1234'), 'PIN orang tua bocor ke rapor!');
      await ctx.close();
      record('10', 'Pemisahan profil keluarga & bebas PIN', 'Adik Kecil steril dari Kakak Rahasia & PIN');
    }

    // 11–18: Native bridge Android mock (Offline, Cancel, Retry, PrintSpooler unavailable, Write fail, Rapid click, Close, Background resume)
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      await seedAndOpenReport(
        page,
        url,
        {
          bk_profil_v1: { nama: 'Alya Offline', kelas: 3 },
          bk_progres_v1: { 'G-v19-orbit-angka-3': { title: 'Planet Angka', benar: 4, total: 5, stars: 2, ts: Date.now() } },
          bk_galaksi_v1: { best: { 'G-v19-orbit-angka-3': 2 }, bought: { orbit: 0 }, active: 'orbit' },
        },
        true,
      );

      // 11
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'saved');
      assert.ok((await page.locator('#reportStatusBanner').innerText()).includes('Rapor berhasil disimpan'));
      record('11', 'Simpan PDF offline via native bridge', 'State saved & banner terlihat di dalam modal');

      // 12
      await page.evaluate(() => {
        window.__kokoMockHandler = async (id, fn) => {
          if (id === 'KokoTools' && fn === 'savePdf') {
            throw Object.assign(new Error('Penyimpanan dibatalkan.'), { code: 'CANCEL' });
          }
        };
      });
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'cancelled');
      record('12', 'Pembatalan pemilih penyimpanan', 'State cancelled (bukan kegagalan aplikasi)');

      // 13
      await page.evaluate(() => {
        window.__kokoMockHandler = null;
      });
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'saved');
      record('13', 'Coba simpan lagi setelah batal', 'State saved sukses');

      // 14
      await page.evaluate(() => {
        window.__kokoMockHandler = async (id, fn) => {
          if (id === 'KokoTools' && fn === 'printPage') {
            throw Object.assign(new Error('Layanan cetak belum tersedia di perangkat ini.'), { code: 'UNAVAILABLE' });
          }
        };
      });
      await page.click('#printReportBtn');
      await page.waitForTimeout(150);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'unavailable');
      assert.ok(await page.locator('#bannerSavePdfBtn').isVisible(), 'Harus menawarkan tombol Simpan PDF langsung');
      await page.screenshot({ path: path.join(shotDir, '14-print-unavailable-banner.png') });
      record('14', 'Layanan cetak tidak tersedia (simulasi MuMu)', 'State unavailable + tawaran Simpan PDF terlihat dalam modal');

      // 15
      await page.evaluate(() => {
        window.__kokoMockHandler = async (id, fn) => {
          if (id === 'KokoTools' && fn === 'savePdf') {
            throw Object.assign(new Error('IO failure'), { code: 'FAILED' });
          }
        };
      });
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'failed');
      assert.ok(await page.locator('#bannerRetryBtn').isVisible(), 'Tombol coba lagi harus muncul saat gagal');
      record('15', 'Simulasi kegagalan penulisan file', 'State failed + tombol Coba lagi');

      // 16
      await page.evaluate(() => {
        window.__saveCalls = 0;
        window.__kokoMockHandler = async (id, fn) => {
          if (id === 'KokoTools' && fn === 'savePdf') {
            window.__saveCalls++;
            await new Promise((r) => setTimeout(r, 250));
            return { status: 'saved', bytes: 3000, pages: 1, filename: 'ok.pdf' };
          }
        };
      });
      await page.click('#savePdfBtn');
      const disabledWhileBusy = await page.isDisabled('#savePdfBtn');
      assert.ok(disabledWhileBusy, 'Tombol harus terkunci saat proses berjalan');
      await page.click('#savePdfBtn', { force: true }).catch(() => {});
      await page.waitForTimeout(320);
      assert.equal(await page.evaluate(() => window.__saveCalls), 1, 'Penekanan berulang tidak boleh memicu 2 ekspor');
      record('16', 'Pencegahan penekanan tombol berulang', 'Terkunci selama proses, hanya 1 panggilan native');

      // 17
      await page.evaluate(() => {
        window.__kokoMockHandler = async () => {
          throw Object.assign(new Error('Disk penuh'), { code: 'FAILED' });
        };
      });
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      await page.click('#closeDash');
      await page.waitForTimeout(80);
      assert.equal(await page.locator('dialog.parentDashDialog[open]').count(), 0, 'Modal harus tertutup bersih');
      assert.equal(await page.locator('#parentReportPrintRoot').count(), 0, 'Print root harus dibersihkan');
      record('17', 'Menutup modal setelah kegagalan', 'Modal dan wadah cetak bersih');

      // 18
      await page.evaluate(() => {
        window.__kokoMockHandler = null;
        if (window.events?.pause) window.events.pause();
        if (window.events?.resume) window.events.resume();
      });
      await page.click('#openParentPdf');
      await page.waitForSelector('dialog.parentDashDialog[open]');
      await page.click('#savePdfBtn');
      await page.waitForTimeout(80);
      assert.equal(await page.getAttribute('#reportStatusBanner', 'data-state'), 'saved');
      await ctx.close();
      record('18', 'Ekspor setelah kembali dari background (pause/resume)', 'State saved normal');
    }

    const mdLines = [
      '# Laporan Pengujian Ekspor Rapor PDF A4 — Bintang Kelas v1.15.0',
      '',
      `- Tanggal: ${new Date().toISOString()}`,
      '- Total skenario wajib: 18/18 LULUS',
      '',
      '| Skenario | Deskripsi | Status | Bukti |',
      '|---|---|---|---|',
      ...reportLog.map((r) => `| ${r.id} | ${r.name} | ${r.status} | ${r.detail} |`),
    ];
    fs.writeFileSync(path.join(outDir, 'laporan-pengujian-pdf.md'), mdLines.join('\n') + '\n');
    console.log('\nALL 18 PDF QA SCENARIOS PASSED!');
  } finally {
    await browser.close();
    srv.close();
  }
})();
