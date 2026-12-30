const { chromium } = require('playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const mock = require('./bridge-mock.cjs');
const entry = pathToFileURL(
  process.env.APK_ENTRY || 'android/app/src/main/assets/public/index.html',
).href;
const shots = process.env.KOKO_SHOTS;
if (shots) fs.mkdirSync(shots, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: 'msedge' }),
    errors = [];
  const p = await browser.newPage({
    offline: true,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const snap = async (name) => {
    if (!shots) return;
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    });
    await p.screenshot({ path: path.join(shots, name + '.png'), animations: 'disabled' });
  };
  p.on('pageerror', (e) => {
    errors.push(e.message);
    console.log('JS error', e.message);
  });
  p.on('dialog', (d) => d.accept());
  p.setDefaultTimeout(6800);
  const click = (sel) => p.locator(sel).first().click(),
    text = (sel) => p.locator(sel).first().innerText();
  const route = async (r) => {
    await p.goto(entry + '#/' + r);
    await p.waitForTimeout(60);
  };
  const pin = async (n = '4321') => {
    await p.fill('#parentPin', n);
    if (await p.locator('#repeatPin').count()) await p.fill('#repeatPin', n);
    await click('#pinGate [type=submit]');
  };
  const noGreet = async () => {
    if (await p.locator('#kokoWelcome').count())
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());
  };
  const family = () =>
    p.evaluate(async () => {
      await KokoDevice.flush();
      return JSON.parse(KokoDevice.read('bk_family_v2'));
    });
  const drag = async (from, to) => {
    const xy = async (s) => {
      const b = await p.locator(s).boundingBox();
      return [b.x + b.width / 2, b.y + b.height / 2];
    };
    const src = await xy(from),
      dest = await xy(to);
    await p.mouse.move(...src);
    await p.mouse.down();
    await p.mouse.move(...dest, { steps: 14 });
    await p.mouse.up();
  };
  try {
    await p.addInitScript(mock, 'android');
    await p.addInitScript(() => {
      if (!sessionStorage.getItem('bintang-kelas-v1'))
        sessionStorage.setItem(
          'bintang-kelas-v1',
          JSON.stringify({
            bk_profil_v1: JSON.stringify({ nama: 'Rani', kelas: 3 }),
            bk_options_v2: JSON.stringify({ sound: false }),
            bk_progres_v1: JSON.stringify({
              'G-angka-0-kelas3': {
                benar: 3,
                total: 3,
                stars: 3,
                ts: 100,
                title: 'Perkalian',
                href: 'misi/angka/0/3',
              },
            }),
            bk_galaksi_v1: JSON.stringify({
              bought: { orbit: 0, laut: 3 },
              best: { 'G-angka-0-kelas3': 3, 'kuis-3': 2 },
              active: 'laut',
            }),
            bk_last: JSON.stringify({ href: '#/bab/3/matematika/0', title: 'Latihan' }),
          }),
        );
    });
    await p.goto(entry);
    await p.waitForSelector('#launch19');
    await p.waitForSelector('#launch19', {state:'detached'});
    assert.equal(await p.getAttribute('html', 'data-look'), 'laut');
    assert.equal(await text('[data-balance]'), '2');
    await snap('peta');
    await click('#dockProfile');
    await snap('profil');
    await click('#chooseChild');
    await click('#newChild');
    await pin();
    await p.fill('#kidName', 'Bima');
    await p.selectOption('#kidGrade', '3');
    await click('#editKid [type=submit]');
    assert.equal(await p.locator('#kokoWelcome').count(),0);
    await noGreet();
    await p.waitForSelector('html[data-look=orbit]');
    assert.equal((await family()).children.length, 2);
    assert.equal(await text('[data-balance]'), '0');
    await click('#dockProfile');
    await click('#chooseChild');
    await snap('keluarga');
    await click('[data-switch="awal"]');
    await noGreet();
    assert.equal(await text('[data-balance]'), '2');
    await click('#dockProfile');
    await click('#openParent');
    await pin('2222');
    await p.waitForSelector('.familyError:not(:empty)');
    await p.waitForFunction(() =>
      document.querySelector('.familyError').innerText.includes('belum cocok'),
    );
    assert.ok(!(await p.locator('#addChild').count()));
    await pin();
    await p.waitForSelector('#addChild');
    await snap('orangtua');
    await click('#xFamily');
    console.log('Upgrade from v1, separate balance/appearance, parent PIN and rejection OK');
    await route('kuis/3');
    await p.waitForSelector('.taskHead');
    const wrong = await p.evaluate(() =>
      [...document.querySelectorAll('[data-opt]')].findIndex((b) => b.innerText.trim() !== '35'),
    );
    await click('[data-opt="' + wrong + '"]');
    await p.waitForSelector('.try');
    await p.getByRole('button', { name: '35', exact: true }).click();
    await p.waitForSelector('.good');
    assert.ok(await p.evaluate(() => !!calls['KokoTools.pulse']));
    await route('progres');
    assert.match(await text('.coachInvite b'), /Pengurangan/);
    await click('.coachInvite');
    await p.waitForSelector('.coachHint');
    await snap('latihan');
    for (let j = 0; j < 3; j++) {
      const nums = (await text('#coachPanel .question')).match(/\d+/g).map(Number);
      await p.getByRole('button', { name: String(nums[0] - nums[1]), exact: true }).click();
      await click('#next');
    }
    await p.waitForSelector('#repeatCoach');
    await click('#repeatCoach');
    assert.match(await text('.coachBubble'), /Tantangan/);
    await route('progres');
    await click('.coachReport details summary');
    await snap('progres');
    const scores = await p.locator('.score').count();
    await click('[data-clear]');
    await p.waitForSelector('#parentPin');
    await click('#pinCancel');
    assert.equal(await p.locator('.score').count(), scores);
    assert.ok((await family()).children[0].data.bk_coach_v1[0].mistakes >= 1);
    console.log(
      'Wrong answer, personalized coaching, mastery increase, haptics and protected deletion OK',
    );
    await route('misi/angka/1/3');
    await p.waitForSelector('[data-left]');
    await drag('[data-left="0"]', '[data-right="0"]');
    assert.match(await text('#countPairs'), /1\/3/);
    await route('lab');
    await snap('lab');
    await click('a[href="#/urutan"]');
    await p.waitForSelector('[data-tile]');
    await snap('susun');
    for (const dir of [1, -1]) {
      const numbers = await p.locator('[data-tile]').allTextContents();
      const order = numbers.slice().sort((a, b) => (a - b) * dir);
      const tile = (i) => '[data-tile="' + i + '"]';
      for (let i = 0; i < numbers.length; i++) {
        const j = numbers.indexOf(order[i]);
        if (i === j) continue;
        if (dir === 1) await drag(tile(i), tile(j));
        else {
          await click(tile(i));
          await click(tile(j));
        }
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
      }
      assert.deepEqual(await p.locator('[data-tile]').allTextContents(), order);
      await click('#checkPath');
      await p.waitForSelector('#pathFeedback .good');
      await click('#checkPath');
    }
    await p.waitForSelector('#rocketBar');
    await snap('roket');
    const range = await p.locator('#rocketBar').boundingBox();
    await p.mouse.click(range.x + range.width / 2, range.y + range.height / 2);
    await click('#checkPath');
    await p.waitForSelector('#pathFeedback .good');
    await click('#checkPath');
    await p.waitForSelector('#newPath');
    assert.match(await text('.result'), /3 dari 3/);

    await click('#dockProfile');
    await click('#copyPanel summary');
    await click('#saveBackup');
    await pin();
    await p.waitForFunction(() => window.calls['KokoTools.save']?.data);
    const data = JSON.parse(await p.evaluate(() => calls['KokoTools.save'].data));
    assert.equal(data.version, 2);
    assert.equal(data.profile.nama, 'Rani');
    assert.ok(data.history.length > 0);
    assert.ok(!JSON.stringify(data).includes('Bima'));
    assert.ok(!data.guard && !data.children && !data.pin);
    const inputFile = {
      name: 'test.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(data)),
    };
    const before = (await family()).children;
    for (let i = 0; i < 2; i++) {
      if (i === 1) {
        await click('#dockProfile');
        await click('#copyPanel summary');
      }
      await p.setInputFiles('#loadBackup', inputFile);
      await pin();
      await p.waitForSelector('#profil', { state: 'hidden' });
      assert.deepEqual((await family()).children[0].data.bk_galaksi_v1, before[0].data.bk_galaksi_v1);
      assert.deepEqual((await family()).children[0].data.bk_coach_v1, before[0].data.bk_coach_v1);
      assert.deepEqual((await family()).children[1], before[1]);
    }
    const legacy = { ...data, version: 1 };
    delete legacy.history;
    await click('#dockProfile');
    await click('#copyPanel summary');
    await p.setInputFiles('#loadBackup', { ...inputFile, buffer: Buffer.from(JSON.stringify(legacy)) });
    await pin();
    await p.waitForSelector('#profil', { state: 'hidden' });
    assert.deepEqual((await family()).children[0].data.bk_coach_v1, before[0].data.bk_coach_v1);
    console.log('Backup limited to active child, protected recovery v1 and v2, repeated import OK');
    const prev = await family();
    const prevBalance = await text('[data-balance]');
    console.log('Drag matching, tap/drag sequencing, slider, report OK');
    await click('#dockProfile');
    await p.check('#liteMode');
    await p.uncheck('#vibrate');
    await click('#profileForm [type=submit]');
    assert.equal(await p.locator('html.lite.still').count(), 1);
    await p.evaluate(async () => {
      await KokoDevice.flush();
      localStorage.clear();
    });
    await p.goto(entry+'#/');
    await p.reload();
    await p.waitForSelector('#launch19',{state:'detached'});
    assert.equal(await p.locator('#familyDialog[open]').count(),0);
    await click('#fastChild');
    await p.waitForSelector('[data-switch]');
    await click('[data-switch="awal"]');
    await p.waitForSelector('.world');
    assert.equal(await p.locator('#kokoWelcome').count(), 0);
    assert.equal(await text('[data-balance]'), prevBalance);
    await click('#dockProfile');
    await click('#chooseChild');
    await click('[data-switch]:nth-child(2)');
    await noGreet();
    assert.equal(await p.locator('html.lite').count(), 0);
    assert.equal(await text('[data-balance]'), '0');
    await route('progres');
    assert.equal(await p.locator('.score').count(), 0);
    await click('#dockProfile');
    await click('#openParent');
    await pin();
    await click('[data-manage]:nth-child(2)');
    await click('#removeChild');
    await click('#eraseKid');
    await p.waitForSelector('html.lite');
    const final = await family();
    assert.equal(final.children.length, 1);
    assert.deepEqual(final.children[0].data.bk_progres_v1, prev.children[0].data.bk_progres_v1);
    assert.deepEqual(final.children[0].data.bk_galaksi_v1, prev.children[0].data.bk_galaksi_v1);

    await click('#dockProfile');
    await click('#openParent');
    await pin();
    await click('#changePin');
    await pin('1397');
    await p.waitForSelector('#addChild');
    await click('#xFamily');
    await click('#dockProfile');
    await click('#openParent');
    for (let i = 0; i < 5; i++) {
      await pin();
      await p.waitForFunction(() => !document.querySelector('#pinGate [type=submit]').disabled);
    }
    assert.match(await text('#pinGate .familyError'), /30 detik/);
    await pin('1397');
    assert.equal(await p.locator('#addChild').count(), 0);
    await p.evaluate(() => {
      const seed = Date.now();
      Date.now = () => seed + 31000;
    });
    await pin('1397');
    await p.waitForSelector('#addChild');
    await click('#xFamily');
    console.log(
      'Parent PIN changed, 5 wrong attempts trigger cooldown, correct PIN works after cooldown',
    );
    assert.deepEqual(errors, []);
    console.log('Reopen, lite mode, profile switch, confirmed deletion and intact first child OK');
  } catch (e) {
    await snap('failed');
    console.error((await p.locator('body').innerText()).slice(-400));
    throw e;
  } finally {
    await browser.close();
  }
})();
