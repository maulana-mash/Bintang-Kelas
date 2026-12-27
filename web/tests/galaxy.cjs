// Jalankan dari akar proyek: node tests/galaxy.cjs . [Bintang-Kelas.html]
const { chromium } = require('playwright-core'),
  fs = require('node:fs'),
  assert = require('node:assert/strict'),
  { pathToFileURL } = require('node:url');
const dir = process.argv[2] || 'juara-belajar',
  entry = process.argv[3] || dir + '/index.html',
  url = pathToFileURL(entry).href;
const errs = [];
(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    const p = await browser.newPage({ viewport: { width: 1366, height: 820 }, offline: true });
    p.on('pageerror', (e) => errs.push(e.stack));
    p.on('requestfailed', (r) => errs.push(r.url().slice(0, 90)));
    p.on('dialog', (d) => d.accept());
    p.setDefaultTimeout(4500);
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    const go = (r) =>
      p.evaluate(async (hash) => {
        if (location.hash === hash) return;
        await new Promise((res) => {
          addEventListener('hashchange', () => res(), { once: true });
          location.hash = hash;
        });
      }, '#/' + r);
    const check = async (tag) => {
      const failures = await p.evaluate(async () => {
        await Promise.all([...document.images].map((im) => im.decode().catch(() => {})));
        const list = [];
        if (document.documentElement.scrollWidth > innerWidth)
          list.push('overflow ' + document.documentElement.scrollWidth);
        document
          .querySelectorAll(
            'img,button,.world b,.itinerary,.mapTitle,.mapHUD,.missionHead,.launch,.costume,.closetList',
          )
          .forEach((el) => {
            if (el.localName === 'img' && !el.naturalWidth) list.push('missing ' + el.src.slice(0, 60));
            const rect = el.getBoundingClientRect();
            if (!rect.width || el.closest('.lookAvatar')) return;
            if (
              rect.left < -2 ||
              rect.right > innerWidth + 2 ||
              (el.scrollWidth - el.clientWidth > 3 && el.tagName === 'BUTTON' && el.id !== 'hiKoko')
            )
              list.push('wide ' + el.className);
          });
        const parts = [
          ...document.querySelectorAll(
            '.world b,.schoolTag,.world .miniStars,.world img,.station,#hiKoko,.mapTitle h1,.mapGrade,.mapScore,.launchBtn',
          ),
        ].filter((el) => el.offsetWidth);
        for (const a of parts)
          for (const b of parts.slice(parts.indexOf(a) + 1)) {
            let r = a.getBoundingClientRect(),
              t = b.getBoundingClientRect();
            if (
              Math.min(r.right, t.right) - Math.max(r.left, t.left) > 3 &&
              Math.min(r.bottom, t.bottom) - Math.max(r.top, t.top) > 3
            )
              list.push(
                'overlap ' + (a.textContent || a.className) + ' with ' + (b.textContent || b.className),
              );
          }
        return list;
      });
      if (failures.length) errs.push(tag + ': ' + failures.join(', '));
    };
    const testWidths = [
      320, 360, 390, 430, 540, 542, 700, 768, 800, 801, 820, 900, 960, 961, 1024, 1100, 1181, 1280, 1366,
      1440, 1920,
    ];
    for (const page of [
      '',
      'kostum/rimba',
      'kostum/nusantara',
      'pratinjau/nusantara',
      'pratinjau/laut',
      'planet/harmoni',
      'misi/kata/1/3',
    ]) {
      await go(page);
      for (const w of testWidths) {
        await p.setViewportSize({ width: w, height: w < 500 ? 844 : 800 });
        await check(page + ' ' + w);
      }
    }
    const src = fs.readFileSync(dir + '/bintang.js', 'utf8');
    const tracks = await p.evaluate(
      (s) =>
        Function(
          s.slice(s.indexOf('// js/icons.js'), s.indexOf('// js/app.js')) +
            '\nreturn Array.from({length:10},(_,n)=>planets.flatMap(p=>missions(p,n)));',
        )(),
      src,
    );
    const unique = new Map(tracks.flat().map((m) => [m.key, m]));
    console.log(
      'tracks',
      tracks.map((t) => t.length),
      'unique',
      unique.size,
    );
    const balance = async (n) => assert.equal(await p.textContent('[data-balance]'), String(n));
    const active = async (id) => assert.equal(await p.getAttribute('html', 'data-look'), id);
    const press = (selector) => p.locator(selector).first().click();
    const win = async (m, miss = false) => {
      await go(m.href);
      if (await p.locator('#again').count()) await p.locator('#again').click();
      await p.evaluate(
        ({ m, miss }) => {
          const click = (s) => {
            if (!document.querySelector(s)) throw Error(s + ' missing');
            document.querySelector(s).click();
          };
          if (m.pairs) {
            m.pairs.forEach(([a, b], i) => {
              click('[data-left="' + i + '"]');
              if (!i && miss) click('[data-right="1"]');
              click('[data-right="' + i + '"]');
            });
            click('#allPairs');
          } else {
            m.items.forEach((q, j) => {
              const key = q.opsi.indexOf(q.kunci);
              if (key < 0 || new Set(q.opsi).size !== q.opsi.length) throw Error(q.tanya);
              if (!j && miss) click('[data-opt="' + ((key + 1) % q.opsi.length) + '"]');
              click('[data-opt="' + key + '"]');
              click('#next');
            });
          }
          if (!document.querySelector('.adventureResult')) throw Error('no result');
        },
        { m, miss },
      );
      const wins = await p.locator('.adventureResult .won').count();
      assert.equal(wins, miss ? 2 : 3, m.key);
    };
    await p.setViewportSize({ width: 390, height: 844 });
    await go('');
    await balance(0);
    await active('orbit');
    await press('a.station');
    await press('[data-item=laut]');
    assert.equal(await p.locator('#buy').count(), 0);
    await active('orbit');
    await press('.buying a');
    await press('.world-0');
    await press('.missionRow');
    await win(tracks[3][0], true);
    await balance(2);
    await win(tracks[3][0]);
    await balance(3);
    await win(tracks[3][0]);
    await balance(3);
    await win(tracks[3][1], true);
    await balance(5);
    await go('kostum');
    await press('[data-item=rimba]');
    await press('#buy');
    await press('#no');
    await balance(5);
    await active('orbit');
    await press('[data-item=laut]');
    await press('#buy');
    await press('#yes');
    await balance(2);
    await active('laut');
    await p.reload();
    await balance(2);
    await active('laut');
    await go('');
    assert.equal(await p.locator('.done').count(), 2);
    await check('worn/mobile');
    await go('progres');
    assert.match(await p.innerText('.featureLesson'), /5 bintang/);
    await press('.erase');
    await balance(2);
    await win(tracks[3][1]);
    await balance(3);
    await go('kostum');
    await press('[data-item=orbit]');
    await press('#wear');
    await balance(3);
    await active('orbit');
    await press('[data-item=laut]');
    await press('#wear');
    await balance(3);
    await active('laut');
    console.log('Balances, no duplicate, improvement, cancel, preview, spend, deletion and reuse OK');
    await go('');
    await p.selectOption('#mapGrade', '9');
    assert.match(await p.innerText('.missionCopy'), /kuadrat/);
    await p.setViewportSize({ width: 1280, height: 800 });
    for (const [key, m] of unique) {
      assert.ok(m.pairs ? m.pairs.length === 3 : m.items.length >= 3, key);
      await win(m);
    }
    await balance(unique.size * 3 - 3);
    for (const [id, remaining] of [
      ['rimba', unique.size * 3 - 8],
      ['es', unique.size * 3 - 16],
      ['surya', unique.size * 3 - 28],
    ]) {
      await go('kostum');
      await press('[data-item=' + id + ']');
      await press('#buy');
      await press('#yes');
      await balance(remaining);
      await active(id);
      await go('');
      await check('worn/' + id);
      await p.reload();
      await active(id);
    }
    await go('');
    assert.equal(await p.locator('.done').count(), 15);
    assert.equal(await p.locator('.achieved').count(), 5);
    assert.match(await p.textContent('.missionCopy'), /sempurna/);
    await go('kostum');
    await press('[data-item=nusantara]');
    await press('.mapPeek');
    await press('.world-3');
    assert.equal(await p.textContent('.postcard h2'), 'Joglo');
    await p.keyboard.press('Escape');
    await press('.launchBtn');
    await active('surya');
    await balance(170);
    await press('#buy');
    await press('#no');
    await balance(170);
    await press('#buy');
    await press('#yes');
    await balance(160);
    await active('nusantara');
    await p.reload();
    await active('nusantara');
    await press('.buying a');
    await p.waitForSelector('.schoolTag');
    assert.equal(await p.locator('.done').count(), 0);
    const local = await p.evaluate(
      (s) =>
        Function(
          s.slice(s.indexOf('// js/icons.js'), s.indexOf('// js/app.js')) +
            '\nreturn Array.from({length:10},(_,n)=>journey("nusantara").stops.flatMap(p=>missions(p,n)));',
        )(),
      src,
    );
    const added = new Map(local.flat().map((m) => [m.key, m]));
    assert.equal(added.size, 45);
    assert.ok(local.every((list) => list.length === 15));
    for (const w of [320, 390, 768, 1280]) {
      await p.setViewportSize({ width: w, height: w < 500 ? 844 : 810 });
      for (const id of ['angka', 'kata', 'explorer', 'sains', 'harmoni']) {
        await go('adat/' + id);
        await check('house/' + id + '/' + w);
        await press('#houseCard');
        await check('card-' + id + '-' + w);
        await press('#understood');
        await go('jelajah/' + id + '/0/3');
        await check('quiz/' + id + '/' + w);
        assert.equal(await p.locator('.houseOption').count(), 3);
      }
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await win(local[3][0], true);
    await balance(162);
    await win(local[0][0]);
    await balance(163);
    await win(local[9][0]);
    await balance(163);
    for (const [k, m] of added) {
      if (m.pairs) {
        assert.equal(new Set(m.pairs.map((pair) => pair[1])).size, 3);
        assert.equal(new Set(m.pairs.map((pair) => pair[0])).size, 3);
      } else {
        assert.equal(m.items.length, 3);
        assert.ok(m.items.every((row) => row.tanya && row.kunci && row.opsi.length === 3 && row.hint));
      }
      await win(m);
    }
    await balance((added.size + unique.size) * 3 - 38);
    await go('');
    assert.equal(await p.locator('.achieved').count(), 5);
    console.log('Nusantara, 45 missions, 5 cards and shared introductions OK');
    const seen = new Set();
    for (const [id, prefix] of Object.entries({
      orbit: 'Planet',
      laut: 'Karang',
      rimba: 'Pohon',
      es: 'Igloo',
      surya: 'Bintang',
      nusantara: 'Rumah',
    })) {
      await go('kostum/' + id);
      await press('#wear');
      await press('.buying a');
      await active(id);
      await p.waitForSelector('.world-0');
      assert.ok((await p.textContent('.world-0 b')).startsWith(prefix));
      const links = await p
        .locator('.world')
        .evaluateAll((els) =>
          els.map((el) => [
            el.getAttribute('href').slice(2),
            el.querySelector('img').getAttribute('src'),
            el.querySelector('b').textContent,
          ]),
        );
      assert.equal(links.length, 5);
      for (const [href, pic, name] of links) {
        assert.ok(!seen.has(pic), 'same asset ' + id + name);
        seen.add(pic);
        await go(href);
        assert.equal(await p.innerText('h1'), name);
        assert.equal((await p.getAttribute('.planetFeature img', 'src')) === pic, true);
        assert.equal((await p.getAttribute('.planetSwitcher a[aria-current] img', 'src')) === pic, true);
        await press('.missionRow');
        await p.waitForSelector('.missionHead');
        assert.equal((await p.getAttribute('.missionHead img', 'src')) === pic, true);
        await check('lesson/' + id + '/' + name);
      }
      await go('');
      assert.equal(await p.locator('.done').count(), 15);
      for (const w of testWidths) {
        await p.setViewportSize({ width: w, height: w < 500 ? 844 : 800 });
        await check(id + ' ' + w);
      }
      await balance(295);
    }
    await go('progres');
    assert.match(await p.innerText('.featureLesson'), /333 bintang/);
    await go('');
    console.log(
      '6 active themes, 30 distinct illustrations across map, subject, switcher, lessons and unchanged reports OK',
    );

    await require('./backup.cjs')(p);
    await p.evaluate(() => {
      localStorage.removeItem('bk_family_v2');
      localStorage.removeItem('bk_galaksi_v1');
      localStorage.setItem(
        'bk_progres_v1',
        JSON.stringify({ 'K3-matematika-0': { stars: 2, benar: 1, total: 2 } }),
      );
    });
    await p.reload();
    await balance(2);
    await active('orbit');
    console.log('All missions, costume prices, reload, legacy scores OK');
  } finally {
    await browser.close();
    console.log('Issues', errs.length, errs.slice(0, 15));
    if (errs.length) process.exitCode = 1;
  }
})();
