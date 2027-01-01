// Jalankan node build.cjs setelah menyunting modul lokal, tanpa npm install.
// Opsi --portable menulis Bintang-Kelas.html yang sudah berisi seluruh aset gambar & font.
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const modules = [
  'icons',
  'ui',
  'data',
  'art',
  'lab',
  'koko_data',
  'fx',
  'materi',
  'wallet',
  'daily',
  'video',
  'parent_report',
  'bgm',
  'expeditions',
  'nusantara',
  'worlds',
  'examBank202',
  'modulVisuals220',
  'modulPartA220',
  'modulPartB220',
  'modulData220',
  'modulMap220',
  'modulUi220',
  'paudVisuals220',
  'learn',
  'galaxy',
  'play',
  'coach',
  'family',
  'transfer',
  'bank19',
  'routes19',
  'profile19',
  'studio19',
  'labs210/catalog',
  'labs210/art',
  'labs210/space',
  'labs210/studio',
  'labs210/awards',
  'labMap210',
  'labData210',
  'labLogic210',
  'labs200',
  'rigPoints',
  'kokoLive',
  'finalGames',
  'finales',
  'pals114',
  'motion114',
  'tales114',
  'house114',
  'release201',
  'app',
];
// Semua modul memakai named exports, dependency lokal dan nama unik pada tingkat modul.
const modulCss220 = fs.existsSync(path.join(__dirname, 'modul220.css'))
  ? 'const MODUL_CSS_220 = ' + JSON.stringify(read('modul220.css')) + ';\n'
  : 'const MODUL_CSS_220 = "";\n';
const optionalModules = new Set(['modulVisuals220', 'modulPartA220', 'modulPartB220']);
const source = require('../tools/assets200.cjs').data200() + modulCss220 + modules
  .map((name) => {
    const file = 'js/' + name + '.js';
    const fullPath = path.join(__dirname, file);
    if (optionalModules.has(name) && !fs.existsSync(fullPath)) {
      return '// ' + file + ' (opsional: belum tersedia)';
    }
    const body = read(file)
      .replace(/^import\s*\{[^}]*\}\s*from\s*['"]\.\/[\w/-]+\.js['"];?\r?$/gm, '')
      .replace(/^export /gm, '');
    if (optionalModules.has(name)) {
      try {
        new (require('node:vm').Script)(body);
      } catch (err) {
        console.warn('[build.cjs] Melewati sementara ' + file + ' (belum selesai ditulis): ' + err.message);
        return '// ' + file + ' (dilewati sementara: sintaks belum lengkap)';
      }
    }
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
  const mime = { png: 'image/png', woff2: 'font/woff2', svg: 'image/svg+xml', webp: 'image/webp' };
  for (const f of fs.readdirSync(path.join(__dirname, 'assets'))) {
    const ext = f.split('.').pop().toLowerCase();
    const type = mime[ext];
    if (type)
      data[f] =
        'data:' + type + ';base64,' + fs.readFileSync(path.join(__dirname, 'assets', f)).toString('base64');
    if (f.endsWith('LICENSE.txt')) licenses.push(f + '\n' + read('assets/' + f));
  }
  const css = read('styles.css').replace(/\.\/assets\/([\w.-]+)/g, (_, file) => data[file] || '');
  const js = output
    .replace(/\.\/assets\/koko\.webp/g, () => data['koko.webp'])
    .replace('./assets/${src}.webp', "${embedded[src+'.webp']}")
    .replace('./assets/koko-${mood}.svg', "${embedded['koko-'+mood+'.svg']}")
    .replace("'./assets/' + file", "(embedded[file] || '')")
    .replace("typeof embedded === 'object' ? embedded[file] || '' : './assets/' + file", "embedded[file] || ''");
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
  const html = read('index.html').replaceAll('./assets/koko-face.webp', () => data['koko-face.webp'])
    .replaceAll('./assets/logo-mark.svg', () => data['logo-mark.svg'])
    .replace(/<link\s+rel="stylesheet"\s+href="\.\/styles\.css"\s*\/?>/, () => '<style>' + css + '</style>')
    .replace(/<script defer src="\.\/bintang\.js"><\/script>/, '')
    .replace(
      '</body>',
      () => script + '\n<!--\n' + licenses.join('\n').replaceAll('--', '- -') + '\n-->\n</body>',
    );
  const checkHtml = html.replace(/\.\/assets\/Hitung-bersama-Koko\.(mp4|vtt)/g, '');
  if (checkHtml.includes('./assets/') || checkHtml.includes('./bintang.js') || checkHtml.includes('./styles.css'))
    throw Error('Periksa referensi berkas dalam versi portabel.');
  fs.writeFileSync(path.join(__dirname, 'Bintang-Kelas.html'), html);
}
