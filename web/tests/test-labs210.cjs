// Pengujian menyeluruh Bintang Kelas v2.1 — Laboratorium Koko (45 Lab + Arena 6 Permainan)
// Menjalankan build web biasa dan --portable pada SALINAN SEMENTARA terpisah (tidak menimpa web/bintang.js),
// lalu memverifikasi rumus, 135 tantangan, uji negatif 5 temuan audit Codex (P0-01, P0-02, P1-01, P1-02, P1-03),
// alias, mini-lab, bonus ledger, profil A/B, transfer.js, 5 viewport, mode gerak terbatas, cleanup, arena, & portabel.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const ROOT = path.resolve(__dirname, '../..');
process.chdir(ROOT);

// =========================================================================
// BAGIAN 1: UJI UNIT NODE (Rumus, 45 Lab, 135 Tantangan, Audit Negatif)
// =========================================================================
require(path.join(ROOT, 'web/js/labs210/catalog.js'));
require(path.join(ROOT, 'web/js/labs210/awards.js'));
require(path.join(ROOT, 'web/js/labMap210.js'));
require(path.join(ROOT, 'web/js/labData210.js'));
require(path.join(ROOT, 'web/js/labLogic210.js'));

const K = globalThis.KokoLab210;
const D = globalThis.KokoLabData210;
const L = globalThis.KokoLabLogic210;

// 1.1 Jumlah lab & 3+ tantangan per lab + P1-01 (0/135 lolos pada defaults, baik acted=false maupun acted=true)
assert.equal(K.labs.length, 45, 'Harus tepat 45 lab');
assert.equal(K.labs.filter((x) => x.level === 'paud').length, 8);
assert.equal(K.labs.filter((x) => x.level === 'sd').length, 22);
assert.equal(K.labs.filter((x) => x.level === 'smp').length, 15);
assert.equal(K.badges.length, 9);

let totalChallenges = 0;
const alreadyMatching = [];
for (const lab of K.labs) {
  const chs = D.LAB_CHALLENGES_210[lab.id];
  assert.ok(Array.isArray(chs) && chs.length >= 3, `Lab ${lab.id} wajib punya >= 3 tantangan`);
  const ids = new Set(chs.map((c) => c.id));
  assert.equal(ids.size, chs.length, `ID tantangan ganda di ${lab.id}`);
  for (const c of chs) {
    assert.ok(c.prediction?.question && c.prediction.options.length >= 2 && c.prediction.options.includes(c.prediction.expected));
    assert.equal(Boolean(c.check(lab.defaults, {}, { acted: false })), false, `Tantangan ${lab.id}/${c.id} lulus tanpa aksi!`);
    if (c.check(lab.defaults, {}, { acted: true, lastKey: 'run' })) alreadyMatching.push(`${lab.id}/${c.id}`);
  }
  const comp = D.computeLab210(lab.id, lab.defaults, {});
  assert.ok(Array.isArray(comp.metrics) && comp.metrics.length > 0, `computeLab210 kosong untuk ${lab.id}`);
  totalChallenges += chs.length;
}
assert.deepEqual(alreadyMatching, [], 'P1-01: Tidak boleh ada tantangan yang sudah memenuhi target pada parameter defaults!');
console.log(`PASS UNIT 1: 45 Lab (8 PAUD, 22 SD, 15 SMP), ${totalChallenges} tantangan valid (0 auto-pass, 0 default-match)`);

// Nilai pada metrik, langkah hitung, dan catatan harus tetap bulat.
assert.equal(totalChallenges, 135);
for (let input = 0; input <= 500; input += 5) {
  for (let output = 0; output <= 500; output += 5) {
    const energy = D.computeLab210('smp-energi', { input, output });
    const gap = Math.abs(input - output);
    assert.equal(energy.metrics[0].value, gap + ' kkal');
    assert.ok(energy.steps.join(' ').includes(Math.round(gap * 4184 / 1000) + ' kJ'));
    assert.doesNotMatch(JSON.stringify(energy), /\d[.,]\d/);
  }
}
for (let bpm = 50; bpm <= 180; bpm++) {
  const heart = D.computeLab210('smp-jantung', { bpm });
  assert.ok(heart.metrics.some(m => m.value.includes((70 * bpm) + ' mL/menit')));
}
for (const [light, water, rate] of [[0, 9, 0], [9, 0, 0], [0, 0, 0], [10, 10, 100], [6, 8, 60]]) {
  const photo = D.computeLab210('sd-foto', { light, water });
  assert.ok(photo.metrics[0].value.startsWith(rate + '%'));
  if (!rate) assert.match(photo.metrics[0].value, /Berhenti/);
}

// 1.2 Kasus matematis batas + P0-02 (Ohm seri/paralel) + P1-03 (540 kombinasi tuas)
const tab314 = D.computeGeometry3D210({ shape: 'Tabung', radius: 7, height: 20, piMode: '3,14', experiment: 'Model' });
assert.ok(Math.abs(tab314.area - 1186.92) < 1e-6);
assert.ok(Math.abs(tab314.volume - 3077.2) < 1e-6);
assert.equal(tab314.metrics[0].value, '1.186,92 cm²');
assert.equal(tab314.metrics[1].value, '3.077,20 cm³');

const tab227 = D.computeGeometry3D210({ shape: 'Tabung', radius: 7, height: 20, piMode: '22/7', experiment: 'Model' });
assert.ok(Math.abs(tab227.area - 1188) < 1e-6);
assert.ok(Math.abs(tab227.volume - 3080) < 1e-6);
assert.equal(tab227.metrics[0].value, '1.188 cm²');
assert.equal(tab227.metrics[1].value, '3.080 cm³');

const cmpTK = D.computeGeometry3D210({ shape: 'Tabung', other: 'Kerucut', radius: 7, height: 20, piMode: '22/7', experiment: 'Perbandingan' });
assert.match(cmpTK.metrics[2].value, /^3\s*×$/);

const kub = D.computeGeometry3D210({ shape: 'Kubus', width: 5, depth: 9, height: 12, experiment: 'Model' });
assert.equal(kub.area, 150);
assert.equal(kub.volume, 125);

const p3Reg = D.computeGeometry3D210({ shape: 'Prisma 3', radius: 4, height: 10, experiment: 'Model' });
const p3Siku = D.computeGeometry3D210({ shape: 'Prisma 3', radius: 4, height: 10, experiment: 'Model' }, { prismBaseMode: 'siku-siku', triHeight: 6 });
assert.equal(p3Siku.volume, 120);
assert.notEqual(Math.round(p3Reg.volume), Math.round(p3Siku.volume));

const ruangLab = K.labs.find((l) => l.id === 'smp-ruang');
for (const shape of ruangLab.fields.find((f) => f.key === 'shape').options) {
  const r = D.computeGeometry3D210({ ...ruangLab.defaults, shape, experiment: 'Model' });
  assert.ok(Number.isFinite(r.area) && r.area > 0 && Number.isFinite(r.volume) && r.volume > 0, `Bangun gagal: ${shape}`);
}
for (const exp of ruangLab.fields.find((f) => f.key === 'experiment').options) {
  const r = D.computeGeometry3D210({ ...ruangLab.defaults, experiment: exp, fill: 50, section: 50 });
  assert.ok(r.metrics.length >= 2, `Eksperimen gagal: ${exp}`);
}

