const { chromium } = require('playwright-core'),
  mock = require('./bridge-mock.cjs'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const entry = require('url').pathToFileURL(process.env.APK_ENTRY || 'www/index.html').href;
const out = process.env.KOKO_SHOTS;
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  const errors = [];
  try {
    const p = await b.newPage({
      isMobile: true,
      hasTouch: true,
      offline: true,
      viewport: { width: 390, height: 844 },
    });
    p.on('pageerror', (e) => errors.push(e.message));
    p.setDefaultTimeout(5000);
    await p.addInitScript(mock, 'android');
    await p.goto(entry);
    await p.waitForSelector('#kokoWelcome');
    const capture = async (name) => {
      if (out) {
        fs.mkdirSync(out, { recursive: true });
        await p.screenshot({ path: out + '/' + name + '.png' });
      }
    };
    await p.waitForTimeout(770);
    await capture('salam');
    await p.evaluate(() => document.getElementById('kokoWelcome')?.click());
    for (const [w, h] of [
      [390, 844],
      [320, 640],
      [360, 800],
      [430, 932],
      [680, 940],
      [768, 1024],
      [844, 390],
      [1024, 768],
      [1100, 820],
      [1180, 820],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      await p.evaluate(() => {
        const r = document.documentElement.style;
        r.setProperty('--safe-area-inset-top', innerWidth > innerHeight ? '0px' : '28px');
        r.setProperty('--safe-area-inset-bottom', '16px');
        for (const s of ['left', 'right'])
          r.setProperty('--safe-area-inset-' + s, innerWidth > innerHeight ? '40px' : '0px');
      });
      for (const [name, route] of Object.entries({
        map: '',
        nus: 'pratinjau/nusantara',
        ganti: 'kostum/laut',
        tujuan: 'planet/angka',
        latih: 'latih/plus',
        angka: 'urutan',
        lab: 'lab',
        kartu: 'misi/angka/1/3',
        progres: 'progres',
      })) {
        await p.goto(entry + '#/' + route);
        await p.waitForTimeout(65);
        const result = await p.evaluate(async () => {
          await Promise.all([...document.images].map((i) => i.decode()));
          const issues = [];
          const dock=document.querySelector('#dock').offsetHeight;
          if (parseFloat(getComputedStyle(document.body).paddingBottom)<dock)
            issues.push('Not enough space after last control');
          if (document.documentElement.scrollWidth > innerWidth + 1)
            issues.push('overflow ' + document.documentElement.scrollWidth);
          for (const e of document.querySelectorAll(
            'button,.world,.missionRow,.costume,.missionCopy,.planetFeature,.previewSide,.planetSplit,.sheet,.coachInvite,.orderTrack,.answers,.missionHead,h1,.missionHead div,.gameInvite,.planetSwitcher,.itinerary,.btn',
          )) {
            const r = e.getBoundingClientRect();
            if (!r.width) continue;
            if (r.x < -2 || r.right > innerWidth + 2) issues.push(e.id || e.className);
          }
          const go = document.querySelector('.launchBtn')?.getBoundingClientRect();
          return {
            issues,
            bottom: go
              ? Math.round(go.bottom - document.getElementById('dock').getBoundingClientRect().top)
              : 0,
          };
        });
        if (name === 'map') console.log(w, h, 'CTA overlap', result.bottom);
        if (result.issues.length) errors.push([w, h, route, result.issues]);
        if (
          [320, 390, 768, 844, 1024].includes(w) &&
          ['ganti', 'tujuan', 'map', 'lab', 'angka', 'nus'].includes(name)
        )
          await capture(w + name);
      }
    }
    assert.deepEqual(errors, []);
    console.log('90 views checked OK');
  } finally {
    await b.close();
  }
})();
