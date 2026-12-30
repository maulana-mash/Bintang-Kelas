const { chromium } = require('playwright-core'),
  fs = require('fs'),
  assert = require('node:assert/strict'),
  { pathToFileURL } = require('url');
const path = process.argv[2] || require('node:path').resolve(__dirname,'..');
const url = pathToFileURL(path + '/index.html').href;
const failures = [],
  logs = [],
  check = (cond, ...what) => {
    if (!cond) failures.push(what.join(' '));
  };
function report(...args) {
  logs.push(args.join(' '));
  console.log(...args);
}
(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    const pg = await browser.newPage({ viewport: { width: 1280, height: 850 } });
    pg.setDefaultTimeout(3800);
    pg.on('pageerror', (err) => failures.push(err.stack));
    pg.on('requestfailed', (req) => failures.push('failed ' + req.url()));
    pg.on('request', (req) => {
      if (!req.url().startsWith('file:') && !req.url().startsWith('data:'))
        failures.push('network ' + req.url());
    });
    pg.on('dialog', (d) => d.accept());
    await pg.goto(url);
    await pg.evaluate(() => document.fonts.ready);
    const js = fs.readFileSync(path + '/bintang.js', 'utf8');
    // In-memory fixture uses the delivered, local module data.
    const dat = await pg.evaluate(
      (src) =>
        Function(
          src.slice(src.indexOf('const upgradeWorlds='), src.indexOf('// js/app.js')) +
            '\nreturn {mods:MAPEL_MODUL,kids:preschool,packs:examPacks(),bank202:EXAM_BANK_202};',
        )(),
      js,
    );
    const all = Object.values(dat.mods).flatMap((m) => m.bab);
    const young = Object.values(dat.kids).flat();
    const qs = all.flatMap((b) => b.soal);
    report(
      'data',
      all.length,
      'bab',
      qs.length,
      'soal',
      young.length,
      'aktivitas',
      young.flat().length,
      'soal PAUD/TK',
    );
    report(
      'packs',
      dat.packs.map((p) => p.length),
    );
    for (const q of [...qs, ...young.flat()])
      check(
        q.opsi.filter((o) => o === q.kunci).length === 1 &&
          new Set(q.opsi).size === q.opsi.length &&
          !!q.langkah.length,
        'bad key',
        q.tanya,
      );
    const go = async (route) =>
      pg.evaluate(async (r) => {
        if (location.hash !== '#/' + r)
          await new Promise((res) => {
            addEventListener('hashchange', () => res(), { once: true });
            location.hash = '#/' + r;
          });
      }, route);
    const click = (sel) => pg.locator(sel).first().click();
    const sizes = [
      320, 360, 375, 390, 430, 600, 700, 701, 768, 800, 820, 960, 961, 1024, 1050, 1080, 1179, 1180, 1280,
      1366, 1440, 1920,
    ];
    const checkView = async (tag) => {
      const issues = await pg.evaluate(() => {
        const over = [];
        if (document.documentElement.scrollWidth > innerWidth + 1)
          over.push('browser' + document.documentElement.scrollWidth);
        for (const el of document.querySelectorAll(
          'a,button,.level b,.sheet,.hero h1,.objects,.question,.gradeLinks,.controls,.row,.answers,main h1,#nav',
        )) {
          const rect = el.getBoundingClientRect();
          if (!rect.width || el.className === 'skip') continue;
          if (
            rect.right > innerWidth + 1 ||
            rect.left < -0.1 ||
            (el.scrollWidth > el.clientWidth + 2 && el.id !== 'hiKoko' && !el.classList.contains('koActor'))
          )
            over.push(
              el.tagName +
                '.' +
                el.className +
                ' ' +
                el.textContent.slice(0, 21) +
                ' ' +
                [rect.left, rect.right, el.clientWidth, el.scrollWidth].join('/'),
            );
          if (el.matches('button[data-opt]') && rect.width < 44) over.push('tiny answer ' + rect.width);
        }
        return [...new Set(over)];
      });
      if (issues.length) failures.push(tag + ' ' + issues.join(' | '));
    };
    for (const w of sizes) {
      await pg.setViewportSize({ width: w, height: 820 });
      await checkView('home' + w);
    }
    report('home widths', sizes.join(','));
    await pg.setViewportSize({ width: 390, height: 844 });
    await pg.locator('#hiKoko').focus();
    await pg.keyboard.press('Enter');
    const hello=await pg.innerText('.speech');
    assert.ok(require('../../materi-v117/naskah-suara-v117.json').kokoMapVariations.some(v=>v.teks===hello));
    await click('#hamburger');
    await click('#mobileNav [data-nav=kelas]');
    await pg.waitForSelector('.classPicker');
    await click('a[href="#/kelas/0/tunas"]');
    await click('a[href="#/main/tunas/0"]');
    await click('.buah');
    assert.equal(await pg.getAttribute('.buah', 'aria-pressed'), 'true');
    await click('[data-opt="0"]');
    await pg.waitForSelector('.try');
    await click('#show');
    await pg.waitForSelector('.solution');
    await click('[data-opt="1"]');
    await pg.waitForSelector('.good');
    await click('#next');
    await click('[data-opt="2"]');
    await click('#next');
    await click('[data-opt="0"]');
    await click('#next');
    assert.match(await pg.innerText('.result'), /2 dari 3/);
    await pg.reload();
    await go('progres');
    assert.match(await pg.innerText('.history'), /2\/3/);
    await click('[data-clear]');
    assert.equal(await pg.locator('.history').count(), 0);
    report('kid retry + first try score, persistence, delete, menu, keyboard OK');
    await go('');
    await click('#profile');
    await pg.fill('#name', '<b>Rani & Leo</b>');
    await pg.selectOption('#grade', '8');
    await pg.check('#focusMode');
    await click('#profileForm [type=submit]');
    assert.equal(await pg.locator('#profile b').count(), 0);
    assert.equal(await pg.locator('#hiKoko').isVisible(), false);
    for (const w of [320, 390, 701, 961, 1055, 1280]) {
      await pg.setViewportSize({ width: w, height: 820 });
      await checkView('focus' + w);
    }
    await go('kuis');
    await pg.waitForSelector('#practice');
    assert.match(await pg.innerText('h1'), /Kelas 8/);
    await click('#profile');
    await pg.fill('#name', '');
    await pg.selectOption('#grade', '3');
    await pg.uncheck('#focusMode');
    await click('#profileForm [type=submit]');
    await go('kuis');
    assert.match(await pg.innerText('h1'), /Kelas 3/);
    await click('#sound');
    await pg.reload();
    assert.match(await pg.getAttribute('#sound', 'title'), /Matikan/);
    await click('#sound');
    report('profile, name escaping, focus and sound storage OK');
    await go('lab/gerhana');
    await pg.waitForSelector('.moonR');
    await pg.locator('.moonR').fill('180');
    assert.match(await pg.innerText('.moonTxt'), /Total/);
    await pg.locator('.moonR').fill('190');
    assert.match(await pg.innerText('.moonTxt'), /Sebagian/);
    await pg.locator('.moonR').fill('70');
    assert.match(await pg.innerText('.moonTxt'), /Tidak/);
    await go('lab/pecahan');
    await pg.locator('.denR').fill('2');
    assert.equal(await pg.inputValue('.numR'), '2');
    assert.match(await pg.innerText('.fracTxt'), /100%/);
    await go('lab/blok');
    for (const k of 'rrpppsssss') await click('[data-add=' + k + ']');
    assert.match(await pg.innerText('#lab-blok small'), /Pas/);
    await click('[data-undo]');
    assert.equal(await pg.innerText('#lab-blok strong'), '234');
    await click('[data-reset]');
    assert.equal(await pg.innerText('#lab-blok strong'), '0');
    report('all labs OK');
    await pg.setViewportSize({ width: 320, height: 700 });
    let links = new Set();
    for (const r of [
      '',
      'kelas',
      'kelas/sd',
      'kelas/smp',
      'fitur',
      'akses',
      'syarat',
      'bantuan',
      'privasi',
      'lab',
      'kuis',
      'ujian',
      'progres',
      ...Array.from({ length: 10 }, (_, i) => 'kelas/' + i),
    ]) {
      await go(r);
      await checkView(r + ' 320');
      if (r.startsWith('kelas/'))
        for (const href of await pg.locator('main a').evaluateAll((els) => els.map((a) => a.hash.slice(2))))
          if (/^(bab|main)\//.test(href)) links.add(href);
    }
    report('class links', links.size);
    let completed = 0;
    for (const href of links) {
      const [type, id, k, j] = href.split('/');
      const items = type === 'bab' ? dat.mods[k].bab[j].soal : dat.kids[id][k];
      await go(href);
      if (type === 'bab') {
        check(await pg.locator('#panel').count(), href, 'no panel');
        await pg.evaluate(() => document.querySelector('[data-ws=lab]').click());
        await checkView(href + ' lab');
        await pg.evaluate(() => document.querySelector('[data-ws=misi]').click());
      }
      for (const [i, item] of items.entries()) {
        const correct = item.opsi.indexOf(item.kunci);
        await checkView(href + ' question' + i);
        await pg.evaluate((k) => {
          document.querySelectorAll('[data-opt]')[k].click();
          if (!document.querySelector('.good')) throw Error('answer failed');
          document.querySelector('#next').click();
        }, correct);
      }
      const result = await pg.locator('.result').innerText();
      check(result.includes('Semua benar'), href, 'score');
      completed++;
    }
    await go('progres');
    await checkView('progress complete');
    report('full-score exercises', completed, 'stored reports', await pg.locator('.score').count());
    for (const pid of ['STS-3-matematika', 'SAS-4-matematika', 'TKA-6-matematika']) {
      const pack = dat.bank202[pid];
      await go(`ujian/${pack.kode}/${pack.kelas}/${pack.mapel}`);
      await click('#relaxed');
      assert.equal(await pg.locator('.answered').count(), 0);
      await click('#flag');
      assert.equal(await pg.locator('.marked').count(), 1);
      await click('#flag');
      for (const [idx, q] of pack.soal.entries()) {
        if (idx < 3 || q.type !== 'pg') await checkView('exam ' + pid + ' #' + idx);
        await pg.evaluate(
          ([idx, q]) => {
            document.querySelectorAll('[data-number]')[idx].click();
            if (q.type === 'pg' || q.type === 'bs') {
              document.querySelectorAll('[data-opt]')[q.opsi.indexOf(q.kunci)].click();
            } else if (q.type === 'isian') {
              const inp = document.getElementById('exIsianInput202');
              inp.value = q.kunci;
              inp.dispatchEvent(new Event('input', { bubbles: true }));
            } else if (q.type === 'mcma') {
              for (const k of q.kunci) {
                document.querySelectorAll('[data-mcma]')[q.opsi.indexOf(k)].click();
              }
            } else if (q.type === 'kategori') {
              q.pernyataan.forEach((st, r) => {
                document.querySelector(`[data-kat-row="${r}"][data-kat-val="${st.kunci}"]`).click();
              });
            }
          },
          [idx, q],
        );
      }
      await click('#submit');
      const len = pack.soal.length;
      assert.match(await pg.innerText('#exam h2'), new RegExp(len + ' dari ' + len));
      await click('#redo');
      await click('#timed');
      assert.match(await pg.innerText('#timer'), /:/);
      await pg.evaluate((ms) => {
        const now = Date.now();
        Date.now = () => now + ms;
      }, pack.durasiMenit * 60000 + 5000);
      await pg.waitForSelector('#redo');
      assert.match(await pg.innerText('#exam h2'), /Waktu habis/);
      await pg.reload();
    }
    report('exam selection, flag, answer key, scoring, timed expiry (clock advanced) OK');
    await pg.goto(url+'#/');
    await require('./backup.cjs')(pg);
    report('requests complete');
  } catch (e) {
    failures.push(e.stack);
  } finally {
    await browser.close();
    fs.writeFileSync('qa-result.json', JSON.stringify({ logs, failures }, null, 2));
    console.log('issues', failures.length, failures.slice(0, 20));
    if (failures.length) process.exitCode = 1;
  }
})();
