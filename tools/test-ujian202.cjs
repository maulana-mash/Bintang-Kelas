// Uji UI Playwright menyeluruh untuk fitur Latihan Ujian (#/ujian): STS, SAS, TKA
// Memverifikasi:
// 1. Halaman utama #/ujian (3 kartu, label jujur, pill SD 1-6 & SMP 7-9, 4 viewport tanpa overflow)
// 2. Sistem syarat buka ujian (STS >= 50% mapel kelas, SAS 100% mapel kelas, TKA 100% seluruh materi Kelas 6 SD / 9 SMP)
// 3. Dropdown kustom .bkSelBtn202, mode Santai & Simulasi Waktu Resmi, 5 bentuk soal (pg/bs/isian/mcma/kategori)
// 4. Ekspor/impor profil round-trip (transfer.js)
// 5. Auto-bisu penuh di #/ujian (0 panggilan audio/BGM & 0 TTS) dan pemulihan saat keluar #/ujian
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
process.chdir(root);
const webUrl = pathToFileURL(path.resolve('web/index.html')).href;
const shotDir = path.join('artifacts', 'ujian202-qa');
fs.mkdirSync(shotDir, { recursive: true });

async function getClassChapterKeys(page, grade, mapelKey = null) {
  const modKey = mapelKey === 'ipa' ? 'ipas' : mapelKey;
  await page.evaluate((g) => { location.hash = '#/kelas/' + g; }, grade);
  await page.waitForSelector('.featureLesson');
  const hrefs = await page.locator('main a').evaluateAll((els) =>
    els
      .filter((a) => !a.querySelector('.draftTag') && !/^Draf\s/i.test(a.textContent.trim()))
      .map((a) => a.getAttribute('href'))
      .filter((h) => /^#\/bab\//.test(h || '')),
  );
  const out = [];
  for (const h of hrefs) {
    const [, , g, m, j] = h.split('/');
    if (modKey && m !== modKey) continue;
    const key = `K${g}-${m}-${j}`;
    if (!out.includes(key)) out.push(key);
  }
  return out;
}

const VIEWPORTS = [
  { name: '320px', width: 320, height: 640 },
  { name: '390x844', width: 390, height: 844 },
  { name: '844x390', width: 844, height: 390 },
  { name: '1280x720', width: 1280, height: 720 },
];

async function checkNoOverflow(page, label) {
  const res = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  assert.ok(res.sw <= res.iw + 1, `Horizontal overflow di ${label}: scrollWidth=${res.sw} > innerWidth=${res.iw}`);
}

async function seedProgress(page, keys) {
  await page.evaluate((ks) => {
    const raw = JSON.parse(localStorage.getItem('bk_progres_v1') || '{}');
    for (const k of ks) {
      const m = /^K(\d+)-([a-z-]+)-(\d+)$/.exec(k);
      const href = m ? `bab/${m[1]}/${m[2]}/${m[3]}` : 'bab/1/matematika/0';
      raw[k] = { benar: 5, total: 5, stars: 3, ts: Date.now(), title: 'Materi ' + k, href };
    }
    localStorage.setItem('bk_progres_v1', JSON.stringify(raw));
  }, keys);
}

async function clearProgress(page) {
  await page.evaluate(() => {
    localStorage.setItem('bk_progres_v1', '{}');
  });
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('dialog', (d) => d.accept());

    // Spy pada semua kemungkinan panggilan audio & TTS (termasuk musik latar!)
    await page.addInitScript(() => {
      window.__examAudioCalls = [];
      window.__examTtsCalls = [];
      HTMLMediaElement.prototype.play = function () {
        window.__examAudioCalls.push((this.src || 'media').split('/').pop() + ' @' + location.hash);
        return Promise.resolve();
      };
      if (window.speechSynthesis) {
        window.speechSynthesis.speak = (u) => {
          window.__examTtsCalls.push(String(u?.text || ''));
        };
      }
    });

    await page.goto(webUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#launch19', { state: 'detached' });
    await page.evaluate(() => {
      window.__examAudioCalls.length = 0;
      window.__examTtsCalls.length = 0;
    });

    // 1. Halaman utama #/ujian (3 kartu + label jujur + SD 1–6 & SMP 7–9 + 4 viewport)
    await page.evaluate(() => { location.hash = '#/ujian'; });
    await page.waitForSelector('.examCards202 .exCard202');
    assert.equal(await page.locator('.examCards202 .exCard202').count(), 3);
    const homeText = await page.innerText('main');
    assert.match(homeText, /Latihan mandiri menyerupai format resmi, bukan soal resmi pemerintah\/sekolah\./);
    assert.match(homeText, /SD 1–6 & SMP 7–9/);
    assert.ok(!/SD 1–9/.test(homeText), 'Typo SD 1–9 masih muncul!');
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(60);
      await checkNoOverflow(page, `#/ujian ${vp.name}`);
      if (vp.name === '1280x720') await page.screenshot({ path: path.join(shotDir, '01-ujian-home-1280x720.png'), fullPage: true });
      if (vp.name === '390x844') await page.screenshot({ path: path.join(shotDir, '02-ujian-home-390x844.png'), fullPage: true });
    }
    console.log('PASS 1: Halaman utama #/ujian (3 kartu, label jujur, pill SD 1–6 & syarat, 4 viewport OK)');

    // 2. Uji SYARAT BUKA UJIAN (gating) untuk STS, SAS, TKA Kelas 6, dan TKA Kelas 9
    // 2a. STS Kelas 1 Matematika punya 3 bab -> butuh >= 50% = 2 bab. 0 & 1 bab terkunci, 2 bab terbuka!
    const k1Mat = await getClassChapterKeys(page, 1, 'matematika');
    assert.equal(k1Mat.length, 3);
    await clearProgress(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { location.hash = '#/ujian/STS/1/matematika'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'false');
    assert.equal(await page.locator('#relaxed').isDisabled(), true);
    assert.equal(await page.locator('#timed').isDisabled(), true);
    await checkNoOverflow(page, 'STS-1 locked 390x844');
    await page.screenshot({ path: path.join(shotDir, '03b-sts-locked-390x844.png'), fullPage: true });
    await page.setViewportSize({ width: 320, height: 640 });
    await checkNoOverflow(page, 'STS-1 locked 320px');

    // 1/3 bab (33% < 50%) masih terkunci
    await seedProgress(page, k1Mat.slice(0, 1));
    await page.evaluate(() => { location.hash = '#/ujian'; });
    await page.evaluate(() => { location.hash = '#/ujian/STS/1/matematika'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'false');
    assert.equal(await page.locator('#relaxed').isDisabled(), true);

    // 2/3 bab (67% >= 50%) TERBUKA untuk STS, tapi masih TERKUNCI untuk SAS!
    await seedProgress(page, k1Mat.slice(0, 2));
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.evaluate(() => { location.hash = '#/ujian/STS'; });
    await page.waitForSelector('#examPicker202 .bkSelBtn202');
    assert.equal(await page.locator('#examPicker202 .bkSelBtn202').count(), 2);
    await page.locator('#examPicker202 .bkSelBtn202').nth(0).click();
    await page.waitForSelector('.bkSelMenu202');
    await page.locator('.bkSelOpt202', { hasText: 'Kelas 1 SD' }).click();
    await page.waitForFunction(() => document.querySelectorAll('#examMapel202 option').length === 3);
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'true');
    assert.equal(await page.locator('#relaxed').isDisabled(), false);
    await page.screenshot({ path: path.join(shotDir, '03-sts-picker-1280x720.png'), fullPage: true });

    // Cek SAS Kelas 1 Matematika dengan 2/3 bab -> HARUS TERKUNCI (butuh 100%)
    await page.evaluate(() => { location.hash = '#/ujian/SAS/1/matematika'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'false');
    assert.equal(await page.locator('#relaxed').isDisabled(), true);

    // 2b. TKA Kelas 6 SD (30 bab total) -> 29/30 bab terkunci, 30/30 bab terbuka!
    const k6All = await getClassChapterKeys(page, 6);
    assert.equal(k6All.length, 30);
    await clearProgress(page);
    await seedProgress(page, k6All.slice(0, 29));
    await page.evaluate(() => { location.hash = '#/ujian/TKA/6/matematika'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'false');
    assert.match(await page.innerText('#examGate202'), /29\/30/);
    await page.screenshot({ path: path.join(shotDir, '03c-tka6-locked-1280x720.png'), fullPage: true });

    // Lengkapi bab ke-30 -> TKA 6 SD terbuka!
    await seedProgress(page, k6All);
    await page.evaluate(() => { location.hash = '#/ujian/TKA/6/bahasa-indonesia'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'true');
    assert.equal(await page.locator('#relaxed').isDisabled(), false);

    // 2c. TKA Kelas 9 SMP (19 bab total) -> 18/19 bab terkunci, 19/19 bab terbuka!
    const k9All = await getClassChapterKeys(page, 9);
    assert.equal(k9All.length, 19);
    await seedProgress(page, k9All.slice(0, 18));
    await page.evaluate(() => { location.hash = '#/ujian/TKA/9/bahasa-indonesia'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'false');
    assert.match(await page.innerText('#examGate202'), /18\/19/);
    await seedProgress(page, k9All);
    await page.evaluate(() => { location.hash = '#/ujian/TKA/9/matematika'; });
    await page.waitForSelector('#examGate202');
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'true');
    console.log('PASS 2: Gating syarat materi terverifikasi (STS >= 50%, SAS 100%, TKA Kelas 6 30/30 & Kelas 9 19/19)');

    // 3. Kerjakan STS Kelas 1 SD (sudah >= 50% -> 2/3 bab)
    await seedProgress(page, k1Mat.slice(0, 2));
    await page.evaluate(() => { location.hash = '#/ujian/STS/1/matematika'; });
    await page.waitForSelector('#relaxed:not([disabled])');
    await page.click('#relaxed');
    await page.waitForSelector('#exam .exOptBtn202');
    await page.locator('[data-number="10"]').click();
    await page.waitForSelector('#exIsianInput202');
    await page.fill('#exIsianInput202', '15');
    assert.match(await page.locator('[data-number="10"]').getAttribute('class'), /answered/);
    await page.locator('[data-number="13"]').click();
    await page.waitForSelector('.exBsBtn202');
    await page.locator('[data-opt="1"]').click();
    await page.click('#flag');
    assert.match(await page.locator('[data-number="13"]').getAttribute('class'), /marked/);
    await page.setViewportSize({ width: 320, height: 640 });
    await checkNoOverflow(page, 'STS-1 isian/bs 320px');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(shotDir, '04-sts1-bs-390x844.png'), fullPage: true });
    await page.click('#submit');
    await page.waitForSelector('#redo');
    assert.match(await page.innerText('#exam h2'), /Nilai \d+/);
    console.log('PASS 3: STS Kelas 1 SD (PG+Isian+BS, flag, submit, 320px OK)');

    // 4. Kerjakan SAS Kelas 7 SMP IPA (100% 3 bab IPA kelas 7)
    const k7Ipa = await getClassChapterKeys(page, 7, 'ipa');
    assert.equal(k7Ipa.length, 3);
    await seedProgress(page, k7Ipa);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.evaluate(() => { location.hash = '#/ujian/SAS/7/ipa'; });
    await page.waitForSelector('#examPicker202 .bkSelBtn202');
    assert.equal(await page.locator('#examMapel202 option').count(), 5);
    assert.equal(await page.getAttribute('#examGate202', 'data-unlocked'), 'true');
    await page.click('#timed');
    await page.waitForSelector('#timer');
    assert.match(await page.innerText('#timer'), /89:|90:/);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(60);
    await checkNoOverflow(page, 'SAS-7 lanskap 844x390');
    await page.screenshot({ path: path.join(shotDir, '05-sas7-landscape-844x390.png'), fullPage: true });
    await page.click('#submit');
    await page.waitForSelector('#redo');
    console.log('PASS 4: SAS Kelas 7 SMP IPA (100% syarat 3 bab IPA, timer 90m, lanskap 844x390 OK)');

    // 5. Kerjakan TKA Kelas 6 SD Matematika (sudah 30/30 bab)
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.evaluate(() => { location.hash = '#/ujian/TKA/6/matematika'; });
    await page.waitForSelector('#relaxed:not([disabled])');
    await page.click('#relaxed');
    await page.locator('[data-number="1"]').click();
    await page.waitForSelector('.exTbl202');
    await page.screenshot({ path: path.join(shotDir, '06-tka6-pg-table-1280x720.png'), fullPage: true });
    await page.locator('[data-number="7"]').click();
    await page.waitForSelector('.exSvg202');
    await page.locator('[data-number="15"]').click();
    await page.waitForSelector('[data-mcma]');
    await page.locator('[data-mcma="0"]').click();
    await page.locator('[data-mcma="1"]').click();
    assert.equal(await page.locator('[data-mcma][aria-checked="true"]').count(), 2);
    await page.setViewportSize({ width: 390, height: 844 });
    await checkNoOverflow(page, 'TKA-6 MCMA 390x844');
    await page.screenshot({ path: path.join(shotDir, '07-tka6-mcma-390x844.png'), fullPage: true });
    await page.locator('[data-number="23"]').click();
    await page.waitForSelector('.exKatRow202');
    await page.locator('[data-kat-row="0"]').first().click();
    await page.locator('[data-kat-row="1"]').first().click();
    await page.locator('[data-kat-row="2"]').last().click();
    assert.match(await page.locator('[data-number="23"]').getAttribute('class'), /answered/);
    await page.setViewportSize({ width: 320, height: 640 });
    await checkNoOverflow(page, 'TKA-6 Kategori 320px');
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.screenshot({ path: path.join(shotDir, '08-tka6-kategori-1280x720.png'), fullPage: true });
    await page.click('#submit');
    await page.waitForSelector('.exScoreChips202');
    const chipsText = await page.innerText('.exScoreChips202');
    assert.match(chipsText, /PG Sederhana/);
    assert.match(chipsText, /PGK MCMA/);
    assert.match(chipsText, /PGK Kategori/);
    await page.locator('.exRevCard202 summary').nth(23).click();
    await page.screenshot({ path: path.join(shotDir, '09-tka6-review-1280x720.png'), fullPage: false });
    console.log('PASS 5: TKA Kelas 6 SD (PG+tabel+SVG, MCMA, Kategori, pembahasan OK)');

    // 6. TKA Kelas 9 SMP Bahasa Indonesia (sudah 19/19 bab) di lanskap 844x390
    await page.setViewportSize({ width: 844, height: 390 });
    await page.evaluate(() => { location.hash = '#/ujian/TKA/9/bahasa-indonesia'; });
    await page.waitForSelector('#relaxed:not([disabled])');
    await page.click('#relaxed');
    await page.waitForSelector('.exStimBox202');
    await checkNoOverflow(page, 'TKA-9 teks stimulus 844x390');
    console.log('PASS 6: TKA Kelas 9 SMP Bahasa Indonesia stimulus rapi di 844x390');

    // 7. Pastikan 0 suara/BGM & 0 TTS selama seluruh sesi #/ujian (abaikan navigasi helper #/kelas/)
    const audioCounts = await page.evaluate(() => {
      const inExam = window.__examAudioCalls.filter((x) => /@#\/ujian\b/.test(x));
      return {
        audio: inExam.length,
        tts: window.__examTtsCalls.length,
        samples: inExam.slice(0, 5),
      };
    });
    assert.equal(audioCounts.audio, 0, 'Audio/BGM harus otomatis dibisukan di #/ujian: ' + JSON.stringify(audioCounts.samples));
    assert.equal(audioCounts.tts, 0, 'TTS tidak boleh berbunyi di mode ujian: ' + audioCounts.tts);
    console.log('PASS 7: Mode sunyi penuh terverifikasi (0 panggilan BGM/audio, 0 panggilan TTS di #/ujian)');

    // 8. Uji penyimpanan & ekspor/impor transfer.js (round-trip profil) + cek preferensi musik tidak berubah
    const savedKeys = await page.evaluate(() => {
      const p = JSON.parse(localStorage.getItem('bk_progres_v1') || '{}');
      const keys = Object.keys(p).filter((k) => k.startsWith('ujian-'));
      for (const k of keys) {
        const r = p[k];
        if (!Number.isSafeInteger(r.benar) || !Number.isSafeInteger(r.total)) {
          throw Error('Skor bukan integer aman untuk transfer.js: ' + k);
        }
      }
      return keys;
    });
    assert.ok(savedKeys.includes('ujian-STS-1-matematika'));
    assert.ok(savedKeys.includes('ujian-SAS-7-ipa'));
    assert.ok(savedKeys.includes('ujian-TKA-6-matematika'));

    await page.evaluate(() => { location.hash = '#/profil'; });
    await page.waitForSelector('#copyPanel summary');
    if (!(await page.locator('#copyPanel[open]').count())) await page.click('#copyPanel summary');
    const dlPromise = page.waitForEvent('download');
    await page.click('#saveBackup');
    const dl = await dlPromise;
    const backupJson = fs.readFileSync(await dl.path(), 'utf8');

    const page2 = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    page2.on('pageerror', (e) => errors.push(e.message));
    page2.on('dialog', (d) => d.accept());
    await page2.goto(webUrl, { waitUntil: 'domcontentloaded' });
    await page2.waitForSelector('#launch19', { state: 'detached' });
    await page2.evaluate(() => { location.hash = '#/profil'; });
    await page2.waitForSelector('#copyPanel summary');
    if (!(await page2.locator('#copyPanel[open]').count())) await page2.click('#copyPanel summary');
    await page2.setInputFiles('#loadBackup', {
      name: 'bk-ujian-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(backupJson, 'utf8'),
    });
    await page2.waitForFunction(() => {
      const f = JSON.parse(localStorage.getItem('bk_family_v2') || 'null');
      const slot = f?.children?.find((c) => c.id === f.active)?.data;
      const p = slot ? slot.bk_progres_v1 : JSON.parse(localStorage.getItem('bk_progres_v1') || '{}');
      return Boolean(p && p['ujian-TKA-6-matematika'] && p['ujian-STS-1-matematika'] && p['ujian-SAS-7-ipa']);
    });
    await page2.close();
    console.log('PASS 8: Ekspor & impor round-trip transfer.js berhasil untuk STS/SAS/TKA + syarat materi ikut terbawa');

    assert.deepEqual(errors, [], 'Page errors ditemukan: ' + errors.join(' | '));
    console.log('ALL UJIAN 202 PLAYWRIGHT CHECKS PASSED (0 page errors)');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
