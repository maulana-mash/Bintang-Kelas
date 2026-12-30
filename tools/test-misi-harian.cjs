// Uji offline di profil browser sementara. Jalankan node web/build.cjs lebih dulu.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.resolve(__dirname, '../web/index.html')).href;

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(5000);
    await page.addInitScript(() => {
      localStorage.bk_options_v2 = JSON.stringify({ sound: false, voice: false, music: false, still: true });
      localStorage.bk_profil_v1 ??= JSON.stringify({ nama: '', kelas: 9 });
    });
    const $ = (s) => page.locator(s);
    const row = (id) => $('.dailyRow[data-daily-id="' + id + '"]');
    const home = async () => {
      await page.evaluate(() => { location.hash = '#/'; });
      await page.waitForSelector('#homeDailyBtn');
    };
    const open = async (n) => {
      await home();
      await $('#homeDailyBtn').click();
      await page.waitForSelector('.dailyDialog[open]');
      assert.equal(await $('.dailyRow').count(), 3);
      assert.equal(await $('.dailyRow.done').count(), n);
      assert.equal(await $('.dailyMeter .filled').count(), n);
      assert.equal(await $('#homeDailyBtn b').textContent(), n + '/3');
      assert.equal(await $('#mobileDaily [data-daily-count]').textContent(), n + '/3');
      assert.equal(await $('#dailySummary strong').textContent(), n + ' / 3 kegiatan selesai');
      assert.ok(await $('.dailyDialog').evaluate((d) => d.scrollWidth <= d.clientWidth));
      for (const el of await $('.dailyRow.done').all()) {
        assert.equal((await el.locator('.dailyStatus').textContent()).trim(), 'Selesai');
        assert.equal(await el.locator('.dailyStatus svg').count(), 1);
        assert.ok(await el.evaluate((node) => {
          const [r, g, b] = getComputedStyle(node).backgroundColor.match(/\d+/g).map(Number);
          return g > r && g > b;
        }));
      }
    };
    const setDay = async (done, grade = 9, world = 'orbit', date = '') => {
      await page.evaluate(({ done, grade, world, date }) => {
        const now = new Date();
        const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
        localStorage.bk_daily_v1 = JSON.stringify({ date: date || today, done });
        localStorage.bk_profil_v1 = JSON.stringify({ nama: '', kelas: grade });
        localStorage.bk_galaksi_v1 = JSON.stringify({ active: world, bought: { orbit: 0, laut: 20 }, best: {} });
        window.dispatchEvent(new Event('bk-change'));
        window.dispatchEvent(new Event('hashchange'));
      }, { done, grade, world, date });
    };
    // Selesaikan lewat tombol jawaban dan Lihat hasil, tanpa memanggil fungsi internal.
    const finish = async () => {
      await page.waitForSelector('.task [data-opt]');
      return page.evaluate(() => {
        let questions = 0;
        while (!document.querySelector('.result') && questions < 10) {
          const options = document.querySelectorAll('.task [data-opt]').length;
          for (let i = 0; i < options && !document.querySelector('#next'); i++)
            document.querySelectorAll('.task [data-opt]')[i].click();
          document.querySelector('#next').click();
          questions++;
        }
        if (!document.querySelector('.result')) throw Error('Halaman hasil belum tampil.');
        return questions;
      });
    };
    await page.goto(url);
    await page.waitForSelector('#launch19', { state: 'detached' });
    await open(0);
    assert.equal(await row('eksplorasi').getAttribute('href'), '#/tujuan/orbit/0/9');
    assert.match(await row('eksplorasi').textContent(), /Planet Angka.*5 soal.*Lihat hasil/s);
    await row('eksplorasi').click();
    await page.waitForSelector('#missionPanel .task');
    await open(0);
    await row('pemanasan').click();
    await finish();
    await open(1);
    assert.ok(await row('pemanasan').evaluate((n) => n.classList.contains('done')));
    await row('ulang').click();
    await finish();
    await open(2);
    assert.match(await $('#dailySummary p').textContent(), /Eksplorasi/);
    assert.equal(await $('.dailyRow:not(.done)').getAttribute('data-daily-id'), 'eksplorasi');
    await row('eksplorasi').click();
    assert.equal(await finish(), 5);
    await open(3);
    assert.match(await $('#dailySummary p').textContent(), /Penjelajah Harian/);
    assert.match(await row('eksplorasi').textContent(), /Planet Angka/);
    await row('eksplorasi').click();
    assert.equal(await finish(), 5);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.bk_daily_v1).streak), 1);
    await home();
    await page.reload();
    await page.waitForSelector('#launch19', { state: 'detached' });
    await open(3);
    console.log('PASS 0/3 → 3/3, tujuan 5 soal, warna & centang, main lagi, lencana dan muat ulang');
    await setDay(['kuis-9', 'A-9-plus-1'], 0, 'laut', '2001-01-01');
    await open(0);
    assert.equal(await row('pemanasan').getAttribute('href'), '#/main/tunas/0');
    assert.equal(await row('eksplorasi').getAttribute('href'), '#/tujuan/laut/0/0');
    assert.match(await row('eksplorasi').innerText(), /Karang/);
    await row('pemanasan').click();
    await finish();
    await open(1);
    await page.evaluate(() => { location.hash = '#/lab/paud-warna'; });
    for (const i of [0, 1, 2]) await $('[data-choice="' + i + '"]').click();
    await open(2);
    assert.match(await row('eksplorasi').innerText(), /Warna/i);
    assert.equal(await $('.dailyRow:not(.done)').getAttribute('data-daily-id'), 'ulang');
    await page.evaluate(() => { location.hash = '#/tujuan/laut/0/0'; });
    assert.equal(await finish(), 5);
    await open(2);
    console.log('PASS hari baru, PAUD tema laut, tantangan Lab, tanpa hitung ganda');
    await page.setViewportSize({width: 320, height: 568});
    await setDay(['G-v19-orbit-angka-9', 'G-v19-orbit-kata-9']);
    await open(2);
    assert.match(await $('.dailyList').innerText(), /Misi tambahan/);
    await page.setViewportSize({width: 1440, height: 766});
    await setDay(['kuis-3', 'A-3-plus-0'], 3);
    await open(2);
    assert.equal(await row('eksplorasi').getAttribute('href'), '#/tujuan/orbit/0/3');
    await page.evaluate(() => {
      const slot = (id, daily) => ({ id, data: { bk_profil_v1: { nama: id, kelas: 3 }, bk_daily_v1: daily } });
      localStorage.bk_family_v2 = JSON.stringify({
        active: 'Satu', children: [slot('Satu', JSON.parse(localStorage.bk_daily_v1)), slot('Dua', null)],
      });
    });
    await page.reload();
    await page.waitForSelector('#launch19', { state: 'detached' });
    await open(2);
    await $('#closeDaily').click();
    await $('#fastChild').click();
    await $('[data-switch="Dua"]').click();
    await open(0);
    await row('eksplorasi').click();
    await finish();
    await open(1);
    await $('#closeDaily').click();
    await $('#fastChild').click();
    await $('[data-switch="Satu"]').click();
    await open(2);
    console.log('PASS progres terpisah untuk dua profil keluarga');
    assert.deepEqual(errors, []);
    console.log('PASS progres lama, kelas SD, SMP, HP kecil dan desktop');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exitCode = 1; });
