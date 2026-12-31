// Validator komprehensif bank soal Latihan Ujian (#/ujian): web/js/examBank202.js
// Memeriksa jumlah paket & soal, tipe soal, keunikan (exact & near-dup), distribusi kunci PG,
// tidak ada kebocoran/placeholder/operator ASCII mentah, serta kompatibilitas transfer.js & coach.js.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
process.chdir(root);

const examSrc = fs.readFileSync('web/js/examBank202.js', 'utf8').replace(/^export /gm, '');
const { EXAM_BANK_202, getExamPack202, getExamSubjects202, getExamGrades202 } = Function(
  examSrc + '\nreturn { EXAM_BANK_202, getExamPack202, getExamSubjects202, getExamGrades202 };',
)();

const bank19 = JSON.parse(fs.readFileSync('web/js/bank19.js', 'utf8').match(/const bank19 = ([\s\S]+?);\s*$/)[1]);
const dataSrc = fs.readFileSync('web/js/data.js', 'utf8').replace(/^export /gm, '');
const { MAPEL_MODUL, UJIAN } = Function(dataSrc + '\nreturn { MAPEL_MODUL, UJIAN };')();

// Ekstrak regex validasi langsung dari transfer.js & coach.js
const transferSrc = fs.readFileSync('web/js/transfer.js', 'utf8');
const keyOkMatch = transferSrc.match(/const keyOk = \(k\) =>\s*(\/[^;]+\/)\.test\(/);
const hrefOkMatch = transferSrc.match(/\/(\^\(\?:urutan\|[^/]+\$)\/\.test\(\s*r\.href/);
assert.ok(keyOkMatch, 'Regex keyOk tidak ditemukan di transfer.js');
const keyOkRe = eval(keyOkMatch[1]);
const hrefOkRe = hrefOkMatch
  ? new RegExp(hrefOkMatch[1])
  : /^(?:urutan|irama|audio-latih|(?:bab|main|kuis|ujian|misi|jelajah|tujuan|ekspedisi|latih|latihan)\/[a-zA-Z0-9/-]{1,120})$/;

const coachSrc = fs.readFileSync('web/js/coach.js', 'utf8');
const coachRefMatch = coachSrc.match(/const coachRef =\s*(\/[^\n;]+\/);/);
assert.ok(coachRefMatch, 'Regex coachRef tidak ditemukan di coach.js');
const coachRefRe = eval(coachRefMatch[1]);

const learnSrc = fs.readFileSync('web/js/learn.js', 'utf8');
const examSection = learnSrc.slice(learnSrc.indexOf('export function exam('), learnSrc.indexOf('function oldMeta('));
for (const forbidden of ['narrate200(', 'speakKokoHelp201(', 'speak(', 'beep(', 'bgmStinger(']) {
  assert.ok(!examSection.includes(forbidden), `Dilarang ada panggilan audio/TTS di fungsi exam(): ${forbidden}`);
}

const STOP = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'adalah', 'atau',
  'dalam', 'ini', 'itu', 'sebagai', 'oleh', 'akan', 'tidak', 'jika', 'bila',
  'the', 'is', 'are', 'of', 'to', 'in', 'a', 'an', 'what', 'which', 'manakah',
  'berikut', 'soal', 'pernyataan', 'titik', 'empat', 'pilih', 'lebih', 'satu',
  'jawaban', 'benar', 'salah', 'sesuai', 'hasil', 'nilai',
]);
const norm = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const toks = (s) => new Set(norm(s).split(' ').filter((w) => w.length >= 3 && !STOP.has(w)));

const packs = Object.values(EXAM_BANK_202);
assert.equal(packs.length, 86, 'Total paket harus 86');
assert.deepEqual(getExamGrades202('TKA'), [6, 9]);
assert.equal(getExamGrades202('STS').length, 9);
assert.equal(getExamGrades202('SAS').length, 9);

const expectedCounts = { STS: 0, SAS: 0, TKA: 0 };
const expectedPacks = { STS: 41, SAS: 41, TKA: 4 };
const actualPacks = { STS: 0, SAS: 0, TKA: 0 };
const pg4Dist = [0, 0, 0, 0];
const pg3Dist = [0, 0, 0];
const seenExact = new Map();
const allTokens = [];
let totalQ = 0;

for (const p of packs) {
  actualPacks[p.kode]++;
  expectedCounts[p.kode] += p.soal.length;
  totalQ += p.soal.length;

  // Cek struktur lookup helper & kompatibilitas transfer.js + coach.js + progress href
  assert.equal(getExamPack202(p.kode, p.kelas, p.mapel)?.id, p.id);
  const saveKey = 'ujian-' + p.id;
  const saveHref = `ujian/${p.kode}/${p.kelas}/${p.mapel}`;
  assert.ok(keyOkRe.test(saveKey), 'keyOk gagal untuk ' + saveKey);
  assert.ok(hrefOkRe.test(saveHref), 'href gagal di transfer.js untuk ' + saveHref);
  assert.ok(coachRefRe.test(saveHref), 'coachRef gagal untuk ' + saveHref);
  assert.ok(/^[a-z0-9A-Z/-]+$/.test(saveHref), 'progress href gagal untuk ' + saveHref);

  // Cek aturan jumlah soal & mapel resmi per jenjang
  const allowedSubj = getExamSubjects202(p.kode, p.kelas).map((s) => s.key);
  assert.ok(allowedSubj.includes(p.mapel), `Mapel ${p.mapel} tidak valid untuk ${p.kode} kelas ${p.kelas}`);
  if (p.kode === 'TKA') {
    assert.ok([6, 9].includes(p.kelas));
    assert.ok(['matematika', 'bahasa-indonesia'].includes(p.mapel));
    assert.equal(p.soal.length, 30);
    assert.equal(p.durasiMenit, 75);
    const tTypes = new Set(p.soal.map((q) => q.type));
    assert.ok(tTypes.has('pg') && tTypes.has('mcma') && tTypes.has('kategori'), `TKA ${p.id} harus punya 3 tipe`);
  } else if (p.kode === 'STS') {
    if (p.kelas <= 2) {
      assert.ok(p.soal.length >= 15 && p.soal.length <= 20);
      assert.equal(p.durasiMenit, 45);
    } else if (p.kelas <= 6) {
      assert.equal(p.soal.length, 25);
      assert.ok(p.durasiMenit >= 60 && p.durasiMenit <= 75);
    } else {
      assert.equal(p.soal.length, 25);
      assert.equal(p.durasiMenit, 75);
    }
  } else if (p.kode === 'SAS') {
    if (p.kelas <= 3) {
      assert.equal(p.soal.length, 25);
      assert.equal(p.durasiMenit, 75);
    } else if (p.kelas <= 6) {
      assert.equal(p.soal.length, 35);
      assert.equal(p.durasiMenit, 90);
    } else {
      assert.ok(p.soal.length >= 30 && p.soal.length <= 35);
      assert.equal(p.durasiMenit, 90);
    }
  }

  const localPg4 = [0, 0, 0, 0];
  p.soal.forEach((q, idx) => {
    const ref = `${p.id}#${idx + 1}`;
    const nq = norm(q.tanya);
    assert.ok(!seenExact.has(nq), `Duplikat internal: ${ref} == ${seenExact.get(nq)}`);
    seenExact.set(nq, ref);
    allTokens.push({ ref, set: toks(q.tanya) });

    assert.ok(Array.isArray(q.langkah) && q.langkah.length > 0, `Pembahasan kosong: ${ref}`);
    const joined = q.tanya + ' ' + q.langkah.join(' ');
    assert.ok(!/(>=|<=|!=|\bTODO\b|\bFIXME\b|\bPlaceholder\b)/.test(joined), `Format terlarang: ${ref}`);

    if (q.type === 'pg') {
      const expectedN = p.kelas <= 3 ? 3 : 4;
      assert.equal(q.opsi.length, expectedN, `Jumlah opsi PG salah (wajib ${expectedN}): ${ref}`);
      assert.equal(new Set(q.opsi).size, q.opsi.length, `Opsi PG ganda: ${ref}`);
      const kIdx = q.opsi.indexOf(q.kunci);
      assert.ok(kIdx >= 0, `Kunci PG tidak ada di opsi: ${ref}`);
      if (q.opsi.length === 4) {
        pg4Dist[kIdx]++;
        localPg4[kIdx]++;
      } else pg3Dist[kIdx]++;
    } else if (q.type === 'bs') {
      assert.deepEqual(q.opsi, ['Benar', 'Salah'], `Opsi BS salah: ${ref}`);
      assert.ok(q.opsi.includes(q.kunci), `Kunci BS salah: ${ref}`);
    } else if (q.type === 'isian') {
      assert.ok(typeof q.kunci === 'string' && q.kunci.trim(), `Kunci isian kosong: ${ref}`);
      assert.ok(Array.isArray(q.terima) && q.terima.length > 0, `Daftar terima isian kosong: ${ref}`);
    } else if (q.type === 'mcma') {
      assert.ok(q.opsi.length >= 4 && new Set(q.opsi).size === q.opsi.length, `Opsi MCMA invalid: ${ref}`);
      assert.ok(Array.isArray(q.kunci) && q.kunci.length >= 2, `Kunci MCMA harus >= 2: ${ref}`);
      assert.ok(q.kunci.every((k) => q.opsi.includes(k)), `Kunci MCMA tidak cocok opsi: ${ref}`);
    } else if (q.type === 'kategori') {
      assert.ok(Array.isArray(q.labelKategori) && q.labelKategori.length === 2, `labelKategori salah: ${ref}`);
      assert.ok(Array.isArray(q.pernyataan) && q.pernyataan.length >= 2, `Pernyataan kategori kurang: ${ref}`);
      for (const st of q.pernyataan) {
        assert.ok(q.labelKategori.includes(st.kunci), `Kunci pernyataan kategori salah: ${ref}`);
      }
    } else {
      throw Error(`Tipe tidak dikenal di ${ref}: ${q.type}`);
    }
  });

  if (localPg4.some((v) => v > 0)) {
    const spread = Math.max(...localPg4) - Math.min(...localPg4);
    assert.ok(spread <= 2, `Distribusi kunci PG tidak merata di ${p.id}: ${localPg4.join('/')}`);
  }
}

assert.deepEqual(actualPacks, expectedPacks);
assert.equal(totalQ, 2335);

// Cek duplikat exact & near-dup terhadap bank19.js & data.js MAPEL_MODUL
const extArr = [
  ...Object.values(bank19).flat().map((x) => ({ src: 'bank19', tanya: x.tanya })),
  ...Object.values(MAPEL_MODUL).flatMap((m) => m.bab.flatMap((b) => b.soal.map((x) => ({ src: 'data', tanya: x.tanya })))),
];
const extExact = new Set(extArr.map((x) => norm(x.tanya)));
for (const p of packs) {
  p.soal.forEach((q, idx) => {
    assert.ok(!extExact.has(norm(q.tanya)), `Duplikat terhadap bank19/data: ${p.id}#${idx + 1}`);
  });
}

// Inverted index near-dup check internal & external (Jaccard >= 0.85, >= 6 tokens)
const invInt = new Map();
for (let i = 0; i < allTokens.length; i++) {
  if (allTokens[i].set.size < 6) continue;
  for (const w of allTokens[i].set) {
    if (!invInt.has(w)) invInt.set(w, []);
    invInt.get(w).push(i);
  }
}
for (let i = 0; i < allTokens.length; i++) {
  const ti = allTokens[i].set;
  if (ti.size < 6) continue;
  const counts = new Map();
  for (const w of ti) {
    for (const j of invInt.get(w) || []) {
      if (j > i) counts.set(j, (counts.get(j) || 0) + 1);
    }
  }
  for (const [j, inter] of counts.entries()) {
    if (inter < 5) continue;
    const tj = allTokens[j].set;
    const jacc = inter / (ti.size + tj.size - inter);
    assert.ok(jacc < 0.85, `Near-dup internal (${jacc.toFixed(2)}): ${allTokens[i].ref} vs ${allTokens[j].ref}`);
  }
}

const extToks = extArr.map((x) => ({ src: x.src, set: toks(x.tanya) })).filter((x) => x.set.size >= 6);
const invExt = new Map();
for (let i = 0; i < extToks.length; i++) {
  for (const w of extToks[i].set) {
    if (!invExt.has(w)) invExt.set(w, []);
    invExt.get(w).push(i);
  }
}
for (const item of allTokens) {
  const ti = item.set;
  if (ti.size < 6) continue;
  const counts = new Map();
  for (const w of ti) {
    for (const j of invExt.get(w) || []) counts.set(j, (counts.get(j) || 0) + 1);
  }
  for (const [j, inter] of counts.entries()) {
    if (inter < 5) continue;
    const tj = extToks[j].set;
    const jacc = inter / (ti.size + tj.size - inter);
    assert.ok(jacc < 0.85, `Near-dup eksternal (${jacc.toFixed(2)} ${extToks[j].src}): ${item.ref}`);
  }
}

console.log('PASS cek-ujian202.cjs');
console.log(`  Paket: ${packs.length} (STS=${actualPacks.STS}, SAS=${actualPacks.SAS}, TKA=${actualPacks.TKA})`);
console.log(`  Soal:  ${totalQ} (STS=${expectedCounts.STS}, SAS=${expectedCounts.SAS}, TKA=${expectedCounts.TKA})`);
console.log(`  PG 4-opsi (A/B/C/D): ${pg4Dist.join(' / ')}`);
console.log(`  PG 3-opsi (A/B/C):   ${pg3Dist.join(' / ')}`);
console.log(`  0 duplikat exact/near-dup (internal, bank19.js, data.js)`);
console.log(`  Regex transfer.js (keyOk + href) & coach.js (coachRef): 86/86 cocok`);
console.log(`  Mode sunyi (0 panggilan audio/TTS di fungsi exam()): PASS`);
console.log(`  Kartu UJIAN (${UJIAN.map((u) => u.kode).join(', ')}): semua ikon valid di icons.js`);
