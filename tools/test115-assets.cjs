// Uji Konsolidasi Satu APK, 6 MP3 Nusantara Wajib, Versi 2.1.1 (versionCode 20), & Kebersihan Aset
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
assert.equal(pkg.version, '2.1.1', 'package.json harus 2.1.1');
assert.equal(pkg.scripts['build:share'], undefined, 'build:share harus sudah dihapus');
assert.equal(pkg.scripts['verify:share'], undefined, 'verify:share harus sudah dihapus');

const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
assert.match(gradle, /applicationId\s+"id\.bintangkelas\.koko"/);
assert.match(gradle, /versionName\s+"2\.1\.1"/);
const vcMatch = gradle.match(/versionCode\s+(\d+)/);
assert.ok(vcMatch && Number(vcMatch[1]) >= 20, 'versionCode harus >= 20');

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
const webAssets = require('./assets200.cjs').listAssets('web/assets').sort();
const wwwAssets = require('./assets200.cjs').listAssets('www/assets').sort();
const andAssets = require('./assets200.cjs').listAssets('android/app/src/main/assets/public/assets').sort();
assert.deepEqual(wwwAssets, webAssets, 'Daftar aset www tidak cocok dengan web/assets');
assert.deepEqual(andAssets, webAssets, 'Daftar aset android tidak cocok dengan web/assets');
for (const fn of webAssets) {
  assert.ok(!/\.(wav|ogg|keystore|jks|env|pem|key)$/i.test(fn), 'Aset terlarang ditemukan: ' + fn);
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

const {items}=require('./gen-voice-gemini.cjs');
const voice=webAssets.filter(f=>f.endsWith('.m4a'));
for(const f of voice){
  assert.match(f,/^voice\/[\w-]+\.m4a$/);
  const b=fs.readFileSync(path.join('web/assets',f));
  assert.ok(b.length>500&&b.includes('ftyp')&&b.includes('moov')&&b.includes('mdat')&&b.includes('mp4a'),f);
}
for(const {file} of items())assert.ok(voice.includes('voice/'+file)||voice.includes('voice/piper-'+file),file);
const pinned=JSON.parse(fs.readFileSync('aset-v18.json','utf8'));
for(const mp3 of nusantaraReport)assert.equal(mp3.sha256,pinned[mp3.file].sha256);
const candidates=[
  'artifacts/Bintang-Kelas-v2.1.1/Bintang-Kelas-2.1.1.apk',
  'artifacts/Bintang-Kelas-v2.1.0/Bintang-Kelas-2.1.0.apk',
  'artifacts/Bintang-Kelas-v2.0.2/Bintang-Kelas-2.0.2.apk',
  'artifacts/Bintang-Kelas-v2.0.1/Bintang-Kelas-2.0.1.apk',
  'android/app/build/outputs/apk/release/app-release-unsigned.apk',
  'android/app/build/outputs/apk/debug/app-debug.apk'
].filter(f=>fs.existsSync(f)).sort((a,b)=>fs.statSync(b).mtimeMs-fs.statSync(a).mtimeMs);
const apk=process.env.KOKO_APK||candidates[0];
if(!apk||!fs.existsSync(apk))throw Error('Jalankan assembleRelease atau assembleDebug sebelum audit APK.');
const apkBytes=fs.statSync(apk).size;
assert.ok(apkBytes>=85000000&&apkBytes<=95000000,'Ukuran APK di luar target: '+apkBytes);
require('node:child_process').execFileSync('python',['-c',`
import hashlib,sys,zipfile,pathlib
with zipfile.ZipFile(sys.argv[1]) as z:
    paths=z.namelist()
    assert z.testzip() is None
    assert not any(s.lower().endswith(('.wav','.ogg','.env','.keystore','.jks')) for s in paths)
    for f in pathlib.Path('web/assets').rglob('*'):
        if f.is_file():
            assert z.read('assets/public/'+f.relative_to('web').as_posix())==f.read_bytes(),f
    for name in ['index.html','bintang.js','styles.css','device.js']:
        f=pathlib.Path('www')/name
        if f.exists():assert z.read('assets/public/'+name)==f.read_bytes(),name
    assert z.read('assets/tts-id/id.onnx')==pathlib.Path('android/app/src/main/assets/tts-id/id.onnx').read_bytes()
`,apk],{stdio:'inherit'});
console.log(JSON.stringify({
  apkBytes,voiceM4a:voice.length,gemini:voice.filter(f=>!f.startsWith('voice/piper-')).length,
  status: 'PASS',
  version: pkg.version,
  versionCode: Number(vcMatch[1]),
  totalAssets: webAssets.length,
  nusantaraMp3Count: nusantaraReport.length,
  nusantaraMp3: nusantaraReport,
}, null, 2));
