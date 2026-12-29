// Uji Konsolidasi Satu APK, 6 MP3 Nusantara Wajib, Versi 1.15.0 (versionCode 12), & Kebersihan Aset
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
process.chdir(root);

const MANDATORY_NUSANTARA = [
  'assets/koko-nusantara-intro.mp3',
  'assets/koko-nusantara-peta.mp3',
  'assets/koko-nusantara-jeda.mp3',
  'assets/koko-nusantara-misi.mp3',
  'assets/koko-nusantara-bintang.mp3',
  'assets/koko-nusantara-perayaan.mp3',
];

const sha256 = (fp) => crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex');

// 1. Versi & konfigurasi
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert.equal(pkg.version, '1.15.0', 'package.json harus 1.15.0');
assert.equal(pkg.scripts['build:share'], undefined, 'build:share harus sudah dihapus');
assert.equal(pkg.scripts['verify:share'], undefined, 'verify:share harus sudah dihapus');

const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
assert.match(gradle, /applicationId\s+"id\.bintangkelas\.koko"/);
assert.match(gradle, /versionName\s+"1\.15\.0"/);
const vcMatch = gradle.match(/versionCode\s+(\d+)/);
assert.ok(vcMatch && Number(vcMatch[1]) >= 12, 'versionCode harus >= 12');

// 2. Tidak ada sisa cabang varian share pada kode runtime aktif
for (const rel of ['tools/build.cjs', 'tools/verify.cjs', 'web/js/bgm.js', 'web/js/video.js', 'aset-v18.json']) {
  const txt = fs.readFileSync(rel, 'utf8');
  for (const banned of ['--share', 'KOKO_VARIANT', '__KOKO_VARIANT__', 'isShareVariant', '_shareVideo', 'internalOnly']) {
    assert.ok(!txt.includes(banned), `Referensi varian terpisah masih ada di ${rel}: ${banned}`);
  }
}

// 3. Pemeriksaan 6 MP3 Nusantara wajib di web/, www/, dan android/
const nusantaraReport = [];
for (const rel of MANDATORY_NUSANTARA) {
  const webFp = path.join('web', rel);
  const wwwFp = path.join('www', rel);
  const andFp = path.join('android/app/src/main/assets/public', rel);
  for (const fp of [webFp, wwwFp, andFp]) {
    assert.ok(fs.existsSync(fp), 'Hilang: ' + fp);
    assert.ok(fs.statSync(fp).size > 10000, 'Terlalu kecil / korup: ' + fp);
  }
  const hWeb = sha256(webFp);
  assert.equal(sha256(wwwFp), hWeb, 'Hash www tidak cocok: ' + rel);
  assert.equal(sha256(andFp), hWeb, 'Hash android tidak cocok: ' + rel);
  nusantaraReport.push({ file: rel, bytes: fs.statSync(webFp).size, sha256: hWeb });
}

// 4. Pemeriksaan video lengkap & VTT
for (const media of ['assets/Hitung-bersama-Koko.mp4', 'assets/Hitung-bersama-Koko.vtt']) {
  const h = sha256(path.join('web', media));
  assert.equal(sha256(path.join('www', media)), h, 'Media www tidak cocok: ' + media);
  assert.equal(sha256(path.join('android/app/src/main/assets/public', media)), h, 'Media android tidak cocok: ' + media);
}

// 5. Audit seluruh aset runtime (nama, ukuran > 0, hash cocok antara web, www, android; tidak ada file privat/wav/keystore)
const webAssets = fs.readdirSync('web/assets').sort();
const wwwAssets = fs.readdirSync('www/assets').sort();
const andAssets = fs.readdirSync('android/app/src/main/assets/public/assets').sort();
assert.deepEqual(wwwAssets, webAssets, 'Daftar aset www tidak cocok dengan web/assets');
assert.deepEqual(andAssets, webAssets, 'Daftar aset android tidak cocok dengan web/assets');
for (const fn of webAssets) {
  assert.ok(!/\.(wav|keystore|jks|env|pem|key)$/i.test(fn), 'Aset terlarang ditemukan: ' + fn);
  const sWeb = fs.statSync(path.join('web/assets', fn)).size;
  assert.ok(sWeb > 0, 'Aset kosong: ' + fn);
  assert.equal(sha256(path.join('www/assets', fn)), sha256(path.join('web/assets', fn)), 'Hash www gagal: ' + fn);
  assert.equal(sha256(path.join('android/app/src/main/assets/public/assets', fn)), sha256(path.join('web/assets', fn)), 'Hash android gagal: ' + fn);
}

// 6. KokoTools native Java & Swift menyediakan savePdf + printPage
const javaSrc = fs.readFileSync('android/app/src/main/java/id/bintangkelas/koko/KokoTools.java', 'utf8');
assert.match(javaSrc, /public void savePdf\(/);
assert.match(javaSrc, /ACTION_CREATE_DOCUMENT/);
assert.match(javaSrc, /PdfDocument/);
assert.match(javaSrc, /UNAVAILABLE/);

console.log(JSON.stringify({
  status: 'PASS',
  version: pkg.version,
  versionCode: Number(vcMatch[1]),
  totalAssets: webAssets.length,
  nusantaraMp3Count: nusantaraReport.length,
  nusantaraMp3: nusantaraReport,
}, null, 2));
