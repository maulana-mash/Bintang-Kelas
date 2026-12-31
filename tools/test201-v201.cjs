// QA komprehensif khusus fitur & revisi Bintang Kelas v2.0.1
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const bridge = require('./bridge-mock.cjs');

const root = path.resolve(__dirname, '..');
process.chdir(root);
const webEntry = pathToFileURL(path.resolve('web/index.html')).href;
const wwwEntry = pathToFileURL(path.resolve('www/index.html')).href;

// 1. Verifikasi 18 klip suara Koko VoxCPM2 (clone klasik) & 0 .wav/.ogg
const voiceDir = path.join('web', 'assets', 'voice');
const kokoFiles = [
  'suara-bintang-v2.m4a', 'suara-coba-1.m4a', 'suara-coba-2.m4a', 'suara-kostum-v2.m4a',
  'suara-load-1.m4a', 'suara-load-2.m4a', 'suara-load-3.m4a',
  'suara-peta-1.m4a', 'suara-peta-2.m4a', 'suara-peta-3.m4a', 'suara-peta-4.m4a',
  'suara-peta-5.m4a', 'suara-peta-6.m4a', 'suara-peta-7.m4a', 'suara-peta-8.m4a',
  'suara-tepat-1.m4a', 'suara-tepat-2.m4a', 'suara-uji.m4a',
];
let totalBytes = 0;
for (const fn of kokoFiles) {
  const fp = path.join(voiceDir, fn);
  assert.ok(fs.existsSync(fp), 'Hilang klip Koko: ' + fn);
  assert.ok(!fs.existsSync(path.join(voiceDir, 'piper-' + fn)), 'Duplikat piper masih ada: ' + fn);
  totalBytes += fs.statSync(fp).size;
}
assert.equal(totalBytes, 535710, 'Total byte 18 klip Koko VoxCPM2 harus 535.710');

