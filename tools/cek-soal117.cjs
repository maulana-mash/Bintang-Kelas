// Validator bank soal 4 dunia baru (v1.17: dokter, arsitek, koki, detektif = 40 paket / 200 tujuan / 1.000 soal)
// Sekaligus memeriksa 0 duplikasi lintas seluruh 4.250 soal (3.250 materi-v115 + 1.000 materi-v117).
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const peta115Path = path.join(root, 'materi-v115', 'Peta-Soal-19.json');
const bank115Dir = path.join(root, 'materi-v115', 'bank');
const peta117Path = path.join(root, 'materi-v117', 'Peta-Soal-v117-4dunia.json');
const bank117Dir = path.join(root, 'materi-v117', 'bank');
const kasusPath = path.join(root, 'materi-v117', 'kasus-detektif-v117.json');
const checkDir = path.join(root, 'materi-v117', 'pemeriksaan');

fs.mkdirSync(checkDir, { recursive: true });

const good = (s, max) =>
  typeof s === 'string' &&
  s === s.trim() &&
  s.length > 0 &&
  s.length <= max &&
  !/[<>\u0000-\u001F]/.test(s);

const norm = (s) =>
  String(s || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const shingles = (s) => {
  const words = norm(s).split(' ').filter(Boolean);
  if (words.length <= 3) return new Set([words.join(' ')]);
  const out = new Set();
  for (let i = 0; i <= words.length - 3; i++) out.add(words.slice(i, i + 3).join(' '));
  return out;
};

const jaccard = (a, b) => {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union ? inter / union : 0;
};

const exactMap = new Map();
const normMap = new Map();
const existing115 = [];

// Muat 3.250 soal lama sebagai baseline anti-duplikasi lintas 17 dunia
const peta115 = JSON.parse(fs.readFileSync(peta115Path, 'utf8'));
for (const entry of peta115) {
  const fp = path.join(bank115Dir, entry.file);
  if (!fs.existsSync(fp)) continue;
  const data = JSON.parse(fs.readFileSync(fp, 'utf8').replace(/^\uFEFF/, ''));
  for (const obj of data) {
    obj.soal.forEach((q, qi) => {
      const tag = `v115:${obj.key}#${qi + 1}`;
      exactMap.set(q.tanya, tag);
      normMap.set(norm(q.tanya), tag);
      existing115.push({ tag, sh: shingles(q.tanya), tanya: q.tanya });
    });
  }
}

const peta117 = JSON.parse(fs.readFileSync(peta117Path, 'utf8'));
const strukturErrors = [];
const kunciIssues = [];
const kunciDist = { 0: 0, 1: 0, 2: 0, 3: 0 };
const duplikasi = { exact: [], normalized: [], near: [] };
const byWorld = {};
const byGrade = {};
const newQuestions = [];
let completedPackets = 0;

for (const entry of peta117) {
  const fp = path.join(bank117Dir, entry.file);
  const worldId = entry.worldId;
  const grade = entry.kelas;
  byWorld[worldId] = byWorld[worldId] || { paket: 0, tujuan: 0, soal: 0 };
  byGrade[grade] = byGrade[grade] || { paket: 0, tujuan: 0, soal: 0 };

  if (!fs.existsSync(fp)) {
    strukturErrors.push(`${entry.file}: berkas belum ada`);
    continue;
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(fp, 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    strukturErrors.push(`${entry.file}: JSON parse error: ${e.message}`);
    continue;
  }

  if (!Array.isArray(data) || data.length !== 5) {
    strukturErrors.push(`${entry.file}: wajib 5 tujuan`);
    continue;
  }

  const expectedKeys = entry.tujuan.map((t) => t.key);
  const gotKeys = data.map((x) => x && x.key);
  if (JSON.stringify(gotKeys) !== JSON.stringify(expectedKeys)) {
    strukturErrors.push(`${entry.file}: urutan/nama key tidak cocok`);
  }

  let okPacket = true;
  for (const obj of data) {
    if (!obj || Object.keys(obj).sort().join(',') !== 'key,soal') {
      strukturErrors.push(`${entry.file}:${obj?.key || '?'}: kolom wajib key,soal`);
      okPacket = false;
      continue;
    }
    if (!Array.isArray(obj.soal) || obj.soal.length !== 5) {
      strukturErrors.push(`${obj.key}: wajib tepat 5 soal`);
      okPacket = false;
      continue;
    }
    obj.soal.forEach((q, qi) => {
      const tag = `${obj.key}#${qi + 1}`;
      if (!q || Object.keys(q).sort().join(',') !== 'hint,kunci,langkah,opsi,tanya') {
        strukturErrors.push(`${tag}: kolom wajib tepat (tanya, opsi, kunci, hint, langkah)`);
        okPacket = false;
        return;
      }
      if (!good(q.tanya, 250)) { strukturErrors.push(`${tag}: tanya invalid (len=${q.tanya?.length})`); okPacket = false; }
      if (!good(q.hint, 170)) { strukturErrors.push(`${tag}: hint invalid (len=${q.hint?.length})`); okPacket = false; }
      const expectedOpts = grade >= 4 ? 4 : 3;
      if (!Array.isArray(q.opsi) || q.opsi.length !== expectedOpts || !q.opsi.every((o) => good(o, 100))) {
        strukturErrors.push(`${tag}: opsi wajib ${expectedOpts} string valid`);
        okPacket = false;
      } else {
        const lowerSet = new Set(q.opsi.map((o) => o.toLowerCase()));
        if (lowerSet.size !== expectedOpts) { strukturErrors.push(`${tag}: opsi duplikat`); okPacket = false; }
        const ki = q.opsi.indexOf(q.kunci);
        if (ki < 0) { strukturErrors.push(`${tag}: kunci tidak ada di opsi`); okPacket = false; }
        else kunciDist[ki]++;
        if (q.kunci.length >= 6 && norm(q.hint).includes(norm(q.kunci))) {
          kunciIssues.push(`${tag}: hint membocorkan kunci ("${q.kunci}")`);
        }
      }
      if (!Array.isArray(q.langkah) || q.langkah.length < 1 || q.langkah.length > 3 || !q.langkah.every((l) => good(l, 200))) {
        strukturErrors.push(`${tag}: langkah wajib array 1..3 string`);
        okPacket = false;
      }
      if (/placeholder|todo|dummy|contoh soal/i.test(q.tanya)) {
        strukturErrors.push(`${tag}: terdeteksi teks placeholder`);
        okPacket = false;
      }

      const ex = q.tanya;
      const nm = norm(q.tanya);
      if (exactMap.has(ex)) duplikasi.exact.push({ a: exactMap.get(ex), b: tag, tanya: ex });
      else exactMap.set(ex, tag);
      if (normMap.has(nm)) duplikasi.normalized.push({ a: normMap.get(nm), b: tag, tanya: ex });
      else normMap.set(nm, tag);

      newQuestions.push({ tag, worldId, grade, tanya: ex, sh: shingles(ex) });
    });
  }
  if (okPacket) {
    completedPackets++;
    byWorld[worldId].paket++;
    byWorld[worldId].tujuan += 5;
    byWorld[worldId].soal += 25;
    byGrade[grade].paket++;
    byGrade[grade].tujuan += 5;
    byGrade[grade].soal += 25;
  }
}

// Near-duplicate check (sesama 1.000 soal baru + terhadap 3.250 soal lama)
for (let i = 0; i < newQuestions.length; i++) {
  const a = newQuestions[i];
  for (let j = i + 1; j < newQuestions.length; j++) {
    const b = newQuestions[j];
    if (jaccard(a.sh, b.sh) >= 0.72) {
      duplikasi.near.push({ a: a.tag, b: b.tag, ta: a.tanya, tb: b.tanya });
    }
  }
  for (let j = 0; j < existing115.length; j++) {
    const b = existing115[j];
    if (jaccard(a.sh, b.sh) >= 0.75) {
      duplikasi.near.push({ a: a.tag, b: b.tag, ta: a.tanya, tb: b.tanya });
    }
  }
}

// Periksa sidecar kasus Detektif (250 kasus)
let kasusCount = 0;
if (fs.existsSync(kasusPath)) {
  const kasus = JSON.parse(fs.readFileSync(kasusPath, 'utf8'));
  kasusCount = Object.keys(kasus).length;
  for (const [tag, item] of Object.entries(kasus)) {
    if (!good(item.judulKasus, 90) || !Array.isArray(item.petunjuk) || item.petunjuk.length < 2 || item.petunjuk.length > 3) {
      strukturErrors.push(`kasus:${tag}: format judulKasus/petunjuk tidak valid`);
    }
  }
} else {
  strukturErrors.push('kasus-detektif-v117.json belum ada');
}

const report = {
  status:
    strukturErrors.length === 0 &&
    kunciIssues.length === 0 &&
    duplikasi.exact.length === 0 &&
    duplikasi.normalized.length === 0 &&
    duplikasi.near.length === 0 &&
    completedPackets === 40 &&
    kasusCount === 250
      ? 'PASS'
      : 'FAIL',
  totalBaseline115: existing115.length,
  completedPackets,
  targetPackets: 40,
  totalNewQuestions: newQuestions.length,
  totalCombinedQuestions: existing115.length + newQuestions.length,
  kasusDetektifCount: kasusCount,
  kunciDist,
  byWorld,
  byGrade,
  strukturErrorsCount: strukturErrors.length,
  kunciIssuesCount: kunciIssues.length,
  duplikasiCounts: {
    exact: duplikasi.exact.length,
    normalized: duplikasi.normalized.length,
    near: duplikasi.near.length,
  },
  sampleStrukturErrors: strukturErrors.slice(0, 20),
  sampleKunciIssues: kunciIssues.slice(0, 20),
  sampleNear: duplikasi.near.slice(0, 15),
};

fs.writeFileSync(path.join(checkDir, 'laporan-v117.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (report.status !== 'PASS') process.exitCode = 1;
