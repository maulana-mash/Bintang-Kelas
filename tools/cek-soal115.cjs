// Validator kualitas, struktur, keunikan lintas paket, distribusi kunci, & cakupan bank soal Bintang Kelas v1.15.0
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const petaPath = path.join(root, 'materi-v115', 'Peta-Soal-19.json');
const bankDir = path.join(root, 'materi-v115', 'bank');
const checkDir = path.join(root, 'materi-v115', 'pemeriksaan');

fs.mkdirSync(bankDir, { recursive: true });
fs.mkdirSync(checkDir, { recursive: true });

const peta = JSON.parse(fs.readFileSync(petaPath, 'utf8'));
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
const allQuestions = [];

const strukturErrors = [];
const kunciDist = { 0: 0, 1: 0, 2: 0 };
const kunciIssues = [];
const duplikasi = { exact: [], normalized: [], near: [] };
const byWorld = {};
const byGrade = {};
const completedFiles = [];
const failedFiles = [];
const pendingFiles = [];
const manifestRows = [];

for (const entry of peta) {
  const fp = path.join(bankDir, entry.file);
  const worldId = entry.tujuan[0].key.split('-')[2];
  const grade = entry.kelas;
  byWorld[worldId] = byWorld[worldId] || { paket: 0, tujuan: 0, soal: 0 };
  byGrade[grade] = byGrade[grade] || { paket: 0, tujuan: 0, soal: 0 };

  if (!fs.existsSync(fp)) {
    pendingFiles.push(entry.file);
    continue;
  }

  let data;
  const fileErrs = [];
  try {
    data = JSON.parse(fs.readFileSync(fp, 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    fileErrs.push('JSON parse error: ' + e.message);
  }

  if (data) {
    if (!Array.isArray(data) || data.length !== 5) {
      fileErrs.push('Root wajib array berisi tepat 5 objek tujuan');
    } else {
      const expectedKeys = entry.tujuan.map((t) => t.key);
      const gotKeys = data.map((x) => x && x.key);
      if (JSON.stringify(gotKeys) !== JSON.stringify(expectedKeys)) {
        fileErrs.push(`Urutan/nama key tidak cocok dengan Peta-Soal-19.json`);
      }
      for (const obj of data) {
        if (!obj || Object.keys(obj).sort().join(',') !== 'key,soal') {
          fileErrs.push(`${obj?.key || '?'}: hanya boleh memiliki kolom key dan soal`);
          continue;
        }
        if (!Array.isArray(obj.soal) || obj.soal.length !== 5) {
          fileErrs.push(`${obj.key}: wajib tepat 5 soal`);
          continue;
        }
        obj.soal.forEach((q, qi) => {
          const tag = `${obj.key}#${qi + 1}`;
          if (!q || Object.keys(q).sort().join(',') !== 'hint,kunci,langkah,opsi,tanya') {
            fileErrs.push(`${tag}: kolom wajib tepat (tanya, opsi, kunci, hint, langkah)`);
            return;
          }
          if (!good(q.tanya, 250)) fileErrs.push(`${tag}: tanya tidak valid (len=${q.tanya?.length})`);
          if (!good(q.hint, 170)) fileErrs.push(`${tag}: hint tidak valid (len=${q.hint?.length})`);
          if (!Array.isArray(q.opsi) || q.opsi.length !== 3 || !q.opsi.every((o) => good(o, 100))) {
            fileErrs.push(`${tag}: opsi wajib 3 string valid (1..100)`);
          } else {
            const lowerSet = new Set(q.opsi.map((o) => o.toLowerCase()));
            if (lowerSet.size !== 3) fileErrs.push(`${tag}: terdapat opsi duplikat`);
            const ki = q.opsi.indexOf(q.kunci);
            if (ki < 0) fileErrs.push(`${tag}: kunci tidak persis sama dengan salah satu opsi`);
            else kunciDist[ki]++;
            if (q.kunci.length >= 6 && norm(q.hint).includes(norm(q.kunci))) {
              kunciIssues.push(`${tag}: hint berpotensi membocorkan kunci secara langsung`);
            }
          }
          if (!Array.isArray(q.langkah) || q.langkah.length < 1 || q.langkah.length > 3 || !q.langkah.every((l) => good(l, 200))) {
            fileErrs.push(`${tag}: langkah wajib array 1..3 string (1..200)`);
          }
          if (/placeholder|todo|dummy|contoh soal/i.test(q.tanya)) {
            fileErrs.push(`${tag}: terdeteksi teks placeholder`);
          }

          // Duplikasi check
          const ex = q.tanya;
          const nm = norm(q.tanya);
          if (exactMap.has(ex)) duplikasi.exact.push({ a: exactMap.get(ex), b: tag, tanya: ex });
          else exactMap.set(ex, tag);
          if (normMap.has(nm)) duplikasi.normalized.push({ a: normMap.get(nm), b: tag, tanya: ex });
          else normMap.set(nm, tag);

          const sh = shingles(q.tanya);
          allQuestions.push({ tag, worldId, grade, tanya: ex, sh });
        });
      }
    }
  }

  if (fileErrs.length) {
    failedFiles.push({ file: entry.file, errors: fileErrs });
    strukturErrors.push(...fileErrs.map((e) => `${entry.file}: ${e}`));
  } else {
    completedFiles.push(entry.file);
    byWorld[worldId].paket++;
    byWorld[worldId].tujuan += 5;
    byWorld[worldId].soal += 25;
    byGrade[grade].paket++;
    byGrade[grade].tujuan += 5;
    byGrade[grade].soal += 25;
    manifestRows.push({
      file: entry.file,
      kostum: entry.kostum,
      kelas: entry.kelas,
      tujuan: 5,
      soal: 25,
      sha256: crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex'),
    });
  }
}

// Near-duplicate check across loaded questions (Jaccard >= 0.72)
for (let i = 0; i < allQuestions.length; i++) {
  for (let j = i + 1; j < allQuestions.length; j++) {
    const sim = jaccard(allQuestions[i].sh, allQuestions[j].sh);
    if (sim >= 0.72) {
      duplikasi.near.push({
        a: allQuestions[i].tag,
        b: allQuestions[j].tag,
        similarity: Number(sim.toFixed(3)),
        tanyaA: allQuestions[i].tanya,
        tanyaB: allQuestions[j].tanya,
      });
    }
  }
}

const totalSoal = completedFiles.length * 25;
const totalTujuan = completedFiles.length * 5;

const progres = {
  updatedAt: new Date().toISOString(),
  targetPaket: peta.length,
  targetTujuan: peta.length * 5,
  targetSoal: peta.length * 25,
  paketSelesai: completedFiles.length,
  paketLolosTeknis: completedFiles.length,
  paketMenungguPerbaikan: failedFiles.length,
  tujuanAktual: totalTujuan,
  soalAktual: totalSoal,
  paketBerikutnya: pendingFiles[0] || null,
  statusPeninjauanPedagogis: 'PERLU PENINJAUAN GURU',
  daftarSelesai: completedFiles,
  daftarGagal: failedFiles.map((f) => f.file),
};

fs.writeFileSync(path.join(checkDir, 'validasi-struktur.json'), JSON.stringify({ totalErrors: strukturErrors.length, failedFiles, strukturErrors }, null, 2));
fs.writeFileSync(path.join(checkDir, 'duplikasi.json'), JSON.stringify({ exactCount: duplikasi.exact.length, normalizedCount: duplikasi.normalized.length, nearCount: duplikasi.near.length, ...duplikasi }, null, 2));
fs.writeFileSync(path.join(checkDir, 'pemeriksaan-kunci.json'), JSON.stringify({ distribusiPosisiKunci: kunciDist, potensiBocorHint: kunciIssues }, null, 2));
fs.writeFileSync(path.join(checkDir, 'pemeriksaan-jenjang.json'), JSON.stringify({ byWorld, byGrade }, null, 2));
fs.writeFileSync(path.join(root, 'materi-v115', 'progres-pembuatan.json'), JSON.stringify(progres, null, 2));
fs.writeFileSync(path.join(root, 'materi-v115', 'manifest-soal.json'), JSON.stringify(manifestRows, null, 2));

console.log(JSON.stringify({
  paketLolos: `${completedFiles.length}/${peta.length}`,
  paketGagal: failedFiles.length,
  tujuan: `${totalTujuan}/650`,
  soal: `${totalSoal}/3250`,
  duplikasi: { exact: duplikasi.exact.length, normalized: duplikasi.normalized.length, near: duplikasi.near.length },
  distribusiKunci: kunciDist,
  potensiBocorHint: kunciIssues.length,
  paketBerikutnya: pendingFiles[0] || null,
}, null, 2));

if (failedFiles.length || duplikasi.exact.length || duplikasi.normalized.length) {
  process.exitCode = 1;
}
