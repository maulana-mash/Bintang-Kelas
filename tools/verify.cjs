// Pemeriksaan lengkap satu paket final setelah cap sync (termasuk 6 MP3 Nusantara wajib).
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
process.chdir(path.join(__dirname, '..'));

const MANDATORY_NUSANTARA_MP3 = [
  'assets/koko-nusantara-intro.mp3',
  'assets/koko-nusantara-peta.mp3',
  'assets/koko-nusantara-jeda.mp3',
  'assets/koko-nusantara-misi.mp3',
  'assets/koko-nusantara-bintang.mp3',
  'assets/koko-nusantara-perayaan.mp3',
];

const args = process.argv.slice(2);
const osFilter = args.find((a) => a === 'android' || a === 'ios');

const fingerprint = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const original = JSON.parse(fs.readFileSync('aset-awal.json', 'utf8'));
const v18 = fs.existsSync('aset-v18.json')
  ? JSON.parse(fs.readFileSync('aset-v18.json', 'utf8'))
  : {};

const allFiles = require('./assets200.cjs').listAssets('web/assets').map((name) => 'assets/' + name);
for (const mp3 of MANDATORY_NUSANTARA_MP3) {
  assert.ok(allFiles.includes(mp3), 'MP3 Nusantara wajib hilang di web/: ' + mp3);
  assert.ok(fs.statSync('web/' + mp3).size > 0, 'MP3 Nusantara wajib kosong di web/: ' + mp3);
}
for (const [name, hash] of Object.entries(original)) assert.equal(fingerprint('web/' + name), hash, name);
for (const [name, meta] of Object.entries(v18)) {
  if (name.startsWith('_')) continue;
  assert.equal(fs.statSync('web/' + name).size, meta.bytes, 'ukuran ' + name);
  assert.equal(fingerprint('web/' + name), meta.sha256, name);
}

const wwwFiles = require('./assets200.cjs').listAssets('www/assets').map((name) => 'assets/' + name);
assert.deepEqual(wwwFiles.slice().sort(), allFiles.slice().sort(), 'daftar aset www tidak cocok');
for (const mp3 of MANDATORY_NUSANTARA_MP3) {
  assert.ok(wwwFiles.includes(mp3), 'MP3 Nusantara wajib hilang di www/: ' + mp3);
}

for (const name of allFiles) {
  assert.equal(fingerprint('www/' + name), fingerprint('web/' + name), name);
}
for (const name of ['bintang.js', 'styles.css']) {
  assert.equal(fingerprint('www/' + name), fingerprint('web/' + name), name);
}

const targets = { android: 'android/app/src/main/assets/public/', ios: 'ios/App/App/public/' };
for (const [os, dir] of Object.entries(targets)) {
  if (osFilter && osFilter !== os) continue;
  if (!fs.existsSync(dir + 'assets')) continue;
  const targetFiles = require('./assets200.cjs').listAssets(dir + 'assets').map((n) => 'assets/' + n);
  assert.deepEqual(targetFiles.slice().sort(), allFiles.slice().sort(), os + ' daftar aset tidak cocok');
  for (const mp3 of MANDATORY_NUSANTARA_MP3) {
    assert.ok(targetFiles.includes(mp3), os + ' kehilangan MP3 Nusantara wajib: ' + mp3);
  }
  for (const name of [...allFiles, 'bintang.js', 'styles.css', 'index.html', 'device.js']) {
    assert.equal(fingerprint(dir + name), fingerprint('www/' + name), dir + name);
  }
  console.log(`${os}: ${allFiles.length} aset lengkap (6/6 MP3 Nusantara wajib ada) dan 4 berkas aplikasi cocok dengan www.`);
}

const read = (name) => fs.readFileSync(name, 'utf8');
assert.match(read('ios/App/App/SceneDelegate.swift'), /rootViewController\s*=\s*KokoViewController\(\)/);
assert.match(read('ios/App/App.xcodeproj/project.pbxproj'), /KokoViewController.swift in Sources/);
assert.match(read('android/app/src/main/java/id/bintangkelas/koko/MainActivity.java'), /registerPlugin\(KokoTools.class\)/);
console.log(
  `${Object.keys(original).length} aset asli + ${Object.keys(v18).filter((k) => !k.startsWith('_')).length} aset tambahan terverifikasi SHA-256 (total runtime: ${allFiles.length} aset).`,
);