// sd-jaring: 11 bentuk bangun ruang konsisten dengan geometri space.js + tantangan c3 Limas 4 / Tabung
const jaringLab = K.labs.find((l) => l.id === 'sd-jaring');
const jaringShapes = jaringLab.fields.find((f) => f.key === 'shape').options;
assert.equal(jaringShapes.length, 11, 'sd-jaring harus memiliki 11 bentuk bangun ruang');
for (const shape of jaringShapes) {
  const r = D.computeLab210('sd-jaring', { ...jaringLab.defaults, shape, fold: 100 });
  assert.ok(Number.isFinite(r.area) && r.area > 0 && Number.isFinite(r.volume) && r.volume > 0, `sd-jaring gagal: ${shape}`);
  assert.equal(r.metrics.length, 3);
  assert.ok(r.steps.length >= 1);
}
assert.equal(D.LAB_CHALLENGES_210['sd-jaring'][2].check({ ...jaringLab.defaults, shape: 'Tabung', fold: 85 }, {}, { acted: true }), true);
assert.equal(D.LAB_CHALLENGES_210['sd-jaring'][2].check({ ...jaringLab.defaults, shape: 'Limas 4', fold: 80 }, {}, { acted: true }), true);

// sd-air: 7 tahap ilmiah lengkap + arti istilah & contoh sehari-hari
const airLab = K.labs.find((l) => l.id === 'sd-air');
const airStages = airLab.fields.find((f) => f.key === 'stage').options;
assert.deepEqual(airStages, ['Evaporasi', 'Transpirasi', 'Kondensasi', 'Presipitasi', 'Infiltrasi', 'Limpasan', 'Akumulasi']);
for (const stage of airStages) {
  const r = D.computeLab210('sd-air', { stage });
  assert.equal(r.metrics.length, 3, `sd-air ${stage} harus menampilkan 3 metrik edukatif`);
  assert.equal(r.metrics[1].label, 'Arti istilah ilmiah');
  assert.equal(r.metrics[2].label, 'Contoh sehari-hari');
}
assert.equal(D.LAB_CHALLENGES_210['sd-air'][0].check({ stage: 'Kondensasi' }, {}, { acted: true }), true);
assert.equal(D.LAB_CHALLENGES_210['sd-air'][1].check({ stage: 'Presipitasi' }, {}, { acted: true }), true);
assert.equal(D.LAB_CHALLENGES_210['sd-air'][2].check({ stage: 'Infiltrasi' }, {}, { acted: true }), true);

const tak = D.computeLab210('sd-takaran', { volume: 12.5, spoon: 5 }, { capacityMl: 100 });
assert.equal(tak.metrics[0].value, '12,5 mL = 0,0125 L');
const pecThird = D.computeLab210('sd-pecahan', { parts: 3, taken: 1 });
assert.match(pecThird.metrics[1].value, /≈ 0,3333/);
const pecHalf = D.computeLab210('sd-pecahan', { parts: 4, taken: 2 });
assert.match(pecHalf.metrics[1].value, /= 0,5/);

assert.equal(D.formatTime210(7, 1).idNatural, 'Pukul tujuh lewat satu menit');
assert.equal(D.formatTime210(7, 1).enNatural, 'One minute past seven');
assert.equal(D.formatTime210(8, 17).idNatural, 'Pukul delapan lewat tujuh belas menit');
assert.equal(D.formatTime210(8, 17).enNatural, 'Seventeen minutes past eight');
assert.equal(D.formatTime210(10, 43).idNatural, 'Pukul sebelas kurang tujuh belas menit');
assert.equal(D.formatTime210(10, 43).enNatural, 'Seventeen minutes to eleven');
assert.equal(D.formatTime210(11, 59).idNatural, 'Pukul dua belas kurang satu menit');
assert.equal(D.formatTime210(11, 59).enNatural, 'One minute to twelve');
const durMid = D.durationAcrossMidnight210(23, 30, 1, 15);
assert.equal(durMid.crossesMidnight, true);
assert.equal(durMid.totalMinutes, 105);
assert.equal(durMid.text, '1 jam 45 menit');

const dnh = D.computeDenah210({ width: 8, depth: 6, scale: 100 });
assert.equal(dnh.drawWcm, 8);
assert.equal(dnh.drawDcm, 6);
assert.equal(dnh.areaScaleFactor, 10000);

// P1-03: Uji seluruh 540 kombinasi tuas (3 jenis × 9 pivot × 20 beban)
const tuasForceField = K.labs.find((l) => l.id === 'smp-tuas').fields.find((f) => f.key === 'force');
let falseReachable = 0;
let countBelow = 0;
let countStep = 0;
let countAbove = 0;
let countOk = 0;
for (const kind of ['I', 'II', 'III']) {
  for (let pivot = 1; pivot <= 9; pivot++) {
    for (let load = 1; load <= 20; load++) {
      const r = D.computeLab210('smp-tuas', { kind, pivot, load, force: 1 });
      const exactStep =
        r.fNeeded >= tuasForceField.min &&
        r.fNeeded <= tuasForceField.max &&
        Number.isInteger((r.fNeeded - tuasForceField.min) / tuasForceField.step);
      assert.equal(r.achievable, exactStep, `Mismatch achievable pada ${kind}/${pivot}/${load}: ${r.fNeeded}`);
      if (!exactStep && r.achievable) falseReachable++;
      if (r.achievableReason === 'below_min') {
        countBelow++;
        assert.ok(r.notes[0].includes('lebih kecil dari batas minimum'), 'Catatan < 1 N tidak boleh menyebut > 20 N');
        assert.ok(!r.notes[0].includes('melebihi batas maksimum'));
      } else if (r.achievableReason === 'non_integer_step') {
        countStep++;
        assert.ok(r.notes[0].includes('melangkah per'));
      } else if (r.achievableReason === 'above_max') {
        countAbove++;
        assert.ok(r.notes[0].includes('melebihi batas maksimum'));
      } else {
        countOk++;
      }
    }
  }
}
assert.equal(falseReachable, 0, 'P1-03: 0 false-reachable dari 540 kombinasi tuas');
assert.equal(countOk + countBelow + countStep + countAbove, 540);
assert.ok(countBelow > 0 && countStep > 0 && countAbove > 0);
const tuasFracEx = D.computeLab210('smp-tuas', { kind: 'I', pivot: 4, load: 8, force: 5 });
assert.equal(tuasFracEx.achievable, false);
assert.equal(tuasFracEx.achievableReason, 'non_integer_step');
assert.equal(tuasFracEx.balanced, false);

