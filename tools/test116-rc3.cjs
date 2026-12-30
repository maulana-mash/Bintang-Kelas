// Pengujian menyeluruh v1.16.0-rc3:
// 1) Loading screen animasi Koko muncul & menyapa (potret, lanskap, desktop, Lewati, reduced-motion, reload)
// 2) Pergantian ikon dinamis (14 alias, debounce, flush saat pause, ganti kostum Batik & ganti profil anak, favicon web)
// 3) Lab Magnet (touch-action: none, drag jari tanpa scroll, 9 benda nyata, Gulungan kawat vs Klip baja, 2 magnet)
// 4) Lab Jam (drag jarum merah & biru tanpa scroll, rollover 12 maju/mundur, rotasi potret <-> lanskap saat aktif)
// 5) Migrasi progres versi lama (v1.1-v1.15.0 -> v1.16.0-rc3) pada Web & simulasi Android APK
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const bridge = require('./bridge-mock.cjs');

const root = path.resolve(__dirname, '..');
process.chdir(root);

const outDir = path.join(root, 'artifacts', 'Bintang-Kelas-v1.16.0-rc3', 'QA');
fs.mkdirSync(outDir, { recursive: true });

const webEntry = pathToFileURL(path.resolve('web/index.html')).href;
const appEntry = pathToFileURL(path.resolve('www/index.html')).href;

const ALL_14_ICONS = [
  'orbit', 'laut', 'rimba', 'es', 'nusantara', 'batik', 'surya',
  'prasejarah', 'pertanian', 'bajak', 'robotika', 'kerajaan', 'transportasi', 'laboratorium',
];

function verifyManifestAndIcons() {
  const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
  const enabledTrue = manifest.match(/android:enabled="true"/g) || [];
  const enabledFalse = manifest.match(/android:enabled="false"/g) || [];
  assert.equal(enabledTrue.length, 1, 'Harus tepat 1 alias launcher aktif default');
  assert.equal(enabledFalse.length, 13, 'Harus tepat 13 alias launcher nonaktif default');
  for (const id of ALL_14_ICONS) {
    assert.ok(manifest.includes(`android:name=".Koko_${id}"`), `Alias hilang: ${id}`);
    assert.ok(fs.existsSync(`web/assets/face-${id}.png`), `Web face hilang: ${id}`);
    assert.ok(fs.existsSync(`android/app/src/main/res/drawable-nodpi/koko_${id}.png`), `Drawable hilang: ${id}`);
    assert.ok(fs.existsSync(`android/app/src/main/res/mipmap-nodpi/koko_${id}.png`), `Legacy mipmap hilang: ${id}`);
    assert.ok(fs.existsSync(`android/app/src/main/res/mipmap-anydpi-v26/koko_${id}.xml`), `Adaptive XML hilang: ${id}`);
  }
  const javaTools = fs.readFileSync('android/app/src/main/java/id/bintangkelas/koko/KokoTools.java', 'utf8');
  const javaMain = fs.readFileSync('android/app/src/main/java/id/bintangkelas/koko/MainActivity.java', 'utf8');
  assert.ok(javaTools.includes('applyPendingIcon') && javaTools.includes('pendingIconSkin') && javaTools.includes('inBackground') && javaTools.includes('ICON_LOCK'),
    'KokoTools.java wajib menunda ganti alias ke background dengan penjaga inBackground + ICON_LOCK');
  assert.ok(javaMain.includes('onStop') && javaMain.includes('KokoTools.onActivityBackground(this, isChangingConfigurations())') && javaMain.includes('KokoTools.onActivityForeground()'),
    'MainActivity.java wajib meneruskan lifecycle foreground/background ke KokoTools');
}

