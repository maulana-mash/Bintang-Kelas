// Batch importer aman yang selalu memvalidasi lewat tools/soal19.cjs terlebih dahulu sebelum --apply
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const peta = JSON.parse(fs.readFileSync(path.join(root, 'materi-v115', 'Peta-Soal-19.json'), 'utf8'));
const bankDir = path.join(root, 'materi-v115', 'bank');
const extra = require('../materi-v117/Peta-Soal-v117-4dunia.json');
const apply = process.argv.includes('--apply');

// Baca bank19.js eksisting agar tidak menimpa key yang sudah ada
const bankFile = path.join(root, 'web/js/bank19.js');
const m = fs.readFileSync(bankFile, 'utf8').match(/const bank19 = ([\s\S]*?);\s*$/);
const existing = m ? JSON.parse(m[1]) : {};

const toImport = [];
let skippedExisting = 0;

for (const entry of [...peta,...extra]) {
  const fp = path.join(extra.includes(entry) ? path.join(root, 'materi-v117','bank') : bankDir, entry.file);
  if (!fs.existsSync(fp)) continue;
  const allPresent = entry.tujuan.every((t) => Object.hasOwn(existing, t.key));
  if (allPresent) {
    skippedExisting++;
    continue;
  }
  toImport.push(fp);
}

console.log(`Paket ditemukan siap impor: ${toImport.length} (dilewati karena sudah ada di bank19.js: ${skippedExisting})`);
if (!toImport.length) process.exit(0);

// Simulasi dulu tanpa --apply
execFileSync(process.execPath, [path.join(root, 'tools/soal19.cjs'), ...toImport], { stdio: 'inherit' });
if (apply) {
  execFileSync(process.execPath, [path.join(root, 'tools/soal19.cjs'), ...toImport, '--apply'], { stdio: 'inherit' });
}
