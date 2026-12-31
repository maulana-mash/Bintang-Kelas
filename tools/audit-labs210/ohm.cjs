// Run through build-check.cjs <output-dir> --ohm or pass the standalone HTML directly.
const { chromium } = require('playwright-core'),
  fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const url = require('node:url').pathToFileURL(path.resolve(process.argv[2])).href,
  out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const standalone = !url.endsWith('/Bintang-Kelas.html');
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
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(r.url().slice(0, 80)));
    page.setDefaultTimeout(5000);
    await page.goto(url + (standalone ? '#smp-ohm' : '#/lab/smp-ohm'));
    await page.waitForSelector('#launch19', { state: 'detached' });
    await page.waitForSelector('.kl-electric');
    await page.evaluate(() => document.fonts.ready);
    const shot = async (name) => {
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(160);
      await page.screenshot({
        path: path.join(out, (standalone ? 'demo-' : 'app-') + 'ohm-' + name + '.png'),
      });
    };
    const loc = (k) => page.locator('[data-k="' + k + '"]');
    const set = async (k, v) =>
      loc(k).evaluate((el, v) => {
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }, v);
    const mode = async (m) => page.locator('[data-circuit="' + m + '"]').tap();
    const canvas = page.locator('.kl-stage canvas');
    const meter = async () => page.locator('.kl-meterline strong').allTextContents();
    const close = (u, v) => assert(Math.abs(u - v) < 1e-8);
    const results = await page.evaluate(() => {
      const out = [];
      for (const circuitMode of ['tunggal', 'seri', 'paralel'])
        for (const voltage of [0, 1, 9, 12, 24])
          for (const resistance of [1, 6, 10, 100])
            for (const r2 of [1, 10, 100]) {
              const s = { circuitMode, voltage, resistance, r2 };
              const { I, R, parts } = KokoLab210.ohmState(s);
              out.push({ ...s, I, R, parts });
            }
      return out;
    });
    for (const { circuitMode, voltage, resistance, r2, I, R, parts } of results) {
      const expected =
        circuitMode === 'tunggal'
          ? resistance
          : circuitMode === 'seri'
            ? resistance + r2
            : 1 / (1 / resistance + 1 / r2);
      close(R, expected);
      close(I, voltage / expected);
      if (circuitMode === 'paralel') {
        close(parts[0].current + parts[1].current, I);
        for (const p of parts) close(p.volts, voltage);
      } else {
        close(
          parts.reduce((a, b) => a + b.volts, 0),
          voltage,
        );
        for (const p of parts) close(p.current, I);
      }
    }
    await set('voltage', 12);
    await set('resistance', 6);
    assert.equal(await loc('r2').isVisible(), false);
    assert.equal((await meter())[1], '2 A');
    await shot('tunggal');
    for (const [m, v] of [
      ['seri', '0,75'],
      ['paralel', '3,2'],
    ]) {
      await mode(m);
      assert.equal(await loc('r2').isVisible(), true);
      assert.equal(await page.locator('[data-exset="circuitMode:' + m + '"]').count(), 1);
      assert.equal((await meter())[1], v + ' A');
      if (!standalone) assert((await page.locator('.lb210Metrics').innerText()).includes(v + ' A'));
      await shot(m);
    }
    const cdp = await page.context().newCDPSession(page);
    const drag = async (x, y, u, v) => {
      const r = await canvas.boundingBox(),
        pt = (a, b) => ({ x: r.x + (a * r.width) / 500, y: r.y + (b * r.height) / 300 });
      for (const [type, touchPoints] of [
        ['touchStart', [pt(x, y)]],
        ['touchMove', [pt((x + u) / 2, (y + v) / 2)]],
        ['touchMove', [pt(u, v)]],
        ['touchEnd', []],
      ])
        await cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    };
    await drag(270, 184, 298, 184);
    assert.equal(await loc('r2').inputValue(), '20');
    assert.equal(await loc('resistance').inputValue(), '6');
    await drag(270, 68, 298, 68);
    assert.equal(await loc('resistance').inputValue(), '16');
    await drag(52, 148, 52, 208);
    assert.equal(await loc('voltage').inputValue(), '0');
    assert.equal((await meter())[1], '0 A');
    await shot('nol');
    await set('voltage', 12);
    await set('resistance', 6);
    await set('r2', 10);
    for (const w of [320, 360, 390, 768, 1180]) {
      await page.setViewportSize({ width: w, height: 865 });
      for (const m of ['tunggal', 'seri', 'paralel']) {
        await mode(m);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
      if (w === 1180) await shot('besar');
    }
    if (standalone) {
      await page.evaluate(() => {
        instance.destroy();
        render();
      });
      const sample = () => canvas.evaluate((c) => c.toDataURL());
      const stopped = await sample();
      await page.waitForTimeout(170);
      assert.equal(stopped === (await sample()), true, 'gerak terbatas');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.evaluate(() => render());
      for (const modeName of ['tunggal', 'seri', 'paralel']) {
        await mode(modeName);
        await page.waitForTimeout(280);
        const before = await sample();
        await page.waitForTimeout(170);
        assert.ok(before !== (await sample()), 'no animation in ' + modeName);
      }
      await set('voltage', 0);
      await page.waitForTimeout(260);
      const off = await sample();
      await page.waitForTimeout(190);
      assert.ok(off === (await sample()), 'zero voltage motion');
      await set('voltage', 12);
      await page.waitForTimeout(190);
      const on = await sample();
      await page.waitForTimeout(190);
      assert.ok(on !== (await sample()), 'restart motion');
      console.log('PASS motion all modes, reduced motion, zero and resume');
    }
    if (!standalone) {
      await mode('seri');
      await page.click('[data-lmode="challenge"]');
      await set('resistance', 7);
      await set('resistance', 6);
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0);
      assert.match(await page.locator('.lb210Metrics').innerText(), /0,75 A/);
      assert.equal(await page.evaluate(() => KokoLabLogic210.labBonusCount210()), 0);
      await page.evaluate(() =>
        KokoLabLogic210.openMiniLab210(
          { id: 'smp-ohm', parameters: { voltage: 12, resistance: 6 }, hideAnswerUntilAttempt: true },
          'Hitung arus.',
          { attempted: false },
        ),
      );
      await page.waitForSelector('#mini200');
      assert.equal(await page.locator('#mini200 .kl-meterline').isVisible(), false);
      assert.equal(await page.locator('#mini200 .kl-lesson').isVisible(), false);
    }
    assert.deepEqual(errors, []);
    console.log(
      'PASS ' +
        (standalone ? 'offline preview' : 'app') +
        ' Ohm: ' +
        results.length +
        ' DC cases, 3 modes, drag R1/R2/V, zero, 5 widths, 0 errors',
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e.message.slice(0, 390), e.stack.split('\n').slice(-2));
  process.exitCode = 1;
});