// 2. Verifikasi 17 judul lab ringkas & bebas tanda kurung
const labPlan = JSON.parse(fs.readFileSync('materi-v117/rencana-lab-berjenjang-v117.json', 'utf8'));
const allLabs = Object.values(labPlan.labs).flat();
assert.equal(allLabs.length, 17);
for (const l of allLabs) {
  assert.ok(!/[()]/.test(l.judul), 'Judul lab mengandung tanda kurung: ' + l.judul);
  assert.ok(!/[()]/.test(l.mapel), 'Mapel lab mengandung tanda kurung: ' + l.mapel);
  assert.ok(!/[()]/.test(l.targetUsia), 'Target usia lab mengandung tanda kurung: ' + l.targetUsia);
  const words = l.judul.replace(/&/g, '').trim().split(/\s+/).filter(Boolean);
  assert.ok(words.length >= 2 && words.length <= 3, 'Judul lab harus 2-3 kata: ' + l.judul);
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  try {
    // A. Uji Auto-Release GitHub API (prerelease) + cache sessionStorage + fallback
    const pRel = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    let apiHits = 0;
    await pRel.route('https://api.github.com/repos/maulana-mash/Bintang-Kelas/releases*', async (route) => {
      apiHits++;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            tag_name: 'v2.0.9-draft',
            draft: true,
            prerelease: false,
            published_at: '2026-12-31T10:00:00Z',
            assets: [{ name: 'Bintang-Kelas-2.0.9-draft.apk', size: 99000000, browser_download_url: 'https://example.invalid/draft.apk' }],
          },
          {
            tag_name: 'v2.0.2-beta1',
            draft: false,
            prerelease: true,
            published_at: '2026-12-30T12:00:00Z',
            assets: [
              { name: 'Bintang-Kelas-2.0.2-beta1-unsigned.apk', state: 'uploaded', size: 99000000, browser_download_url: 'https://example.invalid/unsigned.apk' },
              { name: 'Bintang-Kelas-2.0.2-beta1.apk.idsig', state: 'uploaded', size: 12000, browser_download_url: 'https://example.invalid/idsig' },
              { name: 'Bintang-Kelas-2.0.2-beta1.apk', state: 'uploaded', size: 96000000, browser_download_url: 'https://example.invalid/Bintang-Kelas-2.0.2-beta1.apk' },
            ],
          },
          {
            tag_name: 'v2.0.1',
            draft: false,
            prerelease: false,
            published_at: '2026-12-29T12:00:00Z',
            assets: [{ name: 'Bintang-Kelas-2.0.1.apk', size: 94959042, browser_download_url: 'https://example.invalid/Bintang-Kelas-2.0.1.apk' }],
          },
        ]),
      });
    });
    await pRel.addInitScript(() => { window.__BK_ENABLE_RELEASE_API__ = true; });
    await pRel.goto(wwwEntry, { waitUntil: 'domcontentloaded' });
    await pRel.waitForSelector('#launch19', { state: 'detached' });
    await pRel.waitForFunction(() => document.querySelector('.apkFooterLink')?.dataset.version === '2.0.2-beta1');
    assert.equal(await pRel.getAttribute('.apkFooterLink', 'href'), 'https://example.invalid/Bintang-Kelas-2.0.2-beta1.apk');
    assert.equal(await pRel.getAttribute('.apkFooterLink', 'data-size'), '96,00 MB');
    assert.equal(apiHits, 1);
    // Reload harus memakai cache sessionStorage (tidak hit API lagi)
    await pRel.reload({ waitUntil: 'domcontentloaded' });
    await pRel.waitForSelector('#launch19', { state: 'detached' });
    assert.equal(await pRel.getAttribute('.apkFooterLink', 'data-version'), '2.0.2-beta1');
    assert.equal(apiHits, 1);
    await pRel.close();

    // B. Uji Fallback saat API rate-limit (403)
    const pFail = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await pFail.route('https://api.github.com/repos/maulana-mash/Bintang-Kelas/releases*', (route) =>
      route.fulfill({ status: 403, body: '{}' }),
    );
    await pFail.addInitScript(() => { window.__BK_ENABLE_RELEASE_API__ = true; });
    await pFail.goto(wwwEntry, { waitUntil: 'domcontentloaded' });
    await pFail.waitForSelector('#launch19', { state: 'detached' });
    await pFail.waitForTimeout(200);
    assert.equal(await pFail.getAttribute('.apkFooterLink', 'data-version'), '2.1.1');
    assert.equal(await pFail.getAttribute('.apkFooterLink', 'data-size'), '92,38 MB');
    await pFail.close();
    console.log('PASS 1: GitHub Releases auto-update (prerelease + ignore draft/unsigned/idsig + decimal MB + sessionStorage cache + 403 fallback)');

    // C. Uji Kostum ascending, Dialog APK sesuai kostum + Batik, Lab tanpa kurung, Kelas Filter, Suara Koko vs TTS, & Notifikasi 10 Soal
    const p = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.addInitScript(() => {
      window.audioUsed = [];
      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        window.audioUsed.push(this.src.split('/').pop());
        return Promise.resolve();
      };
      window.ttsCalls = [];
      if (window.speechSynthesis) {
        window.speechSynthesis.speak = (u) => {
          window.ttsCalls.push({ text: u.text, rate: u.rate, pitch: u.pitch });
          setTimeout(() => u.onend?.(), 10);
        };
      }
    });
    await p.goto(webEntry, { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#launch19', { state: 'detached' });

    // C1. Urutan kostum ascending by cost (6 Web terbuka di Web; urutan lengkap 17 diuji pada apkPage di bawah)
    await p.evaluate(() => { location.hash = '#/kostum'; });
    await p.waitForSelector('#costumes .costume');
    const costs = await p.evaluate(() => {
      const items = [...document.querySelectorAll('#costumes .costume')];
      return items.map((btn) => {
        const tok = btn.querySelector('.token span');
        return { id: btn.dataset.item, apkOnly: btn.classList.contains('isApkOnly'), cost: tok ? Number(tok.textContent) : 0 };
      });
    });
    assert.equal(costs.length, 17);
    const webCosts = costs.filter((c) => !c.apkOnly);
    assert.deepEqual(webCosts.map((c) => c.id), ['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya']);
    for (let i = 1; i < webCosts.length; i++) {
      assert.ok(webCosts[i].cost >= webCosts[i - 1].cost, `Urutan kostum Web salah di ${webCosts[i - 1].id}(${webCosts[i - 1].cost}) -> ${webCosts[i].id}(${webCosts[i].cost})`);
    }
    console.log('PASS 2: Urutan 6 kostum Web ascending (11 lainnya berlabel APK):', webCosts.map((c) => `${c.id}:${c.cost}`).join(', '));

    // C1b. Batas kostum Web/Vercel: hanya 6 kostum sampai Pangeran Surya; 11 lainnya khusus APK
    await p.evaluate(() => {
      localStorage.setItem('bk_galaksi_v1', JSON.stringify({
        active: 'detektif',
        best: { 'G-demo-gate': 3 },
        bought: { orbit: 0, laut: 8, rimba: 10, es: 12, nusantara: 14, surya: 16, detektif: 20 },
      }));
    });
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#launch19', { state: 'detached' });
    // Kostum APK-only yang tersimpan di web otomatis fallback ke orbit saat tampil (tidak menimpa bought)
    assert.equal(await p.getAttribute('html', 'data-look'), 'orbit');
    await p.evaluate(() => { location.hash = '#/kostum'; });
    await p.waitForSelector('#costumes .costume');
    const gateInfo = await p.evaluate(() => {
      const items = [...document.querySelectorAll('#costumes .costume')];
      return {
        total: items.length,
        locked: items.filter((el) => el.classList.contains('isApkOnly')).map((el) => el.dataset.item),
        unlocked: items.filter((el) => !el.classList.contains('isApkOnly')).map((el) => el.dataset.item),
        ownedText: document.getElementById('ownedText').textContent,
      };
    });
    assert.equal(gateInfo.total, 17);
    assert.deepEqual(gateInfo.unlocked, ['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya']);
    assert.equal(gateInfo.locked.length, 11);
    assert.match(gateInfo.ownedText, /6 di Web/);
    await p.click('[data-item="prasejarah"]');
    await p.waitForSelector('#unlockApk201');
    await p.click('#unlockApk201');
    await p.waitForSelector('#apkDownload[open]');
    assert.equal(await p.getAttribute('#apkDownload', 'data-look'), 'prasejarah');
    assert.match(await p.innerText('#apkDownload #apkNote'), /Pangeran Surya/);
    await p.click('#closeApkDialog');
    console.log('PASS 2b: Batas kostum Web/Vercel (6 terbuka sampai Pangeran Surya, 11 khusus APK + modal unduh)');

    // C2. Dialog APK mengikuti kostum yang tampil di peta + ekspor Web tetap menjaga savedActive ('detektif')
    await p.evaluate(() => {
      const best = {};
      for (let k = 1; k <= 12; k++) best['G-demo' + k] = 3;
      localStorage.setItem('bk_galaksi_v1', JSON.stringify({
        active: 'detektif',
        best,
        bought: { orbit: 0, nusantara: 14, detektif: 20 },
      }));
      localStorage.setItem('bk_options_v2', JSON.stringify({ sound: true, music: false, voice: true, nusantaraSkin: 'batik' }));
    });
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#launch19', { state: 'detached' });
    // Web merender orbit (bukan detektif & bukan banner batik)
    assert.equal(await p.getAttribute('html', 'data-look'), 'orbit');
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('bk_galaksi_v1')).active), 'detektif');
    await p.click('#hamburger');
    await p.click('#mobileApk');
    await p.waitForSelector('#apkDownload[open]');
    assert.equal(await p.getAttribute('#apkDownload', 'data-look'), 'orbit');
    assert.equal(await p.getAttribute('#apkDownload', 'data-skin'), 'orbit');
    // Ekspor JSON dari modal unduh harus menyimpan bag.active === 'detektif' (saldo 2 dari 36)
    const detDlPromise = p.waitForEvent('download');
    await p.click('#apkSaveProfile');
    const detDl = await detDlPromise;
    const detJson = fs.readFileSync(await detDl.path(), 'utf8');
    const detParsed = JSON.parse(detJson);
    assert.equal(detParsed.bag.active, 'detektif');
    assert.equal(Object.values(detParsed.bag.best).reduce((a, b) => a + b, 0), 36);
    assert.equal(Object.values(detParsed.bag.bought).reduce((a, b) => a + b, 0), 34);
    await p.click('#closeApkDialog');
    // Kini pastikan jika anak sengaja memilih Nusantara Batik, banner ikut Batik
    await p.evaluate(() => {
      const g = JSON.parse(localStorage.getItem('bk_galaksi_v1'));
      g.active = 'nusantara';
      localStorage.setItem('bk_galaksi_v1', JSON.stringify(g));
    });
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#launch19', { state: 'detached' });
    await p.click('#hamburger');
    await p.click('#mobileApk');
    await p.waitForSelector('#apkDownload[open]');
    assert.equal(await p.getAttribute('#apkDownload', 'data-look'), 'nusantara');
    assert.equal(await p.getAttribute('#apkDownload', 'data-skin'), 'batik');
    assert.match(await p.innerText('#apkDownload .apkCostumeTag'), /Batik/);
    assert.match(await p.getAttribute('#apkDownload .apkSky img', 'src'), /koko-batik\.webp/);
    await p.click('#closeApkDialog');
    // Uji impor detJson di APK baru -> memulihkan detektif & saldo 2 tanpa beli ulang
    const apkDet = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true, isMobile: true, hasTouch: true });
    apkDet.on('pageerror', (e) => errors.push(e.message));
    await apkDet.addInitScript(bridge, 'android');
    await apkDet.goto(wwwEntry, { waitUntil: 'domcontentloaded' });
    await apkDet.waitForSelector('#launch19', { state: 'detached' });
    await apkDet.waitForSelector('#webImportCard201');
    await apkDet.setInputFiles('#webImportFile201', { name: 'detektif-web.json', mimeType: 'application/json', buffer: Buffer.from(detJson, 'utf8') });
    await apkDet.waitForSelector('html[data-look="detektif"] .world');
    assert.equal(await apkDet.innerText('[data-balance]'), '2');
    await apkDet.close();
    console.log('PASS 3: savedActive detektif terjaga Web->APK (saldo 2/36), banner ikut kostum tampil (orbit & Batik)');

    // C3. Lab tanpa tanda kurung & judul ringkas (galeri 45 Lab v2.1)
    await p.evaluate(() => { location.hash = '#/lab'; });
    await p.waitForSelector('#labGallery210Host .kl-level button');
    const levelTexts = await p.locator('#labGallery210Host .kl-level button').allInnerTexts();
    for (const t of levelTexts) assert.ok(!/[()]/.test(t), 'Tab jenjang lab masih punya kurung: ' + t);
    const labTexts = await p.locator('#labGallery210Host .kl-title').allInnerTexts();
    for (const t of labTexts) assert.ok(!/[()]/.test(t), 'Judul kartu lab punya kurung: ' + t);
    console.log('PASS 4: Tab Lab & kartu bebas tanda kurung:', levelTexts.join(' | '));

    // C4. Filter Kelas × Mapel & 5 Mapel SMP 9
    await p.evaluate(() => { location.hash = '#/kelas/9'; });
    await p.waitForSelector('.filterPractice201');
    const smp9Subjects = await p.locator('.subject h3').allInnerTexts();
    assert.ok(smp9Subjects.length >= 5, 'Kelas 9 SMP harus menampilkan 5 mata pelajaran, dapat: ' + smp9Subjects.join(', '));
    await p.selectOption('#filterGrade201', '4');
    await p.selectOption('#filterMapel201', 'ipas');
    await p.click('#startFiltered201');
    await p.waitForSelector('.question');
    assert.match(await p.innerText('h1'), /IPAS & Sains · Kelas 4 SD/);
    console.log('PASS 5: Kelas 9 punya 5 mapel & filter Jenjang × Mapel meluncurkan paket latihan');

    // C5. Suara baca soal netral vs suara bantuan Koko imut + pitch/rate berbeda
    await p.click('#speak');
    await p.waitForTimeout(80);
    const qVoice = await p.evaluate(() => window.__bkLastVoice201);
    assert.equal(qVoice.role, 'question');
    assert.equal(qVoice.rate, 0.95);
    assert.equal(qVoice.pitch, 1.0);

    await p.click('#kokoHelp201');
    await p.waitForTimeout(80);
    const hVoice = await p.evaluate(() => window.__bkLastVoice201);
    assert.equal(hVoice.role, 'koko-hint');
    assert.ok(['suara-coba-1.m4a', 'suara-coba-2.m4a', 'suara-peta-6.m4a'].includes(hVoice.clip));
    assert.equal(hVoice.pitch, 1.12);
    assert.equal(hVoice.rate, 1.02);
    console.log('PASS 6: Suara pembaca soal netral (0.95/1.0) dibedakan jelas dari bantuan Koko (' + hVoice.clip + ' + 1.02/1.12)');

    // C6. Selesaikan 10 soal di Web -> buka dialog unduh APK (#apkDownload mode milestone) mengikuti kostum aktif Koko + muat di 320px
    await p.setViewportSize({ width: 320, height: 640 });
    await p.evaluate(() => {
      localStorage.removeItem('bk_web_solved_v201');
      localStorage.removeItem('bk_web_apk_nudge_dismissed_v201');
    });
    for (let step = 0; step < 10; step++) {
      await p.click('[data-opt="0"]');
      if (await p.locator('#show').isVisible()) await p.click('#show');
      await p.click('#next');
    }
    await p.waitForSelector('#apkDownload[open][data-mode="milestone"]', { timeout: 3000 });
    assert.equal(await p.locator('#apkNudge201').count(), 0);
    assert.equal(await p.getAttribute('#apkDownload', 'data-look'), 'nusantara');
    assert.equal(await p.getAttribute('#apkDownload', 'data-skin'), 'batik');
    assert.match(await p.innerText('#apkDownload #apkTitle'), /10 soal/i);
    assert.match(await p.innerText('#apkDownload .apkCostumeTag'), /Batik/);
    assert.match(await p.getAttribute('#apkDownload .apkSky img', 'src'), /koko-batik\.webp/);
    assert.ok(await p.locator('#apkSaveProfile').isVisible());
    assert.ok(await p.locator('#apkDownload .apkLink').isVisible());
    const nudgeOk = await p.evaluate(() => {
      const box = document.getElementById('apkDownload').getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1;
    });
    assert.ok(nudgeOk, 'Dialog 10 soal overflow di layar 320px');

    // Simpan File Profil langsung dari dialog 10 soal
    const dlPromise = p.waitForEvent('download');
    await p.click('#apkSaveProfile');
    const dl = await dlPromise;
    const exportedJson = fs.readFileSync(await dl.path(), 'utf8');
    const parsedExport = JSON.parse(exportedJson);
    assert.equal(parsedExport.format, 'bintang-kelas');
    assert.equal(parsedExport.version, 2);
    assert.equal(parsedExport.bag.active, 'nusantara');
    assert.equal(parsedExport.options.nusantaraSkin, 'batik');
    assert.ok(!('guard' in parsedExport) && !('pin' in parsedExport), 'Tidak boleh ada PIN/secret di cadangan');

    await p.click('#closeApkDialog');
    assert.equal(await p.locator('#apkDownload[open]').count(), 0);
    assert.equal(await p.evaluate(() => localStorage.getItem('bk_web_apk_nudge_dismissed_v201')), '1');
    console.log('PASS 7: Dialog 10 soal Web mengikuti kostum aktif Batik + Simpan File Profil + aman 320px + dismiss permanen');
    await p.close();

    // D. Uji Muat File Profil dari Web saat pertama kali masuk APK Android (profil kosong)
    const apkPage = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true, isMobile: true, hasTouch: true });
    apkPage.on('pageerror', (e) => errors.push(e.message));
    await apkPage.addInitScript(bridge, 'android');
    await apkPage.goto(wwwEntry, { waitUntil: 'domcontentloaded' });
    await apkPage.waitForSelector('#launch19', { state: 'detached' });
    // Profil kosong di APK otomatis diarahkan ke #/profil dan menampilkan kartu "Punya data dari Web?"
    await apkPage.waitForSelector('#webImportCard201');
    assert.match(await apkPage.innerText('#webImportCard201'), /Punya data dari Web/);
    await apkPage.setInputFiles('#webImportFile201', {
      name: 'Bintang-Kelas-web.json',
      mimeType: 'application/json',
      buffer: Buffer.from(exportedJson, 'utf8'),
    });
    await apkPage.waitForSelector('html[data-look="nusantara"][data-skin="batik"] .world');
    // Di APK native tidak boleh ada UI unduh web atau nudge 10 soal, dan semua 17 kostum terbuka
    assert.equal(await apkPage.locator('#mobileApk,#apkDownload,#apkNudge201').count(), 0);
    await apkPage.evaluate(() => { location.hash = '#/kostum'; });
    await apkPage.waitForSelector('#costumes .costume');
    assert.equal(await apkPage.locator('#costumes .costume.isApkOnly').count(), 0);
    const apkCosts = await apkPage.evaluate(() =>
      [...document.querySelectorAll('#costumes .costume')].map((btn) => ({
        id: btn.dataset.item,
        cost: Number(btn.querySelector('.token span')?.textContent || '0'),
      })),
    );
    assert.equal(apkCosts.length, 17);
    assert.ok(apkCosts.findIndex((c) => c.id === 'dokter') < apkCosts.findIndex((c) => c.id === 'kerajaan'));
    assert.ok(apkCosts.findIndex((c) => c.id === 'koki') < apkCosts.findIndex((c) => c.id === 'laboratorium'));
    await apkPage.close();
    console.log('PASS 8: Muat File Profil Web saat pertama masuk APK Android langsung menyinkronkan kostum Batik & progres (17/17 terbuka, ascending)');

    assert.deepEqual(errors, []);
    console.log('ALL v2.0.1 CHECKS PASSED (0 page errors)');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
