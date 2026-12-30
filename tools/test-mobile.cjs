// Simulasi antarmuka JS Capacitor. Tetap perlu uji perangkat untuk API native.
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = require('node:path').join(__dirname, '..');
process.chdir(root);
const url = (file) => pathToFileURL(file).href;
const entry = (os) =>
  os === 'android'
    ? process.env.APK_ENTRY || 'android/app/src/main/assets/public/index.html'
    : 'ios/App/App/public/index.html';
const bridgeMock = require('./bridge-mock.cjs');
(async () => {
  const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' }),
    errs = [];
  try {
    const page = async (os) => {
      const p = await b.newPage({
        offline: true,
        viewport: { width: 390, height: 860 },
        hasTouch: true,
        isMobile: true,
      });
      p.setDefaultTimeout(5200);
      p.on('pageerror', (e) => errs.push(e.message));
      p.on('requestfailed', (r) => errs.push(r.url().slice(0, 65)));
      p.on('dialog', (d) => d.accept());
      if (os) await p.addInitScript(bridgeMock, os);
      await p.goto(url(os ? entry(os) : 'web/Bintang-Kelas.html'));
      await p.waitForSelector('.world');
      await p.evaluate(() => document.fonts.ready);
      return p;
    };
    const desktop = await page();
    await desktop.click('#profile');
    await desktop.fill('#name', 'Kiki');
    await desktop.click('#profileForm button[type=submit]');
    await desktop.click('#profil .back');
    // Test migration of a 1.8 score before adding the remaining three stars.
    await desktop.evaluate(()=>localStorage.setItem('bk_progres_v1',JSON.stringify({
      'G-test1':{benar:3,total:3,stars:3,ts:123},
      'G-test2':{benar:2,total:3,stars:2,ts:124}
    })));
    await desktop.goto(url('web/Bintang-Kelas.html')+'#/misi/angka/0/3');
    for (const i of [1, 0, 2]) {
      await desktop.click('[data-opt="' + i + '"]');
      await desktop.click('#next');
    }
    await desktop.click('.rewardLine a');
    await desktop.click('[data-item=laut]');
    await desktop.click('#buy');
    await desktop.click('#yes');
    await desktop.click('#profile');
    await desktop.click('#copyPanel summary');
    const dl = desktop.waitForEvent('download');
    await desktop.click('#saveBackup');
    const backup = await dl;
    const bytes = fs.readFileSync(await backup.path());
    const json = JSON.parse(bytes);
    assert.equal(json.profile.nama, 'Kiki');
    assert.equal(json.bag.active, 'laut');
    await desktop.close();
    for (const os of ['android', 'ios']) {
      const p = await page(os);
      const file = { name: 'koko.json', mimeType: 'application/json', buffer: bytes };
      const open = async () => {
        await p.waitForSelector('#launch19',{state:'detached'});
        if(!await p.locator('#app #profil').count())await p.click('#profile');
        await p.waitForSelector('#app #profil'); if (!(await p.locator('#copyPanel[open]').count())) await p.click('#copyPanel summary');
      };
      assert.ok(await p.locator('html.onPhone.' + os).count());
      await open();
      await p.setInputFiles('#loadBackup', { ...file, buffer: Buffer.from('{"format":"salah"}') });
      await p.waitForFunction(() => !!document.querySelector('#backupResult').textContent);
      assert.equal(await p.getAttribute('html', 'data-look'), 'orbit');
      await p.setInputFiles('#loadBackup', file);
      await p.waitForSelector('html[data-look=laut] .world');
      await p.waitForSelector('#profil', { state: 'hidden' });
      assert.equal(await p.textContent('[data-balance]'), '0');
      assert.equal(await p.locator('.miniStars .done').count(), 0);
      await p.evaluate(async () => {
        await KokoDevice.flush();
        localStorage.clear();
      });
      await p.reload();
      await p.waitForSelector('html[data-look=laut] .world');
      assert.equal(await p.textContent('#profile span:not(.lookAvatar)'), 'Kiki');
      if (process.env.PREVIEW && os === 'android')
        await p.screenshot({ path: process.env.PREVIEW, animations: 'disabled' });
      await open();
      await p.setInputFiles('#loadBackup', file);
      await p.waitForSelector('#profil', { state: 'hidden' });
      await open();
      await p.click('#saveBackup');
      const out = JSON.parse(await p.evaluate(() => calls['KokoTools.save'].data));
      assert.deepEqual(out.bag, json.bag);
      assert.deepEqual(out.scores, json.scores);
      if (os === 'android') {
        await p.evaluate(() => events.backButton({ canGoBack: false }));
        assert.equal(await p.locator('dialog[open]').count(), 0);
      } else await p.keyboard.press('Escape');
      for (const [w, h] of [
        [320, 640],
        [375, 812],
        [390, 844],
        [430, 932],
        [768, 1024],
        [844, 390],
        [926, 428],
        [1024, 768],
      ]) {
        await p.setViewportSize({ width: w, height: h });
        await p.evaluate(() => {
          const root = document.documentElement.style;
          root.setProperty('--safe-area-inset-left', innerWidth > innerHeight ? '42px' : '0px');
          root.setProperty('--safe-area-inset-right', innerWidth > innerHeight ? '42px' : '0px');
        });
        for (const r of [
          '/',
          '/kostum/nusantara',
          '/pratinjau/nusantara',
          '/planet/angka',
          '/misi/angka/0/3',
        ]) {
          await p.goto(url(entry(os)) + '#' + r);
          const ok = await p.evaluate(async () => {
            await Promise.all([...document.images].map((el) => el.decode()));
            return document.documentElement.scrollWidth <= innerWidth + 1;
          });
          if (!ok) errs.push(os + ' ' + w + ' ' + r);
        }
      }
      await p.click('#speak');
      if(os==='android')assert.ok(await p.evaluate(()=>calls['KokoTools.speakNeural']?.text?.length>0&&!calls['TextToSpeech.speak']));
      else assert.equal(await p.evaluate(() => calls['TextToSpeech.speak'].lang), 'id-ID');
      await p.goto(url(entry(os)) + '#/bab/3/matematika/0');
      await p.click('#print');
      assert.ok(await p.evaluate(() => calls['KokoTools.printPage']));
      await p.close();
      console.log(
        os,
        'offline startup, validation, merge, storage, layout, save/voice/print JS calls OK',
      );
    }
    assert.deepEqual(errs, []);
  } finally {
    await b.close();
  }
})();

