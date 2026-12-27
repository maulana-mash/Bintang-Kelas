// Pemeriksaan setelah cap sync. Tidak memerlukan paket npm tambahan.
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const fingerprint = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const original=JSON.parse(fs.readFileSync('aset-awal.json', 'utf8'));
const files=fs.readdirSync('web/assets').map(name=>'assets/'+name);
for(const [name,hash] of Object.entries(original)) assert.equal(fingerprint('web/'+name),hash,name);
for(const name of [...files,'bintang.js','styles.css'])
  assert.equal(fingerprint('www/'+name),fingerprint('web/'+name),name);
const targets={android:'android/app/src/main/assets/public/',ios:'ios/App/App/public/'};
for(const [os,dir] of Object.entries(targets)){
  if(process.argv[2] && process.argv[2]!==os)continue;
  for(const name of [...files,'bintang.js','styles.css','index.html','device.js']){
    assert.equal(fingerprint(dir+name),fingerprint('www/'+name),dir+name);
  }
  console.log(os+': '+files.length+' aset dan 4 berkas aplikasi cocok dengan www.');
}
const read=name=>fs.readFileSync(name,'utf8');
assert.match(read('ios/App/App/SceneDelegate.swift'),/rootViewController\s*=\s*KokoViewController\(\)/);
assert.match(read('ios/App/App.xcodeproj/project.pbxproj'),/KokoViewController.swift in Sources/);
assert.match(read('android/app/src/main/java/id/bintangkelas/koko/MainActivity.java'),/registerPlugin\(KokoTools.class\)/);
console.log(Object.keys(original).length+' aset asli sesuai daftar SHA-256.');

