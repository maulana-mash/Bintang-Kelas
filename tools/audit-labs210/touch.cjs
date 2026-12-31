// Exercise the public preview in offline Edge with real pointer events on a phone layout.
const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs');
const out = process.argv[2] || path.resolve(__dirname, '../../artifacts/labs210');
fs.mkdirSync(out, { recursive: true });
const url = require('node:url').pathToFileURL(
  process.argv[3] || path.resolve(__dirname, '../../docs/labs210/PRATINJAU.html'),
).href;
const moves = {
  'paud-warna': [200, 104],
  'paud-cat': [382, 136],
  'paud-bentuk': [130, 212],
  'paud-timbang': [90, 113],
  'paud-jam': [135, 150],
  'paud-magnet': [145, 150],
  'paud-hitung': [100, 127],
  'paud-tanaman': [251, 183],
  'sd-magnet': [136, 150],
  'sd-jam': [345, 148],
  'sd-listrik': [320, 86],
  'sd-pecahan': [252, 209],
  'sd-takaran': [380, 110],
  'sd-nilai': [390, 134],
  'sd-jaring': [250, 154],
  'sd-gerhana': [253, 145, 253, 199],
  'sd-gravitasi': [345, 225],
  'sd-ekosistem': [410, 155],
  'sd-gizi': [253, 91],
  'sd-indra': [380, 91],
  'sd-sehat': [201, 161],
  'sd-wujud': [201, 156],
  'sd-datar': [232, 83, 214, 95],
  'sd-cerna': [167, 175],
  'sd-surya': [168, 134],
  'sd-napas': [200, 144],
  'sd-air': [372, 92],
  'sd-peta': [465, 154],
  'sd-budaya': [223, 154],
  'sd-foto': [52, 85, 52, 212],
  'smp-asam-basa': [251, 252],
  'smp-ruang': [238, 120],
  'smp-denah': [255, 134, 152, 103],
  'smp-jantung': [135, 145],
  'smp-energi': [284, 117, 388, 118],
  'smp-tuas': [232, 156, 352, 154],
  'smp-ohm': [85, 135, 85, 181],
  'smp-forensik-detektif': [430, 55],
  'smp-suhu': [103, 158, 103, 70],
  'smp-aljabar': [309, 51],
  'smp-optik': [120, 107, 58, 162],
  'smp-statistik': [82, 191, 82, 56],
  'smp-peluang': [247, 136],
  'smp-koordinat': [341, 85, 198, 193],
  'smp-bunyi': [285, 95, 414, 143],
};
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  try {
    const page = await b.newPage({
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
      offline: true,
    });
    const errors = [],
      results = {};
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(r.url().slice(0, 80)));
    page.setDefaultTimeout(3000);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const cdp = await page.context().newCDPSession(page);
    async function gesture(x, y, a, b) {
      const r = await page.locator('.kl-stage canvas').boundingBox();
      const xy = (x, y) => ({ x: r.x + (r.width * x) / 500, y: r.y + (r.height * y) / 300 });
      if (a == null) {
        const p = xy(x, y);
        return page.touchscreen.tap(p.x, p.y);
      }
      const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
      await touch('touchStart', [xy(x, y)]);
      for (let j = 1; j <= 5; j++)
        await touch('touchMove', [xy(x + ((a - x) * j) / 5, y + ((b - y) * j) / 5)]);
      await touch('touchEnd', []);
    }
    const go = async (id) => {
      await page.evaluate((id) => {
        history.replaceState({}, '', '#' + id);
        render();
      }, id);
      await page.waitForSelector('.kl-stage canvas');
    };
    const shot = (name) => page.screenshot({ path: path.join(out, name + '.png') });
    for (const [id, m] of Object.entries(moves)) {
      await go(id);
      const state = () => page.evaluate(() => JSON.stringify(instance.get()));
      const before = await state();
      assert.equal(await page.locator('.kl-bar').isVisible(), false);
      assert.equal(await page.locator('.kl-lesson p').isVisible(), true);
      assert.ok((await page.locator('.kl-lesson p').textContent()).length > 14);
      assert.ok((await page.locator('.kl-idea').textContent()).length > 10);
      await gesture(...m);
      const after = await state();
      if (before === after && id !== 'smp-peluang' && id !== 'sd-surya') errors.push(id + ' no response');
      results[id] = { before: JSON.parse(before), after: JSON.parse(after) };
      if (['sd-ekosistem', 'sd-listrik', 'sd-cerna', 'sd-peta', 'smp-ruang'].includes(id))
        await shot('sentuh-' + id);
    }
    await go('sd-surya');
    await page.evaluate(() => instance.set({ planet: 'Bumi' }));
    await gesture(168, 134);
    await page.waitForTimeout(150);
    await shot('bumi');
    assert.ok((await page.locator('.kl-hint').textContent()).includes('Usap planet'));
    const globe = page.locator('.kl-stage canvas');
    const { x, y, width, height } = await globe.boundingBox();
    const start = await globe.screenshot();
    const pinchPoints = (r) =>
      [1, -1].map((sign, id) => ({ x: x + width / 2 + sign * r, y: y + height / 2, id }));
    for (const [type, points] of [
      ['touchStart', pinchPoints(34)],
      ['touchMove', pinchPoints(46)],
      ['touchMove', pinchPoints(61)],
      ['touchEnd', []],
    ]) {
      await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
    }
    await page.waitForTimeout(180);
    const zoomed = await globe.screenshot();
    assert.ok(!start.equals(zoomed), 'Pinch did not enlarge planet');
    await gesture(207, 128, 338, 119);
    assert.ok(!zoomed.equals(await globe.screenshot()), 'Swipe did not rotate planet');
    assert.equal(await page.locator('.kl-lesson strong').textContent(), 'Bumi');
    console.log('PASS pinch and swipe on globe');
    const titles = [];
    for (const name of ['Bumi', 'Mars', 'Merkurius', 'Venus', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus']) {
      await page.locator('[data-planet="' + name + '"]').tap();
      if ((await page.locator('.kl-lesson strong').textContent()) !== name)
        errors.push('planet ' + name + ' got ' + (await page.locator('.kl-lesson strong').textContent()));
      titles.push(await page.locator('.kl-lesson p').textContent());
      if (name === 'Saturnus') {
        await shot('saturnus');
        await gesture(235, 99, 346, 116);
        await page.waitForTimeout(200);
      }
    }
    console.log('planet titles', new Set(titles).size, errors);
    await gesture(250, 123);
    await shot('orbit');
    await go('smp-ruang');
    const shapes = await page
      .locator('[data-shape]')
      .evaluateAll((list) => list.map((el) => el.dataset.shape));
    assert.equal(shapes.length, 15);
    for (const name of shapes) {
      await page.locator('[data-shape="' + name + '"]').tap();
      assert.equal(await page.locator('.kl-lesson strong').textContent(), name);
    }
    await go('sd-peta');
    const region = page.locator('[data-k=region]');
    const seen = new Set();
    for (const opt of await region.locator('option').allTextContents()) {
      await region.selectOption({ label: opt });
      for (const prov of await page.locator('.kl-extra select option').allTextContents()) {
        await page.locator('.kl-extra select').selectOption({ label: prov });
        seen.add(await page.locator('.kl-lesson strong').textContent());
      }
    }
    assert.equal(seen.size, 38);
    console.log('PASS 15 shape picker entries, 38 provinces');
    await go('sd-listrik');
    await gesture(243, 235);
    await gesture(282, 193, 284, 235);
    assert.equal(JSON.parse(await page.evaluate(() => JSON.stringify(instance.get()))).power, 'Tutup');
    await go('sd-peta');
    const provinces = await page.evaluate(() => KokoLab210.provinces.flat().length);
    assert.equal(provinces, 38);
    const options = await page.evaluate(() => {
      const api = KokoLab210;
      instance.destroy();
      let n = 0;
      for (const lab of api.labs) {
        const v = api.mount(root, lab.id, { asset, muted: true });
        for (const f of lab.fields)
          for (const value of f.options || [f.min, f.max]) {
            v.set({ [f.key]: value });
            const [title, desc] = api.describe(lab, v.get());
            if (!title || !desc || desc.includes('undefined'))
              throw Error(lab.id + ' ' + f.key + ' ' + value);
            n++;
          }
        v.destroy();
        const m = api.mount(root, lab.id, { asset, hideAnswer: true });
        if (!root.querySelector('.kl-lesson').hidden || !root.querySelector('.kl-idea').hidden)
          throw Error('leak ' + lab.id);
        m.destroy();
      }
      return n;
    });
    fs.writeFileSync(path.join(out, 'touch.json'), JSON.stringify({ results, errors, options }, null, 2));
    console.log(
      'Interactions',
      Object.keys(results).length,
      'parameter states',
      options,
      'errors',
      errors.slice(0, 8),
    );
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
