// Independent acceptance probes. Uses the app bundle from build-check's scratch directory.
// A failing release criterion is written to the evidence and returns exit code 2.
const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const root = path.resolve(__dirname, '../..'),
  read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const out = path.resolve(process.argv[3]);
fs.mkdirSync(out, { recursive: true });
const url = require('node:url').pathToFileURL(process.argv[2]).href;
for (const name of ['labs210/catalog', 'labs210/awards', 'labData210', 'labLogic210'])
  require(path.join(root, 'web/js', name + '.js'));
const K = KokoLab210,
  D = KokoLabData210,
  L = KokoLabLogic210;
const q = JSON.parse(read('materi-v210/lab-question-map-210.json'));
const prod = JSON.parse(read('web/js/labMap210.js').match(/const LAB_QUESTION_MAP_210 = (.*);/)[1]);
assert.deepEqual(q, prod);
const info = {
  map: Object.keys(q).length,
  ids: new Set(Object.values(q).map((v) => v.id)).size,
  untouched: 0,
  alreadyMatching: [],
};
for (const l of K.labs)
  for (const ch of D.LAB_CHALLENGES_210[l.id]) {
    if (!ch.check(l.defaults, {}, { acted: false })) info.untouched++;
    if (ch.check(l.defaults, {}, { acted: true, lastKey: 'run' }))
      info.alreadyMatching.push(l.id + '/' + ch.id);
  }
assert.equal(info.untouched, 135);
for (let i = 0; i < 1440; i++) {
  const h = Math.floor(i / 60),
    m = i % 60,
    a = D.formatTime210(h, m);
  assert.equal(a.hourAngle, (h % 12) * 30 + m * 0.5);
  assert.equal(a.minuteAngle, m * 6);
  assert(!/undefined|NaN/.test(a.idNatural + a.enNatural));
  assert.equal(D.durationAcrossMidnight210(h, m, 0, 0).totalMinutes, (1440 - i) % 1440);
}
info.clocks = 1440;
for (let i = -50; i <= 150; i++) {
  const r = D.computeLab210('smp-suhu', { temp: i });
  assert.equal(r.kExact, i + 273.15);
  assert.equal(r.kSchool, i + 273);
  assert.equal(r.f, (9 * i + 160) / 5);
  assert.equal(r.re, (4 * i) / 5);
}
info.temps = 201;
function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-7, [a, b].join(' vs '));
}
for (let v = 0; v <= 24; v++)
  for (let r = 1; r <= 100; r++)
    for (const mode of ['tunggal', 'seri', 'paralel']) {
      const data = D.computeLab210('smp-ohm', { voltage: v, resistance: r }, { r2: 10, circuitMode: mode });
      const R = mode === 'tunggal' ? r : mode === 'seri' ? r + 10 : (r * 10) / (r + 10);
      close(data.Rtotal, R);
      close(data.I, v / R);
      close(data.P, (v * v) / R);
    }
info.ohm = 7500;
for (let k = 10; k <= 1000; k += 10) {
  const a = D.computeDenah210({ width: 8, depth: 6, scale: k });
  close(a.drawWcm, 800 / k);
  close(a.drawDcm, 600 / k);
  close(a.drawAreaCm2, 480000 / k ** 2);
  close(a.areaScaleFactor, k * k);
}
info.scales = 100;
for (const piMode of ['3,14', '22/7'])
  for (let radius = 1; radius <= 20; radius++)
    for (let height = 1; height <= 30; height++) {
      const a = D.computeGeometry3D210({ shape: 'Tabung', piMode, radius, height, experiment: 'Model' }),
        pi = piMode === '3,14' ? 3.14 : 22 / 7;
      close(a.area, 2 * pi * radius * (radius + height));
      close(a.volume, pi * radius * radius * height);
    }
info.cylinders = 1200;
const series = { voltage: 12, resistance: 6 },
  extra = { circuitMode: 'seri', r2: 10 };
info.wrongOhm = {
  computed: D.computeLab210('smp-ohm', series, extra).I,
  acceptedFor2A: D.LAB_CHALLENGES_210['smp-ohm'][0].check(series, extra, { acted: true }),
};
const force = K.labs.find((l) => l.id === 'smp-tuas').fields.find((f) => f.key === 'force');
let impossible = 0;
for (const kind of ['I', 'II', 'III'])
  for (let pivot = 1; pivot <= 9; pivot++)
    for (let load = 1; load <= 20; load++) {
      const r = D.computeLab210('smp-tuas', { kind, pivot, load, force: 1 });
      const possible =
        r.fNeeded >= force.min &&
        r.fNeeded <= force.max &&
        Number.isInteger((r.fNeeded - force.min) / force.step);
      if (!possible && r.achievable) impossible++;
    }