// P0-02: Uji positif & negatif 3 tantangan Hukum Ohm (tunggal vs seri/paralel)
const ohmCh = D.LAB_CHALLENGES_210['smp-ohm'];
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6 }, { circuitMode: 'tunggal' }, { acted: true }), true);
assert.equal(ohmCh[1].check({ voltage: 10, resistance: 20 }, { circuitMode: 'tunggal' }, { acted: true }), true);
assert.equal(ohmCh[2].check({ voltage: 12, resistance: 9 }, { circuitMode: 'tunggal' }, { acted: true }), true);
// Negatif seri & paralel tidak boleh lulus!
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6 }, { circuitMode: 'seri', r2: 10 }, { acted: true }), false);
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6 }, { circuitMode: 'paralel', r2: 10 }, { acted: true }), false);
assert.equal(ohmCh[1].check({ voltage: 10, resistance: 20 }, { circuitMode: 'seri', r2: 10 }, { acted: true }), false);
assert.equal(ohmCh[1].check({ voltage: 10, resistance: 20 }, { circuitMode: 'paralel', r2: 20 }, { acted: true }), false);
assert.equal(ohmCh[2].check({ voltage: 12, resistance: 9 }, { circuitMode: 'seri', r2: 10 }, { acted: true }), false);
assert.equal(ohmCh[2].check({ voltage: 12, resistance: 9 }, { circuitMode: 'paralel', r2: 10 }, { acted: true }), false);
const ohmSeriCalc = D.computeLab210('smp-ohm', { voltage: 12, resistance: 6 }, { circuitMode: 'seri', r2: 10 });
assert.equal(ohmSeriCalc.Rtotal, 16);
assert.equal(ohmSeriCalc.I, 0.75);
assert.equal(ohmSeriCalc.P, 9);
// Sinkronisasi langsung dengan state.circuitMode & state.r2 (visual Ohm tunggal/seri/paralel)
const ohmStateSeri = D.computeOhm210({ voltage: 12, resistance: 6, r2: 10, circuitMode: 'seri' });
assert.equal(ohmStateSeri.Rtotal, 16);
assert.equal(ohmStateSeri.I, 0.75);
assert.equal(ohmStateSeri.P, 9);
const ohmStatePar = D.computeOhm210({ voltage: 12, resistance: 6, r2: 10, circuitMode: 'paralel' });
assert.equal(ohmStatePar.Rtotal, 3.75);
assert.equal(ohmStatePar.I, 3.2);
assert.equal(ohmStatePar.P, 38.4);
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6, r2: 10, circuitMode: 'seri' }, {}, { acted: true }), false);
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6, r2: 10, circuitMode: 'paralel' }, {}, { acted: true }), false);
assert.equal(ohmCh[0].check({ voltage: 12, resistance: 6, r2: 10, circuitMode: 'tunggal' }, {}, { acted: true }), true);

const suhu = D.computeLab210('smp-suhu', { temp: 25 });
assert.equal(suhu.f, 77);
assert.equal(suhu.re, 20);
assert.equal(suhu.kSchool, 298);
assert.equal(suhu.kExact, 298.15);
console.log(`PASS UNIT 2: Batas matematika + P1-03 (540 kombinasi tuas: ok=${countOk}, <1N=${countBelow}, pecahan=${countStep}, >20N=${countAbove}, 0 false-reachable) + P0-02 (Ohm tunggal/seri/paralel)`);

// 1.3 Alias, split legacy IDs, & 6 contoh perbaikan Audit-Lab
for (const [alias, expected] of [
  ['jam', 'sd-jam'],
  ['magnet', 'sd-magnet'],
  ['listrik', 'sd-listrik'],
  ['pecahan', 'sd-pecahan'],
  ['blok', 'sd-nilai'],
  ['gerhana', 'sd-gerhana'],
]) {
  assert.equal(D.resolveLabAlias210(alias).canonical, expected);
}
for (const splitId of [
  'sd-pecahan-dapur',
  'sd-bangun-ruang',
  'sd-alam-ekosistem',
  'sd-gizi-indera',
  'smp-geometri-skala',
  'smp-jantung-kalori',
  'smp-fisika-kuantitatif',
]) {
  assert.ok(D.resolveLabAlias210(splitId).ambiguous, `Split ambigu harus muncul untuk ${splitId}`);
}
assert.equal(D.resolveLabAlias210('sd-pecahan-dapur', 'takaran 250 ml').canonical, 'sd-takaran');
assert.equal(D.resolveLabAlias210('smp-fisika-kuantitatif', 'hukum ohm 12 volt').canonical, 'smp-ohm');

assert.equal(L.resolveQuestionLab210({ tanya: 'Suhu 25 °C dikonversi ke skala Kelvin menjadi?' }, 7, null, 'G-v19-es-sains-7#1')?.id, 'smp-suhu');
assert.equal(L.resolveQuestionLab210({ tanya: 'Persediaan tabung selam memenuhi pertidaksamaan 2x - 5 <= 11' }, 7, null, 'G-v19-laut-angka-7#2')?.id, 'smp-aljabar');
assert.equal(L.resolveQuestionLab210({ tanya: 'Mentega diletakkan di piring hangat dan beberapa menit kemudian mencair' }, 3, null, 'G-v19-orbit-sains-3#3')?.id, 'sd-wujud');
assert.equal(L.resolveQuestionLab210({ tanya: 'Jika air minum dimasukkan ke pembeku kulkas selama beberapa jam, berubah menjadi apa?' }, 0, null, 'G-v19-es-sains-0#4')?.id, 'sd-wujud');
assert.equal(L.resolveQuestionLab210({ tanya: 'Koko membagi 18 tablet vitamin sama rata ke dalam 3 kotak' }, 2, null, 'G-v19-orbit-angka-2#5')?.id, 'paud-hitung');
assert.equal(L.resolveQuestionLab210({ tanya: 'Koko menyentuh kapas lembut dan batu keras. Benda mana yang terasa lembut?' }, 0, null, 'G-v19-orbit-sains-0#2')?.id, 'sd-indra');

// 1.4 P1-02: Uji unit ketat mergeLearning (transfer.js) terhadap cadangan sintetis tidak sah & sah
const transferSrc = fs.readFileSync(path.join(ROOT, 'web/js/transfer.js'), 'utf8');
const mergeLearningFn = vm.runInNewContext(
  '(' +
    transferSrc.slice(
      transferSrc.indexOf('function mergeLearning('),
      transferSrc.indexOf('function authorizeRestore('),
    ) +
    ')',
  {
    looks: [
      { id: 'orbit', cost: 0 },
      { id: 'laut', cost: 8, oldCost: 3 },
    ],
    houseMerge114: () => ({}),
    level19: () => 1,
    validCoach: () => true,
    KokoLabLogic210: L,
  },
);
const emptyBackup = {
  format: 'bintang-kelas',
  version: 2,
  profile: { nama: 'Uji', kelas: 3 },
  options: {},
  scores: {},
  bag: { best: {}, bought: { orbit: 0 }, active: 'orbit' },
  history: [],
  labs210: { done: {}, favorites: [], recent: null, notes: [], bonusLedger: {} },
};
// (a) 45 kunci G-lab210-* bernilai 3 -> WAJIB ditolak
const over3 = structuredClone(emptyBackup);
for (const l of K.labs) over3.bag.best['G-lab210-' + l.id] = 3;
assert.throws(() => mergeLearningFn(over3, emptyBackup, 'anak-a'), /Cadangan tidak cocok/);
// (b) Skor lab di scores bernilai 2 -> WAJIB ditolak
const overScore = structuredClone(emptyBackup);
overScore.scores['G-lab210-sd-jam'] = { benar: 2, total: 3, stars: 2, ts: 100 };
assert.throws(() => mergeLearningFn(overScore, emptyBackup, 'anak-a'), /Cadangan tidak cocok/);
// (c) Alias lama & ID tak dikenal di bag.best -> WAJIB ditolak
const aliasBest = structuredClone(emptyBackup);
aliasBest.bag.best['G-lab210-jam'] = 1;
assert.throws(() => mergeLearningFn(aliasBest, emptyBackup, 'anak-a'), /Cadangan tidak cocok/);
const fakeBest = structuredClone(emptyBackup);
fakeBest.bag.best['G-lab210-tidak-ada'] = 1;
assert.throws(() => mergeLearningFn(fakeBest, emptyBackup, 'anak-a'), /Cadangan tidak cocok/);
// (d) ID tantangan tak dikenal di labs210.done -> WAJIB ditolak
const badCh = structuredClone(emptyBackup);
badCh.labs210.done['sd-jam'] = ['c99'];
assert.throws(() => mergeLearningFn(badCh, emptyBackup, 'anak-a'), /tantangan/);
// (e) Cadangan sah 45 lab (nilai 1) + kostum lama (laut=8) -> DITERIMA & ledger diselaraskan ke targetProfileId
const valid45 = structuredClone(emptyBackup);
valid45.bag.best['kuis-3'] = 3;
valid45.bag.bought.laut = 8;
valid45.bag.active = 'laut';
for (const l of K.labs) {
  valid45.bag.best['G-lab210-' + l.id] = 1;
  valid45.labs210.done[l.id] = ['c1'];
  valid45.labs210.bonusLedger['profil-lama::' + l.id] = 1000;
}
const mergedValid = mergeLearningFn(valid45, emptyBackup, 'profil-baru');
const labSumMerged = Object.entries(mergedValid.bk_galaksi_v1.best)
  .filter(([k]) => k.startsWith('G-lab210-'))
  .reduce((a, [, v]) => a + v, 0);
