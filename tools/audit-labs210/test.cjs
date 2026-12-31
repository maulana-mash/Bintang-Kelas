const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs');
const dir = path.resolve(__dirname, '../../docs/labs210'),
  url = require('node:url').pathToFileURL(path.join(dir, 'PRATINJAU.html')).href;
const out = process.argv[2] || path.resolve(__dirname, '../../artifacts/labs210');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' }),
    errors = [];
  try {
    const page = await browser.newPage({
      offline: true,
      hasTouch: true,
      viewport: { width: 1180, height: 830 },
      reducedMotion: 'reduce',
    });
    page.on('pageerror', (e) => errors.push(e.stack));
    page.on('requestfailed', (r) => errors.push(r.url().slice(0, 140)));
    page.setDefaultTimeout(3500);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const shot = async (name, fullPage = false) =>
      page.screenshot({ path: path.join(out, name + '.png'), fullPage });
    const size = async (w, h = 844) => page.setViewportSize({ width: w, height: h });
    const click = async (s) => {
      const node = page.locator(s).first();
      await node.evaluate((el) => {
        const tools = el.closest('details');
        if (tools) tools.open = true;
      });
      await node.click();
    };
    await shot('galeri');
    assert.equal(await page.locator('.kl-card').count(), 45);
    await click('.kl-fav');
    await click('[data-key="Favorit"]');
    assert.equal(await page.locator('.kl-card').count(), 1);
    await click('.kl-filter [data-key="Semua"]');
    await page.fill('input[type=search]', 'Tabung');
    assert.equal(await page.locator('.kl-card').count(), 1);
    await page.fill('input[type=search]', '');
    const go = async (id) => {
      await page.goto(url + '#' + id);
      await page.waitForFunction(
        (i) =>
          document.querySelector('nav h1')?.textContent === KokoLab210.labs.find((l) => l.id === i).title,
        id,
      );
      await page.waitForTimeout(90);
    };
    for (const id of ['smp-ruang', 'sd-gizi', 'sd-surya', 'sd-jam', 'sd-jaring']) {
      await go(id);
      await shot(id);
    }
    await size(390);
    await go('sd-jam');
    await shot('jam-mobile', true);
    await page.evaluate(() => instance.set({ hour: 23, minute: 59 }));
    await click('[data-act=next]');
    assert.deepEqual(await page.evaluate(() => [instance.get().hour, instance.get().minute]), [0, 0]);
    await click('[data-act=prev]');
    assert.deepEqual(await page.evaluate(() => [instance.get().hour, instance.get().minute]), [23, 59]);
    const canvas = page.locator('canvas');
    const xy = async (x, y) => {
      const b = await canvas.boundingBox();
      return [b.x + (x * b.width) / 500, b.y + (y * b.height) / 300];
    };
    await page.evaluate(() => instance.set({ hour: 8, minute: 0 }));
    await page.mouse.move(...(await xy(250, 51)));
    await page.mouse.down();
    await page.mouse.move(...(await xy(348, 148)), { steps: 15 });
    await page.mouse.up();
    assert.equal(await page.evaluate(() => instance.get().minute), 15);
    await go('sd-gizi');
    await page.touchscreen.tap(...(await xy(250, 100)));
    assert.equal(await page.evaluate(() => instance.get().staple), 'Jagung');
    await click('[data-act=note]');
    assert.ok((await page.locator('aside').textContent()).includes('Jagung'));
    await click('[data-act=expand]');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.kl-full').count(), 0);
    await page.goto(url);
    await page.waitForSelector('.kl-grid');
    await shot('mobile');
    const summary = [];
    for (const w of [320, 360, 390, 768, 1180]) {
      await size(w);
      const result = await page.evaluate(() => {
        const bad = [],
          host = document.querySelector('#screen');
        instance.destroy();
        const widths = (key) => {
          if (document.documentElement.scrollWidth > innerWidth + 1)
            bad.push([key, document.documentElement.scrollWidth, innerWidth]);
        };
        const gallery = KokoLab210.gallery(host, { asset });
        widths('gallery');
        gallery.destroy();
        const keys = new Set();
        let count = 0,
          draws = 0;
        const proto = CanvasRenderingContext2D.prototype,
          fill = proto.fill;
        proto.fill = function (...args) {
          draws++;
          return fill.apply(this, args);
        };
        for (const l of KokoLab210.labs) {
          if (keys.has(l.id)) bad.push('duplicate ' + l.id);
          keys.add(l.id);
          draws = 0;
          let changes = 0;
          const view = KokoLab210.mount(host, l.id, { asset, muted: true, onChange: () => changes++ });
          widths(l.id);
          const canvas = host.querySelector('canvas');
          if (draws < 3 || !canvas.clientWidth) bad.push('empty ' + l.id);
          if (innerWidth === 360) {
            for (const f of l.fields) {
              const n = host.querySelector('[data-k="' + f.key + '"]');
              for (const v of f.options || [f.min, f.max]) {
                n.value = v;
                n.dispatchEvent(new Event('input', { bubbles: true }));
                count++;
                if (f.key === 'shape' && l.id === 'smp-ruang') {
                  for (const fold of [0, 30, 100]) view.set({ fold });
                  view.set({ fold: 0, fill: 60 });
                }
              }
            }
            if (changes !== count) bad.push([l.id, changes, count]);
            count = 0;
            for (const name of [
              'reset',
              'run',
              'pause',
              'rotate',
              'in',
              'out',
              'top',
              'iso',
              'glass',
              'size',
              'edges',
              'dots',
              'compare',
            ])
              host.querySelector('[data-act="' + name + '"]')?.click();
            widths(l.id);
          }
          view.destroy();
          if (host.children.length) bad.push('leak ' + l.id);
        }
        proto.fill = fill;
        return { width: innerWidth, count: keys.size, bad };
      });
      summary.push(result);
      console.log(result);
    }
    await size(1020, 720);
    await page.goto(url);
    await page.reload();
    await page.waitForSelector('.kl-card');
    await page.evaluate(async () => {
      await document.fonts.ready;
      const all = [...document.querySelectorAll('canvas')];
      const block = document.createElement('div');
      block.style = 'display:grid;grid-template-columns:repeat(5,1fr)';
      all.forEach((c, i) => {
        c.style.width = '100%';
        const node = document.createElement('div');
        node.append(c, KokoLab210.labs[i].title);
        block.append(node);
      });
      document.body.replaceChildren(block);
    });
    await shot('lembar-45', true);
    console.log(errors.slice(0, 5));
    assert.deepEqual(errors, []);
    assert.ok(summary.every((r) => !r.bad.length && r.count === 45));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(url + '#sd-gravitasi');
    await page.reload();
    await click('[data-act=run]');
    await page.waitForTimeout(650);
    assert.ok(await page.evaluate(() => instance.get().time > 0 && instance.get().time < 1));
    await page.evaluate(() => instance.destroy());
    assert.deepEqual(errors, []);
    console.log('PASS 45 labs × 5 widths, controls, offline, touch, clock, animation');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
