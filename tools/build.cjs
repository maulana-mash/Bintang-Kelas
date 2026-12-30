const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
process.chdir(root);

const MANDATORY_NUSANTARA_MP3 = [
  'assets/koko-nusantara-intro.mp3',
  'assets/koko-nusantara-peta.mp3',
  'assets/koko-nusantara-jeda.mp3',
  'assets/koko-nusantara-misi.mp3',
  'assets/koko-nusantara-bintang.mp3',
  'assets/koko-nusantara-perayaan.mp3',
];

execFileSync(process.execPath, ['web/build.cjs', '--portable'], { stdio: 'inherit' });

const out = 'www';
fs.rmSync(path.join(out, 'assets'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });

const digest = (name) => createHash('sha256').update(fs.readFileSync(name)).digest('hex');
const original = JSON.parse(fs.readFileSync('aset-awal.json', 'utf8'));
const v18 = fs.existsSync('aset-v18.json')
  ? JSON.parse(fs.readFileSync('aset-v18.json', 'utf8'))
  : {};

const allFiles = require('./assets200.cjs').listAssets('web/assets').map((n) => 'assets/' + n);
for (const mp3 of MANDATORY_NUSANTARA_MP3) {
  const fullPath = path.join('web', mp3);
  if (!allFiles.includes(mp3) || !fs.existsSync(fullPath)) {
    throw Error('MP3 Nusantara wajib hilang: ' + mp3);
  }
  const st = fs.statSync(fullPath);
  if (!st.isFile() || st.size <= 0) {
    throw Error('MP3 Nusantara wajib tidak terbaca atau kosong: ' + mp3);
  }
}

for (const [file, hash] of Object.entries(original)) {
  if (!allFiles.includes(file) || digest('web/' + file) !== hash)
    throw Error('Aset awal hilang atau berubah: ' + file);
}
for (const [file, meta] of Object.entries(v18)) {
  if (file.startsWith('_')) continue;
  const fullPath = 'web/' + file;
  if (!allFiles.includes(file) || !fs.existsSync(fullPath))
    throw Error('Aset wajib hilang: ' + file);
  const st = fs.statSync(fullPath);
  if (meta.bytes && st.size !== meta.bytes)
    throw Error(`Ukuran aset tidak cocok (${st.size} != ${meta.bytes}): ` + file);
  if (digest(fullPath) !== meta.sha256)
    throw Error('Hash aset tidak cocok: ' + file);
}

const copied = [];
for (const file of allFiles) {
  const src = 'web/' + file;
  const st = fs.statSync(src);
  if (!st.isFile() || st.size <= 0) throw Error('Aset tidak valid atau kosong: ' + file);
  const target = out + '/' + file;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(src, target);
  if (digest(target) !== digest(src)) throw Error('Salinan tidak sama: ' + file);
  copied.push(file);
}

for (const file of ['bintang.js', 'styles.css', 'manifest.webmanifest']) {
  if (file === 'manifest.webmanifest' && !fs.existsSync('web/' + file)) continue;
  const target = out + '/' + file;
  fs.copyFileSync('web/' + file, target);
  if (digest(target) !== digest('web/' + file)) throw Error('Salinan tidak sama: ' + file);
}

const core = fs
  .readFileSync('node_modules/@capacitor/core/dist/capacitor.js', 'utf8')
  .split('//# sourceMappingURL')[0];
const device = fs.readFileSync('tools/device.js', 'utf8');
const runtime = core + '\n;(function(){\n' + device + '\n})();\n';
new (require('node:vm').Script)(runtime);
fs.writeFileSync(out + '/device.js', runtime);

const html = fs.readFileSync('web/index.html', 'utf8').replace('src="./bintang.js"', 'src="./device.js"');
if (!html.includes('./device.js')) throw Error('Pemuat aplikasi tidak ditemukan');
fs.writeFileSync(out + '/index.html', html);
console.log(`${copied.length} aset lengkap (termasuk 6 MP3 Nusantara wajib) disalin dan diverifikasi.`);
