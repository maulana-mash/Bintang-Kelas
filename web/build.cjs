// Jalankan node build.cjs setelah menyunting modul lokal, tanpa npm install.
// Opsi --portable menulis Bintang-Kelas.html yang sudah berisi seluruh aset.
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const modules = [
  'icons',
  'ui',
  'data',
  'art',
  'lab',
  'materi',
  'wallet',
  'bgm',
  'expeditions',
  'nusantara',
  'worlds',
  'learn',
  'galaxy',
  'play',
  'coach',
  'family',
  'transfer',
  'app',
];
// Semua modul memakai named exports, dependency lokal dan nama unik pada tingkat modul.
const source = modules
  .map((name) => {
    const file = 'js/' + name + '.js';
    const body = read(file)
      .replace(/^import\s*\{[^}]*\}\s*from\s*['"]\.\/[\w-]+\.js['"];?/gm, '')
      .replace(/^export /gm, '');
    return '// ' + file + '\n' + body;
  })
  .join('\n');
const output =
  "/* Hasil build.cjs. Sunting berkas di js/. */\n(() => {\n'use strict';\n" + source + '\n})();\n';
new (require('node:vm').Script)(output);
fs.writeFileSync(path.join(__dirname, 'bintang.js'), output);
if (process.argv.includes('--portable')) {
  const data = {};
  const licenses = [];
  const mime = { woff2: 'font/woff2', svg: 'image/svg+xml', webp: 'image/webp' };
  for (const f of fs.readdirSync(path.join(__dirname, 'assets'))) {
    const type = mime[f.split('.').pop()];
    if (type)
      data[f] =
        'data:' + type + ';base64,' + fs.readFileSync(path.join(__dirname, 'assets', f)).toString('base64');
    if (f.endsWith('LICENSE.txt')) licenses.push(f + '\n' + read('assets/' + f));
  }
  const css = read('styles.css').replace(/\.\/assets\/([\w.-]+)/g, (_, file) => data[file]);
  const js = output
    .replace(/\.\/assets\/koko\.webp/g, () => data['koko.webp'])
    .replace('./assets/${src}.webp', "${embedded[src+'.webp']}")
    .replace('./assets/koko-${mood}.svg', "${embedded['koko-'+mood+'.svg']}");
  const illustrations = Object.fromEntries(
    Object.entries(data).filter(
      ([k]) => !k.endsWith('.woff2') && k !== 'logo-mark.svg' && !k.startsWith('langit-'),
    ),
  );
  const script =
    '<script>const embedded=' +
    JSON.stringify(illustrations) +
    ';\n' +
    js.replaceAll('</script', '<\\/script') +
    '</script>';
  const html = read('index.html')
    .replace('./assets/logo-mark.svg', () => data['logo-mark.svg'])
    .replace('./assets/logo-mark.svg', () => data['logo-mark.svg'])
    .replace('./assets/logo-mark.svg', () => data['logo-mark.svg'])
    .replace(/<link\s+rel="stylesheet"\s+href="\.\/styles\.css"\s*\/?>/, () => '<style>' + css + '</style>')
    .replace(/<script defer src="\.\/bintang\.js"><\/script>/, '')
    .replace(
      '</body>',
      () => script + '\n<!--\n' + licenses.join('\n').replaceAll('--', '- -') + '\n-->\n</body>',
    );
  if (html.includes('./assets/') || html.includes('./bintang.js') || html.includes('./styles.css'))
    throw Error('Periksa referensi berkas dalam versi portabel.');
  fs.writeFileSync(path.join(__dirname, 'Bintang-Kelas.html'), html);
}
