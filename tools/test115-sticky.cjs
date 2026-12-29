const { chromium } = require('playwright-core');
const mock = require('./bridge-mock.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const entry = pathToFileURL(path.resolve(root, process.env.APK_ENTRY || 'www/index.html')).href;
const outDir = path.join(root, 'artifacts', 'Bintang-Kelas-v1.15.0', '05_UI_QA');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const errors = [];
  try {
    const viewports = [
      { name: 'mobile-360x800', width: 360, height: 800, isMobile: true, hasTouch: true, platform: 'android' },
      { name: 'mobile-390x844', width: 390, height: 844, isMobile: true, hasTouch: true, platform: 'android' },
      { name: 'desktop-1024x768', width: 1024, height: 768, isMobile: false, hasTouch: false, platform: null },
    ];

    for (const vp of viewports) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.hasTouch,
        offline: true,
      });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => errors.push(`${vp.name}: ${e.message}`));
      page.setDefaultTimeout(8000);

      if (vp.platform) await page.addInitScript(mock, vp.platform);
      await page.addInitScript(() => {
        localStorage.setItem('bk_profil_v1', JSON.stringify({ nama: 'Maulana Salsabil', kelas: 9 }));
        localStorage.setItem('bk_options_v2', JSON.stringify({ sound: false, music: false, voice: false, still: true }));
      });

      await page.goto(entry);
      const welcome = await page.$('#kokoWelcome');
      if (welcome) {
        await page.waitForTimeout(350);
        await page.evaluate(() => document.getElementById('kokoWelcome')?.click());
      }

      await page.evaluate(() => {
        location.hash = '#/profil';
      });
      await page.waitForSelector('#profil:not([hidden]) .profileStickyHead');
      await page.waitForTimeout(350);

      const before = await page.evaluate(() => {
        const h = document.querySelector('#profil > .profileStickyHead');
        const r = h.getBoundingClientRect();
        return {
          stuck: h.classList.contains('isStuck'),
          top: Math.round(r.top),
          height: Math.round(r.height),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      await page.screenshot({ path: path.join(outDir, `profil-top-${vp.name}.png`) });

      await page.evaluate(() => window.scrollTo(0, 460));
      await page.waitForTimeout(350);

      const after = await page.evaluate(() => {
        const h = document.querySelector('#profil > .profileStickyHead');
        const meta = document.querySelector('#profileStickyMeta');
        const r = h.getBoundingClientRect();
        const cs = getComputedStyle(h);
        const mcs = getComputedStyle(meta);
        const backR = h.querySelector('.back').getBoundingClientRect();
        const btnR = h.querySelector('#chooseChild').getBoundingClientRect();
        const metaR = meta.getBoundingClientRect();
        return {
          position: cs.position,
          stuck: h.classList.contains('isStuck'),
          top: Math.round(r.top),
          height: Math.round(r.height),
          metaOpacity: parseFloat(mcs.opacity),
          metaText: meta.innerText.replace(/\s+/g, ' ').trim(),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
          backMetaGap: Math.round(metaR.left - backR.right),
          metaBtnGap: Math.round(btnR.left - metaR.right),
        };
      });
      await page.screenshot({ path: path.join(outDir, `profil-scrolled-${vp.name}.png`) });

      await page.click('#profileStickyMeta');
      await page.waitForTimeout(300);
      const scrollAfterClick = await page.evaluate(() => Math.round(window.scrollY));

      await page.click('#chooseChild');
      await page.waitForSelector('#familyDialog[open] .familyHead');
      await page.waitForTimeout(200);
      const fam = await page.evaluate(() => {
        const dlg = document.querySelector('#familyDialog');
        const fh = dlg.querySelector('.familyHead');
        const cs = getComputedStyle(fh);
        const dcs = getComputedStyle(dlg);
        return {
          position: cs.position,
          top: cs.top,
          overflowY: dcs.overflowY,
          text: fh.innerText.trim(),
        };
      });
      await page.screenshot({ path: path.join(outDir, `family-dialog-${vp.name}.png`) });

      console.log(vp.name, JSON.stringify({ before, after, scrollAfterClick, fam }));
      assert.equal(after.position, 'sticky', `${vp.name}: profileStickyHead must be sticky`);
      assert.equal(after.stuck, true, `${vp.name}: profileStickyHead must activate .isStuck on scroll`);
      assert.ok(after.top >= 0 && after.top <= 20, `${vp.name}: sticky top expected 0..20, got ${after.top}`);
      assert.equal(after.metaOpacity, 1, `${vp.name}: profileStickyMeta must become visible when stuck`);
      assert.ok(after.overflowX <= 1, `${vp.name}: horizontal overflow ${after.overflowX}`);
      assert.ok(after.backMetaGap >= 0 && after.metaBtnGap >= 0, `${vp.name}: sticky controls overlap`);
      assert.equal(scrollAfterClick, 0, `${vp.name}: clicking sticky meta should scroll back to top`);
      assert.equal(fam.position, 'sticky', `${vp.name}: familyHead must be sticky`);
      assert.equal(fam.overflowY, 'auto', `${vp.name}: familyDialog must be vertically scrollable`);
      await ctx.close();
    }
    assert.deepEqual(errors, [], 'Unexpected page errors: ' + errors.join('; '));
    console.log('ALL STICKY HEADER QA SCENARIOS PASSED (3/3 viewports, 0 errors)!');
  } finally {
    await browser.close();
  }
})();