info.lever = {
  falseReachable: impossible,
  example: D.computeLab210('smp-tuas', { kind: 'I', pivot: 4, load: 8, force: 5 }),
};
const transfer = read('web/js/transfer.js'),
  merge = vm.runInNewContext(
    '(' +
      transfer.slice(
        transfer.indexOf('function mergeLearning('),
        transfer.indexOf('function authorizeRestore('),
      ) +
      ')',
    { looks: [{ id: 'orbit', cost: 0 }], houseMerge114: () => ({}), level19: () => 1, KokoLabLogic210: L },
  );
const empty = {
  format: 'bintang-kelas',
  version: 1,
  profile: { nama: 'Test', kelas: 3 },
  options: {},
  scores: {},
  bag: { best: {}, bought: { orbit: 0 }, active: 'orbit' },
  history: [],
};
const sample = structuredClone(empty);
for (const l of K.labs) sample.bag.best['G-lab210-' + l.id] = 3;
try {
  const merged = merge(sample, empty);
  info.importedLabBest = Object.values(merged.bk_galaksi_v1.best).reduce((a, b) => a + b, 0);
} catch {
  info.importedLabBest = 'rejected';
}
console.log('Math and import', info.lever.falseReachable, info.importedLabBest);
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  try {
    const p = await b.newPage({ offline: true, viewport: { width: 390, height: 844 }, hasTouch: true });
    p.setDefaultTimeout(4500);
    p.on('pageerror', (e) => console.error(e.message));
    await p.goto(url + '#/lab/sd-jam');
    await p.waitForSelector('#launch19', { state: 'detached' });
    await p.click('[data-lmode="challenge"]');
    assert.equal(await p.locator('.lb210Banner.ok').count(), 0);
    await p.selectOption('[data-k=format]', '12 jam');
    info.clockWrongFormat = (await p.locator('.lb210Banner.ok').count()) > 0;
    await p.screenshot({ path: path.join(out, 'audit-jam.png'), fullPage: true });
    await p.evaluate(() =>
      KokoLabLogic210.openMiniLab210(
        { id: 'smp-suhu', parameters: { temp: 25 }, hideAnswerUntilAttempt: true },
        'Berapa °F untuk 25 °C?',
        { attempted: false },
      ),
    );
    const d = p.locator('#mini200');
    await d.waitFor();
    assert.equal(await d.locator('.lb210Metrics').count(), 0);
    assert.equal(await d.locator('.lb210Steps').count(), 0);
    assert.equal(await d.locator('.lb210Compare').count(), 0);
    assert.equal(await d.locator('.lb210SavedNotes').count(), 0);
    const hiddenProbe = await d.evaluate(() => {
      const cmp = document.querySelector('#mini200 [data-act="compare"]');
      const note = document.querySelector('#mini200 [data-act="note"]');
      const beforeNotes = (JSON.parse(localStorage.getItem('bk_labs210_v1') || '{"notes":[]}').notes || []).length;
      const cmpHidden = Boolean(cmp?.hidden && cmp?.disabled && cmp?.getAttribute('aria-hidden') === 'true');
      const noteHidden = Boolean(note?.hidden && note?.disabled && note?.getAttribute('aria-hidden') === 'true');
      cmp?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      cmp?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      note?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const afterNotes = (JSON.parse(localStorage.getItem('bk_labs210_v1') || '{"notes":[]}').notes || []).length;
      const miniEl = document.getElementById('mini200');
      const text = miniEl?.innerText || '';
      return {
        cmpHidden,
        noteHidden,
        compareCount: document.querySelectorAll('#mini200 .lb210Compare').length,
        savedNotesCount: document.querySelectorAll('#mini200 .lb210SavedNotes').length,
        metricsCount: document.querySelectorAll('#mini200 .lb210Metrics').length,
        notesAdded: afterNotes - beforeNotes,
        hiddenLeak77: /\b77\b/.test(text),
        textSample: text.slice(0, 260),
      };
    });
    info.hiddenCompareDisabled = hiddenProbe.cmpHidden;
    info.hiddenNoteDisabled = hiddenProbe.noteHidden;
    info.hiddenLeak77 = hiddenProbe.hiddenLeak77;
    info.hiddenNotesAdded = hiddenProbe.notesAdded;
    info.hiddenCompare = hiddenProbe.compareCount ? 'leaked' : 'blocked';
    info.hiddenNote = hiddenProbe.savedNotesCount ? 'leaked' : 'blocked';
    assert.equal(hiddenProbe.compareCount, 0);
    assert.equal(hiddenProbe.savedNotesCount, 0);
    assert.equal(hiddenProbe.metricsCount, 0);
    assert.equal(hiddenProbe.notesAdded, 0);
    await p.screenshot({ path: path.join(out, 'audit-mini.png') });
    await d.locator('header button').click();
    await d.waitFor({ state: 'detached' });
    await p.evaluate(() => (location.hash = '/lab/smp-ohm'));
    await p.waitForSelector('#lab-smp-ohm .kl-stage');
    await p.click('[data-lmode="challenge"]');
    await p.click('[data-exset="circuitMode:seri"]');
    for (const [key, value] of [
      ['voltage', 12],
      ['resistance', 6],
    ])
      await p.locator('[data-k="' + key + '"]').evaluate((el, val) => {
        el.value = val;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }, value);
    info.ohmBanner = await p.locator('.lb210Banner').innerText();
    info.ohmMetric = await p.locator('.lb210Metrics').innerText();
    await p.screenshot({ path: path.join(out, 'audit-ohm.png'), fullPage: true });
    info.ledger = await p.evaluate(() => {
      const L = KokoLabLogic210;
      for (let i = 0; i < 2; i++)
        for (const l of KokoLab210.labs)
          for (const ch of KokoLabData210.LAB_CHALLENGES_210[l.id])
            L.recordLabChallengeSuccess210(l.id, ch.id);
      const best = JSON.parse(localStorage.getItem('bk_galaksi_v1')).best;
      return {
        count: L.labBonusCount210(),
        entries: Object.keys(L.readLabStore210().bonusLedger).length,
        sum: Object.entries(best)
          .filter(([k]) => k.startsWith('G-lab210-'))
          .reduce((a, [k, v]) => a + v, 0),
      };
    });
    await p.reload();
    await p.waitForSelector('#launch19', { state: 'detached' });
    info.reload = await p.evaluate(() => KokoLabLogic210.labBonusCount210());
    info.cleanup = await p.evaluate(async () => {
      KokoLabLogic210.destroyActiveLabs210();
      const box = document.createElement('div');
      document.body.prepend(box);
      const add = EventTarget.prototype.addEventListener,
        raf = window.requestAnimationFrame,
        cancel = window.cancelAnimationFrame,
        pending = new Set(),
        signals = new Set();
      EventTarget.prototype.addEventListener = function (type, fn, opts) {
        if (opts?.signal) signals.add(opts.signal);
        return add.call(this, type, fn, opts);
      };
      window.requestAnimationFrame = (f) => {
        const id = raf.call(window, (t) => {
          pending.delete(id);
          f(t);
        });
        pending.add(id);
        return id;
      };
      window.cancelAnimationFrame = (id) => {
        pending.delete(id);
        cancel.call(window, id);
      };
      try {
        for (let i = 0; i < 4; i++) {
          const a = document.createElement('a');
          box.append(a);
          const off = KokoLab210.home(a, 'Lab', 'Test');
          off();
          a.remove();
          const v = KokoLab210.mount(box, 'sd-surya', { asset: (f) => embedded[f], muted: true });
          await new Promise((r) => setTimeout(r, 80));
          v.destroy();
        }
        return {
          pending: pending.size,
          activeSignals: [...signals].filter((s) => !s.aborted).length,
          popups: document.querySelectorAll('.kl210pop').length,
        };
      } finally {
        EventTarget.prototype.addEventListener = add;
        window.requestAnimationFrame = raf;
        window.cancelAnimationFrame = cancel;
        box.remove();
      }
    });
    await p.evaluate(() =>
      localStorage.setItem(
        'bk_family_v2',
        JSON.stringify({
          active: 'a',
          lastActiveProfileId: 'a',
          askOnOpen: false,
          children: ['a', 'b'].map((id) => ({ id, data: { bk_profil_v1: { nama: 'QA ' + id, kelas: 3 } } })),
        }),
      ),
    );
    await p.reload();
    await p.waitForSelector('#launch19', { state: 'detached' });
    const grant = () =>
      p.evaluate(() => {
        const l = KokoLabLogic210;
        const result = l.recordLabChallengeSuccess210('sd-jam', 'c1');
        return [result.bonusGranted, l.labBonusCount210()];
      });
    const switchTo = async (id) => {
      await p.click('#dockProfile');
      await p.locator('#chooseChild').click();
      await p.click('[data-switch="' + id + '"]');
      await p.waitForSelector('#familyDialog[open]', { state: 'hidden' });
    };
    info.family = [await grant()];
    await switchTo('b');
    info.family.push(await grant());
    await switchTo('a');
    info.family.push(await grant());
    fs.writeFileSync(path.join(out, 'release-audit.json'), JSON.stringify(info, null, 2));
    console.log(JSON.stringify(info).slice(-900));
    if (
      info.alreadyMatching.length ||
      info.wrongOhm.acceptedFor2A ||
      info.clockWrongFormat ||
      !info.hiddenCompareDisabled ||
      !info.hiddenNoteDisabled ||
      info.hiddenLeak77 ||
      info.hiddenNotesAdded ||
      /77/.test(info.hiddenCompare) ||
      info.importedLabBest > 45 ||
      impossible ||
      info.ledger.sum !== 45 ||
      info.reload !== 45 ||
      info.cleanup.pending ||
      info.cleanup.activeSignals
    )
      process.exitCode = 2;
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
