const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
process.chdir(root);
execFileSync(process.execPath, ['web/build.cjs', '--portable'], { stdio: 'inherit' });
const out = 'www';
fs.mkdirSync(out, { recursive: true });
const files = fs.readdirSync('web/assets').map((n) => 'assets/' + n);
const digest = (name) => createHash('sha256').update(fs.readFileSync(name)).digest('hex');
const original = JSON.parse(fs.readFileSync('aset-awal.json', 'utf8'));
for (const [file, hash] of Object.entries(original)) {
  if (!files.includes(file) || digest('web/' + file) !== hash)
    throw Error('Aset awal hilang atau berubah: ' + file);
}
for (const file of [...files, 'bintang.js', 'styles.css']) {
  const target = out + '/' + file;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync('web/' + file, target);
  if (digest(target) !== digest('web/' + file)) throw Error('Salinan tidak sama: ' + file);
}
const core=fs.readFileSync('node_modules/@capacitor/core/dist/capacitor.js','utf8').split('//# sourceMappingURL')[0];
const device=fs.readFileSync('tools/device.js','utf8');
const runtime=core+'\n;(function(){\n'+device+'\n})();\n';
new (require('node:vm').Script)(runtime);
fs.writeFileSync(out+'/device.js',runtime);
const html = fs.readFileSync('web/index.html', 'utf8').replace('src="./bintang.js"', 'src="./device.js"');
if (!html.includes('./device.js')) throw Error('Pemuat aplikasi tidak ditemukan');
fs.writeFileSync(out + '/index.html', html);
console.log(files.length + ' aset disalin dan diverifikasi');