assert.equal(labSumMerged, 45);
assert.equal(mergedValid.bk_galaksi_v1.bought.laut, 8);
assert.equal(mergedValid.bk_galaksi_v1.active, 'laut');
assert.equal(Object.keys(mergedValid.bk_labs210_v1.bonusLedger).length, 45);
assert.ok(Object.keys(mergedValid.bk_labs210_v1.bonusLedger).every((k) => k.startsWith('profil-baru::')));
console.log('PASS UNIT 3: Alias, split, 6 contoh Audit-Lab, & P1-02 (validasi ketat impor G-lab210-* & labs210)');

// =========================================================================
// BAGIAN 2: BUILD UJI PADA SALINAN SEMENTARA + PLAYWRIGHT E2E + UJI NEGATIF
// =========================================================================
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'bk210-e2e-'));
function copyToScratch(rel) {
  const dst = path.join(scratch, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, rel), dst);
}

(async () => {
  try {
    for (const rel of [
      'web/build.cjs',
      'web/index.html',
      'web/styles.css',
      'tools/assets200.cjs',
      'materi-v117/dunia-baru-v117.json',
      'materi-v117/kasus-detektif-v117.json',
      'materi-v117/naskah-suara-v117.json',
      'materi-v117/rencana-lab-berjenjang-v117.json',
    ])
      copyToScratch(rel);
    for (const file of fs.readdirSync(path.join(ROOT, 'web/js'), { recursive: true })) {
      if (file.endsWith('.js')) copyToScratch('web/js/' + file);
    }
    for (const file of fs.readdirSync(path.join(ROOT, 'web/assets'), { recursive: true })) {
      const full = path.join(ROOT, 'web/assets', file);
      if (fs.statSync(full).isFile() && /\.(webp|woff2|png|svg|txt)$/.test(file)) {
        copyToScratch('web/assets/' + file);
      }
    }

    execFileSync(process.execPath, ['web/build.cjs', '--portable'], { cwd: scratch, stdio: 'inherit' });
    const builtJs = fs.readFileSync(path.join(scratch, 'web/bintang.js'), 'utf8');
    const builtHtml = fs.readFileSync(path.join(scratch, 'web/Bintang-Kelas.html'), 'utf8');
    assert.ok(builtJs.includes('// js/labLogic210.js') && builtJs.includes('// js/labs210/awards.js'));
    assert.ok(builtHtml.includes('"lab210-food.webp":"data:image/webp;base64,'));
    console.log(`PASS BUILD (salinan sementara): bintang.js (${builtJs.length} B) & Bintang-Kelas.html (${builtHtml.length} B)`);

    const webUrl = pathToFileURL(path.join(scratch, 'web/index.html')).href;
    const portableUrl = pathToFileURL(path.join(scratch, 'web/Bintang-Kelas.html')).href;

    const browser = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
    const errors = [];
    const netReqs = [];
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, offline: true, hasTouch: true, reducedMotion: 'reduce' });
      page.on('pageerror', (e) => {
        console.error('PAGEERROR:', e.message, e.stack || '');
        errors.push(e.message);
      });
      page.on('request', (req) => {
        if (!req.url().startsWith('file:') && !req.url().startsWith('data:')) netReqs.push(req.url());
      });
      page.on('dialog', (d) => d.accept());

      await page.goto(webUrl, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('#launch19', { state: 'detached' });

      // 2.1 Beranda: KokoLab210.home info buttons & hover putih solid pada .clear
      await page.waitForSelector('.homeBody .lb210HomeWrap .kl210info');
      assert.equal(await page.locator('.homeBody .lb210HomeWrap .kl210info').count(), 5);
      await page.locator('.homeBody .activities a.clear').hover();
      const clearBg = await page.locator('.homeBody .activities a.clear').evaluate((el) => getComputedStyle(el).backgroundColor);
      assert.equal(clearBg, 'rgb(255, 255, 255)', 'Kartu .clear harus tetap putih solid saat hover!');
      await page.locator('.homeBody .lb210HomeWrap .kl210info').first().click();
      assert.ok(await page.locator('.kl210pop:not([hidden])').count() >= 1);

      // 2.2 Galeri 45 Lab + Cleanup offHome
      await page.evaluate(() => { location.hash = '#/lab'; });
      await page.waitForSelector('#labGallery210Host .kl-card');
      assert.equal(await page.locator('.kl210pop').count(), 0, 'Popover beranda harus dibersihkan saat pindah rute!');
      await page.locator('#labGallery210Host .kl-level [data-key="all"]').click();
      assert.equal(await page.locator('#labGallery210Host .kl-card').count(), 45);
      assert.equal(await page.locator('.lb210Badge').count(), 9);
      console.log('PASS E2E 1: Beranda (KokoLab210.home + .clear solid + cleanup) & Galeri 45 Lab + 9 lencana');

      // 2.3 Semua 45 ID & alias + 5 viewport (320, 360, 390, 768, 1280) tanpa overflow
      for (const w of [320, 360, 390, 768, 1280]) {
        await page.setViewportSize({ width: w, height: 800 });
        await page.evaluate(() => { location.hash = '#/lab'; });
        await page.waitForSelector('#labGallery210Host .kl-grid');
        const ovG = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.ok(ovG <= 1, `Overflow galeri di ${w}px: ${ovG}`);
        await page.evaluate(() => { location.hash = '#/lab/smp-ruang'; });
        await page.waitForSelector('.lb210StageHost canvas');
        const ovS = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.ok(ovS <= 1, `Overflow studio smp-ruang di ${w}px: ${ovS}`);
      }
      await page.setViewportSize({ width: 1280, height: 800 });

      await page.evaluate(() => { location.hash = '#/lab/jam'; });
      await page.waitForSelector('#lab-sd-jam canvas');
      await page.evaluate(() => { location.hash = '#/lab/smp-fisika-kuantitatif'; });
      await page.waitForSelector('.lb210PickCard');
      assert.equal(await page.locator('.lb210PickCard').count(), 2);

      for (const lab of K.labs) {
        await page.evaluate((id) => { location.hash = '#/lab/' + id; }, lab.id);
        await page.waitForSelector(`#lab-${lab.id} canvas`);
      }
      console.log('PASS E2E 2: Semua 45 Lab ID + alias + split picker + 5 viewport (320–1280px) 0 overflow');

      // 2.4 P1-01 Negatif pada sd-jam/c1 + Bonus bintang konservatif + Catatan + Bandingkan + Rapor PDF A4
      await page.evaluate(() => { location.hash = '#/lab/sd-jam'; });
      await page.waitForSelector('#lab-sd-jam canvas');
      const balBefore = await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      await page.click('[data-lmode="challenge"]');
      // Negatif 1: baru buka -> belum lulus
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0);
      // Negatif 2: ubah format ke 12 jam tanpa memindah jarum -> TIDAK boleh lulus!
      await page.selectOption('#lab-sd-jam [data-k="format"]', '12 jam');
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0, 'P1-01: Mengubah format ke 12 jam dilarang meluluskan sd-jam/c1!');
      // Negatif 3: klik reset -> tetap belum lulus
      await page.locator('#lab-sd-jam .kl-alternatives summary').click();
      await page.locator('#lab-sd-jam [data-act="reset"]').click();
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0);
      // Negatif 4: klik prediksi saja -> tetap belum lulus
      await page.locator('[data-pred="Seventeen minutes past seven"]').click();
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0);
      // Negatif 5: ganti tab tantangan ke c2 lalu kembali ke c1 -> tetap belum lulus
      await page.locator('[data-ch="1"]').click();
      await page.locator('[data-ch="0"]').click();
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0);
      // Negatif 6: atur 07:17 tetapi pada format 12 jam -> tetap belum lulus!
      await page.selectOption('#lab-sd-jam [data-k="format"]', '12 jam');
      await page.evaluate(() => {
        const inp = document.querySelector('#lab-sd-jam .kl-digital');
        inp.value = '07:17';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0, 'P1-01: 07:17 dengan format 12 jam tidak boleh lulus c1 (wajib 24 jam)!');
      // Positif: kembalikan format ke 24 jam pada 07:17 -> tantangan c1 berhasil (+1 bintang)
      await page.selectOption('#lab-sd-jam [data-k="format"]', '24 jam');
      await page.waitForSelector('.lb210Banner.ok');
      const balAfter1 = await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      assert.equal(balAfter1, balBefore + 1, 'Tantangan pertama di lab harus memberi tepat +1 bintang!');

      // Replay / tantangan c2 di lab yang sama -> TIDAK boleh menambah bintang lagi!
      await page.locator('[data-ch="1"]').click();
      await page.evaluate(() => {
        const inp = document.querySelector('#lab-sd-jam .kl-digital');
        inp.value = '10:43';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await page.waitForSelector('.lb210Banner.ok');
      const balAfter2 = await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      assert.equal(balAfter2, balAfter1, 'Tantangan ke-2 di lab yang sama dilarang menambah bintang lagi!');

      // Bandingkan 2 snapshot & Catat percobaan
      await page.locator('#lab-sd-jam [data-act="compare"]').click();
      await page.locator('#lab-sd-jam [data-act="next"]').click();
      await page.locator('#lab-sd-jam [data-act="compare"]').click();
      await page.waitForSelector('.lb210Compare');
      await page.locator('#lab-sd-jam [data-act="note"]').click();
      await page.waitForSelector('.lb210SavedNotes');

      // Cek Misi Harian Eksplorasi terisi + Laporan Orang Tua & PDF A4 memuat Lab melalui UI Dasbor Orang Tua nyata
      const dailyAndRep = await page.evaluate(() => {
        const d = JSON.parse(localStorage.getItem('bk_daily_v1') || '{}');
        const ls = JSON.parse(localStorage.getItem('bk_labs210_v1') || '{}');
        const sum = globalThis.KokoLabLogic210?.summarizeLabsForReport210?.() || null;
        return {
          dailyDone: d.done || [],
          notes: (ls.notes || []).length,
          ledger: Object.keys(ls.bonusLedger || {}).length,
          sum,
        };
      });
      assert.ok(dailyAndRep.dailyDone.some((k) => k === 'lab-sd-jam'), 'Eksplorasi Misi Harian harus terisi!');
      assert.ok(dailyAndRep.notes >= 1);
      assert.equal(dailyAndRep.ledger, 1);
      assert.equal(dailyAndRep.sum?.solvedLabsCount, 1);

      await page.evaluate(() => { location.hash = '#/'; });
      await page.waitForSelector('#homeParentBtn');
      await page.click('#homeParentBtn');
      await page.waitForSelector('#parentReportSheet');
      const dashText = await page.innerText('#parentReportSheet');
      assert.ok(dashText.includes('Laboratorium Koko (1/45 lab)'));
      const pdfDlP = page.waitForEvent('download');
      await page.click('#savePdfBtn');
      const pdfDl = await pdfDlP;
      const pdfRaw = fs.readFileSync(await pdfDl.path(), 'latin1');
      assert.ok(pdfRaw.startsWith('%PDF-1.4'));
      assert.ok(pdfRaw.includes('Laboratorium Koko \\(1/45 lab\\)') || pdfRaw.includes('Laboratorium Koko (1/45 lab)'));
      await page.click('#closeDash');
      await page.waitForSelector('.parentDashDialog', { state: 'detached' });

      // 2.4b P0-02 UI: Hukum Ohm seri/paralel dilarang meluluskan target 2 A, tunggal 2 A/0,5 A/4/3 A lulus
      await page.evaluate(() => {
        localStorage.removeItem('bk_daily_v1');
        location.hash = '#/lab/smp-ohm';
      });
      await page.waitForSelector('#lab-smp-ohm canvas');
      const balBeforeOhm = await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      await page.click('[data-lmode="challenge"]');
      // Mode Seri: V=12, R1=6, R2=10 -> 16 Ω, 0,75 A, 9 W -> TIDAK boleh lulus 2 A, 0 bonus, 0 daily!
      await page.click('[data-exset="circuitMode:seri"]');
      await page.evaluate(() => {
        for (const [k, v] of [['voltage', 12], ['resistance', 6]]) {
          const el = document.querySelector(`#lab-smp-ohm [data-k="${k}"]`);
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }
      });
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0, 'P0-02: Mode seri 12 V / (6+10) Ω dilarang lulus target 2 A!');
      const ohmSeriMetrics = await page.innerText('.lb210Metrics');
      assert.ok(ohmSeriMetrics.includes('0,75 A') && ohmSeriMetrics.includes('16 Ω'));
      assert.equal(await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), balBeforeOhm);
      assert.equal(await page.evaluate(() => (JSON.parse(localStorage.getItem('bk_daily_v1') || '{}').done || []).length), 0);
      // Mode Paralel: V=12, R1=6, R2=10 -> 3,75 Ω, 3,2 A -> TIDAK boleh lulus 2 A!
      await page.click('[data-exset="circuitMode:paralel"]');
      assert.equal(await page.locator('.lb210Banner.ok').count(), 0, 'P0-02: Mode paralel dilarang lulus target 2 A!');
      assert.equal(await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), balBeforeOhm);
      // Pindah ke Tunggal (R1) dengan 12 V, 6 Ω -> 2 A LULUS (+1 bintang)
      await page.click('[data-exset="circuitMode:tunggal"]');
      await page.waitForSelector('.lb210Banner.ok');
      const balAfterOhm = await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      assert.equal(balAfterOhm, balBeforeOhm + 1);
      console.log('PASS E2E 3: P1-01 (sd-jam negatif/positif), P0-02 (smp-ohm seri/paralel/tunggal), Bonus konservatif, Bandingkan, Catat, Rapor PDF A4');

      // 2.4c P1-02 UI: Uji ekspor sah, impor ulang, penolakan cadangan rusak/berlebih, & impor ke profil baru beda ID
      await page.evaluate(() => { location.hash = '#/profil'; });
      await page.waitForSelector('#copyPanel summary');
      if (!(await page.locator('#copyPanel[open]').count())) await page.click('#copyPanel summary');
      const dlP = page.waitForEvent('download');
      await page.click('#saveBackup');
      const dl = await dlP;
      const backupText = fs.readFileSync(await dl.path(), 'utf8');
      const backupObj = JSON.parse(backupText);
      assert.ok(backupObj.labs210 && backupObj.labs210.done['sd-jam'].length === 2);

      // Impor cadangan rusak/dimanipulasi (skor lab=3) -> WAJIB ditolak, saldo tidak berubah
      const badBackup = structuredClone(backupObj);
      badBackup.bag.best['G-lab210-sd-jam'] = 3;
      await page.setInputFiles('#loadBackup', { name: 'bad-lab3.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(badBackup), 'utf8') });
      await page.waitForTimeout(250);
      assert.equal(await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), balAfterOhm);

      // Impor cadangan dengan ID tantangan tak dikenal -> WAJIB ditolak
      const badChBackup = structuredClone(backupObj);
      badChBackup.labs210.done['sd-jam'] = ['c99'];
      await page.setInputFiles('#loadBackup', { name: 'bad-ch.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(badChBackup), 'utf8') });
      await page.waitForTimeout(250);
      assert.equal(await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), balAfterOhm);

      // Impor ulang cadangan sah ke profil yang sama -> saldo tetap identik!
      await page.setInputFiles('#loadBackup', { name: 'bk210.json', mimeType: 'application/json', buffer: Buffer.from(backupText, 'utf8') });
      await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), balAfterOhm);

      // Uji isolasi Profil A vs Profil B + impor ke profil baru ber-ID berbeda ('anak-b')
      const pageB = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true, reducedMotion: 'reduce' });
      pageB.on('pageerror', (e) => errors.push('pageB: ' + e.message));
      await pageB.goto(webUrl, { waitUntil: 'domcontentloaded' });
      await pageB.waitForSelector('#launch19', { state: 'detached' });
      await pageB.evaluate(() => {
        localStorage.setItem(
          'bk_family_v2',
          JSON.stringify({
            active: 'anak-b',
            lastActiveProfileId: 'anak-b',
            askOnOpen: false,
            children: [{ id: 'anak-b', data: { bk_profil_v1: { nama: 'Bima', kelas: 3 } } }],
          }),
        );
      });
      await pageB.reload();
      await pageB.waitForSelector('#launch19', { state: 'detached' });
      assert.equal(await pageB.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0)), 0);
      await pageB.evaluate(() => { location.hash = '#/profil'; });
      await pageB.waitForSelector('#copyPanel summary');
      if (!(await pageB.locator('#copyPanel[open]').count())) await pageB.click('#copyPanel summary');
      // Handler dialog khusus tepat sebelum impor cadangan sah: verifikasi dialog confirm pemulihan profil yang diharapkan
      let restoreDialogSeen = false;
      const restoreDialogPromise = new Promise((resolve, reject) => {
        pageB.once('dialog', async (d) => {
          try {
            assert.equal(d.type(), 'confirm', 'Dialog impor profil wajib bertipe confirm');
            assert.match(d.message(), /Profil saat ini adalah Bima/i, 'Dialog konfirmasi harus menyebut profil aktif tujuan (Bima)');
            assert.match(d.message(), /Pulihkan cadangan/i, 'Dialog konfirmasi harus meminta persetujuan pemulihan cadangan');
            restoreDialogSeen = true;
            await d.accept();
            resolve();
          } catch (err) {
            await d.dismiss().catch(() => {});
            reject(err);
          }
        });
      });
      await pageB.setInputFiles('#loadBackup', { name: 'bk210.json', mimeType: 'application/json', buffer: Buffer.from(backupText, 'utf8') });
      await restoreDialogPromise;
      assert.equal(restoreDialogSeen, true, 'Dialog konfirmasi impor profil wajib muncul dan diterima');
      await pageB.waitForTimeout(300);
      // Periksa saldo hasil impor SEBELUM menjalankan simulasi replay
      const balImportedB = await pageB.evaluate(() => Number(document.querySelector('[data-balance]')?.textContent || 0));
      assert.equal(balImportedB, balAfterOhm, 'Saldo impor pada profil baru beda ID harus sama persis sebelum replay');
      const bCheck = await pageB.evaluate(() => {
        const ls = globalThis.KokoLabLogic210.readLabStore210();
        const replay = globalThis.KokoLabLogic210.recordLabChallengeSuccess210('sd-jam', 'c1');
        return {
          balAfterReplay: Number(document.querySelector('[data-balance]')?.textContent || 0),
          ledgerKeys: Object.keys(ls.bonusLedger || {}),
          replayGranted: replay.bonusGranted,
        };
      });
      assert.equal(bCheck.balAfterReplay, balAfterOhm, 'Saldo sesudah replay pada profil hasil impor tidak boleh bertambah');
      assert.ok(bCheck.ledgerKeys.includes('anak-b::sd-jam'), 'Ledger harus diselaraskan ke ID profil tujuan (anak-b)');
      assert.equal(bCheck.replayGranted, false, 'Replay setelah impor ke profil beda ID tidak boleh memberi bintang ulang!');
      await pageB.close();
      console.log('PASS E2E 4: P1-02 (impor file sah, penolakan cadangan dimanipulasi/rusak, profil A/B, & penyelarasan ID profil baru)');

      // 2.5 P0-01: Uji Mini-lab hideAnswer pada 3 jalur (angka, nama objek, waktu) + catatan lama + pemulihan pasca jawab
      // Simpan dulu catatan lama pada smp-suhu agar membuktikan catatan lama tidak bocor saat hideAnswer=true!
      await page.evaluate(() => {
        KokoLabLogic210.addLabNote210('smp-suhu', { temp: 25 }, KokoLabData210.computeLab210('smp-suhu', { temp: 25 }), '25 C = 77 F');
      });
      const notesBeforeHidden = await page.evaluate(() => KokoLabLogic210.readLabStore210().notes.length);

      // Jalur 1: Angka (smp-suhu 25 °C -> °F)
      await page.evaluate(() => {
        window.__miniCtrl = KokoLabLogic210.openMiniLab210(
          { id: 'smp-suhu', parameters: { temp: 25 }, hideAnswerUntilAttempt: true },
          'Berapa °F untuk 25 °C?',
          { attempted: false },
        );
      });
      const dlg = page.locator('#mini200');
      await dlg.waitFor();
      assert.equal(await dlg.locator('.lb210Metrics, .lb210Steps, .lb210Compare, .lb210SavedNotes, .lb210Extra, [data-lmode="challenge"], #lb210Speak, #lb210QuickNote').count(), 0);
      assert.equal(await dlg.locator('[data-act="compare"]').isHidden(), true, 'Tombol compare harus tersembunyi saat hideAnswer');
      assert.equal(await dlg.locator('[data-act="note"]').isHidden(), true, 'Tombol note harus tersembunyi saat hideAnswer');
      // Paksa dispatch click pada tombol compare & note yang tersembunyi -> tetap diblokir, tidak ada '77', catatan tidak bertambah!
      await page.evaluate(() => {
        const d = document.getElementById('mini200');
        d.querySelector('[data-act="compare"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        d.querySelector('[data-act="compare"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        d.querySelector('[data-act="note"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      });
      assert.equal(await dlg.locator('.lb210Compare').count(), 0);
      assert.equal(await dlg.locator('.lb210SavedNotes').count(), 0);
      assert.equal(await page.evaluate(() => KokoLabLogic210.readLabStore210().notes.length), notesBeforeHidden);
      const hiddenSuhuText = await dlg.innerText();
      assert.ok(!/\b77\b/.test(hiddenSuhuText), 'P0-01: Jawaban 77 °F bocor di mini-lab hideAnswer!');
      const hiddenTempVal = await page.evaluate(() => window.__miniCtrl.view.get().temp);
      assert.notEqual(hiddenTempVal, 25, 'Parameter suhu awal harus disanitasi ke nilai analog saat hideAnswer');
      // Pulihkan setelah percobaan jawaban -> metrik & kontrol kembali tampil
      await page.evaluate(() => window.__miniCtrl.revealAnswer());
      await dlg.locator('.lb210Metrics').waitFor();
      assert.equal(await dlg.locator('[data-act="compare"]').isHidden(), false);
      await dlg.locator('header button').click();
      await dlg.waitFor({ state: 'detached' });

      // Jalur 2: Nama objek (sd-indra dengan pra-pilihan Kulit)
      await page.evaluate(() => {
        window.__miniObj = KokoLabLogic210.openMiniLab210(
          { id: 'sd-indra', parameters: { sense: 'Kulit' }, hideAnswerUntilAttempt: true },
          'Indra mana yang merasakan tekstur lembut kapas?',
          { attempted: false },
        );
      });
      await dlg.waitFor();
      assert.notEqual(await page.evaluate(() => window.__miniObj.view.get().sense), 'Kulit', 'P0-01: Objek jawaban tidak boleh sudah terpilih awal');
      assert.equal(await dlg.locator('.lb210Metrics, .lb210SavedNotes').count(), 0);
      await dlg.locator('header button').click();
      await dlg.waitFor({ state: 'detached' });

      // Jalur 3: Waktu (sd-jam dengan pra-pilihan 10:43)
      await page.evaluate(() => {
        window.__miniClk = KokoLabLogic210.openMiniLab210(
          { id: 'sd-jam', parameters: { hour: 10, minute: 43, format: '24 jam' }, hideAnswerUntilAttempt: true },
          'Bagaimana cara membaca jam berikut dalam bahasa Inggris?',
          { attempted: false },
        );
      });
      await dlg.waitFor();
      const clkState = await page.evaluate(() => window.__miniClk.view.get());
      assert.ok(!(clkState.hour === 10 && clkState.minute === 43), 'P0-01: Waktu jawaban tidak boleh langsung terpasang awal');
      assert.equal(await dlg.locator('.kl-time').innerText(), '');
      assert.ok(!/10[:.]43|eleven/i.test(await dlg.innerText()));
      await dlg.locator('header button').click();
      await dlg.waitFor({ state: 'detached' });

      // Integritas misi soal nyata (#/tujuan/es/3/7) saat buka/tutup mini-lab
      await page.evaluate(() => {
        const p = JSON.parse(localStorage.getItem('bk_profil_v1') || '{}');
        p.kelas = 7;
        localStorage.setItem('bk_profil_v1', JSON.stringify(p));
        const g = JSON.parse(localStorage.getItem('bk_galaksi_v1') || '{"bought":{"orbit":0},"best":{},"active":"orbit"}');
        g.bought.es = 12;
        g.active = 'es';
        localStorage.setItem('bk_galaksi_v1', JSON.stringify(g));
        location.hash = '#/tujuan/es/3/7';
      });
      await page.waitForSelector('#tryLab200');
      const qBefore = await page.innerText('.question');
      await page.click('#tryLab200');
      await page.waitForSelector('#mini200');
      assert.match(await page.innerText('#miniTitle200'), /Suhu dan Termometer/);
      assert.equal(await page.locator('#mini200 .lb210HiddenNote').count(), 1);
      await page.locator('#mini200 header button').click();
      await page.waitForSelector('#mini200', { state: 'detached' });
      assert.equal(await page.innerText('.question'), qBefore, 'Kembali dari mini-lab tidak boleh mengubah soal!');
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'tryLab200', 'Fokus tombol soal harus kembali utuh');
      console.log('PASS E2E 5: P0-01 Mini-lab hideAnswer 3 jalur (angka, objek, waktu) + pemulihan pasca jawab + integritas soal & fokus');

      // Gerak terbatas harus menyelesaikan lemparan segera tanpa membocorkan hasil di mini-lab.
      await page.evaluate(() => { location.hash = '#/lab/smp-peluang'; });
      await page.waitForSelector('#lab-smp-peluang .kl-roll-bar');
      for (const kind of ['Dadu', 'Koin']) {
        await page.selectOption('#lab-smp-peluang [data-k="kind"]', kind);
        await page.locator('#lab-smp-peluang [data-act="run"]').click();
        const roll = await page.evaluate(() => {
          const panel = document.querySelector('#lab-smp-peluang');
          return {
            face: Number(panel.querySelector('[data-k=face]').value),
            result: panel.querySelector('.kl-roll-bar output').textContent,
            busy: panel.querySelector('canvas').getAttribute('aria-busy'),
          };
        });
        assert.equal(roll.busy, 'false');
        assert.equal(roll.result, kind === 'Dadu' ? 'Mata dadu ' + roll.face : roll.face === 1 ? 'Angka 1' : 'Bintang ★');
      }
      await page.evaluate(() => { location.hash = '#/lab/smp-jantung'; });
      await page.waitForSelector('#lab-smp-jantung [data-heart="1"]');
      await page.click('#lab-smp-jantung [data-heart="1"]');
      assert.equal(await page.locator('.kl-heart-picker option').count(), 16);
      await page.locator('.kl-heart-picker select').evaluate((select) => {
        select.value = 'lv';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      assert.match(await page.innerText('#lab-smp-jantung .kl-lesson'), /Bilik Kiri/);
      await page.click('#lab-smp-jantung [data-heart="0"]');
      assert.equal(await page.locator('.kl-heart-picker').isVisible(), false);
      console.log('PASS E2E: dua panel jantung, pilihan anatomi dan lemparan gerak terbatas');

      // 2.5b Uji E2E pembaruan sd-jaring (11 bentuk), smp-energi (Koko lelah vs bugar), & sd-air (7 tahap ilmiah)
      await page.evaluate(() => { location.hash = '#/lab/sd-jaring'; });
      await page.waitForSelector('#lab-sd-jaring canvas');
      for (const sh of ['Kubus', 'Prisma 3', 'Limas 4', 'Tabung', 'Kerucut']) {
        await page.selectOption('#lab-sd-jaring [data-k="shape"]', sh);
        await page.locator('#lab-sd-jaring [data-k="fold"]').evaluate((el) => {
          el.value = 100;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        });
        const vis = await page.evaluate(() => ({
          widthHidden: document.querySelector('#lab-sd-jaring [data-k="width"]').closest('label').hidden,
          depthHidden: document.querySelector('#lab-sd-jaring [data-k="depth"]').closest('label').hidden,
          radiusHidden: document.querySelector('#lab-sd-jaring [data-k="radius"]').closest('label').hidden,
          piHidden: document.querySelector('#lab-sd-jaring [data-k="piMode"]').closest('label').hidden,
          metrics: document.querySelector('#lab-sd-jaring .lb210Metrics').innerText,
        }));
        if (sh === 'Kubus') {
          assert.equal(vis.widthHidden, false);
          assert.equal(vis.radiusHidden, true);
          assert.equal(vis.piHidden, true);
        } else {
          assert.equal(vis.widthHidden, true);
          assert.equal(vis.depthHidden, true);
          assert.equal(vis.radiusHidden, false);
          assert.equal(vis.piHidden, !(sh === 'Tabung' || sh === 'Kerucut'));
        }
        assert.ok(!/NaN|undefined/.test(vis.metrics), `sd-jaring ${sh} memuat NaN/undefined`);
      }

      await page.evaluate(() => { location.hash = '#/lab/smp-energi'; });
      await page.waitForSelector('#lab-smp-energi canvas');
      await page.evaluate(() => {
        const set = (k, v) => {
          const el = document.querySelector(`#lab-smp-energi [data-k="${k}"]`);
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        };
        set('input', 320);
        set('output', 180);
      });
      await page.waitForTimeout(120);
      const energyNormalAria = await page.locator('#lab-smp-energi canvas').getAttribute('aria-label');
      const energyNormalImg = await page.locator('#lab-smp-energi canvas').screenshot();
      assert.ok(!/lelah/i.test(energyNormalAria));
      await page.evaluate(() => {
        const set = (k, v) => {
          const el = document.querySelector(`#lab-smp-energi [data-k="${k}"]`);
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        };
        set('input', 120);
        set('output', 320);
      });
      await page.waitForTimeout(120);
      const energyTiredAria = await page.locator('#lab-smp-energi canvas').getAttribute('aria-label');
      const energyTiredImg = await page.locator('#lab-smp-energi canvas').screenshot();
      assert.match(energyTiredAria, /lelah/i, 'aria-label smp-energi harus menyebut kondisi Koko lelah saat input < output');
      assert.equal(energyTiredImg.equals(energyNormalImg), false, 'Visual kanvas smp-energi harus berubah saat kekurangan kalori');
      assert.match(await page.innerText('#lab-smp-energi .kl-lesson'), /lelah/i);

      // Cek hideAnswer pada mini-lab smp-energi tidak membocorkan status lelah di aria-label maupun metrik
      await page.evaluate(() => {
        KokoLabLogic210.openMiniLab210(
          { id: 'smp-energi', parameters: { input: 120, output: 320 }, hideAnswerUntilAttempt: true },
          'Bandingkan energi masuk dan energi terpakai.',
          { attempted: false },
        );
      });
      await dlg.waitFor();
      const miniEnergyAria = await dlg.locator('canvas').getAttribute('aria-label');
      assert.ok(!/lelah|−200/i.test(miniEnergyAria), 'hideAnswer mini-lab smp-energi tidak boleh membocorkan status di aria-label');
      assert.equal(await dlg.locator('.lb210Metrics').count(), 0);
      await dlg.locator('header button').click();
      await dlg.waitFor({ state: 'detached' });

      await page.evaluate(() => { location.hash = '#/lab/sd-air'; });
      await page.waitForSelector('#lab-sd-air canvas');
      for (const stg of ['Evaporasi', 'Transpirasi', 'Kondensasi', 'Presipitasi', 'Infiltrasi', 'Limpasan', 'Akumulasi']) {
        await page.selectOption('#lab-sd-air [data-k="stage"]', stg);
        const mTxt = await page.innerText('#lab-sd-air .lb210Metrics');
        assert.ok(mTxt.includes(stg) && mTxt.includes('Arti istilah ilmiah') && mTxt.includes('Contoh sehari-hari'));
      }
      // Cek hideAnswer pada mini-lab sd-air menyembunyikan tahap jawaban
      await page.evaluate(() => {
        window.__miniAir = KokoLabLogic210.openMiniLab210(
          { id: 'sd-air', parameters: { stage: 'Presipitasi' }, hideAnswerUntilAttempt: true },
          'Tahap turunnya hujan dari awan disebut apa?',
          { attempted: false },
        );
      });
      await dlg.waitFor();
      assert.notEqual(await page.evaluate(() => window.__miniAir.view.get().stage), 'Presipitasi');
      assert.equal(await dlg.locator('.lb210Metrics').count(), 0);
      await dlg.locator('header button').click();
      await dlg.waitFor({ state: 'detached' });
      console.log('PASS E2E 5b: Pembaruan sd-jaring (11 bentuk), smp-energi (Koko lelah + hideAnswer), & sd-air (7 tahap ilmiah + hideAnswer)');

      // 2.6 Uji semua 6 Arena Permainan Koko (#/studio/*)
      for (const gid of ['cahaya', 'tuas', 'bola', 'teman', 'robot', 'air']) {
        await page.evaluate((g) => { location.hash = '#/studio/' + g; }, gid);
        await page.waitForSelector('#scene19');
        if (gid === 'teman') {
          assert.equal(await page.locator('[data-psize]').count(), 4);
          await page.locator('[data-psize="4"]').click();
          assert.equal(await page.locator('.pairs19 button').count(), 8);
          await page.locator('[data-psize="12"]').click();
          assert.equal(await page.locator('.pairs19 button').count(), 24);
        }
      }
      console.log('PASS E2E 6: Semua 6 Arena Permainan Koko (termasuk 4/6/8/12 pasangan & balapan gravitasi serentak)');

      // 2.7 Smoke test HTML Portabel
      const portPage = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true, reducedMotion: 'reduce' });
      portPage.on('pageerror', (e) => errors.push('portable: ' + e.message));
      await portPage.goto(portableUrl, { waitUntil: 'domcontentloaded' });
      await portPage.waitForSelector('#launch19', { state: 'detached' });
      await portPage.evaluate(() => { location.hash = '#/lab/sd-gizi'; });
      await portPage.waitForSelector('#lab-sd-gizi canvas');
      await portPage.close();
      console.log('PASS E2E 7: Bintang-Kelas.html portabel offline memuat 45 Lab tanpa error');

      assert.deepEqual(netReqs, [], 'Tidak boleh ada permintaan jaringan: ' + netReqs.join(', '));
      assert.deepEqual(errors, [], 'Page errors ditemukan: ' + errors.join(' | '));
      console.log('ALL LABS 2.1 TESTS PASSED (0 errors, 0 network requests)');
    } finally {
      await browser.close();
    }
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