(async () => {
  verifyManifestAndIcons();
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  const errors = [];
  const results = {};

  try {
    // =========================================================================
    // 1. LOADING SCREEN ANIMASI KOKO MUNCUL & MENYAPA (WEB + APP)
    // =========================================================================
    // 1a. Profil kosong (fallback koko-face.webp + sapaan umum + tombol Lewati)
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('launch-fresh: ' + e.message));
      await p.goto(webEntry);
      await p.waitForSelector('#launch19');
      await p.waitForTimeout(480);
      const info = await p.evaluate(() => {
        const img = document.querySelector('#launch19 .launchKokoImg');
        const bubble = document.querySelector('#launchGreeting');
        const skip = document.querySelector('#launchSkip');
        const sr = skip.getBoundingClientRect();
        const ir = img.getBoundingClientRect();
        return {
          src: img.getAttribute('src'),
          greeting: bubble.textContent.trim(),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
          skipInView: sr.top >= 0 && sr.bottom <= window.innerHeight && sr.height >= 40,
          imgInView: ir.top >= 0 && ir.bottom <= window.innerHeight && ir.width > 40,
        };
      });
      assert.match(info.src, /koko-face\.webp$/, 'Profil baru harus fallback ke koko-face.webp');
      assert.equal(info.greeting, 'Halo, Penjelajah! Koko siap!');
      assert.ok(info.overflowX <= 1 && info.skipInView && info.imgInView, JSON.stringify(info));
      await p.evaluate(() => document.fonts?.ready);
      await p.evaluate(() => {
        const btn = document.querySelector('#launchSkip');
        window.__bkSkipAt = 0;
        window.__bkSkipDomMs = -1;
        btn.addEventListener('click', () => { window.__bkSkipAt = performance.now(); }, { once: true });
        new MutationObserver((_, obs) => {
          if (!document.querySelector('#launch19') && window.__bkSkipAt > 0) {
            window.__bkSkipDomMs = Math.round(performance.now() - window.__bkSkipAt);
            obs.disconnect();
          }
        }).observe(document.body, { childList: true, subtree: true });
      });
      const t0 = Date.now();
      await p.locator('#launchSkip').tap();
      await p.waitForSelector('#launch19', { state: 'detached', timeout: 1800 });
      const skipElapsed = Date.now() - t0;
      const skipDomMs = await p.evaluate(() => window.__bkSkipDomMs);
      assert.ok(skipDomMs >= 0 && skipDomMs < 900, `Fade-out tombol Lewati di DOM harus cepat (${skipDomMs}ms)`);
      assert.ok(skipElapsed <= 1600, `Tombol Lewati harus menutup splash cepat (${skipElapsed}ms total, ${skipDomMs}ms DOM)`);
      // Uji reload memunculkan ulang #launch19
      await p.reload();
      await p.waitForSelector('#launch19');
      await p.evaluate(() => document.fonts?.ready);
      await p.locator('#launchSkip').tap();
      await p.waitForSelector('#launch19', { state: 'detached', timeout: 1500 });
      await ctx.close();
    }

    // 1b. Tangkap 3 frame (masuk, menyapa, beranda) pada Potret 395x879, Lanskap 879x395, dan Desktop 1280x800
    for (const cfg of [
      { key: 'portrait', width: 395, height: 879, isMobile: true, hasTouch: true, entry: appEntry, os: 'android' },
      { key: 'landscape', width: 879, height: 395, isMobile: true, hasTouch: true, entry: appEntry, os: 'android' },
      { key: 'desktop', width: 1280, height: 800, isMobile: false, hasTouch: false, entry: webEntry, os: null },
    ]) {
      const ctx = await browser.newContext({
        viewport: { width: cfg.width, height: cfg.height },
        isMobile: cfg.isMobile,
        hasTouch: cfg.hasTouch,
        offline: true,
      });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push(`launch-${cfg.key}: ` + e.message));
      if (cfg.os) await p.addInitScript(bridge, cfg.os);
      await p.addInitScript(() => {
        localStorage.setItem('bk_profil_v1', JSON.stringify({ nama: 'Rani', kelas: 4 }));
        localStorage.setItem('bk_options_v2', JSON.stringify({ music: false, sound: false, voice: false, nusantaraSkin: 'batik' }));
        localStorage.setItem('bk_galaksi_v1', JSON.stringify({ best: { a: 3, b: 3, c: 3, d: 3, e: 3 }, bought: { orbit: 0, nusantara: 14 }, active: 'nusantara' }));
      });
      const tStart = Date.now();
      await p.goto(cfg.entry);
      await p.waitForSelector('#launch19');
      await p.waitForTimeout(180);
      await p.screenshot({ path: path.join(outDir, `launch-${cfg.key}-enter.png`) });

      await p.waitForTimeout(680);
      const greetState = await p.evaluate(() => {
        const img = document.querySelector('#launch19 .launchKokoImg');
        const planet = document.querySelector('#launch19 .launchPlanet');
        const bubble = document.querySelector('#launchGreeting');
        const skip = document.querySelector('#launchSkip');
        const pr = planet.getBoundingClientRect();
        const br = bubble.getBoundingClientRect();
        const ir = img.getBoundingClientRect();
        const sr = skip.getBoundingClientRect();
        return {
          src: img.getAttribute('src'),
          greeting: bubble.textContent.trim(),
          bubbleOpacity: parseFloat(getComputedStyle(bubble).opacity),
          planetBubbleGap: Math.round(br.top - pr.bottom),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
          allInViewport:
            ir.top >= 0 && ir.bottom <= window.innerHeight &&
            br.top >= 0 && br.bottom <= window.innerHeight &&
            sr.top >= 0 && sr.bottom <= window.innerHeight,
        };
      });
      await p.screenshot({ path: path.join(outDir, `launch-${cfg.key}-greet.png`) });
      assert.match(greetState.src, /face-batik\.png$/, `${cfg.key}: splash harus pakai kostum aktif Batik`);
      assert.equal(greetState.greeting, 'Halo, Rani! Ayo bertualang!');
      assert.ok(greetState.bubbleOpacity > 0.7, `${cfg.key}: balon sapaan harus terlihat`);
      if (cfg.key !== 'landscape') {
        assert.ok(greetState.planetBubbleGap >= 20, `${cfg.key}: jarak cincin Koko ke balon terlalu rapat (${greetState.planetBubbleGap}px)`);
      }
      assert.ok(greetState.overflowX <= 1 && greetState.allInViewport, `${cfg.key}: layout splash keluar layar: ${JSON.stringify(greetState)}`);

      await p.waitForSelector('#launch19', { state: 'detached', timeout: 4500 });
      const elapsed = Date.now() - tStart;
      await p.waitForSelector('.universe, .world');
      await p.waitForTimeout(120);
      await p.screenshot({ path: path.join(outDir, `launch-${cfg.key}-home.png`) });
      results[`launch_${cfg.key}_ms`] = elapsed;
      assert.ok(elapsed >= 1700 && elapsed <= 3600, `${cfg.key}: durasi splash di luar rentang wajar (${elapsed}ms)`);
      await ctx.close();
    }

    // 1c. Reduced motion check
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, reducedMotion: 'reduce', offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('launch-rm: ' + e.message));
      await p.goto(webEntry);
      await p.waitForSelector('#launch19');
      await p.waitForTimeout(120);
      const rm = await p.evaluate(() => ({
        wrapAnim: getComputedStyle(document.querySelector('.launchKokoWrap')).animationName,
        bubbleAnim: getComputedStyle(document.querySelector('.launchBubble')).animationName,
      }));
      assert.equal(rm.wrapAnim, 'none');
      assert.equal(rm.bubbleAnim, 'none');
      await p.waitForSelector('#launch19', { state: 'detached', timeout: 3000 });
      await ctx.close();
    }
    console.log('PASS 1: Loading screen Koko muncul & menyapa (potret, lanskap, desktop, Lewati, reload, reduced-motion)');

    // =========================================================================
    // 2. PERGANTIAN IKON LAUNCHER DINAMIS (DEBOUNCE, FLUSH, BATIK, PROFIL ANAK) & FAVICON WEB
    // =========================================================================
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('icons: ' + e.message));
      await p.addInitScript(bridge, 'android');
      await p.addInitScript(() => {
        window.__iconLog = [];
        window.__kokoMockHandler = (id, fn, args) => {
          if (id === 'KokoTools' && fn === 'setIcon') {
            window.__iconLog.push(args.skin);
            return { skin: args.skin, changed: true };
          }
        };
        const fam = {
          active: 'anak-1',
          children: [
            {
              id: 'anak-1',
              data: {
                bk_profil_v1: { nama: 'Sari', kelas: 4 },
                bk_options_v2: { music: false, sound: false, still: true, nusantaraSkin: 'nusantara' },
                bk_galaksi_v1: { best: { a: 3, b: 3, c: 3, d: 3, e: 3, f: 3, g: 3, h: 3 }, bought: { orbit: 0, laut: 8, nusantara: 14 }, active: 'orbit' },
              },
            },
            {
              id: 'anak-2',
              data: {
                bk_profil_v1: { nama: 'Budi', kelas: 6 },
                bk_options_v2: { music: false, sound: false, still: true },
                bk_galaksi_v1: { best: { a: 3, b: 3, c: 3 }, bought: { orbit: 0, laut: 8 }, active: 'laut' },
              },
            },
          ],
        };
        sessionStorage.setItem('bintang-kelas-v1', JSON.stringify({ bk_family_v2: JSON.stringify(fam) }));
      });
      await p.goto(appEntry);
      // Boot dialog chooses child
      await p.waitForSelector('[data-switch="anak-1"]');
      await p.click('[data-switch="anak-1"]');
      await p.waitForTimeout(150);
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());

      // Navigate to closet and rapidly switch orbit -> laut -> nusantara -> batik
      await p.goto(appEntry + '#/kostum/laut');
      await p.waitForSelector('#wear');
      await p.evaluate(() => { window.__iconLog = []; });
      await p.click('#wear'); // laut (debounced)
      await p.click('[data-item="nusantara"]');
      await p.waitForSelector('#wear');
      await p.click('#wear'); // nusantara (cancels pending laut)
      await p.click('[data-variant="batik"]'); // batik (cancels pending nusantara)
      await p.waitForTimeout(450); // let debounce fire once

      const afterRapid = await p.evaluate(() => ({
        log: window.__iconLog.slice(),
        favicon: document.querySelector('link[rel="icon"]')?.getAttribute('href'),
        skin: document.documentElement.dataset.skin,
      }));
      assert.deepEqual(afterRapid.log, ['batik'], 'Ketukan kostum cepat harus di-debounce ke kostum terakhir saja: ' + JSON.stringify(afterRapid));
      assert.match(afterRapid.favicon, /face-batik\.png$/);
      assert.equal(afterRapid.skin, 'batik');
      await p.screenshot({ path: path.join(outDir, 'icon-favicon-batik.png') });

      // Test pause flush: switch back to nusantara then trigger App pause immediately before debounce expires
      await p.evaluate(() => { window.__iconLog = []; });
      await p.click('[data-variant="nusantara"]');
      await p.evaluate(() => window.events.pause?.());
      await p.waitForTimeout(80);
      const afterPauseFlush = await p.evaluate(() => window.__iconLog.slice());
      assert.deepEqual(afterPauseFlush, ['nusantara'], 'Pause aplikasi harus langsung flush ikon tertunda');

      // Switch child profile to anak-2 (wearing laut) -> favicon & launcher icon must sync to laut
      await p.goto(appEntry + '#/profil');
      await p.waitForSelector('#chooseChild');
      await p.click('#chooseChild');
      await p.waitForSelector('[data-switch="anak-2"]');
      await p.evaluate(() => { window.__iconLog = []; });
      await p.click('[data-switch="anak-2"]');
      await p.waitForTimeout(450);
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());

      const afterChildSwitch = await p.evaluate(() => ({
        log: window.__iconLog.slice(),
        favicon: document.querySelector('link[rel="icon"]')?.getAttribute('href'),
        skin: document.documentElement.dataset.skin,
      }));
      assert.deepEqual(afterChildSwitch.log, ['laut'], 'Ganti profil anak harus menyinkronkan ikon peluncur ke kostum anak aktif');
      assert.match(afterChildSwitch.favicon, /face-laut\.png$/);
      assert.equal(afterChildSwitch.skin, 'laut');
      await p.screenshot({ path: path.join(outDir, 'icon-favicon-switch-child.png') });
      await ctx.close();
    }
    console.log('PASS 2: Ikon dinamis 14 alias, debounce, pause-flush, ganti Batik & ganti profil anak + favicon web');

    // =========================================================================
    // 3. LAB MAGNET: TOUCH-ACTION NONE, DRAG JARI TANPA SCROLL, 9 BENDA (GULUNGAN KAWAT vs KLIP BAJA), 2 MAGNET
    // =========================================================================
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('magnet: ' + e.message));
      await p.addInitScript(bridge, 'android');
      await p.addInitScript(() => {
        localStorage.setItem('bk_options_v2', JSON.stringify({ music: false, sound: false, still: true }));
      });
      await p.goto(appEntry + '#/lab/magnet');
      await p.waitForSelector('.movingMagnet');

      const magCss = await p.evaluate(() => ({
        benchTouch: getComputedStyle(document.querySelector('.magBench')).touchAction,
        magnetTouch: getComputedStyle(document.querySelector('.movingMagnet')).touchAction,
        magnetHeight: Math.round(document.querySelector('.movingMagnet').getBoundingClientRect().height),
        tembagaLabel: document.querySelector('[data-magitem="tembaga"]').innerText.trim(),
      }));
      assert.equal(magCss.benchTouch, 'none', '.magBench wajib touch-action: none');
      assert.equal(magCss.magnetTouch, 'none', '.movingMagnet wajib touch-action: none');
      assert.ok(magCss.magnetHeight >= 56, 'Area sentuh magnet harus ramah jari anak');
      assert.equal(magCss.tembagaLabel, 'Gulungan kawat', 'Label pembanding tembaga harus Gulungan kawat');

      // Select klip baja, predict Menempel, drag with touch pointer including vertical jitter -> must NOT scroll!
      await p.click('[data-magitem="klip"]');
      await p.click('[data-guess="1"]');
      const scrollBefore = await p.evaluate(() => window.scrollY);
      const box = await p.locator('.movingMagnet').boundingBox();
      await p.evaluate(({ x, y, dx }) => {
        const el = document.querySelector('.movingMagnet');
        const send = (type, cx, cy) =>
          el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType: 'touch', isPrimary: true, button: 0, clientX: cx, clientY: cy }));
        send('pointerdown', x, y);
        for (let i = 1; i <= 8; i++) send('pointermove', x + (dx * i) / 8, y + (i % 2 ? 14 : -14));
        send('pointerup', x + dx, y);
      }, { x: box.x + box.width / 2, y: box.y + box.height / 2, dx: box.width * 1.4 });
      await p.waitForTimeout(380);
      const afterKlip = await p.evaluate(() => ({
        scrollY: window.scrollY,
        pull: document.querySelector('.magBench').getAttribute('data-pull'),
        txt: document.querySelector('.magItemTxt').innerText.trim(),
      }));
      assert.equal(afterKlip.scrollY, scrollBefore, 'Menyeret magnet tidak boleh menggulir halaman');
      assert.equal(afterKlip.pull, 'true');
      assert.match(afterKlip.txt, /Tepat! Menempel/);
      await p.screenshot({ path: path.join(outDir, 'magnet-touch-klip.png') });

      // Test Gulungan kawat (tembaga) non-magnetic comparison via touch drag
      await p.click('[data-magitem="tembaga"]');
      await p.click('[data-guess="0"]');
      const box2 = await p.locator('.movingMagnet').boundingBox();
      await p.evaluate(({ x, y, dx }) => {
        const el = document.querySelector('.movingMagnet');
        const send = (type, cx, cy) =>
          el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 8, pointerType: 'touch', isPrimary: true, button: 0, clientX: cx, clientY: cy }));
        send('pointerdown', x, y);
        for (let i = 1; i <= 8; i++) send('pointermove', x + (dx * i) / 8, y + 8);
        send('pointerup', x + dx, y);
      }, { x: box2.x + box2.width / 2, y: box2.y + box2.height / 2, dx: box2.width * 1.4 });
      await p.waitForTimeout(380);
      const afterTembaga = await p.evaluate(() => {
        const h1 = document.querySelector('.labSingle h1')?.getBoundingClientRect();
        const back = document.querySelector('.labSingle .back')?.getBoundingClientRect();
        const hdr = document.querySelector('#header')?.getBoundingClientRect();
        return {
          pull: document.querySelector('.magBench').getAttribute('data-pull'),
          txt: document.querySelector('.magItemTxt').innerText.trim(),
          scrollY: window.scrollY,
          h1Clear: h1 && hdr ? Math.round(h1.top - hdr.bottom) : 99,
          backClear: back && hdr ? Math.round(back.top - hdr.bottom) : 99,
        };
      });
      assert.equal(afterTembaga.pull, 'false');
      assert.match(afterTembaga.txt, /Tepat! Tidak menempel/);
      assert.ok(afterTembaga.backClear >= 0 && afterTembaga.h1Clear >= 8, 'Header & judul Lab Magnet harus lega di bawah sticky header: ' + JSON.stringify(afterTembaga));
      await p.screenshot({ path: path.join(outDir, 'magnet-touch-tembaga.png') });

      // Open Catatan percobaan & verify clearance above #dock
      await p.click('.recordsMagnet summary');
      await p.locator('.recordsMagnet').scrollIntoViewIfNeeded();
      const recCheck = await p.evaluate(() => {
        const rec = document.querySelector('.recordsMagnet').getBoundingClientRect();
        const dock = document.querySelector('#dock').getBoundingClientRect();
        return { rows: document.querySelectorAll('.recordsMagnet p').length, aboveDock: rec.bottom <= dock.top + 4 };
      });
      assert.equal(recCheck.rows, 2);
      assert.ok(recCheck.aboveDock, 'Catatan percobaan tidak boleh tertutup #dock: ' + JSON.stringify(recCheck));

      // Check 2-magnet mode in landscape
      await p.setViewportSize({ width: 879, height: 395 });
      await p.click('[data-mag-mode="poles"]');
      await p.click('[data-flip="L"]');
      assert.equal(await p.locator('.poleStage').getAttribute('data-attract'), 'true');
      await ctx.close();
    }
    console.log('PASS 3: Lab Magnet touch drag tanpa scroll, Gulungan kawat vs Klip baja, 2 magnet, clearance dock');

    // =========================================================================
    // 4. LAB JAM: DRAG JARUM MERAH & BIRU, ROLLOVER MAJU & MUNDUR, ROTASI POTRET <-> LANSKAP
    // =========================================================================
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('jam: ' + e.message));
      await p.addInitScript(bridge, 'android');
      await p.addInitScript(() => {
        localStorage.setItem('bk_options_v2', JSON.stringify({ music: false, sound: false, still: true }));
      });
      await p.goto(appEntry + '#/lab/jam');
      await p.waitForSelector('.clockFace');

      const dragClock = async (fromAngleDeg, fromRadiusRatio, toAngleDeg, toRadiusRatio) => {
        const box = await p.locator('.clockFace').boundingBox();
        const pt = (deg, rad) => {
          const r = (deg * Math.PI) / 180;
          return {
            x: box.x + box.width * (0.5 + rad * 0.5 * Math.sin(r)),
            y: box.y + box.height * (0.5 - rad * 0.5 * Math.cos(r)),
          };
        };
        const a = pt(fromAngleDeg, fromRadiusRatio);
        const b = pt(toAngleDeg, toRadiusRatio);
        await p.evaluate(({ a, b }) => {
          const el = document.querySelector('.clockFace');
          const send = (type, cx, cy) =>
            el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true, button: 0, clientX: cx, clientY: cy }));
          send('pointerdown', a.x, a.y);
          for (let i = 1; i <= 6; i++) {
            send('pointermove', a.x + ((b.x - a.x) * i) / 6, a.y + ((b.y - a.y) * i) / 6);
          }
          send('pointerup', b.x, b.y);
        }, { a, b });
      };

      // Rollover forward across 12: 11:55 -> 12:00
      await p.locator('.jamHR').fill('11');
      await p.locator('.jamMR').fill('55');
      const sy0 = await p.evaluate(() => window.scrollY);
      await dragClock(330, 0.72, 0, 0.72);
      assert.equal(await p.locator('.jamDig').innerText(), '12:00', 'Rollover maju 11:55 -> 12:00');
      assert.equal(await p.evaluate(() => window.scrollY), sy0, 'Putar jarum menit tidak boleh menggulir halaman');

      // Rollover backward across 12: 12:00 -> 11:55
      await dragClock(0, 0.72, 330, 0.72);
      assert.equal(await p.locator('.jamDig').innerText(), '11:55', 'Rollover mundur 12:00 -> 11:55');

      // Drag red hour hand directly from 11 to 3 (while minute hand is at 55 / 330 deg, hour hand at ~357 deg; set to 09:15 first to test distinct angle grab!)
      await p.locator('.jamHR').fill('9');
      await p.locator('.jamMR').fill('15');
      await dragClock(277, 0.45, 180, 0.45); // grab red hour hand near 9 -> drag to 6
      assert.equal(await p.locator('.jamDig').innerText(), '06:15', 'Drag jarum merah (jam) dari 09:15 ke 06:15');
      const activeTag = await p.evaluate(() => document.activeElement?.tagName || '');
      assert.notEqual(activeTag, 'INPUT', 'Slider Menit tidak boleh menahan fokus biru kaku sesudah jarum jam diputar');
      await p.screenshot({ path: path.join(outDir, 'jam-drag-portrait.png') });

      // Live orientation changes during active challenge across 4 target sizes
      const verifyVerticalOrder = async (tag) => {
        const chk = await p.evaluate(() => {
          const rect = (s) => document.querySelector(s).getBoundingClientRect();
          const dial = rect('.clockFace'), dig = rect('.jamDig'), id = rect('.jamId'), en = rect('.jamEn');
          const slider = rect('.jamHR'), task = rect('.labTask');
          return {
            verticalOk: dig.top >= dial.bottom - 1 && id.top >= dig.bottom - 1 && en.top >= id.bottom - 1 && slider.top >= en.bottom - 1 && task.top >= slider.bottom - 1,
            centeredOk: Math.abs((dig.left + dig.right) / 2 - (dial.left + dial.right) / 2) <= 3,
            overflowX: document.documentElement.scrollWidth - window.innerWidth,
            digText: document.querySelector('.jamDig').textContent,
          };
        });
        assert.ok(chk.verticalOk && chk.centeredOk && chk.overflowX <= 1, `${tag} layout jam gagal: ` + JSON.stringify(chk));
      };

      for (const [w, h, tag] of [[395, 879, '395x879'], [879, 395, '879x395'], [360, 640, '360x640'], [1280, 800, '1280x800']]) {
        if (tag === '879x395') {
          // Simulasi pengguna sempat menggulir sebelum memutar HP ke lanskap
          await p.evaluate(() => window.scrollTo(0, 120));
          await p.waitForTimeout(50);
        }
        await p.setViewportSize({ width: w, height: h });
        await p.waitForTimeout(160);
        await verifyVerticalOrder(tag);
        if (tag === '879x395') {
          const landHead = await p.evaluate(() => {
            const hdr = document.querySelector('#header').getBoundingClientRect();
            const h1 = document.querySelector('.labSingle h1').getBoundingClientRect();
            const en = document.querySelector('.jamEn').getBoundingClientRect();
            return {
              scrollY: Math.round(window.scrollY),
              h1Clear: Math.round(h1.top - hdr.bottom),
              enBottom: Math.round(en.bottom),
              vh: window.innerHeight,
            };
          });
          assert.equal(landHead.scrollY, 0, 'Rotasi ke lanskap harus mereset scroll ke atas agar judul tidak terpotong');
          assert.ok(landHead.h1Clear >= 0, 'Judul Lab Jam & Waktu tidak boleh terpotong di balik sticky header: ' + JSON.stringify(landHead));
          // Also drag minute hand right after rotating to landscape!
          await dragClock(90, 0.72, 180, 0.72); // 06:15 -> 06:30
          assert.equal(await p.locator('.jamDig').innerText(), '06:30');
          await p.screenshot({ path: path.join(outDir, 'jam-rotated-landscape.png') });
        }
      }
      await ctx.close();
    }
    console.log('PASS 4: Lab Jam drag jarum merah & biru, rollover maju/mundur, rotasi potret <-> lanskap');

    // =========================================================================
    // 5. MIGRASI PENYIMPANAN PROGRES VERSI LAMA (v1.1-v1.15.0 -> v1.16.0-rc3) WEB & ANDROID
    // =========================================================================
    // 5a. Legacy Web localStorage (v1.15.0 multi-child family + active Batik + medals + Rumah Koko + relics)
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('migrate-web: ' + e.message));
      await p.addInitScript(() => {
        const legacyFamily = {
          active: 'kid-a',
          children: [
            {
              id: 'kid-a',
              data: {
                bk_profil_v1: { nama: 'Alya', kelas: 5 },
                bk_options_v2: { sound: false, music: false, voice: false, nusantaraSkin: 'batik', level: 'auto' },
                bk_progres_v1: {
                  'G-v19-orbit-angka-5': { benar: 5, total: 5, stars: 3, ts: 1700000001, title: 'Planet Angka', href: 'tujuan/orbit/0/5' },
                  'G-v19-nusantara-kata-5': { benar: 5, total: 5, stars: 3, ts: 1700000002, title: 'Tongkonan', href: 'tujuan/nusantara/1/5' },
                },
                bk_galaksi_v1: {
                  best: {
                    'G-v19-orbit-angka-5': 3, 'G-v19-nusantara-kata-5': 3,
                    'G-legacy-1': 3, 'G-legacy-2': 3, 'G-legacy-3': 3, 'G-legacy-4': 3, 'G-legacy-5': 3, 'G-legacy-6': 3,
                  },
                  bought: { orbit: 0, laut: 3, nusantara: 10 }, // legacy oldCost (3 & 10)
                  active: 'nusantara',
                },
                bk_finals_v1: { 'orbit-5': 1700000010 },
                bk_house_v1: { orbit: { lamp: 1, plant: 2 } },
                bk_relics_v1: { 'BK-JELAJAH-PRASEJARAH-ANGKA': { world: 'prasejarah', temuan: 'Telur Bintik', ts: 1700000011 } },
              },
            },
            {
              id: 'kid-b',
              data: {
                bk_profil_v1: { nama: 'Dito', kelas: 2 },
                bk_options_v2: { sound: false, music: false, voice: false },
                bk_progres_v1: { 'G-v19-orbit-angka-2': { benar: 4, total: 5, stars: 2, ts: 1700000020 } },
                bk_galaksi_v1: { best: { 'G-v19-orbit-angka-2': 2 }, bought: { orbit: 0 }, active: 'orbit' },
              },
            },
          ],
        };
        localStorage.setItem('bk_family_v2', JSON.stringify(legacyFamily));
      });
      await p.goto(webEntry);
      await p.waitForSelector('#launch19');
      await p.waitForTimeout(350);
      const splashCheck = await p.evaluate(() => ({
        img: document.querySelector('#launch19 .launchKokoImg')?.getAttribute('src'),
        greeting: document.querySelector('#launchGreeting')?.textContent.trim(),
        favicon: document.querySelector('link[rel="icon"]')?.getAttribute('href'),
      }));
      assert.match(splashCheck.img, /face-batik\.png$/, 'Splash migrasi harus langsung pakai kostum Batik aktif');
      assert.equal(splashCheck.greeting, 'Halo, Alya! Ayo bertualang!');
      assert.match(splashCheck.favicon, /face-batik\.png$/);

      await p.click('#launchSkip');
      await p.waitForSelector('#launch19', { state: 'detached' });
      // Multi-child boot selector appears
      await p.waitForSelector('[data-switch="kid-a"]');
      await p.click('[data-switch="kid-a"]');
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());

      const migrated = await p.evaluate(() => {
        const f = JSON.parse(localStorage.getItem('bk_family_v2'));
        const a = f.children.find((c) => c.id === 'kid-a').data;
        const b = f.children.find((c) => c.id === 'kid-b').data;
        return {
          childCount: f.children.length,
          nameA: a.bk_profil_v1.nama,
          nameB: b.bk_profil_v1.nama,
          balanceText: document.querySelector('[data-balance]')?.textContent.trim(),
          boughtA: a.bk_galaksi_v1.bought,
          activeA: a.bk_galaksi_v1.active,
          skinA: a.bk_options_v2.nusantaraSkin,
          medalsA: a.bk_finals_v1,
          houseA: a.bk_house_v1,
          relicsA: a.bk_relics_v1,
          progCountA: Object.keys(a.bk_progres_v1).length,
          progCountB: Object.keys(b.bk_progres_v1).length,
        };
      });
      // Lifetime stars = 8 * 3 = 24; spent (legacy oldCost 3 + 10) = 13; balance = 11
      assert.equal(migrated.childCount, 2);
      assert.equal(migrated.nameA, 'Alya');
      assert.equal(migrated.nameB, 'Dito');
      assert.equal(migrated.balanceText, '11', 'Saldo bintang lama (oldCost) wajib utuh: ' + JSON.stringify(migrated));
      assert.equal(migrated.activeA, 'nusantara');
      assert.equal(migrated.skinA, 'batik');
      assert.equal(migrated.medalsA['orbit-5'], 1700000010);
      assert.equal(migrated.houseA.orbit.plant, 2);
      assert.ok(migrated.relicsA['BK-JELAJAH-PRASEJARAH-ANGKA']);
      assert.equal(migrated.progCountA, 2);
      assert.equal(migrated.progCountB, 1);
      await ctx.close();
    }

    // 5b. Legacy Android APK upgrade with 1 corrupted key in Preferences + intact legacy localStorage keys
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('migrate-android: ' + e.message));
      await p.addInitScript(bridge, 'android');
      await p.addInitScript(() => {
        // Preferences has 1 corrupt key (bk_last) while other keys are intact + bk_house_v1 only in legacy localStorage
        sessionStorage.setItem('bintang-kelas-v1', JSON.stringify({
          bk_profil_v1: JSON.stringify({ nama: 'Fajar', kelas: 6 }),
          bk_options_v2: JSON.stringify({ sound: false, music: false, still: true, nusantaraSkin: 'batik' }),
          bk_progres_v1: JSON.stringify({ 'G-v19-orbit-angka-6': { benar: 5, total: 5, stars: 3, ts: 200 } }),
          bk_galaksi_v1: JSON.stringify({ best: { 'G-v19-orbit-angka-6': 3, a: 3, b: 3, c: 3, d: 3 }, bought: { orbit: 0, nusantara: 10 }, active: 'nusantara' }),
          bk_finals_v1: JSON.stringify({ 'nusantara-6': 250 }),
          bk_last: '{CORRUPT_JSON',
        }));
        localStorage.setItem('bk_house_v1', JSON.stringify({ nusantara: { lamp: 1 } }));
      });
      await p.goto(appEntry);
      await p.waitForSelector('.world');
      const androidMig = await p.evaluate(async () => {
        await window.KokoDevice.flush();
        return {
          look: document.documentElement.dataset.look,
          skin: document.documentElement.dataset.skin,
          balance: document.querySelector('[data-balance]')?.textContent.trim(),
          name: JSON.parse(window.KokoDevice.read('bk_profil_v1')).nama,
          house: JSON.parse(window.KokoDevice.read('bk_house_v1')),
          medal: JSON.parse(window.KokoDevice.read('bk_finals_v1')),
          iconCalled: window.calls['KokoTools.setIcon']?.skin,
        };
      });
      assert.equal(androidMig.look, 'nusantara');
      assert.equal(androidMig.skin, 'batik');
      assert.equal(androidMig.balance, '5'); // 15 - 10 = 5
      assert.equal(androidMig.name, 'Fajar');
      assert.equal(androidMig.house.nusantara.lamp, 1, 'bk_house_v1 dari localStorage lama harus ikut termigrasi ke Preferences');
      assert.equal(androidMig.medal['nusantara-6'], 250);
      assert.equal(androidMig.iconCalled, 'batik', 'Android setIcon harus otomatis sinkron ke Batik setelah migrasi');
      await ctx.close();
    }
    console.log('PASS 5: Migrasi progres v1.1-v1.15.0 -> v1.16.0-rc3 (Web multi-anak & Android Preferences + pemulihan kunci korup)');

    // =========================================================================
    // 6. MUSIK LATAR NUSANTARA KONTINU (TANPA GANTI TREK / RESTART SAAT MASUK RUMAH & SOAL)
    // =========================================================================
    {
      const ctx = await browser.newContext({ viewport: { width: 395, height: 879 }, isMobile: true, hasTouch: true, offline: true });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errors.push('nusantara-bgm: ' + e.message));
      await p.addInitScript(bridge, 'android');
      await p.addInitScript(() => {
        window.__audioStarts = [];
        window.__audioInstances = [];
        const OrigAudio = window.Audio;
        window.Audio = function FakeAudio(src) {
          const el = new OrigAudio();
          el.__src = src;
          el.__t = 0;
          Object.defineProperty(el, 'paused', { get: () => el.__paused !== false, configurable: true });
          Object.defineProperty(el, 'duration', { get: () => 86, configurable: true });
          Object.defineProperty(el, 'currentTime', {
            get: () => el.__t,
            set: (v) => { el.__t = Number(v) || 0; },
            configurable: true,
          });
          el.play = () => {
            el.__paused = false;
            window.__audioStarts.push(src);
            return Promise.resolve();
          };
          el.pause = () => { el.__paused = true; };
          window.__audioInstances.push(el);
          return el;
        };
        sessionStorage.setItem('bintang-kelas-v1', JSON.stringify({
          bk_profil_v1: JSON.stringify({ nama: 'Rani', kelas: 3 }),
          bk_options_v2: JSON.stringify({ sound: true, music: true, voice: false, still: true, nusantaraSkin: 'batik' }),
          bk_galaksi_v1: JSON.stringify({ best: { a: 3, b: 3, c: 3, d: 3, e: 3 }, bought: { orbit: 0, nusantara: 14 }, active: 'nusantara' }),
        }));
      });
      await p.goto(appEntry);
      await p.waitForSelector('.world');
      await p.waitForSelector('#launch19', { state: 'detached', timeout: 5000 }).catch(() => {});
      // Unlock audio with first real gesture on map stage
      await p.mouse.click(200, 160);
      await p.waitForTimeout(120);
      const afterMap = await p.evaluate(() => ({
        starts: window.__audioStarts.slice(),
        state: window.KokoBgm?.state(),
      }));
      assert.equal(afterMap.starts.length, 1, 'Harus memutar 1 trek awal Nusantara: ' + JSON.stringify(afterMap));
      assert.match(afterMap.starts[0], /koko-nusantara-(intro|peta)\.mp3$/);

      // Navigate Peta -> Rumah/Soal 0 -> Peta -> Rumah/Soal 1 -> Peta (must NEVER restart or switch to misi)
      await p.goto(appEntry + '#/tujuan/nusantara/0/3');
      await p.waitForSelector('#missionPanel');
      await p.waitForTimeout(100);
      await p.goto(appEntry + '#/');
      await p.waitForSelector('.world');
      await p.waitForTimeout(100);
      await p.goto(appEntry + '#/tujuan/nusantara/1/3');
      await p.waitForSelector('#missionPanel');
      await p.waitForTimeout(100);
      const afterNav = await p.evaluate(() => ({
        starts: window.__audioStarts.slice(),
        state: window.KokoBgm?.state(),
      }));
      assert.equal(afterNav.starts.length, 1, 'Masuk/keluar rumah & soal Nusantara tidak boleh memulai ulang atau mengganti trek BGM: ' + JSON.stringify(afterNav));
      assert.equal(afterNav.state.context, 'focusPlay');

      // Trigger fanfare stinger -> plays bintang as separate overlay without restarting BGM
      await p.evaluate(() => window.KokoBgm?.stinger('fanfare'));
      await p.waitForTimeout(100);
      const afterFanfare = await p.evaluate(() => ({
        starts: window.__audioStarts.slice(),
        state: window.KokoBgm?.state(),
      }));
      assert.equal(afterFanfare.starts.length, 2, 'Fanfare hanya memutar overlay bintang, tidak merestart BGM');
      assert.match(afterFanfare.starts[1], /koko-nusantara-bintang\.mp3$/);
      assert.ok(afterFanfare.state.playing && afterFanfare.state.nusantaraSeg !== 'bintang', 'Segmen BGM utama tidak boleh tertimpa bintang');

      // Uji resume posisi BGM pasca-background (pause -> resume harus lanjut dari detik terakhir, bukan 0:00)
      await p.evaluate(() => {
        window.KokoBgm?.playNusantaraSegment('peta');
        const active = window.__audioInstances.filter((a) => /koko-nusantara-peta\.mp3$/.test(a.__src)).pop();
        if (active) active.currentTime = 32.5;
        window.KokoBgm?.pause();
      });
      await p.waitForTimeout(60);
      const whilePaused = await p.evaluate(() => window.KokoBgm?.state());
      assert.equal(whilePaused.resumeTime, 32.5, 'Saat pause/background, posisi currentTime harus tersimpan: ' + JSON.stringify(whilePaused));

      await p.evaluate(() => window.KokoBgm?.resume());
      await p.waitForTimeout(120);
      const afterResume = await p.evaluate(() => window.KokoBgm?.state());
      assert.ok(afterResume.playing && afterResume.activeTime >= 32, 'Saat resume, BGM harus melanjutkan dari posisi terakhir (~32.5s): ' + JSON.stringify(afterResume));
      await ctx.close();
    }
    console.log('PASS 6: Musik latar Nusantara kontinu + overlay fanfare + resume posisi pasca-background');

    assert.deepEqual(errors, [], 'Unexpected JS errors: ' + errors.join(' | '));
    console.log('ALL RC3 CHECKS PASSED!', JSON.stringify(results));
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
